import Pagination from '@/components/landing/pagination';
import { legislativeLinks } from '@/data/navigation-links';
import { PageLayoutLink } from '@/layouts/page-layout-links';
import { home } from '@/routes';
import { executiveOrder } from '@/routes/landing';

import { BreadcrumbItem } from '@/types';
import { ExecutiveOrdersPagination } from '@/types/executive-order';
import { router } from '@inertiajs/react';
import { Link } from 'lucide-react';import { useEffect, useState } from 'react';
const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Home', href: home().url },
    { title: 'Executive Order', href: '#' },
];
export default function ExecutiveOrder({ executiveOrders, search }: { executiveOrders: ExecutiveOrdersPagination; search?: string }) {
    const [searchQuery, setSearchQuery] = useState<string>(search || '');

    useEffect(() => {
        const handler = setTimeout(() => {
            const params = searchQuery.trim() ? { search: searchQuery } : {};

            router.get(executiveOrder().url, params, {
                preserveState: true,
                replace: true,
                preserveScroll: true,
                only: ['executiveOrders'],
                showProgress: false,
            });
        }, 1000);

        return () => clearTimeout(handler);
    }, [searchQuery]);

    useEffect(() => {
        setSearchQuery(search || '');
    }, [search]);
    return (
        <PageLayoutLink
            sideBarTitle="Legislative Links"
            title="Executive Order"
            breadcrumbs={breadcrumbs}
            links={legislativeLinks}
            heroImageUrl="/images/hero/capitol_left.jpg"
        >
            <div className="mb-3 flex items-center gap-2">
                <input
                    type="text"
                    placeholder="Search"
                    className="w-full rounded-md border border-gray-500 bg-white px-3 py-2 text-sm text-gray-900 shadow-sm outline-none focus:border-[#033284] focus:ring-1 focus:ring-[#0242b3d2]"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
            </div>
            {executiveOrders.data.map((item, index) => (
                <div
                    key={index}
                    className="mb-5 rounded-lg border border-gray-200 bg-gradient-to-br from-white to-gray-50 p-6 transition duration-200 hover:border-light-blue hover:shadow-md"
                >
                    {/* Title & Ord No */}
                    <div className="mb-3">
                        <h3 className="font-roboto-slab text-xl/5 font-bold text-light-blue">{item.title}</h3>
                        <p className="text text-gray-500">({item.eonum})</p>
                    </div>

                    <div className="space-y-1 text-sm text-gray-700">
                        <div>
                            <Link className="mr-1 inline h-4 w-4 text-gray-500" />
                            <span className="font-medium">Link:</span>{' '}
                            <a href={item.file} className="ml-1 break-all text-blue-600 hover:text-blue-800 hover:underline">
                                Download
                            </a>
                        </div>
                    </div>
                </div>
            ))}
            <Pagination meta={executiveOrders} search={searchQuery} />
        </PageLayoutLink>
    );
}
