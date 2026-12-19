import React, { useState } from 'react'
import { cn } from '@/utils/cn'

interface TooltipProps {
  content: React.ReactNode
  children: React.ReactElement
  position?: 'top' | 'bottom' | 'left' | 'right'
}

export const Tooltip: React.FC<TooltipProps> = ({ content, children, position = 'top' }) => {
  const [isVisible, setIsVisible] = useState(false)

  return (
    <div
      className="relative inline-block"
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
      onFocus={() => setIsVisible(true)}
      onBlur={() => setIsVisible(false)}
    >
      {children}
      {isVisible && (
        <div
          className={cn(
            "absolute z-50 px-2.5 py-1.5 text-xs font-medium text-gray-50 bg-gray-900 dark:bg-brand-card-dark border border-gray-800 dark:border-brand-border-dark rounded-lg shadow-lg whitespace-nowrap pointer-events-none transition-all duration-150 scale-100",
            position === 'top' && "bottom-full left-1/2 -translate-x-1/2 mb-2",
            position === 'bottom' && "top-full left-1/2 -translate-x-1/2 mt-2",
            position === 'left' && "right-full top-1/2 -translate-y-1/2 mr-2",
            position === 'right' && "left-full top-1/2 -translate-y-1/2 ml-2"
          )}
        >
          {content}
          {/* Arrow */}
          <div
            className={cn(
              "absolute w-1.5 h-1.5 bg-gray-900 dark:bg-brand-card-dark border-r border-b border-gray-800 dark:border-brand-border-dark transform rotate-45 pointer-events-none",
              position === 'top' && "top-full left-1/2 -translate-x-1/2 -translate-y-1/2 border-r-0 border-b-0 border-t border-l border-gray-900 dark:border-brand-card-dark bg-gray-900 dark:bg-brand-card-dark",
              position === 'bottom' && "bottom-full left-1/2 -translate-x-1/2 translate-y-1/2 border-t-0 border-l-0 border-r border-b border-gray-900 dark:border-brand-card-dark bg-gray-900 dark:bg-brand-card-dark",
              position === 'left' && "left-full top-1/2 -translate-y-1/2 -translate-x-1/2 border-t-0 border-l-0 border-r border-b border-gray-900 dark:bg-brand-card-dark bg-gray-900 dark:bg-brand-card-dark",
              position === 'right' && "right-full top-1/2 -translate-y-1/2 translate-x-1/2 border-t border-l border-r-0 border-b-0 border-gray-900 dark:border-brand-card-dark bg-gray-900 dark:bg-brand-card-dark"
            )}
          />
        </div>
      )}
    </div>
  )
}

export default Tooltip;
