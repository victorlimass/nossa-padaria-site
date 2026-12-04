import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'motion/react'
import { AREAS, ICONS, LOGO, PHASES, PROFILE_CHECK, currentPhase, icon } from '../data'
import { Counter, Progress, Reveal, Stagger, Item, useLocalState } from '../components/ui'

const FLOAT = [
  { n: 'baguetes', x: '6%', y: '14%', s: 120, r: -14, d: 0 },
  { n: 'croissant', x: '78%', y: '8%', s: 110, r: 12, d: 0.6 },
  { n: 'pao-de-queijo', x: '86%', y: '62%', s: 96, r: -6, d: 1.2 },
  { n: 'rosca', x: '64%', y: '78%', s: 86, r: -8, d: 0.3 },
  { n: 'pao-de-forma', x: '2%', y: '70%', s: 92, r: 8, d: 0.9 },
]

function Hero() {
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 60, damping: 18 })
  const sy = useSpring(my, { stiffness: 60, damping: 18 })
  const px = useTransform(sx, (v) => v * 24)
  const py = useTransform(sy, (v) => v * 24)
  return (
    <section
      className="hero"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        mx.set((e.clientX - r.left) / r.width - 0.5)
        my.set((e.clientY - r.top) / r.height - 0.5)
      }}
    >
      <motion.div className="floaters" style={{ x: px, y: py }} aria-hidden="true">
        {FLOAT.map((f) => (
          <motion.img
            key={f.n}
            src={icon(f.n, 'creme')}
            alt=""
            style={{ left: f.x, top: f.y, width: f.s }}
            initial={{ opacity: 0, scale: 0.4, rotate: f.r - 30 }}
            animate={{ opacity: 0.22, scale: 1, rotate: [f.r, f.r + 6, f.r], y: [0, -14, 0] }}
            transition={{ opacity: { delay: f.d * 0.4, duration: 0.8 }, scale: { delay: f.d * 0.4, type: 'spring' }, rotate: { duration: 6 + f.d, repeat: Infinity, ease: 'easeInOut' }, y: { duration: 5 + f.d, repeat: Infinity, ease: 'easeInOut' } }}
          />
        ))}
      </motion.div>
      <div className="wrap hero-grid">
        <div>
          <motion.img className="hero-logo" src={LOGO.hb} alt="Nossa Padaria" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} />
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.15 }}>
            Estratégia de Instagram e tráfego pago
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.3 }}>
            Primeiro o perfil fica pronto, depois entram os anúncios. A Nossa Padaria tem clientes fiéis desde fevereiro. Com uma padaria nova ao lado, o Instagram passa a manter esses clientes perto e a trazer novos.
          </motion.p>
          <motion.div className="hero-cta" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.45 }}>
            <Link to="/plano" className="btn gold">Começar pelo plano</Link>
            <Link to="/perfil" className="btn ghost">Ver perfil de exemplo</Link>
          </motion.div>
          <motion.p className="meta" initial={{ opacity: 0 }} animate={{ opacity: 0.85 }} transition={{ delay: 0.7 }}>
            @nossapadaria.df · plano de 3 de dezembro de 2026
          </motion.p>
        </div>
        <motion.div className="hero-symbol" initial={{ opacity: 0, scale: 0.7, rotate: -10 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 70, damping: 12, delay: 0.2 }}>
          <motion.img src={LOGO.sb} alt="" whileHover={{ scale: 1.04, rotate: -2 }} />
        </motion.div>
      </div>
      <motion.a href="#numeros" className="scroll-hint" aria-label="Rolar para baixo" animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.8 }} onClick={(e) => { e.preventDefault(); document.getElementById('numeros')?.scrollIntoView({ behavior: 'smooth' }) }}>
        ↓
      </motion.a>
    </section>
  )
}

function Stats() {
  const S = [
    { v: <Counter to={12} />, l: 'posts para deixar o perfil pronto até 14/12' },
    { v: <Counter to={1000} />, l: 'seguidores locais: a meta de 90 dias' },
    { v: <><Counter to={5} />/dia</>, l: 'pedidos pelo WhatsApp e Direct para começar' },
    { v: <>R$ <Counter to={1050} />+</>, l: 'por mês em anúncios nos primeiros 60 dias' },
  ]
  return (
    <section className="band" id="numeros">
      <div className="wrap">
        <Stagger as="div" className="stats-grid" gap={0.1}>
          {S.map((s, i) => (
            <Item as="div" key={i} className="stat" whileHover={{ y: -6 }}>
              <b>{s.v}</b>
              <span>{s.l}</span>
            </Item>
          ))}
        </Stagger>
      </div>
    </section>
  )
}

