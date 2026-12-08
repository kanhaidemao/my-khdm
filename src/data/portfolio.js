export const navs = [
  { href: '#about', label: '关于' },
  { href: '#skills', label: '技能' },
  { href: '#work', label: '作品' },
  { href: '#contact', label: '联系' }
]

export const stats = [
  { count: 5, label: '年经验' },
  { count: 30, label: '个项目' },
  { count: 100, label: '专注度' }
]

export const skills = [
  { name: 'JavaScript / TypeScript', level: '精通', width: '95%' },
  { name: 'Vue.js / Vuex / Pinia', level: '精通', width: '93%' },
  { name: 'React / Redux / Hooks', level: '熟练', width: '85%' },
  { name: 'HTML5 / CSS3 / 动画', level: '精通', width: '92%' },
  { name: 'Webpack / Vite / 工程化', level: '熟练', width: '88%' },
  { name: 'Node.js / Express', level: '了解', width: '70%' }
]

/** Orbit Images 技术栈展示图 */
export const skillOrbitImages = [
  {
    src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
    alt: 'JavaScript'
  },
  {
    src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg',
    alt: 'TypeScript'
  },
  {
    src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg',
    alt: 'Vue.js'
  },
  {
    src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
    alt: 'React'
  },
  {
    src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
    alt: 'HTML5'
  },
  {
    src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg',
    alt: 'CSS3'
  },
  {
    src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vitejs/vitejs-original.svg',
    alt: 'Vite'
  },
  {
    src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
    alt: 'Node.js'
  }
]

