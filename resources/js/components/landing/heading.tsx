import { cn } from '@/lib/utils';

export default function Heading({ title, className }: { title: string; className?: string }) {
    return <h2 className={cn('font-roboto-slab text-3xl font-semibold text-light-blue dark:text-white', className)}>{title}</h2>;
}
