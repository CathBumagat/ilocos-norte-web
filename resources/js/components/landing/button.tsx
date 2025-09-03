type ButtonProps = {
    title: string;
    link: string;
};

export default function Button({ title, link }: ButtonProps) {
    return (
        <a
            href={link}
            className=" w-auto rounded-[20px] bg-[#244478] px-4 py-3 lg:px-5 lg:py-3 text-center font-roboto-slab text-sm lg:text-base font-medium hover:bg-[#18335c]"
        >
            {title}
        </a>
    );
}
