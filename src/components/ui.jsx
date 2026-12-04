import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useInView, animate } from 'motion/react'
import { icon } from '../data'

/* Estado salvo no navegador */
export function useLocalState(key, initial) {
  const [v, setV] = useState(() => {
    try {
      const s = localStorage.getItem(key)
      return s ? JSON.parse(s) : initial
    } catch {
      return initial
    }
  })
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(v))
    } catch {}
  }, [key, v])
  return [v, setV]
}

const ease = [0.22, 1, 0.36, 1]

export function Reveal({ children, delay = 0, y = 24, className, as = 'div', ...rest }) {
  const M = motion[as]
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -60px 0px' }}
      transition={{ duration: 0.6, delay, ease }}
      {...rest}
    >
      {children}
    </M>
  )
}

/* Lista com entrada escalonada */
export function Stagger({ children, className, as = 'ol', gap = 0.07 }) {
  const M = motion[as]
  return (
    <M
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '0px 0px -40px 0px' }}
      variants={{ show: { transition: { staggerChildren: gap } } }}
    >
      {children}
    </M>
  )
}
export const itemV = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease } },
}
export function Item({ children, className, as = 'li', ...rest }) {
  const M = motion[as]
  return (
    <M className={className} variants={itemV} {...rest}>
      {children}
    </M>
  )
}

export function Section({ id, title, kicker, children, alt, lead }) {
  return (
    <section id={id} className={`band${alt ? ' alt' : ''}`} data-section>
      <div className="wrap">
        <Reveal>
          {kicker && <span className="kicker">{kicker}</span>}
          <h2>{title}</h2>
          {lead && <p className="lead">{lead}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  )
}

export function Steps({ items, ordered = true, html }) {
  return (
    <Stagger as={ordered ? 'ol' : 'ul'} className={ordered ? 'steps' : 'steps bullets'}>
      {items.map((t, i) => (
        <Item key={i}>{html ? <span dangerouslySetInnerHTML={{ __html: t }} /> : t}</Item>
      ))}
    </Stagger>
  )
}

export function Note({ children, tone }) {
  return (
    <Reveal className={`note${tone ? ' ' + tone : ''}`}>
      <div>{children}</div>
    </Reveal>
  )
}

/* Tabela que vira cartões no celular */
export function DataTable({ head, rows, highlight }) {
  return (
    <Reveal className="table-wrap">
      <table className="stack">
        <thead>
          <tr>{head.map((h) => <th key={h}>{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className={highlight === i ? 'hl-row' : undefined}>
              {r.map((c, j) => (
                <td key={j} data-l={head[j]} className={j === 0 ? 'first' : undefined}>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </Reveal>
  )
}

export function CopyButton({ text, label = 'Copiar', className = '' }) {
  const [ok, setOk] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      const t = document.createElement('textarea')
      t.value = text
      document.body.appendChild(t)
      t.select()
      document.execCommand('copy')
      t.remove()
    }
    setOk(true)
    setTimeout(() => setOk(false), 1600)
  }
  return (
    <button type="button" className={`btn small ${className}`} onClick={copy} aria-live="polite">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span key={ok ? 'ok' : 'c'} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.15 }}>
          {ok ? '✓ Copiado' : label}
        </motion.span>
      </AnimatePresence>
    </button>
  )
}

export function Accordion({ items, defaultOpen = 0 }) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className="acc">
      {items.map(([title, body], i) => {
        const on = open === i
        return (
          <div key={i} className={`acc-item${on ? ' on' : ''}`}>
            <button type="button" aria-expanded={on} onClick={() => setOpen(on ? -1 : i)}>
              <span>{title}</span>
              <motion.i animate={{ rotate: on ? 45 : 0 }} aria-hidden="true">+</motion.i>
            </button>
            <AnimatePresence initial={false}>
              {on && (
                <motion.div className="acc-body" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease }}>
                  <div>{body}</div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}

export function Progress({ value, label }) {
  return (
    <div className="progress" role="progressbar" aria-valuenow={Math.round(value * 100)} aria-valuemin={0} aria-valuemax={100} aria-label={label}>
      <motion.i initial={false} animate={{ width: `${value * 100}%` }} transition={{ type: 'spring', stiffness: 120, damping: 20 }} />
    </div>
  )
}

/* Checklist salvo no navegador, com barra de progresso */
export function Checklist({ items, storageKey }) {
  const [done, setDone] = useLocalState(storageKey, {})
  const n = items.filter((_, i) => done[i]).length
  return (
    <div className="checklist">
      <div className="check-head">
        <b>{n} de {items.length} feitos</b>
        {n > 0 && (
          <button type="button" className="link-btn" onClick={() => setDone({})}>Limpar</button>
        )}
      </div>
      <Progress value={n / items.length} label="Progresso da lista" />
      <Stagger as="ul" className="check">
        {items.map((t, i) => (
          <Item key={i}>
            <label className={done[i] ? 'done' : ''}>
              <input type="checkbox" checked={!!done[i]} onChange={(e) => setDone({ ...done, [i]: e.target.checked })} />
              <motion.span className="box" animate={{ scale: done[i] ? [1, 1.25, 1] : 1 }} transition={{ duration: 0.3 }} aria-hidden="true">
                <svg viewBox="0 0 24 24"><motion.path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" initial={false} animate={{ pathLength: done[i] ? 1 : 0 }} transition={{ duration: 0.25 }} /></svg>
              </motion.span>
              <span className="txt">{t}</span>
            </label>
          </Item>
        ))}
      </Stagger>
      <AnimatePresence>
        {n === items.length && (
          <motion.p className="done-msg" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}>
            🎉 Tudo pronto! Pode seguir para a próxima fase.
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

/* Número que conta ao aparecer na tela */
export function Counter({ to, prefix = '', suffix = '', format = (n) => Math.round(n).toLocaleString('pt-BR') }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, to, { duration: 1.4, ease: 'easeOut', onUpdate: setV })
    return () => c.stop()
  }, [inView, to])
  return (
    <span ref={ref}>
      {prefix}
      {format(v)}
      {suffix}
    </span>
  )
}

export function Bread({ name, color = 'vermelho', size, className = '', rotate = 0, alt = '' }) {
  return (
    <motion.img
      src={icon(name, color)}
      alt={alt}
      className={`bread ${className}`}
      style={{ width: size, height: size, rotate }}
      whileHover={{ rotate: rotate + 12, scale: 1.12 }}
      transition={{ type: 'spring', stiffness: 300, damping: 12 }}
      draggable={false}
    />
  )
}

export function ExtLink({ href, children }) {
  return (
    <a className="ext" href={href} target="_blank" rel="noopener noreferrer">
      {children} <span aria-hidden="true">↗</span>
    </a>
  )
}
