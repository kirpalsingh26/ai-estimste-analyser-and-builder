import React from 'react'
import { cn } from '@/utils/cn'

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info' | 'ai'
}

export const Badge: React.FC<BadgeProps> = ({ className, variant = 'primary', ...props }) => {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border transition-colors",
        variant === 'primary' && "bg-indigo-50/50 text-indigo-700 border-indigo-200/50 dark:bg-indigo-950/20 dark:text-indigo-400 dark:border-indigo-800/30",
        variant === 'secondary' && "bg-gray-100 text-gray-800 border-gray-200 dark:bg-gray-800/40 dark:text-gray-300 dark:border-gray-700/55",
        variant === 'success' && "bg-emerald-50/50 text-emerald-700 border-emerald-200/50 dark:bg-emerald-950/20 dark:text-emerald-400 dark:border-emerald-800/30",
        variant === 'warning' && "bg-amber-50/50 text-amber-700 border-amber-200/50 dark:bg-amber-950/20 dark:text-amber-400 dark:border-amber-800/30",
        variant === 'danger' && "bg-rose-50/50 text-rose-700 border-rose-200/50 dark:bg-rose-950/20 dark:text-rose-400 dark:border-rose-800/30",
        variant === 'info' && "bg-sky-50/50 text-sky-700 border-sky-200/50 dark:bg-sky-950/20 dark:text-sky-400 dark:border-sky-800/30",
        variant === 'ai' && "bg-indigo-500/10 dark:bg-violet-500/10 text-indigo-700 dark:text-violet-300 border-indigo-200 dark:border-violet-800/30",
        className
      )}
      {...props}
    />
  )
}
export default Badge;
