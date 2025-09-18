import { governmentLinks } from '@/data/navigation-links';
import { PageLayout } from '@/layouts/page-layout';
import { home } from '@/routes';
import { departmentOffice } from '@/routes/landing';
import { BreadcrumbItem } from '@/types';
import { router } from '@inertiajs/react';
import { BadgeCheck, Globe2, Mail, MapPin, Phone } from 'lucide-react';
import { useEffect, useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Home', href: home().url },
    { title: 'Department and Offices', href: departmentOffice().url },
];

interface Office {
    id: number;
    name: string;
    location: string;
    head: string;
    email: string;
    phone: string;
    is_featured: boolean;
    social_media: string;
    website: string;
    logo?: string;
}

export default function DepartmentOffices({ offices, search }: { offices: Office[]; search?: string }) {
    const [searchQuery, setSearchQuery] = useState(search || '');

    useEffect(() => {
        const handler = setTimeout(() => {
            const params = searchQuery.trim() ? { search: searchQuery } : {};

            router.get(departmentOffice().url, params, {
                preserveState: true,
                replace: true,
                preserveScroll: true,
                only: ['offices'],
                showProgress: false,
            });
        }, 500);

        return () => clearTimeout(handler);
    }, [searchQuery]);

    useEffect(() => {
        setSearchQuery(search || '');
    }, [search]);

    return (
        <PageLayout
            sideBarTitle="Government Links"
            title="Department and Offices"
            breadcrumbs={breadcrumbs}
            links={governmentLinks}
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
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-2">
                {offices.map((office) => (
                    <div className="bg-white p-4 transition hover:shadow-md" key={office.id}>
                        <div className="mb-3 flex items-center gap-2">
                            <img src={office.logo ?? '/images/logos/ilocosnorte.png'} alt="" className="size-15" />
                            <div>
                                <h3 className="font-roboto-slab text-xl/5 font-semibold text-gray-900">{office.name}</h3>
                                <p className="text-gray-700">{office.head ?? 'N/A'}</p>
                            </div>
                        </div>
                        <p className="text-sm text-gray-600">
                            <MapPin className="mr-1 inline-block" size={16} /> {office.location ?? 'N/A'}
                        </p>
                        <p className="text-sm text-gray-600">
                            <Mail className="mr-1 inline-block" size={16} /> {office.email ?? 'N/A'}
                        </p>
                        <p className="text-sm text-gray-600">
                            <Phone className="mr-1 inline-block" size={16} /> {office.phone ?? 'N/A'}
                        </p>
                        {office.website ? (
                            <a className="text-sm text-gray-600 hover:underline" href={office.website}>
                                <Globe2 className="mr-1 inline-block" size={16} /> {office.website}
                            </a>
                        ) : (
                            <p className="text-sm text-gray-600">
                                <Globe2 className="mr-1 inline-block" size={16} /> N/A
                            </p>
                        )}

                        <p className="text-sm text-gray-600">
                            <BadgeCheck className="mr-1 inline-block" size={16} /> {office.social_media || 'N/A'}
                        </p>
                    </div>
                ))}
            </div>
        </PageLayout>
    );
}
