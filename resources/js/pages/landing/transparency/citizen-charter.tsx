import PDFEmbed from '@/components/landing/pdf-embed';
import { transparencyLinks } from '@/data/navigation-links';
import { PageLayoutLink } from '@/layouts/page-layout-links';
import { home } from '@/routes';
import { citizenCharter } from '@/routes/landing';
import { BreadcrumbItem } from '@/types';
const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Home', href: home().url },
    { title: 'Citizen Charter', href: citizenCharter().url },
];

export default function CitizenCharter() {
    return (
        <PageLayoutLink
            sideBarTitle="Transparency Links"
            title="Citizen Charter"
            breadcrumbs={breadcrumbs}
            links={transparencyLinks}
            heroImageUrl="/images/hero/capitol.webp"
        >
            <div className="mb-7">
                <PDFEmbed path="/downloads/citizen-charter/citizens-charter-2025-1st-edition.pdf" />
            </div>
            <a href="/downloads/citizen-charter/citizens-charter-2025-1st-edition.pdf" download={true} className="w-auto rounded-[20px] bg-[#244478] px-4 py-3 text-center font-roboto-slab text-sm font-medium text-white hover:bg-[#18335c] lg:px-5 lg:py-3 lg:text-base">Download</a>
        </PageLayoutLink>
    );
}
