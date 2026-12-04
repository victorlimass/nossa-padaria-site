import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react'
import { AREAS, LOGO, icon } from '../data'
import { useLocalState } from './ui'

const secLink = (path, id) => ({ pathname: path, search: `?s=${id}` })

function ThemeToggle() {
  const [theme, setTheme] = useLocalState('np-theme', null)
  useEffect(() => {
    if (theme) document.documentElement.dataset.theme = theme
    else delete document.documentElement.dataset.theme
  }, [theme])
  const dark = theme ? theme === 'dark' : window.matchMedia?.('(prefers-color-scheme: dark)').matches
  return (
    <button type="button" className="icon-btn" onClick={() => setTheme(dark ? 'light' : 'dark')} aria-label={dark ? 'Usar tema claro' : 'Usar tema escuro'} title={dark ? 'Tema claro' : 'Tema escuro'}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span key={dark ? 'd' : 'l'} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
          {dark ? '☀' : '☾'}
        </motion.span>
      </AnimatePresence>
    </button>
  )
}

export function Header() {
  const [open, setOpen] = useState(false)
  const [drop, setDrop] = useState(null)
  const [scrolled, setScrolled] = useState(false)
  const [mobileGroup, setMobileGroup] = useState(null)
  const loc = useLocation()

  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 24)
    f()
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  useEffect(() => {
    setOpen(false)
    setDrop(null)
  }, [loc.pathname, loc.search])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const k = (e) => e.key === 'Escape' && (setOpen(false), setDrop(null))
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [open])

  return (
    <header className={`site-header${scrolled ? ' scrolled' : ''}`}>
      <div className="hdr">
        <Link to="/" className="brand" aria-label="Nossa Padaria · início">
          <img src={LOGO.hb} alt="Nossa Padaria" />
        </Link>

        <nav className="main-nav" aria-label="Principal" onMouseLeave={() => setDrop(null)}>
          {AREAS.map((a, i) => (
            <div key={a.path} className="nav-item" onMouseEnter={() => setDrop(i)} onFocus={() => setDrop(i)}>
              <NavLink to={a.path} className="nav-top" aria-haspopup="true" aria-expanded={drop === i}>
                {a.label}
                <span className="chev" aria-hidden="true">▾</span>
              </NavLink>
              <AnimatePresence>
                {drop === i && (
                  <motion.div className="dropdown" initial={{ opacity: 0, y: 8, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 6, scale: 0.98 }} transition={{ duration: 0.18 }}>
                    <div className="dd-head">
                      <img src={icon(a.icon)} alt="" />
                      <p>{a.desc}</p>
                    </div>
                    {a.sections.map((s) => (
                      <Link key={s.id} to={secLink(a.path, s.id)} className="dd-link">
                        <b>{s.label}</b>
                        <span>{s.hint}</span>
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </nav>

        <div className="hdr-actions">
          <NavLink to="/perfil" className="btn gold cta-desk">
            Perfil de exemplo
          </NavLink>
          <ThemeToggle />
          <button type="button" className={`burger${open ? ' on' : ''}`} aria-label={open ? 'Fechar menu' : 'Abrir menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
            <i />
            <i />
            <i />
          </button>
        </div>
      </div>
      <ScrollBar />

      <AnimatePresence>
        {open && (
          <>
            <motion.div className="drawer-bg" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} />
            <motion.nav className="drawer" aria-label="Menu" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', stiffness: 260, damping: 30 }}>
              <motion.div initial="h" animate="s" variants={{ s: { transition: { staggerChildren: 0.05, delayChildren: 0.1 } } }}>
                <motion.div variants={dv}>
                  <Link to="/" className="dr-home">Início</Link>
                </motion.div>
                {AREAS.map((a, i) => (
                  <motion.div key={a.path} variants={dv} className="dr-group">
                    <button type="button" className="dr-top" aria-expanded={mobileGroup === i} onClick={() => setMobileGroup(mobileGroup === i ? null : i)}>
                      <img src={icon(a.icon)} alt="" />
                      <span>{a.label}</span>
                      <motion.i animate={{ rotate: mobileGroup === i ? 180 : 0 }} aria-hidden="true">▾</motion.i>
                    </button>
                    <AnimatePresence initial={false}>
                      {mobileGroup === i && (
                        <motion.div className="dr-sub" initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }}>
                          <Link to={a.path} className="dr-all">Ver tudo de {a.label} →</Link>
                          {a.sections.map((s) => (
                            <Link key={s.id} to={secLink(a.path, s.id)}>
                              {s.label}
                              <small>{s.hint}</small>
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ))}
                <motion.div variants={dv}>
                  <Link to="/perfil" className="btn gold block">Ver o perfil de exemplo</Link>
                </motion.div>
              </motion.div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}
const dv = { h: { opacity: 0, x: 30 }, s: { opacity: 1, x: 0 } }

function ScrollBar() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30 })
  return <motion.div className="scroll-bar" style={{ scaleX }} />
}

export function BackToTop() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const f = () => setShow(window.scrollY > 700)
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  return (
    <AnimatePresence>
      {show && (
        <motion.button type="button" className="to-top" aria-label="Voltar ao topo" initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.6 }} whileHover={{ y: -4 }} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          ↑
        </motion.button>
      )}
    </AnimatePresence>
  )
}

/* Rola para a seção pedida (?s=id) ou para o topo ao trocar de página */
export function ScrollManager() {
  const { pathname, search, key, state } = useLocation()
  useEffect(() => {
    if (state?.quiet) return
    const id = new URLSearchParams(search).get('s')
    if (!id) {
      window.scrollTo({ top: 0, behavior: 'instant' })
      return
    }
    let tries = 0
    const go = () => {
      const el = document.getElementById(id)
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      else if (tries++ < 20) setTimeout(go, 50)
    }
    setTimeout(go, 80)
    // as artes e imagens mudam a altura da página ao carregar: confere a posição de novo
    const fix = setTimeout(() => {
      const el = document.getElementById(id)
      if (el && Math.abs(el.getBoundingClientRect().top) > 140) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 900)
    return () => clearTimeout(fix)
  }, [pathname, search, key])
  return null
}

export function PageHero({ area, title, children }) {
  return (
    <div className="page-hero">
      <div className="wrap">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span className="kicker light">{area.label}</span>
          <h1>{title}</h1>
          <p>{children}</p>
        </motion.div>
        <motion.img className="hero-bread" src={icon(area.icon, 'creme')} alt="" initial={{ opacity: 0, rotate: -30, scale: 0.6 }} animate={{ opacity: 1, rotate: -8, scale: 1 }} transition={{ type: 'spring', stiffness: 90, damping: 12, delay: 0.15 }} />
      </div>
    </div>
  )
}

/* Barra de seções da página, com destaque da seção visível */
export function SectionNav({ sections }) {
  const [active, setActive] = useState(sections[0].id)
  const nav = useNavigate()
  const { pathname } = useLocation()
  useEffect(() => {
    const els = sections.map((s) => document.getElementById(s.id)).filter(Boolean)
    const io = new IntersectionObserver(
      (es) => {
        const vis = es.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (vis[0]) setActive(vis[0].target.id)
      },
      { rootMargin: '-35% 0px -55% 0px' },
    )
    els.forEach((e) => io.observe(e))
    return () => io.disconnect()
  }, [sections])
  useEffect(() => {
    // centraliza o botão ativo rolando só a barra, sem interromper a rolagem da página
    const btn = document.querySelector(`.sec-nav [data-id="${active}"]`)
    const bar = btn?.parentElement
    if (bar) bar.scrollTo({ left: btn.offsetLeft - bar.clientWidth / 2 + btn.clientWidth / 2, behavior: 'smooth' })
  }, [active])
  return (
    <nav className="sec-nav" aria-label="Seções desta página">
      <div className="sec-inner">
        {sections.map((s, i) => (
          <button key={s.id} type="button" data-id={s.id} className={active === s.id ? 'on' : ''} aria-current={active === s.id ? 'true' : undefined} onClick={() => {
              document.getElementById(s.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
              nav({ pathname, search: `?s=${s.id}` }, { replace: true, state: { quiet: true } })
            }}>
            {active === s.id && <motion.span className="pill-bg" layoutId="secpill" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
            <span className="n">{i + 1}</span> <span>{s.label}</span>
          </button>
        ))}
      </div>
    </nav>
  )
}

export function NextPage({ current }) {
  const order = [...AREAS.map((a) => ({ path: a.path, label: a.label, desc: a.desc, icon: a.icon })), { path: '/perfil', label: 'Perfil de exemplo', desc: 'Veja o Instagram da padaria funcionando, post por post.', icon: 'rosca' }]
  const i = order.findIndex((o) => o.path === current)
  const prev = order[i - 1]
  const next = order[i + 1]
  return (
    <div className="band next-page">
      <div className="wrap np-grid">
        {prev ? (
          <Link to={prev.path} className="np-card prev">
            <small>← Anterior</small>
            <b>{prev.label}</b>
          </Link>
        ) : (
          <Link to="/" className="np-card prev">
            <small>← Voltar</small>
            <b>Início</b>
          </Link>
        )}
        {next && (
          <Link to={next.path} className="np-card next">
            <small>Próximo →</small>
            <b>{next.label}</b>
            <span>{next.desc}</span>
            <img src={icon(next.icon, 'creme')} alt="" />
          </Link>
        )}
      </div>
    </div>
  )
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap ft-grid">
        <div>
          <img src={LOGO.hb} alt="Nossa Padaria" className="ft-logo" />
          <p>Plano vivo: revise toda segunda com os números da semana.</p>
        </div>
        <div>
          <b>Navegar</b>
          <Link to="/">Início</Link>
          {AREAS.map((a) => (
            <Link key={a.path} to={a.path}>{a.label}</Link>
          ))}
          <Link to="/perfil">Perfil de exemplo</Link>
        </div>
        <div>
          <b>A padaria</b>
          <span>St. QI 24, Taguatinga – DF</span>
          <span>CEP 72135-240</span>
          <span>Seg a sáb 6h–21h · Dom 6h–13h</span>
          <span>@nossapadaria.df</span>
        </div>
      </div>
    </footer>
  )
}
