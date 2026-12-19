import React, { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search,
  GitCompare,
  Plus,
  CreditCard,
  Settings as SettingsIcon,
  Database,
  Sun,
  Moon,
  ArrowRight
} from 'lucide-react'
import { useThemeStore } from '@/store/themeStore'
import { toast } from '@/store/toastStore'
import { cn } from '@/utils/cn'

interface CommandItem {
  id: string
  label: string
  icon: React.ReactNode
  category: string
  action: () => void
}

export const CommandPalette: React.FC = () => {
  const navigate = useNavigate()
  const [isOpen, setIsOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const { theme, toggleTheme } = useThemeStore()
  
  const paletteRef = useRef<HTMLDivElement>(null)

  // Register command palette global listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setIsOpen((prev: boolean) => !prev)
      }
      if (e.key === 'Escape') {
        setIsOpen(false)
      }
    }
    
    // Listen to custom dispatch trigger from Header topbars
    const handleCustomTrigger = () => setIsOpen(true)

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('open-command-palette', handleCustomTrigger)
    
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('open-command-palette', handleCustomTrigger)
    }
  }, [])

  // Close palette on backdrop click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (paletteRef.current && !paletteRef.current.contains(e.target as Node)) {
        setIsOpen(false)
      }
    }
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.body.style.overflow = ''
    }
  }, [isOpen])

  const commandsList: CommandItem[] = [
    {
      id: 'cmd-compare',
      label: 'Compare Estimates (Upload)',
      icon: <GitCompare className="h-4 w-4" />,
      category: 'Actions',
      action: () => navigate('/compare')
    },
    {
      id: 'cmd-create',
      label: 'Create New Estimate Sheet',
      icon: <Plus className="h-4 w-4" />,
      category: 'Actions',
      action: () => navigate('/estimates/builder')
    },
    {
      id: 'cmd-datasets',
      label: 'Manage Historic Datasets',
      icon: <Database className="h-4 w-4" />,
      category: 'Navigation',
      action: () => navigate('/datasets')
    },
    {
      id: 'cmd-billing',
      label: 'Billing, Plans & Invoices',
      icon: <CreditCard className="h-4 w-4" />,
      category: 'Navigation',
      action: () => navigate('/billing')
    },
    {
      id: 'cmd-settings',
      label: 'Workspace & Profile Settings',
      icon: <SettingsIcon className="h-4 w-4" />,
      category: 'Navigation',
      action: () => navigate('/settings')
    },
    {
      id: 'cmd-theme',
      label: `Toggle Dark / Light Theme (Current: ${theme})`,
      icon: theme === 'dark' ? <Sun className="h-4 w-4 text-amber-500" /> : <Moon className="h-4 w-4" />,
      category: 'Appearance',
      action: () => {
        toggleTheme()
        toast.success(`Switched to ${theme === 'dark' ? 'light' : 'dark'} mode!`)
      }
    }
  ]

  const filteredCommands = commandsList.filter((cmd) =>
    cmd.label.toLowerCase().includes(search.toLowerCase()) ||
    cmd.category.toLowerCase().includes(search.toLowerCase())
  )

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveIndex((prev: number) => (prev + 1) % filteredCommands.length)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIndex((prev: number) => (prev - 1 + filteredCommands.length) % filteredCommands.length)
    } else if (e.key === 'Enter') {
      e.preventDefault()
      if (filteredCommands[activeIndex]) {
        filteredCommands[activeIndex].action()
        setIsOpen(false)
      }
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-[12vh]">
          {/* Backdrop blur overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-950/45 dark:bg-black/75 backdrop-blur-xs cursor-pointer"
          />

          {/* Palette body */}
          <motion.div
            ref={paletteRef}
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
            className="relative glass-panel gradient-border-card shadow-2xl rounded-xl overflow-hidden max-w-lg w-full z-10 flex flex-col p-2 text-left"
            onKeyDown={handleKeyDown}
          >
            {/* Search Input */}
            <div className="flex items-center space-x-2.5 px-3 py-2 bg-gray-50/50 dark:bg-brand-border-dark/20 border-b border-gray-150 dark:border-brand-border-dark/60 rounded-t-lg">
              <Search className="h-4.5 w-4.5 text-gray-400 flex-shrink-0" />
              <input
                type="text"
                autoFocus
                value={search}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                  setSearch(e.target.value)
                  setActiveIndex(0)
                }}
                placeholder="Type a command or page name..."
                className="bg-transparent border-none text-xs w-full focus:outline-none text-gray-950 dark:text-gray-50 py-1"
              />
              <kbd className="bg-white dark:bg-brand-card-dark border border-gray-200 dark:border-brand-border-dark rounded-md px-1.5 py-0.5 text-[9px] font-sans flex items-center font-bold text-gray-400">
                ESC
              </kbd>
            </div>

            {/* Commands list */}
            <div className="max-h-[300px] overflow-y-auto p-1.5 space-y-1 mt-1">
              {filteredCommands.length === 0 ? (
                <div className="p-4 text-center text-xs text-gray-405">
                  No matching shortcuts found.
                </div>
              ) : (
                filteredCommands.map((cmd, i) => {
                  const isActive = activeIndex === i
                  return (
                    <button
                      key={cmd.id}
                      onClick={() => {
                        cmd.action()
                        setIsOpen(false)
                        setSearch('')
                      }}
                      onMouseEnter={() => setActiveIndex(i)}
                      className={cn(
                        "flex items-center justify-between w-full text-left px-3.5 py-2.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer border border-transparent",
                        isActive
                          ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/10"
                          : "text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800/30"
                      )}
                    >
                      <div className="flex items-center space-x-3.5">
                        <span className={cn(isActive ? "text-white" : "text-gray-400")}>
                          {cmd.icon}
                        </span>
                        <span>{cmd.label}</span>
                      </div>
                      <div className="flex items-center space-x-1.5">
                        <span className={cn("text-[9px] font-bold px-1.5 py-0.5 rounded border uppercase", isActive ? "border-indigo-400 bg-indigo-500 text-indigo-100" : "border-gray-200 dark:border-brand-border-dark bg-gray-50 dark:bg-brand-card-dark text-gray-400")}>
                          {cmd.category}
                        </span>
                        {isActive && <ArrowRight className="h-3 w-3" />}
                      </div>
                    </button>
                  )
                })
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}

export default CommandPalette;
