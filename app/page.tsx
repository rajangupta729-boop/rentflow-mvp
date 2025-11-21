import Link from 'next/link';

const sellingPoints = [
  'Automated UPI/card rent collection with late-fee logic',
  'Tenant onboarding with KYC + agreements in Supabase storage',
  'Maintenance workflow from ticket -> resolution -> cost ledger',
  'Owner dashboard with dues, receipts, reports (PDF/Excel ready)'
];

export default function Home() {
  return (
    <div style={{ minHeight: '100vh', padding: '3rem 2rem', maxWidth: 1180, margin: '0 auto' }}>
      <div className="panel" style={{ padding: '2.5rem', borderRadius: 16 }}>
        <p style={{ color: 'var(--muted)', letterSpacing: '0.1em', textTransform: 'uppercase', margin: 0 }}>RentFlow MVP</p>
        <h1 style={{ margin: '0.4rem 0 0.5rem', fontSize: 36 }}>
          Rent collection, tenant ops, and maintenance in one Supabase-backed dashboard.
        </h1>
        <p style={{ color: 'var(--muted)', maxWidth: 760 }}>
          Built for Rajan and property managers in Assam. This Next.js + Supabase MVP is ready for real rent runs - just plug in Supabase keys and Razorpay/Stripe when you are ready to charge.
        </p>
        <div style={{ display: 'flex', gap: 12, marginTop: 20 }}>
          <Link href="/dashboard" className="gradient-border" style={{ padding: '0.9rem 1.2rem', borderRadius: 12, fontWeight: 700 }}>
            Open dashboard
          </Link>
          <Link href="/dashboard/payments" className="panel" style={{ padding: '0.9rem 1.2rem', borderRadius: 12, border: '1px solid rgba(255,255,255,0.05)' }}>
            View payments & dues
          </Link>
        </div>
      </div>

      <div style={{ marginTop: '2rem', display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
        {sellingPoints.map((point) => (
          <div key={point} className="panel" style={{ padding: '1.25rem', borderRadius: 12 }}>
            <div style={{ fontWeight: 700, marginBottom: 8 }}>{point}</div>
            <p style={{ color: 'var(--muted)', margin: 0 }}>
              Ship quickly now, and expand to Dubai later with Stripe + Arabic/English support.
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
