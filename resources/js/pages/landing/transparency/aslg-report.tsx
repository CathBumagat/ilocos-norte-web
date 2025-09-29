import { transparencyLinks } from '@/data/navigation-links';
import { PageLayoutLink } from '@/layouts/page-layout-links';
import { home } from '@/routes';
import { aslgReport } from '@/routes/landing';
import { BreadcrumbItem } from '@/types';
const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Home', href: home().url },
    { title: 'ASLG Report', href: aslgReport().url },
];

export default function ASLGReport() {
    return (
        <PageLayoutLink
            sideBarTitle="Transparency Links"
            title="ASLG Report"
            breadcrumbs={breadcrumbs}
            links={transparencyLinks}
            heroImageUrl="/images/hero/capitol_left.jpg"
        >
            <div className="mb-5">

            <img src="/images/misc/aslg.png" alt="ASLG Report" className="" loading="eager" />
            </div>
            <a
                href="https://drive.google.com/file/d/1bUpH8AWiSZyvfAFBhz3PoK8qQKt3d_qi/view"
                target="_blank"
                className="w-auto rounded-[20px] bg-[#244478] px-4 py-3 text-center font-roboto-slab text-sm font-medium text-white hover:bg-[#18335c] lg:px-5 lg:py-3 lg:text-base"
            >
                Download
            </a>
        </PageLayoutLink>
    );
}
