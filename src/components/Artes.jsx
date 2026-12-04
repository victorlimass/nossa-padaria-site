import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'motion/react'
import { toPng } from 'html-to-image'

/* Uma arte em tamanho real (ex.: 1080×1350), reduzida para caber na largura disponível */
export function Artboard({ art, className = '', maxH }) {
  const box = useRef(null)
  const [scale, setScale] = useState(0)
  useLayoutEffect(() => {
    const el = box.current
    const fit = () => {
      const w = el.clientWidth
      let s = w / art.w
      if (maxH && art.h * s > maxH) s = maxH / art.h
      setScale(s)
    }
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(el)
    return () => ro.disconnect()
  }, [art, maxH])
  return (
    <div ref={box} className={`artboard ${className}`} style={{ height: art.h * scale || undefined, aspectRatio: scale ? undefined : `${art.w}/${art.h}` }}>
      <div className="art-inner" style={{ width: art.w, height: art.h, transform: `scale(${scale})`, left: maxH ? `calc(50% - ${(art.w * scale) / 2}px)` : 0 }} dangerouslySetInnerHTML={{ __html: art.html }} />
    </div>
  )
}

/* Gera o PNG em tamanho real a partir de uma cópia fora da tela */
async function downloadPng(art) {
  const host = document.createElement('div')
  host.style.cssText = `position:fixed;left:-20000px;top:0;width:${art.w}px;height:${art.h}px;`
  host.innerHTML = art.html
  document.body.appendChild(host)
  try {
    await document.fonts.ready
    await Promise.all([...host.querySelectorAll('img')].map((i) => (i.complete ? null : new Promise((r) => { i.onload = i.onerror = r }))))
    const url = await toPng(host.firstElementChild, { width: art.w, height: art.h, pixelRatio: 1, cacheBust: true })
    const a = document.createElement('a')
    a.href = url
    a.download = `nossa-padaria-${art.id}.png`
    a.click()
  } finally {
    host.remove()
  }
}

export function DownloadButton({ art, className = '' }) {
  const [state, setState] = useState('idle')
  const go = async () => {
    setState('busy')
    try {
      await downloadPng(art)
      setState('ok')
    } catch (e) {
      console.error(e)
      setState('err')
    }
    setTimeout(() => setState('idle'), 1800)
  }
  return (
    <button type="button" className={`btn small ${className}`} onClick={go} disabled={state === 'busy'}>
      {state === 'busy' ? 'Gerando…' : state === 'ok' ? '✓ Baixado' : state === 'err' ? 'Tente de novo' : '↓ Baixar PNG'}
    </button>
  )
}

/* Visualizador em tela cheia, com setas e download */
function Lightbox({ items, index, onClose, onNav }) {
  const art = items[index]
  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const k = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onNav(1)
      if (e.key === 'ArrowLeft') onNav(-1)
    }
    window.addEventListener('keydown', k)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', k)
    }
  }, [onClose, onNav])
  const maxH = typeof window !== 'undefined' ? window.innerHeight - 150 : 800
  return createPortal(
    <motion.div className="overlay lb" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={(e) => e.target === e.currentTarget && onClose()} role="dialog" aria-modal="true" aria-label={art.title}>
      <div className="lb-top">
        <b>{art.title}</b>
        <span>{index + 1} / {items.length} · {art.w}×{art.h}</span>
        <DownloadButton art={art} className="gold" />
        <button type="button" className="lb-x" onClick={onClose} aria-label="Fechar">×</button>
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={art.id} className="lb-stage" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }} transition={{ duration: 0.2 }} drag="x" dragConstraints={{ left: 0, right: 0 }} onDragEnd={(_, i) => (i.offset.x < -80 ? onNav(1) : i.offset.x > 80 ? onNav(-1) : null)} onClick={(e) => e.target === e.currentTarget && onClose()}>
          <Artboard art={art} maxH={maxH} className="lb-art" />
        </motion.div>
      </AnimatePresence>
      {items.length > 1 && (
        <>
          <button type="button" className="lb-arrow l" onClick={() => onNav(-1)} aria-label="Arte anterior">‹</button>
          <button type="button" className="lb-arrow r" onClick={() => onNav(1)} aria-label="Próxima arte">›</button>
        </>
      )}
    </motion.div>,
    document.body,
  )
}

