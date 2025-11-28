// About page
// This file renders the "À propos" page which contains a short
// biography and an illustrative image. The layout uses a responsive grid
// and text is justified for improved readability.
import Image from 'next/image'
import styles from '../styles/Home.module.css'

export default function About() {
  return (
    <div className={styles.container}>
      <h1>À propos</h1>

      {/* Grid with image + text. On small screens the grid collapses to a single column. */}
      <div className={styles.aboutGrid}>
        <div className={styles.aboutImage}>
          {/*
            Illustrative image for the about page. We use next/image to get
            automatic optimization (responsive sizes, lazy loading in production).
            The `style` prop here applies a soft border radius for visual polish.
          */}
          <Image
            src="https://images.unsplash.com/photo-1605379399642-870262d3d051?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8ZGV2ZWxvcHBldXJ8ZW58MHx8MHx8fDA%3D"
            alt="Espace de travail développeur"
            width={700}
            height={420}
            style={{ borderRadius: 8 }}
          />
        </div>

        <div>
          {/* Each paragraph uses the aboutText class to enable justified text and good line-height. */}
          <p className={styles.aboutText}>
            Je suis un développeur passionné par la création d’expériences utilisateur fluides, intuitives et
            hautement performantes. Spécialisé dans les technologies modernes telles que JavaScript, TypeScript,
            React, Next.js et Node.js, j’accorde une importance particulière à la conception d’interfaces accessibles,
            élégantes et faciles à maintenir.
          </p>

          <p className={styles.aboutText}>
            Soucieux de la qualité du code, j’adopte les bonnes pratiques du développement moderne, notamment
            l’architecture propre, la réutilisabilité des composants et l’optimisation continue des performances.
          </p>

          <p className={styles.aboutText}>
            J’aime transformer des idées en produits concrets, fiables et évolutifs, tout en collaborant avec les
            équipes pour offrir des solutions innovantes et réellement centrées sur l’utilisateur. Mon objectif est
            de contribuer à des projets ambitieux où la technologie se met au service de l’expérience humaine.
          </p>
        </div>
      </div>
    </div>
  )
}
