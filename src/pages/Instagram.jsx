import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'motion/react'
import { AREAS, BIO, DECEMBER, FIRST_POSTS, ID_CAPTION, PILLARS, PROFILE_CHECK, WEEK, icon } from '../data'
import ARTES from '../artes/artes'
import { Carousel } from '../components/Artes'
import { NextPage, PageHero, SectionNav } from '../components/Layout'
import { Checklist, CopyButton, DataTable, Item, Note, Reveal, Section, Stagger } from '../components/ui'

const area = AREAS[1]

function Pillars() {
  const [sel, setSel] = useState(0)
  return (
    <div className="pillars">
      <Stagger as="div" className="pillar-row" gap={0.1}>
        {PILLARS.map(([n, pct, d, ic], i) => (
          <Item as="button" type="button" key={n} className={`pil${sel === i ? ' on' : ''}`} onClick={() => setSel(i)} whileHover={{ y: -4 }} aria-pressed={sel === i}>
            <img src={icon(ic)} alt="" />
            <b>{n}</b>
            <span className="pct">{pct}%</span>
            <span className="bar">
              <motion.i initial={{ width: 0 }} whileInView={{ width: `${(pct / 40) * 100}%` }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.2 + i * 0.1, ease: 'easeOut' }} />
            </span>
          </Item>
        ))}
      </Stagger>
      <AnimatePresence mode="wait">
        <motion.p key={sel} className="pil-desc" initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }}>
          <b>{PILLARS[sel][0]}:</b> {PILLARS[sel][2]}
        </motion.p>
      </AnimatePresence>
    </div>
  )
}

