import { MaintenanceTicket, Payment, Property, Tenant, Unit } from './types';

export const sampleProperties: Property[] = [
  {
    id: 'prop-1',
    name: 'Greenwood Residency',
    property_type: 'Residential',
    address: 'Tower 2, Greenwood Residency',
    city: 'Duliajan',
    state: 'Assam',
    country: 'India',
    currency: 'INR'
  },
  {
    id: 'prop-2',
    name: 'Central Arcade',
    property_type: 'Commercial',
    address: 'MG Road',
    city: 'Guwahati',
    state: 'Assam',
    country: 'India',
    currency: 'INR'
  }
];

export const sampleUnits: Unit[] = [
  {
    id: 'unit-1',
    property_id: 'prop-1',
    label: 'T2-301',
    unit_type: '3BHK',
    floor: '3',
    rent: 25000,
    deposit: 50000,
    due_day: 5,
    status: 'occupied'
  },
  {
    id: 'unit-2',
    property_id: 'prop-1',
    label: 'T1-205',
    unit_type: '2BHK',
    floor: '2',
    rent: 18000,
    deposit: 40000,
    due_day: 3,
    status: 'occupied'
  },
  {
    id: 'unit-3',
    property_id: 'prop-2',
    label: 'Shop-07',
    unit_type: 'Retail',
    floor: 'Ground',
    rent: 42000,
    deposit: 100000,
    due_day: 1,
    status: 'vacant'
  }
];

export const sampleTenants: Tenant[] = [
  {
    id: 'tenant-1',
    unit_id: 'unit-1',
    full_name: 'Anita Sharma',
    email: 'anita@example.com',
    phone: '+91-9876543210',
    move_in_date: '2023-03-01',
    move_out_date: null
  },
  {
    id: 'tenant-2',
    unit_id: 'unit-2',
    full_name: 'Dev Kumar',
    email: 'dev@example.com',
    phone: '+91-9998887770',
    move_in_date: '2022-11-01',
    move_out_date: null
  }
];

export const samplePayments: Payment[] = [
  {
    id: 'pay-1',
    tenant_id: 'tenant-1',
    unit_id: 'unit-1',
    amount: 25000,
    due_date: '2024-06-05',
    paid_date: '2024-06-05',
    status: 'paid',
    method: 'UPI',
    late_fee: 0
  },
  {
    id: 'pay-2',
    tenant_id: 'tenant-2',
    unit_id: 'unit-2',
    amount: 18000,
    due_date: '2024-06-03',
    paid_date: null,
    status: 'due',
    method: 'UPI',
    late_fee: 0
  },
  {
    id: 'pay-3',
    tenant_id: 'tenant-2',
    unit_id: 'unit-2',
    amount: 18000,
    due_date: '2024-05-03',
    paid_date: '2024-05-04',
    status: 'paid',
    method: 'Card',
    late_fee: 300
  }
];

export const sampleTickets: MaintenanceTicket[] = [
  {
    id: 'ticket-1',
    unit_id: 'unit-1',
    title: 'Water leakage in kitchen',
    description: 'Steady leak under the sink, needs plumber',
    priority: 'high',
    status: 'in_progress',
    cost: 0
  },
  {
    id: 'ticket-2',
    unit_id: 'unit-2',
    title: 'AC servicing',
    description: 'Annual maintenance for hall AC',
    priority: 'medium',
    status: 'open',
    cost: 1200
  }
];
