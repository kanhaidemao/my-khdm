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

export { skillOrbitImages } from './skillIcons'

export const projects = [
  {
    num: '01',
    slug: 'pc-projects',
    name: 'pc端项目',
    listName: 'pc端项目',
    tags: 'Vue · 数据可视化 · 企业风控',
    image: '/projects/baogeli/02-home.png',
    label: 'pc端项目',
    accent: '#2f6bff',
    year: '2026',
    role: '前端开发',
    summary: 'PC 端后台与企业风控相关项目合集，覆盖管理系统、风险分析、模型管理与智能财报识别等方向。',
    description: '以下是我负责参与的 PC 端项目，点击即可查看对应项目详情。',
    works: [
      {
        num: '01',
        slug: 'baogeli-admin',
        name: '宝格丽管理系统',
        tags: 'Vue · 后台管理 · 市场中心',
        image: '/projects/baogeli/02-home.png',
        accent: '#2f6bff',
        year: '2026',
        role: '前端开发',
        summary: '企业内部后台管理系统，覆盖技术工作台、Bug 工单、市场中心与案例库等能力。',
        description:
          '宝格丽管理系统是面向企业内部协同与市场运营的后台管理系统，涵盖登录鉴权、技术部工作台、Bug 工单、考勤审批，以及市场工作台、营销活动、线索素材、客户案例库等模块。我负责相关页面搭建与交互落地，强调多模块导航、数据看板与工单闭环体验。',
        highlights: [
          {
            title: '登录与主题配置',
            text: '支持账号登录、验证码与免登录，并提供明暗主题、主色与布局等系统配置。'
          },
          {
            title: '技术工作台',
            text: '首页聚合待办、Bug、发版与接口文档入口，支撑日常研发协同。'
          },
          {
            title: 'Bug 工单管理',
            text: '工单状态统计、指派列表与严重级别分布，覆盖处理与验证闭环。'
          },
          {
            title: '市场中心能力',
            text: '市场工作台、营销活动、客户案例库等模块，支持线索转化与案例运营。'
          }
        ],
        responsibilities: [
          {
            title: '后台框架与登录',
            text: '完成登录页、布局框架、菜单导航与主题配置相关前端实现。'
          },
          {
            title: '技术工作台落地',
            text: '实现首页看板、Bug 工单列表与状态流转等研发协同页面。'
          },
          {
            title: '市场中心模块',
            text: '落地市场工作台、营销活动管理、客户案例库等运营相关页面。'
          },
          {
            title: '图表与体验优化',
            text: '完成看板图表、筛选列表与交互反馈，提升后台操作效率。'
          }
        ],
        gallery: [
          '/projects/baogeli/01-login.png',
          '/projects/baogeli/02-home.png',
          '/projects/baogeli/03-bug.png',
          '/projects/baogeli/04-market.png',
          '/projects/baogeli/05-cases.png',
          '/projects/baogeli/06-activity.png'
        ]
      },
      {
        num: '02',
        slug: 'zhixin-risk-platform',
        name: '智信 | 企业风险分析平台（业务端）',
        tags: 'Vue · 企业风控 · 数据分析',
        image: '/projects/zhixin/01-login.png',
        accent: '#2f6bff',
        year: '2026',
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
        num: '03',
        slug: 'zhixin-bigdata-risk',
        name: '风控 · 模型管理（管理端）',
        tags: 'Vue · 系统管理 · 模型管理',
        image: '/projects/zhixin-admin/01-login.png',
        accent: '#3d7cff',
        year: '2026',
        role: '前端独立开发',
        summary: '风控模型管理后台，覆盖系统管理、菜单权限与批量采集等能力。',
        description:
          '风控 · 模型管理（管理端）面向平台运营与配置场景，覆盖管理员登录、系统管理、权限菜单、模型与规则配置、批量数据采集等完整后台能力。该端由我独立负责前端从 0 到 1 落地，包括页面架构、权限体系、业务模块与交互闭环，保障后台配置效率与可维护性。',
        highlights: [
          {
            title: '管理员登录',
            text: '独立管理端登录页，支持账号鉴权与表单校验。'
          },
          {
            title: '菜单权限管理',
            text: '树形菜单配置、权限标识与组件路径维护，支撑动态权限。'
          },
          {
            title: '批量采集管理',
            text: '任务进度、结果统计与异常重试，覆盖采集全流程。'
          },
          {
            title: '系统配置能力',
            text: '租户、角色、接口与模型等后台模块统一承载。'
          }
        ],
        responsibilities: [
          {
            title: '管理端整体前端落地',
            text: '独立完成管理端前端从 0 到 1 搭建，涵盖登录、布局框架、路由与通用能力。'
          },
          {
            title: '权限与菜单体系',
            text: '实现动态菜单、角色权限、租户/部门/用户管理等系统管理能力。'
          },
          {
            title: '核心业务模块开发',
            text: '落地模型管理、规则管理、指标管理、批量采集、任务与日志等业务页面。'
          },
          {
            title: '列表与操作闭环',
            text: '统一筛选、分页、状态反馈与增删改查交互，保障后台操作高效可追踪。'
          },
          {
            title: '接口联调与体验优化',
            text: '完成前后端联调、异常处理与关键流程打磨，提升配置效率与稳定性。'
          }
        ],
        demoUrl: 'https://fk-test-admin.wecredo.com/#/login',
        gallery: [
          '/projects/zhixin-admin/01-login.png',
          '/projects/zhixin-admin/02-menu.png',
          '/projects/zhixin-admin/03-batch.png'
        ]
      },
      {
        num: '04',
        slug: 'smart-finance-ocr',
        name: '财报通',
        tags: 'Vue · OCR · 批量识别',
        image: '/projects/fin-master/01-upload.png',
        accent: '#4b8aff',
        year: '2026',
        role: '前端独立开发',
        summary: '智能财报批量识别平台，支持多企业、多格式财报上传与结构化解析。',
        description:
          '财报通面向企业财务报表的智能识别场景，支持多企业、多财报、多年度、多格式批量上传，并将识别结果映射到资产负债表、利润表、现金流量表等标准科目。该产品前端由我全程独立实现，覆盖上传识别、分组解析、科目校对与历史任务全流程，强调上传反馈、解析进度与结果可校对体验。',
        highlights: [
          {
            title: '批量上传识别',
            text: '支持 JPG/PDF/Excel 等多格式批量上传，覆盖多企业多年度场景。'
          },
          {
            title: '科目结构化校对',
            text: '原件预览与标准科目对照，支持资产负债表等报表切换核对。'
          },
          {
            title: '分组识别结果',
            text: '按企业归组展示识别进度，支持补充文件、保存与完成闭环。'
          },
          {
            title: '历史任务回溯',
            text: '保留识别历史记录，便于查看已完成任务与再次进入校对。'
          }
        ],
        responsibilities: [
          {
            title: '产品前端全程落地',
            text: '独立完成财报通前端从 0 到 1 开发，覆盖主流程页面、状态流转与通用能力。'
          },
          {
            title: '批量上传与识别流程',
            text: '实现多格式批量上传、任务发起、解析进度反馈与历史记录管理。'
          },
          {
            title: '分组结果与任务闭环',
            text: '落地企业归组展示、补充文件、保存/完成/放弃等识别任务操作。'
          },
          {
            title: '科目校对交互',
            text: '实现原件预览与三大报表科目对照校对，保障识别结果可修正入库。'
          },
          {
            title: '联调与体验打磨',
            text: '完成接口联调、异常提示与关键路径优化，提升识别效率与可用性。'
          }
        ],
        demoUrl: 'https://fin-master-test.wecredo.com/',
        gallery: [
          '/projects/fin-master/01-upload.png',
          '/projects/fin-master/02-result.png',
          '/projects/fin-master/03-group.png'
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
    image: '/projects/yuanhuhu/01-home.jpg',
    label: '小程序',
    accent: '#ff5a36',
    year: '2024',
    role: '前端开发',
    // 小程序截图为竖屏，列表与详情按竖版展示
    portrait: true,
    summary: '微信小程序项目合集，覆盖本地生活与工具类业务场景。',
    description: '以下是我负责参与的小程序项目，点击即可查看对应项目详情。',
    works: [
      {
        num: '01',
        slug: 'yuanhuhu-pet-kitchen',
        name: '元呼呼宠物厨房',
        tags: '微信小程序 · 宠物电商 · 本地生活',
        image: '/projects/yuanhuhu/01-home.jpg',
        accent: '#ff5a36',
        year: '2024',
        role: '前端独立开发',
        summary: '面向宠物餐饮与周边服务的微信小程序，打通浏览、点单与会员履约体验。',
        description:
          '元呼呼宠物厨房是一款宠物相关本地生活小程序，围绕宠物餐饮与周边服务提供首页入口、分类点单、会员中心与订单跟进能力，支持到店自取、同城配送与全国快递等多种履约方式。该小程序由我独立开发完成，覆盖页面搭建、履约流程与会员体系相关交互落地，优化移动端浏览与转化路径。',
        highlights: [
          {
            title: '多履约入口',
            text: '首页聚合到店自取、同城配送、全国快递、会员充值与领券中心。'
          },
          {
            title: '分类点单',
            text: '左侧类目 + 右侧商品列表，支持快递/外卖/自提切换加购。'
          },
          {
            title: '会员个人中心',
            text: '余额、积分、优惠券与成长值会员卡，串联地址、订单与充值能力。'
          },
          {
            title: '移动端体验优化',
            text: '针对小程序场景优化布局与加载反馈，提升弱网可用性。'
          }
        ],
        responsibilities: [
          {
            title: '小程序全程独立开发',
            text: '独立完成元呼呼宠物厨房从小程序框架到核心业务页面的前端落地。'
          },
          {
            title: '首页与履约入口',
            text: '实现首页品牌展示，以及自取、配送、快递、充值、领券等入口跳转。'
          },
          {
            title: '点单与加购流程',
            text: '落地分类菜单、商品列表、履约方式切换与加购下单相关交互。'
          },
          {
            title: '订单与会员中心',
            text: '完成订单跟进、个人中心、余额积分优惠券与会员成长体系页面。'
          },
          {
            title: '联调与体验打磨',
            text: '完成接口联调、状态反馈与移动端体验优化，保障转化路径顺畅。'
          }
        ],
        gallery: [
          '/projects/yuanhuhu/01-home.jpg',
          '/projects/yuanhuhu/02-order.jpg',
          '/projects/yuanhuhu/03-mine.jpg'
        ]
      },
      {
        num: '02',
        slug: 'chaxiaode',
        name: '查晓得',
        tags: '微信小程序 · 企业分析 · 风险监控',
        image: '/projects/chaxiaode/01-home.jpg',
        accent: '#2f6bff',
        year: '2026',
        role: '前端开发',
        summary: '场景化企业分析小程序，覆盖企业检索、风险查验、有数洞察与会员服务。',
        description:
          '查晓得是一款场景化企业分析小程序，围绕企业名称检索、我的企业关注与监控、风险查、有数数据模块以及会员个人中心提供完整移动端能力。我独立负责智能获客、集团企业、财报识别等应用，以及风险查模块、有数模块与「我的」中的身份切换能力落地。',
        highlights: [
          {
            title: '场景化首页',
            text: '聚合智能获客、分析报告、风险监控、财报识别等分析能力入口。'
          },
          {
            title: '我的企业',
            text: '支持关注/历史/全部企业切换，风险评级展示与监控状态管理。'
          },
          {
            title: '风险查与有数',
            text: '提供风险扫描、评级与财务分析入口，以及基准值、生命周期等数据模块。'
          },
          {
            title: '会员个人中心',
            text: '关注/监控/笔记/报告统计与 VIP 权益续费、应用服务快捷入口。'
          }
        ],
        responsibilities: [
          {
            title: '智能获客',
            text: '独立实现智能获客应用页面与交互，支撑获客场景下的企业触达能力。'
          },
          {
            title: '集团企业',
            text: '独立完成集团企业相关页面，支持集团结构与关联企业信息查看。'
          },
          {
            title: '财报识别',
            text: '独立落地财报识别入口与流程相关页面，衔接财报上传与结果查看。'
          },
          {
            title: '风险查模块',
            text: '独立负责风险查模块前端实现，覆盖风险扫描、分析报告与评级等能力入口。'
          },
          {
            title: '有数模块',
            text: '独立完成有数模块页面搭建，承载财务基准值、生命周期与省市统计等数据能力。'
          },
          {
            title: '我的 · 身份切换',
            text: '实现「我的」中的身份/账号切换能力，保障多身份场景下的权限与内容分流。'
          }
        ],
        gallery: [
          '/projects/chaxiaode/01-home.jpg',
          '/projects/chaxiaode/02-enterprise.jpg',
          '/projects/chaxiaode/03-risk.jpg',
          '/projects/chaxiaode/04-data.jpg',
          '/projects/chaxiaode/05-mine.jpg'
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
    image: '/projects/risk-screen/01-dashboard.jpg',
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
        name: '企业风险动态管理大屏',
        tags: 'ECharts · 风控大数据 · 地图可视化',
        image: '/projects/risk-screen/01-dashboard.jpg',
        accent: '#a98bff',
        year: '2024',
        role: '前端独立开发',
        summary: '风控大数据可视化大屏，集中呈现企业数量、信用评级、行业分布、风险预警与全国态势。',
        description:
          '企业风险动态管理大屏面向风控运营与决策场景，围绕企业总量、注册资本、行业覆盖等核心指标，结合全国地图、信用评级、行业分布、风险预警与风险等级统计，形成一屏总览。该大屏由我全程独立开发完成，覆盖布局搭建、图表实现、地图交互与多分辨率适配。',
        highlights: [
          {
            title: '核心指标总览',
            text: '顶部集中展示企业数量、注册资本、涉及行业等关键经营指标。'
          },
          {
            title: '全国风险地图',
            text: '中国地图按风险等级着色，支持省份悬浮查看企业数量等明细。'
          },
          {
            title: '信用评级与行业分布',
            text: '柱状图呈现 R1–R15 信用评级，横向条形图展示行业结构。'
          },
          {
            title: '预警与等级统计',
            text: '饼图/环图展示风险预警行业分布与风险等级占比，底部汇总预警总量。'
          }
        ],
        responsibilities: [
          {
            title: '大屏全程独立开发',
            text: '独立完成大屏前端从 0 到 1 落地，涵盖页面架构、模块分区与视觉风格实现。'
          },
          {
            title: '多图表可视化实现',
            text: '基于 ECharts 完成信用评级、行业分布、风险预警、风险等级等图表渲染与样式定制。'
          },
          {
            title: '全国地图交互',
            text: '实现中国地图风险分层着色、图例说明与省份悬浮提示等交互能力。'
          },
          {
            title: '指标看板与数据联动',
            text: '落地顶部 KPI 与底部预警汇总模块，完成接口联调与数据刷新展示。'
          },
          {
            title: '大屏适配与投屏优化',
            text: '针对投屏与多分辨率场景做布局缩放与可读性优化，保障高密度信息清晰可辨。'
          }
        ],
        demoUrl: 'https://fk-test.wecredo.com/',
        gallery: ['/projects/risk-screen/01-dashboard.jpg']
      }
    ]
  },
  {
    num: '04',
    slug: 'mobile-h5-projects',
    name: '移动端 H5',
    listName: '移动端 H5',
    tags: 'H5 · Vue · 移动端体验',
    image: '/projects/risk-steward/01-home.png',
    label: '移动端 H5',
    accent: '#1890ff',
    year: '2024',
    role: '前端开发',
    // H5 截图为竖屏，列表与详情按竖版展示
    portrait: true,
    summary: '移动端 H5 项目，覆盖企业风控服务、智能获客与个人工作台等场景。',
    description: '以下是我负责参与的移动端 H5 项目，点击即可查看对应项目详情。',
    works: [
      {
        num: '01',
        slug: 'risk-steward',
        name: '风险管家',
        tags: 'H5 · 企业风控 · 智能获客',
        image: '/projects/risk-steward/01-home.png',
        accent: '#1890ff',
        year: '2024',
        role: '前端开发',
        summary: '企业风控移动端 H5，覆盖首页服务入口、企业检索、智能获客与个人中心。',
        description:
          '风险管家是面向企业风险服务的移动端 H5 应用，围绕企业名称检索、风险扫描与财务预警、智能获客拓客、关注企业动态更新，以及「我的」应用服务中心提供完整移动端能力。我负责核心业务页面开发与交互实现，优化信息层级、底部导航与列表可读性，保障用户在手机端也能快速完成查企、获客与风控相关操作。',
        highlights: [
          {
            title: '首页服务聚合',
            text: '品牌首屏与搜索入口结合多宫格服务（分析报告、风险扫描、财务预警等），并展示关注企业更新动态。'
          },
          {
            title: '企业检索列表',
            text: '支持关键词搜索，卡片展示存续状态、行业标签、法人/注册资本/注册日期，以及关注操作。'
          },
          {
            title: '智能获客',
            text: '优选企业库、新设企业、地图拓客等多 Tab，配合地区与业务筛选、热门推荐与企业库列表收藏。'
          },
          {
            title: '我的 · 应用服务',
            text: '聚合分析报告、风险监控、财报识别、成员管理等应用与工具入口，形成个人工作台。'
          }
        ],
        responsibilities: [
          {
            title: '首页与底部导航',
            text: '完成首页 Hero、搜索、服务宫格、更新动态列表，以及凸起中心按钮的底部 Tab 栏。'
          },
          {
            title: '企业列表与关注',
            text: '实现企业搜索结果卡片、状态标签、三列基础信息与关注/他人关注状态切换。'
          },
          {
            title: '智能获客模块',
            text: '落地多 Tab 拓客场景、筛选条、热门推荐轮播与企业库列表交互。'
          },
          {
            title: '个人中心服务台',
            text: '实现应用服务与其他工具多宫格入口，支撑账号信息与常用能力快捷触达。'
          }
        ],
        gallery: [
          '/projects/risk-steward/01-home.png',
          '/projects/risk-steward/02-acquire.png',
          '/projects/risk-steward/04-enterprise.png',
          '/projects/risk-steward/03-mine.png'
        ]
      }
    ]
  }
]

/** 把系列里的子项目摊平，供首页作品区与详情页切换使用 */
export function flattenProjects(list = projects) {
  const items = []
  for (const series of list) {
    if (series.works?.length) {
      for (const work of series.works) {
        items.push({
          ...work,
          portrait: work.portrait ?? series.portrait,
          listName: work.listName || work.name,
          label: work.label || work.name
        })
      }
    } else {
      items.push(series)
    }
  }
  return items.map((p, i) => ({
    ...p,
    num: String(i + 1).padStart(2, '0')
  }))
}

export const featuredProjects = flattenProjects()

export function getSeriesBySlug(slug) {
  return projects.find((p) => p.slug === slug && p.works?.length)
}

export function getProjectBySlug(slug) {
  const all = featuredProjects
  const index = all.findIndex((p) => p.slug === slug)
  if (index < 0) return null
  return {
    ...all[index],
    siblings: all
  }
}

export function getProjectListPath(project) {
  if (project.works?.length) return `/series/${project.slug}`
  return `/project/${project.slug}`
}

export const socials = [
  { name: 'GitHub', href: '#' },
  { name: '掘金', href: '#' },
  { name: '微信', href: '#' },
  { name: 'LinkedIn', href: '#' }
]
