// Footer component
// Displays brand, quick links, contact information and social icons.
// External links and contact details are read from environment variables
// (`NEXT_PUBLIC_*`) so you can keep private URLs out of source control.
import Link from 'next/link'
import styles from '../styles/Footer.module.css'

// Read public environment variables with sensible fallbacks. These values
// can be configured in a local `.env.local` file (ignored by git).
const GITHUB = process.env.NEXT_PUBLIC_GITHUB_URL || '#'
const LINKEDIN = process.env.NEXT_PUBLIC_LINKEDIN_URL || '#'
const EMAIL = process.env.NEXT_PUBLIC_EMAIL || 'mohamed-amine.lhioui@gmail.com'
const PHONE = process.env.NEXT_PUBLIC_PHONE || ''

// ExternalLink helper: renders an anchor when href is provided, otherwise
// shows a visually disabled placeholder. This avoids rendering broken links
// when env vars are not configured.
function ExternalLink({ href, label, children }){
  if (!href || href === '#') return <span className={styles.disabled}>{children}</span>
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
      {children}
    </a>
  )
}

export default function Footer(){
  // Year is computed dynamically so the footer stays up-to-date.
  const year = new Date().getFullYear()
  return (
    <footer className={styles.footer} role="contentinfo">
      <div className={styles.container}>
        {/* Brand block: name and short tagline */}
        <div className={styles.brand}>
          <h3 className={styles.title}>Mon Portfolio</h3>
          <p className={styles.tag}>Interfaces performantes, accessibles et maintenables.</p>
        </div>

        {/* Quick internal links using Next.js Link for client-side routing */}
        <nav className={styles.quickLinks} aria-label="Liens rapides">
          <h4>Liens</h4>
          <ul>
            <li><Link href="/">Accueil</Link></li>
            <li><Link href="/about">À propos</Link></li>
            <li><Link href="/projects">Projets</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </nav>

        {/* Contact details read from env variables. Email is always shown as a mailto link. */}
        <div className={styles.contact}>
          <h4>Contact</h4>
          <p><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
          {PHONE && <p>{PHONE}</p>}
        </div>

        {/* Social icons: use ExternalLink helper to avoid exposing empty links */}
        <div className={styles.social}>
          <h4>Suivez-moi</h4>
          <div className={styles.icons}>
            <ExternalLink href={GITHUB} label="GitHub">
              {/* GitHub SVG icon */}
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M12 .5C5.73.5.75 5.48.75 11.75c0 4.98 3.22 9.2 7.69 10.69.56.1.77-.24.77-.54 0-.27-.01-1-.02-1.96-3.13.68-3.79-1.51-3.79-1.51-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 .17 1.54-.74 1.54-.74.99-1.7 2.6-1.21 3.24-.93.1-.73.39-1.21.71-1.49-2.5-.28-5.12-1.25-5.12-5.58 0-1.23.44-2.24 1.16-3.03-.12-.28-.5-1.4.11-2.92 0 0 .95-.3 3.12 1.16.9-.25 1.86-.37 2.82-.38.96.01 1.92.13 2.82.38 2.17-1.46 3.12-1.16 3.12-1.16.61 1.52.23 2.64.12 2.92.72.79 1.15 1.8 1.15 3.03 0 4.34-2.63 5.3-5.13 5.58.4.35.76 1.05.76 2.12 0 1.53-.01 2.77-.01 3.14 0 .3.2.65.78.54C19.03 21 22.25 16.73 22.25 11.75 22.25 5.48 17.27.5 12 .5z"/></svg>
            </ExternalLink>
            <ExternalLink href={LINKEDIN} label="LinkedIn">
              {/* LinkedIn SVG icon */}
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M4.98 3.5C3.88 3.5 3 4.38 3 5.48c0 1.1.88 1.98 1.98 1.98 1.1 0 1.98-.88 1.98-1.98C6.96 4.38 6.08 3.5 4.98 3.5zM3.5 8.5H6.5V21H3.5zM9.5 8.5h2.84v1.64h.04c.4-.76 1.38-1.64 2.85-1.64C19.43 8.5 21 10 21 13.23V21h-3V13.99c0-1.64-.03-3.76-2.29-3.76-2.29 0-2.64 1.79-2.64 3.64V21h-3V8.5z"/></svg>
            </ExternalLink>
          </div>
        </div>
      </div>

      <div className={styles.bottom}>
        <small>© {year} Mon Portfolio — Tous droits réservés.</small>
      </div>
    </footer>
  )
}
