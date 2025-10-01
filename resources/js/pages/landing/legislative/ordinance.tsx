import Pagination from '@/components/landing/pagination';
import { legislativeLinks } from '@/data/navigation-links';
import { PageLayoutLink } from '@/layouts/page-layout-links';
import { home } from '@/routes';
import { ordinance as ordinanceLink } from '@/routes/landing';

import { BreadcrumbItem } from '@/types';
import { OrdinancesPagination } from '@/types/ordinances';
import { router } from '@inertiajs/react';
import { Calendar } from 'lucide-react';
import { useEffect, useState } from 'react';
const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Home', href: home().url },
    { title: 'Ordinance', href: '#' },
];
export default function Ordinance({ ordinances, search }: { ordinances: OrdinancesPagination; search?: string }) {
    const [searchQuery, setSearchQuery] = useState<string>(search || '');

    useEffect(() => {
        const handler = setTimeout(() => {
            const params = searchQuery.trim() ? { search: searchQuery } : {};

            router.get(ordinanceLink().url, params, {
                preserveState: true,
                replace: true,
                preserveScroll: true,
                only: ['ordinances'],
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
            title="Ordinance"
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
            {ordinances.data.map((item, index) => (
                <div
                    key={index}
                    className="mb-5 rounded-lg border border-gray-200 bg-gradient-to-br from-white to-gray-50 p-6 transition duration-200 hover:border-light-blue hover:shadow-md"
                >
                    {/* Title & Ord No */}
                    <div className="mb-4">
                        <h3 className="font-roboto-slab text-xl/5 font-bold text-light-blue">{item.title}</h3>
                        <p className="text text-gray-500">({item.ordno})</p>
                    </div>

                    <div className="space-y-1 text-sm text-gray-700">
                        <div>
                            <Calendar className="mr-2 inline h-4 w-4 text-gray-500" />
                            <span className="font-medium">SP Approval Date:</span> {item.date_approved_sp}
                        </div>

                        <div>
                            <Calendar className="mr-2 inline h-4 w-4 text-gray-500" />
                            <span className="font-medium">Gov Approval Date:</span> {item.date_approved_sp}
                        </div>
                    </div>
                </div>
            ))}
            <Pagination meta={ordinances} search={searchQuery} />
        </PageLayoutLink>
    );
}
