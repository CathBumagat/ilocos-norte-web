'use client';

import { ColumnDef } from '@tanstack/react-table';

// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.

export interface BidsAndAwards {
    id: string;
    title: string;
    details: string;
    series: string;
    bac_supplier_id: number;
    user_id: number;
    supplier?: {
        id: number;
        name: string;
        address: string;
        email: string;
        created_at: string;
        updated_at: string;
    };
    documents?: {
        id: string;
        bac_id: number;
        type: string;
        date_added: Date;
        drive_link: string;
        contents: string;
        user_id: number;
        created_at: string;
        updated_at: string;
    };
}

export const columns: ColumnDef<BidsAndAwards>[] = [
    {
        accessorKey: 'id',
        header: 'Id',
    },
    {
        accessorKey: 'title',
        header: 'Title',
    },
    {
        accessorKey: 'details',
        header: 'Details',
    },
    {
        accessorKey: 'series',
        header: 'Series',
    },
    {
        accessorKey: 'supplier.name',
        header: 'Supplier',
    },
];
