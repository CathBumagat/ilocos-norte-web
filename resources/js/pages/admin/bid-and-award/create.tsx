'use client';

import { useState, useEffect, useRef } from 'react';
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
                            <div>
                                <Select
                                    name="bac_supplier_id"
                                    value={supplierId}
                                    onValueChange={(val) => {
                                        if (selectedBac) setSelectedBac(null);
                                        setSupplierId(val);
                                    }}
                                    disabled={!!selectedBac}
                                >
                                    <SelectTrigger className="input h-12">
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
