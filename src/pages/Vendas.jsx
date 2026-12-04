import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { AREAS, CAMPAIGNS, FLYER_VS_AD, GLOSSARY, LOCALS, METRICS, QUICK_REPLY, RESERVATIONS, ROUTINE, TESTING, TRAFFIC_CHAIN, TRAFFIC_STEPS, TRAFFIC_WHY, WHATS_GROUP, WHATS_PIN, WHATS_SEND, icon } from '../data'
import { NextPage, PageHero, SectionNav } from '../components/Layout'
import { Accordion, CopyButton, DataTable, Item, Note, Reveal, Section, Stagger, Steps, useLocalState } from '../components/ui'

const area = AREAS[2]
const brl = (n) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })

function ChatMock() {
  return (
    <Reveal className="chat">
      <div className="chat-top">
        <span className="avatar-s"><img src="assets/logos/simbolo-bege.svg" alt="" /></span>
        <div>
          <b>Nossa Padaria · Avisos</b>
          <small>Só administradores podem enviar mensagens</small>
        </div>
      </div>
      <div className="chat-body">
        {[
          ['📌 ' + WHATS_PIN, 'pin'],
          ['🥖 Saiu agora: pão francês quentinho!', ''],
          ['🍲 Caldos do dia prontos às 17h.', ''],
          ['🧀 Pão de queijo acabou de sair do forno.', ''],
        ].map(([t, c], i) => (
          <motion.div key={i} className={`bubble ${c}`} initial={{ opacity: 0, y: 14, scale: 0.95 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.25 + i * 0.35 }}>
            {t}
            <time>{['6:00', '6:05', '16:40', '16:55'][i]}</time>
          </motion.div>
        ))}
      </div>
    </Reveal>
  )
}

function BudgetSim() {
  const [v, setV] = useLocalState(
    'np-budget',
    CAMPAIGNS.map((c) => c.min),
  )
  const daily = v.reduce((a, b) => a + b, 0)
  const month = daily * 30
  const status = month < 1050 ? ['low', 'Abaixo do sugerido para os primeiros 60 dias'] : month > 1500 ? ['high', 'Acima do sugerido. Só aumente se os números justificarem'] : ['ok', 'Dentro da faixa sugerida de R$ 1.050 a R$ 1.500']
  const pos = Math.min(100, (month / 2100) * 100)
  return (
    <Reveal className="sim">
      <div className="sim-head">
        <h3>Quanto investir</h3>
        <p className="muted small">Arraste para escolher quanto gastar por dia em cada campanha e veja o total do mês.</p>
      </div>
      <div className="sim-rows">
        {CAMPAIGNS.map((c, i) => (
          <label key={c.n} className="sim-row">
            <span className="sim-name">
              <img src={icon(c.icon)} alt="" />
              {c.n}
              <small>sugerido {brl(c.min)}–{brl(c.max)}/dia</small>
            </span>
            <input type="range" min={0} max={40} step={1} value={v[i]} onChange={(e) => setV(v.map((x, j) => (j === i ? +e.target.value : x)))} style={{ '--p': `${(v[i] / 40) * 100}%` }} />
            <b className="sim-val">{brl(v[i])}</b>
          </label>
        ))}
      </div>
      <div className="sim-total">
        <div>
          <small>Por dia</small>
          <b>{brl(daily)}</b>
        </div>
        <div>
          <small>Por mês (30 dias)</small>
          <motion.b key={month} initial={{ scale: 1.15 }} animate={{ scale: 1 }}>
            {brl(month)}
          </motion.b>
        </div>
      </div>
      <div className="meter" aria-hidden="true">
        <span className="zone" style={{ left: `${(1050 / 2100) * 100}%`, width: `${(450 / 2100) * 100}%` }} />
        <motion.span className="needle" animate={{ left: `${pos}%` }} transition={{ type: 'spring', stiffness: 200, damping: 20 }} />
      </div>
      <AnimatePresence mode="wait">
        <motion.p key={status[0]} className={`sim-status ${status[0]}`} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
          {status[1]}
        </motion.p>
      </AnimatePresence>
      <p className="muted small">Depois de 60 dias, se o movimento estiver estável, volte para R$ 600 a R$ 750 por mês.</p>
    </Reveal>
  )
}

