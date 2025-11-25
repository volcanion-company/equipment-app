import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { inventoryService } from '@services/inventory.service';
import { InventoryCheckFormData, InventoryItemFormData } from '@/types';

export const useInventoryChecks = (page: number = 1, pageSize: number = 10) => {
  return useQuery({
    queryKey: ['inventory-checks', page, pageSize],
    queryFn: () => inventoryService.getAllChecks(page, pageSize),
  });
};

export const useInventoryCheck = (id: string) => {
  return useQuery({
    queryKey: ['inventory-checks', id],
    queryFn: () => inventoryService.getCheckById(id),
    enabled: !!id,
  });
};

export const useCreateInventoryCheck = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: InventoryCheckFormData) => inventoryService.createCheck(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['inventory-checks'] });
    },
  });
};

export const useInventoryCheckItems = (checkId: string) => {
  return useQuery({
    queryKey: ['inventory-checks', checkId, 'items'],
    queryFn: () => inventoryService.getCheckItems(checkId),
    enabled: !!checkId,
  });
};

export const useAddInventoryItem = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ checkId, data }: { checkId: string; data: InventoryItemFormData }) =>
      inventoryService.addCheckItem(checkId, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ['inventory-checks', variables.checkId, 'items'],
      });
    },
  });
};

export const useCompleteInventoryCheck = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (checkId: string) => inventoryService.completeCheck(checkId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['inventory-checks'] });
    },
  });
};
