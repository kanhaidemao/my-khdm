import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import './SplashIntro.css'

const VIDEO_SRC = '/splash.mp4'
const DURATION = 5.2

function EmberField() {
  const embers = Array.from({ length: 18 }, (_, i) => ({
    id: i,
    left: `${6 + ((i * 17) % 88)}%`,
    delay: `${(i % 9) * 0.28}s`,
    duration: `${3.2 + (i % 5) * 0.55}s`,
    size: 2 + (i % 4),
    drift: `${-20 + (i % 7) * 8}px`
  }))

  return (
    <div className="splash-embers" aria-hidden="true">
      {embers.map((e) => (
        <span
          key={e.id}
          className="splash-ember"
          style={{
            left: e.left,
            width: e.size,
            height: e.size,
            animationDelay: e.delay,
            animationDuration: e.duration,
            '--drift': e.drift
          }}
        />
      ))}
    </div>
  )
}

export default function SplashIntro({ onDone }) {
  const rootRef = useRef(null)
  const videoRef = useRef(null)
  const [mode, setMode] = useState('checking')
  const finished = useRef(false)

  const finish = () => {
    if (finished.current) return
    finished.current = true

    const root = rootRef.current
    if (!root) {
      onDone?.()
      return
    }

    const tl = gsap.timeline({
      onComplete: () => {
        document.body.style.overflow = ''
        onDone?.()
      }
    })

    // 先收起舞台，再左右拉开黑幕，露出主站
    tl.to(
      '.splash-stage, .splash-video, .splash-skip',
      { opacity: 0, duration: 0.4, ease: 'power2.inOut' },
      0
    )
      .to('.splash-panel--left', { xPercent: -102, duration: 0.9, ease: 'power3.inOut' }, 0.2)
      .to('.splash-panel--right', { xPercent: 102, duration: 0.9, ease: 'power3.inOut' }, 0.2)
  }

  useEffect(() => {
    document.body.style.overflow = 'hidden'

    const video = document.createElement('video')
    video.preload = 'auto'
    video.muted = true
    video.playsInline = true
    video.src = VIDEO_SRC

    let settled = false
    const settle = (next) => {
      if (settled) return
      settled = true
      setMode(next)
    }

    const onReady = () => settle('video')
    const onFail = () => settle('motion')

    video.addEventListener('loadeddata', onReady)
    video.addEventListener('canplay', onReady)
    video.addEventListener('error', onFail)
    const timer = window.setTimeout(() => settle('motion'), 900)

    return () => {
      window.clearTimeout(timer)
      video.removeEventListener('loadeddata', onReady)
      video.removeEventListener('canplay', onReady)
      video.removeEventListener('error', onFail)
      video.src = ''
      document.body.style.overflow = ''
    }
  }, [])

  useEffect(() => {
    if (mode !== 'video') return
    const el = videoRef.current
    if (!el) return

    const play = async () => {
      try {
        el.currentTime = 0
        await el.play()
      } catch {
        setMode('motion')
      }
    }
    play()

    const onEnded = () => finish()
    el.addEventListener('ended', onEnded)
    return () => el.removeEventListener('ended', onEnded)
  }, [mode])

  useEffect(() => {
    if (mode !== 'motion') return
    const root = rootRef.current
    if (!root) return

    const ctx = gsap.context(() => {
      gsap.set('.splash-word', { yPercent: 110, rotate: 4 })
      gsap.set('.splash-line', { scaleX: 0 })
      gsap.set('.splash-meta, .splash-sub, .splash-index, .splash-ring', { opacity: 0 })
      gsap.set('.splash-glow', { opacity: 0, scale: 0.7 })
      gsap.set('.splash-bar-fill', { scaleX: 0 })

      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        onComplete: finish
      })

      tl.to('.splash-glow', { opacity: 1, scale: 1, duration: 1.2, ease: 'power2.out' }, 0)
        .to('.splash-meta', { opacity: 1, y: 0, duration: 0.6 }, 0.25)
        .to('.splash-index', { opacity: 1, duration: 0.5 }, 0.35)
        .to(
          '.splash-word',
          {
            yPercent: 0,
            rotate: 0,
            duration: 1.05,
            stagger: 0.12,
            ease: 'power4.out'
          },
          0.45
        )
        .to('.splash-line', { scaleX: 1, duration: 0.85, ease: 'power2.inOut' }, 1.15)
        .to('.splash-sub', { opacity: 1, y: 0, duration: 0.7 }, 1.35)
        .to('.splash-ring', { opacity: 1, duration: 0.8 }, 1.2)
        .to(
          '.splash-bar-fill',
          { scaleX: 1, duration: DURATION - 1.4, ease: 'none' },
          0.5
        )
        .to('.splash-title', { letterSpacing: '0.08em', duration: 1.2, ease: 'power1.inOut' }, 2.2)
        .to(
          '.splash-stage',
          { scale: 1.04, filter: 'blur(6px)', opacity: 0.35, duration: 0.55, ease: 'power2.in' },
          DURATION - 0.85
        )
    }, root)

    return () => ctx.revert()
  }, [mode])

  if (mode === 'checking') {
    return (
      <div className="splash-intro splash-intro--boot" ref={rootRef} aria-hidden="true">
        <div className="splash-boot-mark" />
      </div>
    )
  }

  return (
    <div
      className={`splash-intro splash-intro--${mode}`}
      ref={rootRef}
      role="dialog"
      aria-label="开屏"
      aria-modal="true"
    >
      <div className="splash-panel splash-panel--left" />
      <div className="splash-panel splash-panel--right" />

      {mode === 'video' ? (
        <video
          ref={videoRef}
          className="splash-video"
          src={VIDEO_SRC}
          muted
          playsInline
          preload="auto"
        />
      ) : (
        <div className="splash-stage">
          <div className="splash-glow" aria-hidden="true" />
          <div className="splash-noise" aria-hidden="true" />
          <EmberField />
          <div className="splash-ring" aria-hidden="true" />

          <div className="splash-chrome">
            <div className="splash-meta">
              <span>PORTFOLIO</span>
              <span className="splash-meta-dot" />
              <span>FRONTEND</span>
            </div>
            <div className="splash-index">01 / INTRO</div>
          </div>

          <div className="splash-center">
            <h1 className="splash-title" aria-label="作品集">
              <span className="splash-word-mask">
                <span className="splash-word">作</span>
              </span>
              <span className="splash-word-mask">
                <span className="splash-word">品</span>
              </span>
              <span className="splash-word-mask">
                <span className="splash-word">集</span>
              </span>
            </h1>

            <div className="splash-line" />

            <p className="splash-sub">创造优雅且富有生命力的数字体验</p>
          </div>

          <div className="splash-bar" aria-hidden="true">
            <div className="splash-bar-fill" />
          </div>
        </div>
      )}

      <button type="button" className="splash-skip" onClick={finish}>
        跳过开场
      </button>
    </div>
  )
}
