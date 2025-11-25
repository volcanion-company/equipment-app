export type MaintenanceStatus = 'Pending' | 'InProgress' | 'Completed' | 'Cancelled';

export type MaintenancePriority = 'Low' | 'Medium' | 'High' | 'Urgent';

export interface MaintenanceRequest {
  id: string;
  equipmentId: string;
  equipmentCode?: string;
  equipmentName?: string;
  title: string;
  description: string;
  priority: MaintenancePriority;
  status: MaintenanceStatus;
  requestedBy: string;
  requestedDate: string;
  assignedTo?: string;
  startDate?: string;
  completedDate?: string;
  estimatedCost?: number;
  actualCost?: number;
  notes?: string;
}

export interface MaintenanceFormData {
  equipmentId: string;
  title: string;
  description: string;
  priority: MaintenancePriority;
  estimatedCost?: number;
}

export interface MaintenanceUpdateData {
  status?: MaintenanceStatus;
  assignedTo?: string;
  startDate?: string;
  completedDate?: string;
  actualCost?: number;
  notes?: string;
}
