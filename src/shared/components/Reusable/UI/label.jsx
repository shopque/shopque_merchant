'use client';

import * as React from 'react';
import * as LabelPrimitive from '@radix-ui/react-label';
import { cn } from '@/shared/utils';
import styles from './label.module.scss';


function Label({ className, ...props }) {
    return (
        <LabelPrimitive.Root
            data-slot="label"
            className={cn(
                styles.label,
                className
            )}
            {...props}
        />
    );
}

export { Label };
