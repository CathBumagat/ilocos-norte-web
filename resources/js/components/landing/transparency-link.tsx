import { Link } from '@inertiajs/react';

type Transparency = {
    id: number;
    title: string;
    date: string;
};

export const TransparencyLink = ({ transparency, type = 'bid' }: { transparency: Transparency; type?: 'bid' | 'financial' }) => {
    return (
        <div>
            <Link href={`/${type}/${transparency.id}`} className="block font-roboto-slab text-sm/5 font-bold text-primary-blue hover:underline">
                {transparency.title}
            </Link>
            <p className="font-roboto-slab text-xs/5 font-bold text-gray-700">{transparency.date}</p>
        </div>
    );
};
