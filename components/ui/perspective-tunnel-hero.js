import Link from 'next/link'
import { PROJECTS } from '../../lib/projects'

function ProjectVisual({ type }) {
  if (type === 'wave') {
    return <div className="tunnel-wave" aria-hidden="true">{Array.from({ length: 19 }, (_, i) => <i key={i} />)}</div>
  }

  if (type === 'radar') {
    return <div className="tunnel-radar" aria-hidden="true"><i /><i /><i /></div>
  }

  if (type === 'garden') {
    return (
      <svg className="tunnel-lungs garden-visual" viewBox="0 0 160 150" fill="none" aria-hidden="true">
        <path d="M80 130V68m0 36c-3-30-20-45-47-47 1 27 16 43 47 47Zm0-15c4-28 19-44 46-47-1 25-16 41-46 47Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M44 132h72m-62-10h52" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    )
  }

  return (
    <svg className="tunnel-lungs" viewBox="0 0 180 150" fill="none" aria-hidden="true">
      <path d="M88 18v38L68 74l-7 28c-3 13-16 20-28 13-12-7-17-24-12-43 5-20 18-42 31-45 11-3 18 5 19 19l17-14m4-14v38l20 18 7 28c3 13 16 20 28 13 12-7 17-24 12-43-5-20-18-42-31-45-11-3-18 5-19 19L92 46" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M90 54v72M90 70 70 87m20-17 20 17M90 88l-14 17m14-17 14 17" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="62" cy="92" r="3" fill="currentColor" /><circle cx="119" cy="83" r="3" fill="currentColor" /><circle cx="100" cy="111" r="2.5" fill="currentColor" />
    </svg>
  )
}

export default function PerspectiveTunnelHero() {
  return (
    <div className="tunnel-gallery rv" role="region" aria-label="Featured projects">
      <div className="tunnel-grid">
        {PROJECTS.map((project) => (
          <article className={`card tunnel-card project-card--${project.visual}`} id={project.id} key={project.id}>
            <div className="tunnel-preview">
              <span className="tunnel-index">{project.number} <i> / {String(PROJECTS.length).padStart(2, '0')}</i></span>
              <ProjectVisual type={project.visual} />
              <span className="tunnel-kind">{project.kind}</span>
            </div>
            <div className="tunnel-content">
              <span className="tag">{project.status}</span>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="tunnel-tags">{project.stack.slice(0, 4).map((tag) => <span className="chip" key={tag}>{tag}</span>)}</div>
              <div className="project-links">
                {project.demo && <a className="btn" href={project.demo} target="_blank" rel="noopener noreferrer">Live demo <span aria-hidden="true">↗</span></a>}
                <Link className="btn" href={`/projects/${project.slug}`}>Project details</Link>
                <a className="btn gh" href={project.repository} target="_blank" rel="noopener noreferrer">Repository <span aria-hidden="true">â†—</span></a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}

