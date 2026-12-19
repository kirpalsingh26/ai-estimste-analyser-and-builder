import React, { useState, useEffect, useRef } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Sparkles,
  Trophy,
  TrendingDown,
  ShieldCheck,
  AlertTriangle,
  X,
  Send,
  Download,
  Share2,
  Search,
  ArrowUpRight,
  Zap,
  BarChart3,
  Layers,
  CheckCircle2,
  AlertCircle
} from 'lucide-react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts'
import { AppLayout } from '@/layouts/AppLayout'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Tabs } from '@/components/ui/Tabs'
import { useComparisonStore } from '@/store/comparisonStore'
import { useAuthStore } from '@/store/authStore'
import { aiService, ChatMessage } from '@/services/ai.service'
import { toast } from '@/store/toastStore'
import { cn } from '@/utils/cn'

// Custom premium tooltip for Recharts comparisons
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const total = payload.reduce((sum: number, entry: any) => sum + (entry.value || 0), 0)
    return (
      <div className="bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl p-4 border border-indigo-500/20 dark:border-indigo-500/30 rounded-2xl shadow-2xl text-left space-y-2.5 min-w-[210px] z-50">
        <div className="flex justify-between items-center border-b border-gray-100 dark:border-gray-800 pb-2">
          <p className="text-xs font-black text-gray-900 dark:text-white uppercase tracking-wider">{label}</p>
          <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/50 px-2 py-0.5 rounded-full">
            Quote Detail
          </span>
        </div>
        <div className="space-y-1.5 font-medium text-xs">
          {payload.map((p: any, idx: number) => {
            const val = Math.abs(p.value)
            if (val === 0) return null
            return (
              <div key={idx} className="flex justify-between items-center space-x-4">
                <span className="flex items-center text-gray-500 dark:text-gray-400 text-[11px]">
                  <span className="w-2 h-2 rounded-full mr-2 flex-shrink-0" style={{ backgroundColor: p.fill }} />
                  {p.name}:
                </span>
                <span className="font-mono font-bold text-gray-900 dark:text-white text-[11px]">
                  ₹{val.toLocaleString()}
                </span>
              </div>
            )
          })}
          <div className="border-t border-gray-150 dark:border-gray-800 pt-2 mt-2 flex justify-between font-extrabold text-xs text-indigo-600 dark:text-indigo-400">
            <span>Total Quoted Cost:</span>
            <span className="font-mono text-sm">
              ₹{total.toLocaleString()}
            </span>
          </div>
        </div>
      </div>
    )
  }
  return null
}

