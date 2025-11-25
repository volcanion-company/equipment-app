export interface DashboardStats {
  totalEquipment: number;
  inUse: number;
  available: number;
  underMaintenance: number;
  broken: number;
}

export interface EquipmentByType {
  type: string;
  count: number;
}

export interface EquipmentByStatus {
  status: string;
  count: number;
}

export interface DashboardData {
  stats: DashboardStats;
  equipmentByType: EquipmentByType[];
  equipmentByStatus: EquipmentByStatus[];
  recentAssignments: any[];
  recentMaintenance: any[];
}
