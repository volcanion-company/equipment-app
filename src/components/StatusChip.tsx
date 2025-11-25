import React from 'react';
import { Chip as PaperChip } from 'react-native-paper';
import { 
  STATUS_COLORS, 
  PRIORITY_COLORS, 
  ASSIGNMENT_STATUS_COLORS,
  INVENTORY_STATUS_COLORS,
  MAINTENANCE_STATUS_COLORS 
} from '@constants/theme';
import { 
  EquipmentStatus, 
  MaintenancePriority, 
  AssignmentStatus,
  InventoryStatus,
  MaintenanceStatus
} from '@/types';

interface StatusChipProps {
  status: EquipmentStatus;
  mode?: 'flat' | 'outlined';
}

export const StatusChip: React.FC<StatusChipProps> = ({ status, mode = 'flat' }) => {
  return (
    <PaperChip
      mode={mode}
      style={{ backgroundColor: mode === 'flat' ? STATUS_COLORS[status] : 'transparent' }}
      textStyle={{ color: mode === 'flat' ? '#FFFFFF' : STATUS_COLORS[status] }}
    >
      {status}
    </PaperChip>
  );
};

interface PriorityChipProps {
  priority: MaintenancePriority;
  mode?: 'flat' | 'outlined';
}

export const PriorityChip: React.FC<PriorityChipProps> = ({ priority, mode = 'flat' }) => {
  return (
    <PaperChip
      mode={mode}
      style={{ backgroundColor: mode === 'flat' ? PRIORITY_COLORS[priority] : 'transparent' }}
      textStyle={{ color: mode === 'flat' ? '#FFFFFF' : PRIORITY_COLORS[priority] }}
    >
      {priority}
    </PaperChip>
  );
};

interface AssignmentChipProps {
  status: AssignmentStatus;
  mode?: 'flat' | 'outlined';
}

export const AssignmentChip: React.FC<AssignmentChipProps> = ({ status, mode = 'flat' }) => {
  return (
    <PaperChip
      mode={mode}
      style={{ backgroundColor: mode === 'flat' ? ASSIGNMENT_STATUS_COLORS[status] : 'transparent' }}
      textStyle={{ color: mode === 'flat' ? '#FFFFFF' : ASSIGNMENT_STATUS_COLORS[status] }}
    >
      {status}
    </PaperChip>
  );
};

interface InventoryChipProps {
  status: InventoryStatus;
  mode?: 'flat' | 'outlined';
}

export const InventoryChip: React.FC<InventoryChipProps> = ({ status, mode = 'flat' }) => {
  const label = status === 'NotMatch' ? 'Not Match' : status;
  
  return (
    <PaperChip
      mode={mode}
      style={{ backgroundColor: mode === 'flat' ? INVENTORY_STATUS_COLORS[status] : 'transparent' }}
      textStyle={{ color: mode === 'flat' ? '#FFFFFF' : INVENTORY_STATUS_COLORS[status] }}
    >
      {label}
    </PaperChip>
  );
};

interface MaintenanceChipProps {
  status: MaintenanceStatus;
  mode?: 'flat' | 'outlined';
}

export const MaintenanceChip: React.FC<MaintenanceChipProps> = ({ status, mode = 'flat' }) => {
  const label = status === 'InProgress' ? 'In Progress' : status;
  
  return (
    <PaperChip
      mode={mode}
      style={{ backgroundColor: mode === 'flat' ? MAINTENANCE_STATUS_COLORS[status] : 'transparent' }}
      textStyle={{ color: mode === 'flat' ? '#FFFFFF' : MAINTENANCE_STATUS_COLORS[status] }}
    >
      {label}
    </PaperChip>
  );
};