function WeekTabs() {
  const today = new Date().getDay()
  const start = Math.max(0, WEEK.findIndex((w) => w[3] === today))
  const [sel, setSel] = useState(start)
  const w = WEEK[sel]
  return (
    <Reveal className="week">
      <div className="week-tabs" role="tablist" aria-label="Dias da semana">
        {WEEK.map((d, i) => (
          <button key={d[0]} type="button" role="tab" aria-selected={sel === i} className={sel === i ? 'on' : ''} onClick={() => setSel(i)}>
            {sel === i && <motion.span className="wt-bg" layoutId="weekTab" transition={{ type: 'spring', stiffness: 400, damping: 30 }} />}
            <span>{d[0] === 'Todos os dias' ? 'Todo dia' : d[0].slice(0, 3)}</span>
            {d[3] === today && <i className="today-dot" title="Hoje" />}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={sel} className="week-card" role="tabpanel" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }}>
          <span className="fmt">{w[1]}</span>
          <h4>{w[0]}</h4>
          <p>{w[2]}</p>
        </motion.div>
      </AnimatePresence>
    </Reveal>
  )
}

const FEED = ARTES.identidade.filter((a) => a.h === 1350)
const STORIES = ARTES.identidade.filter((a) => a.h === 1920)

function IdentitySlides() {
  const [fmt, setFmt] = useState('feed')
  return (
    <Reveal className="slides-demo">
      <div className="seg" role="radiogroup" aria-label="Formato">
        {[
          ['feed', 'Feed · 7 slides'],
          ['stories', 'Stories · 7 telas'],
        ].map(([k, l]) => (
          <button key={k} type="button" role="radio" aria-checked={fmt === k} className={fmt === k ? 'on' : ''} onClick={() => setFmt(k)}>
            {fmt === k && <motion.span className="seg-bg" layoutId="idFmt" />}
            <span>{l}</span>
          </button>
        ))}
      </div>
      <div className={fmt === 'stories' ? 'car-narrow' : ''}>
        <Carousel items={fmt === 'feed' ? FEED : STORIES} />
      </div>
    </Reveal>
  )
}

function calendarRow() {
  const d = new Date()
  const day = d.getMonth() === 11 ? d.getDate() : 0
  if (!day) return -1
  return [7, 14, 21, 24, 31].findIndex((end) => day <= end)
}

export default function Instagram() {
  return (
    <>
      <PageHero area={area} title="Instagram">
        O perfil pronto para converter, o que postar em cada dia e o calendário das primeiras semanas.
      </PageHero>
      <SectionNav sections={area.sections} />

      <Section id="perfil" kicker="Fase 1 · até 14/12" title="Preparar o perfil" lead="Nenhum anúncio deve rodar antes desta lista estar completa. As marcações ficam salvas neste navegador.">
        <div className="cols">
          <Checklist items={PROFILE_CHECK} storageKey="np-check" />
          <div>
            <Reveal className="bio-card" whileHover={{ rotate: -1 }}>
              <div className="bio-top">
                <span className="avatar-s"><img src="assets/logos/simbolo-bege.svg" alt="" /></span>
                <b>nossapadaria.df</b>
              </div>
              <p>{BIO}</p>
              <CopyButton text={BIO} label="Copiar bio" className="on-red" />
            </Reveal>
            <Reveal as="p" className="muted small">Endereço completo no botão de contato: St. QI 24, Taguatinga, Brasília – DF, CEP 72135-240.</Reveal>
          </div>
        </div>
        <Reveal as="h3">Os 12 primeiros posts</Reveal>
        <Stagger as="ol" className="post-grid" gap={0.04}>
          {FIRST_POSTS.map((p, i) => (
            <Item key={i} whileHover={{ y: -4, rotate: i % 2 ? 1 : -1 }}>
              <span>{String(i + 1).padStart(2, '0')}</span>
              {p}
            </Item>
          ))}
        </Stagger>
        <Reveal className="center-cta">
          <Link to="/perfil" className="btn">Ver como o perfil fica pronto →</Link>
        </Reveal>
      </Section>

      <Section id="conteudo" alt kicker="O que postar" title="Estratégia de conteúdo" lead="A meta é postar 5 vezes por semana no feed e fazer stories todos os dias, sempre com conteúdo real da padaria gravado no celular.">
        <Reveal as="h3">Os 4 pilares</Reveal>
        <Pillars />
        <Reveal as="h3">Semana padrão</Reveal>
        <WeekTabs />
        <Note>
          <b>Regras de gravação:</b> vídeo vertical, de 7 a 15 segundos, luz natural e o produto aparecendo já no primeiro segundo. Use legenda curta e termine com uma chamada para ação, como "Peça no WhatsApp" ou "Passa aqui hoje".
        </Note>
      </Section>

      <Section id="calendario" kicker="Dezembro" title="Calendário das primeiras semanas" lead="Neste fim de ano não vamos trabalhar com encomendas de Natal e Réveillon. O foco é lembrar o bairro de que a Nossa Padaria está aqui desde fevereiro e trazer clientes para o pão do dia, o café da manhã e os mistos.">
        <DataTable head={['Semana', 'Foco', 'Conteúdo', 'Anúncio']} rows={DECEMBER} highlight={calendarRow()} />
        <Note>Avise nos stories e no Google o horário de funcionamento em 24, 25, 31/12 e 1/1.</Note>
      </Section>

      <Section id="post-identidade" alt kicker="Primeiro post fixado" title="Post de apresentação da identidade" lead="Um carrossel de 7 slides apresenta a nova marca e explica o nome, o símbolo, as cores e os grafismos. Ele tem uma versão para o feed e outra para os stories.">
        <div className="cols">
          <div>
            <IdentitySlides />
            <Reveal as="h3">Formatos</Reveal>
            <Stagger as="ul" className="steps bullets">
              <Item><b>Feed:</b> carrossel 1080×1350 (4:5), com os 7 slides juntos.</Item>
              <Item><b>Stories:</b> 1080×1920, um story por slide, com as faixas de cima e de baixo livres. Depois, salve no destaque "Nossa marca".</Item>
            </Stagger>
            <Reveal as="h3">Quando publicar</Reveal>
            <Reveal as="p">Deve ser o primeiro post fixado do perfil, publicado assim que a bio e os destaques estiverem prontos, antes dos anúncios. Fixe o post no topo do perfil.</Reveal>
          </div>
          <div>
            <Reveal as="h3" style={{ marginTop: 0 }}>Legenda</Reveal>
            <Reveal className="caption">
              <p>{ID_CAPTION}</p>
              <CopyButton text={ID_CAPTION} label="Copiar legenda" />
            </Reveal>
          </div>
        </div>
      </Section>

      <NextPage current={area.path} />
    </>
  )
}
