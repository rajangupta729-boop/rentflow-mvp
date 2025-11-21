import { Header } from '@/components/Header';
import { StatusBadge } from '@/components/StatusBadge';
import { getProperties, getTenants, getUnits } from '@/lib/queries';

export default async function PropertiesPage() {
  const [properties, units, tenants] = await Promise.all([getProperties(), getUnits(), getTenants()]);

  return (
    <div className="grid" style={{ gap: '1rem' }}>
      <Header
        title="Properties & units"
        subtitle="Add buildings, then assign units to tenants. Toggle partial payments and late-fee logic per unit."
        ctaHref="/dashboard/tenants"
        ctaLabel="Assign tenants"
      />
      {properties.map((property) => {
        const propertyUnits = units.filter((u) => u.property_id === property.id);
        return (
          <div key={property.id} className="panel" style={{ padding: '1.25rem', borderRadius: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <div>
                <div style={{ fontWeight: 700 }}>{property.name}</div>
                <div style={{ color: 'var(--muted)' }}>
                  {property.property_type} - {property.city || 'City'} {property.state ? `, ${property.state}` : ''}
                </div>
              </div>
              <div className="pill success">{propertyUnits.filter((u) => u.status === 'occupied').length} occupied</div>
            </div>
            <table className="table">
              <thead>
                <tr>
                  <th>Unit</th>
                  <th>Type</th>
                  <th>Rent</th>
                  <th>Due day</th>
                  <th>Status</th>
                  <th>Tenant</th>
                </tr>
              </thead>
              <tbody>
                {propertyUnits.map((unit) => {
                  const tenant = tenants.find((t) => t.unit_id === unit.id);
                  return (
                    <tr key={unit.id}>
                      <td>{unit.label}</td>
                      <td>{unit.unit_type}</td>
                      <td>INR {unit.rent.toLocaleString('en-IN')}</td>
                      <td>{unit.due_day}</td>
                      <td>
                        <StatusBadge status={unit.status} />
                      </td>
                      <td>{tenant?.full_name || 'Unassigned'}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        );
      })}
    </div>
  );
}
