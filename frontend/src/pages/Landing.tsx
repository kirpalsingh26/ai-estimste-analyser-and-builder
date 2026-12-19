import React, { useState, useEffect, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Sparkles,
  ArrowRight,
  TrendingDown,
  CheckCircle,
  ChevronDown,
  Lock,
  Layers
} from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Card, CardContent } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { LandingLayout } from '@/layouts/LandingLayout'
import { AnimatedNumber, SlideUp, RevealOnScroll, FloatingElement } from '@/components/animation'
import { cn } from '@/utils/cn'
import { useAuthStore } from '@/store/authStore'

// FAQ Data type
interface FAQItem {
  question: string
  answer: string
}

export const Landing: React.FC = () => {
  const navigate = useNavigate()
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('yearly')
  const [activeFAQ, setActiveFAQ] = useState<number | null>(null)

  const handleCTA = () => {
    const isLoggedIn = useAuthStore.getState().isLoggedIn
    if (isLoggedIn) {
      navigate('/dashboard')
    } else {
      navigate('/register')
    }
  }
  
  // Hero Animation State
  const [heroStep, setHeroStep] = useState<'idle' | 'running' | 'done'>('idle')
  const [scoreVal, setScoreVal] = useState(0)
  const [savingsVal, setSavingsVal] = useState(0)

  // Calculator States
  const [calcBudget, setCalcBudget] = useState(300000)
  const [calcQuotes, setCalcQuotes] = useState(3)

  const calcSavings = useMemo(() => {
    return Math.round(calcBudget * (0.06 + (calcQuotes * 0.02)))
  }, [calcBudget, calcQuotes])

  const calcRoiMultiplier = useMemo(() => {
    return Math.max(1, Math.round(calcSavings / 399))
  }, [calcSavings])

  const calcRiskLevel = useMemo(() => {
    if (calcQuotes <= 2) return { label: 'High Omission Risk', color: 'text-rose-550 dark:text-rose-400 bg-rose-500/10 border-rose-550/20 dark:border-rose-400/20' }
    if (calcQuotes === 3) return { label: 'Moderate Exclusions', color: 'text-amber-550 dark:text-amber-400 bg-amber-500/10 border-amber-550/20 dark:border-amber-400/20' }
    return { label: 'Minimised Risk', color: 'text-emerald-550 dark:text-emerald-400 bg-emerald-500/10 border-emerald-550/20 dark:border-emerald-400/20' }
  }, [calcQuotes])

  useEffect(() => {
    // Run the hero comparison loop automatically every few seconds to show product power
    const interval = setInterval(() => {
      setHeroStep('idle')
      setScoreVal(0)
      setSavingsVal(0)
      
      const t1 = setTimeout(() => {
        setHeroStep('running')
      }, 1500)

      const t2 = setTimeout(() => {
        setHeroStep('done')
        setScoreVal(91)
        setSavingsVal(22300)
      }, 3500)

      return () => {
        clearTimeout(t1)
        clearTimeout(t2)
      }
    }, 9000)

    // Trigger first run
    const t1 = setTimeout(() => setHeroStep('running'), 1500)
    const t2 = setTimeout(() => {
      setHeroStep('done')
      setScoreVal(91)
      setSavingsVal(22300)
    }, 3500)

    return () => {
      clearInterval(interval)
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [])

  const faqs: FAQItem[] = [
    {
      question: 'How does the AI compare different line item formats?',
      answer: 'Our proprietary parsing model matches products and services semantically. Even if Company A quotes "BWP Ply Wood Kitchen Cabinets" and Company B quotes "Waterproof carcass plywood", our AI matches them as the same underlying item and compares their specifications directly.'
    },
    {
      question: 'What file formats are supported?',
      answer: 'You can upload PDF files, Excel spreadsheets (.xlsx, .xls), CSV catalogs, and image quotes (JPEG, PNG). The AI extracts tables, footnotes, payment terms, and delivery clauses.'
    },
    {
      question: 'How are hidden costs detected?',
      answer: 'We cross-reference quotes with typical project requirements. If a contractor omits standard installation labor, transportation, or mandatory local taxes, our AI flags this as a hidden cost and estimates the market value so you can compare fully-loaded figures.'
    },
    {
      question: 'Is my data secure?',
      answer: 'Absolutely. We use bank-grade AES-256 encryption for all documents. Your quotation files are processed in sandboxed environments and are never used to train public foundation models.'
    }
  ]

  const pricingPlans = [
    {
      name: 'Starter',
      priceMonthly: 1200,
      priceYearly: 960,
      credits: 10,
      features: ['Compare up to 3 estimates', 'Basic Spec Mapping', 'Email Support', '1 Historical Dataset slot'],
      popular: false
    },
    {
      name: 'Professional',
      priceMonthly: 2500,
      priceYearly: 2000,
      credits: 35,
      features: ['Compare up to 5 estimates', 'Advanced Hidden Cost Analysis', 'Full Specs Verification', 'Priority Email & Chat support', '3 Historical Dataset slots', 'AI Estimate Builder Access'],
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

  return (
    <LandingLayout>
      {/* 1. HERO SECTION */}
      <section className="relative pt-12 pb-24 md:py-32 overflow-hidden px-6">
        {/* Subtle mesh background */}
        <div className="absolute inset-0 bg-radial-to-b from-indigo-50/40 via-transparent to-transparent dark:from-indigo-950/15 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero Left Content */}
          <div className="lg:col-span-6 text-left space-y-6">
            <SlideUp delay={0.1}>
              <Badge variant="ai" className="px-3 py-1 font-bold animate-pulse-slow">
                ✨ AI-Powered Estimate Intelligence
              </Badge>
            </SlideUp>

            <SlideUp delay={0.2}>
              <h1 className="text-4xl sm:text-6xl font-display font-extrabold text-gray-900 dark:text-white leading-tight tracking-tight">
                Compare Estimates. <br />
                <span className="bg-clip-text text-transparent bg-linear-to-r from-indigo-600 to-violet-600 dark:from-indigo-400 dark:to-violet-400">
                  Make Smarter Decisions.
                </span>
              </h1>
            </SlideUp>

            <SlideUp delay={0.3}>
              <p className="text-base sm:text-lg text-gray-500 dark:text-gray-400 leading-relaxed max-w-lg">
                AI-powered estimate analysis that compares quotations, uncovers hidden costs, and tells you which option delivers the best value. Turn complex quotes into confident choices.
              </p>
            </SlideUp>

            <SlideUp delay={0.4} className="flex flex-col sm:flex-row gap-3 pt-2">
              <Button size="lg" variant="ai" onClick={() => navigate('/compare')} className="font-bold">
                Compare Estimates <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" onClick={() => navigate('/estimates/builder')} className="font-bold">
                Build an Estimate
              </Button>
            </SlideUp>

            {/* Feature small badges */}
            <SlideUp delay={0.5} className="flex items-center space-x-6 text-gray-400 dark:text-gray-500 text-xs pt-4">
              <span className="flex items-center"><CheckCircle className="h-4 w-4 mr-1 text-emerald-500" /> No credit card required</span>
              <span className="flex items-center"><CheckCircle className="h-4 w-4 mr-1 text-emerald-500" /> PDF, Excel & Images</span>
            </SlideUp>
          </div>

          {/* Hero Right: Interactive AI Visualization */}
          <div className="lg:col-span-6 relative">
            <FloatingElement speed={8} yRange={10}>
              <Card className="w-full max-w-lg mx-auto bg-white/70 dark:bg-brand-card-dark/70 backdrop-blur-md border-gray-150 dark:border-brand-border-dark p-6 shadow-2xl relative">
                {/* Visual Glow */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
                
                <h4 className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-4">
                  AI Estimate Analysis Engine
                </h4>

                {/* Simulated estimate list */}
                <div className="space-y-3 mb-6">
                  {/* Company A */}
                  <div className="flex justify-between items-center p-3 rounded-lg border border-gray-100 dark:border-brand-border-dark bg-gray-50/50 dark:bg-brand-card-dark/30">
                    <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">Company A (MR Grade)</span>
                    <span className="text-sm font-mono text-gray-500">₹2,18,500</span>
                  </div>

                  {/* Company B */}
                  <div className="flex justify-between items-center p-3 rounded-lg border border-gray-100 dark:border-brand-border-dark bg-gray-50/50 dark:bg-brand-card-dark/30">
                    <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">Company B (Blockboard)</span>
                    <span className="text-sm font-mono text-gray-500">₹2,04,800</span>
                  </div>

                  {/* Company C */}
                  <div className={cn(
                    "flex justify-between items-center p-3 rounded-lg border transition-all duration-300",
                    heroStep === 'done' 
                      ? "border-emerald-500/40 bg-emerald-500/5 dark:bg-emerald-500/2 shadow-inner" 
                      : "border-gray-100 dark:border-brand-border-dark bg-gray-50/50 dark:bg-brand-card-dark/30"
                  )}>
                    <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">Company C (Waterproof Ply)</span>
                    <span className={cn("text-sm font-mono font-bold", heroStep === 'done' ? "text-indigo-600 dark:text-indigo-400" : "text-gray-500")}>
                      ₹1,96,200
                    </span>
                  </div>
                </div>

                {/* AI Orb and Processing Steps */}
                <div className="border-t border-gray-100 dark:border-brand-border-dark pt-5">
                  <AnimatePresence mode="wait">
                    {heroStep === 'idle' && (
                      <motion.div
                        key="idle-state"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="h-28 flex flex-col items-center justify-center border border-dashed border-gray-200 dark:border-gray-800 rounded-xl"
                      >
                        <span className="text-xs text-gray-400">Ready to Analyze</span>
                        <Button size="sm" variant="ai" className="mt-2.5 font-bold" onClick={() => setHeroStep('running')}>
                          Run Analysis
                        </Button>
                      </motion.div>
                    )}

                    {heroStep === 'running' && (
                      <motion.div
                        key="running-state"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="h-28 flex flex-col items-center justify-center space-y-3"
                      >
                        <div className="relative w-9 h-9">
                          <span className="absolute inset-0 rounded-full border-2 border-indigo-600/10 dark:border-indigo-400/10" />
                          <span className="absolute inset-0 rounded-full border-2 border-t-indigo-600 dark:border-t-indigo-400 animate-spin" />
                        </div>
                        <span className="text-xs text-indigo-600 dark:text-indigo-400 font-bold animate-pulse">
                          Extracting specifications & leveling installation fees...
                        </span>
                      </motion.div>
                    )}

                    {heroStep === 'done' && (
                      <motion.div
                        key="done-state"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        className="bg-linear-to-r from-indigo-500/5 to-violet-500/5 border border-indigo-500/20 rounded-xl p-4.5 text-left flex justify-between items-center"
                      >
                        <div className="space-y-1">
                          <Badge variant="success" className="font-bold flex items-center w-fit">
                            <CheckCircle className="h-3 w-3 mr-1" /> Best Value Winner
                          </Badge>
                          <h4 className="text-sm font-bold text-gray-900 dark:text-white mt-1">
                            Company C (Woodcraft)
                          </h4>
                          <p className="text-[11px] text-gray-500 dark:text-gray-400 leading-tight">
                            Net Potential Savings: <span className="text-emerald-500 font-bold">
                              ₹{savingsVal.toLocaleString()}
                            </span>
                          </p>
                        </div>
                        <div className="flex flex-col items-center justify-center bg-indigo-500/10 border border-indigo-500/35 rounded-full w-14 h-14">
                          <span className="text-[9px] text-indigo-600 dark:text-indigo-400 font-bold leading-none">Score</span>
                          <span className="text-lg font-extrabold text-indigo-700 dark:text-indigo-300 font-display mt-0.5 leading-none">
                            {scoreVal}
                          </span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Card>
            </FloatingElement>
          </div>
        </div>
      </section>

      {/* 2. LOGO CLOUD / PROOF SECTION */}
      <section className="py-12 bg-white/40 dark:bg-brand-dark/20 border-y border-gray-100 dark:border-brand-border-dark px-6">
        <div className="max-w-7xl mx-auto text-center space-y-4">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">
            TRUSTED BY QUANTITY SURVEYORS AND ESTIMATORS ACROSS REGIONS
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-45 grayscale dark:invert dark:opacity-35 pt-2">
            <span className="font-display font-black text-lg tracking-wider">ACME CONTRACTS</span>
            <span className="font-display font-black text-lg tracking-wider">PRO-BUILD</span>
            <span className="font-display font-black text-lg tracking-wider">APEX ARCHITECTS</span>
            <span className="font-display font-black text-lg tracking-wider">HOMESTUDIO</span>
            <span className="font-display font-black text-lg tracking-wider">ELITE HOMES</span>
          </div>
        </div>
      </section>

      {/* INTERACTIVE SAVINGS SIMULATOR & ROI CALCULATOR */}
      <section className="py-20 bg-linear-to-b from-transparent via-indigo-950/5 to-transparent px-6 border-b border-gray-100 dark:border-brand-border-dark relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-4xl mx-auto text-center space-y-4 mb-12 relative z-10">
          <Badge variant="ai" className="bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/25 px-2.5 py-0.5 font-bold uppercase tracking-wider mx-auto w-fit flex items-center justify-center">
            <Sparkles className="h-3.5 w-3.5 mr-1 text-indigo-500" /> Interactive Cost Simulator
          </Badge>
          <h2 className="text-3xl md:text-5xl font-display font-extrabold text-gray-900 dark:text-white tracking-tight">
            See how much you could save in seconds.
          </h2>
          <p className="text-base text-gray-500 dark:text-gray-400 max-w-lg mx-auto">
            Drag the parameters below to simulate typical overages and hidden costs detected by our parsing engine.
          </p>
        </div>

        <Card className="max-w-3xl mx-auto p-8 border-gray-150 dark:border-brand-border-dark/60 bg-white/70 dark:bg-brand-card-dark/45 backdrop-blur-md shadow-xl grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch text-left relative z-10">
          {/* Left Sliders */}
          <div className="flex flex-col justify-between space-y-6">
            <div className="space-y-6">
              {/* Slider 1: Budget */}
              <div className="space-y-2 text-left">
                <div className="flex justify-between items-center text-xs font-bold">
                  <span className="text-gray-555 dark:text-gray-400">PROJECT ESTIMATED BUDGET</span>
                  <span className="text-indigo-600 dark:text-indigo-400 font-mono text-sm">₹{calcBudget.toLocaleString()}</span>
                </div>
                <input 
                  type="range" 
                  min="50000" 
                  max="1500000" 
                  step="50000"
                  value={calcBudget}
                  onChange={(e) => setCalcBudget(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-gray-200 dark:bg-brand-border-dark rounded-lg appearance-none cursor-pointer accent-indigo-600 dark:accent-indigo-400"
                />
                <div className="flex justify-between text-[9px] text-gray-400 font-bold uppercase">
                  <span>₹50K</span>
                  <span>₹7.5L</span>
                  <span>₹15L</span>
                </div>
              </div>

              {/* Slider 2: Number of Quotes */}
              <div className="space-y-2 text-left">
                <div className="flex justify-between items-center text-xs font-bold">
                  <span className="text-gray-555 dark:text-gray-400">NUMBER OF VENDOR QUOTES</span>
                  <span className="text-indigo-600 dark:text-indigo-400 font-mono text-sm">{calcQuotes} Tenders</span>
                </div>
                <input 
                  type="range" 
                  min="2" 
                  max="5" 
                  step="1"
                  value={calcQuotes}
                  onChange={(e) => setCalcQuotes(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-gray-200 dark:bg-brand-border-dark rounded-lg appearance-none cursor-pointer accent-indigo-600 dark:accent-indigo-400"
                />
                <div className="flex justify-between text-[9px] text-gray-400 font-bold uppercase">
                  <span>2 Quotes (Minimum)</span>
                  <span>5 Quotes (Optimal)</span>
                </div>
              </div>
            </div>

            <p className="text-[10px] text-gray-400 dark:text-gray-550 leading-normal">
              Overage rates are calculated dynamically based on real industry data vectors. Drag values to preview estimated savings instantly.
            </p>
          </div>

          {/* Right Live Results Widget */}
          <div className="p-6 rounded-2xl bg-gray-50 dark:bg-brand-border-dark/20 border border-gray-150 dark:border-brand-border-dark/65 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div>
                <span className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest block">Projected Savings</span>
                <h3 className="text-3xl font-display font-black text-emerald-500 mt-1 drop-shadow-xs animate-pulse">
                  ₹{calcSavings.toLocaleString()}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2 pt-1.5">
                <Badge className={cn("text-[9px] font-extrabold uppercase border px-2 py-0.5 rounded-md", calcRiskLevel.color)}>
                  {calcRiskLevel.label}
                </Badge>
                <Badge variant="ai" className="text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-md">
                  {calcRoiMultiplier}x Scan ROI
                </Badge>
              </div>
            </div>

            <div className="border-t border-gray-150 dark:border-brand-border-dark/50 pt-4 space-y-3">
              <p className="text-[10px] text-gray-550 dark:text-gray-400 leading-normal">
                Yields <strong>{calcRoiMultiplier}x</strong> returns relative to scan costs. Try it with your quotes.
              </p>
              <Button variant="ai" className="w-full font-bold text-xs pt-2 flex items-center justify-center cursor-pointer" onClick={handleCTA}>
                Claim Overage Savings <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
        </Card>
      </section>

      {/* 3. PROBLEM SECTION */}
      <section className="py-20 md:py-28 px-6" id="features">
        <div className="max-w-4xl mx-auto text-center space-y-4 mb-16">
          <h4 className="text-xs font-extrabold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest">
            The Procurement Problem
          </h4>
          <h2 className="text-3xl md:text-5xl font-display font-extrabold text-gray-900 dark:text-white tracking-tight">
            Why comparing quotes is deceptively hard.
          </h2>
          <p className="text-base text-gray-500 dark:text-gray-400 max-w-lg mx-auto">
            Quotations are delivered in inconsistent layouts, with confusing terminology, missing items, and hidden costs that only appear after you sign.
          </p>
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <RevealOnScroll delay={0.1}>
            <Card className="h-full text-left flex flex-col justify-between">
              <CardContent className="space-y-4 pt-2">
                <div className="w-10 h-10 rounded-lg bg-rose-500/10 flex items-center justify-center text-rose-500">
                  <TrendingDown className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Hidden Costs Excluded</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                  Contractors omit charges like transportation, waste disposal, or leveling labor. This makes their headline price look cheaper, but blows out your budget later.
                </p>
              </CardContent>
            </Card>
          </RevealOnScroll>

          <RevealOnScroll delay={0.2}>
            <Card className="h-full text-left flex flex-col justify-between">
              <CardContent className="space-y-4 pt-2">
                <div className="w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-500">
                  <Layers className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Mismatched Specifications</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                  One vendor quotes premium BWR plywood while another quotes cheap particle board. Comparing these on price alone leads to low durability and structural failure.
                </p>
              </CardContent>
            </Card>
          </RevealOnScroll>

          <RevealOnScroll delay={0.3}>
            <Card className="h-full text-left flex flex-col justify-between">
              <CardContent className="space-y-4 pt-2">
                <div className="w-10 h-10 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-500">
                  <Lock className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">High Financial Risks</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                  Unfavorable payment terms (like 70% advance with zero delay clauses) strip you of contract leverage, creating huge projects delivery vulnerabilities.
                </p>
              </CardContent>
            </Card>
          </RevealOnScroll>
        </div>
      </section>

      {/* 4. HOW IT WORKS */}
      <section className="py-20 md:py-28 bg-gray-50/40 dark:bg-brand-card-dark/10 border-y border-gray-100 dark:border-brand-border-dark px-6" id="how-it-works">
        <div className="max-w-4xl mx-auto text-center space-y-4 mb-20">
          <h4 className="text-xs font-extrabold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest">
            Workflow Loop
          </h4>
          <h2 className="text-3xl md:text-5xl font-display font-extrabold text-gray-900 dark:text-white tracking-tight">
            How EstimateAI analyzes value.
          </h2>
          <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400 max-w-md mx-auto">
            From raw PDFs to automated scorecard value matrix inside a structured pipeline.
          </p>
        </div>

        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden md:block absolute top-10 left-16 right-16 h-0.5 bg-gray-150 dark:bg-gray-800 z-0" />

          {/* Step 1 */}
          <div className="space-y-3.5 text-center relative z-10">
            <div className="w-12 h-12 rounded-full bg-indigo-600 text-white font-extrabold flex items-center justify-center mx-auto shadow-md shadow-indigo-600/20">
              1
            </div>
            <h3 className="text-base font-bold text-gray-900 dark:text-white">Upload Docs</h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed px-4">
              Drop PDFs, Excels, or raw phone camera screenshots of your quotations.
            </p>
          </div>

          {/* Step 2 */}
          <div className="space-y-3.5 text-center relative z-10">
            <div className="w-12 h-12 rounded-full bg-indigo-600 text-white font-extrabold flex items-center justify-center mx-auto shadow-md shadow-indigo-600/20">
              2
            </div>
            <h3 className="text-base font-bold text-gray-900 dark:text-white">AI Extraction</h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed px-4">
              AI maps items, extracts descriptions, units, prices, and terms instantly.
            </p>
          </div>

          {/* Step 3 */}
          <div className="space-y-3.5 text-center relative z-10">
            <div className="w-12 h-12 rounded-full bg-indigo-600 text-white font-extrabold flex items-center justify-center mx-auto shadow-md shadow-indigo-600/20">
              3
            </div>
            <h3 className="text-base font-bold text-gray-900 dark:text-white">Leveling Analysis</h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed px-4">
              Algorithms detect hidden omissions, flag risks, and calculate a normalized Value Score.
            </p>
          </div>

          {/* Step 4 */}
          <div className="space-y-3.5 text-center relative z-10">
            <div className="w-12 h-12 rounded-full bg-indigo-600 text-white font-extrabold flex items-center justify-center mx-auto shadow-md shadow-indigo-600/20">
              4
            </div>
            <h3 className="text-base font-bold text-gray-900 dark:text-white">Decide & Save</h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed px-4">
              Review winner cards, explore price charts, and use AI Chat to prepare vendor answers.
            </p>
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE COMPARISON MATRIX PREVIEW */}
      <section className="py-20 md:py-28 px-6 bg-white dark:bg-brand-dark">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Text Left */}
          <div className="lg:col-span-5 text-left space-y-6">
            <h4 className="text-xs font-extrabold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest">
              Flagship Comparison
            </h4>
            <h2 className="text-3xl md:text-5xl font-display font-extrabold text-gray-900 dark:text-white tracking-tight">
              An advanced, leveling side-by-side comparison matrix.
            </h2>
            <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400 leading-relaxed">
              No more scrolling through different PDF tabs trying to verify specs. EstimateAI builds a sticky comparison layout highlighting the best options, pointing out missing items with color codes (`✓ Better`, `↑ Higher`, `! Warning`, `— Missing`).
            </p>
            <div className="pt-2">
              <Button onClick={() => navigate('/compare')} variant="primary" className="font-bold">
                Try Uploading Quotes <ArrowRight className="ml-1.5 h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Image/Mockup Right */}
          <div className="lg:col-span-7">
            <Card className="overflow-hidden border-gray-150 dark:border-brand-border-dark p-0 shadow-xl">
              <div className="bg-gray-50 dark:bg-brand-card-dark/70 px-4 py-3 border-b border-gray-100 dark:border-brand-border-dark flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                <span className="text-[10px] font-bold text-gray-400 ml-4 font-mono">comparison_table.csv</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-100/60 dark:bg-brand-border-dark/30 text-gray-600 dark:text-gray-400 font-bold border-b border-gray-150 dark:border-brand-border-dark">
                      <th className="p-3">Specification Row</th>
                      <th className="p-3">Apex (Company A)</th>
                      <th className="p-3">HomeStyle (B)</th>
                      <th className="p-3 bg-indigo-50/50 dark:bg-indigo-950/20">Woodcraft (C)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-brand-border-dark font-medium text-gray-700 dark:text-gray-300">
                    <tr>
                      <td className="p-3 font-semibold">Loaded Price</td>
                      <td className="p-3 text-rose-500">₹2,18,500 <span className="text-[9px] font-bold block">↑ Higher</span></td>
                      <td className="p-3">₹2,04,800</td>
                      <td className="p-3 bg-indigo-50/40 dark:bg-indigo-950/10 text-emerald-500 font-bold">₹1,96,200 <span className="text-[9px] font-bold block">↓ Lowest</span></td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold">Core Board</td>
                      <td className="p-3">Commercial MR Grade</td>
                      <td className="p-3">BWR Plywood</td>
                      <td className="p-3 bg-indigo-50/40 dark:bg-indigo-950/10 font-bold text-gray-900 dark:text-white">BWP Waterproof Ply <span className="text-[9px] text-indigo-500 dark:text-indigo-400 block">✓ Better</span></td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold">Cabinet Hinges</td>
                      <td className="p-3 text-amber-500">Local Soft Close <span className="text-[9px] block">! Low Grade</span></td>
                      <td className="p-3">Hettich systems</td>
                      <td className="p-3 bg-indigo-50/40 dark:bg-indigo-950/10 font-bold text-gray-900 dark:text-white">Blum Tandembox <span className="text-[9px] text-indigo-500 dark:text-indigo-400 block">✓ Best Spec</span></td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold">Warranty</td>
                      <td className="p-3">2 Years</td>
                      <td className="p-3">3 Years</td>
                      <td className="p-3 bg-indigo-50/40 dark:bg-indigo-950/10 text-indigo-600 dark:text-indigo-400 font-bold">5 Years Comprehensive</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* 6. STATISTICS ROW */}
      <section className="py-16 bg-indigo-600 dark:bg-indigo-950/40 border-y border-indigo-500/20 text-white px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          <div className="space-y-1">
            <h3 className="text-4xl sm:text-5xl font-display font-extrabold tracking-tight">
              <AnimatedNumber value={22300} prefix="₹" />
            </h3>
            <p className="text-xs sm:text-sm text-indigo-200 font-semibold uppercase tracking-wider">
              Average Savings Per Modular Kitchen Quote
            </p>
          </div>
          <div className="space-y-1">
            <h3 className="text-4xl sm:text-5xl font-display font-extrabold tracking-tight">
              <AnimatedNumber value={94.8} formatter={(v) => v.toFixed(1)} suffix="%" />
            </h3>
            <p className="text-xs sm:text-sm text-indigo-200 font-semibold uppercase tracking-wider">
              AI Line-Item Matching Accuracy
            </p>
          </div>
          <div className="space-y-1">
            <h3 className="text-4xl sm:text-5xl font-display font-extrabold tracking-tight">
              <AnimatedNumber value={120} suffix="+" />
            </h3>
            <p className="text-xs sm:text-sm text-indigo-200 font-semibold uppercase tracking-wider">
              Hours Saved in Contract Comparisons
            </p>
          </div>
        </div>
      </section>

      {/* 7. PRICING SECTION */}
      <section className="py-20 md:py-28 px-6 bg-gray-50/50 dark:bg-brand-dark" id="pricing">
        <div className="max-w-4xl mx-auto text-center space-y-4 mb-16">
          <h4 className="text-xs font-extrabold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest">
            Pricing Plans
          </h4>
          <h2 className="text-3xl md:text-5xl font-display font-extrabold text-gray-900 dark:text-white tracking-tight">
            Plans built for smart builders.
          </h2>
          <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400 max-w-md mx-auto">
            Choose the volume that fits your project needs. Save 20% on yearly plans.
          </p>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center space-x-3.5 pt-4">
            <span className={cn("text-xs font-bold transition-colors duration-150", billingCycle === 'monthly' ? "text-gray-900 dark:text-white" : "text-gray-400")}>
              Monthly
            </span>
            <button
              onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'yearly' : 'monthly')}
              className="w-12 h-6.5 bg-indigo-600 dark:bg-indigo-900 rounded-full p-1 transition-colors relative focus:outline-none cursor-pointer"
            >
              <div
                className={cn(
                  "w-4.5 h-4.5 bg-white rounded-full transition-all duration-200 shadow-sm",
                  billingCycle === 'yearly' ? "translate-x-5.5" : "translate-x-0"
                )}
              />
            </button>
            <span className={cn("text-xs font-bold transition-colors duration-150 flex items-center", billingCycle === 'yearly' ? "text-gray-900 dark:text-white" : "text-gray-400")}>
              Yearly <Badge variant="success" className="ml-2 font-black text-[9px]">Save 20%</Badge>
            </span>
          </div>
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {pricingPlans.map((plan) => {
            const price = billingCycle === 'monthly' ? plan.priceMonthly : plan.priceYearly
            return (
              <Card
                key={plan.name}
                className={cn(
                  "flex flex-col justify-between p-8 text-left relative",
                  plan.popular ? "border-indigo-500/40 shadow-xl ring-2 ring-indigo-500/10" : "border-gray-150 dark:border-brand-border-dark"
                )}
              >
                {plan.popular && (
                  <Badge variant="ai" className="absolute -top-3 left-6 font-extrabold uppercase py-0.5 px-3">
                    Most Popular
                  </Badge>
                )}
                <div>
                  <h4 className="text-lg font-bold text-gray-900 dark:text-white">{plan.name}</h4>
                  <div className="flex items-baseline mt-4 mb-6">
                    <span className="text-4xl font-display font-extrabold text-gray-900 dark:text-white">
                      ₹{price.toLocaleString()}
                    </span>
                    <span className="text-xs text-gray-400 ml-1.5 font-semibold">/ month</span>
                  </div>
                  <div className="border-t border-gray-100 dark:border-brand-border-dark pt-5.5 pb-6">
                    <div className="flex justify-between items-center text-xs font-bold text-gray-500 dark:text-gray-400 mb-4">
                      <span>Monthly Parsing Credits</span>
                      <span className="text-indigo-600 dark:text-indigo-400 font-extrabold">{plan.credits} Runs</span>
                    </div>
                    <ul className="space-y-3.5">
                      {plan.features.map((feat) => (
                        <li key={feat} className="text-xs text-gray-600 dark:text-gray-400 flex items-start">
                          <CheckCircle className="h-4 w-4 mr-2.5 text-indigo-500 flex-shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <Button
                  onClick={() => navigate('/register')}
                  variant={plan.popular ? 'ai' : 'outline'}
                  className="w-full font-bold mt-2"
                >
                  Get Started
                </Button>
              </Card>
            )
          })}
        </div>
      </section>

      {/* 8. FAQ SECTION */}
      <section className="py-20 md:py-28 px-6 bg-white dark:bg-brand-dark" id="faq">
        <div className="max-w-3xl mx-auto text-left">
          <div className="text-center space-y-4 mb-16">
            <h4 className="text-xs font-extrabold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest">Questions</h4>
            <h2 className="text-3xl md:text-5xl font-display font-extrabold text-gray-900 dark:text-white tracking-tight">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = activeFAQ === index
              return (
                <div
                  key={index}
                  className="border border-gray-150 dark:border-brand-border-dark rounded-xl overflow-hidden transition-all duration-200"
                >
                  <button
                    onClick={() => setActiveFAQ(isOpen ? null : index)}
                    className="w-full flex items-center justify-between p-5 text-left font-bold text-gray-800 dark:text-gray-200 hover:bg-gray-50/50 dark:hover:bg-brand-card-dark/20 cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown className={cn("h-4.5 w-4.5 text-gray-400 transition-transform duration-250", isOpen ? "transform rotate-180" : "")} />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: 'auto' }}
                        exit={{ height: 0 }}
                        transition={{ duration: 0.25, ease: 'easeInOut' }}
                      >
                        <div className="p-5 pt-0 text-xs sm:text-sm text-gray-500 dark:text-gray-400 border-t border-gray-150 dark:border-brand-border-dark/60 leading-relaxed bg-gray-50/30 dark:bg-brand-card-dark/10">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 9. FINAL CTA */}
      <section className="py-20 md:py-28 px-6 bg-linear-to-b from-indigo-900 via-slate-900 to-brand-dark text-white text-center relative overflow-hidden">
        {/* Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-4xl mx-auto space-y-6 relative z-10">
          <Badge variant="ai" className="bg-indigo-500/10 text-indigo-300 border-indigo-500/20 px-3 py-1 font-bold">
            EstimateAI Enterprise
          </Badge>
          <h2 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight">
            Stop overpaying on contractors.<br /> Compare your quotations today.
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
            Get instant visibility into specifications, payment term risks, and hidden edge costs. It takes less than 3 minutes.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row justify-center gap-3">
            <Button size="lg" variant="ai" onClick={handleCTA} className="font-bold">
              Compare Estimates Now <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" onClick={() => navigate('/estimates/builder')} className="border-slate-700 text-slate-200 hover:bg-slate-800/40 font-bold">
              Create Estimate Sheets
            </Button>
          </div>
        </div>
      </section>
    </LandingLayout>
  )
}

export default Landing;