export function PhaseTimeline({ compact }) {
  const now = currentPhase()
  const [sel, setSel] = useState(now)
  const p = PHASES[sel]
  return (
    <div className={`timeline${compact ? ' compact' : ''}`}>
      <div className="tl-track" role="tablist" aria-label="Fases do plano">
        <motion.div className="tl-fill" initial={{ width: 0 }} whileInView={{ width: `${(now / (PHASES.length - 1)) * 100}%` }} viewport={{ once: true }} transition={{ duration: 1.2, ease: 'easeOut' }} />
        {PHASES.map((ph, i) => (
          <button key={i} type="button" role="tab" aria-selected={sel === i} className={`tl-step${i < now ? ' past' : ''}${i === now ? ' now' : ''}${sel === i ? ' sel' : ''}`} onClick={() => setSel(i)}>
            <span className="dot">{i < now ? '✓' : i + 1}</span>
            <span className="tl-label">
              <small>{ph.d}</small>
              {ph.t}
            </span>
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={sel} className="tl-card" role="tabpanel" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.25 }}>
          <div>
            <span className="kicker">Fase {sel + 1} · {p.d}{sel === now && <em className="now-tag">você está aqui</em>}</span>
            <h3>{p.t}</h3>
            <p>{p.p}</p>
          </div>
          <span className="budget">{p.v}</span>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

function Areas() {
  return (
    <section className="band alt">
      <div className="wrap">
        <Reveal>
          <span className="kicker">Navegue pelo plano</span>
          <h2>Tudo em quatro áreas</h2>
          <p className="lead">Escolha por onde começar. Cada área reúne as seções que antes ficavam soltas num menu de 17 links.</p>
        </Reveal>
        <Stagger as="div" className="area-grid" gap={0.1}>
          {AREAS.map((a, i) => (
            <Item as="div" key={a.path}>
              <Link to={a.path} className="area-card">
                <motion.div className="ac-inner" whileHover="hover" initial="rest" animate="rest">
                  <span className="ac-num">0{i + 1}</span>
                  <motion.img src={icon(a.icon)} alt="" variants={{ rest: { rotate: 0, scale: 1 }, hover: { rotate: -12, scale: 1.15 } }} />
                  <h3>{a.label}</h3>
                  <p>{a.desc}</p>
                  <ul>
                    {a.sections.map((s) => <li key={s.id}>{s.label}</li>)}
                  </ul>
                  <motion.span className="ac-go" variants={{ rest: { x: 0 }, hover: { x: 6 } }}>Abrir →</motion.span>
                </motion.div>
              </Link>
            </Item>
          ))}
        </Stagger>
      </div>
    </section>
  )
}

function ProfileStatus() {
  const [done] = useLocalState('np-check', {})
  const n = PROFILE_CHECK.filter((_, i) => done[i]).length
  return (
    <Reveal className="status-card">
      <div>
        <span className="kicker">Fase 1 · preparar o perfil</span>
        <h3>{n === PROFILE_CHECK.length ? 'Perfil pronto para os anúncios!' : `${n} de ${PROFILE_CHECK.length} tarefas feitas`}</h3>
        <Progress value={n / PROFILE_CHECK.length} label="Progresso do perfil" />
        <p>Nenhum anúncio deve rodar antes desta lista estar completa. As marcações ficam salvas neste navegador.</p>
      </div>
      <Link to={{ pathname: '/instagram', search: '?s=perfil' }} className="btn">Abrir checklist</Link>
    </Reveal>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <section className="band">
        <div className="wrap">
          <Reveal>
            <span className="kicker">Linha do tempo</span>
            <h2>O plano em quatro fases</h2>
            <p className="lead">Toque em cada fase para ver o foco e a verba de anúncios.</p>
          </Reveal>
          <Reveal delay={0.1}>
            <PhaseTimeline />
          </Reveal>
          <ProfileStatus />
        </div>
      </section>
      <Areas />
      <section className="band icons-band" aria-label="Grafismos da marca">
        <div className="wrap">
          <Stagger as="div" className="icon-strip" gap={0.08}>
            {ICONS.map(([n, label], i) => (
              <Item as="div" key={n} className="icon-chip" whileHover={{ y: -8, rotate: i % 2 ? 8 : -8 }}>
                <img src={icon(n)} alt={label} />
              </Item>
            ))}
          </Stagger>
        </div>
      </section>
    </>
  )
}
