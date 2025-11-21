create extension if not exists "uuid-ossp";
create extension if not exists "pgcrypto";

create type app_role as enum ('owner', 'manager', 'tenant');
create type ticket_status as enum ('open', 'in_progress', 'resolved', 'closed');
create type ticket_priority as enum ('low', 'medium', 'high', 'urgent');
create type payment_status as enum ('due', 'processing', 'paid', 'failed', 'partial');

create table public.users (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  full_name text,
  phone text,
  role app_role not null default 'owner',
  created_at timestamptz not null default now()
);

create table public.properties (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references public.users(id) on delete cascade,
  name text not null,
  property_type text not null,
  address text,
  city text,
  state text,
  country text,
  currency text default 'INR',
  created_at timestamptz not null default now()
);

create table public.units (
  id uuid primary key default gen_random_uuid(),
  property_id uuid references public.properties(id) on delete cascade,
  label text not null,
  unit_type text,
  floor text,
  rent numeric(12,2) not null default 0,
  deposit numeric(12,2),
  due_day int not null default 1,
  status text not null default 'vacant',
  area_sqft int,
  created_at timestamptz not null default now()
);

create table public.tenants (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.users(id) on delete set null,
  unit_id uuid references public.units(id) on delete set null,
  full_name text not null,
  email text,
  phone text,
  kyc_url text,
  agreement_url text,
  move_in_date date,
  move_out_date date,
  created_at timestamptz not null default now()
);

create table public.agreements (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid references public.tenants(id) on delete cascade,
  unit_id uuid references public.units(id) on delete set null,
  start_date date not null,
  end_date date,
  rent numeric(12,2) not null,
  deposit numeric(12,2),
  document_url text,
  status text default 'active',
  created_at timestamptz not null default now()
);

create table public.payments (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid references public.tenants(id) on delete set null,
  unit_id uuid references public.units(id) on delete set null,
  amount numeric(12,2) not null,
  due_date date not null,
  paid_date date,
  status payment_status not null default 'due',
  method text,
  transaction_ref text,
  late_fee numeric(12,2) default 0,
  receipt_url text,
  created_at timestamptz not null default now()
);

create table public.maintenance_tickets (
  id uuid primary key default gen_random_uuid(),
  unit_id uuid references public.units(id) on delete set null,
  created_by uuid references public.users(id) on delete set null,
  title text not null,
  description text,
  priority ticket_priority not null default 'medium',
  status ticket_status not null default 'open',
  cost numeric(12,2) default 0,
  photo_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.reminders (
  id uuid primary key default gen_random_uuid(),
  payment_id uuid references public.payments(id) on delete cascade,
  channel text not null,
  sent_at timestamptz not null default now(),
  status text default 'sent'
);

create index on public.properties (owner_id);
create index on public.units (property_id);
create index on public.tenants (unit_id);
create index on public.payments (tenant_id, status, due_date);
create index on public.maintenance_tickets (unit_id, status, priority);
