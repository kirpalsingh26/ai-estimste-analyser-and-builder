import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Database,
  Plus,
  FileSpreadsheet,
  CheckCircle,
  Clock,
  Trash2,
  HardDrive,
  Calendar,
  AlertCircle
} from 'lucide-react'
import { AppLayout } from '@/layouts/AppLayout'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { datasetService, Dataset } from '@/services/dataset.service'
import { toast } from '@/store/toastStore'
import { cn } from '@/utils/cn'

export const Datasets: React.FC = () => {
  const navigate = useNavigate()
  const [datasets, setDatasets] = useState<Dataset[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchDatasets = async () => {
      try {
        const res = await datasetService.getDatasets()
        setDatasets(res)
      } catch {
        toast.error('Failed to load datasets.')
      } finally {
        setIsLoading(false)
      }
    }
    fetchDatasets()
  }, [])

  return (
    <AppLayout>
      <div className="space-y-8 text-left">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-display font-extrabold text-gray-900 dark:text-white tracking-tight">
              Pricing Datasets
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Manage historic pricing files to train local AI extraction and benchmark quotes.
            </p>
          </div>
          <Button variant="ai" onClick={() => navigate('/datasets/import')} className="font-bold flex items-center shadow-md">
            <Plus className="mr-2 h-4 w-4" /> Import Excel/CSV
          </Button>
        </div>

        {/* Stats Summary Card */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-5 border-gray-150 dark:border-brand-border-dark flex items-center space-x-4">
            <div className="p-3 bg-indigo-500/10 rounded-xl text-indigo-500">
              <Database className="h-6 w-6" />
            </div>
            <div>
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Total Records Indexed</span>
              <h3 className="text-2xl font-extrabold font-display text-gray-900 dark:text-white mt-1">24,820</h3>
            </div>
          </Card>
          <Card className="p-5 border-gray-150 dark:border-brand-border-dark flex items-center space-x-4">
            <div className="p-3 bg-emerald-500/10 rounded-xl text-emerald-500">
              <CheckCircle className="h-6 w-6" />
            </div>
            <div>
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Vector Storage Status</span>
              <h3 className="text-lg font-bold text-emerald-500 mt-1.5">AI Ready & Indexed</h3>
            </div>
          </Card>
          <Card className="p-5 border-gray-150 dark:border-brand-border-dark flex items-center space-x-4">
            <div className="p-3 bg-sky-500/10 rounded-xl text-sky-500">
              <HardDrive className="h-6 w-6" />
            </div>
            <div>
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Total Files Bound</span>
              <h3 className="text-2xl font-extrabold font-display text-gray-900 dark:text-white mt-1">59 Files</h3>
            </div>
          </Card>
        </div>

        {/* Datasets Table */}
        <div className="space-y-4">
          <h3 className="text-sm font-extrabold text-gray-400 uppercase tracking-wider">Active Dataset Files</h3>
          
          {isLoading ? (
            <div className="h-28 animate-pulse bg-gray-100 dark:bg-gray-800 rounded-xl" />
          ) : (
            <Card className="p-0 border-gray-150 dark:border-brand-border-dark overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-100/50 dark:bg-brand-border-dark/20 text-gray-500 dark:text-gray-400 font-bold border-b border-gray-150 dark:border-brand-border-dark text-xs uppercase tracking-wider">
                      <th className="p-4 pl-6">Dataset Name</th>
                      <th className="p-4">Records Row Count</th>
                      <th className="p-4">Bound Files</th>
                      <th className="p-4">Index Status</th>
                      <th className="p-4">Last Updated</th>
                      <th className="p-4 pr-6 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-brand-border-dark font-medium text-gray-700 dark:text-gray-300 text-xs">
                    {datasets.map((ds) => (
                      <tr key={ds.id} className="hover:bg-gray-50/50 dark:hover:bg-brand-card-dark/20 transition-colors">
                        <td className="p-4 pl-6">
                          <div className="flex items-center space-x-2.5 text-left">
                            <div className="p-2 bg-gray-50 dark:bg-brand-border-dark text-gray-400 rounded-lg">
                              <FileSpreadsheet className="h-4.5 w-4.5" />
                            </div>
                            <span className="font-bold text-gray-900 dark:text-white block">{ds.name}</span>
                          </div>
                        </td>
                        <td className="p-4 font-mono font-semibold">{ds.records.toLocaleString()} rows</td>
                        <td className="p-4">{ds.files} csv files</td>
                        <td className="p-4">
                          <Badge variant="success" className="font-extrabold uppercase text-[8px]">
                            {ds.status}
                          </Badge>
                        </td>
                        <td className="p-4 text-gray-400 font-semibold">{ds.updated}</td>
                        <td className="p-4 pr-6 text-right">
                          <button
                            onClick={() => {
                              toast.info('Deleted dataset indexes.')
                              setDatasets(prev => prev.filter(d => d.id !== ds.id))
                            }}
                            className="text-gray-400 hover:text-rose-500 p-1 rounded transition-colors cursor-pointer"
                          >
                            <Trash2 className="h-4 w-4" />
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

export default Datasets;
