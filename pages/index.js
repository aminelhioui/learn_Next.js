// Home page component - renders the hero section and a list of projects.
// This page demonstrates server-side rendering using `getServerSideProps`.
import fs from 'fs/promises'
import path from 'path'
import Image from 'next/image'
import styles from '../styles/Home.module.css'
import ProjectCard from '../components/ProjectCard'

export default function Home({ projects }) {
  // `projects` is provided by getServerSideProps below.
  return (
    <div className={styles.container}>
      {/* Hero section with profile image and short intro */}
      <section className={styles.hero}>
        <div className={styles.profile}>
          {/*
            Use a local image for reliability and performance (served from /public).
            The Image component automatically optimizes images in production.
          */}
          <Image
            src="/images/amine.jpg"
            alt="Photo d'Amine"
            width={140}
            height={140}
            className={styles.avatar}
          />
        </div>
        <h1>Bonjour — je suis Développeur·se Front-end</h1>
        <p>Je construis des interfaces web modernes avec React et Next.js.</p>
      </section>

      {/* Projects section: render a grid of ProjectCard components */}
      <section className={styles.projects}>
        <h2>Projets récents</h2>
        <div className={styles.grid}>
          {projects.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      </section>
    </div>
  )
}

/**
 * getServerSideProps
 * ------------------
 * This function runs on the server at every request and provides props
 * to the Home page. It's used here to read a local JSON file with
 * the list of projects (simulating a server data fetch).
 */
export async function getServerSideProps() {
  const dataPath = path.join(process.cwd(), 'data', 'projects.json')
  const json = await fs.readFile(dataPath, 'utf8')
  const projects = JSON.parse(json)

  // Return projects as props to the page
  return {
    props: { projects },
  }
}
