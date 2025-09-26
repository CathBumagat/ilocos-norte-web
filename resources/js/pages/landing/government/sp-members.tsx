import Heading from '@/components/landing/heading';
import { governmentLinks } from '@/data/navigation-links';
import { PageLayoutLink } from '@/layouts/page-layout-links';
import { home } from '@/routes';
import { spMembers, spMembersPage } from '@/routes/landing';
import { BreadcrumbItem } from '@/types';
import { Official } from '@/types/officials';
import { Link } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Home', href: home().url },
    { title: 'SP Members', href: spMembers().url },
];
export default function ({ officials }: { officials: Official[] }) {
    return (
        <PageLayoutLink
            sideBarTitle="Government Links"
            title="SP Members"
            breadcrumbs={breadcrumbs}
            links={governmentLinks}
            heroImageUrl="/images/hero/capitol.webp"
        >
            <div id="first_district" className="mb-10">
                <Heading title="First District Board Members" className="mb-4" />

                <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2 lg:grid-cols-3">
                    {officials
                        .filter((official) => official.position.includes('1st')) // filter by district
                        .map((official) => (
                            <div key={official.id} className="group relative h-90 w-full overflow-hidden bg-white drop-shadow-2xl">
                                <Link href={spMembersPage(official.slug).url}>
                                    {/* Background image */}
                                    <img
                                        src="/images/officials/sp-members/joefrey-saguid.png"
                                        loading="lazy"
                                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />

                                    {/* Text content */}
                                    <div className="absolute bottom-0 left-0 w-full bg-[linear-gradient(to_top,rgba(3,51,132,0.8),rgba(3,51,132,0.8)),url('/images/misc/abele.jpg')] bg-cover bg-center py-2 text-center">
                                        <h3 className="font-roboto-slab text-lg font-bold text-white uppercase">{official.name}</h3>
                                        <p className="font-roboto text-xs text-gray-200">{official.position}</p>
                                    </div>
                                </Link>
                            </div>
                        ))}
                </div>
            </div>
            <div id="second_district" className="mb-10">
                <Heading title="Second District Board Members" className="mb-4" />

                <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2 lg:grid-cols-3">
                    {officials
                        .filter((official) => official.position.includes('2nd')) // filter by district
                        .map((official) => (
                            <div key={official.id} className="group relative h-90 w-full overflow-hidden bg-white drop-shadow-2xl">
                                <Link href={spMembersPage(official.slug).url}>
                                    {/* Background image */}
                                    <img
                                        src="/images/officials/sp-members/joefrey-saguid.png"
                                        loading="lazy"
                                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />

                                    {/* Text content */}
                                    <div className="absolute bottom-0 left-0 w-full bg-[linear-gradient(to_top,rgba(3,51,132,0.8),rgba(3,51,132,0.8)),url('/images/misc/abele.jpg')] bg-cover bg-center py-2 text-center">
                                        <h3 className="font-roboto-slab text-lg font-bold text-white uppercase">{official.name}</h3>
                                        <p className="font-roboto text-xs text-gray-200">{official.position}</p>
                                    </div>
                                </Link>
                            </div>
                        ))}
                </div>
            </div>
        </PageLayoutLink>
    );
}
