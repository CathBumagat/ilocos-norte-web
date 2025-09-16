import { Link } from '@inertiajs/react';
import { ReactNode } from 'react';

type ButtonCardProps = {
    title: string;
    link: string;
    children?: ReactNode; // allow optional children like icons
};

export default function ButtonCard({ title, link, children }: ButtonCardProps) {
    return (
        <Link
            href={link}
            className="flex w-full items-center justify-start gap-x-5 rounded-xl bg-[#244478] px-6 py-3.5 text-center font-roboto-slab text-base font-medium text-white hover:bg-[#18335c] md:w-80"
        >
            {children}
            {title}
        </Link>
    );
}
