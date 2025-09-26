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
                'block w-full font-bebas-neue transition-colors',
                'bg-[#2A5196] text-white hover:bg-[#18335c]',
                'px-3 py-2 text-md rounded-xl text-[20px] text-center',
                'sm:px-4 sm:py-2.5 sm:text-[20px]',
                'md:px-4.5 md:py-2 md:text-[22px] tracking-wide',
                isActive && 'bg-[#18335c]',
            )}
        >
            {title}
        </Link>
    );
}
