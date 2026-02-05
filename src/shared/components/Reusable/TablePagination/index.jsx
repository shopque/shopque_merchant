'use client';

import { ChevronLeftIcon, ChevronRightIcon } from '@/assets/reactIcons';
import { Button } from '../button';

export function TablePagination({
    page,
    totalPages,
    setPage,
    firstLast = true,
    showPageNumber = true,
    className,
    variant,
}) {
    return (
        <div className={`flex items-center justify-between gap-4 ${className}`}>
            {/* Left Controls */}
            <div className="flex gap-2">
                {firstLast && (
                    <Button
                        type="button"
                        variant={variant ? variant : 'outline'}
                        onClick={() => setPage(1)}
                        disabled={page === 1}
                    >
                        <ChevronLeftIcon className="h-4 w-4" />
                        First
                    </Button>
                )}
                <Button
                    type="button"
                    variant={variant ? variant : 'outline'}
                    onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
                    disabled={page === 1}
                >
                    <ChevronLeftIcon className="h-4 w-4" />
                    Previous
                </Button>
            </div>
            {/* Current Page */}
            {showPageNumber && <span className="text-muted-foreground text-sm">Page {page}</span>}
            {/* Right Controls */}
            <div className="flex gap-2">
                <Button
                    type="button"
                    variant={variant ? variant : 'outline'}
                    onClick={() => setPage((prev) => prev + 1)}
                    disabled={page >= totalPages}
                >
                    Next
                    <ChevronRightIcon className="h-4 w-4" />
                </Button>
                {firstLast && (
                    <Button
                        type="button"
                        variant={variant ? variant : 'outline'}
                        onClick={() => setPage(totalPages)}
                        disabled={page >= totalPages}
                    >
                        Last
                        <ChevronRightIcon className="h-4 w-4" />
                    </Button>
                )}
            </div>
            
        </div>
    );
}
