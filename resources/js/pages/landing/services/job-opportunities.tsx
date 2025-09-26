import { servicesLinks } from '@/data/navigation-links';
import { PageLayoutLink } from '@/layouts/page-layout-links';
import { home } from '@/routes';
import { jobOpportunities } from '@/routes/landing';
import { BreadcrumbItem } from '@/types';
const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Home', href: home().url },
    { title: 'Job Opportunities', href: jobOpportunities().url },
];

export default function JobOpportunities() {
    return (
        <PageLayoutLink
            sideBarTitle="Services Links"
            title="Job Opportunities"
            breadcrumbs={breadcrumbs}
            links={servicesLinks}
            heroImageUrl="/images/hero/capitol.webp"
        >
            Test
        </PageLayoutLink>
    );
}
