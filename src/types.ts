export type Category = 'FASTENERS' | 'MACHINERY' | 'ELECTRICAL' | 'MATERIALS' | 'TELECOM';
export type ItemStatus = 'IN STOCK' | 'LOW STOCK' | 'ORDERED' | 'OUT OF STOCK';
export type Priority = 'CRITICAL' | 'HIGH' | 'MEDIUM';

export interface InventoryItem {
  id: string; // e.g. #INV-00824
  name: string;
  category: Category;
  stockLevel: number;
  totalStock: number; // For percentage visualization, e.g. max capacity or default max
  unit: string; // pcs, units, sqm, m
  unitPrice: number;
  lastUpdated: string;
  status: ItemStatus;
}

export interface OpenIssue {
  id: string; // e.g. #ISS-8842
  subject: string;
  reportedBy: string;
  location: string;
  priority: Priority;
}

export interface ActivityItem {
  id: string;
  icon: string; // check_circle | warning | edit | person_add
  color: 'primary' | 'error' | 'tertiary' | 'success';
  title: string;
  details: string;
  time: string;
  meta: string;
}

export interface Vendor {
  id: string;
  name: string;
  role: string;
  avatar: string;
}

export interface ProcurementItem {
  id: string;
  urgency: 'URGENT' | 'STANDARD';
  name: string;
  qty: number;
  price: number;
  approved: boolean;
}

export interface Project {
  id: string;
  name: string;
  status: string;
  completionRate: number;
  teamCount: number;
  tags: string[];
}
