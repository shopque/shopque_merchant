'use client';

import * as React from 'react';
import { format, addDays, differenceInCalendarDays } from 'date-fns';

import { Button } from '../button';
import { Calendar } from '../Calender';
import { DownArrowIcon } from '@/assets/reactIcons';
import { Label } from '../UI/label';
import { Popover, PopoverContent, PopoverTrigger } from '../UI/popover';
import styles from './style.module.scss';

export function DateRangePicker({
    value,
    onChange,
    label = '',
    placeholder,
    className = '',
    buttonClassName = '',
    maxRangeDays = 30,
    showClearButton = true,
}) {
    const [open, setOpen] = React.useState(false);
    const from = value?.from;
    const to = value?.to;

    const formatted =
        from && to
            ? `${format(from, 'dd/MM/yyyy')} - ${format(to, 'dd/MM/yyyy')}`
            : placeholder || 'Select date range';

    // Handle from date selection
    const handleFromChange = (date) => {
        if (!date) return;

        if (to && differenceInCalendarDays(to, date) > maxRangeDays) {
            onChange({ from: date, to: addDays(date, maxRangeDays) });
        } else {
            onChange({ from: date, to });
        }
    };

    // Handle to date selection
    const handleToChange = (date) => {
        if (!date) return;

        if (from && differenceInCalendarDays(date, from) > maxRangeDays) {
            onChange({ from: addDays(date, -maxRangeDays), to: date });
        } else {
            onChange({ from, to: date });
        }
    };

    // Disable dates on From calendar
    const disableFromDate = (date) => {
        const today = new Date();

        if (to && date > to) return true;
        if (to && differenceInCalendarDays(to, date) > (maxRangeDays - 1 || 0)) return true;
        if (date > today) return true;

        return false;
    };

    // Disable dates on To calendar
    const disableToDate = (date) => {
        const today = new Date();

        if (from && date < from) return true;
        if (from && differenceInCalendarDays(date, from) > (maxRangeDays - 1 || 0)) return true;
        if (date > today) return true;

        return false;
    };

    // Clear handler
    const handleClear = () => {
        onChange(undefined);
    };

    return (
        <div className={`${styles.wrapper} ${className || ''}`}>
           {label && <Label htmlFor="date-range" className={styles.label}>
                {label}
            </Label>}
            <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                    <Button
                        variant="outline"
                        id="date-range"
                        className={`${styles.triggerButton} ${buttonClassName || ''}`}
                    >
                        {formatted}
                        <DownArrowIcon className={styles.icon} />
                    </Button>
                </PopoverTrigger>

                <PopoverContent className={styles.popoverContent} align="start">
                    <div className={styles.calendars}>
                        <div className={styles.calendarColumn}>
                            <Label className={styles.calendarLabel}>From</Label>
                            <Calendar
                                mode="single"
                                selected={from}
                                onSelect={handleFromChange}
                                disabled={disableFromDate}
                                defaultMonth={
                                    from
                                        ? new Date(Date.now() - maxRangeDays * 24 * 60 * 60 * 1000)
                                        : new Date()
                                }
                                numberOfMonths={1}
                            />
                        </div>
                        <div className={styles.calendarColumn}>
                            <Label className={styles.calendarLabel}>To</Label>
                            <Calendar
                                mode="single"
                                selected={to}
                                onSelect={handleToChange}
                                disabled={disableToDate}
                                defaultMonth={to ?? new Date()}
                                numberOfMonths={1}
                            />
                        </div>
                    </div>

                    {showClearButton && (
                        <div className={styles.clearRow}>
                            <Button variant="ghost" size="md" onClick={handleClear}>
                                Clear
                            </Button>
                        </div>
                    )}
                </PopoverContent>
            </Popover>
        </div>
    );
}
