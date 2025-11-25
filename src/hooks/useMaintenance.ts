import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { maintenanceService } from '@services/maintenance.service';
import { MaintenanceFormData, MaintenanceUpdateData } from '@/types';

export const useMaintenanceRequests = (page: number = 1, pageSize: number = 10) => {
  return useQuery({
    queryKey: ['maintenance', page, pageSize],
    queryFn: () => maintenanceService.getAll(page, pageSize),
  });
};

export const useMaintenanceRequest = (id: string) => {
  return useQuery({
    queryKey: ['maintenance', id],
    queryFn: () => maintenanceService.getById(id),
    enabled: !!id,
  });
};

export const useCreateMaintenanceRequest = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: MaintenanceFormData) => maintenanceService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['maintenance'] });
    },
  });
};

export const useUpdateMaintenanceRequest = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: MaintenanceUpdateData }) =>
      maintenanceService.update(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['maintenance'] });
      queryClient.invalidateQueries({ queryKey: ['maintenance', variables.id] });
    },
  });
};

export const useDeleteMaintenanceRequest = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => maintenanceService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['maintenance'] });
    },
  });
};

export const useMaintenanceByEquipment = (equipmentId: string) => {
  return useQuery({
    queryKey: ['maintenance', 'equipment', equipmentId],
    queryFn: () => maintenanceService.getByEquipment(equipmentId),
    enabled: !!equipmentId,
  });
};
