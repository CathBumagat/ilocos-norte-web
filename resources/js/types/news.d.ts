export interface News {
    id: number;
    user_id: number;
    category: string;
    title: string;
    body: string;
    slug: string;
    published: boolean;
    image_path?: string;
    date_published: string;
    date_approved?: string | null;
    created_at: string;
    updated_at: string;
    deleted_at?: string | null;
}

export interface NewsPagination {
    current_page: number;
    data: News[];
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
