import { useEffect, useId, useRef } from 'react'
import './SkillDialog.css'

export default function SkillDialog({ skill, onClose }) {
  const titleId = useId()
  const closeRef = useRef(null)

  useEffect(() => {
    if (!skill) return undefined

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [skill, onClose])

  if (!skill) return null

  return (
    <div className="skill-dialog-root" role="presentation">
      <button
        type="button"
        className="skill-dialog-backdrop"
        aria-label="关闭技术说明"
        onClick={onClose}
      />
      <div
        className="skill-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <button
          ref={closeRef}
          type="button"
          className="skill-dialog-close"
          aria-label="关闭"
          onClick={onClose}
        >
          ×
        </button>

        <div className="skill-dialog-head">
          <img className="skill-dialog-icon" src={skill.src} alt="" />
          <div>
            <p className="skill-dialog-kicker">Tech Notes</p>
            <h3 id={titleId}>{skill.name}</h3>
          </div>
        </div>

        <p className="skill-dialog-summary">{skill.summary}</p>

        <div className="skill-dialog-cols">
          <section className="skill-dialog-panel skill-dialog-panel--pro">
            <h4>优点</h4>
            <ul>
              {skill.pros.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
          <section className="skill-dialog-panel skill-dialog-panel--con">
            <h4>缺点</h4>
            <ul>
              {skill.cons.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        </div>

        <p className="skill-dialog-hint">点击空白处或按 Esc 关闭，轨道将继续旋转</p>
      </div>
    </div>
  )
}
