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
                'block w-full px-5 py-3 font-roboto-slab text-base font-medium transition-colors',
                'bg-[#2A5196] text-white hover:bg-[#18335c]',
                isActive && 'border-l-4 border-gray-400 bg-[#18335c]',
            )}
        >
            {title}
        </Link>
    );
}
