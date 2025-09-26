import { PageLayoutPlain } from '@/layouts/page-layout-plain';
import { home } from '@/routes';
import { news as newsRoute } from '@/routes/landing';
import { BreadcrumbItem } from '@/types';
import { News } from '@/types/news';

export default function NewsPage({ article }: { article: News }) {
    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Home', href: home().url },
        { title: 'News', href: newsRoute().url },
        { title: article.title, href: '#' },
    ];

    return (
        <PageLayoutPlain title={article.title} breadcrumbs={breadcrumbs} heroImageUrl="/images/hero/capitol.webp">
            Test
        </PageLayoutPlain>
    );
}
