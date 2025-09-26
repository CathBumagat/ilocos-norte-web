import { CardNews } from '@/components/landing/card-news';
import { PageLayoutPlain } from '@/layouts/page-layout-plain';
import { home } from '@/routes';

import ButtonCard from '@/components/landing/button-card';
import Pagination from '@/components/landing/pagination';
import { BreadcrumbItem } from '@/types';
import { NewsPagination } from '@/types/news';
const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Home', href: home().url },
    { title: 'News', href: '#' },
];
export default function News({ articles }: { articles: NewsPagination }) {
    return (
        <PageLayoutPlain title="News" breadcrumbs={breadcrumbs} heroImageUrl="/images/hero/capitol.webp">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-7 md:gap-10">
                <div className="order-2 min-h-130 md:order-1 md:col-span-5">
                    {' '}
                    <div className="grid grid-cols-1 gap-2 md:grid-cols-3 md:gap-3 lg:grid-cols-3">
                        {articles.data.map((item, index) => (
                            <CardNews articles={item} key={index} />
                        ))}
                    </div>
                    <Pagination meta={articles} />
                </div>
                <div className="order-1 md:order-2 md:col-span-2">
                    {' '}
                    <ButtonCard title="Transparency" link="/transparency" />
                </div>
            </div>
        </PageLayoutPlain>
    );
}
