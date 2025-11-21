import { Header } from '@/components/Header';
import { StatusBadge } from '@/components/StatusBadge';
import { getMaintenanceTickets, getUnits } from '@/lib/queries';

export default async function MaintenancePage() {
  const [tickets, units] = await Promise.all([getMaintenanceTickets(), getUnits()]);

  return (
    <div className="grid" style={{ gap: '1rem' }}>
      <Header
        title="Maintenance workflow"
        subtitle="Tickets from tenants -> assign owner/manager -> resolve with cost tracking."
        ctaHref="/dashboard/properties"
        ctaLabel="Add unit"
      />
      <div className="panel" style={{ padding: '1.25rem', borderRadius: 14 }}>
        <table className="table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Unit</th>
              <th>Priority</th>
              <th>Status</th>
              <th>Cost</th>
            </tr>
          </thead>
          <tbody>
            {tickets.map((ticket) => {
              const unit = units.find((u) => u.id === ticket.unit_id);
              const priorityColor = ticket.priority === 'urgent' || ticket.priority === 'high' ? 'danger' : 'warning';
              return (
                <tr key={ticket.id}>
                  <td>{ticket.title}</td>
                  <td>{unit?.label || 'Unit'}</td>
                  <td>
                    <span className={`pill ${priorityColor}`}>{ticket.priority}</span>
                  </td>
                  <td>
                    <StatusBadge status={ticket.status} />
                  </td>
                  <td>INR {(ticket.cost || 0).toLocaleString('en-IN')}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