/* Grade de miniaturas; tocar abre em tela cheia */
export function Gallery({ items, cols = 3, className = '' }) {
  const [open, setOpen] = useState(null)
  const close = useCallback(() => setOpen(null), [])
  const nav = useCallback((d) => setOpen((v) => (v + d + items.length) % items.length), [items.length])
  return (
    <>
      <motion.div className={`gallery ${className}`} style={{ '--cols': cols }} initial="h" whileInView="s" viewport={{ once: true, margin: '0px 0px -40px 0px' }} variants={{ s: { transition: { staggerChildren: 0.06 } } }}>
        {items.map((a, i) => (
          <motion.figure key={a.id} className={a.w > a.h * 1.3 ? 'wide' : ''} variants={{ h: { opacity: 0, y: 20 }, s: { opacity: 1, y: 0 } }}>
            <motion.button type="button" className="g-thumb" onClick={() => setOpen(i)} whileHover={{ y: -6 }} aria-label={`Ampliar ${a.title}`}>
              <Artboard art={a} />
              <span className="g-zoom" aria-hidden="true">⤢ Ampliar</span>
            </motion.button>
            <figcaption>
              <span>{a.title}</span>
              <DownloadButton art={a} className="ghost-dark" />
            </figcaption>
          </motion.figure>
        ))}
      </motion.div>
      <AnimatePresence>{open !== null && <Lightbox items={items} index={open} onClose={close} onNav={nav} />}</AnimatePresence>
    </>
  )
}

/* Carrossel de uma sequência (ex.: posts do carrossel ou stories) */
export function Carousel({ items }) {
  const [i, setI] = useState(0)
  const [open, setOpen] = useState(null)
  useEffect(() => setI(0), [items])
  const go = (d) => setI((v) => (v + d + items.length) % items.length)
  const close = useCallback(() => setOpen(null), [])
  const nav = useCallback((d) => setOpen((v) => (v + d + items.length) % items.length), [items.length])
  const art = items[i]
  return (
    <div className="carousel">
      <div className="car-stage" tabIndex={0} onKeyDown={(e) => (e.key === 'ArrowRight' ? go(1) : e.key === 'ArrowLeft' ? go(-1) : null)} aria-label="Slides; use as setas">
        <AnimatePresence mode="wait">
          <motion.button type="button" key={art.id} className="car-slide" onClick={() => setOpen(i)} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.25 }} drag="x" dragConstraints={{ left: 0, right: 0 }} onDragEnd={(_, info) => (info.offset.x < -60 ? go(1) : info.offset.x > 60 ? go(-1) : null)} aria-label={`Ampliar ${art.title}`}>
            <Artboard art={art} />
          </motion.button>
        </AnimatePresence>
        <button type="button" className="sd-arrow l" onClick={() => go(-1)} aria-label="Slide anterior">‹</button>
        <button type="button" className="sd-arrow r" onClick={() => go(1)} aria-label="Próximo slide">›</button>
      </div>
      <div className="car-foot">
        <span>{art.title}</span>
        <DownloadButton art={art} />
      </div>
      <div className="sd-dots">
        {items.map((a, j) => (
          <button key={a.id} type="button" className={j === i ? 'on' : ''} onClick={() => setI(j)} aria-label={a.title} />
        ))}
      </div>
      <AnimatePresence>{open !== null && <Lightbox items={items} index={open} onClose={close} onNav={nav} />}</AnimatePresence>
    </div>
  )
}
