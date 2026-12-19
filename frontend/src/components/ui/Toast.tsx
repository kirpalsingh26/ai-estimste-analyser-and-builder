import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useToastStore, ToastMessage } from '@/store/toastStore'
import { CheckCircle, AlertTriangle, AlertCircle, Info, Sparkles, X } from 'lucide-react'

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useToastStore()

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col space-y-3 max-w-sm w-full pointer-events-none">
      <AnimatePresence>
        {toasts.map((t) => (
          <ToastCard key={t.id} toast={t} onClose={removeToast} />
        ))}
      </AnimatePresence>
    </div>
  )
}

const ToastCard: React.FC<{ toast: ToastMessage; onClose: (id: string) => void }> = ({ toast, onClose }) => {
  const getIcon = () => {
    switch (toast.type) {
      case 'success':
        return <CheckCircle className="h-5 w-5 text-emerald-500 flex-shrink-0" />
      case 'warning':
        return <AlertTriangle className="h-5 w-5 text-amber-500 flex-shrink-0" />
      case 'error':
        return <AlertCircle className="h-5 w-5 text-rose-500 flex-shrink-0" />
      case 'info':
        return <Info className="h-5 w-5 text-sky-500 flex-shrink-0" />
      case 'ai':
        return <Sparkles className="h-5 w-5 text-indigo-500 dark:text-violet-400 animate-pulse flex-shrink-0" />
    }
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9, y: -10 }}
      transition={{ type: 'spring', stiffness: 350, damping: 28 }}
      className="flex items-start p-4 bg-white dark:bg-brand-card-dark border border-gray-100 dark:border-brand-border-dark shadow-xl rounded-xl pointer-events-auto"
    >
      <div className="flex-shrink-0 mr-3">{getIcon()}</div>
      <div className="flex-1 mr-2 text-left">
        {toast.title && (
          <h4 className="text-sm font-bold text-gray-900 dark:text-gray-100">
            {toast.title}
          </h4>
        )}
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 leading-relaxed">
          {toast.message}
        </p>
      </div>
      <button
        onClick={() => onClose(toast.id)}
        className="flex-shrink-0 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors cursor-pointer"
      >
        <X className="h-4 w-4" />
      </button>
    </motion.div>
  )
}

export default ToastContainer;
