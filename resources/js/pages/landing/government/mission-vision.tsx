import { governmentLinks } from '@/data/navigation-links';
import { PageLayout } from '@/layouts/page-layout';
import { home } from '@/routes';
import { missionVision } from '@/routes/landing';
import { BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Home', href: home().url },
    { title: 'Mission and Vision', href: missionVision().url },
];

export default function () {
    return (
        <PageLayout
            sideBarTitle="Government Links"
            title="Mission and Vision"
            breadcrumbs={breadcrumbs}
            links={governmentLinks}
            heroImageUrl="/images/hero/capitol.webp"
        >
            Test
        </PageLayout>
    );
}
