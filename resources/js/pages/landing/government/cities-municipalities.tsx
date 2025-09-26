import Heading from '@/components/landing/heading';
import { municipalities } from '@/data/municipalities';
import { governmentLinks } from '@/data/navigation-links';
import { PageLayoutLink } from '@/layouts/page-layout-links';
import { home } from '@/routes';
import { citiesMunicipalities } from '@/routes/landing';
import { BreadcrumbItem } from '@/types';
const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Home', href: home().url },
    { title: 'City and Municipalities', href: citiesMunicipalities().url },
];

export default function () {
    return (
        <PageLayoutLink
            sideBarTitle="Government Links"
            title="City and Municipalities"
            breadcrumbs={breadcrumbs}
            links={governmentLinks}
            heroImageUrl="/images/hero/capitol.webp"
        >
            <div className="mb-4">
                <Heading title="District 1" className="text-center md:text-left" />
                <div className="grid grid-cols-2 gap-6 p-6 md:grid-cols-3 lg:grid-cols-5">
                    {municipalities
                        .filter((municipality) => municipality.district === 1)
                        .map((municipality, index) => (
                            <div key={index} className="flex flex-col items-center p-6">
                                <img
                                    src={`/images/municipalities/${municipality.name.toLowerCase().replace(/\s+/g, '-')}.png`}
                                    alt={municipality.name}
                                    loading="lazy"
                                    className="mb-4 size-20"
                                />
                                <h2 className="font-roboto-slab text-lg font-semibold text-gray-900">{municipality.name}</h2>
                                <p className="text-sm text-gray-600">{municipality.zipcode}</p>
                            </div>
                        ))}
                </div>
            </div>
            <div className="mb-4">
                <Heading title="District 2" className="text-center md:text-left" />
                <div className="grid grid-cols-2 gap-6 p-6 md:grid-cols-3 lg:grid-cols-5">
                    {municipalities
                        .filter((municipality) => municipality.district === 2)
                        .map((municipality, index) => (
                            <div key={index} className="flex flex-col items-center p-6">
                                <img
                                    src={`/images/municipalities/${municipality.name.toLowerCase().replace(/\s+/g, '-')}.png`}
                                    alt={municipality.name}
                                    loading="lazy"
                                    className="mb-4 size-20"
                                />
                                <h2 className="font-roboto-slab text-lg font-semibold text-gray-900">{municipality.name}</h2>
                                <p className="text-sm text-gray-600">{municipality.zipcode}</p>
                            </div>
                        ))}
                </div>
            </div>
        </PageLayoutLink>
    );
}
