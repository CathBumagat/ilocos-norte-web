import { CardNews } from '@/components/landing/card-news';
import { PageLayoutPlain } from '@/layouts/page-layout-plain';
import { home } from '@/routes';

import { news } from '@/data/news';
import { BreadcrumbItem } from '@/types';
import ButtonCard from '@/components/landing/button-card';
import Pagination from '@/components/landing/pagination';
const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Home', href: home().url },
    { title: 'News', href: '#' },
];
export default function News() {
    return (
        <PageLayoutPlain title="News" breadcrumbs={breadcrumbs} heroImageUrl="/images/hero/capitol.webp">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-7 md:gap-10">
                <div className="order-2 min-h-130 md:order-1 md:col-span-5">
                    {' '}
                    <div className="grid grid-cols-1 gap-2 md:grid-cols-3 md:gap-3 lg:grid-cols-3">
                        {news.map((item, index) => (
                            <CardNews news={item} key={index} />
                        ))}
                    </div>
                    <Pagination />
                </div>
                <div className="order-1 md:order-2 md:col-span-2">
                    {' '}
                    <ButtonCard title="Transparency" link="/transparency" />
                </div>
            </div>
        </PageLayoutPlain>
    );
}
