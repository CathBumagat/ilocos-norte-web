import { servicesLinks } from '@/data/navigation-links';
import { PageLayout } from '@/layouts/page-layout';
import { home } from '@/routes';
import { scholarship } from '@/routes/landing';
import { BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Home', href: home().url },
    { title: 'Scholarship', href: scholarship().url },
];

export default function Scholarship() {
    return (
        <PageLayout
            sideBarTitle="Services Links"
            title="Scholarship"
            breadcrumbs={breadcrumbs}
            links={servicesLinks}
            heroImageUrl="/images/hero/capitol.webp"
        >
            Test
        </PageLayout>
    );
}
