import api from './axios';
import {
  InventoryCheck,
  InventoryItem,
  InventoryCheckFormData,
  InventoryItemFormData,
  PaginatedResponse
} from '@/types';

export const inventoryService = {
  getAllChecks: async (
    page: number = 1,
    pageSize: number = 10
  ): Promise<PaginatedResponse<InventoryCheck>> => {
    const response = await api.get('/inventory-checks', {
      params: { page, pageSize },
    });
    return response.data;
  },

  getCheckById: async (id: string): Promise<InventoryCheck> => {
    const response = await api.get(`/inventory-checks/${id}`);
    return response.data;
  },

  createCheck: async (data: InventoryCheckFormData): Promise<InventoryCheck> => {
    const response = await api.post('/inventory-checks', data);
    return response.data;
  },

  getCheckItems: async (checkId: string): Promise<InventoryItem[]> => {
    const response = await api.get(`/inventory-checks/${checkId}/items`);
    return response.data;
  },

  addCheckItem: async (
    checkId: string,
    data: InventoryItemFormData
  ): Promise<InventoryItem> => {
    const response = await api.post(
      `/inventory-checks/${checkId}/items`,
      data
    );
    return response.data;
  },

  completeCheck: async (checkId: string): Promise<InventoryCheck> => {
    const response = await api.put(`/inventory-checks/${checkId}/complete`);
    return response.data;
  },
};
