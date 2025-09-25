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
            heroImageUrl="/images/hero/capitol.webp"
        >
            Test
        </PageLayoutLink>
    );
}
