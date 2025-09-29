import PDFEmbed from '@/components/landing/pdf-embed';
import { transparencyLinks } from '@/data/navigation-links';
import { PageLayoutLink } from '@/layouts/page-layout-links';
import { home } from '@/routes';
import { ecologicalProfile } from '@/routes/landing';
import { BreadcrumbItem } from '@/types';
const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Home', href: home().url },
    { title: 'Ecological Profile', href: ecologicalProfile().url },
];

export default function EcologicalProfile() {
    return (
        <PageLayoutLink
            sideBarTitle="Transparency Links"
            title="Ecological Profile"
            breadcrumbs={breadcrumbs}
            links={transparencyLinks}
            heroImageUrl="/images/hero/cultural.jpg"
        >
            <div className="mb-7">
                <PDFEmbed path="/downloads/eco-profile/2025-ecological-profile.pdf" />
            </div>
            <a
                href="/downloads/eco-profile/2025-ecological-profile.pdf"
                download={true}
                className="w-auto rounded-[20px] bg-[#244478] px-4 py-3 text-center font-roboto-slab text-sm font-medium text-white hover:bg-[#18335c] lg:px-5 lg:py-3 lg:text-base"
            >
                Download
            </a>
        </PageLayoutLink>
    );
}
