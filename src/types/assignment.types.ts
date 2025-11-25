export type AssignmentStatus = 'Active' | 'Returned' | 'Lost' | 'Damaged';

export interface Assignment {
  id: string;
  equipmentId: string;
  equipmentCode?: string;
  equipmentName?: string;
  assignedTo: string;
  assignedToName?: string;
  assignedBy: string;
  assignedDate: string;
  returnDate?: string;
  status: AssignmentStatus;
  notes?: string;
}

export interface AssignmentFormData {
  equipmentId: string;
  assignedTo: string;
  assignedDate: string;
  notes?: string;
}

export interface ReturnFormData {
  returnDate: string;
  status: AssignmentStatus;
  notes?: string;
}
