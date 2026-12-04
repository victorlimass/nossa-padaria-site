import { useCallback, useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { HL, POSTS } from '../feed/feedData'
import { Slide, slideBg } from '../feed/slides'
import { LOGO } from '../data'
import { NextPage } from '../components/Layout'

const BG = { r: '#b43326', g: '#e0b56a', c: '#f3ead5' }

function useModal(open, onClose) {
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const k = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', k)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', k)
    }
  }, [open, onClose])
}

function PostModal({ post, onClose, onNav }) {
  const track = useRef(null)
  const closeRef = useRef(null)
  const [cur, setCur] = useState(0)
  const count = post.slides.length
  useModal(true, onClose)
  useEffect(() => {
    track.current.scrollLeft = 0
    setCur(0)
    closeRef.current?.focus()
  }, [post])
  const go = (d) => {
    const i = Math.max(0, Math.min(count - 1, cur + d))
    track.current.scrollTo({ left: i * track.current.clientWidth, behavior: 'smooth' })
  }
  return (
    <motion.div className="overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={(e) => e.target === e.currentTarget && onClose()} role="dialog" aria-modal="true" aria-label="Post aberto">
      <motion.div className="pv" initial={{ opacity: 0, scale: 0.92, y: 30 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }} transition={{ type: 'spring', stiffness: 260, damping: 26 }}>
        <div className="media">
          <div
            className="track"
            ref={track}
            tabIndex={0}
            onScroll={(e) => setCur(Math.round(e.currentTarget.scrollLeft / Math.max(1, e.currentTarget.clientWidth)))}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') go(1)
              if (e.key === 'ArrowLeft') go(-1)
            }}
          >
            {post.slides.map((s, i) => (
              <Slide key={i} s={s} />
            ))}
          </div>
          {cur > 0 && <button type="button" className="arw p" onClick={() => go(-1)} aria-label="Slide anterior">‹</button>}
          {cur < count - 1 && <button type="button" className="arw n" onClick={() => go(1)} aria-label="Próximo slide">›</button>}
          {count > 1 && (
            <div className="dts">
              {post.slides.map((_, j) => (
                <motion.span key={j} animate={{ scale: j === cur ? 1.3 : 1, opacity: j === cur ? 1 : 0.5 }} />
              ))}
            </div>
          )}
        </div>
        <div className="side">
          <div className="sh">
            <i><img src={LOGO.sb} alt="" /></i>nossapadaria.df
            <button ref={closeRef} type="button" className="x" onClick={onClose} aria-label="Fechar">×</button>
          </div>
          <div className="cap">
            <b>nossapadaria.df</b> {post.cap}
          </div>
          <div className="why">
            <b>Por que este post:</b> {post.why}
          </div>
          <div className="post-nav">
            <button type="button" onClick={() => onNav(-1)}>← Post anterior</button>
            <button type="button" onClick={() => onNav(1)}>Próximo post →</button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

