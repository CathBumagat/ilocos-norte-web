import Pagination from '@/components/landing/pagination';
import { transparencyLinks } from '@/data/navigation-links';
import { PageLayoutLink } from '@/layouts/page-layout-links';
import { home } from '@/routes';
import { bac } from '@/routes/landing';
import { BreadcrumbItem } from '@/types';
import { BacTempPagination } from '@/types/bac_temp';
import { Head, router } from '@inertiajs/react';
import { Briefcase, CalendarClock, File, Layers, LinkIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Home', href: home().url },
    { title: 'Bid and Awards', href: bac().url },
];
export default function Bac({ bacs, search }: { bacs: BacTempPagination; search?: string }) {
    const [searchQuery, setSearchQuery] = useState<string>(search || '');

    useEffect(() => {
        const handler = setTimeout(() => {
            const params = searchQuery.trim() ? { search: searchQuery } : {};

            router.get(bac().url, params, {
                preserveState: true,
                replace: true,
                preserveScroll: true,

                showProgress: false,
            });
        }, 1000);

        return () => clearTimeout(handler);
    }, [searchQuery]);

    useEffect(() => {
        setSearchQuery(search || '');
    }, [search]);
    return (
        <>
            <Head title="Bid and Awards" />
            <PageLayoutLink
                sideBarTitle="Transparency Links"
                title="Bids and Awards"
                breadcrumbs={breadcrumbs}
                links={transparencyLinks}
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

                {bacs.data.map((service, index) => (
                    <div
                        key={index}
                        className="mb-5 rounded-lg border border-gray-200 bg-gradient-to-br from-white to-gray-50 p-6 transition duration-200 hover:border-light-blue hover:shadow-md"
                    >
                        {/* Title */}
                        <div className="mb-4">
                            <h2 className="line-clamp-4 overflow-hidden font-roboto-slab text-xl/5 font-bold text-light-blue">{service.title}</h2>
                        </div>

                        <div className="space-y-1 text-sm text-gray-700">
                            {/* BAC Number */}
                            <div>
                                <File className="mr-1 inline h-4 w-4 text-gray-400" />
                                <span className="font-medium">BAC Number:</span> {service.bac_number}
                            </div>

                            {/* Supplier */}
                            <div>
                                <Briefcase className="mr-1 inline h-4 w-4 text-gray-400" />
                                <span className="font-medium">Supplier:</span> {service.supplier}
                            </div>

                            {/* Classification */}
                            <div>
                                <Layers className="mr-1 inline h-4 w-4 text-gray-400" />
                                <span className="font-medium">Classification:</span> {service.classification}
                            </div>

                            {/* Link */}
                            {service.link && (
                                <div>
                                    <LinkIcon className="mr-1 inline h-4 w-4 text-gray-400" />
                                    <span className="font-medium">Link:</span>
                                    <a
                                        className="ml-1 break-all text-blue-600 hover:text-blue-800 hover:underline"
                                        href={service.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        Download
                                    </a>
                                </div>
                            )}

                            {/* Date Posted */}
                            <div>
                                <CalendarClock className="mr-1 inline h-4 w-4 text-gray-400" />
                                <span className="font-medium">Date Posted:</span> {service.date_posted}
                            </div>
                        </div>
                    </div>
                ))}

                <Pagination meta={bacs} search={searchQuery} />
            </PageLayoutLink>
        </>
    );
}
