export type TransactionType = 'Import' | 'Export';

export interface Warehouse {
  id: string;
  name: string;
  location: string;
  capacity?: number;
  currentStock?: number;
  managerId?: string;
}

export interface WarehouseTransaction {
  id: string;
  warehouseId: string;
  equipmentId: string;
  type: TransactionType;
  quantity: number;
  notes?: string;
  createdBy: string;
  createdAt: string;
}

export interface WarehouseTransactionFormData {
  warehouseId: string;
  equipmentId: string;
  type: TransactionType;
  quantity: number;
  notes?: string;
}