export const CompareAnalysis: React.FC = () => {
  const navigate = useNavigate()
  const { id } = useParams()
  const { comparisons } = useComparisonStore()
  const { user } = useAuthStore()

  // Find active comparison (default to flagship)
  const comparison = comparisons.find(c => c.id === id) || comparisons[0]

  // Tabs for view switching
  const [activeTab, setActiveTab] = useState<'overview' | 'table' | 'hidden-costs' | 'risks'>('overview')

  // Search filter for Spec Matrix Grid
  const [searchQuery, setSearchQuery] = useState('')
  const [categoryFilter, setCategoryFilter] = useState<string>('All')

  // Score circular animation
  const [scoreVal, setScoreVal] = useState(0)
  useEffect(() => {
    if (comparison && comparison.status === 'Completed') {
      const timer = setTimeout(() => {
        setScoreVal(comparison.score)
      }, 250)
      return () => clearTimeout(timer)
    }
  }, [comparison])

  // Floating AI Chat Panel State
  const [isChatOpen, setIsChatOpen] = useState(false)
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      sender: 'ai',
      text: `Hello ${user?.name || 'there'}! I've fully scanned these ${comparison?.companiesCount || 4} vendor quotations. **${comparison?.recommendation?.winner || 'Company C'}** yields the highest Value Score (**${comparison?.score || 91}/100**) and saves you **₹${(comparison?.savings || 22300).toLocaleString()}**. Ask me any detail about specs, hidden clauses, or negotiation strategies!`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ])
  const [userInput, setUserInput] = useState('')
  const [isAiTyping, setIsAiTyping] = useState(false)
  const chatBottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (chatBottomRef.current) {
      chatBottomRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }, [chatMessages, isAiTyping])

  const suggestedPrompts = [
    `Why is ${comparison?.recommendation?.winner?.split(' ')[0] || 'Company C'} top rated?`,
    'Which vendor is cheapest overall?',
    'What hidden charges were found?',
    'Give me negotiation leverage points'
  ]

  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return
    
    const userMsg: ChatMessage = {
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
    setChatMessages(prev => [...prev, userMsg])
    setUserInput('')
    setIsAiTyping(true)

    try {
      const reply = await aiService.chatWithEstimate(comparison.id, text)
      setChatMessages(prev => [...prev, {
        sender: 'ai',
        text: reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }])
    } catch {
      toast.error('AI chat failed to respond.')
    } finally {
      setIsAiTyping(false)
    }
  }

  // Pre-formatted chart data mapping from comparison price structures
  const chartData = comparison.prices.map(p => ({
    name: p.company.split(' ')[0],
    fullName: p.company,
    'Base Price': p.basePrice,
    Discount: -p.discount,
    GST: p.gst,
    Installation: p.installation,
    Transportation: p.transportation,
    Total: p.finalCost
  }))

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    toast.success('Copied to clipboard!')
  }

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'High': return 'text-rose-500 bg-rose-500/10 border-rose-500/30'
      case 'Medium': return 'text-amber-500 bg-amber-500/10 border-amber-500/30'
      default: return 'text-emerald-500 bg-emerald-500/10 border-emerald-500/30'
    }
  }

  const getStatusIndicator = (type: string) => {
    switch (type) {
      case 'Better': return <span className="text-emerald-500 font-bold flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5" /> Better</span>
      case 'Higher': return <span className="text-rose-500 font-bold flex items-center gap-1">↑ Higher</span>
      case 'Lower': return <span className="text-emerald-500 font-bold flex items-center gap-1">↓ Lower</span>
      case 'Same': return <span className="text-gray-400 font-medium flex items-center gap-1 font-mono">= Same</span>
      case 'Missing': return <span className="text-rose-600 dark:text-rose-400 font-bold flex items-center gap-1"><AlertCircle className="h-3.5 w-3.5" /> Missing</span>
      default: return <span className="text-amber-500 font-bold flex items-center gap-1"><AlertTriangle className="h-3.5 w-3.5" /> Warning</span>
    }
  }

  // Categories list for Spec Matrix filter
  const categories = ['All', ...Array.from(new Set(comparison.details.map(d => d.category)))]

  // Filtered details
  const filteredDetails = comparison.details.filter(row => {
    const matchesSearch = row.rowName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          row.companyA.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          row.companyB.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          row.companyC?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          row.companyD?.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = categoryFilter === 'All' || row.category === categoryFilter
    return matchesSearch && matchesCategory
  })

  return (
    <AppLayout>
      <div className="space-y-8 text-left relative pb-12">
        
        {/* HERO BANNER SECTION WITH GLASSMORPHISM */}
        <div className="relative overflow-hidden rounded-3xl bg-linear-to-r from-indigo-900 via-indigo-850 to-purple-950 p-6 sm:p-8 text-white shadow-2xl border border-indigo-500/20">
          <div className="absolute -right-16 -top-16 w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute right-40 -bottom-20 w-64 h-64 bg-pink-500/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center space-x-2 text-xs font-semibold text-indigo-300">
                <Link to="/dashboard" className="hover:text-white transition-colors">
                  Dashboard
                </Link>
                <span>/</span>
                <Link to="/compare" className="hover:text-white transition-colors">
                  Comparisons
                </Link>
                <span>/</span>
                <span className="text-white font-bold">{comparison.category}</span>
              </div>

              <div className="flex items-center space-x-3 pt-1">
                <h1 className="text-2xl sm:text-4xl font-display font-black tracking-tight text-white">
                  {comparison.name}
                </h1>
                <Badge variant="success" className="bg-emerald-500/20 text-emerald-300 border-emerald-500/40 text-xs px-3 py-1 font-bold">
                  {comparison.status}
                </Badge>
              </div>

              <p className="text-xs sm:text-sm text-indigo-200/90 leading-relaxed pt-1">
                {comparison.description}
              </p>

              <div className="flex flex-wrap items-center gap-4 text-xs text-indigo-200/80 pt-3">
                <span className="flex items-center gap-1.5 font-medium bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-full">
                  <Layers className="h-3.5 w-3.5 text-indigo-400" />
                  {comparison.companiesCount} Vendors Compared
                </span>
                <span className="flex items-center gap-1.5 font-medium bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-full">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                  {comparison.confidence}% AI Confidence
                </span>
                <span className="flex items-center gap-1.5 font-medium bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-full">
                  <Zap className="h-3.5 w-3.5 text-amber-400" />
                  Verified {comparison.date}
                </span>
              </div>
            </div>

            {/* Quick Action Control Bar */}
            <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 w-full lg:w-auto">
              <Button
                variant="outline"
                onClick={() => copyToClipboard(window.location.href)}
                className="bg-white/10 hover:bg-white/20 text-white border-white/20 text-xs font-bold rounded-xl flex items-center justify-center flex-1 sm:flex-none py-2.5"
              >
                <Share2 className="mr-2 h-4 w-4" /> Share
              </Button>

              <Button
                variant="outline"
                onClick={() => toast.info('Exporting PDF Analysis Report...')}
                className="bg-white/10 hover:bg-white/20 text-white border-white/20 text-xs font-bold rounded-xl flex items-center justify-center flex-1 sm:flex-none py-2.5"
              >
                <Download className="mr-2 h-4 w-4" /> Export PDF
              </Button>

              <Button
                variant="ai"
                onClick={() => setIsChatOpen(true)}
                className="font-bold flex items-center justify-center shadow-xl shadow-indigo-500/30 text-xs px-5 py-2.5 rounded-xl flex-1 sm:flex-none"
              >
                <Sparkles className="mr-2 h-4 w-4 animate-pulse text-amber-300" /> Ask AI Assistant
              </Button>
            </div>
          </div>
        </div>

        {/* TABS NAVIGATION BAR */}
        <div className="flex justify-between items-center border-b border-gray-200 dark:border-gray-800 pb-0">
          <Tabs
            tabs={[
              { id: 'overview', label: 'Summary Report' },
              { id: 'table', label: 'Spec Comparison Grid' },
              { id: 'hidden-costs', label: 'Omissions & Exclusions' },
              { id: 'risks', label: 'Risks & Payments' },
            ]}
            activeTab={activeTab}
            onChange={(tab) => setActiveTab(tab as any)}
            className="max-w-2xl"
          />
        </div>

        {/* MAIN TAB CONTENT CONTAINER */}
        <AnimatePresence mode="wait">
          
          {/* ==================== TAB 1: EXECUTIVE OVERVIEW ==================== */}
          {activeTab === 'overview' && (
            <motion.div
              key="overview-tab"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="space-y-8"
            >
              {/* Top Highlights Grid (Scorecard + Winner Banner) */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
                
                {/* RADIAL ULTRA-PREMIUM SCORECARD CARD */}
                <Card className="md:col-span-5 lg:col-span-4 p-6 border-indigo-200/80 dark:border-indigo-500/30 bg-linear-to-b from-white via-indigo-50/50 to-purple-50/40 dark:from-slate-900 dark:via-indigo-950/80 dark:to-slate-950 text-gray-900 dark:text-white shadow-xl dark:shadow-2xl flex flex-col justify-between text-center relative overflow-hidden rounded-3xl group">
                  <div className="absolute top-0 right-0 w-36 h-36 bg-indigo-500/10 dark:bg-indigo-500/20 rounded-full blur-3xl pointer-events-none group-hover:bg-indigo-500/20 dark:group-hover:bg-indigo-500/30 transition-all duration-500" />
                  <div className="absolute bottom-0 left-0 w-28 h-28 bg-pink-500/10 dark:bg-pink-500/15 rounded-full blur-2xl pointer-events-none" />

                  {/* Header */}
                  <div className="flex justify-between items-center w-full pb-3 border-b border-gray-200/80 dark:border-indigo-500/15">
                    <span className="text-[11px] font-black text-indigo-700 dark:text-indigo-300 uppercase tracking-widest flex items-center gap-1.5">
                      <Sparkles className="h-3.5 w-3.5 text-amber-500 dark:text-amber-400 animate-pulse" /> AI Value Scorecard
                    </span>
                    <span className="text-[9px] font-extrabold text-emerald-700 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-500/15 border border-emerald-300 dark:border-emerald-500/30 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                      Grade A+
                    </span>
                  </div>

                  {/* Meter Circle */}
                  <div className="relative flex items-center justify-center w-40 h-40 mx-auto my-3">
                    <svg className="w-full h-full transform">
                      {/* Outer Track */}
                      <circle 
                        cx="80" cy="80" r="66" 
                        strokeWidth="8" 
                        stroke="rgba(99, 102, 241, 0.12)" 
                        className="dark:stroke-[rgba(255,255,255,0.08)]"
                        strokeDasharray="310 415"
                        strokeDashoffset="-52"
                        strokeLinecap="round"
                        fill="transparent" 
                      />
                      {/* Inner Track Glow Accent */}
                      <circle 
                        cx="80" cy="80" r="54" 
                        strokeWidth="2" 
                        stroke="rgba(99, 102, 241, 0.2)" 
                        className="dark:stroke-[rgba(99,102,241,0.15)]"
                        strokeDasharray="254 339"
                        strokeDashoffset="-42"
                        strokeLinecap="round"
                        fill="transparent" 
                      />
                      {/* Active Progress Ring */}
                      <circle
                        cx="80" cy="80" r="66" 
                        strokeWidth="9"
                        stroke="url(#scorecard-neon-gradient)"
                        strokeDasharray="310 415"
                        strokeDashoffset={310 - (310 * scoreVal) / 100 - 52}
                        strokeLinecap="round"
                        fill="transparent"
                        className="transition-all duration-1000 ease-out drop-shadow-[0_0_10px_rgba(99,102,241,0.4)]"
                      />
                      
                      <defs>
                        <linearGradient id="scorecard-neon-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#4f46e5" />
                          <stop offset="35%" stopColor="#8b5cf6" />
                          <stop offset="70%" stopColor="#ec4899" />
                          <stop offset="100%" stopColor="#10b981" />
                        </linearGradient>
                      </defs>
                    </svg>

                    <div className="absolute inset-0 flex flex-col items-center justify-center pt-2">
                      <span className="text-4xl sm:text-5xl font-display font-black bg-linear-to-br from-indigo-900 via-indigo-700 to-purple-800 dark:from-white dark:via-indigo-100 dark:to-indigo-300 bg-clip-text text-transparent leading-none tracking-tight">
                        {scoreVal}
                      </span>
                      <span className="text-[9px] text-gray-500 dark:text-indigo-300/80 font-extrabold uppercase tracking-widest mt-1">out of 100</span>
                    </div>
                  </div>

                  {/* Sub-Metrics Breakdown Bars */}
                  <div className="space-y-2.5 w-full pt-3 border-t border-gray-200/80 dark:border-indigo-500/15">
                    {/* Metric 1 */}
                    <div className="space-y-1">
                      <div className="flex justify-between text-[10px] font-bold text-gray-700 dark:text-indigo-200">
                        <span>💰 Price & Cost Value</span>
                        <span className="font-mono text-emerald-600 dark:text-emerald-400">95/100</span>
                      </div>
                      <div className="w-full h-1.5 bg-gray-200/80 dark:bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full bg-linear-to-r from-emerald-500 to-teal-400 rounded-full w-[95%]" />
                      </div>
                    </div>

                    {/* Metric 2 */}
                    <div className="space-y-1">
                      <div className="flex justify-between text-[10px] font-bold text-gray-700 dark:text-indigo-200">
                        <span>🛠️ Spec Quality Density</span>
                        <span className="font-mono text-indigo-600 dark:text-indigo-300">88/100</span>
                      </div>
                      <div className="w-full h-1.5 bg-gray-200/80 dark:bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full bg-linear-to-r from-indigo-500 to-purple-500 rounded-full w-[88%]" />
                      </div>
                    </div>

                    {/* Metric 3 */}
                    <div className="space-y-1">
                      <div className="flex justify-between text-[10px] font-bold text-gray-700 dark:text-indigo-200">
                        <span>🛡️ Warranty & Protection</span>
                        <span className="font-mono text-purple-600 dark:text-purple-300">92/100</span>
                      </div>
                      <div className="w-full h-1.5 bg-gray-200/80 dark:bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full bg-linear-to-r from-purple-500 to-pink-500 rounded-full w-[92%]" />
                      </div>
                    </div>
                  </div>
                </Card>

                {/* WINNER SPOTLIGHT CARD */}
                <Card className="md:col-span-8 p-6 sm:p-8 border-indigo-500/30 bg-linear-to-br from-indigo-50/80 via-white to-purple-50/50 dark:from-indigo-950/40 dark:via-gray-900 dark:to-purple-950/30 shadow-xl relative overflow-hidden rounded-3xl flex flex-col justify-between">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-linear-to-bl from-indigo-500/15 to-transparent pointer-events-none rounded-full blur-2xl" />

                  <div>
                    <div className="flex justify-between items-start">
                      <div className="space-y-1.5">
                        <span className="inline-flex items-center text-xs font-black uppercase tracking-widest text-indigo-600 dark:text-indigo-400 bg-indigo-500/10 dark:bg-indigo-500/20 px-3 py-1 rounded-full border border-indigo-500/20">
                          <Trophy className="h-3.5 w-3.5 mr-1.5 text-amber-500" /> AI Winner Recommendation
                        </span>
                        <h3 className="text-2xl sm:text-3xl font-display font-black text-gray-900 dark:text-white mt-1">
                          {comparison.recommendation.winner}
                        </h3>
                      </div>

                      <div className="p-3 bg-amber-500/10 border border-amber-500/20 text-amber-500 rounded-2xl shadow-inner">
                        <Trophy className="h-7 w-7" />
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed my-4 pt-1 font-normal">
                      {comparison.recommendation.summary}
                    </p>
                  </div>

                  {/* Savings & Metrics Banner */}
                  <div className="pt-4 border-t border-gray-200/80 dark:border-gray-800 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center space-x-6">
                      <div>
                        <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider block">Est. Net Savings</span>
                        <span className="text-xl font-mono font-black text-emerald-600 dark:text-emerald-400 flex items-center">
                          <TrendingDown className="h-4 w-4 mr-1 text-emerald-500" />
                          ₹{comparison.savings.toLocaleString()}
                        </span>
                      </div>

                      <div className="h-8 w-px bg-gray-200 dark:bg-gray-800" />

                      <div>
                        <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider block">Best Value Vendor</span>
                        <span className="text-sm font-bold text-indigo-600 dark:text-indigo-400">
                          {comparison.bestValueCompany}
                        </span>
                      </div>
                    </div>

                    <Button
                      variant="ai"
                      onClick={() => setActiveTab('table')}
                      className="text-xs font-bold px-4 py-2 rounded-xl"
                    >
                      Inspect Full Matrix <ArrowUpRight className="ml-1 h-4 w-4" />
                    </Button>
                  </div>
                </Card>
              </div>

              {/* MIDDLE ROW: PRICE COMPONENTS CHART & PROS/CONS */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                
                {/* CHART PANEL */}
                <div className="lg:col-span-8">
                  <Card className="p-6 sm:p-7 border-gray-200/90 dark:border-gray-800 shadow-xl rounded-3xl flex flex-col justify-between h-full bg-linear-to-b from-white via-indigo-50/20 to-slate-50/40 dark:from-gray-900 dark:to-gray-900/90 relative overflow-hidden">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-6">
                      <div>
                        <div className="flex items-center space-x-2">
                          <BarChart3 className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                          <h3 className="text-lg font-bold text-gray-900 dark:text-white">Price Component Stack</h3>
                        </div>
                        <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">Stacked breakdown of Base Price, GST, Installation, Transportation & Discounts across vendors.</p>
                      </div>
                      <Badge variant="secondary" className="text-xs font-bold border-indigo-200 dark:border-indigo-500/30 text-indigo-700 dark:text-indigo-300 bg-indigo-50/80 dark:bg-indigo-950/40">
                        Visual Breakdown
                      </Badge>
                    </div>

                    <div className="h-72 sm:h-80 w-full text-xs">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                          data={chartData}
                          margin={{ top: 20, right: 15, left: 10, bottom: 5 }}
                          barSize={34}
                        >
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(99, 102, 241, 0.12)" />
                          <XAxis dataKey="name" stroke="#6b7280" tickLine={false} axisLine={false} className="font-bold text-xs" />
                          <YAxis stroke="#6b7280" tickLine={false} axisLine={false} tickFormatter={(v) => `₹${v/1000}k`} className="font-mono text-[10px]" />
                          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(99, 102, 241, 0.06)' }} />
                          <Legend iconType="circle" iconSize={8} wrapperStyle={{ paddingTop: 16, fontSize: 11, fontWeight: 700 }} />
                          <Bar dataKey="Base Price" stackId="a" fill="#4f46e5" radius={[0, 0, 0, 0]} />
                          <Bar dataKey="GST" stackId="a" fill="#8b5cf6" radius={[0, 0, 0, 0]} />
                          <Bar dataKey="Installation" stackId="a" fill="#10b981" radius={[0, 0, 0, 0]} />
                          <Bar dataKey="Transportation" stackId="a" fill="#f59e0b" radius={[0, 0, 0, 0]} />
                          <Bar dataKey="Discount" stackId="a" fill="#f43f5e" radius={[6, 6, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </Card>
                </div>

                {/* PROS & CONS SIDE PANEL */}
                <div className="lg:col-span-4">
                  <Card className="p-6 border-gray-200/80 dark:border-gray-800 shadow-xl rounded-3xl flex flex-col justify-between h-full bg-white dark:bg-gray-900">
                    <div className="border-b border-gray-100 dark:border-gray-800 pb-3 mb-4">
                      <h3 className="text-lg font-bold text-gray-900 dark:text-white">AI Strengths & Tradeoffs</h3>
                      <p className="text-xs text-gray-400 mt-0.5">Top strengths vs key trade-offs</p>
                    </div>
                    
                    <div className="flex-1 space-y-5">
                      <div className="space-y-2.5">
                        <span className="text-[10px] font-black text-emerald-600 dark:text-emerald-400 uppercase tracking-widest block">
                          ✓ Key Strengths
                        </span>
                        <ul className="space-y-3">
                          {comparison.recommendation.pros.map((p, i) => (
                            <li key={i} className="text-xs text-gray-600 dark:text-gray-300 flex items-start leading-relaxed font-medium">
                              <CheckCircle2 className="h-4 w-4 mr-2.5 text-emerald-500 flex-shrink-0 mt-0.5" />
                              <span>{p}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {comparison.recommendation.cons.length > 0 && (
                        <div className="space-y-2.5 pt-4 border-t border-gray-100 dark:border-gray-800">
                          <span className="text-[10px] font-black text-amber-500 uppercase tracking-widest block">
                            ! Trade-offs to Consider
                          </span>
                          <ul className="space-y-3">
                            {comparison.recommendation.cons.map((c, i) => (
                              <li key={i} className="text-xs text-gray-600 dark:text-gray-300 flex items-start leading-relaxed font-medium">
                                <AlertTriangle className="h-4 w-4 mr-2.5 text-amber-500 flex-shrink-0 mt-0.5" />
                                <span>{c}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </Card>
                </div>
              </div>
            </motion.div>
          )}

          {/* ==================== TAB 2: SPEC COMPARISON MATRIX GRID ==================== */}
          {activeTab === 'table' && (
            <motion.div
              key="table-tab"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="space-y-6"
            >
              {/* Matrix Control Bar */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white dark:bg-gray-900 p-4 rounded-2xl border border-gray-200/80 dark:border-gray-800 shadow-lg">
                <div className="relative flex-1 w-full sm:w-auto max-w-md">
                  <Search className="absolute left-3.5 top-3 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search specs, hardware, prices..."
                    className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900 dark:text-white"
                  />
                </div>

                <div className="flex items-center space-x-2 w-full sm:w-auto">
                  <span className="text-xs text-gray-400 font-medium">Filter Category:</span>
                  <select
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                    className="bg-gray-50 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700 rounded-xl px-3 py-2 text-xs font-semibold text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
                  >
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* SPEC GRID TABLE */}
              <Card className="p-0 border-gray-200/80 dark:border-gray-800 overflow-hidden shadow-xl rounded-3xl bg-white dark:bg-gray-900">
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left border-collapse">
                    <thead>
                      <tr className="bg-gray-50/80 dark:bg-gray-800/40 text-gray-400 font-bold border-b border-gray-200 dark:border-gray-800 uppercase tracking-wider text-[11px]">
                        <th className="p-4 pl-6">Specification Parameter</th>
                        <th className="p-4">Apex Interiors (A)</th>
                        <th className="p-4">HomeStyle Decor (B)</th>
                        <th className="p-4 bg-indigo-500/10 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 font-black border-x border-indigo-500/20">
                          Woodcraft (C) ★
                        </th>
                        <th className="p-4">FabSpace Kitchens (D)</th>
                        <th className="p-4 pr-6 text-right">Verdict</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-gray-800 font-medium text-gray-700 dark:text-gray-300">
                      {filteredDetails.length === 0 ? (
                        <tr>
                          <td colSpan={6} className="p-8 text-center text-gray-400">
                            No specifications match "{searchQuery}".
                          </td>
                        </tr>
                      ) : (
                        filteredDetails.map((row, idx) => (
                          <tr
                            key={idx}
                            className="hover:bg-indigo-50/30 dark:hover:bg-indigo-950/20 transition-colors duration-150"
                          >
                            <td className="p-4 pl-6">
                              <div>
                                <span className="font-bold text-gray-900 dark:text-white block text-xs sm:text-sm">
                                  {row.rowName}
                                </span>
                                <span className="text-[10px] text-indigo-500 font-bold uppercase tracking-wider">
                                  {row.category}
                                </span>
                              </div>
                            </td>
                            <td className="p-4 leading-relaxed">{row.companyA}</td>
                            <td className="p-4 leading-relaxed">{row.companyB}</td>
                            <td className="p-4 bg-indigo-500/5 dark:bg-indigo-950/20 font-bold text-gray-900 dark:text-white border-x border-indigo-500/20 leading-relaxed">
                              {row.companyC}
                            </td>
                            <td className="p-4 leading-relaxed">{row.companyD}</td>
                            <td className="p-4 pr-6 text-right font-semibold">
                              {getStatusIndicator(row.type)}
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </Card>
            </motion.div>
          )}

          {/* ==================== TAB 3: OMISSIONS & EXCLUSIONS ==================== */}
          {activeTab === 'hidden-costs' && (
            <motion.div
              key="hidden-costs-tab"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="space-y-6"
            >
              <div className="space-y-1 text-left">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Detected Omissions & Exclusions</h3>
                <p className="text-xs text-gray-400">
                  AI scanned the fine print and detected omitted labor, scope exclusions, and unquoted installation fees.
                </p>
              </div>

              {comparison.hiddenCosts.length === 0 ? (
                <Card className="p-8 text-center text-gray-400 rounded-3xl">No hidden costs detected for these file structures.</Card>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {comparison.hiddenCosts.map(hc => (
                    <Card key={hc.id} className="p-6 border-rose-500/20 bg-rose-500/3 dark:bg-rose-950/10 shadow-xl rounded-3xl flex flex-col justify-between text-left relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/10 pointer-events-none rounded-full blur-2xl" />
                      <div className="space-y-3">
                        <div className="flex justify-between items-start">
                          <Badge variant="danger" className="font-extrabold uppercase text-[9px] px-3 py-1 flex items-center w-fit">
                            <AlertTriangle className="h-3 w-3 mr-1" /> Hidden Cost Omission
                          </Badge>
                          <span className="text-xs text-rose-500 font-bold uppercase">Omitted by: {hc.company}</span>
                        </div>
                        <h4 className="text-base font-bold text-gray-900 dark:text-white">{hc.costName}</h4>
                        <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed pt-1 font-medium">
                          {hc.description}
                        </p>
                      </div>
                      <div className="mt-5 pt-4 border-t border-rose-500/15 flex justify-between items-center">
                        <span className="text-xs font-semibold text-gray-400">Estimated Unquoted Impact:</span>
                        <span className="text-lg font-mono font-black text-rose-600 dark:text-rose-400">
                          +₹{hc.amount.toLocaleString()}
                        </span>
                      </div>
                    </Card>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {/* ==================== TAB 4: CONTRACT RISK ANALYSIS ==================== */}
          {activeTab === 'risks' && (
            <motion.div
              key="risks-tab"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="space-y-6"
            >
              <div className="space-y-1 text-left">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Contractual & Payment Risk Assessment</h3>
                <p className="text-xs text-gray-400">
                  Analysis of payment term schedules, warranty enforcement, and timeline penalty clauses.
                </p>
              </div>

              {comparison.risks.length === 0 ? (
                <Card className="p-8 text-center text-gray-400 rounded-3xl">No major payment risks detected in these contracts.</Card>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {comparison.risks.map(r => (
                    <Card key={r.id} className="p-6 border-gray-200/80 dark:border-gray-800 shadow-xl rounded-3xl flex flex-col justify-between text-left bg-white dark:bg-gray-900">
                      <div className="space-y-3.5">
                        <div className="flex justify-between items-start">
                          <Badge className={cn("font-extrabold uppercase text-[9px] px-3 py-1 border", getRiskColor(r.level))}>
                            {r.level} Risk
                          </Badge>
                          <span className="text-xs text-gray-400 font-bold uppercase">{r.company.split(' ')[0]}</span>
                        </div>
                        <h4 className="text-base font-bold text-gray-900 dark:text-white">{r.topic}</h4>
                        <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed font-medium">
                          {r.description}
                        </p>
                      </div>
                    </Card>
                  ))}
                </div>
              )}
            </motion.div>
          )}

        </AnimatePresence>

        {/* ==================== FLOATING ASK AI CHAT DRAWER ==================== */}
        <AnimatePresence>
          {isChatOpen && (
            <div className="fixed inset-0 z-50 flex justify-end pointer-events-none">
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsChatOpen(false)}
                className="fixed inset-0 bg-black/40 backdrop-blur-sm cursor-pointer pointer-events-auto"
              />

              {/* Chat Panel Body */}
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                className="relative w-full max-w-md h-full bg-white dark:bg-gray-900 border-l border-gray-200 dark:border-gray-800 shadow-2xl flex flex-col pointer-events-auto z-10"
              >
                {/* Drawer Header */}
                <div className="p-5 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between bg-linear-to-r from-indigo-900 to-purple-900 text-white">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-indigo-500/20 border border-indigo-400/30 rounded-xl">
                      <Sparkles className="h-5 w-5 text-amber-300 animate-pulse" />
                    </div>
                    <div>
                      <h3 className="text-sm font-extrabold leading-none">AI Estimate Assistant</h3>
                      <span className="text-[10px] text-indigo-200 mt-1 block font-medium">Analyzing: {comparison.name}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => setIsChatOpen(false)}
                    className="text-indigo-200 hover:text-white p-1.5 rounded-xl hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                {/* Messages stream */}
                <div className="flex-1 overflow-y-auto p-5 space-y-4">
                  {chatMessages.map((msg, i) => (
                    <div
                      key={i}
                      className={cn(
                        "flex flex-col max-w-[88%] space-y-1 text-xs text-left",
                        msg.sender === 'user' ? "ml-auto items-end" : "mr-auto items-start"
                      )}
                    >
                      <span className="text-[9px] text-gray-400 font-bold uppercase">{msg.sender === 'user' ? 'You' : 'AI Assistant'} &bull; {msg.timestamp}</span>
                      <div
                        className={cn(
                          "p-3.5 rounded-2xl leading-relaxed font-medium whitespace-pre-line text-xs shadow-sm",
                          msg.sender === 'user'
                            ? "bg-indigo-600 text-white rounded-tr-none font-semibold"
                            : "bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 rounded-tl-none border border-gray-200/60 dark:border-gray-700"
                        )}
                      >
                        {msg.text}
                      </div>
                    </div>
                  ))}

                  {/* AI typing state */}
                  {isAiTyping && (
                    <div className="flex flex-col max-w-[85%] space-y-1 text-xs text-left mr-auto items-start">
                      <span className="text-[9px] text-gray-400 font-bold uppercase">AI Assistant &bull; Analyzing</span>
                      <div className="bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-3.5 rounded-2xl rounded-tl-none flex items-center space-x-1.5">
                        <span className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce [animation-delay:-0.3s]" />
                        <span className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce [animation-delay:-0.15s]" />
                        <span className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce" />
                      </div>
                    </div>
                  )}
                  <div ref={chatBottomRef} />
                </div>

                {/* Prompt Suggestions */}
                <div className="p-4 border-t border-gray-200 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900/50">
                  <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block text-left mb-2.5">Suggested Analysis Prompts</span>
                  <div className="flex flex-wrap gap-2">
                    {suggestedPrompts.map(p => (
                      <button
                        key={p}
                        onClick={() => handleSendMessage(p)}
                        className="text-[11px] bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 px-3 py-1.5 rounded-xl hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all cursor-pointer font-semibold shadow-xs"
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Input form */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault()
                    handleSendMessage(userInput)
                  }}
                  className="p-4 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 flex items-center space-x-2"
                >
                  <input
                    type="text"
                    value={userInput}
                    onChange={(e) => setUserInput(e.target.value)}
                    placeholder="Ask about warranty, hidden fees..."
                    disabled={isAiTyping}
                    className="flex-1 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900 dark:text-white font-medium"
                  />
                  <Button
                    type="submit"
                    size="sm"
                    variant="ai"
                    disabled={!userInput.trim() || isAiTyping}
                    className="h-9.5 px-4 rounded-xl cursor-pointer shadow-lg"
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </form>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </AppLayout>
  )
}

export default CompareAnalysis
