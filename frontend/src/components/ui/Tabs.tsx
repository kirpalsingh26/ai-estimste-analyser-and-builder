import React from 'react'
import { cn } from '@/utils/cn'

interface TabOption {
  id: string
  label: string
  icon?: React.ReactNode
}

interface TabsProps {
  tabs: TabOption[]
  activeTab: string
  onChange: (id: string) => void
  className?: string
  tabClassName?: string
}

export const Tabs: React.FC<TabsProps> = ({ tabs, activeTab, onChange, className, tabClassName }) => {
  return (
    <div className={cn("flex space-x-1 bg-gray-100/80 dark:bg-gray-800/40 p-1 rounded-xl border border-gray-200/20", className)}>
      {tabs.map((tab) => {
        const isActive = tab.id === activeTab
        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className={cn(
              "flex items-center justify-center space-x-2 w-full py-2 px-3.5 text-sm font-semibold rounded-lg transition-all cursor-pointer duration-150 border border-transparent",
              isActive 
                ? "bg-white dark:bg-brand-card-dark text-indigo-600 dark:text-indigo-400 shadow-xs border-gray-200/10 dark:border-brand-border-dark" 
                : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300",
              tabClassName
            )}
          >
            {tab.icon && <span className="flex items-center justify-center">{tab.icon}</span>}
            <span>{tab.label}</span>
          </button>
        )
      })}
    </div>
  )
}

export default Tabs;
