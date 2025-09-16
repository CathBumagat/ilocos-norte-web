'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import AppLayout from '@/layouts/app-layout';
import { edit, index } from '@/routes/bid-and-award';
import { type BreadcrumbItem } from '@/types';
import { BidAndAward as BidAndAwardType, DocumentType, Supplier } from '@/types/bid-and-award';
import { Form, Head, usePage } from '@inertiajs/react';
import { toast } from 'sonner';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Bid and Award',
        href: index().url,
    },
    {
        title: 'Edit',
        href: edit(1).url,
    },
];

export default function BidAndAward({
    BidAndAward,
    Suppliers,
    DocumentTypes,
}: {
    BidAndAward: BidAndAwardType[];
    Suppliers: Supplier[];
    DocumentTypes: DocumentType[];
}) {
    const { errors } = usePage().props;

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Bid and Award - create" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <Card>
                    <Form action="/admin/bid-and-award" method="post" onSuccess={() => toast('Event has been created.')} resetOnSuccess>
                        <CardHeader>
                            <CardTitle>Edit Bid and Award</CardTitle>
                            <CardDescription>Edit a bid and award to be used in the procurement process</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-6">
                                <div className="form-control">
                                    <Label htmlFor="title" className="label">
                                        Title
                                    </Label>
                                    <Input type="text" name="title" id="title" className="input" placeholder="Title" />
                                    {errors.title && <div className="text-sm font-medium text-red-400">{errors.title}</div>}
                                </div>
                                <div className="form-control">
                                    <Label htmlFor="details" className="label">
                                        Details
                                    </Label>
                                    <Textarea id="details" name="details" className="input" placeholder="Details" />
                                    {errors.details && <div className="text-sm font-medium text-red-400">{errors.details}</div>}
                                </div>
                                <div className="form-control">
                                    <Label htmlFor="series" className="label">
                                        Series
                                    </Label>
                                    <Input type="text" id="series" name="series" className="input" placeholder="Series" />
                                    {errors.series && <div className="text-sm font-medium text-red-400">{errors.series}</div>}
                                </div>
                                <div className="form-control">
                                    <Label htmlFor="supplier" className="label">
                                        Supplier
                                    </Label>
                                    <Select name="bac_supplier_id">
                                        <SelectTrigger className="input">
                                            <SelectValue />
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
                            </div>
                        </CardContent>
                        <CardFooter>
                            <div className="mt-5 flex items-center justify-center">
                                <Button className="btn btn-primary">Create</Button>
                            </div>
                        </CardFooter>
                    </Form>
                </Card>
            </div>
        </AppLayout>
    );
}
