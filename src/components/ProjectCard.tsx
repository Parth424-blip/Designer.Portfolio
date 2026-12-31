import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Project } from '../data/projects'

type Props = { project: Project; index: number }

export function ProjectCard({ project, index }: Props) {
  return (
    <Link
      className="project-card"
      to={`/work/${project.slug}`}
      aria-label={`${project.cardTitle} — view project`}
    >
      <div className="project-card-image">
        <img src={project.cardCover} alt={`${project.cardTitle} project cover`} />
      </div>
      <div className="project-card-copy">
        <div className="project-card-title">
          <span className="project-card-index">{String(index).padStart(2, '0')}</span>
          <h3>{project.cardTitle}</h3>
          <ArrowUpRight size={21} strokeWidth={1.4} aria-hidden="true" />
        </div>
        <p>{project.summary}</p>
        <ul className="project-tags" aria-label="Project categories">
          {project.categories.map((category) => (
            <li key={category}>{category}</li>
          ))}
        </ul>
      </div>
    </Link>
  )
}
