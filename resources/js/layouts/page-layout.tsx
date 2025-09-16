import { Breadcrumbs } from '@/components/breadcrumbs';
import ButtonLinks from '@/components/landing/button-links';
import CopyRight from '@/components/landing/copyright';
import Footer from '@/components/landing/footer';
import Header from '@/components/landing/header';
import { BreadcrumbItem } from '@/types';
import { usePage } from '@inertiajs/react';

interface LinkItem {
    title: string;
    href: string;
}

interface PageLayoutProps {
    sideBarTitle: string;
    title: string;
    breadcrumbs: BreadcrumbItem[];
    links: LinkItem[];
    heroImageUrl?: string;
    children: React.ReactNode;
}

export function PageLayout({ sideBarTitle, title, breadcrumbs, links, heroImageUrl, children }: PageLayoutProps) {
    const { url } = usePage();
    return (
        <>
            <Header />
            <section className="pt-16" id="hero">
                <div
                    className="h-56 bg-[linear-gradient(to_left,rgba(0,92,255,0),rgba(22,55,110,1))] bg-cover bg-center md:h-64"
                    style={
                        heroImageUrl
                            ? { backgroundImage: `linear-gradient(to left, rgba(0,92,255,0), rgba(22,55,110,1)), url('${heroImageUrl}')` }
                            : {}
                    }
                >
                    <div className="mx-auto flex h-full max-w-7xl flex-col items-start justify-end p-5 md:px-0 md:py-5">
                        <h2 className="font-roboto-slab text-3xl font-bold text-white drop-shadow-lg md:text-4xl">{title}</h2>
                        <Breadcrumbs breadcrumbs={breadcrumbs} className="text-white" />
                    </div>
                </div>
            </section>

            <section className="p-5 md:px-0 md:py-8">
                <div className="mx-auto max-w-7xl">
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-7 md:gap-10">
                        <div className="md:col-span-2">
                            <h3 className="font-roboto-slab text-3xl font-semibold text-[#033384] dark:text-white">{sideBarTitle}</h3>
                            <hr className="my-3 border-gray-500 md:my-4 dark:border-neutral-500" />
                            <div className="space-y-1.5">
                                {links.map(({ title, href }) => (
                                    <ButtonLinks key={href} title={title} href={href} isActive={url === href} />
                                ))}
                            </div>
                        </div>
                        <div className="md:col-span-5 min-h-130">{children}</div>
                    </div>
                </div>
            </section>
            <Footer />
            <CopyRight />
        </>
    );
}
