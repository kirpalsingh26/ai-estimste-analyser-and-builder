import React, { useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard,
  GitCompare,
  FileSpreadsheet,
  Hammer,
  Database,
  CreditCard,
  Settings,
  Menu,
  ChevronLeft,
  ChevronRight,
  Sun,
  Moon,
  LogOut,
  Sparkles,
  Command,
  Search,
  Bell
} from 'lucide-react'
import { useSidebarStore } from '@/store/sidebarStore'
import { useThemeStore } from '@/store/themeStore'
import { useAuthStore } from '@/store/authStore'
import { useComparisonStore } from '@/store/comparisonStore'
import { comparisonService } from '@/services/comparison.service'
import { toast } from '@/store/toastStore'
import { Badge } from '@/components/ui/Badge'
import { UserAvatar } from '@/components/ui/UserAvatar'
import { CommandPalette } from '@/components/ui/CommandPalette'
import { cn } from '@/utils/cn'

interface SidebarLinkProps {
  to: string
  icon: React.ReactNode
  label: string
  isCollapsed: boolean
  onClick?: () => void
}

const SidebarLink: React.FC<SidebarLinkProps> = ({ to, icon, label, isCollapsed, onClick }) => {
  const location = useLocation()
  const isActive = location.pathname === to || (to !== '/dashboard' && location.pathname.startsWith(to))

  return (
    <Link
      to={to}
      onClick={onClick}
      className={cn(
        "flex items-center rounded-lg px-3 py-2.5 text-sm font-semibold transition-all relative overflow-hidden group select-none duration-150 cursor-pointer",
        isActive
          ? "text-indigo-600 dark:text-indigo-400 bg-indigo-50/50 dark:bg-indigo-950/20"
          : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800/40"
      )}
    >
      {/* Animated Left Active Line */}
      {isActive && (
        <motion.div
          layoutId="sidebar-active-indicator"
          className="absolute left-0 top-1/4 bottom-1/4 w-1 bg-indigo-600 dark:bg-indigo-400 rounded-r-md"
          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
        />
      )}

      <span className={cn("transition-transform duration-200 group-hover:scale-105", isActive ? "text-indigo-600 dark:text-indigo-400" : "text-gray-400 dark:text-gray-500 group-hover:text-gray-600 dark:group-hover:text-gray-400")}>
        {icon}
      </span>
      
      {!isCollapsed && (
        <motion.span
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0 }}
          className="ml-3"
        >
          {label}
        </motion.span>
      )}
    </Link>
  )
}

