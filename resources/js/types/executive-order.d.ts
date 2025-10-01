export interface ExecutiveOrders {
    id: number;
    eonum: string;
    series: string;
    title: string;
    file?: string;
}
export interface ExecutiveOrdersPagination {
    current_page: number;
    data: ExecutiveOrders[];
    first_page_url: string;
    from: number;
    last_page: number;
    last_page_url: string;
    links: { url: string | null; label: string; active: boolean }[];
    next_page_url: string | null;
    path: string;
    per_page: number;
    prev_page_url: string | null;
    to: number;
    total: number;
}
