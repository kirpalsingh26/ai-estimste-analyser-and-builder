import React, { Suspense } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { Skeleton } from '@/components/ui/Skeleton'

// Lazy loaded page components
const Landing = React.lazy(() => import('@/pages/Landing'))
const Login = React.lazy(() => import('@/pages/Login'))
const Register = React.lazy(() => import('@/pages/Register'))
const ForgotPassword = React.lazy(() => import('@/pages/ForgotPassword'))
const Dashboard = React.lazy(() => import('@/pages/Dashboard'))
const Compare = React.lazy(() => import('@/pages/Compare'))
const CompareReview = React.lazy(() => import('@/pages/CompareReview'))
const CompareAnalysis = React.lazy(() => import('@/pages/CompareAnalysis'))
const Estimates = React.lazy(() => import('@/pages/Estimates'))
const EstimateBuilderPage = React.lazy(() => import('@/pages/EstimateBuilderPage'))
const Datasets = React.lazy(() => import('@/pages/Datasets'))
const DatasetsImport = React.lazy(() => import('@/pages/DatasetsImport'))
const Pricing = React.lazy(() => import('@/pages/Pricing'))
const Billing = React.lazy(() => import('@/pages/Billing'))
const Settings = React.lazy(() => import('@/pages/Settings'))

const RouteLoader = () => (
  <div className="p-8 space-y-6">
    <Skeleton className="h-10 w-1/3" />
    <Skeleton className="h-44 w-full" />
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <Skeleton className="h-32 w-full" />
      <Skeleton className="h-32 w-full" />
      <Skeleton className="h-32 w-full" />
    </div>
  </div>
)

const AITrainingCenter = React.lazy(() => import('@/pages/AITrainingCenter'))

export const AppRoutes: React.FC = () => {
  return (
    <Suspense fallback={<RouteLoader />}>
      <Routes>
        {/* Landing Page */}
        <Route path="/" element={<Landing />} />
        
        {/* Auth Group */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        
        {/* Authenticated Dashboard Shell */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/compare" element={<Compare />} />
        <Route path="/compare/:id/review" element={<CompareReview />} />
        <Route path="/compare/:id" element={<CompareAnalysis />} />
        
        {/* Estimates Group */}
        <Route path="/estimates" element={<Estimates />} />
        <Route path="/estimates/builder" element={<EstimateBuilderPage />} />
        
        {/* AI Training & Model Registry */}
        <Route path="/ai-training" element={<AITrainingCenter />} />
        
        {/* Secondary Pages */}
        <Route path="/datasets" element={<Datasets />} />
        <Route path="/datasets/import" element={<DatasetsImport />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/billing" element={<Billing />} />
        
        {/* Settings Group */}
        <Route path="/settings" element={<Settings />} />
        <Route path="/settings/:tab" element={<Settings />} />
        
        {/* Fallbacks */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  )
}

export default AppRoutes;
