import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Sparkles,
  CheckCircle,
  CreditCard,
  Zap,
  TrendingUp,
  Coins,
  ShieldCheck,
  ArrowRight
} from 'lucide-react'
import { AppLayout } from '@/layouts/AppLayout'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Progress } from '@/components/ui/Progress'
import { useAuthStore } from '@/store/authStore'
import { billingService } from '@/services/billing.service'
import { toast } from '@/store/toastStore'
import { cn } from '@/utils/cn'

export const Pricing: React.FC = () => {
  const navigate = useNavigate()
  const { user, addCredits } = useAuthStore()
  
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('yearly')
  const [isPurchasing, setIsPurchasing] = useState<string | null>(null)

  const plans = [
    {
      name: 'Starter',
      priceMonthly: 1200,
      priceYearly: 960,
      credits: 10,
      features: ['Compare up to 3 estimates', 'Basic Spec Mapping', 'Email Support', '1 Dataset upload slot'],
      popular: false
    },
    {
      name: 'Professional',
      priceMonthly: 2500,
      priceYearly: 2000,
      credits: 35,
      features: ['Compare up to 5 estimates', 'Advanced Hidden Cost Analysis', 'Full Specs Verification', 'Priority Email & Chat support', '3 Dataset upload slots', 'AI Estimate Builder Access'],
      popular: true
    },
    {
      name: 'Business',
      priceMonthly: 5900,
      priceYearly: 4720,
      credits: 100,
      features: ['Compare up to 10 estimates', 'Deep Risk Assessment mapping', 'Interactive Excel Col Mapping Wizard', 'Dedicated Success Manager', 'Unlimited Historical Datasets', 'API Access to parsers'],
      popular: false
    }
  ]

  const creditsPackages = [
    {
      id: 'pkg-lite',
      badge: '🟢 Lite',
      name: 'Lite Pack',
      credits: 50,
      regularPrice: 150,
      price: 95,
      perTokenPrice: '₹1.90',
      desc: '50 AI Tokens for single project quote reviews.'
    },
    {
      id: 'pkg-grow',
      badge: '🔵 Grow',
      name: 'Grow Pack',
      credits: 150,
      regularPrice: 400,
      price: 249,
      perTokenPrice: '₹1.66',
      desc: '150 AI Tokens for small builders and quantity surveyors.'
    },
    {
      id: 'pkg-pro',
      badge: '🟣 Pro',
      name: 'Pro Pack',
      credits: 300,
      regularPrice: 750,
      price: 449,
      perTokenPrice: '₹1.50',
      desc: '300 AI Tokens for high-volume corporate fitouts & enterprise reviews.'
    }
  ]

  const handlePurchaseCredits = async (pkgId: string, price: number, creds: number) => {
    setIsPurchasing(pkgId)
    toast.info('Connecting to secure payment gateway...')
    try {
      const res = await billingService.purchaseCredits(price, creds)
      if (res.success) {
        addCredits(creds)
        toast.success(`Purchased ${creds} credits successfully!`, 'Payment Complete')
      }
    } catch {
      toast.error('Payment checkout failed.')
    } finally {
      setIsPurchasing(null)
    }
  }

  return (
    <AppLayout>
      <div className="space-y-8 text-left">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-display font-extrabold text-gray-900 dark:text-white tracking-tight">
            Plans & Subscriptions
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Choose a tier for your estimate indexing needs or purchase extra AI credit packs.
          </p>
        </div>

        {/* Current Balance Card */}
        {user && (
          <Card className="p-5 border-gray-150 dark:border-brand-border-dark bg-linear-to-r from-indigo-500/5 to-violet-500/5">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
              <div className="space-y-2 text-left flex-1">
                <div className="flex items-center space-x-1.5">
                  <Coins className="h-4.5 w-4.5 text-indigo-500" />
                  <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest">
                    Available Credits Balance
                  </span>
                </div>
                <h3 className="text-2xl font-extrabold font-display text-gray-900 dark:text-white">
                  {user.credits} AI Tokens / Credits Remaining
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 leading-normal max-w-xl">
                  Tokens are used when running automated estimate comparisons and AI BOQ generation.
                </p>
              </div>
              <div className="w-full sm:w-48 bg-white dark:bg-brand-card-dark border border-gray-100 dark:border-brand-border-dark p-3 rounded-xl text-center">
                <span className="text-[10px] text-gray-400 font-extrabold uppercase">Monthly Plan Limit</span>
                <h4 className="text-xs font-bold text-gray-900 dark:text-white mt-1 uppercase">
                  {user.plan} Subscription
                </h4>
                <div className="mt-2 text-[10px] text-indigo-600 dark:text-indigo-400 font-bold">
                  Renewed in 8 days &bull; Pro
                </div>
              </div>
            </div>
          </Card>
        )}

        {/* Buy Extra AI Credits Pack Section */}
        <div className="space-y-6">
          <div className="flex justify-between items-end border-b border-gray-100 dark:border-brand-border-dark pb-3">
            <div>
              <h3 className="text-sm font-extrabold text-gray-900 dark:text-white uppercase tracking-wider">
                Buy Extra AI Credits Pack
              </h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                Top-up tokens instantly at discounted volume rates with no expiration.
              </p>
            </div>
          </div>

          {/* Credits Pack Table */}
          <Card className="p-0 border-gray-200/80 dark:border-gray-800 overflow-hidden shadow-lg rounded-2xl">
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  <tr className="bg-gray-100/60 dark:bg-gray-800/40 text-gray-500 dark:text-gray-400 font-bold border-b border-gray-200 dark:border-gray-800 text-[11px] uppercase tracking-wider">
                    <th className="p-4 pl-6">Pack</th>
                    <th className="p-4 text-right">Tokens</th>
                    <th className="p-4 text-right">Regular Price</th>
                    <th className="p-4 text-right">Discounted Price</th>
                    <th className="p-4 text-right">₹ / Token</th>
                    <th className="p-4 pr-6 text-center">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-800 font-medium">
                  {creditsPackages.map((pkg) => (
                    <tr key={pkg.id} className="hover:bg-gray-50/60 dark:hover:bg-gray-800/30 transition-colors">
                      <td className="p-4 pl-6 font-bold text-gray-900 dark:text-white text-sm">
                        <span>{pkg.badge}</span>
                      </td>
                      <td className="p-4 text-right font-mono font-extrabold text-indigo-600 dark:text-indigo-400 text-sm">
                        {pkg.credits} Tokens
                      </td>
                      <td className="p-4 text-right font-mono text-gray-400 line-through">
                        ₹{pkg.regularPrice}
                      </td>
                      <td className="p-4 text-right font-mono font-extrabold text-emerald-600 dark:text-emerald-400 text-sm">
                        ₹{pkg.price}
                      </td>
                      <td className="p-4 text-right font-mono font-bold text-gray-700 dark:text-gray-300">
                        {pkg.perTokenPrice}
                      </td>
                      <td className="p-4 pr-6 text-center">
                        <Button
                          size="sm"
                          variant="ai"
                          onClick={() => handlePurchaseCredits(pkg.id, pkg.price, pkg.credits)}
                          isLoading={isPurchasing === pkg.id}
                          className="font-bold text-xs px-4 py-1.5 rounded-xl shadow-md"
                        >
                          Buy Pack
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          {/* Cards Layout for Extra AI Credits Pack */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
            {creditsPackages.map((pkg) => (
              <Card key={pkg.id} className="p-6 border-gray-200/80 dark:border-gray-800 bg-white dark:bg-gray-900 flex flex-col justify-between hover:shadow-xl hover:border-indigo-500/30 transition-all rounded-3xl group">
                <div className="space-y-4">
                  <div className="flex justify-between items-start">
                    <span className="text-base font-extrabold text-gray-900 dark:text-white">{pkg.badge}</span>
                    <div className="text-right">
                      <span className="text-xs text-gray-400 line-through block">₹{pkg.regularPrice}</span>
                      <span className="text-xl font-mono font-black text-emerald-600 dark:text-emerald-400">₹{pkg.price}</span>
                    </div>
                  </div>

                  <div className="p-3 bg-indigo-50/50 dark:bg-indigo-950/30 rounded-xl border border-indigo-100 dark:border-indigo-900/40 text-left">
                    <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider block">Token Capacity</span>
                    <span className="text-lg font-mono font-extrabold text-gray-900 dark:text-white">{pkg.credits} AI Tokens</span>
                    <span className="text-[10px] text-gray-400 block mt-0.5">Rate: {pkg.perTokenPrice} / Token</span>
                  </div>

                  <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed font-medium">
                    {pkg.desc}
                  </p>
                </div>

                <Button
                  onClick={() => handlePurchaseCredits(pkg.id, pkg.price, pkg.credits)}
                  isLoading={isPurchasing === pkg.id}
                  variant="ai"
                  className="w-full font-bold text-xs mt-5 rounded-xl py-2.5 shadow-md"
                >
                  Buy {pkg.name} <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                </Button>
              </Card>
            ))}
          </div>
        </div>

        {/* Subscription Tiers Section */}
        <div className="space-y-8 pt-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end border-b border-gray-200 dark:border-gray-800 pb-5 gap-4">
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <Zap className="h-4 w-4 text-amber-500" />
                <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest">
                  Unlock Multi-Quote Analysis
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-display font-black text-gray-900 dark:text-white tracking-tight">
                Subscription Plans & Tiers
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                Unlock 3+, 5+, or 10+ simultaneous quote comparisons, deep risk mapping, and monthly AI token allocations.
              </p>
            </div>

            {/* Monthly / Yearly Billing Toggle */}
            <div className="flex items-center bg-gray-100 dark:bg-gray-800/80 p-1.5 rounded-2xl border border-gray-200/80 dark:border-gray-700/80 self-start sm:self-auto">
              <button
                onClick={() => setBillingCycle('monthly')}
                className={cn(
                  "px-4 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer",
                  billingCycle === 'monthly'
                    ? "bg-white dark:bg-gray-900 text-gray-900 dark:text-white shadow-md"
                    : "text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                )}
              >
                Monthly
              </button>
              <button
                onClick={() => setBillingCycle('yearly')}
                className={cn(
                  "px-4 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer flex items-center space-x-1.5",
                  billingCycle === 'yearly'
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/30"
                    : "text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                )}
              >
                <span>Yearly</span>
                <span className="bg-emerald-500/20 text-emerald-300 dark:text-emerald-400 border border-emerald-400/40 text-[9px] px-1.5 py-0.5 rounded-md font-mono">
                  SAVE 20%
                </span>
              </button>
            </div>
          </div>

          {/* 3-Column Glassmorphic Subscription Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            {plans.map((p) => {
              const price = billingCycle === 'monthly' ? p.priceMonthly : p.priceYearly
              const isCurrent = user?.plan === p.name.toLowerCase()

              return (
                <Card
                  key={p.name}
                  className={cn(
                    "p-7 flex flex-col justify-between relative text-left rounded-3xl transition-all duration-300",
                    p.popular
                      ? "bg-linear-to-b from-indigo-900/90 via-slate-900 to-purple-950 text-white border-2 border-indigo-500/60 shadow-2xl shadow-indigo-500/20 ring-4 ring-indigo-500/10 scale-102"
                      : "bg-white dark:bg-gray-900 border-gray-200/80 dark:border-gray-800 hover:shadow-xl hover:border-indigo-500/30"
                  )}
                >
                  {p.popular && (
                    <div className="absolute -top-4 inset-x-0 flex justify-center">
                      <span className="bg-linear-to-r from-amber-400 via-amber-500 to-amber-600 text-slate-950 font-black px-4 py-1 rounded-full text-[10px] tracking-widest uppercase shadow-lg shadow-amber-500/30 border border-amber-300 flex items-center space-x-1">
                        <Sparkles className="h-3 w-3 mr-1 text-slate-950 fill-slate-950" />
                        <span>MOST POPULAR CHOICE</span>
                      </span>
                    </div>
                  )}

                  <div>
                    <div className="flex justify-between items-start pt-1">
                      <div>
                        <h4 className={cn("text-lg font-extrabold font-display", p.popular ? "text-white" : "text-gray-900 dark:text-white")}>
                          {p.name}
                        </h4>
                        <span className={cn("text-[10px] font-bold uppercase tracking-wider block mt-0.5", p.popular ? "text-indigo-300" : "text-indigo-600 dark:text-indigo-400")}>
                          {p.credits} AI Tokens / Month
                        </span>
                      </div>
                      {isCurrent && (
                        <Badge variant="success" className="font-bold text-[9px] px-2 py-0.5 uppercase">
                          Current Tier
                        </Badge>
                      )}
                    </div>

                    {/* Price Header */}
                    <div className="mt-5 mb-6 pb-6 border-b border-gray-100 dark:border-gray-800/80 flex items-baseline">
                      <span className={cn("text-4xl sm:text-5xl font-display font-black tracking-tight", p.popular ? "text-white" : "text-gray-900 dark:text-white")}>
                        ₹{price.toLocaleString()}
                      </span>
                      <span className={cn("text-xs ml-2 font-semibold", p.popular ? "text-indigo-200" : "text-gray-400")}>
                        / month {billingCycle === 'yearly' && '(billed annually)'}
                      </span>
                    </div>

                    {/* Features Checklist */}
                    <div className="space-y-3 mb-8">
                      <span className={cn("text-[10px] font-bold uppercase tracking-wider block mb-2", p.popular ? "text-indigo-300" : "text-gray-400")}>
                        Included Features & Limits
                      </span>
                      {p.features.map((f) => (
                        <div key={f} className="flex items-start text-xs font-medium space-x-2.5">
                          <CheckCircle className={cn("h-4 w-4 flex-shrink-0 mt-0.5", p.popular ? "text-emerald-400" : "text-indigo-600 dark:text-indigo-400")} />
                          <span className={cn(p.popular ? "text-indigo-100" : "text-gray-600 dark:text-gray-300")}>
                            {f}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Button
                    onClick={() => {
                      if (isCurrent) {
                        toast.info(`You are currently on the ${p.name} tier.`)
                      } else {
                        toast.success(`Selected ${p.name} subscription plan checkout.`, 'Plan Upgrade')
                        navigate('/billing')
                      }
                    }}
                    variant={p.popular ? 'ai' : isCurrent ? 'outline' : 'ai'}
                    className={cn(
                      "w-full font-bold text-xs py-3 rounded-2xl shadow-lg cursor-pointer transition-all",
                      p.popular
                        ? "bg-linear-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 text-white shadow-indigo-500/40"
                        : ""
                    )}
                  >
                    {isCurrent ? 'Active Current Plan' : `Upgrade to ${p.name}`} <ArrowRight className="ml-1.5 h-4 w-4" />
                  </Button>
                </Card>
              )
            })}
          </div>

          {/* Comparison Matrix Table */}
          <div className="pt-8 space-y-4">
            <h3 className="text-xs font-extrabold text-gray-400 uppercase tracking-widest text-left">
              Plan Features Matrix Comparison
            </h3>

            <Card className="p-0 border-gray-200/80 dark:border-gray-800 overflow-hidden shadow-xl rounded-3xl bg-white dark:bg-gray-900">
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-100/60 dark:bg-gray-800/40 text-gray-500 dark:text-gray-400 font-bold border-b border-gray-200 dark:border-gray-800 text-[11px] uppercase tracking-wider">
                      <th className="p-4 pl-6 w-1/3">Feature / Capability</th>
                      <th className="p-4 text-center">Starter</th>
                      <th className="p-4 text-center bg-indigo-50/40 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400 font-black">Professional</th>
                      <th className="p-4 text-center">Business</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-gray-800 font-medium">
                    <tr className="hover:bg-gray-50/50 dark:hover:bg-gray-800/30">
                      <td className="p-4 pl-6 font-bold text-gray-900 dark:text-white">Vendor Quotes Limit per Compare</td>
                      <td className="p-4 text-center">Up to 3 Quotes</td>
                      <td className="p-4 text-center bg-indigo-50/20 dark:bg-indigo-950/10 font-bold text-indigo-600 dark:text-indigo-400">Up to 5 Quotes</td>
                      <td className="p-4 text-center font-bold text-emerald-600 dark:text-emerald-400">Up to 10 Quotes</td>
                    </tr>
                    <tr className="hover:bg-gray-50/50 dark:hover:bg-gray-800/30">
                      <td className="p-4 pl-6 font-bold text-gray-900 dark:text-white">Monthly AI Token Allocation</td>
                      <td className="p-4 text-center font-mono">10 Tokens / mo</td>
                      <td className="p-4 text-center bg-indigo-50/20 dark:bg-indigo-950/10 font-mono font-bold text-indigo-600 dark:text-indigo-400">35 Tokens / mo</td>
                      <td className="p-4 text-center font-mono font-bold text-emerald-600 dark:text-emerald-400">100 Tokens / mo</td>
                    </tr>
                    <tr className="hover:bg-gray-50/50 dark:hover:bg-gray-800/30">
                      <td className="p-4 pl-6 font-bold text-gray-900 dark:text-white">AI Specification & Brand Guardrails</td>
                      <td className="p-4 text-center text-gray-400">Standard</td>
                      <td className="p-4 text-center bg-indigo-50/20 dark:bg-indigo-950/10 font-bold text-emerald-500">Advanced Vector FAISS</td>
                      <td className="p-4 text-center font-bold text-emerald-500">Enterprise Custom Models</td>
                    </tr>
                    <tr className="hover:bg-gray-50/50 dark:hover:bg-gray-800/30">
                      <td className="p-4 pl-6 font-bold text-gray-900 dark:text-white">AI Estimate Builder Access</td>
                      <td className="p-4 text-center text-gray-400">Basic</td>
                      <td className="p-4 text-center bg-indigo-50/20 dark:bg-indigo-950/10 font-bold text-emerald-500">Full Unlimited</td>
                      <td className="p-4 text-center font-bold text-emerald-500">Full Unlimited</td>
                    </tr>
                    <tr className="hover:bg-gray-50/50 dark:hover:bg-gray-800/30">
                      <td className="p-4 pl-6 font-bold text-gray-900 dark:text-white">Customer Support Level</td>
                      <td className="p-4 text-center">Email Support</td>
                      <td className="p-4 text-center bg-indigo-50/20 dark:bg-indigo-950/10 font-bold text-indigo-600 dark:text-indigo-400">Priority Chat & Email</td>
                      <td className="p-4 text-center font-bold text-emerald-600 dark:text-emerald-400">Dedicated Account Manager</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        </div>

      </div>
    </AppLayout>
  )
}

export default Pricing;
