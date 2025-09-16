import { transparencyLinks } from '@/data/navigation-links';
import { PageLayout } from '@/layouts/page-layout';
import { home } from '@/routes';
import { financialReport } from '@/routes/landing';

import { BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Home', href: home().url },
    { title: 'Financial Reports', href: financialReport().url },
];

export default function FinancialReport() {
    return (
        <PageLayout
            sideBarTitle="Transparency Links"
            title="Financial Reports"
            breadcrumbs={breadcrumbs}
            links={transparencyLinks}
            heroImageUrl="/images/hero/capitol.webp"
        >
            Test
        </PageLayout>
    );
}
