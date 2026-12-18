import javascript from '../assets/skills/javascript.svg'
import typescript from '../assets/skills/typescript.svg'
import vuejs from '../assets/skills/vuejs.svg'
import react from '../assets/skills/react.svg'
import html5 from '../assets/skills/html5.svg'
import css3 from '../assets/skills/css3.svg'
import vitejs from '../assets/skills/vitejs.svg'
import nodejs from '../assets/skills/nodejs.svg'

/** 技术栈展示：图标 + 优缺点讲解 */
export const skillOrbitImages = [
  {
    id: 'javascript',
    src: javascript,
    alt: 'JavaScript',
    name: 'JavaScript',
    summary: 'Web 端的通用编程语言，驱动页面交互与绝大多数前端工程。',
    pros: [
      '生态庞大，浏览器原生支持，学习与招聘成本都更低',
      '异步模型成熟，适合事件驱动与接口联调场景',
      '与 HTML/CSS 深度协作，能快速验证产品交互'
    ],
    cons: [
      '动态类型容易在大型项目中埋下隐式错误',
      '语言历史包袱多，风格不统一时可读性会下降',
      '复杂业务需要额外工程规范才能保持可维护性'
    ]
  },
  {
    id: 'typescript',
    src: typescript,
    alt: 'TypeScript',
    name: 'TypeScript',
    summary: '在 JavaScript 上增加静态类型，适合中大型前端与团队协作。',
    pros: [
      '类型约束能提前发现接口与数据结构错误',
      'IDE 提示与重构体验明显更好',
      '适合多人协作，降低隐性约定带来的沟通成本'
    ],
    cons: [
      '初期有学习与改造成本，尤其是存量 JS 项目',
      '类型定义过严时会增加样板代码',
      '构建链路更复杂，需要合理配置才能发挥价值'
    ]
  },
  {
    id: 'vue',
    src: vuejs,
    alt: 'Vue.js',
    name: 'Vue.js',
    summary: '渐进式前端框架，模板与响应式系统上手快，国内业务落地广泛。',
    pros: [
      '学习曲线平缓，模板语法贴近传统前端习惯',
      '官方生态齐全（路由、状态、工具链）',
      '响应式与单文件组件让业务页面开发效率高'
    ],
    cons: [
      '超大型应用的抽象边界仍需团队自行约束',
      '部分底层细节不如 React 生态讨论深入',
      '跨端与跨领域方案选择较多，选型需谨慎'
    ]
  },
  {
    id: 'react',
    src: react,
    alt: 'React',
    name: 'React',
    summary: '以组件与声明式 UI 为核心的前端库，适合复杂交互与长期演进。',
    pros: [
      '组件模型灵活，适合复杂状态与可组合界面',
      '生态丰富，社区方案与工具链非常成熟',
      '函数组件 + Hooks 让逻辑复用更清晰'
    ],
    cons: [
      '心智负担相对更高，状态与渲染细节需要理解透',
      '官方只提供视图层，工程化需要自行组合',
      '错误用法容易导致不必要的重渲染与性能问题'
    ]
  },
  {
    id: 'html5',
    src: html5,
    alt: 'HTML5',
    name: 'HTML5',
    summary: '页面结构与语义的基础，决定可访问性、SEO 与内容骨架。',
    pros: [
      '语义化标签提升可访问性与搜索引擎理解',
      '原生能力覆盖音视频、本地存储、表单等场景',
      '是一切 Web 页面的底层标准，兼容性好'
    ],
    cons: [
      '单独无法完成复杂交互，必须配合 CSS/JS',
      '语义使用不当会削弱 SEO 与无障碍体验',
      '不同浏览器对部分新特性支持仍有差异'
    ]
  },
  {
    id: 'css3',
    src: css3,
    alt: 'CSS3',
    name: 'CSS3',
    summary: '负责视觉呈现与动效，是体验质感与响应式布局的关键。',
    pros: [
      'Flex/Grid 能高效完成现代响应式布局',
      '动画与过渡可做出轻量流畅的交互反馈',
      '变量与层叠机制适合搭建设计体系'
    ],
    cons: [
      '全局样式易冲突，需要方法论或工程约束',
      '复杂动效与兼容性调试成本不低',
      '缺少统一“组件作用域”时维护成本上升'
    ]
  },
  {
    id: 'vite',
    src: vitejs,
    alt: 'Vite',
    name: 'Vite',
    summary: '现代前端构建工具，开发时按需编译，启动与热更新很快。',
    pros: [
      '开发服务器启动快，HMR 体验好',
      '基于原生 ESM，配置相对简洁',
      '对 Vue/React 等主流框架支持完善'
    ],
    cons: [
      '生产构建仍依赖打包策略，大型仓需额外优化',
      '部分旧插件生态仍在从 Webpack 迁移',
      '深度定制时要对底层原理有一定了解'
    ]
  },
  {
    id: 'nodejs',
    src: nodejs,
    alt: 'Node.js',
    name: 'Node.js',
    summary: '用 JavaScript 跑服务端与工具链，前后端语言统一、工程脚本强。',
    pros: [
      '前后端同语言，降低全栈协作门槛',
      'npm 生态完善，适合 API、中间层与脚手架',
      '事件驱动模型适合 IO 密集型业务'
    ],
    cons: [
      'CPU 密集任务表现一般，需要拆分或旁路处理',
      '回调/异步复杂时容易写出难维护代码',
      '单线程模型对错误处理与进程管理要求更高'
    ]
  }
]
