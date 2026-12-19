import React, { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import {
  FileSpreadsheet,
  Plus,
  ArrowRight,
  Clock,
  CheckCircle,
  FileText,
  Search,
  Eye,
  Trash2,
  Calendar,
  Building
} from 'lucide-react'
import { AppLayout } from '@/layouts/AppLayout'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { estimateService, SavedEstimate } from '@/services/estimate.service'
import { toast } from '@/store/toastStore'
import { cn } from '@/utils/cn'

export const Estimates: React.FC = () => {
  const navigate = useNavigate()
  const [estimates, setEstimates] = useState<SavedEstimate[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    const fetchEstimates = async () => {
      try {
        const res = await estimateService.getEstimates()
        setEstimates(res)
      } catch {
        toast.error('Failed to load estimates.')
      } finally {
        setIsLoading(false)
      }
    }
    fetchEstimates()
  }, [])

  const filteredEstimates = estimates.filter(
    (e) =>
      e.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.estimateNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.companyName.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Approved':
        return (
          <Badge variant="success" className="flex items-center space-x-1 w-fit">
            <CheckCircle className="h-3 w-3 mr-1" /> Approved
          </Badge>
        )
      case 'Sent':
        return (
          <Badge variant="info" className="flex items-center space-x-1 w-fit">
            <Clock className="h-3 w-3 mr-1" /> Sent
          </Badge>
        )
      default:
        return (
          <Badge variant="secondary" className="flex items-center space-x-1 w-fit">
            <FileText className="h-3 w-3 mr-1" /> Draft
          </Badge>
        )
    }
  }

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
                <span className="text-white font-bold">Estimates Repository</span>
              </div>

              <div className="flex items-center space-x-3 pt-1">
                <h1 className="text-2xl sm:text-4xl font-display font-black tracking-tight text-white">
                  Estimates & Quotations
                </h1>
                <Badge variant="secondary" className="bg-indigo-500/20 text-indigo-200 border-indigo-500/40 text-xs px-3 py-1 font-bold">
                  {estimates.length} Saved Sheets
                </Badge>
              </div>

              <p className="text-xs sm:text-sm text-indigo-200/90 leading-relaxed pt-1">
                Create, customize, and export high-precision quotation estimates and bill of quantities for client projects.
              </p>
            </div>

            <Button
              variant="ai"
              onClick={() => navigate('/estimates/builder')}
              className="font-bold flex items-center justify-center shadow-xl shadow-indigo-500/30 text-xs px-6 py-3 rounded-2xl cursor-pointer w-full sm:w-auto"
            >
              <Plus className="mr-2 h-4 w-4" /> Create New Estimate
            </Button>
          </div>
        </div>

        {/* Search & Filter Toolbar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 px-4 py-3 rounded-2xl max-w-md w-full shadow-sm focus-within:ring-2 focus-within:ring-indigo-500/30 transition-all">
            <Search className="h-4 w-4 text-gray-400 mr-3 flex-shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by client name, estimate number, company..."
              className="bg-transparent border-none text-xs w-full focus:outline-none text-gray-900 dark:text-white font-medium"
            />
          </div>

          <div className="text-xs font-semibold text-gray-500 dark:text-gray-400">
            Showing <span className="text-gray-900 dark:text-white font-bold">{filteredEstimates.length}</span> estimates
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="h-40 animate-pulse bg-gray-100 dark:bg-gray-800 rounded-3xl" />
            <Card className="h-40 animate-pulse bg-gray-100 dark:bg-gray-800 rounded-3xl" />
          </div>
        ) : filteredEstimates.length === 0 ? (
          /* Empty State */
          <Card className="p-12 text-center flex flex-col items-center justify-center border-dashed border-2 border-gray-200 dark:border-gray-800 rounded-3xl bg-white dark:bg-gray-900">
            <div className="w-14 h-14 rounded-2xl bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-100 dark:border-indigo-900/50 flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-4 shadow-sm">
              <FileSpreadsheet className="h-7 w-7" />
            </div>
            <h3 className="text-base font-bold text-gray-900 dark:text-white">No estimates found</h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1.5 max-w-sm leading-relaxed font-medium">
              Draft your first professional quotation sheet using our AI BOQ builder or manual line items grid.
            </p>
            <Button variant="ai" onClick={() => navigate('/estimates/builder')} className="mt-5 font-bold text-xs px-5 py-2.5 rounded-xl shadow-md">
              <Plus className="mr-2 h-3.5 w-3.5" /> Start First Estimate
            </Button>
          </Card>
        ) : (
          /* Estimates List Cards Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredEstimates.map((e) => (
              <Card key={e.id} className="p-6 border-gray-200/80 dark:border-gray-800 bg-white dark:bg-gray-900 flex flex-col justify-between hover:shadow-xl hover:border-indigo-500/30 transition-all rounded-3xl group">
                <div className="space-y-4">
                  <div className="flex justify-between items-start">
                    <div className="space-y-1 text-left">
                      <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 px-2.5 py-0.5 rounded-md border border-indigo-100 dark:border-indigo-900/40 tracking-wider">
                        {e.estimateNumber}
                      </span>
                      <h3 className="text-base font-extrabold text-gray-900 dark:text-white pt-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                        {e.customerName}
                      </h3>
                      <p className="text-xs text-gray-500 dark:text-gray-400 font-medium flex items-center">
                        <Building className="h-3.5 w-3.5 mr-1.5 text-gray-400" /> {e.companyName}
                      </p>
                    </div>
                    {getStatusBadge(e.status)}
                  </div>
                  
                  <div className="border-t border-gray-100 dark:border-gray-800/60 pt-3.5 flex justify-between items-center text-xs font-medium">
                    <span className="text-gray-500 dark:text-gray-400 flex items-center">
                      <Calendar className="h-3.5 w-3.5 mr-1.5 text-gray-400" /> {e.date}
                    </span>
                    <span className="text-indigo-600 dark:text-indigo-400 font-bold bg-indigo-50/50 dark:bg-indigo-950/40 px-2 py-0.5 rounded-md">
                      {e.itemsCount} Line Items
                    </span>
                  </div>
                </div>

                <div className="border-t border-gray-100 dark:border-gray-800/60 mt-5 pt-4 flex justify-between items-center">
                  <div>
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Quotation Total</span>
                    <span className="text-lg font-mono font-black text-gray-900 dark:text-white">₹{e.grandTotal.toLocaleString()}</span>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      toast.info(`Preloaded ${e.estimateNumber} for editing.`, 'Draft Loaded')
                      navigate('/estimates/builder')
                    }}
                    className="font-bold text-xs bg-indigo-50/60 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 rounded-xl px-4"
                  >
                    View & Edit <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  )
}

export default Estimates;
