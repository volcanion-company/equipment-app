import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { warehouseService } from '@services/warehouse.service';
import { WarehouseTransactionFormData } from '@/types';

export const useWarehouses = () => {
  return useQuery({
    queryKey: ['warehouses'],
    queryFn: () => warehouseService.getAllWarehouses(),
  });
};

export const useWarehouse = (id: string) => {
  return useQuery({
    queryKey: ['warehouses', id],
    queryFn: () => warehouseService.getWarehouseById(id),
    enabled: !!id,
  });
};

export const useWarehouseTransactions = (page: number = 1, pageSize: number = 10) => {
  return useQuery({
    queryKey: ['warehouse-transactions', page, pageSize],
    queryFn: () => warehouseService.getTransactions(page, pageSize),
  });
};

export const useCreateTransaction = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: WarehouseTransactionFormData) =>
      warehouseService.createTransaction(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['warehouse-transactions'] });
      queryClient.invalidateQueries({ queryKey: ['warehouses'] });
    },
  });
};

export const useTransactionHistory = (warehouseId: string) => {
  return useQuery({
    queryKey: ['warehouse-transactions', 'history', warehouseId],
    queryFn: () => warehouseService.getTransactionHistory(warehouseId),
    enabled: !!warehouseId,
  });
};
