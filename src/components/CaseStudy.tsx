import { ArrowUpRight } from 'lucide-react'
import type {
  DetailBlock,
  Project,
  ProjectSection,
} from '../data/projects'

const landscapeImages = new Set([
  'OwNk38H3R0k1UyOdcVyjBmwIZY.png',
  'QctJ680G2B2mWhXkEXXOueqH5g.png',
  'clkmmtQyQ0SZ3e3OwbjdKPIqtQ.png',
  '1OhRXxa6iraS1jxdzrBYHeQnJg.png',
  'zwZmn8zX9wVO3UxjXc6Zg63V5pg.png',
])
const portraitImages = new Set([
  'nay3wzTk6el8uhqZuOTpSR8fk.png',
  'F5UiaVLRAlsiHSrk83HiIDP3s.png',
  '8bTWtuqojoTszViMd0EF66T7ag.png',
  'fMc5Ki4AZ34RmanBpkADjBm5s.png',
  'Asony1CA4Uu9UAG8HYf9rBKxoY.png',
  'vsFWcBdvXLiLFlaNxk95tvUyQc.png',
  'Cyl9oi5qn9o1o8jwOqc70HE5yg.png',
  'ZkJJsh5xt8l4lzF58fHspHQ0VQ.png',
  'pCmPgztoe3ScxzGhLkdtmOrisU.webp',
  'Psuckh6qukpkHOPxehqQbcCfZsU.webp',
  'AEEjFmHW0jkHI3sDXQf7THOHo.png',
  'bCIK6TuzHlnSN7lwojELD8Dh5w.webp',
  'RTtuoFwP7mvGtTYls9fvDqUqHg.webp',
])
const tallImages = new Set([
  'FWjbvkmE8WwrmgHYYeKlAV4y2Y.png',
  'VtNFFvNWPmXaDmEv5R58Gl0rJ0.png',
])

function imageDimensions(src: string) {
  const file = src.split('/').pop() ?? ''
  if (landscapeImages.has(file)) return { width: 3200, height: 1800 }
  if (file === '6ycHAYMEob3dghXqhWK69CxLG0.png') {
    return { width: 1600, height: 2000 }
  }
  if (file === 'GoM6C2otPOiIov0Y1Ag0ffLPoo.webp') {
    return { width: 780, height: 1068 }
  }
  if (portraitImages.has(file)) return { width: 780, height: 1688 }
  if (tallImages.has(file)) return { width: 1600, height: 2000 }
  if (file === '3MYdsCnOpuRukkyu8T4G91SWEI.png' ||
    file === 'lLk1wGS0K12rJHPELgFcCao1j9I.png' ||
    file === '89Q1SbDh9VKXAMa9u0EMx9mAoZ0.png' ||
    file === 'VZ9QjWnASDW5B7gABMu9Zoe3I.png' ||
    file === 'HCddpB75y6DqSHbLo3GINPrYuio.png') {
    return { width: 3200, height: 2400 }
  }
  return { width: 2400, height: 1800 }
}

function Paragraph({ text }: { text: string }) {
  return <p className="case-paragraph">{text}</p>
}

function Detail({ block }: { block: DetailBlock }) {
  switch (block.type) {
    case 'paragraph':
      return <Paragraph text={block.text} />
    case 'list':
      return (
        <div className="detail-list">
          {block.title && <h3>{block.title}</h3>}
          <ul>
            {block.items.map((item) => (
              <li key={item}>{item.replace(/^•\s*/, '')}</li>
            ))}
          </ul>
        </div>
      )
    case 'stats':
      return (
        <div className="stats-grid">
          {block.items.map((item) => (
            <div className="stat-card" key={item.value}>
              <strong>{item.value}</strong>
              <p>{item.label}</p>
            </div>
          ))}
        </div>
      )
    case 'cards':
      return (
        <div className="insight-grid">
          {block.items.map((item) => (
            <article className="insight-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      )
    case 'quotes':
      return (
        <div className="quote-list">
          {block.items.map((item) => (
            <blockquote key={item.href}>
              <p>{item.quote}</p>
              <a href={item.href} target="_blank" rel="noreferrer">
                {item.label}
              </a>
            </blockquote>
          ))}
        </div>
      )
    case 'compare':
      return (
        <div className="compare-grid">
          {block.items.map((item) => (
            <article className="compare-card" key={item.title}>
              <h3>{item.title}</h3>
              {item.subtitle && <p className="compare-subtitle">{item.subtitle}</p>}
              <ul>
                {item.points.map((point) => (
                  <li key={point}>{point.replace(/^•\s*/, '')}</li>
                ))}
              </ul>
              {item.note && <p className="compare-note">{item.note}</p>}
            </article>
          ))}
        </div>
      )
    case 'decision':
      return (
        <article className="decision-row">
          <div className="decision-copy">
            <p className="eyebrow">{block.number}</p>
            <h3>{block.title}</h3>
            <p>{block.text}</p>
          </div>
          <img
            className="decision-image"
            src={block.image}
            alt={block.alt}
            loading="lazy"
            {...imageDimensions(block.image)}
          />
        </article>
      )
    case 'gallery':
      return (
        <div className={`visual-gallery visual-gallery-${block.images.length}`}>
          {block.images.map((item) => (
            <figure key={item.src}>
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                {...imageDimensions(item.src)}
              />
            </figure>
          ))}
        </div>
      )
    case 'callout':
      return (
        <div className="text-callout">
          <h3>{block.title}</h3>
          <p>{block.text}</p>
        </div>
      )
    case 'references':
      return (
        <ol className="reference-list">
          {block.items.map((item) => (
            <li key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <a href={item.href} target="_blank" rel="noreferrer">
                {item.linkText} <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ol>
      )
  }
}

function Section({
  section,
  project,
}: {
  section: ProjectSection
  project: Project
}) {
  return (
    <section className={`case-section${section.title === 'Key design decisions' ? ' case-section-wide' : ''}`}>
      <div className="section-heading">
        <p className="section-number">{section.number}</p>
        <h2>{section.title}</h2>
        {section.intro && <p className="section-intro">{section.intro}</p>}
      </div>
      <div className="section-content">
        {section.blocks.map((block, index) => (
          <Detail block={block} key={`${section.number}-${block.type}-${index}`} />
        ))}
        {section.title === 'Final solution' && (
          <div className="prototype-links">
            <a href={project.prototype} target="_blank" rel="noreferrer">
              View Interactive Prototype <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <a href={project.prototype} target="_blank" rel="noreferrer">
              Prototype link
            </a>
          </div>
        )}
      </div>
    </section>
  )
}

export function CaseStudy({ project }: { project: Project }) {
  return (
    <main className="case-study">
      <header className="case-hero page-width">
        <p className="eyebrow">{project.eyebrow}</p>
        <h1>{project.headline}</h1>
        <p className="case-overview">{project.overview}</p>
        <dl className="project-meta">
          <div>
            <dt>ROLE</dt>
            <dd>{project.role}</dd>
          </div>
          <div>
            <dt>PROJECT TYPE</dt>
            <dd>{project.type}</dd>
          </div>
          <div>
            <dt>TIMELINE</dt>
            <dd>{project.timeline}</dd>
          </div>
          <div>
            <dt>TOOLS</dt>
            <dd>{project.tools}</dd>
          </div>
        </dl>
        <img
          className="case-cover"
          src={project.cover}
          alt={`${project.title} project cover`}
          {...imageDimensions(project.cover)}
        />
      </header>
      <div className="case-content">
        {project.sections.map((section) => (
          <Section key={section.number} section={section} project={project} />
        ))}
      </div>
    </main>
  )
}
