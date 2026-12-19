import React from 'react'
import { cn } from '@/utils/cn'

interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number // 0 to 100
  size?: 'sm' | 'md' | 'lg'
  barClassName?: string
}

export const Progress: React.FC<ProgressProps> = ({ className, value, size = 'md', barClassName, ...props }) => {
  return (
    <div
      className={cn(
        "w-full bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden",
        size === 'sm' && "h-1.5",
        size === 'md' && "h-2.5",
        size === 'lg' && "h-4",
        className
      )}
      {...props}
    >
      <div
        className={cn("h-full bg-indigo-600 dark:bg-indigo-500 rounded-full transition-all duration-500 ease-out", barClassName)}
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  )
}

export default Progress;
