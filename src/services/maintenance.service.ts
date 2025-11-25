import axiosInstance from './axios';
import {
  MaintenanceRequest,
  MaintenanceFormData,
  MaintenanceUpdateData,
  PaginatedResponse
} from '@/types';

export const maintenanceService = {
  getAll: async (
    page: number = 1,
    pageSize: number = 10
  ): Promise<PaginatedResponse<MaintenanceRequest>> => {
    const response = await axiosInstance.get('/maintenance', {
      params: { page, pageSize },
    });
    return response.data;
  },

  getById: async (id: string): Promise<MaintenanceRequest> => {
    const response = await axiosInstance.get(`/maintenance/${id}`);
    return response.data;
  },

  create: async (data: MaintenanceFormData): Promise<MaintenanceRequest> => {
    const response = await axiosInstance.post('/maintenance', data);
    return response.data;
  },

  update: async (
    id: string,
    data: MaintenanceUpdateData
  ): Promise<MaintenanceRequest> => {
    const response = await axiosInstance.put(`/maintenance/${id}`, data);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await axiosInstance.delete(`/maintenance/${id}`);
  },

  getByEquipment: async (equipmentId: string): Promise<MaintenanceRequest[]> => {
    const response = await axiosInstance.get(`/maintenance/equipment/${equipmentId}`);
    return response.data;
  },
};
