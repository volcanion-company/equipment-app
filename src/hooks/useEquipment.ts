import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { equipmentService } from '@services/equipment.service';
import { EquipmentFormData, EquipmentFilters } from '@/types';

export const useEquipmentList = (
  page: number = 1,
  pageSize: number = 10,
  filters?: EquipmentFilters
) => {
  return useQuery({
    queryKey: ['equipment', 'list', page, pageSize, filters],
    queryFn: () => equipmentService.getAll(page, pageSize, filters),
  });
};

export const useEquipment = (id: string) => {
  return useQuery({
    queryKey: ['equipment', id],
    queryFn: () => equipmentService.getById(id),
    enabled: !!id,
  });
};

export const useCreateEquipment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: EquipmentFormData) => equipmentService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['equipment', 'list'] });
    },
  });
};

export const useUpdateEquipment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<EquipmentFormData> }) =>
      equipmentService.update(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['equipment', 'list'] });
      queryClient.invalidateQueries({ queryKey: ['equipment', variables.id] });
    },
  });
};

export const useDeleteEquipment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => equipmentService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['equipment', 'list'] });
    },
  });
};

export const useSearchEquipment = (query: string) => {
  return useQuery({
    queryKey: ['equipment', 'search', query],
    queryFn: () => equipmentService.search(query),
    enabled: query.length > 2,
  });
};
