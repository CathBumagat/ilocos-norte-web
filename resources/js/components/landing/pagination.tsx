import { router } from '@inertiajs/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

interface PaginationMeta {
    current_page: number;
    first_page_url: string;
    from: number;
    last_page: number;
    last_page_url: string;
    links: PaginationLink[];
    next_page_url: string | null;
    path: string;
    per_page: number;
    prev_page_url: string | null;
    to: number;
    total: number;
}

interface PaginationProps {
    meta: PaginationMeta;
    search?: string;
    maxVisible?: number; // allow overriding, default 4
}

export default function Pagination({ meta, search, maxVisible = 5 }: PaginationProps) {
    if (meta.last_page <= 1) return null;

    const handlePageChange = (url: string | null) => {
        if (!url) return;
        const urlObj = new URL(url);

        if (search && search.trim()) {
            urlObj.searchParams.set('search', search.trim());
        }

        router.get(urlObj.toString(), {}, { preserveState: true, replace: false });
    };

    const current = meta.current_page;
    const last = meta.last_page;

    let start = current - Math.floor(maxVisible / 2);
    let end = current + Math.floor(maxVisible / 2);

    if (start < 1) {
        start = 1;
        end = Math.min(last, maxVisible);
    }
    if (end > last) {
        end = last;
        start = Math.max(1, last - maxVisible + 1);
    }

    const pages: number[] = [];
    for (let i = start; i <= end; i++) {
        pages.push(i);
    }

    return (
        <div className="flex flex-col items-center justify-center gap-3 py-5 sm:flex-row sm:justify-between">
            {/* Info text */}
            <div className="text-center text-sm text-gray-700 sm:text-left">
                Showing <span className="font-medium">{meta.from}</span> to <span className="font-medium">{meta.to}</span> of{' '}
                <span className="font-medium">{meta.total}</span> results
            </div>

            {/* Pagination */}
            <nav className="isolate inline-flex -space-x-px rounded-md bg-white font-roboto-slab shadow-xs" aria-label="Pagination">
                {/* Prev */}
                {meta.prev_page_url ? (
                    <button
                        onClick={() => handlePageChange(meta.prev_page_url)}
                        className="relative inline-flex items-center rounded-l-md px-2 py-2 text-sm text-gray-900 inset-ring inset-ring-gray-300 hover:bg-gray-50 focus:z-20"
                    >
                        <ChevronLeft className="h-5 w-5" />
                        <span className="ml-1 hidden sm:inline"> Previous</span>
                    </button>
                ) : (
                    <span className="relative inline-flex cursor-not-allowed items-center rounded-l-md bg-gray-100 px-2 py-2 text-sm text-gray-300">
                        <ChevronLeft className="h-5 w-5" />
                        <span className="ml-1 hidden sm:inline"> Previous</span>
                    </span>
                )}

                {/* First page + leading dots */}
                {start > 1 && (
                    <>
                        <button
                            onClick={() => handlePageChange(`${meta.path}?page=1`)}
                            className={`relative inline-flex items-center px-3 py-2 text-sm font-semibold ${
                                current === 1 ? 'z-10 bg-primary-blue text-white' : 'text-gray-900 inset-ring inset-ring-gray-300 hover:bg-gray-50'
                            }`}
                        >
                            1
                        </button>
                        {start > 2 && <span className="px-2 py-2 text-sm text-gray-500">…</span>}
                    </>
                )}

                {/* Visible pages */}
                {pages.map((page) => (
                    <button
                        key={page}
                        onClick={() => handlePageChange(`${meta.path}?page=${page}`)}
                        className={`relative inline-flex items-center px-3 py-2 text-sm font-semibold ${
                            page === current ? 'z-10 bg-primary-blue text-white' : 'text-gray-900 inset-ring inset-ring-gray-300 hover:bg-gray-50'
                        }`}
                    >
                        {page}
                    </button>
                ))}

                {/* Last page + trailing dots */}
                {end < last && (
                    <>
                        {end < last - 1 && <span className="px-2 py-2 text-sm text-gray-500">…</span>}
                        <button
                            onClick={() => handlePageChange(`${meta.path}?page=${last}`)}
                            className={`relative inline-flex items-center px-3 py-2 text-sm font-semibold ${
                                current === last ? 'z-10 bg-primary-blue text-white' : 'text-gray-900 inset-ring inset-ring-gray-300 hover:bg-gray-50'
                            }`}
                        >
                            {last}
                        </button>
                    </>
                )}

                {/* Next */}
                {meta.next_page_url ? (
                    <button
                        onClick={() => handlePageChange(meta.next_page_url)}
                        className="relative inline-flex items-center rounded-r-md px-2 py-2 text-sm text-gray-900 inset-ring inset-ring-gray-300 hover:bg-gray-50 focus:z-20"
                    >
                        <span className="mr-1 hidden sm:inline">Next</span>
                        <ChevronRight className="h-5 w-5" />
                    </button>
                ) : (
                    <span className="relative inline-flex cursor-not-allowed items-center rounded-l-md bg-gray-100 px-2 py-2 text-sm text-gray-300">
                        <span className="mr-1 hidden sm:inline">Next</span>
                        <ChevronRight className="h-5 w-5" />
                    </span>
                )}
            </nav>
        </div>
    );
}
