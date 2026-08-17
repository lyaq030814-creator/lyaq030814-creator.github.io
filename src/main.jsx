import React, { useEffect, useRef, useState } from 'react'
import ReactDOM from 'react-dom/client'
import {
  ArrowDown,
  ArrowUpRight,
  ChartNoAxesCombined,
  Film,
  Languages,
  Mail,
  MapPin,
  Newspaper,
  Phone,
  Play,
  Sparkles,
  Target,
  Workflow,
} from 'lucide-react'
import './styles.css'

const stats = [
  { value: '5.3亿', target: 5.3, decimals: 1, suffix: '亿', label: '品牌活动播放' },
  { value: '1亿+', target: 1, suffix: '亿+', label: '单条内容播放' },
  { value: '12W+', target: 12, suffix: 'W+', label: '账号矩阵涨粉' },
  { value: '3倍', target: 3, suffix: '倍', label: 'AIGC 产能提升' },
]

const experiences = [
  { period: '2025 — 2026', company: '风行在线', role: '海外媒体运营实习生', tag: 'GLOBAL CONTENT' },
  { period: '2025', company: '字节跳动', role: '入职经历', tag: 'ONBOARDING' },
  { period: '2023 — 2024', company: '博时协律', role: '联合创始人 / 运营负责人', tag: 'CONTENT BUSINESS' },
  { period: '2023', company: '北京卫视', role: '导演助理 / 品牌活动策划', tag: 'BRAND EVENT' },
  { period: '2022 — 2023', company: '映未来', role: '新媒体运营 / 达人孵化', tag: 'CREATOR GROWTH' },
]

const projects = [
  {
    index: '01',
    type: '海外社媒 / 风行在线',
    title: '万阅小说海外内容矩阵',
    description: '从 0 到 1 搭建 TikTok、YouTube、X、Reddit 与 Facebook 内容系统，建立多语言 AIGC 生产流程。',
    metric: '3倍',
    metricLabel: '内容产能提升',
    image: '/media/work-bestfics-tiktok.png',
    layout: 'feature',
  },
  {
    index: '02',
    type: '海外社媒 / 内容本地化',
    title: 'Go To China Now',
    description: '围绕海外受众建立中国旅行内容选题与短视频表达，让目的地信息更轻、更适合平台传播。',
    metric: '多平台',
    metricLabel: '内容分发',
    image: '/media/work-travel-tiktok.png',
    layout: 'standard',
  },
  {
    index: '03',
    type: '达人账号 / 映未来',
    title: '“我是李飞”校园内容运营',
    description: '参与选题、脚本、拍摄与剪辑，多条作品获得百万级点赞，支撑头部校园账号持续增长。',
    metric: '140.4W',
    metricLabel: '账号粉丝',
    image: '/media/work-lifly.png',
    layout: 'standard',
  },
  {
    index: '04',
    type: '品牌建设 / 内容转化',
    title: '博时协律法律内容品牌',
    description: '策划并产出 300+ 条法律短视频，打通内容引流、私域答疑与服务转化链路。',
    metric: '300+',
    metricLabel: '视频参与制作',
    image: '/media/work-boshi.png',
    layout: 'feature reverse',
  },
  {
    index: '05',
    type: '个人内容 / 小红书',
    title: '生活方式内容创作',
    description: '从真实体验出发完成选题、视觉包装与图文表达，持续探索个人内容风格。',
    metric: 'XHS',
    metricLabel: '个人账号',
    image: '/media/work-xhs.png',
    layout: 'standard',
  },
  {
    index: '06',
    type: '品牌活动 / 北京卫视',
    title: '抖音 × 北京卫视中秋登楼夜',
    description: '参与大型品牌活动的嘉宾内容策划、话题传播与现场执行，围绕嘉宾 IP 定制内容。',
    metric: '5.3亿',
    metricLabel: '活动总播放',
    image: '/media/btv-team.jpg',
    layout: 'standard',
  },
]

const fieldNotes = [
  { image: '/media/fengxing-annual.jpg', company: '风行在线', detail: '开年会', className: 'wide' },
  { image: '/media/fengxing-work.jpg', company: '风行在线', detail: '项目现场' },
  { image: '/media/bytedance-onboarding.jpg', company: '字节跳动', detail: '入职记录' },
  { image: '/media/btv-night.jpg', company: '北京卫视', detail: '项目现场' },
  { image: '/media/btv-team.jpg', company: '北京卫视', detail: '团队合影', className: 'wide' },
]

