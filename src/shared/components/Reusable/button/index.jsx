'use client'
import * as React from 'react'
import { cva } from 'class-variance-authority'
import { cn } from '@/shared/utils'
import Link from 'next/link'

// define styles
const buttonVariants = cva(
  'flex justify-center items-center font-semibold shadow-sm cursor-pointer transition-colors disabled:opacity-50 disabled:cursor-not-allowed',
  {
    variants: {
      variant: {
        default: 'bg-[#171717] text-white',
        destructive: 'bg-red-600 text-white hover:bg-red-700',
        outline: 'border border-gray-300 bg-white text-gray-900',
        secondary: 'bg-gray-200 text-gray-800 hover:bg-gray-300',
        ghost: 'shadow-none bg-transparent hover:bg-gray-100 text-gray-700',
        link: 'text-blue-600 underline-offset-4 hover:underline',
      },
      size: {
        default: '!px-3 !py-1 text-sm',
        sm: '!h-8 !px-3 !text-xs',
        md: '!h-9 !px-3 !text-sm',
        lg: '!h-10 !px-4 !text-base',
        full: 'w-full !h-10 !px-4 !text-base',
        icon: '!h-10 !w-10 flex items-center justify-center',
      },
      rounded: {
        default: 'rounded-md',
        sm: 'rounded-sm',
        lg: 'rounded-lg',
        xl: 'rounded-xl',
        full: 'rounded-full',
        none: 'rounded-none',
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
