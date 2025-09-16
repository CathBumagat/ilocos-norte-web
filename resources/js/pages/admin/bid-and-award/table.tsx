'use client';

import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { BidAndAward } from '@/types/bid-and-award';
import { Link } from '@inertiajs/react';
import { ColumnDef } from '@tanstack/react-table';
import { MoreHorizontal } from 'lucide-react';

export const columns: ColumnDef<BidAndAward>[] = [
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
    {
        id: 'actions',
        cell: ({ row }) => {
            const BidAndAward = row.original;

            return (
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                            <span className="sr-only">Open menu</span>
                            <MoreHorizontal className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <Link href={`/admin/bid-and-award/${BidAndAward.id}`}>
                            <DropdownMenuItem>View</DropdownMenuItem>
                        </Link>
                        <DropdownMenuSeparator />
                        <Link href={`/admin/bid-and-award/${BidAndAward.id}/edit`}>
                            <DropdownMenuItem>Edit</DropdownMenuItem>
                        </Link>
                        <Link href={`/admin/bid-and-award/${BidAndAward.id}/destroy`}>
                            <DropdownMenuItem>Delete</DropdownMenuItem>
                        </Link>
                    </DropdownMenuContent>
                </DropdownMenu>
            );
        },
    },
];
