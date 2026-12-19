const delay = (ms = 500) => new Promise((resolve) => setTimeout(resolve, ms))

export interface Invoice {
  id: string;
  date: string;
  amount: number;
  status: 'Paid' | 'Pending';
  credits: number;
}

const mockInvoices: Invoice[] = [
  { id: 'INV-8021', date: '2026-08-01', amount: 1499, status: 'Paid', credits: 50 },
  { id: 'INV-7901', date: '2026-07-01', amount: 1499, status: 'Paid', credits: 50 },
  { id: 'INV-7521', date: '2026-06-01', amount: 2999, status: 'Paid', credits: 120 }
]

export const billingService = {
  async getInvoices(): Promise<Invoice[]> {
    await delay(400)
    return mockInvoices
  },

  async purchaseCredits(amount: number, credits: number): Promise<{ success: boolean }> {
    await delay(1500) // Simulates gateway processing
    const newInv: Invoice = {
      id: 'INV-' + Math.floor(8000 + Math.random() * 2000),
      date: new Date().toISOString().split('T')[0],
      amount,
      status: 'Paid',
      credits
    }
    mockInvoices.unshift(newInv)
    return { success: true }
  }
}

export default billingService;
