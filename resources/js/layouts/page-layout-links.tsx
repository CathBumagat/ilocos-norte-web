import { Breadcrumbs } from '@/components/breadcrumbs';
import ButtonLinks from '@/components/landing/button-links';
import CopyRight from '@/components/landing/copyright';
import Footer from '@/components/landing/footer';
import Header from '@/components/landing/header';
import { PageLayoutProps } from '@/types/page-layout';
import { usePage } from '@inertiajs/react';

export function PageLayoutLink({ sideBarTitle, title, breadcrumbs, links, heroImageUrl, children }: PageLayoutProps) {
    const { url } = usePage();
    return (
        <>
            <Header />
            <section className="pt-16" id="hero">
                <div
                    className="h-56 bg-[linear-gradient(rgba(0,92,255,0),rgba(22,55,110,1))] bg-cover bg-center md:h-120"
                    style={heroImageUrl ? { backgroundImage: `linear-gradient(rgba(0,92,255,0), rgba(22,55,110,0.8)), url('${heroImageUrl}')` } : {}}
                >
                    <div className="mx-auto flex h-full max-w-7xl flex-col items-start justify-end p-5 md:px-0 md:py-7">
                        <h2 className="mb-3 font-roboto-slab text-4xl font-bold text-white drop-shadow-lg md:text-5xl">{title}</h2>
                        <Breadcrumbs breadcrumbs={breadcrumbs} className="text-white" />
                    </div>
                </div>
            </section>

            <section className="bg-[#F2F2F2] p-5 md:px-0 md:py-10">
                <div className="mx-auto max-w-7xl">
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-7 md:gap-10">
                        <div className="order-2 min-h-130 md:order-1 md:col-span-5">{children}</div>
                        <div className="order-1 hidden md:order-2 md:col-span-2 lg:block">
                            <div className="sticky top-30">
                                {' '}
                                {/* 👈 stick on scroll */}
                                <div className="rounded-t-2xl bg-light-blue">
                                    <h3 className="py-3 text-center font-bebas-neue text-3xl leading-none tracking-wide text-white">
                                        {sideBarTitle}
                                    </h3>
                                </div>
                                <div className="rounded-b-2xl bg-white px-7 py-5">
                                    <div className="space-y-1.5">
                                        {links?.map(({ title, href }) => (
                                            <ButtonLinks key={href} title={title} href={href} isActive={url.startsWith(href)} />
                                        ))}
                                    </div>
                                </div>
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
