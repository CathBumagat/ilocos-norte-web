import { transparencyLinks } from '@/data/navigation-links';
import { PageLayoutLink } from '@/layouts/page-layout-links';
import { home } from '@/routes';
import { aslgReport } from '@/routes/landing';
import { BreadcrumbItem } from '@/types';
const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Home', href: home().url },
    { title: 'ASLG Report', href: aslgReport().url },
];

export default function ASLGReport() {
    return (
        <PageLayoutLink
            sideBarTitle="Transparency Links"
            title="ASLG Report"
            breadcrumbs={breadcrumbs}
            links={transparencyLinks}
            heroImageUrl="/images/carousel/image-2.jpg"
        >
            Test
        </PageLayoutLink>
    );
}
