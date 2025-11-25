export const EQUIPMENT_TYPES = [
  { label: 'Computer', value: 'Computer' },
  { label: 'Printer', value: 'Printer' },
  { label: 'Phone', value: 'Phone' },
  { label: 'Tablet', value: 'Tablet' },
  { label: 'Monitor', value: 'Monitor' },
  { label: 'Keyboard', value: 'Keyboard' },
  { label: 'Mouse', value: 'Mouse' },
  { label: 'Other', value: 'Other' },
];

export const EQUIPMENT_STATUSES = [
  { label: 'New', value: 'New' },
  { label: 'In Use', value: 'InUse' },
  { label: 'Broken', value: 'Broken' },
  { label: 'Repairing', value: 'Repairing' },
  { label: 'Disposed', value: 'Disposed' },
];

export const TRANSACTION_TYPES = [
  { label: 'Import', value: 'Import' },
  { label: 'Export', value: 'Export' },
];

export const ASSIGNMENT_STATUSES = [
  { label: 'Active', value: 'Active' },
  { label: 'Returned', value: 'Returned' },
  { label: 'Lost', value: 'Lost' },
  { label: 'Damaged', value: 'Damaged' },
];

export const MAINTENANCE_STATUSES = [
  { label: 'Pending', value: 'Pending' },
  { label: 'In Progress', value: 'InProgress' },
  { label: 'Completed', value: 'Completed' },
  { label: 'Cancelled', value: 'Cancelled' },
];

export const MAINTENANCE_PRIORITIES = [
  { label: 'Low', value: 'Low' },
  { label: 'Medium', value: 'Medium' },
  { label: 'High', value: 'High' },
  { label: 'Urgent', value: 'Urgent' },
];

export const INVENTORY_STATUSES = [
  { label: 'Match', value: 'Match' },
  { label: 'Not Match', value: 'NotMatch' },
  { label: 'Missing', value: 'Missing' },
];

// Pagination
export const DEFAULT_PAGE_SIZE = 10;
export const PAGE_SIZE_OPTIONS = [10, 20, 50, 100];

// Date formats
export const DATE_FORMAT = 'DD/MM/YYYY';
export const DATETIME_FORMAT = 'DD/MM/YYYY HH:mm';

// Scanner settings
export const QR_SCANNER_FRAME_SIZE_PERCENT = 0.7; // 70% of screen width
export const QR_SCAN_VIBRATION_DURATION = 100; // milliseconds
