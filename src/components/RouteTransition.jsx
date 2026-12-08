import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import gsap from 'gsap'
import './RouteTransition.css'

const TransitionContext = createContext(null)

export function useRouteTransition() {
  const ctx = useContext(TransitionContext)
  if (!ctx) {
    throw new Error('useRouteTransition must be used within RouteTransitionProvider')
  }
  return ctx
}

function wait(ms) {
  return new Promise((resolve) => window.setTimeout(resolve, ms))
}

export function RouteTransitionProvider({ children }) {
  const navigate = useNavigate()
  const busyRef = useRef(false)
  const overlayRef = useRef(null)
  const [meta, setMeta] = useState(null)

  const navigateSoft = useCallback(
    async (to, nextMeta = {}) => {
      if (!to || busyRef.current) return
      if (typeof to === 'string' && to.startsWith('http')) {
        window.open(to, '_blank', 'noopener,noreferrer')
        return
      }

      const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches
      if (reduceMotion) {
        navigate(to)
        return
      }

      busyRef.current = true
      setMeta({
        title: nextMeta.title || '',
        subtitle: nextMeta.subtitle || '',
        accent: nextMeta.accent || '#ff5722',
        image: nextMeta.image || ''
      })

      // 等 overlay 挂载
      await wait(30)
      const root = overlayRef.current
      if (!root) {
        navigate(to)
        busyRef.current = false
        setMeta(null)
        return
      }

      const tl = gsap.timeline()
      await tl
        .set(root, { autoAlpha: 1, pointerEvents: 'auto' })
        .fromTo(
          root.querySelector('.route-veil'),
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: 0.35, ease: 'power2.out' },
          0
        )
        .fromTo(
          root.querySelector('.route-panel'),
          { yPercent: 18, autoAlpha: 0, scale: 0.98 },
          { yPercent: 0, autoAlpha: 1, scale: 1, duration: 0.55, ease: 'power3.out' },
          0.05
        )
        .fromTo(
          root.querySelector('.route-copy'),
          { y: 24, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.45, ease: 'power2.out' },
          0.18
        )

      navigate(to)
      await wait(120)

      await gsap
        .timeline()
        .to(root.querySelector('.route-copy'), {
          y: -16,
          autoAlpha: 0,
          duration: 0.28,
          ease: 'power2.in'
        })
        .to(
          root.querySelector('.route-panel'),
          { yPercent: -10, autoAlpha: 0, duration: 0.45, ease: 'power2.inOut' },
          0.05
        )
        .to(
          root.querySelector('.route-veil'),
          { autoAlpha: 0, duration: 0.35, ease: 'power2.inOut' },
          0.12
        )

      gsap.set(root, { autoAlpha: 0, pointerEvents: 'none' })
      setMeta(null)
      busyRef.current = false
    },
    [navigate]
  )

  const value = useMemo(() => ({ navigateSoft, busy: busyRef }), [navigateSoft])

  return (
    <TransitionContext.Provider value={value}>
      {children}
      <div
        ref={overlayRef}
        className="route-transition"
        style={{
          '--route-accent': meta?.accent || '#ff5722',
          visibility: meta ? 'visible' : 'hidden'
        }}
        aria-hidden={!meta}
      >
        <div className="route-veil" />
        <div className="route-panel">
          {meta?.image ? (
            <img className="route-thumb" src={meta.image} alt="" />
          ) : (
            <div className="route-thumb route-thumb--empty" />
          )}
          <div className="route-shade" />
          <div className="route-copy">
            {meta?.subtitle ? <p className="route-subtitle">{meta.subtitle}</p> : null}
            <h2 className="route-title">{meta?.title}</h2>
            <p className="route-hint">正在进入</p>
          </div>
        </div>
      </div>
    </TransitionContext.Provider>
  )
}

export function TransitionLink({ to, meta, className, style, children, onClick, ...rest }) {
  const { navigateSoft } = useRouteTransition()

  return (
    <a
      {...rest}
      href={typeof to === 'string' ? to : '#'}
      className={className}
      style={style}
      onClick={(e) => {
        onClick?.(e)
        if (e.defaultPrevented) return
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
        e.preventDefault()
        navigateSoft(to, meta)
      }}
    >
      {children}
    </a>
  )
}
