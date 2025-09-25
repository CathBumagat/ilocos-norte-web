import { servicesLinks } from '@/data/navigation-links';
import { PageLayoutLink } from '@/layouts/page-layout-links';
import { home } from '@/routes';
import { scholarship } from '@/routes/landing';
import { BreadcrumbItem } from '@/types';
const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Home', href: home().url },
    { title: 'Scholarship', href: scholarship().url },
];

export default function Scholarship() {
    return (
        <PageLayoutLink
            sideBarTitle="Services Links"
            title="Scholarship"
            breadcrumbs={breadcrumbs}
            links={servicesLinks}
            heroImageUrl="/images/hero/capitol.webp"
        >
            Test
        </PageLayoutLink>
    );
}
