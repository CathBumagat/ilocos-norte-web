'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import type { BidAndAward, DocumentType, Supplier } from '@/types/bid-and-award';
import { Form, Head, router, usePage } from '@inertiajs/react';
import { toast } from 'sonner';
import { index, create, store } from '@/actions/App/Http/Controllers/Admin/BidAndAwardController';
import { store as storeSupplier } from '@/actions/App/Http/Controllers/Admin/BacSupplierController';

import {
    Dialog,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
    DialogClose,
} from "@/components/ui/dialog";
import { stringify } from 'querystring';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Bids and Awards', href: index.url() },
    { title: 'Post', href: create.url() },
];

export default function BidAndAward({ Suppliers, DocumentTypes }: { Suppliers: Supplier[]; DocumentTypes: DocumentType[]; }) {
    const { errors } = usePage().props;

    // query + suggestions
    const [seriesQuery, setSeriesQuery] = useState('');
    const [suggestions, setSuggestions] = useState<BidAndAward[]>([]);
    const [selectedBac, setSelectedBac] = useState<BidAndAward | null>(null);

    // controlled form fields (so we can lock/unlock cleanly)
    const [title, setTitle] = useState('');
    const [details, setDetails] = useState('');
    const [supplierId, setSupplierId] = useState<string | undefined>(undefined);

    // refs for ignoring stale responses & click-outside
    const suggestionBoxRef = useRef<HTMLDivElement | null>(null);
    const ignoreResponseRef = useRef(false);

    // dialog state
    const [open, setOpen] = useState(false);
    const [supplierName, setSupplierName] = useState("");
    const [supplierAddress, setSupplierAddress] = useState("");
    const [supplierEmail, setSupplierEmail] = useState("");
    const [supplierErrors, setSupplierErrors] = useState<{
        name?: string;
        address?: string;
        email?: string;
    }>({});

    // when a bac is selected, populate controlled fields
    useEffect(() => {
        if (selectedBac) {
            setTitle(selectedBac.title ?? '');
            setDetails(selectedBac.details ?? '');
            setSupplierId(selectedBac.bac_supplier_id ? String(selectedBac.bac_supplier_id) : undefined);
        }
    }, [selectedBac]);

    // debounced fetch (ignore responses if ignored)
    useEffect(() => {
        if (!seriesQuery.trim()) {
            setSuggestions([]);
            ignoreResponseRef.current = false;
            return;
        }

        ignoreResponseRef.current = false; // allow responses for newly typed query

        const currentQuery = seriesQuery;
        const handler = setTimeout(() => {
            router.get(
                create.url(),
                { series: currentQuery },
                {
                    preserveState: true,
                    replace: true,
                    preserveScroll: true,
                    only: ['suggestions'], // ensure backend returns `suggestions`
                    showProgress: false,
                    onSuccess: (page: any) => {
                        // if we flagged to ignore (user closed), skip; also skip if query changed after request
                        if (ignoreResponseRef.current) return;
                        if (currentQuery !== seriesQuery) return;

                        setSuggestions(page.props.suggestions || []);
                    },
                }
            );
        }, 500);

        return () => clearTimeout(handler);
    }, [seriesQuery]);

    // close suggestions when clicking outside and mark to ignore upcoming responses
    useEffect(() => {
        function handleClickOutside(e: MouseEvent) {
            if (suggestionBoxRef.current && !suggestionBoxRef.current.contains(e.target as Node)) {
                setSuggestions([]);
                ignoreResponseRef.current = true; // prevent pending response from reopening
            }
        }

        function handleEsc(e: KeyboardEvent) {
            if (e.key === 'Escape') {
                setSuggestions([]);
                ignoreResponseRef.current = true;
            }
        }

        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('keydown', handleEsc);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('keydown', handleEsc);
        };
    }, []);

    // called when user types in series input
    function handleSeriesChange(value: string) {
        ignoreResponseRef.current = false; // new typing, accept responses again
        setSelectedBac(null); // editing series clears selection
        setSeriesQuery(value);
        setSuggestions([]); // clear visible suggestions while typing
    }

    function handleSelectSuggestion(bac: BidAndAward) {
        setSelectedBac(bac);
        setSeriesQuery(bac.series);
        setSuggestions([]);
        ignoreResponseRef.current = false;
    }

    //dialog: save new supplier
    function handleSaveNewSupplier(e: React.FormEvent) {
        // Logic to save the new supplier goes here
        e.preventDefault();
        setSupplierErrors({}); // Clear previous errors

        // console.log('Saving new supplier:', { supplierName, supplierAddress, supplierEmail });
        router.post(storeSupplier.url(), {
            name: supplierName,
            address: supplierAddress,
            email: supplierEmail
        }, {
            preserveScroll: true,
            onSuccess: (page: any) => {
                toast.success('Supplier added successfully');
                setSupplierName("");
                setSupplierAddress("");
                setSupplierEmail("");
                setOpen(false);

                // ✅ auto-select new supplier
                const newSupplierId = page.props.flash.newSupplierId;
                if (newSupplierId) {
                    setSupplierId(String(newSupplierId)); // set value in your <Select>
                }

                // Optionally, you can refresh the supplier list or add the new supplier to the existing list
                // For simplicity, we'll just close the dialog here
                router.reload({ only: ['Suppliers'] });
            },
            onError: (errors: { name?: string; address?: string; email?: string; }) => {
                // `errors` is just a flat object of field -> messages
                setSupplierErrors(errors);
            },
        });
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Bid and Award - Create" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <Form
                    action={store()}
                    method="post"
                    disableWhileProcessing
                    onSuccess={() => toast('Posting successful.')}
                    resetOnSuccess
                >
                    <Card>
                        <CardHeader>
                            <CardTitle>Bids and Awards</CardTitle>
                            <CardDescription>Post documents and other information.</CardDescription>
                        </CardHeader>

                        <CardContent className="max-w-2xl space-y-5">
                            {/* SERIES + SUGGESTIONS - wrapper has the ref */}
                            <div className="relative" ref={suggestionBoxRef}>
                                <Input
                                    type="text"
                                    id="series"
                                    name="series"
                                    className="input h-12 font-bold"
                                    placeholder="Series"
                                    value={seriesQuery}
                                    onChange={(e) => handleSeriesChange(e.target.value)}
                                />
                                {errors.series && (
                                    <div className="text-sm font-medium text-red-400">{errors.series}</div>
                                )}

                                {suggestions.length > 0 && (
                                    <div className="absolute z-10 mt-1 w-full rounded-md border bg-white dark:bg-black  shadow">
                                        {suggestions.map((suggested) => (
                                            <div
                                                key={suggested.id}
                                                className="cursor-pointer px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-800"
                                                onClick={() => handleSelectSuggestion(suggested)}
                                            >
                                                {suggested.series} — {suggested.title}
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {/* TITLE (locked when a suggestion is selected) */}
                            <div>
                                <Input
                                    type="text"
                                    name="title"
                                    id="title"
                                    className="input h-12"
                                    placeholder="Title"
                                    value={title}
                                    disabled={!!selectedBac}
                                    onChange={(e) => {
                                        if (selectedBac) setSelectedBac(null); // unlock on manual edit
                                        setTitle(e.target.value);
                                    }}
                                />
                                {errors.title && <div className="text-sm font-medium text-red-400">{errors.title}</div>}
                            </div>

                            {/* DETAILS (locked when a suggestion is selected) */}
                            <div>
                                <Textarea
                                    id="details"
                                    name="details"
                                    className="input h-50"
                                    placeholder="Details"
                                    value={details}
                                    disabled={!!selectedBac}
                                    onChange={(e) => {
                                        if (selectedBac) setSelectedBac(null);
                                        setDetails(e.target.value);
                                    }}
                                />
                                {errors.details && <div className="text-sm font-medium text-red-400">{errors.details}</div>}
                            </div>

                            {/* SUPPLIER (locked when a suggestion is selected) */}
                            <div className="flex w-full ">
                                <Select
                                    name="bac_supplier_id"
                                    value={supplierId}
                                    onValueChange={(val) => {
                                        if (selectedBac) setSelectedBac(null);
                                        setSupplierId(val);
                                    }}

                                >
                                    <SelectTrigger className="h-12 flex-1 rounded-l-md rounded-r-none border border-r-0">
                                        <SelectValue placeholder="Select a supplier" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {Suppliers.map((Supplier) => (
                                            <SelectItem key={Supplier.id} value={String(Supplier.id)}>
                                                {Supplier.name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                {/* Button merged on the right */}
                                <Dialog open={open} onOpenChange={setOpen}>
                                    <DialogTrigger asChild>
                                        <Button
                                            className="rounded-r-md rounded-l-none border border-l-0 h-12 font-size-lg"
                                            variant="default"
                                        >
                                            +
                                        </Button>
                                    </DialogTrigger>
                                    <DialogContent>
                                        <DialogHeader>
                                            <DialogTitle>Add New Supplier</DialogTitle>
                                        </DialogHeader>
                                        <div>
                                            <Input
                                                placeholder="Company Name"
                                                value={supplierName}
                                                onChange={(e) => setSupplierName(e.target.value)}
                                                className={supplierErrors.name ? "border-red-500 focus-visible:ring-red-500" : ""}
                                            />
                                            {supplierErrors.name && (
                                                <div className="text-sm font-medium text-red-400">{supplierErrors.name}</div>
                                            )}
                                        </div>
                                        <div>
                                            <Input
                                                placeholder="Office Address"
                                                value={supplierAddress}
                                                onChange={(e) => setSupplierAddress(e.target.value)}
                                                className={supplierErrors.name ? "border-red-500 focus-visible:ring-red-500" : ""}
                                            />
                                            {supplierErrors.address && (
                                                <div className="text-sm font-medium text-red-400">{supplierErrors.address}</div>
                                            )}
                                        </div>

                                        <div>
                                            <Input
                                                // type='email'
                                                placeholder="Email Address"
                                                value={supplierEmail}
                                                onChange={(e) => setSupplierEmail(e.target.value)}
                                                className={supplierErrors.name ? "border-red-500 focus-visible:ring-red-500" : ""}
                                            />
                                            {supplierErrors.email && (
                                                <div className="text-sm font-medium text-red-400">{supplierErrors.email}</div>
                                            )}
                                        </div>
                                        <DialogFooter>
                                            <Button
                                                variant="outline"
                                                onClick={() => setOpen(false)}
                                            // disabled={processing}
                                            >
                                                Cancel
                                            </Button>
                                            <Button
                                                onClick={handleSaveNewSupplier}
                                            >
                                                Save
                                            </Button>
                                        </DialogFooter>
                                    </DialogContent>
                                </Dialog>
                                {errors.bac_supplier_id && <div className="text-sm font-medium text-red-400">{errors.bac_supplier_id}</div>}



                            </div>
                        </CardContent>

                        <CardFooter className="max-w-2xl flex items-center justify-end gap-x-3">
                            <Button variant="ghost" type="button">Cancel</Button>
                            <Button className="bg-primary" variant="default" type="submit">
                                {selectedBac ? 'Update' : 'Create'}
                            </Button>
                        </CardFooter>
                    </Card>
                </Form>
            </div>
        </AppLayout>
    );
}