/* Quanto vale um cliente novo: conta simples com números que o dono escolhe */
function ClientValue() {
  const [ticket, setTicket] = useLocalState('np-ticket', 15)
  const [visits, setVisits] = useLocalState('np-visits', 3)
  const [budget, setBudget] = useState(1050)
  const month = ticket * visits * 4
  const need = Math.max(1, Math.ceil(budget / Math.max(1, month)))
  return (
    <Reveal className="value-calc">
      <div className="vc-head">
        <h3>Quanto vale um cliente novo?</h3>
        <p className="muted small">Troque os números pelos da padaria. É só uma conta de exemplo para entender a lógica.</p>
      </div>
      <div className="vc-inputs">
        <label>
          <span>Quanto um cliente gasta por visita</span>
          <div className="vc-field"><em>R$</em><input type="number" min={1} max={500} value={ticket} onChange={(e) => setTicket(Math.max(0, +e.target.value))} /></div>
        </label>
        <label>
          <span>Quantas vezes por semana ele vem</span>
          <div className="vc-field"><input type="number" min={1} max={14} value={visits} onChange={(e) => setVisits(Math.max(0, +e.target.value))} /><em>x</em></div>
        </label>
        <label>
          <span>Gasto com anúncios no mês</span>
          <div className="vc-field"><em>R$</em><input type="number" min={0} step={50} value={budget} onChange={(e) => setBudget(Math.max(0, +e.target.value))} /></div>
        </label>
      </div>
      <div className="vc-result">
        <div>
          <small>Um cliente fiel deixa por mês</small>
          <motion.b key={month} initial={{ scale: 1.15 }} animate={{ scale: 1 }}>{brl(month)}</motion.b>
        </div>
        <div>
          <small>Clientes fiéis novos para o anúncio se pagar</small>
          <motion.b key={need} initial={{ scale: 1.15 }} animate={{ scale: 1 }}>{need}</motion.b>
        </div>
      </div>
      <p className="vc-note">
        Ou seja: se os anúncios do mês trouxerem <b>{need} {need === 1 ? 'cliente' : 'clientes'}</b> que passem a vir {visits} {visits === 1 ? 'vez' : 'vezes'} por semana, eles já pagam o investimento. Todo cliente a mais é faturamento novo, e ele continua vindo nos meses seguintes, mesmo que você pause os anúncios.
      </p>
    </Reveal>
  )
}

