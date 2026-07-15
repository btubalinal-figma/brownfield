import styles from './AppBar.module.css'

function MenuIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  )
}

/** Material 3 "Small-centered" flat app bar, swapped in from the design system update. */
export default function AppBar({ title, subtitle }) {
  return (
    <header className={styles.appBar}>
      <button type="button" className={styles.iconButton} onClick={() => {}} aria-label="Menu">
        <MenuIcon />
      </button>
      <div className={styles.titleBlock}>
        <span className={styles.title}>{title}</span>
        {subtitle && <span className={styles.subtitle}>{subtitle}</span>}
      </div>
      <div className={styles.avatarPlaceholder} />
    </header>
  )
}
