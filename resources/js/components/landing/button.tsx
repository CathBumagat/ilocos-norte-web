import { Link } from '@inertiajs/react';

type ButtonProps = {
    title: string;
    link: string;
};

export default function Button({ title, link }: ButtonProps) {
    return (
        <Link
            href={link}
            className="w-auto rounded-[20px] bg-[#244478] px-4 py-3 text-center font-roboto-slab text-sm font-medium text-white hover:bg-[#18335c] lg:px-5 lg:py-3 lg:text-base"
        >
            {title}
        </Link>
    );
}
