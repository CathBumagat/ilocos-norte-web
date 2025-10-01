import Pagination from '@/components/landing/pagination';
import { servicesLinks } from '@/data/navigation-links';
import { PageLayoutLink } from '@/layouts/page-layout-links';
import { home } from '@/routes';
import { allServices } from '@/routes/landing';
import { BreadcrumbItem } from '@/types';
import { ServicesPagination } from '@/types/services';
import { router } from '@inertiajs/react';
import { Calendar, Clock, Layers, Tag, Users } from 'lucide-react';
import { useEffect, useState } from 'react';
const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Home', href: home().url },
    { title: 'All Services', href: allServices().url },
];
export default function AllServices({ services, search }: { services: ServicesPagination; search?: string }) {
    const [searchQuery, setSearchQuery] = useState<string>(search || '');

    useEffect(() => {
        const handler = setTimeout(() => {
            const params = searchQuery.trim() ? { search: searchQuery } : {};

            router.get(allServices().url, params, {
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
        <PageLayoutLink
            sideBarTitle="Services Links"
            title="All Services"
            breadcrumbs={breadcrumbs}
            links={servicesLinks}
            heroImageUrl="/images/hero/capitol.webp"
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

            {services.data.map((service, index) => (
                <div
                    key={index}
                    className="mb-5 rounded-lg border border-gray-200 bg-gradient-to-br from-white to-gray-50 p-6 transition duration-200 hover:border-light-blue hover:shadow-md"
                >
                    {/* Title */}
                    <div className="mb-4">
                        <h2 className="font-roboto-slab text-xl/5 font-bold text-light-blue">{service.title}</h2>
                    </div>

                    {/* Description */}
                    <p className="mb-3 text-sm/4 text-gray-600">{service.description}</p>

                    <div className="space-y-1 text-sm text-gray-700">
                        <div>
                            <Calendar className="mr-2 inline h-4 w-4 text-gray-500" />
                            <span className="font-medium">Days:</span> {service.days}
                        </div>

                        <div>
                            <Clock className="mr-2 inline h-4 w-4 text-gray-500" />
                            <span className="font-medium">Hours:</span> {service.hours}
                        </div>

                        <div>
                            <Layers className="mr-2 inline h-4 w-4 text-gray-500" />
                            <span className="font-medium">Classification:</span> {service.classification}
                        </div>

                        <div>
                            <Tag className="mr-2 inline h-4 w-4 text-gray-500" />
                            <span className="font-medium">Type:</span> {service.type}
                        </div>

                        <div>
                            <Users className="mr-2 inline h-4 w-4 text-gray-500" />
                            <span className="font-medium">Client:</span> {service.client}
                        </div>
                    </div>
                </div>
            ))}

            <Pagination meta={services} search={searchQuery} />
        </PageLayoutLink>
    );
}
