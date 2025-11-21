import { Header } from '@/components/Header';
import { MetricCard } from '@/components/MetricCard';
import { StatusBadge } from '@/components/StatusBadge';
import { getMaintenanceTickets, getPayments, getProperties, getTenants, getUnits } from '@/lib/queries';

export default async function DashboardPage() {
  const [properties, units, tenants, payments, tickets] = await Promise.all([
    getProperties(),
    getUnits(),
    getTenants(),
    getPayments(),
    getMaintenanceTickets()
  ]);

  const totalRent = units.reduce((sum, u) => sum + (u.rent || 0), 0);
  const pending = payments.filter((p) => p.status === 'due' || p.status === 'partial');
  const collectedThisMonth = payments
    .filter((p) => p.status === 'paid')
    .slice(0, 10)
    .reduce((sum, p) => sum + (p.amount || 0), 0);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <Header
        title="Owner / Manager Dashboard"
        subtitle="Track rent run, dues, and maintenance in one view."
        ctaHref="/dashboard/payments"
        ctaLabel="Collect rent now"
      />

      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
        <MetricCard label="Monthly rent roll" value={`INR ${totalRent.toLocaleString('en-IN')}`} hint="From all active units" />
        <MetricCard label="Collected (recent)" value={`INR ${collectedThisMonth.toLocaleString('en-IN')}`} delta="8%" hint="vs. last cycle" />
        <MetricCard label="Outstanding dues" value={`INR ${pending.reduce((s, p) => s + p.amount, 0).toLocaleString('en-IN')}`} />
        <MetricCard label="Open tickets" value={`${tickets.length}`} hint="Tenant maintenance" />
      </div>

      <div className="panel" style={{ padding: '1.25rem', borderRadius: 14 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <div>
            <div style={{ color: 'var(--muted)', fontSize: 13 }}>Payments</div>
            <div style={{ fontWeight: 700 }}>Dues & recent payments</div>
          </div>
        </div>
        <table className="table">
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
            {payments.slice(0, 6).map((p) => {
              const tenant = tenants.find((t) => t.id === p.tenant_id);
              const unit = units.find((u) => u.id === p.unit_id);
              return (
                <tr key={p.id}>
                  <td>{unit?.label || 'Unassigned'}</td>
                  <td>{tenant?.full_name || 'N/A'}</td>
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

      <div className="panel" style={{ padding: '1.25rem', borderRadius: 14 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <div>
            <div style={{ color: 'var(--muted)', fontSize: 13 }}>Maintenance</div>
            <div style={{ fontWeight: 700 }}>Tickets requiring attention</div>
          </div>
        </div>
        <table className="table">
          <thead>
            <tr>
              <th>Ticket</th>
              <th>Unit</th>
              <th>Priority</th>
              <th>Status</th>
              <th>Est. cost</th>
            </tr>
          </thead>
          <tbody>
            {tickets.slice(0, 5).map((t) => {
              const unit = units.find((u) => u.id === t.unit_id);
              return (
                <tr key={t.id}>
                  <td>{t.title}</td>
                  <td>{unit?.label || 'N/A'}</td>
                  <td>
                    <span className={`pill ${t.priority === 'urgent' || t.priority === 'high' ? 'danger' : 'warning'}`}>{t.priority}</span>
                  </td>
                  <td>
                    <StatusBadge status={t.status} />
                  </td>
                  <td>INR {(t.cost || 0).toLocaleString('en-IN')}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
