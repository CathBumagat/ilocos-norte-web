import { ReactNode } from "react";

type ButtonCardProps = {
    title: string;
    link: string;
    children?: ReactNode; // allow optional children like icons
};

export default function ButtonCard({ title, link, children }: ButtonCardProps) {
    return (
        <a
            href={link}
            className="flex items-center justify-start gap-x-5 w-full md:w-80 rounded-xl bg-[#244478] px-6 py-3.5 text-center font-roboto-slab text-base font-medium hover:bg-[#18335c]"
        >
          

            {children}
            {title}
        
        </a>
    );
}
