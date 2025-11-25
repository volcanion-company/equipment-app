import { z } from 'zod';

// Login validation schema
export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

// Register validation schema
export const registerSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  fullName: z.string().min(2, 'Full name must be at least 2 characters'),
});

// Equipment validation schema
export const equipmentSchema = z.object({
  code: z.string().min(1, 'Equipment code is required'),
  name: z.string().min(1, 'Equipment name is required'),
  type: z.enum(['Computer', 'Printer', 'Phone', 'Tablet', 'Monitor', 'Keyboard', 'Mouse', 'Other']),
  status: z.enum(['New', 'InUse', 'Broken', 'Repairing', 'Disposed']),
  specification: z.string().optional(),
  warrantyExpiry: z.string().optional(),
  purchaseDate: z.string().optional(),
  price: z.number().positive().optional(),
  description: z.string().optional(),
});

// Warehouse transaction validation schema
export const warehouseTransactionSchema = z.object({
  warehouseId: z.string().min(1, 'Warehouse is required'),
  equipmentId: z.string().min(1, 'Equipment is required'),
  type: z.enum(['Import', 'Export']),
  quantity: z.number().int().positive('Quantity must be positive'),
  notes: z.string().optional(),
});

// Assignment validation schema
export const assignmentSchema = z.object({
  equipmentId: z.string().min(1, 'Equipment is required'),
  assignedTo: z.string().min(1, 'Assignee is required'),
  assignedDate: z.string().min(1, 'Assignment date is required'),
  notes: z.string().optional(),
});

// Return equipment validation schema
export const returnSchema = z.object({
  returnDate: z.string().min(1, 'Return date is required'),
  status: z.enum(['Active', 'Returned', 'Lost', 'Damaged']),
  notes: z.string().optional(),
});

// Maintenance request validation schema
export const maintenanceSchema = z.object({
  equipmentId: z.string().min(1, 'Equipment is required'),
  title: z.string().min(1, 'Title is required'),
  description: z.string().min(1, 'Description is required'),
  priority: z.enum(['Low', 'Medium', 'High', 'Urgent']),
  estimatedCost: z.number().positive().optional(),
});

// Inventory check validation schema
export const inventoryCheckSchema = z.object({
  warehouseId: z.string().optional(),
  notes: z.string().optional(),
});

// Inventory item validation schema
export const inventoryItemSchema = z.object({
  equipmentId: z.string().min(1, 'Equipment is required'),
  actualStatus: z.string().min(1, 'Actual status is required'),
  matchStatus: z.enum(['Match', 'NotMatch', 'Missing']),
  notes: z.string().optional(),
});
