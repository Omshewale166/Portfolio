import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PROJECTS } from '../../../lib/projects'

export function generateStaticParams() {
  return PROJECTS.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const project = PROJECTS.find((item) => item.slug === slug)
  if (!project) return { title: 'Project not found | Om Shewale' }
  return {
    title: `${project.title} | Om Shewale`,
    description: project.description,
  }
}

export default async function ProjectPage({ params }) {
  const { slug } = await params
  const project = PROJECTS.find((item) => item.slug === slug)
  if (!project) notFound()

  return (
    <main className="project-detail-page">
      <section className="project-detail">
        <Link className="project-back" href="/#projects">â† Back to projects</Link>
        <div className="project-detail-header">
          <div>
            <p className="eyebrow"><span>{project.number}</span> / {project.kind}</p>
            <h1>{project.title}</h1>
            <p className="project-detail-summary">{project.description}</p>
            <div className="project-detail-actions">
              {project.demo && <a className="btn" href={project.demo} target="_blank" rel="noopener noreferrer">Open live demo <span aria-hidden="true">↗</span></a>}
              <a className="btn" href={project.repository} target="_blank" rel="noopener noreferrer">Open GitHub repository <span aria-hidden="true">â†—</span></a>
              <Link className="btn gh" href="/#projects">All projects</Link>
            </div>
          </div>
          <div className={`project-detail-art project-detail-art--${project.visual}`} aria-hidden="true">
            <span>{project.number}</span>
            <i className="project-detail-orbit" />
          </div>
        </div>

        <div className="project-detail-grid">
          <section className="card project-detail-section">
            <p className="project-section-label">Overview</p>
            <h2>What it does</h2>
            <p>{project.overview}</p>
            {project.note && <p className="project-detail-note">{project.note}</p>}
          </section>
          <section className="card project-detail-section">
            <p className="project-section-label">Capabilities</p>
            <h2>Highlights</h2>
            <ul>{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
          </section>
          <section className="card project-detail-section project-stack-section">
            <p className="project-section-label">Implementation</p>
            <h2>Built with</h2>
            <div className="tunnel-tags">{project.stack.map((item) => <span className="chip" key={item}>{item}</span>)}</div>
          </section>
          <a className="card project-repo-card" href={project.repository} target="_blank" rel="noopener noreferrer">
            <span className="project-section-label">Source code</span>
            <strong>View the repository on GitHub <span aria-hidden="true">â†—</span></strong>
            <span className="project-repo-url">{project.repository.replace('https://', '')}</span>
          </a>
        </div>
      </section>
    </main>
  )
}

