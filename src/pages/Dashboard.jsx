import { Link } from 'react-router-dom'
import AppBar from '../components/AppBar.jsx'
import { TableV2 } from '../components/TableV2.jsx'
import styles from './Dashboard.module.css'

const tableStuff = {
  headers: ['Customer', 'Plan', 'MRR', 'Status'],
  dataRows: [
    { cells: ['Northwind LLC', 'Enterprise', '$4,200', 'Active'] },
    { cells: ['Contoso', 'Pro', '$890', 'Active'] },
    { cells: ['Fabrikam', 'Starter', '$120', 'At risk'] },
    { cells: ['Adventure Co', 'Pro', '$650', 'Active'] },
    { cells: ['Tailspin Toys', 'Enterprise', '$12,400', 'Active'] },
  ],
}

const statCards = [
  { label: 'Users', supporting: '+3.2% vs last week', mediaLabel: 'SYSTEM USERS', Icon: UsersIcon },
  { label: 'Revenue', supporting: 'MTD', mediaLabel: null, Icon: RevenueIcon },
  { label: 'Tickets', supporting: 'SLA 94%', mediaLabel: null, Icon: TicketsIcon },
  { label: 'Uptime', supporting: '30d rolling', mediaLabel: 'UPTIME', Icon: UptimeIcon },
]

function UsersIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="9" cy="8" r="3" />
      <path d="M3 20c0-3 3-5 6-5s6 2 6 5" />
      <circle cx="17" cy="9" r="2.5" />
      <path d="M15 20c0-2.2 1.8-4 4-4" />
    </svg>
  )
}

function RevenueIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v10M14.5 9.5c0-1-1-1.8-2.5-1.8s-2.5.8-2.5 1.8c0 2.6 5 1.2 5 3.8 0 1-1 1.7-2.5 1.7s-2.5-.7-2.5-1.7" />
    </svg>
  )
}

function TicketsIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="7" width="18" height="10" rx="2" />
      <path d="M9 7v10M15 7v10" strokeDasharray="2 2" />
    </svg>
  )
}

function UptimeIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 16l5-5 4 4 7-8" />
      <path d="M15 6h5v5" />
    </svg>
  )
}

export default function Dashboard() {
  return (
    <div className={styles.pageWrap}>
      <AppBar title="Acme" />

      <main className={styles.mainArea}>
        <h1 className={styles.sectionTitle}>Overview</h1>
        <p className="mt-2 text-sm text-[#49454F]">Last updated 2 minutes ago · internal only</p>

        <div className={styles.otherFlows}>
          <Link to="/billing" className={styles.otherFlowsLink}>
            Billing
          </Link>
          <span className={styles.otherFlowsDot}>·</span>
          <Link to="/team" className={styles.otherFlowsLink}>
            Team
          </Link>
          <span className={styles.otherFlowsDot}>·</span>
          <Link to="/integrations" className={styles.otherFlowsLink}>
            Integrations
          </Link>
        </div>

        <div className={styles.gridStats}>
          {statCards.map(({ label, supporting, mediaLabel, Icon }) => (
            <div key={label} className={styles.statCard}>
              <div className={styles.statCardHeader}>
                <div className={styles.statCardAvatar}>A</div>
                <div>
                  <p className={styles.statCardHeadline}>{label}</p>
                  <p className={styles.statCardSupporting}>{supporting}</p>
                </div>
              </div>

              <div className={styles.statCardMedia}>
                <Icon />
                {mediaLabel && <span className={styles.statCardMediaLabel}>{mediaLabel}</span>}
              </div>

              <div className={styles.statCardBody}>
                <p className={styles.statCardBodyTitle}>Title</p>
                <p className={styles.statCardBodySubtitle}>Subtitle</p>
                <p className={styles.statCardBodyText}>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
                </p>
              </div>

              <div className={styles.statCardActions}>
                <button type="button" className={styles.primaryPillButton} onClick={() => {}}>
                  Primary
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.cardPanel}>
          <h2 className="m-0 text-[16px] font-medium text-[#1D1B20]">Recent accounts</h2>
          <p className="mb-0 mt-2 text-[14px] text-[#49454F]">Hardcoded preview data - do not use in prod</p>
          <TableV2 headers={tableStuff.headers} dataRows={tableStuff.dataRows} />
        </div>
      </main>
    </div>
  )
}
