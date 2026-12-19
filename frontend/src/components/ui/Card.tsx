import React from 'react'
import { cn } from '@/utils/cn'

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverEffect?: boolean
  glass?: boolean
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, hoverEffect = false, glass = false, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "rounded-xl border bg-white dark:bg-brand-card-dark border-gray-100 dark:border-brand-border-dark p-6 transition-all duration-200 shadow-sm",
          hoverEffect && "hover:shadow-md hover:shadow-gray-200/40 dark:hover:shadow-none hover:-translate-y-0.5",
          glass && "bg-white/70 dark:bg-brand-card-dark/70 backdrop-blur-md",
          className
        )}
        {...props}
      >
        {children}
      </div>
    )
  }
)
Card.displayName = 'Card'

export const CardHeader: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({ className, ...props }) => (
  <div className={cn("flex flex-col space-y-1.5 mb-4", className)} {...props} />
)
CardHeader.displayName = 'CardHeader'

export const CardTitle: React.FC<React.HTMLAttributes<HTMLHeadingElement>> = ({ className, ...props }) => (
  <h3 className={cn("text-lg font-semibold leading-none tracking-tight font-display text-gray-900 dark:text-gray-100", className)} {...props} />
)
CardTitle.displayName = 'CardTitle'

export const CardDescription: React.FC<React.HTMLAttributes<HTMLParagraphElement>> = ({ className, ...props }) => (
  <p className={cn("text-sm text-gray-500 dark:text-gray-400", className)} {...props} />
)
CardDescription.displayName = 'CardDescription'

export const CardContent: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({ className, ...props }) => (
  <div className={cn("", className)} {...props} />
)
CardContent.displayName = 'CardContent'

export const CardFooter: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({ className, ...props }) => (
  <div className={cn("flex items-center pt-4 border-t border-gray-100 dark:border-brand-border-dark mt-4", className)} {...props} />
)
CardFooter.displayName = 'CardFooter'

export default Card;
