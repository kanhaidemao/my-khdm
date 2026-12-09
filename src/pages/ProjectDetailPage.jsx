import { useEffect, useRef } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import gsap from 'gsap'
import { getProjectBySlug } from '../data/portfolio'
import { TransitionLink } from '../components/RouteTransition'
import './ProjectDetailPage.css'

export default function ProjectDetailPage() {
  const { slug } = useParams()
  const project = getProjectBySlug(slug)
  const rootRef = useRef(null)

  useEffect(() => {
    if (!project || !rootRef.current) return undefined
    const ctx = gsap.context(() => {
      gsap.set(
        ['.project-hero-copy > *', '.project-hero-media', '.project-intro, .project-duty, .project-gallery, .project-pager'],
        { autoAlpha: 0 }
      )
      gsap.fromTo(
        '.project-hero-copy > *',
        { y: 24, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.65, stagger: 0.06, ease: 'power3.out', delay: 0.05 }
      )
      gsap.fromTo(
        '.project-hero-media',
        { y: 28, autoAlpha: 0, scale: 0.98 },
        { y: 0, autoAlpha: 1, scale: 1, duration: 0.75, ease: 'power3.out', delay: 0.12 }
      )
      gsap.fromTo(
        '.project-intro, .project-duty, .project-gallery, .project-pager',
        { y: 30, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.6, stagger: 0.1, ease: 'power2.out', delay: 0.28 }
      )
    }, rootRef)
    return () => ctx.revert()
  }, [project])

  if (!project) {
    return <Navigate to="/" replace />
  }

  const gallery = project.gallery?.length ? project.gallery : [project.image]
  const siblings = project.siblings || null
  const currentIndex = siblings ? siblings.findIndex((p) => p.slug === project.slug) : -1
  const prev = currentIndex > 0 ? siblings[currentIndex - 1] : null
  const next =
    siblings && currentIndex >= 0 && currentIndex < siblings.length - 1
      ? siblings[currentIndex + 1]
      : null
  const backTo = project.seriesSlug ? `/series/${project.seriesSlug}` : '/#work'
  const backLabel = project.seriesName ? `← 返回 ${project.seriesName}` : '← 返回作品'

  return (
    <div
      ref={rootRef}
      className={`project-page${project.portrait ? ' project-page--portrait' : ''}`}
      style={{ '--project-accent': project.accent }}
    >
      <header className="project-topbar">
        <Link to="/" className="project-brand">
          作品集
        </Link>
        <TransitionLink
          to={backTo}
          className="project-back"
          meta={{
            title: project.seriesName || '作品集',
            subtitle: '返回',
            accent: project.accent,
            image: project.image
          }}
        >
          {backLabel}
        </TransitionLink>
      </header>

      <section className="project-hero">
        <div className="project-hero-copy">
          <div className="project-kicker">
            <span>{project.num}</span>
            <span className="project-kicker-dot" />
            <span>{project.year}</span>
          </div>
          {project.seriesName && <p className="project-series-name">{project.seriesName}</p>}
          <h1>{project.name}</h1>
          <p className="project-tags">{project.tags}</p>
          {project.summary && <p className="project-summary">{project.summary}</p>}
          <p className="project-desc">{project.description}</p>

          <dl className="project-meta">
            <div>
              <dt>角色</dt>
              <dd>{project.role}</dd>
            </div>
            <div>
              <dt>年份</dt>
              <dd>{project.year}</dd>
            </div>
          </dl>

          <div className="project-actions">
            {project.demoUrl && (
              <a
                className="project-btn project-btn--primary"
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                访问项目
                <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>

          {project.demoUrl && (
            <div className="project-links">
              <div className="project-link-row">
                <span>在线地址</span>
                <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                  {project.demoUrl}
                </a>
              </div>
            </div>
          )}
        </div>

        <div className="project-hero-media">
          <img src={gallery[0]} alt={project.name} />
          <div className="project-hero-glow" aria-hidden="true" />
        </div>
      </section>

      {project.highlights?.length > 0 && (
        <section className="project-intro">
          <div className="project-gallery-head">
            <h2>项目介绍</h2>
            <p>核心能力与业务价值</p>
          </div>
          <div className="project-highlights">
            {project.highlights.map((item, index) => (
              <article key={item.title} className="project-highlight">
                <div className="project-highlight-index">{String(index + 1).padStart(2, '0')}</div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      {project.responsibilities?.length > 0 && (
        <section className="project-duty">
          <div className="project-gallery-head">
            <h2>我的负责</h2>
            <p>前端职责与落地内容</p>
          </div>
          <ol className="project-duty-list">
            {project.responsibilities.map((item, index) => (
              <li key={item.title} className="project-duty-item">
                <div className="project-duty-index">{String(index + 1).padStart(2, '0')}</div>
                <div className="project-duty-body">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      )}

      <section className="project-gallery">
        <div className="project-gallery-head">
          <h2>项目图集</h2>
          <p>界面与关键画面</p>
        </div>
        <div className={`project-gallery-grid${project.portrait ? ' project-gallery-grid--portrait' : ''}`}>
          {gallery.map((src, i) => (
            <figure
              key={src}
              className={`project-shot${i === 0 && !project.portrait ? ' project-shot--wide' : ''}`}
            >
              <img src={src} alt={`${project.name} 截图 ${i + 1}`} loading="lazy" />
            </figure>
          ))}
        </div>
      </section>

      <nav className="project-pager" aria-label="相邻项目">
        {prev ? (
          <TransitionLink
            to={`/project/${prev.slug}`}
            className="project-pager-link"
            meta={{
              title: prev.name,
              subtitle: '上一个项目',
              accent: prev.accent || project.accent,
              image: prev.image
            }}
          >
            <span>上一个</span>
            <strong>{prev.name}</strong>
          </TransitionLink>
        ) : (
          <span />
        )}
        {next ? (
          <TransitionLink
            to={`/project/${next.slug}`}
            className="project-pager-link project-pager-link--next"
            meta={{
              title: next.name,
              subtitle: '下一个项目',
              accent: next.accent || project.accent,
              image: next.image
            }}
          >
            <span>下一个</span>
            <strong>{next.name}</strong>
          </TransitionLink>
        ) : (
          <span />
        )}
      </nav>
    </div>
  )
}
