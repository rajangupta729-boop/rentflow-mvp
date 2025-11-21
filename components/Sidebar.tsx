'use client';

import clsx from 'clsx';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  { href: '/dashboard', label: 'Overview' },
  { href: '/dashboard/properties', label: 'Properties' },
  { href: '/dashboard/tenants', label: 'Tenants' },
  { href: '/dashboard/payments', label: 'Payments' },
  { href: '/dashboard/maintenance', label: 'Maintenance' }
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside style={{ width: 240, position: 'sticky', top: 0, alignSelf: 'flex-start' }}>
      <div style={{ padding: '1.5rem 1.25rem' }} className="panel">
        <div style={{ fontWeight: 700, letterSpacing: '0.02em', marginBottom: '1rem' }}>
          RentFlow<span style={{ color: 'var(--accent)' }}> MVP</span>
        </div>
        <div style={{ color: 'var(--muted)', fontSize: 14, marginBottom: 20 }}>
          Collect rent, track tenants, and resolve maintenance with clarity.
        </div>
        <nav className="grid">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={clsx('panel', 'gradient-border')}
                style={{
                  padding: '0.85rem 0.9rem',
                  borderRadius: 10,
                  color: active ? 'var(--text)' : 'var(--muted)',
                  background: active ? 'linear-gradient(135deg, rgba(34,211,238,0.12), rgba(168,85,247,0.12))' : 'rgba(255,255,255,0.02)',
                  border: '1px solid rgba(255,255,255,0.07)'
                }}
              >
                <div style={{ fontWeight: 600 }}>{item.label}</div>
                <div style={{ fontSize: 12, opacity: 0.7 }}>Go to {item.label.toLowerCase()}</div>
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
