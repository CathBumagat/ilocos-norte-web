import { servicesLinks } from '@/data/navigation-links';
import { PageLayoutLink } from '@/layouts/page-layout-links';
import { home } from '@/routes';
import { agriKaDito } from '@/routes/landing';
import { BreadcrumbItem } from '@/types';
const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Home', href: home().url },
    { title: 'Agri Ka Dito', href: agriKaDito().url },
];

export default function AgriKaDito() {
    return (
        <PageLayoutLink
            sideBarTitle="Services Links"
            title="Agri Ka Dito"
            breadcrumbs={breadcrumbs}
            links={servicesLinks}
            heroImageUrl="/images/hero/capitol.webp"
        >
            Test
        </PageLayoutLink>
    );
}