const portfolioLinks = [
  { icon: Newspaper, category: '新闻稿件', title: '《开学了，学摔跤！湖北大学这门公选课被抢爆》', meta: '长江日报', href: 'https://baijiahao.baidu.com/s?id=1743541504555895060&wfr=spider&for=pc' },
  { icon: Newspaper, category: '新闻稿件', title: '《有才有情！湖北大学这篇致谢火了！》', meta: '九派新闻', href: 'https://baijiahao.baidu.com/s?id=1765924963735313380&wfr=spider&for=pc' },
  { icon: Newspaper, category: '新闻稿件', title: '《如诗如画！湖大毕业生散文诗致谢走红校园》', meta: '中国教育在线', href: 'https://www.eol.cn/hubei/hubgd/202305/t20230515_2406682.shtml' },
  { icon: Newspaper, category: '新闻稿件', title: '《湖大有门公选课：摔跤！》', meta: '湖北日报', href: 'https://news.hubeidaily.net/pc/837332.html' },
  { icon: Newspaper, category: '新闻稿件', title: '《写给母校的散文诗！湖北大学毕业生千字深情告白》', meta: '湖北卫视', href: 'https://www.hubu.edu.cn/info/1076/40708.htm' },
  { icon: Play, category: '个人创作', title: '“青春的花，可能有时就是要这样无奈地凋落吧…”', meta: 'Bilibili', href: 'https://b23.tv/xu7nwSu' },
  { icon: Play, category: '个人创作', title: '“当所有人都站在迷雾里，我们就都失去了思考和质疑的能力”', meta: 'Bilibili', href: 'https://b23.tv/4xlraqb' },
]

const strengths = [
  { icon: Target, index: '01', title: '品牌策略', text: '从市场洞察、品牌定位到话题传播，让品牌叙事与业务目标对齐。', tags: ['市场洞察', '品牌定位', '传播策划'] },
  { icon: Film, index: '02', title: '内容生产', text: '掌握选题、脚本、拍摄、剪辑、发布与复盘的短视频全流程。', tags: ['短视频', '脚本策划', '拍摄剪辑'] },
  { icon: ChartNoAxesCombined, index: '03', title: '数据增长', text: '通过用户画像、内容指标和 A/B 测试持续优化播放、涨粉与转化。', tags: ['数据复盘', '用户画像', '增长优化'] },
  { icon: Workflow, index: '04', title: 'AIGC 工作流', text: '将 ChatGPT、Claude、DeepL 与视觉工具组合为可复用的内容流水线。', tags: ['ChatGPT', 'Claude', 'DeepL'] },
  { icon: Languages, index: '05', title: '跨文化传播', text: '根据平台语境与海外用户偏好，进行多语言本地化与内容适配。', tags: ['海外社媒', '本地化', '多语言'] },
  { icon: Sparkles, index: '06', title: '创意执行', text: '把抽象创意拆成内容、节奏、人员和交付物，并推进项目落地。', tags: ['项目推进', '现场执行', '团队协作'] },
]

function SectionTitle({ number, kicker, title, aside }) {
  return (
    <div className="section-title">
      <div className="section-code" data-reveal><span>{number}</span><p>{kicker}</p></div>
      <h2 data-reveal style={{ '--reveal-delay': '80ms' }}>{title}</h2>
      {aside && <p className="section-aside" data-reveal style={{ '--reveal-delay': '160ms' }}>{aside}</p>}
    </div>
  )
}

function CountUp({ target, decimals = 0, suffix, fallback }) {
  const ref = useRef(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return undefined

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) {
      element.textContent = fallback
      return undefined
    }

    let frameId
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      const start = performance.now()
      const duration = 1350

      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1)
        const eased = 1 - Math.pow(1 - progress, 3)
        element.textContent = `${(target * eased).toFixed(decimals)}${suffix}`
        if (progress < 1) frameId = requestAnimationFrame(tick)
      }

      frameId = requestAnimationFrame(tick)
    }, { threshold: .45 })

    observer.observe(element)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frameId)
    }
  }, [target, decimals, suffix, fallback])

  return <strong ref={ref}>{fallback}</strong>
}

function usePageMotion() {
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          revealObserver.unobserve(entry.target)
        }
      })
    }, { rootMargin: '0px 0px -10% 0px', threshold: .08 })

    document.querySelectorAll('[data-reveal]').forEach((element) => revealObserver.observe(element))

    const sectionObserver = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
      if (visible) setActiveSection(visible.target.id)
    }, { rootMargin: '-30% 0px -55% 0px', threshold: [0, .1, .3] })

    document.querySelectorAll('#profile, #work, #capability, #contact').forEach((section) => sectionObserver.observe(section))

    return () => {
      window.removeEventListener('scroll', onScroll)
      revealObserver.disconnect()
      sectionObserver.disconnect()
    }
  }, [])

  return { scrolled, activeSection }
}

