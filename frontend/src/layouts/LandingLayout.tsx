import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, Menu, X, ArrowRight, Shield } from 'lucide-react'
import { useThemeStore } from '@/store/themeStore'
import { useAuthStore } from '@/store/authStore'
import { Button } from '@/components/ui/Button'
import { cn } from '@/utils/cn'

export const LandingLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const navigate = useNavigate()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { theme, toggleTheme } = useThemeStore()
  const { isLoggedIn } = useAuthStore()

  // Track scroll position to change navbar background
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { label: 'Features', href: '#features' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'FAQ', href: '#faq' },
  ]

  const handleCTA = () => {
    if (isLoggedIn) {
      navigate('/dashboard')
    } else {
      navigate('/register')
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-brand-light dark:bg-brand-dark transition-colors duration-300">
      {/* Sticky Marketing Header */}
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 h-16 flex items-center transition-all duration-300 px-4 sm:px-8",
          isScrolled
            ? "bg-white/70 dark:bg-brand-dark/70 backdrop-blur-md border-b border-gray-100 dark:border-brand-border-dark shadow-xs"
            : "bg-transparent border-b border-transparent"
        )}
      >
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2.5">
            <div className="w-8.5 h-8.5 rounded-lg bg-linear-to-tr from-indigo-600 to-violet-600 flex items-center justify-center text-white shadow-md shadow-indigo-600/10">
              <Sparkles className="h-4.5 w-4.5" />
            </div>
            <span className="font-display font-extrabold text-lg text-gray-900 dark:text-gray-50 tracking-tight">
              Estimate<span className="text-indigo-600 dark:text-indigo-400">AI</span>
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-semibold text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <Link
              to="/estimates/builder"
              className="text-sm font-semibold text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 transition-colors"
            >
              AI Builder
            </Link>
          </nav>

          {/* Right Header Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <Link
              to="/login"
              className="text-sm font-semibold text-gray-600 dark:text-gray-400 hover:text-gray-950 dark:hover:text-gray-550 transition-colors"
            >
              Login
            </Link>
            <Button size="sm" variant="ai" onClick={handleCTA} className="font-bold">
              Get Started <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
            </Button>
          </div>

          {/* Mobile Menu Icon */}
          <div className="flex md:hidden items-center space-x-3">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 p-1.5 rounded-lg cursor-pointer"
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer (AnimatePresence) */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 top-16 z-40 md:hidden bg-white dark:bg-brand-dark px-6 py-8 border-t border-gray-100 dark:border-brand-border-dark flex flex-col space-y-6"
          >
            <nav className="flex flex-col space-y-5 text-left">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-base font-semibold text-gray-700 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400"
                >
                  {link.label}
                </a>
              ))}
              <Link
                to="/estimates/builder"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-base font-semibold text-gray-700 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400"
              >
                AI Builder
              </Link>
            </nav>
            <div className="pt-6 border-t border-gray-100 dark:border-brand-border-dark flex flex-col space-y-3.5">
              <Link
                to="/login"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-center font-bold text-gray-700 dark:text-gray-300 py-2.5 hover:text-gray-950"
              >
                Login
              </Link>
              <Button onClick={handleCTA} variant="ai" className="w-full font-bold">
                Get Started
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Content wrapper */}
      <main className="flex-1 pt-16">
        {children}
      </main>

      {/* Premium Footer */}
      <footer className="border-t border-gray-100 dark:border-brand-border-dark bg-white dark:bg-brand-dark py-12 px-6 sm:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8.5">
          <div className="md:col-span-1 space-y-3 text-left">
            <Link to="/" className="flex items-center space-x-2.5">
              <div className="w-7.5 h-7.5 rounded-lg bg-linear-to-tr from-indigo-600 to-violet-600 flex items-center justify-center text-white">
                <Sparkles className="h-4 w-4" />
              </div>
              <span className="font-display font-extrabold text-base text-gray-900 dark:text-gray-50 tracking-tight">
                Estimate<span className="text-indigo-600 dark:text-indigo-400">AI</span>
              </span>
            </Link>
            <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
              Compare estimates. Understand specifications. Make confident, data-driven vendor decisions with AI.
            </p>
          </div>

          <div className="text-left space-y-3">
            <h5 className="text-xs font-extrabold text-gray-900 dark:text-gray-100 uppercase tracking-widest">Product</h5>
            <ul className="space-y-2 text-xs text-gray-500 dark:text-gray-400">
              <li><a href="#features" className="hover:text-indigo-600 dark:hover:text-indigo-400">Features</a></li>
              <li><a href="#how-it-works" className="hover:text-indigo-600 dark:hover:text-indigo-400">How it Works</a></li>
              <li><Link to="/estimates/builder" className="hover:text-indigo-600 dark:hover:text-indigo-400">Estimate Builder</Link></li>
              <li><a href="#pricing" className="hover:text-indigo-600 dark:hover:text-indigo-400">Pricing</a></li>
            </ul>
          </div>

          <div className="text-left space-y-3">
            <h5 className="text-xs font-extrabold text-gray-900 dark:text-gray-100 uppercase tracking-widest">Legal</h5>
            <ul className="space-y-2 text-xs text-gray-500 dark:text-gray-400">
              <li><a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400">Terms of Service</a></li>
              <li><a href="#" className="hover:text-indigo-600 dark:hover:text-indigo-400">Security Standards</a></li>
            </ul>
          </div>

          <div className="text-left space-y-3">
            <h5 className="text-xs font-extrabold text-gray-900 dark:text-gray-100 uppercase tracking-widest">Security</h5>
            <div className="flex items-start space-x-2.5 p-3 rounded-lg border border-gray-150 dark:border-brand-border-dark bg-gray-50/50 dark:bg-brand-card-dark/30">
              <Shield className="h-5 w-5 text-indigo-500 flex-shrink-0 mt-0.5" />
              <p className="text-[10px] text-gray-500 dark:text-gray-400 leading-relaxed">
                All data is encrypted in transit and at rest. Documents undergo automated compliance scanning.
              </p>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto border-t border-gray-100 dark:border-brand-border-dark mt-8 pt-6 flex flex-col sm:flex-row justify-between items-center text-xs text-gray-400">
          <span>&copy; {new Date().getFullYear()} EstimateAI. All rights reserved.</span>
          <span className="mt-2.5 sm:mt-0">Compare Estimates. Make Confident Decisions.</span>
        </div>
      </footer>
    </div>
  )
}

export default LandingLayout;
