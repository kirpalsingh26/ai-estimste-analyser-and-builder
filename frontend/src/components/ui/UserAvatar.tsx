import React, { useState } from 'react'
import { User, Sparkles } from 'lucide-react'
import { cn } from '@/utils/cn'

interface UserAvatarProps {
  name?: string
  avatar?: string
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  className?: string
  showStatus?: boolean
}

export const UserAvatar: React.FC<UserAvatarProps> = ({
  name = 'User',
  avatar,
  size = 'md',
  className,
  showStatus = false,
}) => {
  const [imgError, setImgError] = useState(false)

  // Compute initials (e.g. "Kirpal Singh" -> "KS")
  const initials = name
    ? name
        .split(' ')
        .map((part) => part[0])
        .filter(Boolean)
        .slice(0, 2)
        .join('')
        .toUpperCase()
    : 'U'

  const sizeClasses = {
    xs: 'h-6 w-6 text-[10px]',
    sm: 'h-8 w-8 text-xs',
    md: 'h-9 w-9 text-sm',
    lg: 'h-11 w-11 text-base',
    xl: 'h-16 w-16 text-xl',
  }

  const iconSizes = {
    xs: 'h-3 w-3',
    sm: 'h-4 w-4',
    md: 'h-4.5 w-4.5',
    lg: 'h-5 w-5',
    xl: 'h-8 w-8',
  }

  return (
    <div className="relative inline-block flex-shrink-0">
      {avatar && !imgError ? (
        <img
          src={avatar}
          alt={name}
          onError={() => setImgError(true)}
          className={cn(
            'rounded-full object-cover border border-gray-200 dark:border-gray-800 shadow-sm transition-all',
            sizeClasses[size],
            className
          )}
        />
      ) : (
        /* High-contrast gradient fallback default logo / avatar */
        <div
          className={cn(
            'rounded-full bg-linear-to-tr from-indigo-600 via-indigo-500 to-purple-600 font-extrabold text-white flex items-center justify-center shadow-md shadow-indigo-500/20 border border-indigo-400/30 select-none tracking-tight',
            sizeClasses[size],
            className
          )}
          title={name}
        >
          {initials ? (
            <span>{initials}</span>
          ) : (
            <Sparkles className={iconSizes[size]} />
          )}
        </div>
      )}

      {showStatus && (
        <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-gray-900" />
      )}
    </div>
  )
}

export default UserAvatar;
