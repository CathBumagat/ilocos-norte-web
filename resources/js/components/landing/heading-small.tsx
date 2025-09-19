import { cn } from "@/lib/utils";

export default function HeadingSmall({ title, className }: { title: string, className?: string }) {
    return <h3 className={cn('mb-2 font-roboto-slab text-3xl font-semibold text-light-blue dark:text-white', className)}>{title}</h3>;
}
