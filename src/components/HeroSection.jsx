import ShatterType from './react-bits/ShatterType'
import GridDistortion from './react-bits/GridDistortion'

export default function HeroSection() {
  return (
    <section className="hero">
      <div className="hero-distortion" aria-hidden="true">
        <GridDistortion
          imageSrc={`${import.meta.env.BASE_URL}hero-bg.jpg`}
          grid={16}
          radius={0.2}
          strength={0.18}
          relaxation={0.95}
          mode="drag"
          softness={0.15}
          chroma={0.08}
          idle={0.25}
          clickRipple
          intro
        />
      </div>
      <div className="hero-distortion-veil" aria-hidden="true" />

      <div className="hero-content">
        <div className="hero-label">前端开发者</div>
        <div className="hero-shatter">
          <ShatterType
            text={'创造 优雅 且\n富有生命力的\n数字体验'}
            colors={['#F5F5F5', '#F5F5F5']}
            accentColor="#7B5CFF"
            align="left"
            verticalAlign="top"
            fontFamily="'PingFang SC', 'Microsoft YaHei', 'Noto Sans SC', system-ui, sans-serif"
            fontWeight={700}
            fontSize={0}
            letterSpacing={-0.02}
            lineHeight={1.02}
            shardSize={0.14}
            irregularity={0.45}
            crack={0.45}
            quality={1}
            glint={0.45}
            shatter
            intro="fade"
            introDuration={0.8}
            interactive
          />
        </div>
        <div className="hero-copy">
          <p>专注于现代 Web 前端开发，将设计美学与工程技术完美融合，打造极致的用户交互体验。</p>
          <a href="#work" className="hero-btn">
            <span>查看作品</span>
            <span className="arrow">→</span>
          </a>
        </div>
      </div>
      <div className="scroll-indicator">向下滚动</div>
    </section>
  )
}
