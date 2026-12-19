import { api } from '@/utils/api'
import { ComparisonItem } from '@/data/mockData'

export const comparisonService = {
  async getComparisons(): Promise<ComparisonItem[]> {
    const res = await api.get<{ success: boolean; comparisons: ComparisonItem[] }>('/comparisons');
    return res.comparisons.map(comp => ({
      ...comp,
      id: (comp as any)._id || comp.id,
    }));
  },

  async getComparison(id: string): Promise<ComparisonItem | null> {
    try {
      const res = await api.get<{ success: boolean; comparison: ComparisonItem }>(`/comparisons/${id}`);
      if (res.comparison) {
        return {
          ...res.comparison,
          id: (res.comparison as any)._id || res.comparison.id,
        };
      }
      return null;
    } catch (err) {
      return null;
    }
  },

  async createComparison(name: string, category: string, filesCount: number): Promise<ComparisonItem> {
    const res = await api.post<{ success: boolean; comparison: ComparisonItem }>('/comparisons', {
      name,
      category,
      filesCount,
    });
    return {
      ...res.comparison,
      id: (res.comparison as any)._id || res.comparison.id,
    };
  },

  async updateComparison(id: string, updated: Partial<ComparisonItem>): Promise<void> {
    await api.put(`/comparisons/${id}`, updated);
  },

  async deleteComparison(id: string): Promise<void> {
    await api.delete(`/comparisons/${id}`);
  }
}

export default comparisonService;
