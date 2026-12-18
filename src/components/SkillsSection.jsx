import { useCallback, useEffect, useState } from 'react'
import SectionHead from './SectionHead'
import LazyMount from './LazyMount'
import OrbitImages from './react-bits/OrbitImages'
import SkillDialog from './SkillDialog'
import { skillOrbitImages } from '../data/portfolio'

export default function SkillsSection() {
  const [compact, setCompact] = useState(false)
  const [activeSkill, setActiveSkill] = useState(null)

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 768px)')
    const update = () => setCompact(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  const closeDialog = useCallback(() => setActiveSkill(null), [])

  const handleItemClick = useCallback((index) => {
    const skill = skillOrbitImages[index]
    if (skill) setActiveSkill(skill)
  }, [])

  return (
    <section id="skills" className="skills-section">
      <SectionHead num="02 — 技能" title="技术能力" />
      <p className="skills-hint reveal">点击图标可暂停轨道，查看该技术的优缺点</p>
      <LazyMount className="skills-orbit reveal" minHeight={360} rootMargin="280px 0px">
        <OrbitImages
          key={compact ? 'compact' : 'wide'}
          images={skillOrbitImages}
          shape="ellipse"
          direction="normal"
          easing="linear"
          duration={36}
          depth={0.45}
          showPath
          pathColor="rgba(255,255,255,0.18)"
          pathWidth={1.2}
          baseWidth={compact ? 520 : 960}
          itemSize={compact ? 92 : 96}
          itemRadius={compact ? 16 : 18}
          radiusX={compact ? 200 : 400}
          radiusY={compact ? 86 : 130}
          rotation={-8}
          shadow={0.25}
          hoverScale={1.1}
          draggable
          clickToFront
          paused={!!activeSkill}
          onItemClick={handleItemClick}
          intro
          centerContent={<span className="skills-orbit-center">Stack</span>}
        />
      </LazyMount>

      <SkillDialog skill={activeSkill} onClose={closeDialog} />
    </section>
  )
}
