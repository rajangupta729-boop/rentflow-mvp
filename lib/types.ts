export type UserRole = 'owner' | 'manager' | 'tenant';

export type PaymentStatus = 'due' | 'processing' | 'paid' | 'failed' | 'partial';

export type TicketStatus = 'open' | 'in_progress' | 'resolved' | 'closed';

export type TicketPriority = 'low' | 'medium' | 'high' | 'urgent';

export interface Property {
  id: string;
  name: string;
  property_type: string;
  address?: string;
  city?: string;
  state?: string;
  country?: string;
  currency?: string;
}

export interface Unit {
  id: string;
  property_id: string;
  label: string;
  unit_type?: string;
  floor?: string;
  rent: number;
  deposit?: number;
  due_day: number;
  status: string;
}

export interface Tenant {
  id: string;
  unit_id: string | null;
  full_name: string;
  email?: string;
  phone?: string;
  move_in_date?: string;
  move_out_date?: string | null;
}

export interface Payment {
  id: string;
  tenant_id: string | null;
  unit_id: string | null;
  amount: number;
  due_date: string;
  paid_date?: string | null;
  status: PaymentStatus;
  method?: string | null;
  late_fee?: number;
}

export interface MaintenanceTicket {
  id: string;
  unit_id: string | null;
  title: string;
  description?: string;
  priority: TicketPriority;
  status: TicketStatus;
  cost?: number;
}
