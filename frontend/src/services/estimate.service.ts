import { api } from '@/utils/api'

export interface SavedEstimateItem {
  item: string;
  description: string;
  qty: number;
  unit: string;
  unitPrice: number;
  discount: number;
  tax: number;
}

export interface SavedEstimate {
  id?: string;
  _id?: string;
  companyName: string;
  estimateNumber: string;
  customerName: string;
  date: string;
  grandTotal: number;
  itemsCount: number;
  status: 'Draft' | 'Sent' | 'Approved';
  items?: SavedEstimateItem[];
}

export const estimateService = {
  async getEstimates(): Promise<SavedEstimate[]> {
    const res = await api.get<{ success: boolean; estimates: SavedEstimate[] }>('/estimates');
    return res.estimates.map(est => ({
      ...est,
      id: est._id || est.id, // map MongoDB _id to frontend id
    }));
  },

  async getEstimate(id: string): Promise<SavedEstimate | null> {
    try {
      const res = await api.get<{ success: boolean; estimate: SavedEstimate }>(`/estimates/${id}`);
      if (res.estimate) {
        return {
          ...res.estimate,
          id: res.estimate._id || res.estimate.id,
        };
      }
      return null;
    } catch (err) {
      return null;
    }
  },

  async saveEstimate(estimate: Omit<SavedEstimate, 'id' | '_id'>): Promise<SavedEstimate> {
    const res = await api.post<{ success: boolean; estimate: SavedEstimate }>('/estimates', estimate);
    return {
      ...res.estimate,
      id: res.estimate._id || res.estimate.id,
    };
  }
}

export default estimateService;
