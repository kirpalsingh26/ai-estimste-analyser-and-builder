import React from 'react'
import { cn } from '@/utils/cn'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'success' | 'ai'
  size?: 'sm' | 'md' | 'lg'
  isLoading?: boolean
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', isLoading, children, disabled, ...props }, ref) => {
    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(
          "inline-flex items-center justify-center font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/50 disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98] select-none cursor-pointer duration-150",
          // Variants
          variant === 'primary' && "bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-600/10 border border-indigo-700/20",
          variant === 'secondary' && "bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-900 dark:text-gray-100 border border-transparent dark:border-gray-700/35",
          variant === 'outline' && "border border-gray-300 dark:border-gray-700 bg-transparent hover:bg-gray-50 dark:hover:bg-gray-800/40 text-gray-700 dark:text-gray-300",
          variant === 'ghost' && "bg-transparent hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300",
          variant === 'danger' && "bg-rose-600 hover:bg-rose-700 text-white shadow-md shadow-rose-600/10 border border-rose-700/20",
          variant === 'success' && "bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-600/10 border border-emerald-700/20",
          variant === 'ai' && "bg-linear-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white shadow-lg shadow-indigo-500/20 border border-indigo-500/30",
          // Sizes
          size === 'sm' && "h-8.5 px-3.5 text-xs rounded-md",
          size === 'md' && "h-10 px-4.5 text-sm rounded-lg",
          size === 'lg' && "h-12 px-6.5 text-base rounded-xl",
          className
        )}
        {...props}
      >
        {isLoading ? (
          <svg className="animate-spin -ml-1 mr-2.5 h-3.5 w-3.5 text-current" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
        ) : null}
        {children}
      </button>
    )
  }
)
Button.displayName = 'Button'
export default Button;
