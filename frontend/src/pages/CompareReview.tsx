import React, { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Sparkles,
  ArrowRight,
  Edit2,
  Check,
  AlertTriangle,
  HelpCircle,
  TrendingDown,
  ShieldAlert,
  Info
} from 'lucide-react'
import { AppLayout } from '@/layouts/AppLayout'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Input } from '@/components/ui/Input'
import { toast } from '@/store/toastStore'
import { cn } from '@/utils/cn'

interface ReviewField {
  id: string
  fieldName: string
  category: string
  companyA: { value: string; confidence: number; isEditing: boolean }
  companyB: { value: string; confidence: number; isEditing: boolean }
  companyC: { value: string; confidence: number; isEditing: boolean }
}

export const CompareReview: React.FC = () => {
  const navigate = useNavigate()
  const { id } = useParams()

  const defaultFields: ReviewField[] = [
    {
      id: 'f1',
      fieldName: 'Quoted Base Price',
      category: 'Pricing',
      companyA: { value: '₹1,95,000', confidence: 98, isEditing: false },
      companyB: { value: '₹1,80,000', confidence: 99, isEditing: false },
      companyC: { value: '₹1,72,000', confidence: 98, isEditing: false },
    },
    {
      id: 'f2',
      fieldName: 'Cabinet Core Material',
      category: 'Specifications',
      companyA: { value: 'Commercial Ply (MR Grade)', confidence: 88, isEditing: false },
      companyB: { value: 'BWR Grade Blockboard', confidence: 85, isEditing: false },
      companyC: { value: 'BWP Grade Waterproof Ply', confidence: 94, isEditing: false },
    },
    {
      id: 'f3',
      fieldName: 'Cabinet Hinges & Slides',
      category: 'Specifications',
      companyA: { value: 'Standard soft-close', confidence: 72, isEditing: false },
      companyB: { value: 'Hettich Pro-Click systems', confidence: 90, isEditing: false },
      companyC: { value: 'Blum Tandembox (Premium)', confidence: 95, isEditing: false },
    },
    {
      id: 'f4',
      fieldName: 'Installation Labor Charges',
      category: 'Labor',
      companyA: { value: 'Not Included (Hidden)', confidence: 58, isEditing: false }, // Low confidence (Verify)
      companyB: { value: 'Not Included', confidence: 92, isEditing: false },
      companyC: { value: '₹2,000 (Included)', confidence: 95, isEditing: false },
    },
    {
      id: 'f5',
      fieldName: 'Warranty Period',
      category: 'Support',
      companyA: { value: '2 Years Manufacturer', confidence: 92, isEditing: false },
      companyB: { value: '3 Years Limited', confidence: 90, isEditing: false },
      companyC: { value: '5 Years Comprehensive', confidence: 96, isEditing: false },
    },
    {
      id: 'f6',
      fieldName: 'Transportation Fee',
      category: 'Logistics',
      companyA: { value: '₹200', confidence: 98, isEditing: false },
      companyB: { value: '₹1,300', confidence: 98, isEditing: false },
      companyC: { value: '₹680', confidence: 98, isEditing: false },
    }
  ]

  const [fields, setFields] = useState<ReviewField[]>(defaultFields)

  const getConfidenceBadge = (confidence: number) => {
    if (confidence >= 90) {
      return (
        <Badge variant="success" className="text-[9px] px-1.5 py-0 font-bold font-mono">
          {confidence}% confidence
        </Badge>
      )
    } else if (confidence >= 70) {
      return (
        <Badge variant="warning" className="text-[9px] px-1.5 py-0 font-bold font-mono">
          {confidence}%
        </Badge>
      )
    } else {
      return (
        <Badge variant="danger" className="text-[9px] px-1.5 py-0 font-bold font-mono animate-pulse flex items-center">
          <ShieldAlert className="h-2.5 w-2.5 mr-0.5" /> {confidence}% - Please verify
        </Badge>
      )
    }
  }

  const handleEditToggle = (fieldId: string, company: 'A' | 'B' | 'C') => {
    setFields(prev =>
      prev.map(f => {
        if (f.id === fieldId) {
          const compKey = company === 'A' ? 'companyA' : company === 'B' ? 'companyB' : 'companyC'
          return {
            ...f,
            [compKey]: {
              ...f[compKey],
              isEditing: !f[compKey].isEditing
            }
          }
        }
        return f
      })
    )
  }

  const handleValueChange = (fieldId: string, company: 'A' | 'B' | 'C', val: string) => {
    setFields(prev =>
      prev.map(f => {
        if (f.id === fieldId) {
          const compKey = company === 'A' ? 'companyA' : company === 'B' ? 'companyB' : 'companyC'
          return {
            ...f,
            [compKey]: {
              ...f[compKey],
              value: val,
              confidence: 100 // user edited value resets confidence to 100%
            }
          }
        }
        return f
      })
    )
  }

  const handleConfirm = () => {
    toast.success('Extraction verified successfully. Generating value scorecard...', 'Data Confirmed')
    navigate(`/compare/${id || 'comp-modular-kitchen'}`)
  }

  return (
    <AppLayout>
      <div className="space-y-8 text-left">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-display font-extrabold text-gray-900 dark:text-white tracking-tight">
              Extraction Review
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Verify extracted values and confidence scores before locking side-by-side analysis.
            </p>
          </div>
          <Button variant="ai" onClick={handleConfirm} className="font-bold flex items-center">
            Generate Value Scorecard <ArrowRight className="ml-1.5 h-4 w-4" />
          </Button>
        </div>

        {/* Low Confidence Warning Box */}
        {fields.some(f => f.companyA.confidence < 70 || f.companyB.confidence < 70 || f.companyC.confidence < 70) && (
          <div className="p-4 bg-amber-50 dark:bg-amber-950/15 border border-amber-200/50 dark:border-amber-800/30 rounded-xl flex items-start space-x-3">
            <AlertTriangle className="h-5 w-5 text-amber-500 flex-shrink-0 mt-0.5" />
            <div className="text-left space-y-0.5">
              <h4 className="text-xs font-extrabold text-amber-800 dark:text-amber-300 uppercase tracking-wider">
                Attention Required: Low Confidence Detections
              </h4>
              <p className="text-xs text-amber-700 dark:text-amber-400/80 leading-relaxed">
                Some quotation items were blurry, placed in footnotes, or omitted. Please check the fields highlighted in <span className="text-rose-500 font-bold">red</span> and edit them if necessary.
              </p>
            </div>
          </div>
        )}

        {/* Fields list */}
        <div className="space-y-6">
          {fields.map((field) => (
            <Card key={field.id} className="p-5 border-gray-150 dark:border-brand-border-dark relative overflow-hidden">
              {/* Category indicator label */}
              <div className="absolute top-0 right-0 px-3 py-1 bg-gray-50 dark:bg-brand-border-dark/40 text-[9px] font-extrabold uppercase text-gray-400 rounded-bl-lg">
                {field.category}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                {/* Field Name */}
                <div className="lg:col-span-3">
                  <h3 className="text-sm font-bold text-gray-900 dark:text-white leading-tight">
                    {field.fieldName}
                  </h3>
                  <span className="text-[10px] text-gray-400 font-semibold uppercase block mt-1">
                    Extracted Spec Field
                  </span>
                </div>

                {/* Company Columns */}
                <div className="lg:col-span-9 grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Company A Column */}
                  <div className="space-y-1.5 text-left border-l border-gray-100 dark:border-brand-border-dark pl-4.5">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">
                      Apex (Company A)
                    </span>
                    <div className="flex items-center space-x-2">
                      {field.companyA.isEditing ? (
                        <div className="relative flex-1">
                          <Input
                            value={field.companyA.value}
                            onChange={(e) => handleValueChange(field.id, 'A', e.target.value)}
                            className="h-8 text-xs py-1 px-2.5 bg-white dark:bg-brand-card-dark"
                          />
                          <button
                            onClick={() => handleEditToggle(field.id, 'A')}
                            className="absolute right-2 top-1/2 -translate-y-1/2 text-emerald-500 cursor-pointer"
                          >
                            <Check className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ) : (
                        <div className="flex-1 flex items-center justify-between">
                          <span className={cn(
                            "text-xs font-semibold",
                            field.companyA.confidence < 70 ? "text-rose-500 font-bold" : "text-gray-700 dark:text-gray-300"
                          )}>
                            {field.companyA.value}
                          </span>
                          <button
                            onClick={() => handleEditToggle(field.id, 'A')}
                            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 cursor-pointer"
                          >
                            <Edit2 className="h-3 w-3" />
                          </button>
                        </div>
                      )}
                    </div>
                    <div className="pt-0.5">{getConfidenceBadge(field.companyA.confidence)}</div>
                  </div>

                  {/* Company B Column */}
                  <div className="space-y-1.5 text-left border-l border-gray-100 dark:border-brand-border-dark pl-4.5">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">
                      HomeStyle (Company B)
                    </span>
                    <div className="flex items-center space-x-2">
                      {field.companyB.isEditing ? (
                        <div className="relative flex-1">
                          <Input
                            value={field.companyB.value}
                            onChange={(e) => handleValueChange(field.id, 'B', e.target.value)}
                            className="h-8 text-xs py-1 px-2.5 bg-white dark:bg-brand-card-dark"
                          />
                          <button
                            onClick={() => handleEditToggle(field.id, 'B')}
                            className="absolute right-2 top-1/2 -translate-y-1/2 text-emerald-500 cursor-pointer"
                          >
                            <Check className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ) : (
                        <div className="flex-1 flex items-center justify-between">
                          <span className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                            {field.companyB.value}
                          </span>
                          <button
                            onClick={() => handleEditToggle(field.id, 'B')}
                            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 cursor-pointer"
                          >
                            <Edit2 className="h-3 w-3" />
                          </button>
                        </div>
                      )}
                    </div>
                    <div className="pt-0.5">{getConfidenceBadge(field.companyB.confidence)}</div>
                  </div>

                  {/* Company C Column */}
                  <div className="space-y-1.5 text-left border-l border-gray-100 dark:border-brand-border-dark pl-4.5">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">
                      Woodcraft (Company C)
                    </span>
                    <div className="flex items-center space-x-2">
                      {field.companyC.isEditing ? (
                        <div className="relative flex-1">
                          <Input
                            value={field.companyC.value}
                            onChange={(e) => handleValueChange(field.id, 'C', e.target.value)}
                            className="h-8 text-xs py-1 px-2.5 bg-white dark:bg-brand-card-dark"
                          />
                          <button
                            onClick={() => handleEditToggle(field.id, 'C')}
                            className="absolute right-2 top-1/2 -translate-y-1/2 text-emerald-500 cursor-pointer"
                          >
                            <Check className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ) : (
                        <div className="flex-1 flex items-center justify-between">
                          <span className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                            {field.companyC.value}
                          </span>
                          <button
                            onClick={() => handleEditToggle(field.id, 'C')}
                            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 cursor-pointer"
                          >
                            <Edit2 className="h-3 w-3" />
                          </button>
                        </div>
                      )}
                    </div>
                    <div className="pt-0.5">{getConfidenceBadge(field.companyC.confidence)}</div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Footer Actions */}
        <div className="flex justify-end pt-4">
          <Button variant="outline" onClick={() => navigate('/compare')} className="mr-3 font-bold">
            Back to Upload
          </Button>
          <Button variant="ai" onClick={handleConfirm} className="font-bold flex items-center">
            Lock & Run Side-by-Side Analysis <ArrowRight className="ml-1.5 h-4 w-4" />
          </Button>
        </div>
      </div>
    </AppLayout>
  )
}

export default CompareReview;
