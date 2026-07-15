import { Link, useNavigate } from 'react-router-dom'
import AppBar from '../components/AppBar.jsx'

const buckets = [
  { label: 'Current', amount: '$18,400', color: '#6750A4' },
  { label: '1-30 days', amount: '$3,200', color: '#625B71' },
  { label: '31-60 days', amount: '$890', color: '#7D5260' },
  { label: '61+ days', amount: '$120', color: '#B3261E' },
]

export default function BillingAgingReport() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-[#FEF7FF]">
      <AppBar title="Accounts receivable aging" subtitle="Snapshot only - not wired to a live ledger." />
      <div className="mx-auto max-w-xl px-6 py-8">
        <p className="mb-3 flex items-center gap-1.5 text-[14px] font-medium">
          <Link to="/billing" className="text-[#6750A4] no-underline hover:underline">
            Billing
          </Link>
          <span className="text-[#CAC4D0]">/</span>
          <span className="text-[#49454F]">Aging</span>
        </p>

        <h1 className="mb-2 text-[22px] font-normal text-[#1D1B20]">Accounts receivable aging</h1>
        <p className="mb-6 text-[14px] text-[#49454F]">Snapshot only - not wired to a live ledger.</p>

        <div className="flex flex-col gap-3">
          {buckets.map((b) => (
            <div
              key={b.label}
              className="flex items-center gap-4 rounded-2xl border border-[#CAC4D0] bg-[#FEF7FF] p-4 shadow-[0px_1px_2px_0px_rgba(0,0,0,0.3),0px_1px_3px_1px_rgba(0,0,0,0.15)]"
            >
              <span className="h-10 w-1 shrink-0" style={{ backgroundColor: b.color }} />
              <span className="flex flex-1 items-center justify-between text-[16px] font-medium text-[#1D1B20]">
                <span>{b.label}</span>
                <span>{b.amount}</span>
              </span>
            </div>
          ))}
        </div>

        <div className="mt-6">
          <button
            type="button"
            onClick={() => navigate('/billing')}
            className="rounded-full border border-[#6750A4] bg-transparent px-6 py-3 text-[14px] font-medium text-[#6750A4]"
          >
            ← Back to invoices
          </button>
        </div>
      </div>
    </div>
  )
}
