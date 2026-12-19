import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Sparkles, Check, ArrowRight, ShieldCheck } from 'lucide-react'
import { useThemeStore } from '@/store/themeStore'
import { Badge } from '@/components/ui/Badge'

export const AuthLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { theme } = useThemeStore()
  const location = useLocation()
  const isLogin = location.pathname === '/login'

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-white dark:bg-brand-dark transition-colors duration-300">
      {/* Left Panel: Visual AI Showcase (Desktop only) */}
      <div className="hidden lg:flex lg:col-span-5 xl:col-span-6 bg-linear-to-b from-indigo-900 via-slate-900 to-brand-dark border-r border-indigo-950/20 p-12 flex-col justify-between relative overflow-hidden">
        {/* Decorative Grid Lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293708_1px,transparent_1px),linear-gradient(to_bottom,#1f293708_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30" />
        
        {/* Glow Spheres */}
        <div className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full bg-indigo-500/10 blur-[100px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-violet-500/10 blur-[100px] pointer-events-none" />

        {/* Brand Logo Header */}
        <div className="z-10">
          <Link to="/" className="flex items-center space-x-2.5">
            <div className="w-9.5 h-9.5 rounded-lg bg-linear-to-tr from-indigo-500 to-violet-500 flex items-center justify-center text-white shadow-lg shadow-indigo-500/20 border border-indigo-400/20">
              <Sparkles className="h-5 w-5 animate-pulse" />
            </div>
            <span className="font-display font-extrabold text-xl text-white tracking-tight">
              Estimate<span className="text-indigo-400">AI</span>
            </span>
          </Link>
        </div>

        {/* Core AI Estimator Mockup Animation Visualizer */}
        <div className="z-10 my-auto flex flex-col items-center justify-center w-full max-w-md mx-auto">
          {/* Card Mockup Wrapper */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="w-full bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6.5 shadow-2xl backdrop-blur-md text-left"
          >
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-4 mb-4">
              <div className="flex items-center space-x-2">
                <span className="h-2.5 w-2.5 rounded-full bg-indigo-500" />
                <span className="text-xs font-bold text-indigo-400 uppercase tracking-widest">AI Analyzer Active</span>
              </div>
              <Badge variant="ai" className="text-[10px] text-indigo-300 border-indigo-800 bg-indigo-950/40">v2.1.0</Badge>
            </div>

            {/* Estimates items stack */}
            <div className="space-y-3.5 mb-5.5">
              {/* Company A */}
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="flex justify-between items-center bg-slate-950/40 border border-slate-900 rounded-xl p-3"
              >
                <div>
                  <span className="text-[10px] font-bold text-slate-500 block uppercase">Vendor A</span>
                  <span className="text-xs font-semibold text-slate-300">Apex Kitchens & Cabinets</span>
                </div>
                <span className="text-xs font-mono text-slate-400">₹2,18,500</span>
              </motion.div>

              {/* Company B */}
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.45 }}
                className="flex justify-between items-center bg-slate-950/40 border border-slate-900 rounded-xl p-3"
              >
                <div>
                  <span className="text-[10px] font-bold text-slate-500 block uppercase">Vendor B</span>
                  <span className="text-xs font-semibold text-slate-300">HomeStyle Interiors</span>
                </div>
                <span className="text-xs font-mono text-slate-400">₹2,04,800</span>
              </motion.div>

              {/* Company C (Winning Option) */}
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 }}
                className="relative border border-indigo-500/35 bg-indigo-950/15 rounded-xl p-3 shadow-inner shadow-indigo-500/5 overflow-hidden"
              >
                {/* Winner side glow */}
                <div className="absolute right-0 top-0 bottom-0 w-24 bg-linear-to-l from-indigo-500/10 to-transparent pointer-events-none" />
                <div className="flex justify-between items-center relative">
                  <div>
                    <span className="text-[10px] font-bold text-indigo-400 block uppercase flex items-center">
                      Vendor C
                      <Badge variant="success" className="text-[8px] px-1 py-0 ml-1.5 font-extrabold flex items-center">
                        <Check className="h-2 w-2 mr-0.5" /> Best Value
                      </Badge>
                    </span>
                    <span className="text-xs font-bold text-white">Woodcraft Solutions</span>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-mono font-bold text-white block">₹1,96,200</span>
                    <span className="text-[9px] text-emerald-400 font-bold">-₹22,300 Savings</span>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Analysis score & output widget */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="bg-indigo-600/10 border border-indigo-500/20 rounded-xl p-4.5 flex items-center justify-between"
            >
              <div className="space-y-1">
                <span className="text-[10px] font-bold text-indigo-400 block uppercase">AI Recommendation Summary</span>
                <p className="text-xs text-indigo-100 leading-relaxed max-w-[240px]">
                  Company C delivers the lowest loaded cost with waterproof plywood and Blum accessories.
                </p>
              </div>
              <div className="flex flex-col items-center justify-center bg-indigo-600/20 border border-indigo-500/30 rounded-full w-14 h-14">
                <span className="text-xs text-indigo-300 font-semibold leading-none">Score</span>
                <span className="text-lg font-extrabold text-white font-display mt-0.5 leading-none">91</span>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Footer info in sidebar */}
        <div className="z-10 text-left">
          <p className="text-xs text-slate-400 leading-relaxed flex items-center space-x-1.5">
            <ShieldCheck className="h-4 w-4 text-indigo-400 flex-shrink-0" />
            <span>Secure 256-bit Document Encryption Enabled.</span>
          </p>
        </div>
      </div>

      {/* Right Panel: Content Form Panel */}
      <div className="lg:col-span-7 xl:col-span-6 flex flex-col justify-center px-6 py-12 sm:px-12 xl:px-20 bg-gray-50 dark:bg-brand-dark">
        {/* Mobile Header Logo Display */}
        <div className="lg:hidden flex items-center justify-center mb-8">
          <Link to="/" className="flex items-center space-x-2.5">
            <div className="w-8.5 h-8.5 rounded-lg bg-linear-to-tr from-indigo-600 to-violet-600 flex items-center justify-center text-white shadow-md">
              <Sparkles className="h-4 w-4 animate-pulse" />
            </div>
            <span className="font-display font-extrabold text-lg text-gray-900 dark:text-gray-50 tracking-tight">
              Estimate<span className="text-indigo-600 dark:text-indigo-400">AI</span>
            </span>
          </Link>
        </div>

        {/* Content Box */}
        <div className="w-full max-w-md mx-auto">
          {children}
        </div>
      </div>
    </div>
  )
}

export default AuthLayout;
