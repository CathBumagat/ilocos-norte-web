import { PageLayout } from '@/layouts/page-layout';
import { home } from '@/routes';
import { BreadcrumbItem } from '@/types';
import {transparencyLinks} from '@/data/navigation-links';
import { downloadableForms } from '@/routes/landing';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Home', href: home().url },
    { title: 'Downloadable Forms', href: downloadableForms().url },
];



export default function DownloadableForms() {
    return (
        <PageLayout sideBarTitle="Transparency Links" title="Downloadable Forms" breadcrumbs={breadcrumbs} links={transparencyLinks} heroImageUrl="/images/hero/capitol.webp">
            Test
        </PageLayout>
    );
}
