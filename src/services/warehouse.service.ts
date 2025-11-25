import axiosInstance from './axios';
import {
  Warehouse,
  WarehouseTransaction,
  WarehouseTransactionFormData,
  PaginatedResponse
} from '@/types';

export const warehouseService = {
  getAllWarehouses: async (): Promise<Warehouse[]> => {
    const response = await axiosInstance.get('/warehouses');
    return response.data;
  },

  getWarehouseById: async (id: string): Promise<Warehouse> => {
    const response = await axiosInstance.get(`/warehouses/${id}`);
    return response.data;
  },

  getTransactions: async (
    page: number = 1,
    pageSize: number = 10
  ): Promise<PaginatedResponse<WarehouseTransaction>> => {
    const response = await axiosInstance.get('/warehouse-transactions', {
      params: { page, pageSize },
    });
    return response.data;
  },

  createTransaction: async (
    data: WarehouseTransactionFormData
  ): Promise<WarehouseTransaction> => {
    const response = await axiosInstance.post('/warehouse-transactions', data);
    return response.data;
  },

  getTransactionHistory: async (warehouseId: string): Promise<WarehouseTransaction[]> => {
    const response = await axiosInstance.get(
      `/warehouses/${warehouseId}/transactions`
    );
    return response.data;
  },
};
