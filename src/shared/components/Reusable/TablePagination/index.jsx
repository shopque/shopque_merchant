'use client';

import { ChevronLeftIcon, ChevronRightIcon } from '@/assets/reactIcons';
import { Button } from '../button';
import styles from './style.module.scss';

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
        <div className={`${styles.wrapper} ${className || ''}`}>
            {/* Left Controls */}
            <div className={styles.group}>
                {firstLast && (
                    <Button
                        type="button"
                        variant={variant ? variant : 'outline'}
                        onClick={() => setPage(1)}
                        disabled={page === 1}
                    >
                        <ChevronLeftIcon className={styles.icon} />
                        First
                    </Button>
                )}
                <Button
                    type="button"
                    variant={variant ? variant : 'outline'}
                    onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
                    disabled={page === 1}
                >
                    <ChevronLeftIcon className={styles.icon} />
                    Previous
                </Button>
            </div>
            {/* Current Page */}
            {showPageNumber && <span className={styles.pageText}>Page {page}</span>}
            {/* Right Controls */}
            <div className={styles.group}>
                <Button
                    type="button"
                    variant={variant ? variant : 'outline'}
                    onClick={() => setPage((prev) => prev + 1)}
                    disabled={page >= totalPages}
                >
                    Next
                    <ChevronRightIcon className={styles.icon} />
                </Button>
                {firstLast && (
                    <Button
                        type="button"
                        variant={variant ? variant : 'outline'}
                        onClick={() => setPage(totalPages)}
                        disabled={page >= totalPages}
                    >
                        Last
                        <ChevronRightIcon className={styles.icon} />
                    </Button>
                )}
            </div>
            
        </div>
    );
}
