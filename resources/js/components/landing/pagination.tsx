import { NewsPagination } from '@/types/news';
import { Link } from '@inertiajs/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Pagination({ meta }: { meta: NewsPagination }) {
    const maxVisible = 3;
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
        <div className="flex items-center justify-between px-4 py-7 sm:px-0">
            <div className="hidden sm:flex sm:flex-1 sm:items-center sm:justify-between">
                <div>
                    <p className="text-sm text-gray-700">
                        Showing <span className="font-medium">{(current - 1) * meta.per_page + 1}</span> to{' '}
                        <span className="font-medium">{Math.min(current * meta.per_page, meta.total)}</span> of{' '}
                        <span className="font-medium">{meta.total}</span> results
                    </p>
                </div>
                <div>
                    <nav aria-label="Pagination" className="isolate inline-flex -space-x-px rounded-md bg-white font-roboto-slab shadow-xs">
                        {/* Prev */}
                        {meta.prev_page_url ? (
                            <Link
                                href={meta.prev_page_url}
                                className="relative inline-flex items-center rounded-l-md px-2 py-2 text-sm text-gray-900 inset-ring inset-ring-gray-300 hover:bg-gray-50 focus:z-20"
                            >
                                <ChevronLeft className="mr-1 h-4 w-4" />
                                Previous
                            </Link>
                        ) : (
                            <button
                                disabled
                                className="relative inline-flex cursor-not-allowed items-center rounded-l-md bg-gray-100 px-2 py-2 text-sm text-gray-300"
                            >
                                <ChevronLeft className="mr-1 h-4 w-4" />
                                Previous
                            </button>
                        )}

                        {/* First page + leading dots */}
                        {start > 1 && (
                            <>
                                <Link
                                    href="?page=1"
                                    className={`relative inline-flex items-center px-4 py-2 text-sm font-semibold ${
                                        current === 1
                                            ? 'z-10 bg-primary-blue text-white'
                                            : 'text-gray-900 inset-ring inset-ring-gray-300 hover:bg-gray-50'
                                    }`}
                                >
                                    1
                                </Link>
                                {start > 2 && <span className="relative inline-flex items-center px-3 py-2 text-sm text-gray-500">...</span>}
                            </>
                        )}

                        {/* Page numbers */}
                        {pages.map((page) => (
                            <Link
                                key={page}
                                href={`?page=${page}`}
                                className={`relative inline-flex items-center px-4 py-2 text-sm font-semibold focus:z-20 ${
                                    page === current
                                        ? 'z-10 bg-primary-blue text-white'
                                        : 'text-gray-900 inset-ring inset-ring-gray-300 hover:bg-gray-50'
                                }`}
                            >
                                {page}
                            </Link>
                        ))}

                        {/* Last page + trailing dots */}
                        {end < last && (
                            <>
                                {end < last - 1 && <span className="relative inline-flex items-center px-3 py-2 text-sm text-gray-500">...</span>}
                                <Link
                                    href={`?page=${last}`}
                                    className={`relative inline-flex items-center px-4 py-2 text-sm font-semibold ${
                                        current === last
                                            ? 'z-10 bg-primary-blue text-white'
                                            : 'text-gray-900 inset-ring inset-ring-gray-300 hover:bg-gray-50'
                                    }`}
                                >
                                    {last}
                                </Link>
                            </>
                        )}

                        {/* Next */}
                        {meta.next_page_url ? (
                            <Link
                                href={meta.next_page_url}
                                className="relative inline-flex items-center rounded-r-md px-2 py-2 text-sm text-gray-900 inset-ring inset-ring-gray-300 hover:bg-gray-50 focus:z-20"
                            >
                                Next
                                <ChevronRight className="ml-1 h-4 w-4" />
                            </Link>
                        ) : (
                            <button
                                disabled
                                className="relative inline-flex cursor-not-allowed items-center rounded-r-md bg-gray-100 px-2 py-2 text-sm text-gray-300"
                            >
                                Next
                                <ChevronRight className="ml-1 h-4 w-4" />
                            </button>
                        )}
                    </nav>
                </div>
            </div>
        </div>
    );
}
