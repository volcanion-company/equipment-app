import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { assignmentService } from '@services/assignment.service';
import { AssignmentFormData, ReturnFormData } from '@/types';

export const useAssignments = (page: number = 1, pageSize: number = 10) => {
  return useQuery({
    queryKey: ['assignments', page, pageSize],
    queryFn: () => assignmentService.getAll(page, pageSize),
  });
};

export const useAssignment = (id: string) => {
  return useQuery({
    queryKey: ['assignments', id],
    queryFn: () => assignmentService.getById(id),
    enabled: !!id,
  });
};

export const useCreateAssignment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: AssignmentFormData) => assignmentService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['assignments'] });
      queryClient.invalidateQueries({ queryKey: ['equipment'] });
    },
  });
};

export const useReturnEquipment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: ReturnFormData }) =>
      assignmentService.returnEquipment(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['assignments'] });
      queryClient.invalidateQueries({ queryKey: ['equipment'] });
    },
  });
};

export const useMyAssignments = () => {
  return useQuery({
    queryKey: ['assignments', 'my'],
    queryFn: () => assignmentService.getMyAssignments(),
  });
};

export const useAssignmentHistory = (equipmentId: string) => {
  return useQuery({
    queryKey: ['assignments', 'history', equipmentId],
    queryFn: () => assignmentService.getHistory(equipmentId),
    enabled: !!equipmentId,
  });
};
