import { create } from 'zustand'
import { ComparisonItem, mockComparisons } from '@/data/mockData'

interface UploadFile {
  name: string;
  size: string;
  progress: number;
  status: 'pending' | 'uploading' | 'completed' | 'failed';
}

interface ComparisonState {
  comparisons: ComparisonItem[]
  selectedComparisonId: string | null
  activeUploadFiles: UploadFile[]
  activeProcessingStep: number
  isProcessing: boolean
  
  setComparisons: (comparisons: ComparisonItem[]) => void
  setSelectedComparisonId: (id: string | null) => void
  addComparison: (comparison: ComparisonItem) => void
  updateComparison: (id: string, updated: Partial<ComparisonItem>) => void
  removeComparison: (id: string) => void
  
  setUploadFiles: (files: UploadFile[]) => void
  setIsProcessing: (isProcessing: boolean) => void
  setActiveProcessingStep: (step: number) => void
}

export const useComparisonStore = create<ComparisonState>((set) => ({
  comparisons: [],
  selectedComparisonId: null,
  activeUploadFiles: [],
  activeProcessingStep: 0,
  isProcessing: false,

  setComparisons: (comparisons) => set({ comparisons }),
  setSelectedComparisonId: (selectedComparisonId) => set({ selectedComparisonId }),
  addComparison: (comparison) => set((state) => ({ comparisons: [comparison, ...state.comparisons] })),
  updateComparison: (id, updated) => set((state) => ({
    comparisons: state.comparisons.map((c) => c.id === id ? { ...c, ...updated } : c)
  })),
  removeComparison: (id) => set((state) => ({
    comparisons: state.comparisons.filter((c) => c.id !== id)
  })),

  setUploadFiles: (activeUploadFiles) => set({ activeUploadFiles }),
  setIsProcessing: (isProcessing) => set({ isProcessing }),
  setActiveProcessingStep: (activeProcessingStep) => set({ activeProcessingStep }),
}))

export default useComparisonStore;
