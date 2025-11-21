import { Header } from '@/components/Header';
import { StatusBadge } from '@/components/StatusBadge';
import { getPayments, getTenants, getUnits } from '@/lib/queries';

export default async function TenantsPage() {
  const [tenants, units, payments] = await Promise.all([getTenants(), getUnits(), getPayments()]);

  return (
    <div className="grid" style={{ gap: '1rem' }}>
      <Header
        title="Tenants & onboarding"
        subtitle="Add tenants, attach KYC + agreements, and send login links."
        ctaHref="/dashboard/payments"
        ctaLabel="Collect rent"
      />
      <div className="panel" style={{ padding: '1.25rem', borderRadius: 14 }}>
        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Contact</th>
              <th>Unit</th>
              <th>Move in</th>
              <th>Latest status</th>
            </tr>
          </thead>
          <tbody>
            {tenants.map((tenant) => {
              const unit = units.find((u) => u.id === tenant.unit_id);
              const lastPayment = payments.find((p) => p.tenant_id === tenant.id);
              return (
                <tr key={tenant.id}>
                  <td>{tenant.full_name}</td>
                  <td style={{ color: 'var(--muted)' }}>
                    {tenant.email}
                    <br />
                    {tenant.phone}
                  </td>
                  <td>{unit?.label || 'Unassigned'}</td>
                  <td>{tenant.move_in_date ? new Date(tenant.move_in_date).toLocaleDateString('en-IN') : '-'}</td>
                  <td>
                    {lastPayment ? <StatusBadge status={lastPayment.status} /> : <span className="pill warning">No payments yet</span>}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
