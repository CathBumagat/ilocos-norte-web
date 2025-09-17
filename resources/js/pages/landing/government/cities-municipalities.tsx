import { governmentLinks } from '@/data/navigation-links';
import { PageLayout } from '@/layouts/page-layout';
import { home } from '@/routes';
import { citiesMunicipalities } from '@/routes/landing';
import { BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Home', href: home().url },
    { title: 'City and Municipalities', href: citiesMunicipalities().url },
];

export default function () {
    return (
        <PageLayout
            sideBarTitle="Government Links"
            title="City and Municipalities"
            breadcrumbs={breadcrumbs}
            links={governmentLinks}
            heroImageUrl="/images/hero/capitol.webp"
        >
            Test
        </PageLayout>
    );
}
