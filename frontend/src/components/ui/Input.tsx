import React from 'react'
import { cn } from '@/utils/cn'

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  icon?: React.ReactNode
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = 'text', label, error, icon, ...props }, ref) => {
    return (
      <div className="flex flex-col space-y-1.5 w-full text-left">
        {label && (
          <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
            {label}
          </label>
        )}
        <div className="relative flex items-center w-full">
          {icon && (
            <div className="absolute left-3.5 text-gray-400 pointer-events-none flex items-center justify-center">
              {icon}
            </div>
          )}
          <input
            ref={ref}
            type={type}
            className={cn(
              "w-full bg-gray-50 dark:bg-brand-card-dark/40 border border-gray-200 dark:border-brand-border-dark text-gray-950 dark:text-gray-50 rounded-lg px-3.5 py-2.5 text-sm transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500 dark:focus:ring-indigo-500/25",
              icon && "pl-10.5",
              error && "border-rose-500 focus:ring-rose-500/35 focus:border-rose-500 dark:focus:ring-rose-500/25",
              className
            )}
            {...props}
          />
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
Input.displayName = 'Input'
export default Input;
