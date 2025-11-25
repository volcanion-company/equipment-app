import axiosInstance from './axios';
import {
  Assignment,
  AssignmentFormData,
  ReturnFormData,
  PaginatedResponse
} from '@/types';

export const assignmentService = {
  getAll: async (
    page: number = 1,
    pageSize: number = 10
  ): Promise<PaginatedResponse<Assignment>> => {
    const response = await axiosInstance.get('/assignments', {
      params: { page, pageSize },
    });
    return response.data;
  },

  getById: async (id: string): Promise<Assignment> => {
    const response = await axiosInstance.get(`/assignments/${id}`);
    return response.data;
  },

  create: async (data: AssignmentFormData): Promise<Assignment> => {
    const response = await axiosInstance.post('/assignments', data);
    return response.data;
  },

  returnEquipment: async (id: string, data: ReturnFormData): Promise<Assignment> => {
    const response = await axiosInstance.put(`/assignments/${id}/return`, data);
    return response.data;
  },

  getMyAssignments: async (): Promise<Assignment[]> => {
    const response = await axiosInstance.get('/assignments/my');
    return response.data;
  },

  getHistory: async (equipmentId: string): Promise<Assignment[]> => {
    const response = await axiosInstance.get(`/assignments/equipment/${equipmentId}`);
    return response.data;
  },
};
