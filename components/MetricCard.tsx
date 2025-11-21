import React from 'react';

interface MetricCardProps {
  label: string;
  value: string;
  delta?: string;
  hint?: string;
}

export function MetricCard({ label, value, delta, hint }: MetricCardProps) {
  return (
    <div className="panel" style={{ padding: '1rem', borderRadius: 12 }}>
      <div style={{ color: 'var(--muted)', fontSize: 13, marginBottom: 6 }}>{label}</div>
      <div style={{ fontSize: 24, fontWeight: 700 }}>{value}</div>
      <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginTop: 6 }}>
        {delta && <span className="pill success">+{delta}</span>}
        {hint && <span style={{ color: 'var(--muted)', fontSize: 12 }}>{hint}</span>}
      </div>
    </div>
  );
}
