import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { AREAS, AVOID, COMPETITION_WEEK, DIFFERENTIATE, GOALS, ROLES } from '../data'
import { NextPage, PageHero, SectionNav } from '../components/Layout'
import { Checklist, Item, Note, Reveal, Section, Stagger } from '../components/ui'
import { PhaseTimeline } from './Home'

const area = AREAS[0]

function Roles() {
  const [who, setWho] = useState('both')
  return (
    <>
      <Reveal className="seg" role="radiogroup" aria-label="Mostrar tarefas de">
        {[
          ['both', 'Tudo'],
          ['claude', 'O que o Claude faz'],
          ['you', 'O que você faz'],
        ].map(([k, l]) => (
          <button key={k} type="button" role="radio" aria-checked={who === k} className={who === k ? 'on' : ''} onClick={() => setWho(k)}>
            {who === k && <motion.span className="seg-bg" layoutId="rolesSeg" />}
            <span>{l}</span>
          </button>
        ))}
      </Reveal>
      <Stagger as="div" className="role-grid">
        {ROLES.map(([t, c, y]) => (
          <Item as="div" key={t} className="role-card" layout>
            <h4>{t}</h4>
            <AnimatePresence initial={false}>
              {who !== 'you' && (
                <motion.p key="c" className="r-claude" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>
                  <b>Claude</b> {c}
                </motion.p>
              )}
              {who !== 'claude' && (
                <motion.p key="y" className="r-you" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>
                  <b>Você</b> {y}
                </motion.p>
              )}
            </AnimatePresence>
          </Item>
        ))}
      </Stagger>
    </>
  )
}

export default function Plano() {
  return (
    <>
      <PageHero area={area} title="O plano">
        Onde a padaria está hoje, o que muda com a concorrência nova e como o trabalho se divide entre você e o Claude.
      </PageHero>
      <SectionNav sections={area.sections} />

      <Section id="fases" kicker="Linha do tempo" title="O plano em quatro fases" lead="Investimento sugerido: R$ 1.050 a R$ 1.500 por mês nos primeiros 60 dias. Toque numa fase para ver os detalhes.">
        <Reveal delay={0.1}>
          <PhaseTimeline />
        </Reveal>
      </Section>

      <Section id="diagnostico" alt kicker="Onde estamos" title="Diagnóstico e objetivos" lead="A padaria está aberta desde fevereiro de 2026 e já tem uma base de clientes fiéis, conquistada sem nenhuma divulgação. O Instagram, porém, ainda está zerado: em 3 de dezembro tinha 0 publicações e 2 seguidores. No mesmo dia abriu uma padaria próxima chamada Sua Padaria. Por isso, a prioridade é montar o perfil rápido, levar os clientes atuais para ele e só então ampliar os anúncios.">
        <Reveal as="h3">Objetivos para os próximos 90 dias</Reveal>
        <Stagger as="ol" className="goals">
          {GOALS.map((g, i) => (
            <Item key={i} whileHover={{ x: 6 }}>{g}</Item>
          ))}
        </Stagger>
        <Note>
          <b>Dados da padaria:</b> aberta desde fevereiro de 2026. St. QI 24, Taguatinga – DF (CEP 72135-240). Funciona de segunda a sábado, das 6h às 21h, e no domingo, das 6h às 13h.
          <br />
          <b>Ainda falta:</b> se faz entrega, ticket médio, os 5 produtos mais vendidos e o orçamento mensal para anúncios.
        </Note>
      </Section>

      <Section id="concorrencia" kicker="Sua Padaria" title="Concorrência" lead="Uma padaria chamada Sua Padaria abriu perto da Nossa Padaria em 3 de dezembro de 2026. Os nomes são parecidos e podem confundir os clientes. A resposta é reforçar a marca, a história desde fevereiro e a relação com quem já compra aqui, sem citar a concorrente.">
        <div className="cols">
          <div>
            <Reveal as="h3">Esta semana</Reveal>
            <Checklist items={COMPETITION_WEEK} storageKey="np-week" />
          </div>
          <div>
            <Reveal as="h3">Como se diferenciar</Reveal>
            <Stagger as="div" className="mini-cards">
              {DIFFERENTIATE.map(([t, d]) => (
                <Item as="div" key={t} className="mini-card" whileHover={{ y: -4 }}>
                  <b>{t}</b>
                  <p>{d}</p>
                </Item>
              ))}
            </Stagger>
            <Reveal as="h3">O que evitar</Reveal>
            <Stagger as="ul" className="avoid">
              {AVOID.map((a) => (
                <Item key={a}>{a}</Item>
              ))}
            </Stagger>
          </div>
        </div>
        <Reveal as="h3">Acompanhar</Reveal>
        <Reveal as="p">Compare o movimento de cada dia com o das semanas anteriores e pergunte no caixa como os clientes novos conheceram a padaria. Se o movimento cair por duas semanas seguidas, aumente a verba de anúncios de pedidos.</Reveal>
        <Note tone="warn">Nomes tão parecidos podem ser uma questão de marca registrada. Vale verificar se "Nossa Padaria" já está registrada no INPI e conversar com um advogado de propriedade intelectual. Isto não é orientação jurídica.</Note>
      </Section>

      <Section id="papeis" alt kicker="Divisão de tarefas" title="Quem faz o quê: Claude e dono" lead="O Claude prepara o trabalho e opera no seu navegador. Publicações, mensagens a clientes e pagamentos só acontecem com a sua aprovação em cada vez.">
        <Roles />
        <Reveal as="p" className="muted">O Claude não grava fotos, não fica online 24 horas respondendo clientes e não insere dados de pagamento.</Reveal>
      </Section>

      <NextPage current={area.path} />
    </>
  )
}
