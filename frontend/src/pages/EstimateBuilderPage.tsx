import React, { useState, useMemo } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import {
  Sparkles,
  Plus,
  Trash2,
  Copy,
  Download,
  Share2,
  Printer,
  ChevronRight,
  RefreshCw,
  PlusCircle,
  FileSpreadsheet,
  Layers,
  ArrowLeft
} from 'lucide-react'
import { AppLayout } from '@/layouts/AppLayout'
import { Card, CardHeader } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Tabs } from '@/components/ui/Tabs'
import { Badge } from '@/components/ui/Badge'
import { useEstimateStore } from '@/store/estimateStore'
import { aiService } from '@/services/ai.service'
import { estimateService } from '@/services/estimate.service'
import { toast } from '@/store/toastStore'

export const EstimateBuilderPage: React.FC = () => {
  const navigate = useNavigate()
  
  // Zustand Store values
  const {
    companyName, setCompanyName,
    estimateNumber, setEstimateNumber,
    customerName, setCustomerName,
    date, setDate,
    terms, setTerms,
    items, setItems,
    addItem, updateItem, removeItem, duplicateItem,
    installationCharges, setInstallationCharges,
    otherCharges, setOtherCharges,
    discountPercentage, setDiscountPercentage,
    gstPercentage,
    clearBuilder
  } = useEstimateStore()

  const [activeMode, setActiveMode] = useState<'manual' | 'ai' | 'templates'>('ai')
  const [aiPrompt, setAiPrompt] = useState('')
  const [isAiGenerating, setIsAiGenerating] = useState(false)
  const [isSaving, setIsSaving] = useState(false)

  // Calculations
  const calculations = useMemo(() => {
    // 1. Subtotal of items (price * qty - item-wise discount)
    const itemsSubtotal = items.reduce((sum, item) => {
      const lineCost = (item.unitPrice * item.qty) - (item.discount || 0)
      return sum + Math.max(0, lineCost)
    }, 0)

    // 2. Global Discount
    const discountVal = (itemsSubtotal * discountPercentage) / 100

    // 3. GST (18%)
    const baseForGst = itemsSubtotal - discountVal + installationCharges + otherCharges
    const gstVal = (baseForGst * gstPercentage) / 100

    // 4. Grand Total
    const grandTotal = baseForGst + gstVal

    return {
      subtotal: itemsSubtotal,
      discount: discountVal,
      gst: gstVal,
      grandTotal
    }
  }, [items, discountPercentage, installationCharges, otherCharges, gstPercentage])

  // AI Generation Trigger
  const handleAiGenerate = async () => {
    if (!aiPrompt.trim()) {
      toast.warning('Please describe the estimate scope.')
      return
    }

    setIsAiGenerating(true)
    toast.ai('AI is creating structured estimate items...')
    
    try {
      const generated = await aiService.generateEstimateItems(aiPrompt)
      setItems(generated)
      toast.success(`Generated ${generated.length} items successfully!`)
    } catch {
      toast.error('Failed to generate items with AI.')
    } finally {
      setIsAiGenerating(false)
    }
  }

  // Pre-load templates
  const handleLoadTemplate = (type: 'kitchen' | 'office') => {
    if (type === 'kitchen') {
      setCompanyName('Woodcraft Solutions Ltd')
      setCustomerName('Harpreet Singh')
      setInstallationCharges(12000)
      setOtherCharges(2500)
      setDiscountPercentage(5)
      setItems([
        { id: 't1', item: 'Base Cabinets (BWP Plywood)', description: 'Waterproof plywood, laminated', qty: 6, unit: 'Pcs', unitPrice: 12500, discount: 500, tax: 18 },
        { id: 't2', item: 'Wall Cabinets (MR Plywood)', description: 'Soft-close hydraulic lift gates', qty: 4, unit: 'Pcs', unitPrice: 8500, discount: 0, tax: 18 },
        { id: 't3', item: 'Blum Tandembox Sliders', description: 'Double wall drawer runner boxes', qty: 3, unit: 'Sets', unitPrice: 9500, discount: 0, tax: 18 }
      ])
      toast.success('Loaded Modular Kitchen template.')
    } else {
      setCompanyName('Netlink cabling Partners')
      setCustomerName('Cisco Systems Office')
      setInstallationCharges(15000)
      setOtherCharges(3500)
      setDiscountPercentage(10)
      setItems([
        { id: 't4', item: 'CAT6 Cabling Spools', description: 'D-Link UTP 305M cables', qty: 15, unit: 'Mtr', unitPrice: 120, discount: 0, tax: 18 },
        { id: 't5', item: '24-Port Switch Cisco', description: 'Gigabit Smart Managed rack unit', qty: 2, unit: 'Pcs', unitPrice: 18500, discount: 500, tax: 18 }
      ])
      toast.success('Loaded IT Network template.')
    }
  }

  const handleSaveEstimate = async () => {
    if (!customerName.trim()) {
      toast.warning('Customer name is required before saving.')
      return
    }

    setIsSaving(true)
    try {
      await estimateService.saveEstimate({
        companyName,
        estimateNumber,
        customerName,
        date,
        grandTotal: Math.round(calculations.grandTotal),
        itemsCount: items.length,
        status: 'Draft'
      })
      toast.success('Estimate saved to drafts successfully!', 'Estimate Created')
      navigate('/estimates')
    } catch {
      toast.error('Failed to save estimate.')
    } finally {
      setIsSaving(false)
    }
  }

  const handlePrint = () => {
    window.print()
  }

  return (
    <AppLayout>
      <div className="space-y-8 text-left">
        {/* Top Header Banner */}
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
                <Link to="/estimates" className="hover:text-white transition-colors">
                  Estimates
                </Link>
                <span>/</span>
                <span className="text-white font-bold">Create Estimate</span>
              </div>

              <div className="flex items-center space-x-3 pt-1">
                <h1 className="text-2xl sm:text-4xl font-display font-black tracking-tight text-white">
                  Estimate Builder & Generator
                </h1>
                <Badge variant="secondary" className="bg-indigo-500/20 text-indigo-200 border-indigo-500/40 text-xs px-3 py-1 font-bold">
                  Draft Mode
                </Badge>
              </div>

              <p className="text-xs sm:text-sm text-indigo-200/90 leading-relaxed pt-1">
                Build professional estimate sheets manually, load industry templates, or generate structured BOQ items using AI.
              </p>
            </div>

            {/* Top Control Action Bar */}
            <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 w-full lg:w-auto">
              <Button
                variant="outline"
                onClick={clearBuilder}
                className="bg-white/10 hover:bg-white/20 text-white border-white/20 text-xs font-bold rounded-xl flex items-center justify-center flex-1 sm:flex-none py-2.5"
              >
                Clear All
              </Button>

              <Button
                variant="ai"
                isLoading={isSaving}
                onClick={handleSaveEstimate}
                className="font-bold flex items-center justify-center shadow-xl shadow-indigo-500/30 text-xs px-5 py-2.5 rounded-xl flex-1 sm:flex-none"
              >
                <Sparkles className="mr-2 h-4 w-4 animate-pulse text-amber-300" /> Save Draft Sheet
              </Button>
            </div>
          </div>
        </div>

        {/* Master Content: Grid Splitting */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
          
          {/* LEFT COLUMN: EDITING INTERFACE */}
          <div className="xl:col-span-7 space-y-6">
            
            {/* 1. Mode selector tab */}
            <Card className="p-6 border-indigo-200/80 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-xl rounded-3xl">
              <Tabs
                tabs={[
                  { id: 'ai', label: 'AI Generator', icon: <Sparkles className="h-4 w-4 text-amber-400" /> },
                  { id: 'manual', label: 'Manual Entries', icon: <Plus className="h-4 w-4" /> },
                  { id: 'templates', label: 'Load Presets', icon: <Layers className="h-4 w-4" /> },
                ]}
                activeTab={activeMode}
                onChange={(mode) => setActiveMode(mode as any)}
              />

              <div className="mt-5">
                {activeMode === 'ai' && (
                  <div className="space-y-4">
                    <span className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider block">
                      Describe Scope / Requirements for AI Generation
                    </span>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <textarea
                        value={aiPrompt}
                        onChange={(e) => setAiPrompt(e.target.value)}
                        placeholder="E.g. 'Create an estimate for a 3-bedroom modular kitchen with BWP waterproof plywood, Blum tandembox soft-close drawers, 5-year warranty, inclusive of labor and GST'"
                        disabled={isAiGenerating}
                        className="flex-1 bg-gray-50 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700 rounded-2xl p-3.5 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900 dark:text-white resize-none h-20 font-medium"
                      />
                      <Button
                        onClick={handleAiGenerate}
                        disabled={isAiGenerating || !aiPrompt.trim()}
                        isLoading={isAiGenerating}
                        variant="ai"
                        className="font-bold text-xs h-20 w-full sm:w-32 flex flex-col items-center justify-center cursor-pointer rounded-2xl shadow-lg"
                      >
                        <Sparkles className="h-4.5 w-4.5 mb-1 animate-pulse text-amber-300" />
                        <span>AI Generate</span>
                      </Button>
                    </div>
                  </div>
                )}

                {activeMode === 'manual' && (
                  <div className="text-left text-xs text-gray-500 dark:text-gray-400 py-2 leading-relaxed font-medium">
                    You are in manual entry mode. Click <span className="font-bold text-indigo-600 dark:text-indigo-400">"+ Add Line Item"</span> below to append rows manually in the table grid.
                  </div>
                )}

                {activeMode === 'templates' && (
                  <div className="space-y-3 text-left">
                    <span className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider block">Select Industry Preset</span>
                    <div className="flex flex-wrap gap-3">
                      <Button size="sm" variant="outline" onClick={() => handleLoadTemplate('kitchen')} className="font-bold rounded-xl text-xs">
                        🍳 Modular Kitchen Construction
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => handleLoadTemplate('office')} className="font-bold rounded-xl text-xs">
                        💻 Office IT Network Cabling
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </Card>

            {/* 2. Metadata details card */}
            <Card className="p-5 border-gray-150 dark:border-brand-border-dark space-y-4">
              <h3 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider">
                Quotation Details
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Vendor Company Name"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="Acme Carpentry & Design"
                />
                <Input
                  label="Estimate Serial Number"
                  value={estimateNumber}
                  onChange={(e) => setEstimateNumber(e.target.value)}
                  placeholder="EST-2026-0894"
                />
                <Input
                  label="Client/Customer Name"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Harpreet Singh"
                />
                <Input
                  label="Quotation Date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
              </div>
            </Card>

            {/* 3. Items list table card */}
            <Card className="p-5 border-gray-150 dark:border-brand-border-dark space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider">
                  Line Items grid
                </h3>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => addItem()}
                  className="font-bold text-xs"
                >
                  <PlusCircle className="mr-1.5 h-4 w-4 text-indigo-500" /> Add Line Item
                </Button>
              </div>

              {/* Table Spreadsheet style */}
              <div className="overflow-x-auto border border-gray-100 dark:border-brand-border-dark rounded-xl">
                <table className="w-full text-xs text-left border-collapse min-w-[700px]">
                  <thead>
                    <tr className="bg-gray-100/60 dark:bg-brand-border-dark/25 text-gray-500 dark:text-gray-400 font-bold border-b border-gray-150 dark:border-brand-border-dark text-[10px] uppercase">
                      <th className="p-3 w-1/3">Item Description</th>
                      <th className="p-3 w-14">Qty</th>
                      <th className="p-3 w-16">Unit</th>
                      <th className="p-3 w-24">Price (₹)</th>
                      <th className="p-3 w-20">Discount (₹)</th>
                      <th className="p-3 w-20">Tax (%)</th>
                      <th className="p-3 w-24 text-right">Total (₹)</th>
                      <th className="p-3 w-16 text-center">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-brand-border-dark font-semibold">
                    {items.map((item) => {
                      const totalCost = (item.unitPrice * item.qty) - (item.discount || 0)
                      return (
                        <tr key={item.id} className="hover:bg-gray-50/50 dark:hover:bg-brand-card-dark/20 transition-colors">
                          <td className="p-2 space-y-1">
                            <input
                              type="text"
                              value={item.item}
                              onChange={(e) => updateItem(item.id, { item: e.target.value })}
                              placeholder="Cabinet Modules..."
                              className="w-full bg-transparent border border-transparent hover:border-gray-200 dark:hover:border-brand-border-dark focus:bg-white dark:focus:bg-brand-card-dark focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/15 rounded-md p-1.5 font-bold text-gray-900 dark:text-white transition-all text-xs"
                            />
                            <input
                              type="text"
                              value={item.description}
                              onChange={(e) => updateItem(item.id, { description: e.target.value })}
                              placeholder="Specifications..."
                              className="w-full bg-transparent border border-transparent hover:border-gray-200 dark:hover:border-brand-border-dark focus:bg-white dark:focus:bg-brand-card-dark focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/15 rounded-md p-1.5 font-semibold text-gray-405 dark:text-gray-500 transition-all text-[10px]"
                            />
                          </td>
                          <td className="p-2">
                            <input
                              type="number"
                              value={item.qty}
                              onChange={(e) => updateItem(item.id, { qty: Math.max(1, parseInt(e.target.value) || 1) })}
                              className="w-full bg-transparent border border-transparent hover:border-gray-200 dark:hover:border-brand-border-dark focus:bg-white dark:focus:bg-brand-card-dark focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/15 rounded-md p-1.5 font-mono text-center text-gray-900 dark:text-white transition-all text-xs"
                            />
                          </td>
                          <td className="p-2">
                            <input
                              type="text"
                              value={item.unit}
                              onChange={(e) => updateItem(item.id, { unit: e.target.value })}
                              placeholder="Pcs"
                              className="w-full bg-transparent border border-transparent hover:border-gray-200 dark:hover:border-brand-border-dark focus:bg-white dark:focus:bg-brand-card-dark focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/15 rounded-md p-1.5 text-center text-gray-900 dark:text-white transition-all text-xs"
                            />
                          </td>
                          <td className="p-2">
                            <input
                              type="number"
                              value={item.unitPrice}
                              onChange={(e) => updateItem(item.id, { unitPrice: Math.max(0, parseFloat(e.target.value) || 0) })}
                              className="w-full bg-transparent border border-transparent hover:border-gray-200 dark:hover:border-brand-border-dark focus:bg-white dark:focus:bg-brand-card-dark focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/15 rounded-md p-1.5 font-mono text-right text-gray-900 dark:text-white transition-all text-xs"
                            />
                          </td>
                          <td className="p-2">
                            <input
                              type="number"
                              value={item.discount}
                              onChange={(e) => updateItem(item.id, { discount: Math.max(0, parseFloat(e.target.value) || 0) })}
                              className="w-full bg-transparent border border-transparent hover:border-gray-200 dark:hover:border-brand-border-dark focus:bg-white dark:focus:bg-brand-card-dark focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/15 rounded-md p-1.5 font-mono text-right text-gray-900 dark:text-white transition-all text-xs"
                            />
                          </td>
                          <td className="p-2">
                            <input
                              type="number"
                              value={item.tax}
                              onChange={(e) => updateItem(item.id, { tax: Math.max(0, parseFloat(e.target.value) || 0) })}
                              className="w-full bg-transparent border border-transparent hover:border-gray-200 dark:hover:border-brand-border-dark focus:bg-white dark:focus:bg-brand-card-dark focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/15 rounded-md p-1.5 font-mono text-center text-gray-900 dark:text-white transition-all text-xs"
                            />
                          </td>
                          <td className="p-2 text-right font-mono text-xs text-gray-900 dark:text-white pr-4">
                            ₹{Math.max(0, totalCost).toLocaleString()}
                          </td>
                          <td className="p-2 text-center flex items-center justify-center space-x-1 mt-2.5">
                            <button
                              onClick={() => duplicateItem(item.id)}
                              className="text-gray-400 hover:text-indigo-500 p-1 rounded-md cursor-pointer transition-colors"
                              title="Duplicate row"
                            >
                              <Copy className="h-3.5 w-3.5" />
                            </button>
                            <button
                              onClick={() => removeItem(item.id)}
                              className="text-gray-400 hover:text-rose-500 p-1 rounded-md cursor-pointer transition-colors"
                              title="Delete row"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </Card>

            {/* 4. Global parameters card */}
            <Card className="p-5 border-gray-150 dark:border-brand-border-dark space-y-4">
              <h3 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider">
                Overage Leveling Additions
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Input
                  label="Installation Fees (₹)"
                  type="number"
                  value={installationCharges}
                  onChange={(e) => setInstallationCharges(Math.max(0, parseFloat(e.target.value) || 0))}
                />
                <Input
                  label="Transportation Fees (₹)"
                  type="number"
                  value={otherCharges}
                  onChange={(e) => setOtherCharges(Math.max(0, parseFloat(e.target.value) || 0))}
                />
                <Input
                  label="Global Discount (%)"
                  type="number"
                  value={discountPercentage}
                  onChange={(e) => setDiscountPercentage(Math.max(0, parseFloat(e.target.value) || 0))}
                />
              </div>

              <div className="pt-2 text-left">
                <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Contractual Payment Terms</label>
                <textarea
                  value={terms}
                  onChange={(e) => setTerms(e.target.value)}
                  placeholder="Enter payment milestone terms..."
                  className="w-full bg-gray-50 dark:bg-brand-card-dark/40 border border-gray-200 dark:border-brand-border-dark rounded-lg p-3 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/40 text-gray-950 dark:text-gray-50 resize-none h-18 mt-1.5"
                />
              </div>
            </Card>
          </div>

          {/* RIGHT COLUMN: REALISTIC PDF PREVIEW */}
          <div className="xl:col-span-5 space-y-6">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest flex items-center">
              Print Preview Document
            </h3>

            {/* Simulated PDF sheet paper */}
            <div className="w-full bg-white text-slate-800 p-8 shadow-2xl border border-slate-200/80 rounded-2xl min-h-[700px] text-left flex flex-col justify-between linen-invoice-paper relative overflow-hidden" id="invoice-sheet">
              <div>
                {/* Invoice Header */}
                <div className="flex justify-between items-start border-b border-slate-200 pb-5">
                  <div className="space-y-1">
                    <h2 className="text-lg font-extrabold tracking-tight text-slate-900 font-display">
                      {companyName || 'Vendor Company Name'}
                    </h2>
                    <p className="text-[10px] text-slate-500">Commercial Carpenter & Plywood Works</p>
                  </div>
                  <div className="text-right">
                    <span className="text-xl font-black text-indigo-600 block uppercase tracking-wider font-display">ESTIMATE</span>
                    <span className="text-[10px] text-slate-400 font-bold block">{estimateNumber}</span>
                  </div>
                </div>

                {/* Client / Dates details */}
                <div className="grid grid-cols-2 gap-4 py-5 border-b border-slate-100 text-[10px] leading-relaxed">
                  <div>
                    <span className="text-[9px] font-bold text-slate-400 uppercase block mb-1">CLIENT BILL TO</span>
                    <span className="font-bold text-slate-800 block text-xs">{customerName || 'Add Customer Name'}</span>
                    <span className="text-slate-500">Harpreet Singh Residence fitout</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[9px] font-bold text-slate-400 uppercase block mb-1">DOCUMENT DATE</span>
                    <span className="font-bold text-slate-800 block text-xs">{date}</span>
                    <span className="text-slate-500">Valid for 30 Days</span>
                  </div>
                </div>

                {/* Items grid */}
                <div className="py-5">
                  <table className="w-full text-[10px] text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 text-slate-400 font-bold uppercase tracking-wider">
                        <th className="py-2 w-1/2">Item Description</th>
                        <th className="py-2 text-center w-12">Qty</th>
                        <th className="py-2 text-right w-20">Unit (₹)</th>
                        <th className="py-2 text-right w-20">Total (₹)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                      {items.map((item, idx) => {
                        const lineCost = (item.unitPrice * item.qty) - (item.discount || 0)
                        return (
                          <tr key={item.id || idx}>
                            <td className="py-3">
                              <span className="font-bold text-slate-900 block text-xs">{item.item}</span>
                              <span className="text-[9px] text-slate-400 mt-0.5 block max-w-xs">{item.description}</span>
                            </td>
                            <td className="py-3 text-center text-xs">{item.qty}</td>
                            <td className="py-3 text-right text-xs font-mono">₹{item.unitPrice.toLocaleString()}</td>
                            <td className="py-3 text-right text-xs font-mono text-slate-900 font-bold">₹{Math.max(0, lineCost).toLocaleString()}</td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Total calculations grid */}
              <div>
                <div className="border-t border-slate-200 pt-4 grid grid-cols-12 gap-2 text-[10px] font-medium text-slate-500">
                  <div className="col-span-8 text-left space-y-1">
                    <span className="text-[9px] font-bold text-slate-400 uppercase block mb-1">PAYMENT MILESTONE TERMS</span>
                    <p className="leading-normal text-slate-400 max-w-xs">{terms}</p>
                  </div>
                  
                  <div className="col-span-4 space-y-2.5 text-right font-semibold">
                    <div className="flex justify-between">
                      <span>Subtotal:</span>
                      <span className="font-mono text-slate-800">₹{calculations.subtotal.toLocaleString()}</span>
                    </div>
                    {calculations.discount > 0 && (
                      <div className="flex justify-between text-rose-500">
                        <span>Discount ({discountPercentage}%):</span>
                        <span className="font-mono">-₹{calculations.discount.toLocaleString()}</span>
                      </div>
                    )}
                    {installationCharges > 0 && (
                      <div className="flex justify-between">
                        <span>Installation:</span>
                        <span className="font-mono text-slate-800">₹{installationCharges.toLocaleString()}</span>
                      </div>
                    )}
                    {otherCharges > 0 && (
                      <div className="flex justify-between">
                        <span>Transit Fees:</span>
                        <span className="font-mono text-slate-800">₹{otherCharges.toLocaleString()}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span>GST (18%):</span>
                      <span className="font-mono text-slate-800">₹{Math.round(calculations.gst).toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between border-t border-slate-200 pt-2 text-slate-950 font-bold text-xs">
                      <span>Grand Total:</span>
                      <span className="font-mono text-indigo-600 text-sm">₹{Math.round(calculations.grandTotal).toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                {/* Signatures */}
                <div className="flex justify-between items-end border-t border-slate-200 mt-8 pt-6">
                  <div>
                    <span className="w-24 h-6 border-b border-slate-200 block" />
                    <span className="text-[8px] text-slate-400 uppercase tracking-widest mt-1 block">CUSTOMER SIGNATURE</span>
                  </div>
                  <div>
                    <span className="text-xs font-bold text-indigo-500 block italic leading-none font-display mb-1">{companyName.split(' ')[0]}</span>
                    <span className="w-24 h-px bg-slate-200 block" />
                    <span className="text-[8px] text-slate-400 uppercase tracking-widest mt-1 block">AUTHORIZED SIGNATORY</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Exporting trigger card */}
            <Card className="p-4 border-gray-150 dark:border-brand-border-dark flex justify-between items-center">
              <span className="text-xs text-gray-500 font-semibold">Exporter Formats:</span>
              <div className="flex space-x-2">
                <Button size="sm" variant="outline" onClick={handlePrint} className="font-bold">
                  <Printer className="h-3.5 w-3.5 mr-1" /> Print / PDF
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => toast.success('Mock Excel sheet exported successfully!', 'Excel Downloaded')}
                  className="font-bold"
                >
                  <FileSpreadsheet className="h-3.5 w-3.5 mr-1 text-emerald-500" /> Export Excel
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    navigator.clipboard.writeText(window.location.href)
                    toast.success('Share link copied to clipboard!')
                  }}
                  className="font-bold"
                >
                  <Share2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            </Card>
          </div>

        </div>
      </div>
    </AppLayout>
  )
}

export default EstimateBuilderPage;
