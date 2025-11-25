import axiosInstance from './axios';
import { DashboardData } from '@/types';

export const dashboardService = {
  getStats: async (): Promise<DashboardData> => {
    const response = await axiosInstance.get('/dashboard/stats');
    return response.data;
  },
};
