import { newsPage } from '@/routes/landing';
import type { News } from '@/types/news';
import { Link } from '@inertiajs/react';

export const CardNews = ({ articles }: { articles: News }) => {
    return (
        <div className="flex flex-col rounded-xl bg-white p-4">
            <div className="mb-2">
                <Link href={newsPage(articles.slug).url} className="mb-1 font-bebas-neue text-base text-primary-blue hover:underline">
                    <img src={articles.image_path} alt="" className="h-32 w-full rounded-lg object-cover" />
                </Link>
            </div>
            <div className="mb-5 space-y-1.5">
                <h4 className="font-bebas-neue text-base text-primary-blue">{articles.category}</h4>
                <h3 className="font-bebas-neue text-lg/5 text-gray-950">{articles.title}</h3>
                <p className="line-clamp-3 font-roboto text-sm text-gray-500">{articles.body}</p>
            </div>

            <div className="mt-auto flex flex-row items-center justify-between">
                <p className="mb-1 font-bebas-neue text-base text-primary-blue">
                    {new Intl.DateTimeFormat('default', { year: 'numeric', month: 'long', day: 'numeric' }).format(new Date(articles.date_published))}
                </p>
                <Link href={newsPage(articles.slug).url} className="mb-1 font-bebas-neue text-base text-primary-blue hover:underline">
                    READ MORE
                </Link>
            </div>
        </div>
    );
};
