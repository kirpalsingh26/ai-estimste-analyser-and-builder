import { create } from 'zustand'

export interface EstimateItem {
  id: string
  item: string
  description: string
  qty: number
  unit: string
  unitPrice: number
  discount: number // absolute value discount per item
  tax: number // tax percentage per item
}

interface EstimateBuilderState {
  companyName: string
  estimateNumber: string
  customerName: string
  date: string
  terms: string
  items: EstimateItem[]
  installationCharges: number
  otherCharges: number
  discountPercentage: number // global discount
  gstPercentage: number // global gst
  
  setCompanyName: (name: string) => void
  setEstimateNumber: (num: string) => void
  setCustomerName: (name: string) => void
  setDate: (date: string) => void
  setTerms: (terms: string) => void
  setItems: (items: EstimateItem[]) => void
  addItem: (item?: Partial<EstimateItem>) => void
  updateItem: (id: string, updated: Partial<EstimateItem>) => void
  removeItem: (id: string) => void
  duplicateItem: (id: string) => void
  setInstallationCharges: (charges: number) => void
  setOtherCharges: (charges: number) => void
  setDiscountPercentage: (discount: number) => void
  clearBuilder: () => void
}

const defaultItems: EstimateItem[] = [
  {
    id: 'est-item-1',
    item: 'BWP Grade Modular Cabinet Modules',
    description: 'High-density waterproof plywood, factory laminated, soft-close Blum hinges pre-fitted.',
    qty: 5,
    unit: 'Pcs',
    unitPrice: 14000,
    discount: 500,
    tax: 18,
  },
  {
    id: 'est-item-2',
    item: 'Hydraulic Glass Shutters',
    description: 'Frosted toughened glass with anodized aluminum profile framing and soft-close lift-ups.',
    qty: 3,
    unit: 'Pcs',
    unitPrice: 7500,
    discount: 0,
    tax: 18,
  },
  {
    id: 'est-item-3',
    item: 'Professional On-Site Installation',
    description: 'Carpentry assembly, leveling, stone cutouts, counter jointing and electrical/plumbing routing.',
    qty: 1,
    unit: 'Job',
    unitPrice: 12000,
    discount: 0,
    tax: 18,
  }
]

export const useEstimateStore = create<EstimateBuilderState>((set) => ({
  companyName: 'Acme Carpentry & Design',
  estimateNumber: 'EST-2026-0894',
  customerName: 'Harpreet Singh',
  date: new Date().toISOString().split('T')[0],
  terms: '50% Advance payment, 40% on delivery of carcass, 10% post installation and snag clearance.',
  items: defaultItems,
  installationCharges: 12000,
  otherCharges: 2500,
  discountPercentage: 5,
  gstPercentage: 18,

  setCompanyName: (companyName) => set({ companyName }),
  setEstimateNumber: (estimateNumber) => set({ estimateNumber }),
  setCustomerName: (customerName) => set({ customerName }),
  setDate: (date) => set({ date }),
  setTerms: (terms) => set({ terms }),
  setItems: (items) => set({ items }),
  addItem: (item) => set((state) => {
    const newItem: EstimateItem = {
      id: Math.random().toString(36).substring(2, 9),
      item: item?.item || 'New Item',
      description: item?.description || '',
      qty: item?.qty || 1,
      unit: item?.unit || 'Pcs',
      unitPrice: item?.unitPrice || 0,
      discount: item?.discount || 0,
      tax: item?.tax || 18,
    }
    return { items: [...state.items, newItem] }
  }),
  updateItem: (id, updated) => set((state) => ({
    items: state.items.map((item) => item.id === id ? { ...item, ...updated } : item)
  })),
  removeItem: (id) => set((state) => ({
    items: state.items.filter((item) => item.id !== id)
  })),
  duplicateItem: (id) => set((state) => {
    const target = state.items.find((item) => item.id === id)
    if (!target) return {}
    const duplicate: EstimateItem = {
      ...target,
      id: Math.random().toString(36).substring(2, 9),
      item: `${target.item} (Copy)`
    }
    const idx = state.items.findIndex((item) => item.id === id)
    const newItems = [...state.items]
    newItems.splice(idx + 1, 0, duplicate)
    return { items: newItems }
  }),
  setInstallationCharges: (installationCharges) => set({ installationCharges }),
  setOtherCharges: (otherCharges) => set({ otherCharges }),
  setDiscountPercentage: (discountPercentage) => set({ discountPercentage }),
  clearBuilder: () => set({
    companyName: 'Acme Carpentry & Design',
    estimateNumber: 'EST-' + Math.floor(1000 + Math.random() * 9000),
    customerName: '',
    date: new Date().toISOString().split('T')[0],
    terms: '50% Advance payment, 40% on delivery of carcass, 10% post installation and snag clearance.',
    items: [],
    installationCharges: 0,
    otherCharges: 0,
    discountPercentage: 0,
    gstPercentage: 18,
  })
}))

export default useEstimateStore;
