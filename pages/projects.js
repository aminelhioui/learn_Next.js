// Projects page
// Renders a grid of project cards. The page uses getStaticProps to load
// project metadata at build time from a local JSON file. This is suitable
// for portfolios where project data doesn't change on every request.
import ProjectCard from '../components/ProjectCard'
import styles from '../styles/Projects.module.css'

export default function Projects({ projects }) {
  return (
    <div className={styles.container}>
      <h1>Projets</h1>

      {/*
        The grid maps each project object to a ProjectCard component. Keep
        ProjectCard focused on presentation — data mapping is done here.
      */}
      <div className={styles.grid}>
        {projects.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </div>
    </div>
  )
}

// getStaticProps runs at build time to provide `projects` as props.
// If you need runtime updates, switch to getServerSideProps instead.
export async function getStaticProps() {
  const projects = await import('../data/projects.json')
  return { props: { projects: projects.default } }
}
