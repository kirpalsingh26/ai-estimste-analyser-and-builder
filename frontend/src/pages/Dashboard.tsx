import React from 'react'
import { useNavigate, Link } from 'react-router-dom'
import {
  Sparkles,
  GitCompare,
  Plus,
  ArrowRight,
  TrendingUp,
  ShieldCheck,
  CheckCircle,
  Clock,
  AlertCircle,
  Database,
  Calculator,
  ChevronRight
} from 'lucide-react'
import { useAuthStore } from '@/store/authStore'
import { useComparisonStore } from '@/store/comparisonStore'
import { AppLayout } from '@/layouts/AppLayout'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { AnimatedNumber, StaggerContainer, StaggerItem, HoverCard, FadeIn } from '@/components/animation'
import { toast } from '@/store/toastStore'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as ChartTooltip,
  ResponsiveContainer
} from 'recharts'
import { cn } from '@/utils/cn'

// Sparkline mini CSS chart for B2B dashboards
const Sparkline: React.FC<{ data: number[]; color: string }> = ({ data, color }) => {
  const width = 76
  const height = 24
  const max = Math.max(...data)
  const min = Math.min(...data)
  const range = max - min

  const points = data.map((val, idx) => {
    const x = (idx / (data.length - 1)) * width
    const y = height - ((val - min) / (range || 1)) * height
    return `${x},${y}`
  }).join(' ')

  return (
    <svg width={width} height={height} className="overflow-visible opacity-80">
      <polyline
        fill="none"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
      />
    </svg>
  )
}

