// ProjectCard
// Presents an individual project with a thumbnail, title, description
// and an external link. The component focuses on presentation; data is
// supplied by the page that maps project objects to cards.
import Image from 'next/image'
import styles from '../styles/Projects.module.css'

export default function ProjectCard({ project }){
  return (
    <article className={styles.card}>
      {/*
        Thumbnail container: we use next/image in `fill` mode so the image
        responsively fills the parent container. The CSS enforces an
        aspect-ratio (e.g. 16:9) so all thumbnails have consistent size.
      */}
      <div className={styles.thumb}>
        <Image src={project.image} alt={project.title} fill style={{ objectFit: 'cover' }} />
      </div>

      {/* Project meta */}
      <h3>{project.title}</h3>
      <p>{project.description}</p>

      {/* External link to the live project (opens in a new tab). */}
      <p><a href={project.url} target="_blank" rel="noreferrer">Voir le projet</a></p>
    </article>
  )
}
