import { governmentLinks } from '@/data/navigation-links';
import { PageLayout } from '@/layouts/page-layout';
import { home } from '@/routes';
import { viceGovernor } from '@/routes/landing';
import { BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Home', href: home().url },
    { title: 'Vice Governor', href: viceGovernor().url },
];

export default function () {
    return (
        <PageLayout
            sideBarTitle="Government Links"
            title="Vice Governor"
            breadcrumbs={breadcrumbs}
            links={governmentLinks}
            heroImageUrl="/images/hero/capitol.webp"
        >
            
        </PageLayout>
    );
}
