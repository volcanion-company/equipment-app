import axiosInstance from './axios';
import { 
  Equipment, 
  EquipmentFormData, 
  EquipmentFilters,
  PaginatedResponse 
} from '@/types/equipment.types';

export const equipmentService = {
  getAll: async (
    page: number = 1, 
    pageSize: number = 10,
    filters?: EquipmentFilters
  ): Promise<PaginatedResponse<Equipment>> => {
    const params = {
      page,
      pageSize,
      ...filters,
    };
    const response = await axiosInstance.get('/equipment', { params });
    return response.data;
  },

  getById: async (id: string): Promise<Equipment> => {
    const response = await axiosInstance.get(`/equipment/${id}`);
    return response.data;
  },

  create: async (data: EquipmentFormData): Promise<Equipment> => {
    const response = await axiosInstance.post('/equipment', data);
    return response.data;
  },

  update: async (id: string, data: Partial<EquipmentFormData>): Promise<Equipment> => {
    const response = await axiosInstance.put(`/equipment/${id}`, data);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await axiosInstance.delete(`/equipment/${id}`);
  },

  search: async (query: string): Promise<Equipment[]> => {
    const response = await axiosInstance.get('/equipment/search', {
      params: { q: query },
    });
    return response.data;
  },
};