export const Dashboard: React.FC = () => {
  const navigate = useNavigate()
  const { user } = useAuthStore()
  const { comparisons } = useComparisonStore()

  const savingsData = [
    { name: 'Jan', savings: 32000 },
    { name: 'Feb', savings: 45000 },
    { name: 'Mar', savings: 78000 },
    { name: 'Apr', savings: 94000 },
    { name: 'May', savings: 120000 },
    { name: 'Jun', savings: 145000 },
    { name: 'Jul', savings: 168000 },
    { name: 'Aug', savings: 184500 }
  ]

  const activeAlerts = [
    { id: 'a1', severity: 'high', message: 'Missing Installation fee detected in Woodcraft Solutions', time: '2 hours ago' },
    { id: 'a2', severity: 'medium', message: 'Payment milestones in Apex Interiors exceed safety threshold', time: '1 day ago' },
    { id: 'a3', severity: 'low', message: 'Apex base rate is 12% above market average benchmark', time: '3 days ago' }
  ]

  // Get current hour for localized greeting
  const getGreeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return 'Good morning'
    if (hour < 17) return 'Good afternoon'
    return 'Good evening'
  }

  const stats = [
    {
      title: 'Active Comparisons',
      value: 24,
      icon: <GitCompare className="h-5 w-5 text-indigo-500" />,
      description: 'Scanned folders log',
      trendData: [12, 14, 18, 16, 20, 22, 24],
      color: '#6366f1'
    },
    {
      title: 'Estimates Generated',
      value: 87,
      icon: <Calculator className="h-5 w-5 text-violet-500" />,
      description: 'AI & manual sheets',
      trendData: [45, 52, 60, 68, 72, 80, 87],
      color: '#8b5cf6'
    },
    {
      title: 'Potential Savings',
      value: 184500,
      icon: <TrendingUp className="h-5 w-5 text-emerald-500" />,
      description: 'Reductions identified',
      isCurrency: true,
      trendData: [60000, 85000, 110000, 140000, 165000, 184500],
      color: '#10b981'
    },
    {
      title: 'AI Extract Accuracy',
      value: 94.8,
      icon: <ShieldCheck className="h-5 w-5 text-sky-500" />,
      description: 'Specs verified maps',
      isPercentage: true,
      trendData: [91.2, 92.5, 93.4, 93.8, 94.2, 94.8],
      color: '#0ea5e9'
    }
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Completed':
        return (
          <Badge variant="success" className="flex items-center space-x-1 w-fit">
            <CheckCircle className="h-3 w-3 mr-1" /> Completed
          </Badge>
        )
      case 'Analyzing':
        return (
          <Badge variant="ai" className="flex items-center space-x-1 w-fit animate-pulse">
            <Sparkles className="h-3 w-3 mr-1 animate-spin" /> Analyzing
          </Badge>
        )
      case 'Needs Review':
        return (
          <Badge variant="warning" className="flex items-center space-x-1 w-fit">
            <Clock className="h-3 w-3 mr-1" /> Needs Review
          </Badge>
        )
      default:
        return (
          <Badge variant="danger" className="flex items-center space-x-1 w-fit">
            <AlertCircle className="h-3 w-3 mr-1" /> Failed
          </Badge>
        )
    }
  }

  return (
    <AppLayout>
      <div className="space-y-8 text-left">
        {/* Welcome Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-display font-extrabold text-gray-900 dark:text-white tracking-tight">
              {getGreeting()}, {user?.name || 'User'}
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 font-medium">
              Here's what's happening with your estimates.
            </p>
          </div>
          <div className="flex space-x-3.5">
            <Button variant="outline" onClick={() => navigate('/estimates/builder')} className="font-bold flex items-center">
              <Plus className="mr-2 h-4 w-4" /> Create Estimate
            </Button>
            <Button variant="ai" onClick={() => navigate('/compare')} className="font-bold flex items-center shadow-md">
              <GitCompare className="mr-2 h-4 w-4" /> Compare Estimates
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <StaggerItem key={i}>
              <HoverCard className="h-full">
                <Card className="h-full flex flex-col justify-between p-5 relative overflow-hidden border-gray-150 dark:border-brand-border-dark shadow-sm">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-linear-to-bl from-indigo-500/5 to-transparent pointer-events-none rounded-full" />
                  <div className="flex justify-between items-start">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">
                      {stat.title}
                    </span>
                    <div className="p-2 bg-gray-50 dark:bg-brand-card-dark border border-gray-100 dark:border-brand-border-dark rounded-lg shadow-2xs">
                      {stat.icon}
                    </div>
                  </div>
                  <div className="mt-4 flex items-end justify-between">
                    <div>
                      <h3 className="text-2xl font-display font-extrabold text-gray-900 dark:text-white leading-none">
                        <AnimatedNumber
                          value={stat.value}
                          prefix={stat.isCurrency ? '₹' : ''}
                          suffix={stat.isPercentage ? '%' : ''}
                          formatter={stat.isPercentage ? (v) => v.toFixed(1) : undefined}
                        />
                      </h3>
                      <p className="text-[9px] text-gray-400 dark:text-gray-500 mt-2 font-bold leading-none uppercase tracking-wider">
                        {stat.description}
                      </p>
                    </div>
                    <div className="pb-1 pl-2">
                      <Sparkline data={stat.trendData} color={stat.color} />
                    </div>
                  </div>
                </Card>
              </HoverCard>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Row 2: Savings Graph & AI Audits */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Savings Analytics Chart */}
          <div className="lg:col-span-8 space-y-4">
            <h3 className="text-lg font-bold font-display text-gray-900 dark:text-white">
              Cumulative Savings Performance
            </h3>
            <Card className="p-5 border-gray-150 dark:border-brand-border-dark flex flex-col justify-between h-80 shadow-sm">
              <div className="h-64 w-full text-xs">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={savingsData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="savings-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.25}/>
                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(156,163,175,0.12)" />
                    <XAxis dataKey="name" stroke="#9ca3af" tickLine={false} axisLine={false} className="font-bold text-[10px]" />
                    <YAxis stroke="#9ca3af" tickLine={false} axisLine={false} tickFormatter={(v) => `₹${(v || 0)/1000}k`} className="font-mono text-[9px]" />
                    <ChartTooltip 
                      formatter={(v: any) => [`₹${Number(v || 0).toLocaleString()}`, 'Total Savings']}
                      contentStyle={{ background: 'rgba(255,255,255,0.95)', border: '1px solid rgba(0,0,0,0.05)', borderRadius: 10 }}
                    />
                    <Area type="monotone" dataKey="savings" stroke="#6366f1" strokeWidth={2} fillOpacity={1} fill="url(#savings-grad)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </div>

          {/* Quotation Audits / Red-flags */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-lg font-bold font-display text-gray-900 dark:text-white">
              AI Red-Flags Audit
            </h3>
            <Card className="p-5 border-gray-150 dark:border-brand-border-dark h-80 flex flex-col justify-between shadow-sm">
              <div className="space-y-4.5 text-left overflow-y-auto pr-1">
                {activeAlerts.map(alert => (
                  <div key={alert.id} className="flex items-start space-x-3 text-xs leading-normal">
                    <div className={cn(
                      "w-2 h-2 rounded-full mt-1.5 flex-shrink-0",
                      alert.severity === 'high' ? 'bg-rose-500 animate-pulse' : alert.severity === 'medium' ? 'bg-amber-500' : 'bg-indigo-500'
                    )} />
                    <div className="space-y-0.5">
                      <span className="font-semibold text-gray-900 dark:text-gray-200 block">{alert.message}</span>
                      <span className="text-[10px] text-gray-400 font-bold block">{alert.time}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="border-t border-gray-100 dark:border-brand-border-dark pt-3 mt-3">
                <Button size="sm" variant="outline" className="w-full text-xs font-bold" onClick={() => navigate('/compare')}>
                  Resolve All Tenders
                </Button>
              </div>
            </Card>
          </div>
        </div>

        {/* Dynamic AI Insights Highlight Banner */}
        <FadeIn delay={0.3}>
          <div className="relative rounded-2xl bg-linear-to-r from-indigo-900 via-slate-900 to-indigo-950 p-6.5 text-white overflow-hidden shadow-xl border border-indigo-950/20 group">
            {/* Glowing backdrop meshes */}
            <div className="absolute right-0 top-0 bottom-0 w-96 bg-linear-to-l from-indigo-500/10 to-transparent pointer-events-none" />
            <div className="absolute -top-12 -left-12 w-48 h-48 bg-violet-600/10 rounded-full blur-3xl pointer-events-none" />

            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
              <div className="space-y-2 text-left">
                <Badge variant="ai" className="bg-indigo-500/20 text-indigo-300 border-indigo-500/30 px-2.5 py-0.5 font-bold uppercase tracking-wider flex items-center w-fit">
                  <Sparkles className="h-3 w-3 mr-1 animate-pulse" /> AI Insight
                </Badge>
                <h3 className="text-base sm:text-lg font-bold">
                  "Company B is 7.8% more expensive than Company C, but provides an additional 2-year warranty."
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed max-w-2xl">
                  Our specs analysis indicates that Company C's waterproof core materials have higher durability metrics. You can ask Company B to match C's specs or negotiate their warranty up.
                </p>
              </div>
              <Button
                variant="ai"
                onClick={() => navigate('/compare/comp-modular-kitchen')}
                className="font-bold flex items-center flex-shrink-0 group-hover:translate-x-1 transition-transform"
              >
                View Analysis <ArrowRight className="ml-1.5 h-4 w-4" />
              </Button>
            </div>
          </div>
        </FadeIn>

        {/* Comparisons & Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Recent Scans Table */}
          <div className="lg:col-span-8 space-y-4">
            <h3 className="text-lg font-bold font-display text-gray-900 dark:text-white flex items-center">
              Recent Comparisons
            </h3>
            
            <Card className="p-0 overflow-hidden border-gray-150 dark:border-brand-border-dark shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-100/50 dark:bg-brand-border-dark/20 text-gray-500 dark:text-gray-400 font-bold border-b border-gray-150 dark:border-brand-border-dark text-xs uppercase tracking-wider">
                      <th className="p-4 pl-6">Estimate Name</th>
                      <th className="p-4">Vendors</th>
                      <th className="p-4">Best Value Winner</th>
                      <th className="p-4">Overage Savings</th>
                      <th className="p-4">Score</th>
                      <th className="p-4">Status</th>
                      <th className="p-4 pr-6 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-brand-border-dark font-medium text-gray-700 dark:text-gray-300">
                    {comparisons.map((c) => (
                      <tr
                        key={c.id}
                        className="hover:bg-gray-50/50 dark:hover:bg-brand-card-dark/20 transition-colors duration-150"
                      >
                        <td className="p-4 pl-6">
                          <div>
                            <span className="font-bold text-gray-900 dark:text-gray-50 block truncate max-w-[200px]">
                              {c.name}
                            </span>
                            <span className="text-[10px] text-gray-400 font-semibold uppercase">
                              {c.category} &bull; {c.date}
                            </span>
                          </div>
                        </td>
                        <td className="p-4 text-xs font-semibold">{c.companiesCount} Files</td>
                        <td className="p-4 text-xs">
                          {c.status === 'Completed' ? (
                            <span className="font-bold text-gray-900 dark:text-white truncate block max-w-[130px]">
                              {c.bestValueCompany.split(' ')[0]}
                            </span>
                          ) : (
                            <span className="text-gray-400">&mdash;</span>
                          )}
                        </td>
                        <td className="p-4 text-xs font-mono font-bold text-emerald-500">
                          {c.status === 'Completed' && c.savings > 0 ? `₹${c.savings.toLocaleString()}` : '\u2014'}
                        </td>
                        <td className="p-4">
                          {c.status === 'Completed' ? (
                            <span className="text-xs font-bold bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 px-2 py-0.5 rounded-md font-mono">
                              {c.score}
                            </span>
                          ) : (
                            <span className="text-gray-400">&mdash;</span>
                          )}
                        </td>
                        <td className="p-4">{getStatusBadge(c.status)}</td>
                        <td className="p-4 pr-6 text-right">
                          <Link
                            to={c.status === 'Completed' ? `/compare/${c.id}` : c.status === 'Needs Review' ? `/compare/${c.id}/review` : `/compare`}
                            className="inline-flex items-center text-xs font-extrabold text-indigo-600 dark:text-indigo-400 hover:underline"
                          >
                            View <ChevronRight className="ml-1 h-3.5 w-3.5" />
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>

          {/* Quick Actions Panel / Resources */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-lg font-bold font-display text-gray-900 dark:text-white">
              AI Tools
            </h3>

            <Card className="p-5 border-gray-150 dark:border-brand-border-dark space-y-4 shadow-sm">
              {/* Compare Quick Start */}
              <div className="flex items-start space-x-3.5 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-brand-card-dark/40 border border-transparent hover:border-gray-150 dark:hover:border-brand-border-dark/60 transition-all cursor-pointer" onClick={() => navigate('/compare')}>
                <div className="p-2 bg-indigo-500/10 rounded-lg text-indigo-500">
                  <GitCompare className="h-5 w-5" />
                </div>
                <div className="text-left space-y-0.5">
                  <h4 className="text-sm font-bold text-gray-900 dark:text-white">Compare Quotations</h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                    Level specs and detect hidden exclusions in contractor quotations.
                  </p>
                </div>
              </div>

              {/* Builder Quick Start */}
              <div className="flex items-start space-x-3.5 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-brand-card-dark/40 border border-transparent hover:border-gray-150 dark:hover:border-brand-border-dark/60 transition-all cursor-pointer" onClick={() => navigate('/estimates/builder')}>
                <div className="p-2 bg-violet-500/10 rounded-lg text-violet-500">
                  <Calculator className="h-5 w-5" />
                </div>
                <div className="text-left space-y-0.5">
                  <h4 className="text-sm font-bold text-gray-900 dark:text-white">AI Estimate Builder</h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                    Describe project scope in text prompts and generate items grids.
                  </p>
                </div>
              </div>

              {/* Datasets Quick Start */}
              <div className="flex items-start space-x-3.5 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-brand-card-dark/40 border border-transparent hover:border-gray-150 dark:hover:border-brand-border-dark/60 transition-all cursor-pointer" onClick={() => navigate('/datasets')}>
                <div className="p-2 bg-sky-500/10 rounded-lg text-sky-500">
                  <Database className="h-5 w-5" />
                </div>
                <div className="text-left space-y-0.5">
                  <h4 className="text-sm font-bold text-gray-900 dark:text-white">Manage Datasets</h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                    Upload price benchmark records and align database columns.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </AppLayout>
  )
}

export default Dashboard;