export default function Vendas() {
  return (
    <>
      <PageHero area={area} title="Vendas & Anúncios">
        Como o WhatsApp, os anúncios e as ações no bairro trazem clientes, e quais números olhar toda semana.
      </PageHero>
      <SectionNav sections={area.sections} />

      <Section id="whatsapp" kicker="O canal mais próximo" title="WhatsApp e reservas" lead="O WhatsApp já é o canal mais próximo dos clientes: lá chegam as reservas de salgados e funciona o grupo que avisa quando sai pão, salgado ou doce. O Instagram deve levar mais gente para esses dois canais.">
        <div className="cols">
          <div>
            <Reveal as="h3">Grupo de avisos: só a padaria posta</Reveal>
            <Reveal as="p">Hoje o grupo é aberto e qualquer pessoa pode mandar mensagem. Isso esconde os avisos no meio de conversas e faz muita gente silenciar o grupo. A sugestão é manter os participantes e mudar só quem pode enviar:</Reveal>
            <Steps items={WHATS_GROUP} html />
            <Reveal className="copy-row">
              <CopyButton text={WHATS_PIN} label="Copiar mensagem fixada" />
            </Reveal>
          </div>
          <ChatMock />
        </div>
        <Reveal as="h3">O que mandar no grupo</Reveal>
        <Stagger as="div" className="mini-cards four">
          {WHATS_SEND.map(([t, d]) => (
            <Item as="div" key={t} className="mini-card" whileHover={{ y: -4 }}>
              <b>{t}</b>
              <p>{d}</p>
            </Item>
          ))}
        </Stagger>
        <Reveal as="h3">Reservas de salgados</Reveal>
        <Reveal className="quick">
          <span>Resposta rápida</span>
          <p>"{QUICK_REPLY}"</p>
          <CopyButton text={QUICK_REPLY} />
        </Reveal>
        <Steps items={RESERVATIONS} />
      </Section>

      <Section id="trafego" alt kicker="Para quem nunca anunciou" title="Tráfego pago, explicado do zero" lead="Tráfego pago é pagar um pouco por dia para o Instagram mostrar os posts da padaria para pessoas que moram ou passam perto da QI 24 e que ainda não seguem a Nossa Padaria. É o mesmo post que você já publicaria, só que chegando a muito mais gente do bairro.">
        <Reveal as="h3">Como funciona, em 4 passos</Reveal>
        <Stagger as="ol" className="how-steps" gap={0.1}>
          {TRAFFIC_STEPS.map(([t, d, ic], i) => (
            <Item key={t} whileHover={{ y: -4 }}>
              <span className="hs-n">{i + 1}</span>
              <img src={icon(ic)} alt="" />
              <b>{t}</b>
              <p>{d}</p>
            </Item>
          ))}
        </Stagger>

        <Reveal as="h3">É como um panfleto, só que mais esperto</Reveal>
        <DataTable head={['', 'Panfleto', 'Anúncio no Instagram']} rows={FLYER_VS_AD} />

        <Reveal as="h3">Por que isso é importante para a padaria</Reveal>
        <Stagger as="div" className="why-grid" gap={0.1}>
          {TRAFFIC_WHY.map(([t, d, ic]) => (
            <Item as="div" key={t} className="why-card" whileHover={{ y: -5 }}>
              <img src={icon(ic, 'creme')} alt="" />
              <b>{t}</b>
              <p>{d}</p>
            </Item>
          ))}
        </Stagger>

        <Reveal as="h3">Do anúncio ao caixa</Reveal>
        <Stagger as="ol" className="chain" gap={0.12}>
          {TRAFFIC_CHAIN.map((t, i) => (
            <Item key={t} className={i === TRAFFIC_CHAIN.length - 1 ? 'last' : ''}>{t}</Item>
          ))}
        </Stagger>

        <ClientValue />

        <Reveal as="h3">As 3 campanhas do plano, em palavras simples</Reveal>
        <Reveal as="p">Uma campanha é um grupo de anúncios com um mesmo objetivo. O plano usa três, que rodam ao mesmo tempo e se completam: uma apresenta a padaria, outra traz pedidos e a terceira traz de volta quem já conhece.</Reveal>
        <Stagger as="div" className="camp-grid" gap={0.12}>
          {CAMPAIGNS.map((c, i) => (
            <Item as="article" key={c.n} className="camp" whileHover={{ y: -6 }}>
              <img src={icon(c.icon, 'creme')} alt="" />
              <span className="camp-n">Campanha {i + 1}</span>
              <h4>{c.n}</h4>
              <span className="camp-budget">{brl(c.min)} a {brl(c.max)} por dia</span>
              <dl>
                <dt>Para quê</dt>
                <dd>{c.para}</dd>
                <dt>Quem vê</dt>
                <dd>{c.quem}</dd>
                <dt>O que mostra</dt>
                <dd>{c.mostra}</dd>
              </dl>
              <small className="camp-meta">Na Meta, escolha o objetivo: {c.meta}</small>
            </Item>
          ))}
        </Stagger>

        <Note>
          <b>Quanto custa no total:</b> nos primeiros 60 dias, somando as três, de R$ 35 a R$ 50 por dia, ou seja, de <b>R$ 1.050 a R$ 1.500 por mês</b>. É mais do que o normal porque a concorrência acabou de abrir. Depois, se o movimento estiver estável, dá para baixar para R$ 600 a R$ 750 por mês.
        </Note>
        <BudgetSim />

        <div className="cols">
          <div>
            <Reveal as="h3">Como saber se está funcionando</Reveal>
            <Steps items={TESTING} />
          </div>
          <div>
            <Reveal as="h3">Dois cuidados que fazem diferença</Reveal>
            <Note>
              <b>Saiba quem veio pelo anúncio:</b> coloque no anúncio "Mostre este anúncio no caixa e ganhe um café ou um pão de queijo" e anote no caixa quantas pessoas usaram. Assim você sabe, de verdade, quantos clientes o anúncio trouxe.
            </Note>
            <Note>
              <b>Responda rápido no WhatsApp:</b> se alguém vê o anúncio, manda mensagem e ninguém responde, o dinheiro foi perdido. Use o WhatsApp Business com mensagem automática de boas-vindas, o cardápio no catálogo e responda em até 15 minutos no horário de funcionamento.
            </Note>
          </div>
        </div>

        <Reveal as="h3">Palavras que vão aparecer</Reveal>
        <Reveal className="glossary">
          <Accordion items={GLOSSARY.map(([t, d]) => [t, <p key={t}>{d}</p>])} defaultOpen={-1} />
        </Reveal>
      </Section>

      <Section id="locais" kicker="Grátis ou quase" title="Ações locais" lead="Estas ações custam pouco ou nada e reforçam o que os anúncios fazem.">
        <Stagger as="div" className="local-grid" gap={0.07}>
          {LOCALS.map(([t, d, ic], i) => (
            <Item as="div" key={t} className="loc" whileHover={{ y: -6 }}>
              <motion.img src={icon(ic)} alt="" whileHover={{ rotate: 15 }} />
              <b>{t}</b>
              <p>{d}</p>
            </Item>
          ))}
        </Stagger>
      </Section>

      <Section id="metricas" alt kicker="Toda segunda" title="Métricas e rotina" lead="O número que mais importa é quantos clientes novos chegam por semana. As outras métricas ajudam a explicar por que esse número subiu ou caiu.">
        <Stagger as="div" className="metric-grid" gap={0.08}>
          {METRICS.map(([m, w, g]) => (
            <Item as="div" key={m} className="metric" whileHover={{ scale: 1.03 }}>
              <span className="goal">{g}</span>
              <b>{m}</b>
              <small>{w}</small>
            </Item>
          ))}
        </Stagger>
        <Reveal as="h3">Rotina semanal (30 minutos, toda segunda)</Reveal>
        <Steps items={ROUTINE} />
      </Section>

      <NextPage current={area.path} />
    </>
  )
}
