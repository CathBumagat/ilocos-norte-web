export interface Ordinances {
    id: number;
    ordno: string;
    title: string;
    date_approved_sp: string;
    date_approved_gov: string;
}
export interface OrdinancesPagination {
    current_page: number;
    data: Ordinances[];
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
