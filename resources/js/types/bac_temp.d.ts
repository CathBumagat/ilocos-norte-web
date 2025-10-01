export interface BacTemp {
    id: number;
    title: string;
    bac_number?: string;
    supplier: string;
    classification: string;
    attachment?: string;
    link?: string;
    user_id?: number;
    date_posted?: string;
}

export interface BacTempPagination {
    current_page: number;
    data: BacTemp[];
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