const STORY_MS = 5000
function Stories({ hl, onClose }) {
  const [si, setSi] = useState(0)
  const [paused, setPaused] = useState(false)
  const s = hl.slides[si]
  useModal(true, onClose)
  const step = useCallback(
    (d) =>
      setSi((v) => {
        const n = v + d
        if (n >= hl.slides.length) {
          setTimeout(onClose)
          return v
        }
        return Math.max(0, n)
      }),
    [hl, onClose],
  )
  const [prog, setProg] = useState(0)
  const pausedRef = useRef(false)
  pausedRef.current = paused
  useEffect(() => {
    setProg(0)
    let elapsed = 0
    let last = performance.now()
    let raf
    const tick = (t) => {
      if (!pausedRef.current) elapsed += t - last
      last = t
      const p = Math.min(1, elapsed / STORY_MS)
      setProg(p)
      if (p >= 1) step(1)
      else raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [si, step])
  useEffect(() => {
    const k = (e) => {
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [step])
  return (
    <motion.div className="overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={(e) => e.target === e.currentTarget && onClose()} role="dialog" aria-modal="true" aria-label={`Stories: ${hl.n}`}>
      <motion.div className="st" initial={{ scale: 0.6, opacity: 0, borderRadius: 60 }} animate={{ scale: 1, opacity: 1, borderRadius: 14, background: BG[slideBg(s)] }} exit={{ scale: 0.7, opacity: 0 }} transition={{ type: 'spring', stiffness: 240, damping: 24 }} onPointerDown={() => setPaused(true)} onPointerUp={() => setPaused(false)} onPointerLeave={() => setPaused(false)}>
        <div className="bars">
          {hl.slides.map((_, j) => (
            <span key={j}>
              {j < si && <i style={{ width: '100%' }} />}
              {j === si && <i style={{ width: `${prog * 100}%` }} />}
            </span>
          ))}
        </div>
        <div className="sth">
          <i><img src={LOGO.sb} alt="" /></i>
          <span>nossapadaria.df · {hl.n}</span>
          {paused && <small className="paused">pausado</small>}
          <button type="button" className="x" onClick={onClose} aria-label="Fechar stories">×</button>
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={si} className="frame" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.22 }}>
            <Slide s={s} />
          </motion.div>
        </AnimatePresence>
        <button type="button" className="tap l" onClick={() => step(-1)} aria-label="Story anterior" />
        <button type="button" className="tap r" onClick={() => step(1)} aria-label="Próximo story" />
      </motion.div>
    </motion.div>
  )
}

const pinSvg = <svg className="mk" viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M14 2l8 8-3 1-4 4 1 5-2 2-5-5-5 5-1-1 5-5-5-5 2-2 5 1 4-4z" /></svg>
const multiSvg = <svg className="mk" viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M7 3h12a2 2 0 0 1 2 2v12h-2V5H7z" /><rect x="3" y="7" width="14" height="14" rx="2" /></svg>

export default function Perfil() {
  const [post, setPost] = useState(null)
  const [story, setStory] = useState(null)
  const [seen, setSeen] = useState({})
  const [followed, setFollowed] = useState(false)
  const closePost = useCallback(() => setPost(null), [])
  const closeStory = useCallback(() => setStory(null), [])
  const openStory = (i) => {
    setSeen((s) => ({ ...s, [i]: true }))
    setStory(i)
  }

  return (
    <div className="perfil-page">
      <section className="intro">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <span className="kicker">Perfil de exemplo</span>
          <h1>O Instagram da Nossa Padaria, pronto</h1>
          <p>Perfil de exemplo com bio, destaques e os 12 primeiros posts. Toque num post para abrir, passar os slides e ler a legenda. Toque num destaque para ver os stories (segure para pausar).</p>
        </motion.div>
      </section>

      <div className="wrapP">
        <motion.div className="phone" aria-label="Perfil de exemplo no Instagram" initial={{ opacity: 0, y: 60, rotate: -3 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ type: 'spring', stiffness: 70, damping: 14, delay: 0.1 }}>
          <div className="app-bar">
            <span>nossapadaria.df</span>
            <span aria-hidden="true">☰</span>
          </div>
          <div className="prof">
            <motion.button className={`avatar${seen[0] ? ' seen' : ''}`} type="button" onClick={() => openStory(0)} aria-label="Ver stories: Nossa marca" whileTap={{ scale: 0.92 }}>
              <img src={LOGO.sb} alt="" />
            </motion.button>
            <div className="stats">
              <div><b>12</b>posts</div>
              <div><b>{followed ? 1 : '—'}</b>seguidores</div>
              <div><b>—</b>seguindo</div>
            </div>
          </div>
          <div className="bio">
            <b>Nossa Padaria | Padaria em Taguatinga</b>
            <span className="cat">Padaria</span>
            <br />
            A padaria é nossa. E é sua também 🥖
            <br />
            Pão quentinho e café feitos com carinho
            <br />
            📍 St. QI 24, Taguatinga – DF
            <br />
            ⏰ Seg a sáb 6h–21h · Dom 6h–13h
            <br />
            <span className="lnk">Reservas e avisos no WhatsApp</span>
          </div>
          <div className="btns">
            <motion.button type="button" className={followed ? 'following' : 'follow'} onClick={() => setFollowed(!followed)} whileTap={{ scale: 0.94 }}>
              {followed ? 'Seguindo ✓' : 'Seguir'}
            </motion.button>
            <span>Mensagem</span>
            <span>Como chegar</span>
          </div>
          <div className="hl">
            {HL.map((h, i) => (
              <motion.button key={h.n} type="button" onClick={() => openStory(i)} whileHover={{ y: -3 }} whileTap={{ scale: 0.9 }} initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4 + i * 0.06 }}>
                <i className={seen[i] ? 'seen' : ''}>
                  <img src={h.icon} alt="" />
                </i>
                {h.n}
              </motion.button>
            ))}
          </div>
          <div className="tabs">
            <b>Posts</b>
            <span>Reels</span>
            <span>Marcados</span>
          </div>
          <div className="grid">
            {POSTS.map((p, i) => (
              <motion.button key={i} type="button" className="tile" onClick={() => setPost(i)} aria-label={`Abrir post ${i + 1}`} initial={{ opacity: 0, scale: 0.85 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: (i % 3) * 0.07 }} whileHover={{ scale: 0.97 }}>
                <Slide s={p.slides[0]} />
                {p.pin ? pinSvg : p.slides.length > 1 ? multiSvg : null}
              </motion.button>
            ))}
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {post !== null && <PostModal key="post" post={POSTS[post]} onClose={closePost} onNav={(d) => setPost((v) => (v + d + POSTS.length) % POSTS.length)} />}
      </AnimatePresence>
      <AnimatePresence>{story !== null && <Stories key={story} hl={HL[story]} onClose={closeStory} />}</AnimatePresence>
      <NextPage current="/perfil" />
    </div>
  )
}
