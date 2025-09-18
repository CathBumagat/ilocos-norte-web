import { Breadcrumbs } from '@/components/breadcrumbs';
import ButtonLinks from '@/components/landing/button-links';
import CopyRight from '@/components/landing/copyright';
import Footer from '@/components/landing/footer';
import Header from '@/components/landing/header';
import { BreadcrumbItem } from '@/types';
import { usePage } from '@inertiajs/react';
import { Link } from 'lucide-react';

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
                    className="h-64 bg-[linear-gradient(rgba(0,92,255,0),rgba(22,55,110,1))] bg-cover bg-center md:h-72"
                    style={heroImageUrl ? { backgroundImage: `linear-gradient(rgba(0,92,255,0), rgba(22,55,110,0.8)), url('${heroImageUrl}')` } : {}}
                >
                    <div className="mx-auto flex h-full max-w-7xl flex-col items-start justify-end p-5 md:px-0 md:py-7">
                        <h2 className="font-roboto-slab text-4xl font-bold text-white drop-shadow-lg md:text-5xl mb-3">{title}</h2>
                        <Breadcrumbs breadcrumbs={breadcrumbs} className='text-white' />
                    </div>
                </div>
            </section>
        
            <section className="bg-[#F2F2F2] p-5 md:px-0 md:py-7">
                <div className="mx-auto max-w-7xl">
                    <div className="mb-5">
                    </div>
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-7 md:gap-10">
                        <div className="order-2 min-h-130 md:order-1 md:col-span-5">{children}</div>
                        <div className="order-1 md:order-2 md:col-span-2">
                            <h3 className="font-roboto-slab text-3xl font-semibold text-primary-blue dark:text-white">
                                {' '}
                                <Link className="mr-2 inline-block" />
                                {sideBarTitle}
                            </h3>
                            <hr className="my-3 border-gray-500 md:my-4 dark:border-neutral-500" />
                            <div className="space-y-1.5">
                                {links.map(({ title, href }) => (
                                    <ButtonLinks key={href} title={title} href={href} isActive={url === href} />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
             
            <Footer />
            <CopyRight />
        </>
    );
}
