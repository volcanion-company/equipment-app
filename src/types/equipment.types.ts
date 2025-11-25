export type EquipmentStatus = 'New' | 'InUse' | 'Broken' | 'Repairing' | 'Disposed';

export type EquipmentType = 'Computer' | 'Printer' | 'Phone' | 'Tablet' | 'Monitor' | 'Keyboard' | 'Mouse' | 'Other';

export interface Equipment {
  id: string;
  code: string;
  name: string;
  type: EquipmentType;
  status: EquipmentStatus;
  specification?: string;
  warrantyExpiry?: string;
  purchaseDate?: string;
  price?: number;
  image?: string;
  qrCode?: string;
  warehouseId?: string;
  assignedTo?: string;
  description?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface EquipmentFormData {
  code: string;
  name: string;
  type: EquipmentType;
  status: EquipmentStatus;
  specification?: string;
  warrantyExpiry?: string;
  purchaseDate?: string;
  price?: number;
  description?: string;
}

export interface EquipmentFilters {
  type?: EquipmentType;
  status?: EquipmentStatus;
  search?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
