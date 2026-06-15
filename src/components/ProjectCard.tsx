import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import type { ProjectProfile } from '../types/content'

type ProjectCardProps = {
  project: ProjectProfile
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="project-media-card card interactive-card">
      <img src={project.image.src} alt={project.image.alt} loading="lazy" />
      <div className="project-media-card__body">
        <div className="project-card__meta">
          <span className="pill">{project.type}</span>
          <span>{project.location}</span>
        </div>
        <h3>{project.name}</h3>
        <p>{project.summary}</p>
        <ul className="inline-list">
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <Link to="/projects/buildability-case-study" className="text-link">
          View case study structure <ArrowRight size={16} />
        </Link>
      </div>
    </article>
  )
}
