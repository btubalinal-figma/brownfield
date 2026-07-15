import { Link } from 'react-router-dom'
import AppBar from '../components/AppBar.jsx'
import { TableV2 } from '../components/TableV2.jsx'

const invoiceRows = {
  headers: ['Invoice', 'Customer', 'Amount', 'Status'],
  dataRows: [
    { cells: ['INV-2401', 'Northwind LLC', '$4,200', 'Paid'] },
    { cells: ['INV-2402', 'Contoso', '$890', 'Paid'] },
    { cells: ['INV-2403', 'Fabrikam', '$120', 'Overdue'] },
  ],
}

export default function BillingInvoices() {
  return (
    <div className="min-h-screen bg-[#FEF7FF]">
      <AppBar
        title="Billing & invoices"
        subtitle="Finance flow - split charges by team or push totals to your ERP."
      />
      <div className="mx-auto max-w-3xl px-6 py-8">
        <p className="mb-4 text-sm">
          <Link to="/billing/aging" className="text-[14px] font-medium text-[#6750A4] no-underline hover:underline">
            Open AR aging report →
          </Link>
        </p>

        <div className="mb-4 rounded-xl border border-[#CAC4D0] bg-[#FEF7FF] p-5 shadow-[0px_1px_2px_0px_rgba(0,0,0,0.3),0px_1px_3px_1px_rgba(0,0,0,0.15)]">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-3">
            <span className="text-[16px] font-medium text-[#1D1B20]">Open invoices</span>
            <button
              type="button"
              onClick={() => {}}
              className="rounded-full bg-[#6750A4] px-6 py-3 text-[14px] font-medium text-white"
            >
              Record payment
            </button>
          </div>
          <TableV2 headers={invoiceRows.headers} dataRows={invoiceRows.dataRows} />
        </div>

        <p className="text-[12px] text-[#49454F]">
          Next:{' '}
          <Link to="/team" className="text-[14px] font-medium text-[#6750A4] no-underline hover:underline">
            assign cost centers by team
          </Link>
          {' · '}
          <Link to="/integrations" className="text-[14px] font-medium text-[#6750A4] no-underline hover:underline">
            connect QuickBooks
          </Link>
        </p>
      </div>
    </div>
  )
}
