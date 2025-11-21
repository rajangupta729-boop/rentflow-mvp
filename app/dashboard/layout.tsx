import React from 'react';
import { PageShell } from '@/components/PageShell';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return <PageShell>{children}</PageShell>;
}
