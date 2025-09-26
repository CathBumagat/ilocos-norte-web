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
            Test
        </PageLayoutLink>
    );
}
