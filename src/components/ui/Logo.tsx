'use client'

import Link from 'next/link'
import { cn } from '@/lib/utils'

interface LogoProps {
  className?: string
  showText?: boolean
  size?: 'sm' | 'md' | 'lg'
}

export default function Logo({ className, showText = true, size = 'md' }: LogoProps) {
  const sizes = {
    sm: {
      icon: 'w-8 h-8',
      text: 'text-xl',
    },
    md: {
      icon: 'w-10 h-10',
      text: 'text-2xl',
    },
    lg: {
      icon: 'w-12 h-12',
      text: 'text-3xl',
    },
  }

  return (
    <Link href="/" className={cn('flex items-center space-x-2', className)}>
      {/* Petopia Icon */}
      <div className={cn(
        'rounded-xl bg-gradient-to-br from-primary-400 to-secondary-500 p-2 shadow-lg',
        sizes[size].icon
      )}>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="w-full h-full text-white"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Stylized paw print */}
          <path
            d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2Z"
            fill="currentColor"
          />
          <path
            d="M8.5 3.5C9.3 3.5 10 4.2 10 5C10 5.8 9.3 6.5 8.5 6.5C7.7 6.5 7 5.8 7 5C7 4.2 7.7 3.5 8.5 3.5Z"
            fill="currentColor"
          />
          <path
            d="M15.5 3.5C16.3 3.5 17 4.2 17 5C17 5.8 16.3 6.5 15.5 6.5C14.7 6.5 14 5.8 14 5C14 4.2 14.7 3.5 15.5 3.5Z"
            fill="currentColor"
          />
          <path
            d="M6 7.5C7.1 7.5 8 8.4 8 9.5C8 10.6 7.1 11.5 6 11.5C4.9 11.5 4 10.6 4 9.5C4 8.4 4.9 7.5 6 7.5Z"
            fill="currentColor"
          />
          <path
            d="M18 7.5C19.1 7.5 20 8.4 20 9.5C20 10.6 19.1 11.5 18 11.5C16.9 11.5 16 10.6 16 9.5C16 8.4 16.9 7.5 18 7.5Z"
            fill="currentColor"
          />
          <path
            d="M12 8C14.5 8 16.5 10 16.5 12.5V16C16.5 18.5 14.5 20.5 12 20.5C9.5 20.5 7.5 18.5 7.5 16V12.5C7.5 10 9.5 8 12 8Z"
            fill="currentColor"
          />
        </svg>
      </div>
      
      {showText && (
        <span className={cn(
          'font-heading font-bold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent',
          sizes[size].text
        )}>
          Petopia
        </span>
      )}
    </Link>
  )
}