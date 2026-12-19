import React from 'react'
import { cn } from '@/utils/cn'

export const Skeleton: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({ className, ...props }) => {
  return (
    <div
      className={cn(
        "bg-gray-200 dark:bg-gray-800/60 rounded-md animate-pulse relative overflow-hidden shimmer-effect",
        className
      )}
      {...props}
    />
  )
}

export default Skeleton;
