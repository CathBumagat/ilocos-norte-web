import Heading from '@/components/landing/heading';
import { governmentLinks } from '@/data/navigation-links';
import { PageLayout } from '@/layouts/page-layout';
import { home } from '@/routes';
import { spMembers, spMembersPage } from '@/routes/landing';
import { BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Home', href: home().url },
    { title: 'SP Members', href: spMembers().url },
];

export default function () {
    return (
        <PageLayout
            sideBarTitle="Government Links"
            title="SP Members"
            breadcrumbs={breadcrumbs}
            links={governmentLinks}
            heroImageUrl="/images/hero/capitol.webp"
        >
            <div id="first_district" className="mb-10">
                <Heading title="First District Board Members" className="mb-4" />

                <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2 lg:grid-cols-3">
                    <div className="group relative h-90 w-full overflow-hidden bg-white drop-shadow-2xl">
                        <a href={spMembersPage('joefrey-saguid').url}>
                            {/* Background image */}
                            <img
                                src="/images/officials/sp-members/joefrey-saguid.png"
                                loading="lazy"
                                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />

                            {/* Text content */}
                            <div className="absolute bottom-0 left-0 w-full bg-[linear-gradient(to_top,rgba(3,51,132,0.8),rgba(3,51,132,0.8)),url('/images/misc/abele.jpg')] bg-cover bg-center py-2 text-center">
                                <h3 className="font-roboto-slab text-lg font-bold text-white uppercase">Joefrey Saguid</h3>
                                <p className="font-roboto text-xs text-gray-200">Disctrict II Board Member</p>
                            </div>
                        </a>
                    </div>
                    <div className="group relative h-90 w-full overflow-hidden bg-white drop-shadow-2xl">
                        <a href="#">
                            {/* Background image */}
                            <img
                                src="/images/officials/sp-members/joefrey-saguid.png"
                                loading="lazy"
                                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />

                            {/* Text content */}
                            <div className="absolute bottom-0 left-0 w-full bg-[linear-gradient(to_top,rgba(3,51,132,0.8),rgba(3,51,132,0.8)),url('/images/misc/abele.jpg')] bg-cover bg-center py-2 text-center">
                                <h3 className="font-roboto-slab text-lg font-bold text-white uppercase">Joefrey Saguid</h3>
                                <p className="font-roboto text-xs text-gray-200">Disctrict II Board Member</p>
                            </div>
                        </a>
                    </div>
                    <div className="group relative h-90 w-full overflow-hidden bg-white drop-shadow-2xl">
                        <a href="#">
                            {/* Background image */}
                            <img
                                src="/images/officials/sp-members/joefrey-saguid.png"
                                loading="lazy"
                                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />

                            {/* Text content */}
                            <div className="absolute bottom-0 left-0 w-full bg-[linear-gradient(to_top,rgba(3,51,132,0.8),rgba(3,51,132,0.8)),url('/images/misc/abele.jpg')] bg-cover bg-center py-2 text-center">
                                <h3 className="font-roboto-slab text-lg font-bold text-white uppercase">Joefrey Saguid</h3>
                                <p className="font-roboto text-xs text-gray-200">Disctrict II Board Member</p>
                            </div>
                        </a>
                    </div>
                    <div className="group relative h-90 w-full overflow-hidden bg-white drop-shadow-2xl">
                        <a href="#">
                            {/* Background image */}
                            <img
                                src="/images/officials/sp-members/joefrey-saguid.png"
                                loading="lazy"
                                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />

                            {/* Text content */}
                            <div className="absolute bottom-0 left-0 w-full bg-[linear-gradient(to_top,rgba(3,51,132,0.8),rgba(3,51,132,0.8)),url('/images/misc/abele.jpg')] bg-cover bg-center py-2 text-center">
                                <h3 className="font-roboto-slab text-lg font-bold text-white uppercase">Joefrey Saguid</h3>
                                <p className="font-roboto text-xs text-gray-200">Disctrict II Board Member</p>
                            </div>
                        </a>
                    </div>
                    <div className="group relative h-90 w-full overflow-hidden bg-white drop-shadow-2xl">
                        <a href="#">
                            {/* Background image */}
                            <img
                                src="/images/officials/sp-members/joefrey-saguid.png"
                                loading="lazy"
                                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />

                            {/* Text content */}
                            <div className="absolute bottom-0 left-0 w-full bg-[linear-gradient(to_top,rgba(3,51,132,0.8),rgba(3,51,132,0.8)),url('/images/misc/abele.jpg')] bg-cover bg-center py-2 text-center">
                                <h3 className="font-roboto-slab text-lg font-bold text-white uppercase">Joefrey Saguid</h3>
                                <p className="font-roboto text-xs text-gray-200">Disctrict II Board Member</p>
                            </div>
                        </a>
                    </div>
                    <div className="group relative h-90 w-full overflow-hidden bg-white drop-shadow-2xl">
                        <a href="#">
                            {/* Background image */}
                            <img
                                src="/images/officials/sp-members/joefrey-saguid.png"
                                loading="lazy"
                                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />

                            {/* Text content */}
                            <div className="absolute bottom-0 left-0 w-full bg-[linear-gradient(to_top,rgba(3,51,132,0.8),rgba(3,51,132,0.8)),url('/images/misc/abele.jpg')] bg-cover bg-center py-2 text-center">
                                <h3 className="font-roboto-slab text-lg font-bold text-white uppercase">Joefrey Saguid</h3>
                                <p className="font-roboto text-xs text-gray-200">Disctrict II Board Member</p>
                            </div>
                        </a>
                    </div>
                </div>
            </div>
            <div id="second_disctrict">
                <Heading title="Second District Board Members" className="mb-4" />

                <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2 lg:grid-cols-3">
                    <div className="group relative h-90 w-full overflow-hidden bg-white drop-shadow-2xl">
                        <a href="#">
                            {/* Background image */}
                            <img
                                src="/images/officials/sp-members/joefrey-saguid.png"
                                loading="lazy"
                                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />

                            {/* Text content */}
                            <div className="absolute bottom-0 left-0 w-full bg-[linear-gradient(to_top,rgba(3,51,132,0.8),rgba(3,51,132,0.8)),url('/images/misc/abele.jpg')] bg-cover bg-center py-2 text-center">
                                <h3 className="font-roboto-slab text-lg font-bold text-white uppercase">Joefrey Saguid</h3>
                                <p className="font-roboto text-xs text-gray-200">Disctrict II Board Member</p>
                            </div>
                        </a>
                    </div>
                    <div className="group relative h-90 w-full overflow-hidden bg-white drop-shadow-2xl">
                        <a href="#">
                            {/* Background image */}
                            <img
                                src="/images/officials/sp-members/joefrey-saguid.png"
                                loading="lazy"
                                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />

                            {/* Text content */}
                            <div className="absolute bottom-0 left-0 w-full bg-[linear-gradient(to_top,rgba(3,51,132,0.8),rgba(3,51,132,0.8)),url('/images/misc/abele.jpg')] bg-cover bg-center py-2 text-center">
                                <h3 className="font-roboto-slab text-lg font-bold text-white uppercase">Joefrey Saguid</h3>
                                <p className="font-roboto text-xs text-gray-200">Disctrict II Board Member</p>
                            </div>
                        </a>
                    </div>
                    <div className="group relative h-90 w-full overflow-hidden bg-white drop-shadow-2xl">
                        <a href="#">
                            {/* Background image */}
                            <img
                                src="/images/officials/sp-members/joefrey-saguid.png"
                                loading="lazy"
                                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />

                            {/* Text content */}
                            <div className="absolute bottom-0 left-0 w-full bg-[linear-gradient(to_top,rgba(3,51,132,0.8),rgba(3,51,132,0.8)),url('/images/misc/abele.jpg')] bg-cover bg-center py-2 text-center">
                                <h3 className="font-roboto-slab text-lg font-bold text-white uppercase">Joefrey Saguid</h3>
                                <p className="font-roboto text-xs text-gray-200">Disctrict II Board Member</p>
                            </div>
                        </a>
                    </div>
                    <div className="group relative h-90 w-full overflow-hidden bg-white drop-shadow-2xl">
                        <a href="#">
                            {/* Background image */}
                            <img
                                src="/images/officials/sp-members/joefrey-saguid.png"
                                loading="lazy"
                                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />

                            {/* Text content */}
                            <div className="absolute bottom-0 left-0 w-full bg-[linear-gradient(to_top,rgba(3,51,132,0.8),rgba(3,51,132,0.8)),url('/images/misc/abele.jpg')] bg-cover bg-center py-2 text-center">
                                <h3 className="font-roboto-slab text-lg font-bold text-white uppercase">Joefrey Saguid</h3>
                                <p className="font-roboto text-xs text-gray-200">Disctrict II Board Member</p>
                            </div>
                        </a>
                    </div>
                </div>
            </div>
        </PageLayout>
    );
}
