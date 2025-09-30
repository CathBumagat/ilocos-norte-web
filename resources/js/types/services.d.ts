export interface Services {
    office_id: number;
    order: number;
    title: string;
    description: string;
    days: string;
    hours: string;
    classification: string;
    type: string;
    client: string;
}
export interface ServicesPagination {
    current_page: number;
    data: Services[];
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
