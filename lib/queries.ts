import { samplePayments, sampleProperties, sampleTenants, sampleTickets, sampleUnits } from './sample-data';
import { MaintenanceTicket, Payment, Property, Tenant, Unit } from './types';
import { supabaseServer } from './supabase-server';

const hasSupabaseEnv = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);

export async function getProperties(): Promise<Property[]> {
  if (!hasSupabaseEnv) return sampleProperties;

  const supabase = supabaseServer();
  const { data, error } = await supabase.from('properties').select('*').order('created_at', { ascending: false });
  if (error) {
    console.warn('Supabase properties fallback:', error.message);
    return sampleProperties;
  }
  return data as Property[];
}

export async function getUnits(): Promise<Unit[]> {
  if (!hasSupabaseEnv) return sampleUnits;

  const supabase = supabaseServer();
  const { data, error } = await supabase.from('units').select('*');
  if (error) {
    console.warn('Supabase units fallback:', error.message);
    return sampleUnits;
  }
  return data as Unit[];
}

export async function getTenants(): Promise<Tenant[]> {
  if (!hasSupabaseEnv) return sampleTenants;

  const supabase = supabaseServer();
  const { data, error } = await supabase.from('tenants').select('*');
  if (error) {
    console.warn('Supabase tenants fallback:', error.message);
    return sampleTenants;
  }
  return data as Tenant[];
}

export async function getPayments(): Promise<Payment[]> {
  if (!hasSupabaseEnv) return samplePayments;

  const supabase = supabaseServer();
  const { data, error } = await supabase
    .from('payments')
    .select('*')
    .order('due_date', { ascending: false })
    .limit(50);

  if (error) {
    console.warn('Supabase payments fallback:', error.message);
    return samplePayments;
  }
  return data as Payment[];
}

export async function getMaintenanceTickets(): Promise<MaintenanceTicket[]> {
  if (!hasSupabaseEnv) return sampleTickets;

  const supabase = supabaseServer();
  const { data, error } = await supabase
    .from('maintenance_tickets')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(50);

  if (error) {
    console.warn('Supabase maintenance fallback:', error.message);
    return sampleTickets;
  }
  return data as MaintenanceTicket[];
}
