export type InventoryStatus = 'Match' | 'NotMatch' | 'Missing';

export interface InventoryCheck {
  id: string;
  checkDate: string;
  checkedBy: string;
  warehouseId?: string;
  status: 'InProgress' | 'Completed';
  notes?: string;
}

export interface InventoryItem {
  id: string;
  inventoryCheckId: string;
  equipmentId: string;
  equipmentCode?: string;
  expectedStatus: string;
  actualStatus: string;
  matchStatus: InventoryStatus;
  notes?: string;
  scannedAt?: string;
}

export interface InventoryCheckFormData {
  warehouseId?: string;
  notes?: string;
}

export interface InventoryItemFormData {
  equipmentId: string;
  actualStatus: string;
  matchStatus: InventoryStatus;
  notes?: string;
}
