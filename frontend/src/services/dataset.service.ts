import { api } from '@/utils/api'

export interface Dataset {
  id?: string;
  _id?: string;
  name: string;
  records: number;
  status: string;
  files: number;
  rows: number;
  updated: string;
}

export const datasetService = {
  async getDatasets(): Promise<Dataset[]> {
    const res = await api.get<{ success: boolean; datasets: Dataset[] }>('/datasets');
    return res.datasets.map(ds => ({
      ...ds,
      id: ds._id || ds.id,
    }));
  },

  async importDataset(name: string, filesCount: number, rowsCount: number): Promise<Dataset> {
    const res = await api.post<{ success: boolean; dataset: Dataset }>('/datasets', {
      name,
      filesCount,
      rowsCount,
    });
    return {
      ...res.dataset,
      id: res.dataset._id || res.dataset.id,
    };
  }
}

export default datasetService;
