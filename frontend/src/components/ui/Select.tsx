import React from 'react'
import { cn } from '@/utils/cn'

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
  error?: string
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, label, error, children, ...props }, ref) => {
    return (
      <div className="flex flex-col space-y-1.5 w-full text-left">
        {label && (
          <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
            {label}
          </label>
        )}
        <div className="relative w-full">
          <select
            ref={ref}
            className={cn(
              "w-full appearance-none bg-gray-50 dark:bg-brand-card-dark/40 border border-gray-200 dark:border-brand-border-dark text-gray-950 dark:text-gray-50 rounded-lg px-3.5 py-2.5 pr-10 text-sm transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500 dark:focus:ring-indigo-500/25",
              error && "border-rose-500 focus:ring-rose-500/35 focus:border-rose-500 dark:focus:ring-rose-500/25",
              className
            )}
            {...props}
          >
            {children}
          </select>
          <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
        {error && (
          <span className="text-xs text-rose-500 font-medium">
            {error}
          </span>
        )}
      </div>
    )
  }
)
Select.displayName = 'Select'
export default Select;
