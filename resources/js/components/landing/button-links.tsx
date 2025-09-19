import { Link } from '@inertiajs/react';
import clsx from 'clsx';

type ButtonLinksProps = {
    title: string;
    href: string;
    isActive?: boolean;
};

export default function ButtonLinks({
    title,
    href,

    isActive = false,
}: ButtonLinksProps) {
    return (
        <Link
            preserveScroll
            href={href}
            className={clsx(
                'block w-full font-roboto-slab font-medium transition-colors',
                'bg-[#2A5196] text-white hover:bg-[#18335c]',
                'px-3 py-2 text-sm',
                'sm:px-4 sm:py-2.5 sm:text-base',
                'md:px-4.5 md:py-2.5 md:text-lg',
                isActive && 'border-l-4 border-gray-400 bg-[#18335c]',
            )}
        >
            {title}
        </Link>
    );
}
