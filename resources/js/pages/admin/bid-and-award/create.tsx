'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import AppLayout from '@/layouts/app-layout';
// import { create, index } from '@/routes/bid-and-award';
import { type BreadcrumbItem } from '@/types';
import { DocumentType, Supplier } from '@/types/bid-and-award';
import { Form, Head, usePage } from '@inertiajs/react';
import { toast } from 'sonner';
import { index, create, store }  from '@/actions/App/Http/Controllers/Admin/BidAndAwardController';
import React, {useState, useEffect} from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Bids and Awards',
        href: index.url(),
    },
    {
        title: 'Post',
        href: create.url(),
    },
];

export default function BidAndAward({ Suppliers, DocumentTypes }: { Suppliers: Supplier[]; DocumentTypes: DocumentType[] }) {
    const { errors } = usePage().props;

    const [seriesQuery, setSeriesQuery] = useState('');
    const [bacs, setBacs] = useState<any[]>([]);

    useEffect(() => {
        // Fetch BACs based on the series query
        const fetchBacs = async () => {
            try {
                const response = await fetch(`/api/bacs?series=${seriesQuery}`);
                const data = await response.json();
                setBacs(data);
            } catch (error) {
                console.error('Error fetching BACs:', error);
            }
        };

        if (seriesQuery.length > 2) { // Fetch only if query length is greater than 2
            fetchBacs();
        } else {
            setBacs([]); // Clear BACs if query is too short
        }
    }, [seriesQuery]);

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Bid and Award - Create" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <Form action={store()}
                    method="post"
                    disableWhileProcessing
                    onSuccess={() => toast('Posting successful.')}
                    resetOnSuccess>
                    <Card >
                        <CardHeader>
                            <CardTitle>Bids and Awards</CardTitle>
                            <CardDescription>Post documents and other information.</CardDescription>
                        </CardHeader>
                        <CardContent className="max-w-2xl space-y-5">
                            {/* Added max-w-lg mx-auto to center and limit width */}
                            <div>
                                <Input
                                    type="text"
                                    id="series"
                                    name="series"
                                    className="input h-12 font-bold"
                                    placeholder="Series"
                                />
                                {errors.series && (
                                    <div className="text-sm font-medium text-red-400">
                                        {errors.series}
                                    </div>
                                )}
                            </div>

                            <div>

                                <Input
                                    type="text"
                                    name="title"
                                    id="title"
                                    className="input h-12"
                                    placeholder="Title"
                                />
                                {errors.title && (
                                    <div className="text-sm font-medium text-red-400">
                                        {errors.title}
                                    </div>
                                )}
                            </div>

                            <div>

                                <Textarea
                                    id="details"
                                    name="details"
                                    className="input h-50"
                                    placeholder="Details"
                                />
                                {errors.details && (
                                    <div className="text-sm font-medium text-red-400">
                                        {errors.details}
                                    </div>
                                )}
                            </div>
                            <div>

                                <Select name="bac_supplier_id">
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
                                {errors.bac_supplier_id && (
                                    <div className="text-sm font-medium text-red-400">
                                        {errors.bac_supplier_id}
                                    </div>
                                )}
                            </div>

                        </CardContent>
                        <CardFooter className="max-w-2xl flex items-center justify-end gap-x-3">
                            <Button variant="ghost" type="button">Cancel</Button>
                            <Button className="bg-primary" variant="default">Create</Button>
                        </CardFooter>
                    </Card>

                </Form>
            </div>
        </AppLayout>
    );
}
