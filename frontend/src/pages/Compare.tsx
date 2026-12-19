import React, { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Upload,
  FileText,
  Trash2,
  RefreshCw,
  GitCompare,
  Sparkles,
  Lock,
  ArrowRight,
  Eye,
  CheckCircle,
  HelpCircle,
  FileSpreadsheet
} from 'lucide-react'
import { AppLayout } from '@/layouts/AppLayout'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Progress } from '@/components/ui/Progress'
import { useAuthStore } from '@/store/authStore'
import { useComparisonStore } from '@/store/comparisonStore'
import { comparisonService } from '@/services/comparison.service'
import { toast } from '@/store/toastStore'
import { getComparisonTokenCost } from '@/utils/tokenCost'
import { cn } from '@/utils/cn'

interface MockFile {
  id: string
  companyName: string
  fileName: string
  fileSize: string
  pages: number
  progress: number
  status: 'uploading' | 'completed'
}

export const Compare: React.FC = () => {
  const navigate = useNavigate()
  const { user, deductCredits } = useAuthStore()
  const { isProcessing, setIsProcessing, activeProcessingStep, setActiveProcessingStep } = useComparisonStore()
  
  const [estimateCount, setEstimateCount] = useState<number>(2)
  const [attemptedLockedCount, setAttemptedLockedCount] = useState<number | null>(null)
  const [uploadedFiles, setUploadedFiles] = useState<MockFile[]>([])
  const [dragActive, setDragActive] = useState<boolean>(false)
  const [createdComparisonId, setCreatedComparisonId] = useState<string | null>(null)

  // Simulation steps for AI analyzer
  const processingSteps = [
    'Documents uploaded successfully',
    'Reading and parsing layout structure',
    'Extracting tabular line items',
    'Mapping semantic product matches',
    'Comparing hardware and core specs',
    'Analyzing footprint hidden costs',
    'Calculating normalized value scores',
    'Preparing overall recomendation sheet'
  ]

  // Handles mock drops/injects
  const handleMockInject = () => {
    if (uploadedFiles.length > 0) return
    
    toast.info('Simulating file injection for Apex, HomeStyle and Woodcraft quotes...', 'Files Uploaded')
    const mockFiles: MockFile[] = [
      {
        id: 'file-1',
        companyName: 'Apex Interiors (Company A)',
        fileName: 'apex_kitchen_quote.pdf',
        fileSize: '2.4 MB',
        pages: 12,
        progress: 0,
        status: 'uploading'
      },
      {
        id: 'file-2',
        companyName: 'HomeStyle Decor (Company B)',
        fileName: 'homestyle_carcass_quote.xlsx',
        fileSize: '840 KB',
        pages: 3,
        progress: 0,
        status: 'uploading'
      },
      {
        id: 'file-3',
        companyName: 'Woodcraft Solutions (Company C)',
        fileName: 'woodcraft_kitchen_v2.pdf',
        fileSize: '1.6 MB',
        pages: 8,
        progress: 0,
        status: 'uploading'
      }
    ]

    setUploadedFiles(mockFiles)

    // Simulate progress bars
    mockFiles.forEach((file, index) => {
      let currentProgress = 0
      const timer = setInterval(() => {
        currentProgress += 10
        setUploadedFiles(prev =>
          prev.map(f => {
            if (f.id === file.id) {
              const updatedProgress = Math.min(100, currentProgress)
              return {
                ...f,
                progress: updatedProgress,
                status: updatedProgress === 100 ? 'completed' : 'uploading'
              }
            }
            return f
          })
        )
        if (currentProgress >= 100) {
          clearInterval(timer)
        }
      }, 100 + index * 100)
    })
  }

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    handleMockInject()
  }

  const handleRemoveFile = (id: string) => {
    setUploadedFiles(prev => prev.filter(f => f.id !== id))
    toast.info('File removed from bundle.')
  }

  // AI Processing Simulation Sequence
  const runAnalysis = async () => {
    if (uploadedFiles.length === 0) {
      toast.warning('Please upload or drop estimate sheets first.')
      return
    }

    const tokenCost = getComparisonTokenCost(uploadedFiles.length)
    if (user && user.credits < tokenCost) {
      toast.error(`Insufficient AI credits. Comparing ${uploadedFiles.length} quotes requires ${tokenCost} credits, but you have ${user.credits}.`)
      return
    }
    
    try {
      if (user && tokenCost > 0) {
        await deductCredits(tokenCost)
        toast.info(`Deducted ${tokenCost} credits for ${uploadedFiles.length}-file AI comparison analysis.`)
      }

      const newComp = await comparisonService.createComparison(
        'Modular Kitchen Quote Comparison',
        'Modular Kitchen Design',
        uploadedFiles.length
      )
      setCreatedComparisonId(newComp.id)
      setIsProcessing(true)
      setActiveProcessingStep(0)
    } catch (err) {
      toast.error('Failed to start comparison run.')
    }
  }

  useEffect(() => {
    if (!isProcessing) return

    const timer = setInterval(() => {
      setActiveProcessingStep(activeProcessingStep + 1)
    }, 1200)

    if (activeProcessingStep >= processingSteps.length) {
      clearInterval(timer)
      setIsProcessing(false)
      toast.success('AI Estimate analysis complete!', 'Processing Finished')
      
      if (createdComparisonId) {
        comparisonService.updateComparison(createdComparisonId, { status: 'Completed' })
          .then(() => {
            navigate(`/compare/${createdComparisonId}/review`)
          })
          .catch(() => {
            navigate(`/compare/${createdComparisonId}/review`)
          })
      } else {
        navigate('/compare/comp-modular-kitchen/review')
      }
    }

    return () => clearInterval(timer)
  }, [isProcessing, activeProcessingStep, createdComparisonId, navigate])

  return (
    <AppLayout>
      <AnimatePresence mode="wait">
        {!isProcessing ? (
          /* SECTION 1: FILE UPLOADS */
          <motion.div
            key="upload-ui"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-8 text-left"
          >
            {/* Header */}
            <div>
              <h1 className="text-3xl font-display font-extrabold text-gray-900 dark:text-white tracking-tight">
                Compare Estimates
              </h1>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                Upload quotations and let AI identify the best overall value.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Form Zone */}
              <div className="lg:col-span-8 space-y-6">
                {/* Upload Zone */}
                <div
                  onDragEnter={handleDrag}
                  onDragOver={handleDrag}
                  onDragLeave={handleDrag}
                  onDrop={handleDrop}
                  onClick={handleMockInject}
                  className={cn(
                    "border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-all duration-300 flex flex-col items-center justify-center min-h-[250px] relative overflow-hidden group shadow-xs",
                    dragActive 
                      ? "border-indigo-500 bg-indigo-500/10 dark:bg-indigo-950/20 ring-4 ring-indigo-500/15 scale-[1.01]" 
                      : "border-gray-200 dark:border-brand-border-dark bg-white/50 dark:bg-brand-card-dark/25 hover:border-indigo-400 dark:hover:border-brand-border-dark hover:bg-gray-50/20"
                  )}
                >
                  <div className="absolute inset-0 bg-linear-to-tr from-indigo-500/3 via-transparent to-purple-500/3 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                  <motion.div 
                    animate={dragActive ? { y: -6 } : { y: 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 18 }}
                    className="w-14 h-14 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform shadow-xs"
                  >
                    <Upload className="h-6.5 w-6.5" />
                  </motion.div>
                  <h3 className="text-sm font-extrabold text-gray-950 dark:text-gray-50 font-display">
                    {dragActive ? "Release to analyze estimate documents" : "Drop quote spreadsheets/PDFs here or click to upload"}
                  </h3>
                  <p className="text-xs text-gray-450 dark:text-gray-500 mt-2 max-w-xs leading-relaxed font-medium">
                    Supports PDFs, Excel, CSVs, or vendor images. AI auto-extracts line items instantly.
                  </p>
                </div>

                {/* Upload Cards Grid */}
                {uploadedFiles.length > 0 && (
                  <div className="space-y-3.5">
                    <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest">
                      UPLOADED CONTRACT DOCUMENTS ({uploadedFiles.length})
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {uploadedFiles.map(file => (
                        <Card key={file.id} className="p-4 border-gray-150 dark:border-brand-border-dark flex items-center justify-between">
                          <div className="flex items-center space-x-3.5 text-left truncate flex-1 mr-3">
                            <div className="p-2.5 bg-indigo-50 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400 rounded-lg">
                              <FileText className="h-5 w-5" />
                            </div>
                            <div className="truncate flex-1">
                              <h4 className="text-xs font-bold text-gray-900 dark:text-white truncate">
                                {file.companyName}
                              </h4>
                              <p className="text-[10px] text-gray-400 font-semibold truncate">
                                {file.fileName} &bull; {file.pages} pages &bull; {file.fileSize}
                              </p>
                              {file.status === 'uploading' && (
                                <div className="mt-2.5 flex items-center space-x-2">
                                  <Progress value={file.progress} size="sm" className="flex-1 bg-gray-100 dark:bg-gray-800" />
                                  <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400">{file.progress}%</span>
                                </div>
                              )}
                            </div>
                          </div>
                          
                          <div className="flex items-center space-x-1.5">
                            <button
                              onClick={() => handleRemoveFile(file.id)}
                              className="text-gray-400 hover:text-rose-500 p-1.5 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer transition-colors"
                              title="Remove file"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </Card>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Right Settings Selector */}
              <div className="lg:col-span-4 space-y-6">
                <Card className="p-5 border-gray-150 dark:border-brand-border-dark space-y-5">
                  <h3 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider">
                    Analysis Settings
                  </h3>

                  {/* Limit Selection Grid */}
                  <div className="space-y-2.5">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold text-gray-500 uppercase">Vendor Estimates Limit</span>
                      <span className="text-[10px] text-indigo-600 dark:text-indigo-400 font-bold">Only 2 Accessible on Free</span>
                    </div>
                    <div className="grid grid-cols-5 gap-1.5">
                      {[2, 3, 4, 5, 6].map((num) => {
                        // Only 2 is accessible on free plan; 3, 4, 5, 6 require subscription
                        const hasSubscription = user?.plan === 'starter' || user?.plan === 'pro' || user?.plan === 'business'
                        const isLocked = num > 2 && !hasSubscription
                        const isSelected = estimateCount === num

                        return (
                          <div key={num} className="relative group">
                            <button
                              onClick={() => {
                                if (isLocked) {
                                  setAttemptedLockedCount(num)
                                  toast.warning(
                                    `Comparing ${num} quotes is locked. Please buy a subscription to unlock 3+ quote comparisons!`,
                                    'Subscription Required'
                                  )
                                } else {
                                  setEstimateCount(num)
                                  setAttemptedLockedCount(null)
                                }
                              }}
                              className={cn(
                                "w-full py-2.5 text-xs font-bold rounded-xl border flex flex-col items-center justify-center transition-all cursor-pointer relative overflow-hidden",
                                isSelected
                                  ? "bg-indigo-600 border-indigo-600 text-white shadow-md"
                                  : isLocked
                                  ? "border-gray-200 dark:border-gray-800 bg-gray-50/70 dark:bg-gray-800/40 text-gray-400 dark:text-gray-500 hover:border-indigo-400/50"
                                  : "border-gray-200 dark:border-brand-border-dark text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800/40"
                              )}
                            >
                              <span>{num}</span>
                              {isLocked ? (
                                <div className="flex items-center space-x-0.5 mt-0.5 text-amber-500">
                                  <Lock className="h-2.5 w-2.5" />
                                </div>
                              ) : (
                                num === 2 && (
                                  <span className="text-[7px] font-black uppercase mt-0.5 text-emerald-500 font-mono">
                                    FREE
                                  </span>
                                )
                              )}
                            </button>
                          </div>
                        )
                      })}
                    </div>
                  </div>

                  {/* Subscription Lock Notice Banner (ONLY SHOWN WHEN USER TOGGLES TO 3, 4, 5, OR 6) */}
                  {attemptedLockedCount !== null && (
                    <div className="p-3.5 bg-linear-to-r from-amber-500/10 via-indigo-500/10 to-purple-500/10 border border-amber-500/30 rounded-2xl text-left space-y-2">
                      <div className="flex items-start space-x-2">
                        <Lock className="h-4 w-4 text-amber-500 flex-shrink-0 mt-0.5" />
                        <div className="space-y-1">
                          <h4 className="text-xs font-extrabold text-gray-900 dark:text-white">
                            Subscription Required for {attemptedLockedCount} Quotes
                          </h4>
                          <p className="text-[10px] text-gray-600 dark:text-gray-300 leading-relaxed font-medium">
                            Only <span className="font-bold text-indigo-600 dark:text-indigo-400">2 vendor estimates</span> are accessible on your current tier. Unlock comparing 3, 4, 5, or 6 quotes with deep risk mapping by purchasing a subscription.
                          </p>
                        </div>
                      </div>
                      <Link
                        to="/pricing"
                        className="w-full mt-1.5 inline-flex items-center justify-center py-2 px-3 bg-linear-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-xs rounded-xl shadow-md transition-all text-center"
                      >
                        Buy Subscription to Unlock {attemptedLockedCount}+ Quotes <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                      </Link>
                    </div>
                  )}

                  {/* Token Rate Indicator Card */}
                  <div className="p-3.5 bg-indigo-50/60 dark:bg-indigo-950/30 border border-indigo-200/60 dark:border-indigo-900/40 rounded-xl flex items-center justify-between text-left">
                    <div className="flex items-center space-x-2">
                      <Sparkles className="h-4 w-4 text-amber-500 flex-shrink-0" />
                      <div>
                        <span className="text-xs font-bold text-gray-900 dark:text-white block">Token Rate: 5</span>
                        <span className="text-[10px] text-gray-500 dark:text-gray-400 block">5 AI tokens per estimate comparison run</span>
                      </div>
                    </div>
                    <Link to="/pricing" className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 hover:underline bg-white dark:bg-gray-800 px-2.5 py-1 rounded-lg border border-indigo-100 dark:border-gray-700">
                      Buy Credits →
                    </Link>
                  </div>

                  {/* Trigger CTA */}
                  <Button
                    onClick={runAnalysis}
                    disabled={uploadedFiles.length === 0 || uploadedFiles.some(f => f.status === 'uploading')}
                    variant="ai"
                    className="w-full font-bold pt-2.5"
                  >
                    Analyze Estimates <ArrowRight className="ml-1.5 h-4 w-4" />
                  </Button>
                </Card>
              </div>
            </div>
          </motion.div>
        ) : (
          /* SECTION 2: AI PROCESSING SCREEN */
          <motion.div
            key="processing-ui"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center min-h-[70vh] max-w-xl mx-auto space-y-8"
          >
            {/* Mesmerizing Multi-layered Pulsing AI Orb */}
            <div className="relative w-40 h-40 flex items-center justify-center">
              {/* Outer Spin Ring */}
              <div className="absolute inset-0 border border-dashed border-indigo-500/20 rounded-full animate-spin [animation-duration:22s]" />
              {/* Counter-Spin dotted Ring */}
              <div className="absolute inset-2 border border-dotted border-violet-500/25 rounded-full animate-spin [animation-duration:14s] [animation-direction:reverse]" />
              
              {/* Glowing Halo halo-1 */}
              <div className="absolute inset-4 rounded-full bg-linear-to-tr from-indigo-500/15 to-purple-500/10 blur-md pulse-halo-1" />
              {/* Glowing Halo halo-2 */}
              <div className="absolute inset-6 rounded-full bg-linear-to-bl from-pink-500/10 to-indigo-500/15 blur-lg pulse-halo-2" />

              {/* Core Pulsing Orb */}
              <motion.div
                animate={{
                  scale: [1, 1.06, 1],
                  boxShadow: [
                    '0 0 35px 2px rgba(99, 102, 241, 0.4)',
                    '0 0 55px 8px rgba(167, 139, 250, 0.65)',
                    '0 0 35px 2px rgba(99, 102, 241, 0.4)'
                  ]
                }}
                transition={{
                  duration: 2.5,
                  ease: 'easeInOut',
                  repeat: Infinity
                }}
                className="relative z-10 w-24 h-24 rounded-full bg-linear-to-tr from-indigo-600 via-indigo-500 to-purple-600 border border-indigo-400/40 flex items-center justify-center shadow-2xl"
              >
                {/* Visual core light */}
                <div className="absolute inset-1.5 rounded-full bg-linear-to-tr from-indigo-500 to-white/10 opacity-70 blur-xs" />
                <Sparkles className="relative z-20 h-10 w-10 text-white animate-pulse" />
              </motion.div>
            </div>

            <div className="text-center space-y-1.5">
              <h2 className="text-xl font-bold font-display text-gray-900 dark:text-white">
                AI is analyzing your estimates...
              </h2>
              <p className="text-xs text-gray-400 max-w-xs">
                Do not close this page. Extracting specification values and verifying contract liabilities.
              </p>
            </div>

            {/* Steps Checklist */}
            <Card className="w-full border-gray-150 dark:border-brand-border-dark p-5 bg-white/60 dark:bg-brand-card-dark/45 backdrop-blur-md">
              <div className="space-y-3.5 text-left">
                {processingSteps.map((step, idx) => {
                  const isCompleted = activeProcessingStep > idx
                  const isCurrent = activeProcessingStep === idx
                  const isPending = activeProcessingStep < idx
                  
                  return (
                    <div
                      key={idx}
                      className={cn(
                        "flex items-center justify-between text-xs transition-all duration-200",
                        isCompleted && "text-emerald-500 dark:text-emerald-400 font-semibold",
                        isCurrent && "text-indigo-600 dark:text-indigo-400 font-extrabold scale-[1.01] pl-1",
                        isPending && "text-gray-400 dark:text-gray-600 font-medium"
                      )}
                    >
                      <div className="flex items-center space-x-2.5">
                        {isCompleted && <CheckCircle className="h-4 w-4 text-emerald-500 flex-shrink-0" />}
                        {isCurrent && (
                          <span className="relative flex h-2 w-2 mr-1">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75" />
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-600" />
                          </span>
                        )}
                        {isPending && <span className="h-2 w-2 rounded-full border border-gray-300 dark:border-gray-700 mr-1" />}
                        <span>{step}</span>
                      </div>
                      
                      {isCompleted && <Badge variant="success" className="text-[8px] px-1 py-0">Done</Badge>}
                      {isCurrent && <Badge variant="ai" className="text-[8px] px-1 py-0 animate-pulse">Running</Badge>}
                      {isPending && <span className="text-[9px] font-mono text-gray-300 dark:text-gray-700">Waiting</span>}
                    </div>
                  )
                })}
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </AppLayout>
  )
}

export default Compare;
