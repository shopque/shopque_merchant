'use client'
import * as React from 'react'
import { cva } from 'class-variance-authority'
import { cn } from '@/shared/utils'
import Link from 'next/link'
import styles from './style.module.scss'

// define styles
const buttonVariants = cva(styles.base, {
    variants: {
      variant: {
        default: styles.variantDefault,
        destructive: styles.variantDestructive,
        outline: styles.variantOutline,
        secondary: styles.variantSecondary,
        ghost: styles.variantGhost,
        link: styles.variantLink,
      },
      size: {
        default: styles.sizeDefault,
        sm: styles.sizeSm,
        md: styles.sizeMd,
        lg: styles.sizeLg,
        full: styles.sizeFull,
        icon: styles.sizeIcon,
      },
      rounded: {
        default: styles.roundedDefault,
        sm: styles.roundedSm,
        lg: styles.roundedLg,
        xl: styles.roundedXl,
        full: styles.roundedFull,
        none: styles.roundedNone,
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
      rounded: 'default',
    },
  }
)

export function Button({ className, variant, children, size, rounded, href, ref, ...props }) {
  const classes = cn(buttonVariants({ variant, size, rounded, className }))

  return href ? (
    <Link href={href}>
      <button ref={ref} className={classes} {...props}>
        {children}
      </button>
    </Link>
  ) : (
    <button ref={ref} className={classes} {...props}>
      {children}
    </button>
  )
}
