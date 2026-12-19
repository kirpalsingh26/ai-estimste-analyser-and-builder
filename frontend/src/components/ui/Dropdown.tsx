import React, { useState, useRef, useEffect } from 'react'
import { cn } from '@/utils/cn'
import { motion, AnimatePresence } from 'framer-motion'

interface DropdownItem {
  id: string
  label: string
  icon?: React.ReactNode
  onClick: () => void
  disabled?: boolean
  className?: string
}

interface DropdownProps {
  trigger: React.ReactNode
  items: DropdownItem[]
  align?: 'left' | 'right'
  className?: string
}

export const Dropdown: React.FC<DropdownProps> = ({ trigger, items, align = 'right', className }) => {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <div className="relative inline-block text-left" ref={dropdownRef}>
      <div onClick={() => setIsOpen(!isOpen)} className="cursor-pointer">
        {trigger}
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 5 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 5 }}
            transition={{ duration: 0.12 }}
            className={cn(
              "absolute z-40 mt-1.5 w-48 rounded-xl border border-gray-100 dark:border-brand-border-dark bg-white dark:bg-brand-card-dark shadow-lg ring-1 ring-black/5 focus:outline-none overflow-hidden p-1.5",
              align === 'right' ? 'right-0' : 'left-0',
              className
            )}
          >
            <div className="flex flex-col space-y-0.5">
              {items.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    item.onClick()
                    setIsOpen(false)
                  }}
                  disabled={item.disabled}
                  className={cn(
                    "flex items-center space-x-2.5 w-full text-left px-3 py-2.5 text-sm rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800/60 transition-colors disabled:opacity-50 disabled:pointer-events-none cursor-pointer font-semibold",
                    item.className
                  )}
                >
                  {item.icon && <span className="text-gray-400 flex items-center justify-center">{item.icon}</span>}
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Dropdown;
