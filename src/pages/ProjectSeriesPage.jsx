import { useEffect, useRef } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import gsap from 'gsap'
import { getSeriesBySlug } from '../data/portfolio'
import { TransitionLink } from '../components/RouteTransition'
import './ProjectSeriesPage.css'

export default function ProjectSeriesPage() {
  const { slug } = useParams()
  const series = getSeriesBySlug(slug)
  const rootRef = useRef(null)

  useEffect(() => {
    if (!series || !rootRef.current) return undefined
    const ctx = gsap.context(() => {
      gsap.set(['.series-hero > *', '.series-list-head', '.series-card'], { autoAlpha: 0 })
      gsap.fromTo(
        '.series-hero > *',
        { y: 28, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.7, stagger: 0.08, ease: 'power3.out', delay: 0.05 }
      )
      gsap.fromTo(
        '.series-list-head',
        { y: 18, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.55, ease: 'power2.out', delay: 0.22 }
      )
      gsap.fromTo(
        '.series-card',
        { y: 36, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.65,
          stagger: 0.1,
          ease: 'power3.out',
          delay: 0.3
        }
      )
    }, rootRef)
    return () => ctx.revert()
  }, [series])

  if (!series) {
    return <Navigate to="/" replace />
  }

  return (
    <div
      ref={rootRef}
      className={`series-page${series.portrait ? ' series-page--portrait' : ''}`}
      style={{ '--series-accent': series.accent }}
    >
      <header className="series-topbar">
        <Link to="/" className="series-brand">
          作品集
        </Link>
        <TransitionLink
          to="/#work"
          className="series-back"
          meta={{ title: '返回作品', subtitle: 'PORTFOLIO', accent: series.accent }}
        >
          ← 返回作品
        </TransitionLink>
      </header>

      <section className="series-hero">
        <div className="series-kicker">
          <span>{series.num}</span>
          <span className="series-kicker-dot" />
          <span>项目选择</span>
        </div>
        <h1>{series.name}</h1>
        <p className="series-tags">{series.tags}</p>
        {series.summary && <p className="series-summary">{series.summary}</p>}
        {series.description && <p className="series-desc">{series.description}</p>}
        {series.demoUrl && (
          <a
            className="series-demo"
            href={series.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            平台地址：{series.demoUrl}
          </a>
        )}
      </section>

      <section className="series-list">
        <div className="series-list-head">
          <h2>我做过的项目</h2>
          <p>选择一项查看详情</p>
        </div>

        <div className="series-grid">
          {series.works.map((work, index) => (
            <TransitionLink
              key={work.slug}
              to={`/project/${work.slug}`}
              className="series-card"
              style={{ '--card-accent': work.accent || series.accent }}
              meta={{
                title: work.name,
                subtitle: series.name,
                accent: work.accent || series.accent,
                image: work.image
              }}
            >
              <div className="series-card-media">
                <img src={work.image} alt={work.name} loading="lazy" />
              </div>
              <div className="series-card-body">
                <div className="series-card-index">{String(index + 1).padStart(2, '0')}</div>
                <h3>{work.name}</h3>
                <p className="series-card-tags">{work.tags}</p>
                <p className="series-card-summary">{work.summary || work.description}</p>
                <span className="series-card-cta">
                  查看详情
                  <span aria-hidden="true">→</span>
                </span>
              </div>
            </TransitionLink>
          ))}
        </div>
      </section>
    </div>
  )
}