export const AppLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const navigate = useNavigate()
  const location = useLocation()
  const { isCollapsed, isMobileOpen, toggleCollapse, toggleMobileOpen, setMobileOpen } = useSidebarStore()
  const { theme, toggleTheme } = useThemeStore()
  const { user, logout } = useAuthStore()
  const { setComparisons } = useComparisonStore()

  useEffect(() => {
    if (user) {
      comparisonService.getComparisons().then((data) => {
        setComparisons(data)
      }).catch(err => {
        console.error('Failed to load comparisons:', err)
      })
    }
  }, [user, setComparisons])

  const handleLogout = () => {
    logout()
    toast.info('Logged out successfully.')
    navigate('/login')
  }

  const menuItems = [
    { to: '/dashboard', icon: <LayoutDashboard className="h-4.5 w-4.5" />, label: 'Dashboard' },
    { to: '/compare', icon: <GitCompare className="h-4.5 w-4.5" />, label: 'Comparisons' },
    { to: '/estimates', icon: <FileSpreadsheet className="h-4.5 w-4.5" />, label: 'Estimates' },
    { to: '/estimates/builder', icon: <Hammer className="h-4.5 w-4.5" />, label: 'Estimate Builder' },
    { to: '/ai-training', icon: <Sparkles className="h-4.5 w-4.5 text-amber-500" />, label: 'AI Model Center' },
    { to: '/datasets', icon: <Database className="h-4.5 w-4.5" />, label: 'Datasets' },
    { to: '/billing', icon: <CreditCard className="h-4.5 w-4.5" />, label: 'Billing & Plans' },
    { to: '/settings', icon: <Settings className="h-4.5 w-4.5" />, label: 'Settings' },
  ]

  const creditsUsagePercentage = user ? (user.credits / 50) * 100 : 0

  const sidebarContent = (isMobile: boolean = false) => (
    <div className="flex flex-col h-full bg-white dark:bg-brand-dark border-r border-gray-100 dark:border-brand-border-dark">
      {/* Brand Header */}
      <div className={cn("flex items-center px-4 border-b border-gray-100 dark:border-brand-border-dark h-16", isCollapsed && !isMobile ? "justify-center" : "justify-between")}>
        <Link to="/dashboard" className="flex items-center space-x-2.5">
          <div className="w-8 h-8 rounded-lg bg-linear-to-tr from-indigo-600 to-violet-600 flex items-center justify-center text-white shadow-md shadow-indigo-600/20">
            <Sparkles className="h-4 w-4" />
          </div>
          {(!isCollapsed || isMobile) && (
            <span className="font-display font-extrabold text-lg text-gray-900 dark:text-gray-50 tracking-tight bg-clip-text">
              Estimate<span className="text-indigo-600 dark:text-indigo-400">AI</span>
            </span>
          )}
        </Link>
        {!isMobile && (
          <button
            onClick={toggleCollapse}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors p-1 rounded-md hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer hidden md:block"
          >
            {isCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </button>
        )}
      </div>

      {/* Nav Links */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {menuItems.map((item) => (
          <SidebarLink
            key={item.to}
            to={item.to}
            icon={item.icon}
            label={item.label}
            isCollapsed={isCollapsed && !isMobile}
            onClick={isMobile ? () => setMobileOpen(false) : undefined}
          />
        ))}
      </div>

      {/* Profile & Settings (Bottom) */}
      <div className="p-3 border-t border-gray-100 dark:border-brand-border-dark bg-gray-50/30 dark:bg-brand-card-dark/20">
        {/* Credits Widget */}
        {user && (!isCollapsed || isMobile) && (
          <div className="p-3 mb-3 bg-indigo-50/40 dark:bg-indigo-950/10 border border-indigo-100/20 dark:border-indigo-800/10 rounded-xl text-left">
            <div className="flex justify-between items-center text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1">
              <span>Credits Available</span>
              <span className="text-indigo-600 dark:text-indigo-400 font-bold">{user.credits} / 50</span>
            </div>
            <div className="w-full h-1.5 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-indigo-600 dark:bg-indigo-400 rounded-full transition-all duration-300"
                style={{ width: `${creditsUsagePercentage}%` }}
              />
            </div>
            <Link to="/billing" className="text-[10px] text-indigo-600 dark:text-indigo-400 hover:underline font-bold mt-1.5 inline-block">
              Buy Credits →
            </Link>
          </div>
        )}

        {/* User Card */}
        {user && (
          <div className={cn("flex items-center", isCollapsed && !isMobile ? "flex-col space-y-2 justify-center" : "justify-between")}>
            <div className="flex items-center text-left">
              <UserAvatar name={user.name} avatar={user.avatar} size="sm" />
              {(!isCollapsed || isMobile) && (
                <div className="ml-3">
                  <h4 className="text-sm font-bold text-gray-900 dark:text-gray-100 leading-none mb-1">
                    {user.name}
                  </h4>
                  <div className="flex items-center space-x-1.5">
                    <span className="text-[10px] text-gray-400 dark:text-gray-500 max-w-[100px] truncate leading-none">
                      {user.company}
                    </span>
                    <Badge variant="ai" className="text-[8px] px-1 py-0 font-extrabold uppercase">
                      {user.plan}
                    </Badge>
                  </div>
                </div>
              )}
            </div>
            
            {/* Quick Actions (Theme & Logout) */}
            {(!isCollapsed || isMobile) ? (
              <div className="flex items-center space-x-1">
                <button
                  onClick={toggleTheme}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 p-1.5 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer"
                  title="Toggle theme"
                >
                  {theme === 'dark' ? <Sun className="h-4.5 w-4.5 text-amber-500" /> : <Moon className="h-4.5 w-4.5" />}
                </button>
                <button
                  onClick={handleLogout}
                  className="text-gray-400 hover:text-rose-600 dark:hover:text-rose-400 p-1.5 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer"
                  title="Sign out"
                >
                  <LogOut className="h-4.5 w-4.5" />
                </button>
              </div>
            ) : (
              <button
                onClick={toggleTheme}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 p-1.5 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer"
              >
                {theme === 'dark' ? <Sun className="h-4.5 w-4.5 text-amber-500" /> : <Moon className="h-4.5 w-4.5" />}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  )

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50/50 dark:bg-brand-dark/95">
      {/* Desktop Sidebar */}
      <div className={cn("hidden md:block h-full transition-all duration-300", isCollapsed ? "w-[72px]" : "w-[260px]")}>
        {sidebarContent(false)}
      </div>

      {/* Mobile Drawer (Overlay backdrop) */}
      <AnimatePresence>
        {isMobileOpen && (
          <div className="fixed inset-0 z-40 md:hidden flex">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={toggleMobileOpen}
              className="fixed inset-0 bg-black/45 backdrop-blur-xs cursor-pointer"
            />
            
            {/* Drawer Body */}
            <motion.div
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'tween', ease: 'easeInOut', duration: 0.25 }}
              className="relative w-[280px] max-w-xs h-full z-10"
            >
              {sidebarContent(true)}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Topbar */}
        <header className="h-16 border-b border-gray-100 dark:border-brand-border-dark bg-white/70 dark:bg-brand-dark/70 backdrop-blur-md px-4 sm:px-6 flex items-center justify-between z-30">
          {/* Left search/menu */}
          <div className="flex items-center space-x-4">
            <button
              onClick={toggleMobileOpen}
              className="text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 p-1.5 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 md:hidden cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>
            
            {/* Global Search CMD+K Trigger */}
            <button
              onClick={() => {
                // Trigger command palette custom event
                window.dispatchEvent(new CustomEvent('open-command-palette'))
              }}
              className="hidden sm:flex items-center space-x-2 text-left bg-gray-50 dark:bg-brand-card-dark/40 border border-gray-200 dark:border-brand-border-dark px-3 py-1.5 rounded-lg text-xs text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 w-64 hover:border-gray-300 dark:hover:border-brand-border-dark transition-all cursor-pointer"
            >
              <Search className="h-3.5 w-3.5 flex-shrink-0" />
              <span className="flex-1">Search Estimates...</span>
              <kbd className="bg-white dark:bg-brand-card-dark border border-gray-200 dark:border-brand-border-dark rounded-md px-1.5 py-0.5 text-[9px] font-sans flex items-center font-bold">
                <Command className="h-2 w-2 mr-0.5" /> K
              </kbd>
            </button>
          </div>

          {/* Right quick actions */}
          <div className="flex items-center space-x-3.5">
            {/* Credits Counter badge */}
            {user && (
              <Badge variant="ai" className="px-3 py-1 font-extrabold flex items-center space-x-1 sm:hidden">
                <Sparkles className="h-3 w-3 mr-1" />
                <span>{user.credits}</span>
              </Badge>
            )}

            {/* Notifications Trigger */}
            <button
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer relative"
              onClick={() => toast.info('You have no new notifications.', 'Notifications')}
            >
              <Bell className="h-4.5 w-4.5" />
              <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-indigo-600 dark:bg-indigo-400 animate-pulse" />
            </button>

            {/* User Profile Quick Access */}
            <div className="flex items-center pl-1.5 border-l border-gray-100 dark:border-brand-border-dark">
              <Link to="/settings/profile" className="flex items-center space-x-2 text-sm text-gray-700 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400" title={user?.name}>
                <UserAvatar name={user?.name || 'User'} avatar={user?.avatar} size="sm" />
              </Link>
            </div>
          </div>
        </header>

        {/* Content Wrapper */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="max-w-7xl mx-auto h-full"
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
      <CommandPalette />
    </div>
  )
}

export default AppLayout;
