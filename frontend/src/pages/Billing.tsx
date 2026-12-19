import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  CreditCard,
  Calendar,
  CheckCircle,
  FileText,
  Coins,
  ArrowRight,
  TrendingDown,
  Info
} from 'lucide-react'
import { AppLayout } from '@/layouts/AppLayout'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { billingService, Invoice } from '@/services/billing.service'
import { useAuthStore } from '@/store/authStore'
import { toast } from '@/store/toastStore'
import { cn } from '@/utils/cn'

export const Billing: React.FC = () => {
  const { user } = useAuthStore()
  const [invoices, setInvoices] = useState<Invoice[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchInvoices = async () => {
      try {
        const res = await billingService.getInvoices()
        setInvoices(res)
      } catch {
        toast.error('Failed to load billing history.')
      } finally {
        setIsLoading(false)
      }
    }
    fetchInvoices()
  }, [])

  return (
    <AppLayout>
      <div className="space-y-8 text-left">
        {/* Top Hero Header Banner */}
        <div className="relative overflow-hidden rounded-3xl bg-linear-to-r from-slate-900 via-indigo-950 to-indigo-900 p-6 sm:p-8 text-white shadow-2xl border border-indigo-500/20">
          <div className="absolute -right-16 -top-16 w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute right-40 -bottom-20 w-64 h-64 bg-purple-500/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center space-x-2 text-xs font-semibold text-indigo-300">
                <Link to="/dashboard" className="hover:text-white transition-colors">
                  Dashboard
                </Link>
                <span>/</span>
                <span className="text-white font-bold">Billing & Invoices</span>
              </div>

              <div className="flex items-center space-x-3 pt-1">
                <h1 className="text-2xl sm:text-4xl font-display font-black tracking-tight text-white">
                  Billing & Payment Center
                </h1>
                <Badge variant="secondary" className="bg-emerald-500/20 text-emerald-200 border-emerald-500/40 text-xs px-3 py-1 font-bold">
                  Active Subscription
                </Badge>
              </div>

              <p className="text-xs sm:text-sm text-indigo-200/90 leading-relaxed pt-1">
                Manage your payment methods, review invoice receipts, and track AI token credit top-ups.
              </p>
            </div>

            <Link
              to="/pricing"
              className="inline-flex items-center justify-center bg-linear-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 text-white font-bold text-xs px-6 py-3 rounded-2xl shadow-xl shadow-indigo-500/30 transition-all cursor-pointer w-full sm:w-auto"
            >
              <Coins className="mr-2 h-4 w-4 text-amber-300" /> Buy Extra AI Credits <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Info Grid: Payment Method & Credits Allocation */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          
          {/* Card 1: Styled Payment Method */}
          <Card className="p-6 border-gray-200/80 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-xl rounded-3xl space-y-5">
            <div className="flex justify-between items-center border-b border-gray-100 dark:border-gray-800/60 pb-3.5">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center">
                <CreditCard className="h-4 w-4 mr-2 text-indigo-500" /> Primary Payment Method
              </h3>
              <button
                onClick={() => toast.info('Card update drawer opened (Mock).')}
                className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
              >
                Update Card
              </button>
            </div>

            {/* Credit Card Graphic Preview */}
            <div className="relative overflow-hidden rounded-2xl bg-linear-to-tr from-slate-900 via-indigo-900 to-slate-800 p-5 text-white shadow-lg border border-slate-700/50 space-y-4">
              <div className="flex justify-between items-start">
                <div className="w-9 h-6 bg-amber-400/80 rounded-md border border-amber-300/40 flex items-center justify-center shadow-inner">
                  <div className="w-5 h-3 border border-slate-900/40 rounded-xs" />
                </div>
                <span className="font-display font-black text-sm tracking-widest text-slate-300 uppercase">MASTERCARD</span>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] text-slate-400 font-mono tracking-widest uppercase block">CARD NUMBER</span>
                <p className="font-mono font-extrabold text-base sm:text-lg tracking-wider text-white">
                  •••• &bull;&bull;&bull;&bull; &bull;&bull;&bull;&bull; 4242
                </p>
              </div>

              <div className="flex justify-between items-end pt-1 text-[10px] font-mono text-slate-300">
                <div>
                  <span className="text-[8px] text-slate-400 uppercase block">CARDHOLDER</span>
                  <span className="font-bold text-white text-xs">{user?.name || 'Kirpal Singh'}</span>
                </div>
                <div className="text-right">
                  <span className="text-[8px] text-slate-400 uppercase block">EXPIRES</span>
                  <span className="font-bold text-white text-xs">09/28</span>
                </div>
              </div>
            </div>

            <div className="flex justify-between items-center text-xs font-medium text-gray-500 dark:text-gray-400 pt-1">
              <span className="flex items-center">
                <Calendar className="h-4 w-4 mr-1.5 text-gray-400" /> Next Invoice: <span className="font-bold text-gray-900 dark:text-white ml-1">Sept 1, 2026</span>
              </span>
              <span className="text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-50 dark:bg-emerald-950/50 px-2.5 py-0.5 rounded-md border border-emerald-100 dark:border-emerald-900/40 text-[10px]">
                Auto-Renew ON
              </span>
            </div>
          </Card>

          {/* Card 2: Credits Allocation & Subscription Summary */}
          <Card className="p-6 border-gray-200/80 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-xl rounded-3xl space-y-5">
            <div className="flex justify-between items-center border-b border-gray-100 dark:border-gray-800/60 pb-3.5">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center">
                <Coins className="h-4 w-4 mr-2 text-indigo-500" /> AI Tokens & Plan Quota
              </h3>
              <Badge variant="ai" className="font-extrabold uppercase text-[9px] px-2.5 py-0.5">
                {user?.plan || 'PRO'} Plan
              </Badge>
            </div>

            <div className="p-5 rounded-2xl border border-indigo-100 dark:border-indigo-900/40 bg-indigo-50/50 dark:bg-indigo-950/20 text-left space-y-3">
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider block">
                    Available Token Balance
                  </span>
                  <h4 className="text-2xl font-black font-mono text-gray-900 dark:text-white">
                    {user?.credits || 50} <span className="text-sm font-sans font-bold text-gray-500">AI Tokens</span>
                  </h4>
                </div>
                <div className="p-3 bg-indigo-600 text-white rounded-xl shadow-md shadow-indigo-600/20">
                  <Coins className="h-6 w-6" />
                </div>
              </div>

              <div className="border-t border-indigo-100 dark:border-indigo-900/40 pt-2.5 flex justify-between items-center text-xs font-medium text-gray-600 dark:text-gray-300">
                <span>Monthly Quota: <strong className="text-gray-900 dark:text-white">35 Tokens</strong></span>
                <span>Purchased Top-ups: <strong className="text-emerald-600 dark:text-emerald-400">+150 Tokens</strong></span>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 pt-1">
              <span>Need higher volume caps?</span>
              <Link to="/pricing" className="text-indigo-600 dark:text-indigo-400 font-bold hover:underline flex items-center">
                Upgrade Plan Tier <ArrowRight className="ml-1 h-3.5 w-3.5" />
              </Link>
            </div>
          </Card>
        </div>

        {/* Transaction & Invoice History Table */}
        <div className="space-y-4 pt-2">
          <div className="flex justify-between items-center">
            <h3 className="text-xs font-extrabold text-gray-400 uppercase tracking-widest">
              Invoice Receipts & History
            </h3>
            <span className="text-xs font-semibold text-gray-500 dark:text-gray-400">
              Showing <span className="font-bold text-gray-900 dark:text-white">{invoices.length}</span> invoices
            </span>
          </div>

          {isLoading ? (
            <div className="h-40 animate-pulse bg-gray-100 dark:bg-gray-800 rounded-3xl" />
          ) : invoices.length === 0 ? (
            <Card className="p-8 text-center flex flex-col items-center justify-center border-dashed border-2 border-gray-200 dark:border-gray-800 rounded-3xl bg-white dark:bg-gray-900">
              <FileText className="h-8 w-8 text-gray-400 mb-2" />
              <h4 className="text-sm font-bold text-gray-900 dark:text-white">No invoice history found</h4>
            </Card>
          ) : (
            <Card className="p-0 border-gray-200/80 dark:border-gray-800 overflow-hidden shadow-xl rounded-3xl bg-white dark:bg-gray-900">
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-100/60 dark:bg-gray-800/40 text-gray-500 dark:text-gray-400 font-bold border-b border-gray-200 dark:border-gray-800 text-[11px] uppercase tracking-wider">
                      <th className="p-4 pl-6">Invoice Serial</th>
                      <th className="p-4">Billing Date</th>
                      <th className="p-4">Tokens Credited</th>
                      <th className="p-4 text-right">Transaction Amount</th>
                      <th className="p-4 text-center">Status</th>
                      <th className="p-4 pr-6 text-right">Receipt Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-gray-800 font-medium">
                    {invoices.map((inv) => (
                      <tr key={inv.id} className="hover:bg-gray-50/60 dark:hover:bg-gray-800/30 transition-colors">
                        <td className="p-4 pl-6 font-bold text-gray-900 dark:text-white">
                          <div className="flex items-center space-x-2">
                            <FileText className="h-4 w-4 text-indigo-500" />
                            <span>{inv.id}</span>
                          </div>
                        </td>
                        <td className="p-4 text-gray-600 dark:text-gray-300 font-medium">{inv.date}</td>
                        <td className="p-4 font-extrabold text-indigo-600 dark:text-indigo-400 font-mono">
                          +{inv.credits} Tokens
                        </td>
                        <td className="p-4 text-right font-mono font-black text-gray-900 dark:text-white text-sm">
                          ₹{inv.amount.toLocaleString()}
                        </td>
                        <td className="p-4 text-center">
                          <Badge variant="success" className="font-extrabold uppercase text-[8px] inline-flex items-center px-2.5 py-0.5">
                            <CheckCircle className="h-3 w-3 mr-1" /> {inv.status}
                          </Badge>
                        </td>
                        <td className="p-4 pr-6 text-right">
                          <button
                            onClick={() => toast.success(`Downloaded official PDF receipt for ${inv.id}`, 'Invoice Downloaded')}
                            className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer bg-indigo-50/60 dark:bg-indigo-950/40 px-3 py-1 rounded-lg border border-indigo-100 dark:border-indigo-900/40"
                          >
                            Download PDF
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          )}
        </div>
      </div>
    </AppLayout>
  )
}

export default Billing;
