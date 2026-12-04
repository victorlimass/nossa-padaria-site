import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { AREAS, COLORS, ICONS, JOBS_HOW, MENU_USE, UNIFORMS, UNIFORM_IG, icon } from '../data'
import ARTES from '../artes/artes'
import { Gallery } from '../components/Artes'
import { NextPage, PageHero, SectionNav } from '../components/Layout'
import { Item, Note, Reveal, Section, Stagger, Steps } from '../components/ui'

const area = AREAS[3]

function Swatches() {
  const [copied, setCopied] = useState(null)
  const copy = (hex) => {
    navigator.clipboard?.writeText(hex).catch(() => {})
    setCopied(hex)
    setTimeout(() => setCopied(null), 1400)
  }
  return (
    <Stagger as="div" className="swatches" gap={0.1}>
      {COLORS.map(([n, hex, use]) => (
        <Item as="button" type="button" key={hex} className="swatch" onClick={() => copy(hex)} whileHover={{ y: -6 }} whileTap={{ scale: 0.96 }} aria-label={`Copiar ${n} ${hex}`}>
          <span className="sw-color" style={{ background: hex }}>
            <AnimatePresence>
              {copied === hex && (
                <motion.em initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}>
                  ✓ Copiado
                </motion.em>
              )}
            </AnimatePresence>
          </span>
          <span className="sw-info">
            <b>{n}</b> {hex}
            <small>{use}</small>
          </span>
        </Item>
      ))}
    </Stagger>
  )
}

function IconGallery() {
  const [onRed, setOnRed] = useState(false)
  return (
    <Reveal>
      <div className="ig-head">
        <h3>Grafismos</h3>
        <button type="button" className="switch" role="switch" aria-checked={onRed} onClick={() => setOnRed(!onRed)}>
          <span className="sw-track"><motion.span className="sw-knob" layout transition={{ type: 'spring', stiffness: 500, damping: 30 }} /></span>
          {onRed ? 'Sobre vermelho' : 'Sobre creme'}
        </button>
      </div>
      <motion.div className="icon-gallery" animate={{ backgroundColor: onRed ? '#b43326' : '#f3ead5' }}>
        {ICONS.map(([n, label], i) => (
          <motion.figure key={n} whileHover={{ scale: 1.12, rotate: i % 2 ? 10 : -10 }} transition={{ type: 'spring', stiffness: 300, damping: 12 }}>
            <AnimatePresence mode="wait">
              <motion.img key={onRed ? 'c' : 'v'} src={icon(n, onRed ? 'creme' : 'vermelho')} alt={label} initial={{ opacity: 0, rotateY: 90 }} animate={{ opacity: 1, rotateY: 0 }} exit={{ opacity: 0, rotateY: -90 }} transition={{ duration: 0.25, delay: i * 0.04 }} />
            </AnimatePresence>
            <figcaption style={{ color: onRed ? '#f3ead5' : '#7a4a3e' }}>{label}</figcaption>
          </motion.figure>
        ))}
      </motion.div>
    </Reveal>
  )
}



export default function Marca() {
  return (
    <>
      <PageHero area={area} title="Marca & Loja">
        A identidade visual em todas as artes, o cardápio do balcão, os uniformes, a fachada e as vagas abertas.
      </PageHero>
      <SectionNav sections={area.sections} />

      <Section id="identidade" kicker="Identidade visual" title="Identidade nos posts e anúncios" lead="Use as cores e os grafismos de pães da identidade visual em todas as artes. Assim, quem vê o anúncio reconhece a padaria na rua. Toque numa cor para copiar o código.">
        <Swatches />
        <IconGallery />
        <Reveal as="p" className="muted small">As fontes da marca (Mystic Grace e Adobe Ming) ficam na pasta Fontes do Drive. Neste site, Fraunces e Courier Prime substituem as duas.</Reveal>
      </Section>

      <Section id="cardapio" alt kicker="Café da manhã" title="Cardápio" lead="O cardápio do café da manhã usa a identidade visual da marca, em tamanho A4, para o balcão e para o Instagram.">
        <div className="cols menu-cols">
          <Reveal className="menu-art">
            <Gallery items={ARTES.cardapio} cols={1} />
          </Reveal>
          <div>
            <Reveal as="h3" style={{ marginTop: 0 }}>Onde usar</Reveal>
            <Steps items={MENU_USE} />
            <Note tone="warn">Falta incluir os caldos no cardápio, com sabores e preços. Quando a máquina de espresso chegar, acrescente também uma seção nova e avise nos stories.</Note>
          </div>
        </div>
      </Section>

      <Section id="uniformes" kicker="A marca na rua" title="Uniformes e fachada" lead="A equipe uniformizada e a fachada levam a identidade visual para a rua. Fotos da equipe e da fachada também servem como conteúdo para o perfil e para os anúncios. Toque numa simulação para ampliar.">
        <Gallery items={ARTES.uniformes} cols={3} className="uni-gallery" />
        <Reveal as="h3">Peças e quem usa</Reveal>
        <Stagger as="div" className="uni-grid" gap={0.08}>
          {UNIFORMS.map(([n, d, w], i) => (
            <Item as="div" key={n} className={`uni${i === 0 ? ' wide' : ''}`} whileHover={{ y: -5 }}>
              <span className="uni-tag">{w}</span>
              <h4>{n}</h4>
              <p>{d}</p>
            </Item>
          ))}
        </Stagger>
        <Reveal as="h3">Como usar no Instagram</Reveal>
        <Steps items={UNIFORM_IG} />
        <Reveal as="p" className="muted small">As simulações usam o símbolo de pães em coração e o nome escrito. Antes de produzir, mande ao fornecedor o arquivo vetorial oficial da logo e as medidas reais da fachada.</Reveal>
      </Section>

      <Section id="vagas" alt kicker="Contratando" title="Divulgação de vagas" lead="A padaria está contratando para 6 vagas. Cada vaga tem uma arte própria nas cores da marca. Toque numa arte para ampliar ou baixe o PNG.">
        <Reveal className="mail">
          Currículos para <a href="mailto:nossapadaria.sac@gmail.com">nossapadaria.sac@gmail.com</a> · posts de 1080×1350, prontos para baixar e publicar.
        </Reveal>
        <Gallery items={ARTES.vagas} cols={3} />
        <Reveal as="h3">Como divulgar</Reveal>
        <Steps items={JOBS_HOW} />
        <Reveal as="p" className="muted small">As tarefas descritas em cada arte são sugestões. Revise antes de publicar e acrescente salário, horário e benefícios, se quiser.</Reveal>
      </Section>

      <NextPage current={area.path} />
    </>
  )
}
