import { DataTable } from '@/components/data-table';
import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/app-layout';
import { create, index } from '@/routes/bid-and-award';
import { type BreadcrumbItem } from '@/types';
import { BidAndAward as BidAndAwardType } from '@/types/bid-and-award';
import { Head, Link } from '@inertiajs/react';
import { columns } from './table';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Bid and Award',
        href: index().url,
    },
];

export default function BidAndAward({ BidsAndAwards }: { BidsAndAwards: BidAndAwardType[] }) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Bid and Award" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                {/* <div className="grid auto-rows-min gap-4 md:grid-cols-3">
                    <div className="relative aspect-video overflow-hidden rounded-xl border border-sidebar-border/70 dark:border-sidebar-border">
                        <PlaceholderPattern className="absolute inset-0 size-full stroke-neutral-900/20 dark:stroke-neutral-100/20" />
                    </div>
                    <div className="relative aspect-video overflow-hidden rounded-xl border border-sidebar-border/70 dark:border-sidebar-border">
                        <PlaceholderPattern className="absolute inset-0 size-full stroke-neutral-900/20 dark:stroke-neutral-100/20" />
                    </div>
                    <div className="relative aspect-video overflow-hidden rounded-xl border border-sidebar-border/70 dark:border-sidebar-border">
                        <PlaceholderPattern className="absolute inset-0 size-full stroke-neutral-900/20 dark:stroke-neutral-100/20" />
                    </div>
                </div>
                <div className="relative min-h-[100vh] flex-1 overflow-hidden rounded-xl border border-sidebar-border/70 md:min-h-min dark:border-sidebar-border">
                    <PlaceholderPattern className="absolute inset-0 size-full stroke-neutral-900/20 dark:stroke-neutral-100/20" />
                </div> */}
                <Button className="btn btn-primary mb-1" asChild>
                    <Link href={create().url}>Create Bid and Award</Link>
                </Button>
                <DataTable columns={columns} data={BidsAndAwards}></DataTable>
            </div>
        </AppLayout>
    );
}
