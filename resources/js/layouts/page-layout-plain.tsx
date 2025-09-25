import { Breadcrumbs } from '@/components/breadcrumbs';
import CopyRight from '@/components/landing/copyright';
import Footer from '@/components/landing/footer';
import Header from '@/components/landing/header';

import { PageLayoutProps } from '@/types/page-layout';

export function PageLayoutPlain({ title, breadcrumbs, heroImageUrl, children }: PageLayoutProps) {
    return (
        <>
            <Header />
            <section className="pt-16" id="hero">
                <div
                    className="h-48 bg-[linear-gradient(rgba(0,92,255,0),rgba(22,55,110,1))] bg-cover bg-center md:h-56"
                    style={heroImageUrl ? { backgroundImage: `linear-gradient(rgba(0,92,255,0), rgba(22,55,110,0.8)), url('${heroImageUrl}')` } : {}}
                >
                    <div className="mx-auto flex h-full max-w-7xl flex-col items-start justify-end p-5 md:px-0 md:py-7">
                        <h2 className="mb-3 font-roboto-slab text-4xl font-bold text-white drop-shadow-lg md:text-5xl">{title}</h2>
                        <Breadcrumbs breadcrumbs={breadcrumbs} className="text-white" />
                    </div>
                </div>
            </section>

            <section className="bg-[#F2F2F2] p-5 md:px-0 md:py-10">
                <div className="mx-auto max-w-7xl min-h-130 ">{children}</div>
            </section>

            <Footer />
            <CopyRight />
        </>
    );
}
