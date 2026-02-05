'use client';

import * as React from 'react';
import { format, addDays, differenceInCalendarDays } from 'date-fns';

import { Button } from '../button';
import { Calendar } from '../Calender';
import { DownArrowIcon } from '@/assets/reactIcons';
import { Label } from '../UI/label';
import { Popover, PopoverContent, PopoverTrigger } from '../UI/popover';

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
        <div className={`flex flex-col gap-2 ${className}`}>
           {label && <Label htmlFor="date-range" className="!px-1 text-sm font-medium text-gray-700">
                {label}
            </Label>}
            <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                    <Button
                        variant="outline"
                        id="date-range"
                        className={`flex w-full justify-between font-normal shadow-none ${buttonClassName}`}
                    >
                        {formatted}
                        <DownArrowIcon className="h-4 w-4" />
                    </Button>
                </PopoverTrigger>

                <PopoverContent className="w-auto !p-4" align="start">
                    <div className="flex gap-4">
                        <div>
                            <Label className="mb-1 block text-sm">From</Label>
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
                        <div>
                            <Label className="mb-1 block text-sm">To</Label>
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
                        <div className="!mt-4 flex justify-end">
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
