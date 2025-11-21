import React from 'react';
import { Sidebar } from './Sidebar';

export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ display: 'flex', gap: '1rem', minHeight: '100vh', padding: '1.5rem' }}>
      <Sidebar />
      <main style={{ flex: 1, width: '100%', maxWidth: 1200 }}>{children}</main>
    </div>
  );
}