export const projects = [
  {
    num: '01',
    slug: 'pc-projects',
    name: 'pc端项目',
    listName: 'pc端项目',
    tags: 'Vue · 数据可视化 · 企业风控',
    image: '/projects/zhixin/02-dashboard.png',
    label: 'pc端项目',
    accent: '#2f6bff',
    year: '2024',
    role: '前端开发',
    summary: 'PC 端企业风控与财务相关后台项目合集，覆盖风险分析、大数据风控与智能财报识别等方向。',
    description: '以下是我负责参与的 PC 端项目，点击即可查看对应项目详情。',
    demoUrl: 'https://fk-test.wecredo.com/',
    works: [
      {
        num: '01',
        slug: 'zhixin-risk-platform',
        name: '智信 | 企业风险分析平台',
        tags: 'Vue · 企业风控 · 数据分析',
        image: '/projects/zhixin/01-login.png',
        accent: '#2f6bff',
        year: '2024',
        role: '前端开发',
        summary: '企业信用风险调查与分析平台，支持多身份登录与风险研判闭环。',
        description:
          '智信企业风险分析平台面向企业信用管理场景，提供信用信息调查、评分模型与关联关系分析等能力。我负责登录鉴权与身份分流、核心业务页面搭建，以及按角色展示差异化内容，保障权限边界清晰与操作路径顺畅。',
        highlights: [
          {
            title: '信用信息调查',
            text: '聚合企业基础档案与动态事件，支持快速建档与持续跟踪。'
          },
          {
            title: '信用评分模型',
            text: '输出综合风险与财务风险等级，辅助业务研判。'
          },
          {
            title: '关联关系分析',
            text: '梳理企业关联网络与风险传导路径，提升穿透排查效率。'
          },
          {
            title: '身份权限分流',
            text: '不同身份登录后看到不同页面与内容，确保权限可控。'
          }
        ],
        responsibilities: [
          {
            title: '登录鉴权与身份分流',
            text: '实现登录鉴权，按不同身份进入系统后展示差异化页面与可见内容。'
          },
          {
            title: '核心页面落地',
            text: '完成品牌登录页与主要业务页面的前端实现，保证信息层级清晰。'
          }
        ],
        demoUrl: 'https://fk-test.wecredo.com/',
        gallery: [
          '/projects/zhixin/01-login.png',
          '/projects/zhixin/02-dashboard.png',
          '/projects/zhixin/03-company.png',
          '/projects/zhixin/04-menu.png'
        ]
      },
      {
        num: '02',
        slug: 'zhixin-bigdata-risk',
        name: '智信 | 大数据风控平台',
        tags: 'Vue · 可视化工作台 · 预警监控',
        image: '/projects/zhixin/02-dashboard.png',
        accent: '#3d7cff',
        year: '2024',
        role: '前端开发',
        summary: '大数据风控工作台，覆盖统计大屏、动态预警与企业监控能力。',
        description:
          '智信大数据风控平台聚焦风险监控与经营预警，提供行业分布统计、动态财务预警、监控企业统计与未处理预警事件等能力。我负责可视化工作台搭建，并实现可编辑工作台，支持按业务需要调整模块布局与展示内容。',
        highlights: [
          {
            title: '可视化工作台',
            text: '多图表卡片呈现行业、预警与监控数据，提升决策效率。'
          },
          {
            title: '动态财务预警',
            text: '跟踪财务风险变化，支持预警事件分层查看。'
          },
          {
            title: '企业监控统计',
            text: '对监控企业进行风险分布统计，支撑日常运营。'
          },
          {
            title: '可编辑布局',
            text: '支持编辑工作台，灵活配置模块位置与展示内容。'
          }
        ],
        responsibilities: [
          {
            title: '可视化工作台实现',
            text: '完成工作台图表模块、布局结构与交互状态的前端实现。'
          },
          {
            title: '编辑工作台功能',
            text: '实现工作台编辑能力，支持业务自定义模块布局。'
          }
        ],
        demoUrl: 'https://fk-test.wecredo.com/',
        gallery: [
          '/projects/zhixin/02-dashboard.png',
          '/projects/zhixin/04-menu.png',
          '/projects/zhixin/03-company.png'
        ]
      },
      {
        num: '03',
        slug: 'smart-finance-ocr',
        name: '智能财报识别系统',
        tags: 'Vue · OCR · 财报解析',
        image: '/projects/zhixin/03-company.png',
        accent: '#4b8aff',
        year: '2024',
        role: '前端开发',
        summary: '智能识别与解析企业财务报表，提升财报录入与分析效率。',
        description:
          '智能财报识别系统用于企业财务报表的上传、识别与结构化解析，减少人工录入成本并提升数据准确率。我负责识别流程相关页面、结果校对交互与和业务系统的对接展示，强调上传反馈、识别进度与结果可校对体验。',
        highlights: [
          {
            title: '财报上传识别',
            text: '支持财务报表上传与识别任务发起，实时反馈处理状态。'
          },
          {
            title: '结构化结果展示',
            text: '将识别结果按科目与报表结构清晰呈现，便于核对。'
          },
          {
            title: '人工校对闭环',
            text: '支持识别结果校对与修正，保障入库数据质量。'
          },
          {
            title: '业务系统联动',
            text: '与企业详情、风控分析等模块联动，形成财报数据应用闭环。'
          }
        ],
        responsibilities: [
          {
            title: '识别流程页面',
            text: '完成财报上传、识别进度与结果页的前端开发。'
          },
          {
            title: '校对与联动优化',
            text: '优化结果校对交互，并对接企业风控相关业务页面。'
          }
        ],
        demoUrl: 'https://fk-test.wecredo.com/',
        gallery: [
          '/projects/zhixin/03-company.png',
          '/projects/zhixin/04-menu.png',
          '/projects/zhixin/02-dashboard.png'
        ]
      }
    ]
  },
  {
    num: '02',
    slug: 'miniapp-projects',
    name: '小程序',
    listName: '小程序',
    tags: '微信小程序 · 业务落地',
    image: 'https://picsum.photos/id/1018/900/1200',
    label: '小程序',
    accent: '#ff5a36',
    year: '2024',
    role: '前端开发',
    summary: '微信小程序项目合集，覆盖本地生活与工具类业务场景。',
    description: '以下是我负责参与的小程序项目，点击即可查看对应项目详情。',
    works: [
      {
        num: '01',
        slug: 'yuanhuhu-pet-kitchen',
        name: '元呼呼宠物厨房',
        tags: '微信小程序 · 宠物电商 · 本地生活',
        image: 'https://picsum.photos/id/1025/900/1200',
        accent: '#ff5a36',
        year: '2024',
        role: '前端开发',
        summary: '面向宠物餐饮与周边服务的微信小程序，打通浏览、下单与履约体验。',
        description:
          '元呼呼宠物厨房是一款宠物相关本地生活小程序，围绕宠物餐饮与周边服务提供商品展示、下单购买与订单跟进能力。我负责小程序核心页面开发与交互实现，优化移动端浏览与转化路径，提升下单流畅度与信息可读性。',
        highlights: [
          {
            title: '商品与门店展示',
            text: '清晰呈现宠物餐饮商品、套餐与门店信息，降低决策成本。'
          },
          {
            title: '下单履约流程',
            text: '完成加购、下单与订单状态流转相关页面，保障闭环顺畅。'
          },
          {
            title: '移动端体验优化',
            text: '针对小程序场景优化布局与加载反馈，提升弱网可用性。'
          }
        ],
        responsibilities: [
          {
            title: '核心页面开发',
            text: '负责首页、商品详情、下单与订单等关键页面的前端实现。'
          },
          {
            title: '交互与体验打磨',
            text: '优化操作反馈与信息层级，提升转化路径清晰度。'
          }
        ],
        gallery: [
          'https://picsum.photos/id/1025/1400/900',
          'https://picsum.photos/id/1018/1400/900',
          'https://picsum.photos/id/1060/1400/900'
        ]
      },
      {
        num: '02',
        slug: 'chaxiaode',
        name: '查晓得',
        tags: '微信小程序 · 查询工具 · 信息检索',
        image: 'https://picsum.photos/id/1031/900/1200',
        accent: '#ff7a45',
        year: '2024',
        role: '前端开发',
        summary: '信息查询类小程序，强调快速检索、结果清晰与轻量好用。',
        description:
          '查晓得是一款以高效查询为核心的微信小程序，帮助用户快速完成信息检索与结果查看。我负责查询流程、结果列表与详情页的前端开发，关注输入效率、结果可读性与异常态提示，让工具型产品用起来更轻更快。',
        highlights: [
          {
            title: '快速检索',
            text: '围绕高频查询场景优化输入与提交路径，缩短到达结果的时间。'
          },
          {
            title: '结果清晰呈现',
            text: '列表与详情分层展示关键信息，减少干扰、提升可读性。'
          },
          {
            title: '异常与空态处理',
            text: '完善无结果、加载失败等状态提示，保证体验完整。'
          }
        ],
        responsibilities: [
          {
            title: '查询链路实现',
            text: '完成查询入口、结果列表与详情页的页面开发与联调。'
          },
          {
            title: '工具体验优化',
            text: '优化加载反馈、空态与错误提示，提升使用稳定性。'
          }
        ],
        gallery: [
          'https://picsum.photos/id/1031/1400/900',
          'https://picsum.photos/id/1043/1400/900',
          'https://picsum.photos/id/1044/1400/900'
        ]
      }
    ]
  },
  {
    num: '03',
    slug: 'viz-screen-projects',
    name: '可视化大屏',
    listName: '可视化大屏',
    tags: 'ECharts · 数据大屏 · 实时监控',
    image: '/projects/zhixin/02-dashboard.png',
    label: '可视化大屏',
    accent: '#a98bff',
    year: '2024',
    role: '前端开发',
    summary: '可视化大屏项目合集，面向风控统计与经营监控场景。',
    description: '以下是我负责参与的可视化大屏项目，点击即可查看对应项目详情。',
    works: [
      {
        num: '01',
        slug: 'zhixin-risk-stats-screen',
        name: '智信 | 大数据风控平台统计大屏',
        tags: 'ECharts · 风控统计 · 实时可视化',
        image: '/projects/zhixin/02-dashboard.png',
        accent: '#a98bff',
        year: '2024',
        role: '前端开发',
        summary: '面向风控运营的统计大屏，集中呈现行业分布、预警态势与监控企业数据。',
        description:
          '智信大数据风控平台统计大屏用于经营与风险态势的集中展示，覆盖行业分布统计、动态财务预警、监控企业统计与未处理预警事件等模块。我负责大屏页面搭建、图表联动与自适应适配，强调高密度信息下的可读性、刷新反馈与关键指标表达。',
        highlights: [
          {
            title: '行业分布统计',
            text: '以图表呈现监控企业的行业结构，辅助宏观判断。'
          },
          {
            title: '动态财务预警',
            text: '展示财务预警趋势与分层情况，支撑风险追踪。'
          },
          {
            title: '监控企业态势',
            text: '汇总监控企业风险分布，形成运营视角总览。'
          },
          {
            title: '预警事件看板',
            text: '对未处理预警事件进行分类统计，提升处置效率。'
          }
        ],
        responsibilities: [
          {
            title: '大屏页面搭建',
            text: '完成统计大屏整体布局、模块分区与数据展示页面开发。'
          },
          {
            title: '图表与适配优化',
            text: '实现多图表渲染与分辨率适配，保障投屏与桌面端可读性。'
          }
        ],
        demoUrl: 'https://fk-test.wecredo.com/',
        gallery: [
          '/projects/zhixin/02-dashboard.png',
          '/projects/zhixin/04-menu.png',
          '/projects/zhixin/03-company.png'
        ]
      }
    ]
  },
  {
    num: '04',
    slug: 'mobile-h5-projects',
    name: '移动端 H5',
    listName: '移动端 H5',
    tags: 'H5 · Vue · 移动端体验',
    image: 'https://picsum.photos/id/1043/900/1200',
    label: '移动端 H5',
    accent: '#ffb27a',
    year: '2024',
    role: '前端开发',
    summary: '移动端 H5 项目合集，覆盖风控服务、法律咨询与客户运营等场景。',
    description: '以下是我负责参与的移动端 H5 项目，点击即可查看对应项目详情。',
    works: [
      {
        num: '01',
        slug: 'risk-steward',
        name: '风险管家',
        tags: 'H5 · 企业风控 · 移动服务',
        image: 'https://picsum.photos/id/1043/900/1200',
        accent: '#ffb27a',
        year: '2024',
        role: '前端开发',
        summary: '面向企业风险服务的移动端 H5，方便用户随时查看与处理风险信息。',
        description:
          '风险管家是企业风控相关的移动端 H5 应用，围绕风险提醒、事项查看与服务触达提供轻量高效的移动体验。我负责核心页面开发与交互实现，优化信息层级、加载反馈与低端机可用性，保障用户在移动场景下也能快速完成关键操作。',
        highlights: [
          {
            title: '风险信息触达',
            text: '将关键风险提醒与事项清晰呈现，降低移动端阅读成本。'
          },
          {
            title: '轻量服务流程',
            text: '梳理移动端查看与处理路径，提升操作效率。'
          },
          {
            title: '体验适配优化',
            text: '针对不同机型做布局与性能优化，保证流畅可用。'
          }
        ],
        responsibilities: [
          {
            title: 'H5 页面开发',
            text: '完成风险管家主要业务页面与交互逻辑实现。'
          },
          {
            title: '移动端体验优化',
            text: '优化首屏加载、状态反馈与信息可读性。'
          }
        ],
        gallery: [
          'https://picsum.photos/id/1043/1400/900',
          'https://picsum.photos/id/1060/1400/900',
          'https://picsum.photos/id/1062/1400/900'
        ]
      },
      {
        num: '02',
        slug: 'lawyer-direct-chat',
        name: '律师直聊',
        tags: 'H5 · 即时咨询 · 法律服务',
        image: 'https://picsum.photos/id/1060/900/1200',
        accent: '#ff9a5c',
        year: '2024',
        role: '前端开发',
        summary: '法律咨询类 H5，支持用户快速发起咨询并与律师沟通。',
        description:
          '律师直聊是面向法律咨询场景的移动端 H5，帮助用户快速触达律师服务并完成在线沟通。我负责咨询入口、会话相关页面与关键转化路径的前端实现，强调流程短、反馈快、信息清楚，提升咨询发起与持续沟通体验。',
        highlights: [
          {
            title: '快速发起咨询',
            text: '缩短从进入到发起咨询的路径，降低使用门槛。'
          },
          {
            title: '沟通流程体验',
            text: '优化会话与状态提示，保证沟通过程清晰可跟进。'
          },
          {
            title: '转化路径打磨',
            text: '围绕咨询转化优化页面节奏与操作引导。'
          }
        ],
        responsibilities: [
          {
            title: '咨询链路开发',
            text: '实现咨询入口、沟通相关页面与状态反馈。'
          },
          {
            title: '交互细节优化',
            text: '打磨表单、提示与跳转细节，提升转化顺畅度。'
          }
        ],
        gallery: [
          'https://picsum.photos/id/1060/1400/900',
          'https://picsum.photos/id/1043/1400/900',
          'https://picsum.photos/id/1062/1400/900'
        ]
      },
      {
        num: '03',
        slug: 'kehu-yi',
        name: '客户易',
        tags: 'H5 · 客户运营 · 移动端',
        image: 'https://picsum.photos/id/1062/900/1200',
        accent: '#ffc07a',
        year: '2024',
        role: '前端开发',
        summary: '客户运营类移动端 H5，支撑客户触达、跟进与服务管理。',
        description:
          '客户易面向客户运营与服务跟进场景，通过移动端 H5 提供客户信息查看、跟进操作与服务触达能力。我负责核心页面搭建与流程优化，关注列表效率、详情可读性与操作便捷性，让业务人员在手机端也能高效完成客户管理动作。',
        highlights: [
          {
            title: '客户信息管理',
            text: '优化客户列表与详情展示，方便快速定位关键信息。'
          },
          {
            title: '跟进操作闭环',
            text: '支持移动端跟进与服务动作，提升外勤与即时处理效率。'
          },
          {
            title: '运营体验优化',
            text: '减少冗余步骤，强化高频操作可达性。'
          }
        ],
        responsibilities: [
          {
            title: '业务页面实现',
            text: '完成客户易主要列表、详情与操作页面开发。'
          },
          {
            title: '流程体验优化',
            text: '优化跟进路径与交互反馈，提升移动端作业效率。'
          }
        ],
        gallery: [
          'https://picsum.photos/id/1062/1400/900',
          'https://picsum.photos/id/1043/1400/900',
          'https://picsum.photos/id/1060/1400/900'
        ]
      }
    ]
  },
  {
    num: '05',
    slug: 'design-system',
    name: '设计系统与组件库',
    tags: 'React · Storybook · Design Tokens',
    image: 'https://picsum.photos/id/1044/900/1200',
    label: '设计系统与组件库',
    accent: '#7cc4ff',
    year: '2024',
    role: '组件库建设',
    description:
      '从 Design Tokens 出发搭建跨业务组件库，覆盖表单、反馈、导航等高频场景，并配套文档站点与视觉回归流程。',
    demoUrl: 'https://example.com/design-system',
    gallery: [
      'https://picsum.photos/id/1044/1400/900',
      'https://picsum.photos/id/1070/1400/900',
      'https://picsum.photos/id/1074/1400/900'
    ]
  },
  {
    num: '06',
    slug: 'personal-portfolio',
    name: '个人作品集站点',
    tags: 'React · Vite · 动效交互',
    image: 'https://picsum.photos/id/1040/900/1200',
    label: '个人作品集站点',
    accent: '#ff7eb6',
    year: '2025',
    role: '独立设计开发',
    description:
      '个人品牌站点，融合 3D/动效组件与内容叙事，强调第一屏气质与作品展示路径，兼顾性能与可访问性。',
    demoUrl: 'https://example.com/personal-portfolio',
    gallery: [
      'https://picsum.photos/id/1040/1400/900',
      'https://picsum.photos/id/1080/1400/900',
      'https://picsum.photos/id/1084/1400/900'
    ]
  }
]

export function getSeriesBySlug(slug) {
  return projects.find((p) => p.slug === slug && p.works?.length)
}

export function getProjectBySlug(slug) {
  for (const series of projects) {
    if (series.slug === slug && !series.works?.length) return series
    const work = series.works?.find((w) => w.slug === slug)
    if (work) {
      return {
        ...work,
        seriesSlug: series.slug,
        seriesName: series.name,
        siblings: series.works
      }
    }
    if (series.slug === slug) {
      // 系列本身不是详情页对象
      return null
    }
  }
  return null
}

export function getProjectListPath(project) {
  return project.works?.length ? `/series/${project.slug}` : `/project/${project.slug}`
}

export const socials = [
  { name: 'GitHub', href: '#' },
  { name: '掘金', href: '#' },
  { name: '微信', href: '#' },
  { name: 'LinkedIn', href: '#' }
]
