import Link from 'next/link';
import { Header } from '@/components/Header';
import { StatusBadge } from '@/components/StatusBadge';
import { getPayments, getTenants, getUnits } from '@/lib/queries';

export default async function PaymentsPage() {
  const [payments, tenants, units] = await Promise.all([getPayments(), getTenants(), getUnits()]);
  const outstanding = payments.filter((p) => p.status === 'due' || p.status === 'partial');
  const paid = payments.filter((p) => p.status === 'paid');

  return (
    <div className="grid" style={{ gap: '1rem' }}>
      <Header
        title="Rent collection"
        subtitle="UPI/Card collection ready. Late-fees auto-calculated per due day. Reminders via SMS/WhatsApp."
        ctaHref="/dashboard/tenants"
        ctaLabel="Invite tenant"
      />
      <div className="panel" style={{ padding: '1rem', borderRadius: 14 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ color: 'var(--muted)' }}>Outstanding dues</div>
            <div style={{ fontSize: 24, fontWeight: 700 }}>
              INR {outstanding.reduce((s, p) => s + p.amount, 0).toLocaleString('en-IN')}
            </div>
          </div>
          <Link href="#" className="gradient-border" style={{ padding: '0.8rem 1rem', borderRadius: 10 }}>
            Trigger reminders
          </Link>
        </div>
        <table className="table" style={{ marginTop: 10 }}>
          <thead>
            <tr>
              <th>Unit</th>
              <th>Tenant</th>
              <th>Amount</th>
              <th>Due date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {outstanding.map((p) => {
              const tenant = tenants.find((t) => t.id === p.tenant_id);
              const unit = units.find((u) => u.id === p.unit_id);
              return (
                <tr key={p.id}>
                  <td>{unit?.label || 'Unit'}</td>
                  <td>{tenant?.full_name || 'Tenant'}</td>
                  <td>INR {p.amount.toLocaleString('en-IN')}</td>
                  <td>{new Date(p.due_date).toLocaleDateString('en-IN')}</td>
                  <td>
                    <StatusBadge status={p.status} />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="panel" style={{ padding: '1rem', borderRadius: 14 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ color: 'var(--muted)' }}>Recent receipts</div>
            <div style={{ fontWeight: 700 }}>Last 10 payments</div>
          </div>
          <Link href="#" className="panel" style={{ padding: '0.7rem 0.9rem', borderRadius: 10, border: '1px solid rgba(255,255,255,0.05)' }}>
            Export CSV
          </Link>
        </div>
        <table className="table" style={{ marginTop: 10 }}>
          <thead>
            <tr>
              <th>Tenant</th>
              <th>Unit</th>
              <th>Amount</th>
              <th>Paid on</th>
              <th>Method</th>
            </tr>
          </thead>
          <tbody>
            {paid.slice(0, 10).map((p) => {
              const tenant = tenants.find((t) => t.id === p.tenant_id);
              const unit = units.find((u) => u.id === p.unit_id);
              return (
                <tr key={p.id}>
                  <td>{tenant?.full_name || 'Tenant'}</td>
                  <td>{unit?.label || 'Unit'}</td>
                  <td>INR {p.amount.toLocaleString('en-IN')}</td>
                  <td>{p.paid_date ? new Date(p.paid_date).toLocaleDateString('en-IN') : '-'}</td>
                  <td>{p.method || '-'}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
