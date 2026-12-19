import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowLeft,
  Upload,
  FileSpreadsheet,
  Grid,
  CheckCircle,
  ArrowRight,
  Database,
  RefreshCw,
  AlertCircle
} from 'lucide-react'
import { AppLayout } from '@/layouts/AppLayout'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Select } from '@/components/ui/Select'
import { datasetService } from '@/services/dataset.service'
import { toast } from '@/store/toastStore'
import { cn } from '@/utils/cn'

export const DatasetsImport: React.FC = () => {
  const navigate = useNavigate()
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1)
  
  // States
  const [fileName, setFileName] = useState<string>('')
  const [fileSize, setFileSize] = useState<string>('')
  const [isUploading, setIsUploading] = useState(false)
  const [isValidating, setIsValidating] = useState(false)
  
  // Mapping columns states
  const [mappings, setMappings] = useState({
    itemName: 'description_col',
    unitPrice: 'rate_col',
    specifications: 'notes_col',
    warranty: 'warranty_col'
  })

  const stepsList = [
    { num: 1, label: 'Upload Sheet' },
    { id: 2, num: 2, label: 'Column Mapping' },
    { num: 3, label: 'Validate Data' },
    { num: 4, label: 'Processing & Index' }
  ]

  const handleFileChange = () => {
    setIsUploading(true)
    setTimeout(() => {
      setFileName('acme_pricing_dump_2025.xlsx')
      setFileSize('1.4 MB')
      setIsUploading(false)
      setStep(2)
      toast.success('Excel spreadsheet parsed successfully.')
    }, 1200)
  }

  const runValidation = () => {
    setIsValidating(true)
    setTimeout(() => {
      setIsValidating(false)
      setStep(4)
      toast.success('Schema validated. Vectorizing entries...')
    }, 1500)
  }

  const handleFinishIndex = async () => {
    try {
      await datasetService.importDataset(fileName.split('.')[0], 1, 4800)
      toast.success('Pricing dataset vectorized and loaded successfully!', 'Index Complete')
      navigate('/datasets')
    } catch {
      toast.error('Failed to index dataset.')
    }
  }

  return (
    <AppLayout>
      <div className="space-y-8 text-left">
        {/* Header */}
        <div className="space-y-1">
          <Link
            to="/datasets"
            className="inline-flex items-center text-xs font-semibold text-gray-500 hover:text-gray-900 dark:hover:text-gray-200 transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5 mr-1.5" /> Back to datasets
          </Link>
          <h1 className="text-3xl font-display font-extrabold text-gray-900 dark:text-white tracking-tight mt-1">
            Import Dataset Wizard
          </h1>
        </div>

        {/* Stepper Progress bar */}
        <Card className="p-5 border-gray-150 dark:border-brand-border-dark">
          <div className="flex justify-between items-center max-w-2xl mx-auto">
            {stepsList.map((s, idx) => {
              const isActive = step === s.num
              const isCompleted = step > s.num
              
              return (
                <React.Fragment key={s.num}>
                  <div className="flex items-center space-x-2">
                    <div
                      className={cn(
                        "w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all border",
                        isCompleted && "bg-emerald-500 border-emerald-500 text-white",
                        isActive && "bg-indigo-600 border-indigo-600 text-white ring-4 ring-indigo-500/10",
                        !isActive && !isCompleted && "border-gray-200 dark:border-brand-border-dark text-gray-400"
                      )}
                    >
                      {isCompleted ? <CheckCircle className="h-4.5 w-4.5" /> : s.num}
                    </div>
                    <span className={cn(
                      "text-xs font-semibold",
                      isActive ? "text-gray-900 dark:text-white" : "text-gray-400"
                    )}>
                      {s.label}
                    </span>
                  </div>
                  {idx < stepsList.length - 1 && (
                    <div className={cn(
                      "flex-1 h-px max-w-[60px] mx-2",
                      step > s.num ? "bg-emerald-500" : "bg-gray-200 dark:bg-brand-border-dark"
                    )} />
                  )}
                </React.Fragment>
              )
            })}
          </div>
        </Card>

        {/* Stepper Content */}
        <div className="max-w-2xl mx-auto">
          <AnimatePresence mode="wait">
            {step === 1 && (
              /* STEP 1: UPLOAD FILE */
              <motion.div
                key="step-1"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-4"
              >
                <div
                  onClick={handleFileChange}
                  className={cn(
                    "border-2 border-dashed border-gray-200 dark:border-brand-border-dark rounded-2xl p-12 text-center cursor-pointer hover:border-gray-300 dark:hover:border-gray-800 bg-white dark:bg-brand-card-dark/45 min-h-[220px] flex flex-col items-center justify-center transition-all duration-200",
                    isUploading && "pointer-events-none opacity-60"
                  )}
                >
                  {isUploading ? (
                    <div className="space-y-3 flex flex-col items-center">
                      <RefreshCw className="h-8 w-8 text-indigo-500 animate-spin" />
                      <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">Parsing sheet columns...</span>
                    </div>
                  ) : (
                    <>
                      <div className="w-12 h-12 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-4">
                        <Upload className="h-6 w-6" />
                      </div>
                      <h3 className="text-sm font-bold text-gray-900 dark:text-white">Click to drop historical estimate sheet</h3>
                      <p className="text-xs text-gray-400 mt-1.5 max-w-xs leading-relaxed">
                        Supports standard columns of Item, Price, Specs, Tax. formats xlsx, xls, csv.
                      </p>
                    </>
                  )}
                </div>
              </motion.div>
            )}

            {step === 2 && (
              /* STEP 2: MAPPING COLUMNS */
              <motion.div
                key="step-2"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                <Card className="p-5 border-gray-150 dark:border-brand-border-dark space-y-4">
                  <div className="flex items-center space-x-2.5">
                    <FileSpreadsheet className="h-5 w-5 text-indigo-500" />
                    <div>
                      <h3 className="text-sm font-bold text-gray-900 dark:text-white">{fileName}</h3>
                      <span className="text-[10px] text-gray-400 font-semibold uppercase">{fileSize} &bull; Excel Sheet parsed</span>
                    </div>
                  </div>

                  <div className="border-t border-gray-100 dark:border-brand-border-dark pt-4 space-y-4 text-left">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Map Headers to Database fields</span>
                    
                    {/* Item Name Mappings */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
                      <span className="text-xs font-semibold text-gray-700 dark:text-gray-300">Standard field: Item Description</span>
                      <Select
                        value={mappings.itemName}
                        onChange={(e) => setMappings({ ...mappings, itemName: e.target.value })}
                      >
                        <option value="description_col">Column B: "Item_Description"</option>
                        <option value="product_name">Column A: "Product_Code"</option>
                        <option value="title_col">Column C: "Title"</option>
                      </Select>
                    </div>

                    {/* Unit Price Mappings */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
                      <span className="text-xs font-semibold text-gray-700 dark:text-gray-300">Standard field: Unit Price (₹)</span>
                      <Select
                        value={mappings.unitPrice}
                        onChange={(e) => setMappings({ ...mappings, unitPrice: e.target.value })}
                      >
                        <option value="rate_col">Column E: "Unit_Rate_INR"</option>
                        <option value="base_price">Column D: "Raw_Price"</option>
                        <option value="quote_total">Column F: "Line_Total"</option>
                      </Select>
                    </div>

                    {/* Specifications Mappings */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
                      <span className="text-xs font-semibold text-gray-700 dark:text-gray-300">Standard field: Specifications notes</span>
                      <Select
                        value={mappings.specifications}
                        onChange={(e) => setMappings({ ...mappings, specifications: e.target.value })}
                      >
                        <option value="notes_col">Column G: "Materials_Footnotes"</option>
                        <option value="specs">Column H: "Plywood_Type_Grade"</option>
                        <option value="none">Omitted (No match)</option>
                      </Select>
                    </div>
                  </div>
                </Card>
                
                <div className="flex justify-end">
                  <Button variant="ai" onClick={runValidation} className="font-bold text-xs flex items-center">
                    Proceed to Validation <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                  </Button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              /* STEP 3: RUN VALIDATION CHECK */
              <motion.div
                key="step-3"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                <Card className="p-8 text-center flex flex-col items-center justify-center border-gray-150 dark:border-brand-border-dark space-y-4">
                  {isValidating ? (
                    <>
                      <RefreshCw className="h-8 w-8 text-indigo-500 animate-spin" />
                      <h4 className="text-sm font-bold text-gray-900 dark:text-white">Scanning sheet cells...</h4>
                      <p className="text-xs text-gray-400 max-w-xs leading-relaxed">
                        Verifying decimal point rates, formatting date stamps, and checking for blank cells omissions.
                      </p>
                    </>
                  ) : (
                    <>
                      <CheckCircle className="h-10 w-10 text-emerald-500" />
                      <h4 className="text-sm font-bold text-gray-950 dark:text-gray-50">Validation Successful</h4>
                      <p className="text-xs text-gray-400 leading-relaxed max-w-xs">
                        Scanned 4,800 rows of rates benchmarks. 100% of required rows mapped correctly.
                      </p>
                      <Button variant="ai" onClick={() => setStep(4)} className="font-bold text-xs flex items-center">
                        Vectorize & Index <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                      </Button>
                    </>
                  )}
                </Card>
              </motion.div>
            )}

            {step === 4 && (
              /* STEP 4: INDEXING */
              <motion.div
                key="step-4"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-4"
              >
                <Card className="p-8 text-center flex flex-col items-center justify-center border-gray-150 dark:border-brand-border-dark space-y-4">
                  <div className="relative">
                    <Database className="h-10 w-10 text-indigo-500" />
                    <span className="absolute top-0 right-0 h-2.5 w-2.5 rounded-full bg-emerald-500 animate-ping" />
                  </div>
                  <h4 className="text-sm font-bold text-gray-900 dark:text-white">Indexing Completed</h4>
                  <p className="text-xs text-gray-400 leading-relaxed max-w-xs">
                    Vector embeds generated. Estimates pricing benchmark catalog loaded into AI ready state.
                  </p>
                  <Button variant="ai" onClick={handleFinishIndex} className="font-bold text-xs">
                    Finish Wizard
                  </Button>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </AppLayout>
  )
}

export default DatasetsImport;
