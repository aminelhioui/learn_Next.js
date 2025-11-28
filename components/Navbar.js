// Navbar component
// Provides top-level navigation for the site. Uses Next.js `Link` to perform
// client-side transitions between pages (faster navigation without full reloads).
// Navbar component
// Provides top-level navigation for the site. Uses Next.js `Link` to perform
// client-side transitions between pages (faster navigation without full reloads).
import Link from 'next/link'
import Image from 'next/image'
import styles from '../styles/Navbar.module.css'

export default function Navbar(){
  return (
    // The `nav` element improves accessibility: screen readers recognize it as navigation.
    <nav className={styles.nav}>
      {/* Brand / home link with logo image */}
      <div className={styles.brand}>
        <Link href="/" className={styles.brandLink}>
          <Image src="/images/logo.svg" alt="Logo Portfolio" width={36} height={36} />
          <span className={styles.brandText}>Portfolio</span>
        </Link>
      </div>

      {/* List of page links. Keep these in the file-based routing order. */}
      <ul className={styles.links}>
        <li><Link href="/">Accueil</Link></li>
        <li><Link href="/about">À propos</Link></li>
        <li><Link href="/projects">Projets</Link></li>
        <li><Link href="/contact">Contact</Link></li>
      </ul>
    </nav>
  )
}
