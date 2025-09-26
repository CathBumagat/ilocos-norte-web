import { BreadcrumbItem } from '@/types';

export interface LinkItem {
    title: string;
    href: string;
}

export interface PageLayoutProps {
    sideBarTitle?: string;
    title: string;
    breadcrumbs: BreadcrumbItem[];
    links?: LinkItem[];
    heroImageUrl?: string;
    children: React.ReactNode;
}