function App() {
  const { scrolled, activeSection } = usePageMotion()

  return (
    <main>
      <header className={`nav shell${scrolled ? ' is-scrolled' : ''}`}>
        <a className="brand" href="#top" aria-label="返回首页">
          <strong>LYQ.</strong><span>PORTFOLIO<br />2026</span>
        </a>
        <nav aria-label="主导航">
          <a className={activeSection === 'profile' ? 'is-active' : ''} href="#profile">关于</a>
          <a className={activeSection === 'work' ? 'is-active' : ''} href="#work">项目</a>
          <a className={activeSection === 'capability' ? 'is-active' : ''} href="#capability">能力</a>
        </nav>
        <a className={`nav-contact${activeSection === 'contact' ? ' is-active' : ''}`} href="mailto:3474405049@qq.com">联系我 <ArrowUpRight size={17} /></a>
      </header>

      <section className="hero" id="top">
        <video autoPlay muted loop playsInline poster="/media/fengxing-annual.jpg" aria-hidden="true">
          <source src="/media/hero-bg.mp4" type="video/mp4" />
        </video>
        <div className="hero-veil" />
        <div className="grid-texture" />
        <div className="hero-glow" />

        <div className="hero-layout shell">
          <div className="hero-status"><i /><span>OPEN TO OPPORTUNITIES · WUHAN</span></div>
          <div className="hero-heading">
            <p>BRAND STRATEGY & CONTENT OPERATIONS</p>
            <h1>李亚祺</h1>
            <div className="hero-role"><span>品牌策划运营</span><i /> <span>媒体内容运营</span></div>
          </div>
          <div className="hero-statement">
            <span>MY VALUE</span>
            <h2>用内容建立品牌感知，<br />用数据完成增长闭环。</h2>
          </div>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">查看精选项目 <ArrowDown size={18} /></a>
            <a className="button button-quiet" href="mailto:3474405049@qq.com">发送邮件 <ArrowUpRight size={18} /></a>
          </div>
          <aside className="hero-id">
            <img src="/media/id-photo.JPG" alt="李亚祺证件照" />
            <div><span>李亚祺 / LI YAQI</span><small>新闻与传播硕士在读</small></div>
          </aside>
          <div className="hero-index"><span>SCROLL TO EXPLORE</span><strong>01</strong></div>
        </div>
      </section>

      <section className="metric-strip" aria-label="关键成果">
        <div className="shell metrics">
          {stats.map((item, index) => (
            <article key={item.label} data-reveal style={{ '--reveal-delay': `${index * 80}ms` }}>
              <span>0{index + 1}</span>
              <CountUp target={item.target} decimals={item.decimals} suffix={item.suffix} fallback={item.value} />
              <p>{item.label}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="profile section shell" id="profile">
        <SectionTitle
          number="01"
          kicker="PROFILE / EXPERIENCE"
          title={<>从内容出发，<br /><em>让品牌被记住。</em></>}
          aside="策略不是停在方案里的判断，而是能够被生产、被传播、被验证的内容行动。"
        />

        <div className="profile-grid">
          <article className="bio-card panel" data-reveal>
            <div className="bio-photo"><img src="/media/id-photo.JPG" alt="李亚祺" /></div>
            <div className="bio-body">
              <span className="mini-label">ABOUT ME</span>
              <p>新闻与传播硕士在读，拥有 3 年多平台内容实操经验。参与过大型品牌活动、达人孵化、法律内容创业和海外社媒矩阵建设，擅长把策略转化为可执行、可测量的内容系统。</p>
              <div className="contact-list">
                <a href="mailto:3474405049@qq.com"><Mail />3474405049@qq.com</a>
                <a href="tel:+8613231009797"><Phone />13231009797</a>
                <span><MapPin />武汉</span>
              </div>
            </div>
          </article>

          <article className="education-card panel" data-reveal style={{ '--reveal-delay': '110ms' }}>
            <span className="mini-label">EDUCATION</span>
            <div className="education-item">
              <time>2025.09 — 2027.06</time>
              <h3>中南财经政法大学</h3>
              <p>新闻与传播硕士</p>
            </div>
            <div className="education-item">
              <time>2021.09 — 2025.06</time>
              <h3>湖北大学</h3>
              <p>新闻学本科</p>
            </div>
          </article>
        </div>

        <div className="experience-block">
          <div className="experience-intro" data-reveal>
            <span className="mini-label">WORK EXPERIENCE</span>
            <h3>工作经历</h3>
            <p>覆盖海外内容、品牌活动、账号孵化与内容创业。</p>
          </div>
          <div className="timeline">
            {experiences.map((item, index) => (
              <article key={`${item.company}-${item.period}`} data-reveal style={{ '--reveal-delay': `${index * 65}ms` }}>
                <div className="timeline-marker"><span>{String(index + 1).padStart(2, '0')}</span></div>
                <time>{item.period}</time>
                <div><h4>{item.company}</h4><p>{item.role}</p></div>
                <span className="timeline-tag">{item.tag}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="field section shell" aria-labelledby="field-title">
        <div className="field-heading" data-reveal>
          <span className="mini-label">FIELD NOTES / 现场记录</span>
          <h2 id="field-title">不止做内容，<br />也在现场让它发生。</h2>
        </div>
        <div className="field-grid">
          {fieldNotes.map((item, index) => (
            <figure className={item.className || ''} key={`${item.company}-${item.detail}-${index}`} data-reveal style={{ '--reveal-delay': `${index * 70}ms` }}>
              <img src={item.image} alt={`${item.company}${item.detail}`} />
              <figcaption><span>{String(index + 1).padStart(2, '0')}</span><strong>{item.company}</strong><small>{item.detail}</small></figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="work section shell" id="work">
        <SectionTitle
          number="02"
          kicker="SELECTED WORK"
          title={<>真实项目，<br /><em>真实结果。</em></>}
          aside="从账号策略、内容生产到传播执行，所有项目均来自个人作品集。"
        />
        <div className="project-grid">
          {projects.map((project) => (
            <article className={`project-card ${project.layout}`} key={project.index} data-reveal style={{ '--reveal-delay': `${(Number(project.index) - 1) % 2 * 90}ms` }}>
              <div className="project-visual"><img src={project.image} alt={`${project.title}项目画面`} /></div>
              <div className="project-content">
                <div className="project-meta"><span>{project.index}</span><p>{project.type}</p></div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-result"><strong>{project.metric}</strong><span>{project.metricLabel}</span></div>
              </div>
            </article>
          ))}
        </div>

        <div className="archive">
          <div className="archive-heading" data-reveal>
            <span className="mini-label">CONTENT ARCHIVE</span>
            <h3>稿件与个人创作</h3>
            <p>点击查看原文或原视频</p>
          </div>
          <div className="archive-list">
            {portfolioLinks.map(({ icon: Icon, category, title, meta, href }, index) => (
              <a href={href} target="_blank" rel="noreferrer" key={title} data-reveal style={{ '--reveal-delay': `${index * 45}ms` }}>
                <span className="archive-index">{String(index + 1).padStart(2, '0')}</span>
                <Icon />
                <div><small>{category} / {meta}</small><strong>{title}</strong></div>
                <ArrowUpRight />
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="capability section" id="capability">
        <div className="shell">
          <SectionTitle
            number="03"
            kicker="CAPABILITY SYSTEM"
            title={<>创意落地，<br /><em>增长有迹可循。</em></>}
            aside="把策略、内容、数据与工具组合成一套稳定的工作方法。"
          />
          <div className="capability-grid">
            {strengths.map(({ icon: Icon, index, title, text, tags }) => (
              <article className="capability-card" key={title} data-reveal style={{ '--reveal-delay': `${(Number(index) - 1) % 3 * 75}ms` }}>
                <div className="capability-top"><span>{index}</span><Icon /></div>
                <h3>{title}</h3>
                <p>{text}</p>
                <div className="tag-list">{tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer className="contact" id="contact">
        <div className="contact-backdrop"><img src="/media/btv-team.jpg" alt="" /></div>
        <div className="contact-veil" />
        <div className="grid-texture" />
        <div className="contact-glow" />
        <div className="contact-inner shell">
          <div className="section-code" data-reveal><span>04</span><p>LET'S WORK TOGETHER</p></div>
          <p className="contact-kicker" data-reveal style={{ '--reveal-delay': '70ms' }}>期待品牌策划运营 / 媒体内容运营机会</p>
          <h2 data-reveal style={{ '--reveal-delay': '130ms' }}>一个好故事，<br />从一次<span>对话</span>开始。</h2>
          <div className="contact-actions" data-reveal style={{ '--reveal-delay': '200ms' }}>
            <a className="contact-mail" href="mailto:3474405049@qq.com">3474405049@qq.com <ArrowUpRight /></a>
            <a className="button button-quiet" href="tel:+8613231009797"><Phone size={18} /> 13231009797</a>
          </div>
          <div className="contact-footer">
            <span>李亚祺 · BRAND & CONTENT PORTFOLIO</span>
            <span>WUHAN / CHINA</span>
            <a href="#top">BACK TO TOP ↑</a>
          </div>
        </div>
      </footer>
    </main>
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode><App /></React.StrictMode>,
)
