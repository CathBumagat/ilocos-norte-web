import { Link } from '@inertiajs/react';

import { CardNewsProp } from '@/types/news';

export const CardNews = ({ news }: { news: CardNewsProp }) => {
    return (
        <div className="flex flex-col rounded-xl bg-white p-4">
            <div className="mb-2">
                <Link href="#" className="mb-1 font-bebas-neue text-base text-primary-blue hover:underline">
                    <img src={news.imageSrc} alt="" className="h-32 w-full rounded-lg object-cover" />
                </Link>
            </div>
            <div className="mb-5 space-y-1.5">
                <h4 className="font-bebas-neue text-base text-primary-blue">{news.category}</h4>
                <h3 className="font-bebas-neue text-lg/5 text-gray-950">{news.title}</h3>
                <p className="font-roboto text-sm text-gray-500">{news.description}</p>
            </div>

            <div className="mt-auto flex flex-row items-center justify-between">
                <p className="mb-1 font-bebas-neue text-base text-primary-blue">{news.date}</p>
                <Link href="#" className="mb-1 font-bebas-neue text-base text-primary-blue hover:underline">
                    READ MORE
                </Link>
            </div>
        </div>
    );
};
