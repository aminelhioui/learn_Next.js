// Contact page
// Simple contact form demo. In a real app you would wire the form to an
// API route or external service (e.g., Netlify Forms, Formspree, or your own
// serverless function) to send emails or persist messages.
import styles from '../styles/Home.module.css'

export default function Contact() {
  return (
    <div className={styles.container}>
      <h1>Contact</h1>

      {/* Email link for quick contact. Replace the address with your real email. */}
      <p>Vous pouvez me joindre via <a href="mailto:prenom.nom@example.com">mohamed_amine.lhioui@gmail.com</a>.</p>

      {/*
        Basic form for collecting name and message. The onSubmit currently
        prevents default to avoid navigation; replace this with a handler
        that POSTs to an API route or third-party service for production.
      */}
      <form className={styles.form} onSubmit={(e)=>e.preventDefault()}>
        <label>
          Nom
          <input type="text" name="name" />
        </label>
        <label>
          Message
          <textarea name="message" rows={5}></textarea>
        </label>
        <button type="submit">Envoyer</button>
      </form>
    </div>
  )
}
