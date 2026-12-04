// Todo o conteúdo do plano, separado da apresentação.
export const asset = (p) => `assets/${p}`
export const icon = (n, c = 'vermelho') => asset(`icones/${n}-${c}.svg`)
export const LOGO = {
  hb: asset('logos/logo-horizontal-bege.png'),
  hv: asset('logos/logo-horizontal-vermelha.png'),
  vb: asset('logos/logo-vertical-bege.png'),
  vv: asset('logos/logo-vertical-vermelha.png'),
  sb: asset('logos/simbolo-bege.svg'),
  sv: asset('logos/simbolo-vermelho.svg'),
}
export const ICONS = [
  ['baguetes', 'Baguetes'],
  ['croissant', 'Croissant'],
  ['pao-de-queijo', 'Pão de queijo'],
  ['paes-coracao', 'Pães em coração'],
  ['pao-de-forma', 'Pão de forma'],
  ['rosca', 'Rosca'],
]

/* ---------- Menu: 17 seções agrupadas em 4 áreas ---------- */
export const AREAS = [
  {
    path: '/plano',
    label: 'O Plano',
    icon: 'paes-coracao',
    desc: 'Onde estamos, quem é a concorrência e quem faz cada tarefa.',
    sections: [
      { id: 'fases', label: 'As 4 fases', hint: 'Linha do tempo e verba' },
      { id: 'diagnostico', label: 'Diagnóstico', hint: 'Situação e metas de 90 dias' },
      { id: 'concorrencia', label: 'Concorrência', hint: 'Como responder à Sua Padaria' },
      { id: 'papeis', label: 'Quem faz o quê', hint: 'Claude × dono' },
    ],
  },
  {
    path: '/instagram',
    label: 'Instagram',
    icon: 'croissant',
    desc: 'Perfil pronto, o que postar e o calendário das primeiras semanas.',
    sections: [
      { id: 'perfil', label: 'Preparar o perfil', hint: 'Checklist da fase 1' },
      { id: 'conteudo', label: 'Conteúdo', hint: 'Pilares e semana padrão' },
      { id: 'calendario', label: 'Primeiras semanas', hint: 'Dezembro, semana a semana' },
      { id: 'post-identidade', label: 'Post da identidade', hint: 'Carrossel de 7 slides' },
    ],
  },
  {
    path: '/vendas',
    label: 'Vendas & Anúncios',
    icon: 'pao-de-queijo',
    desc: 'WhatsApp, tráfego pago, ações no bairro e os números da semana.',
    sections: [
      { id: 'whatsapp', label: 'WhatsApp e reservas', hint: 'Grupo de avisos e pedidos' },
      { id: 'trafego', label: 'Tráfego pago', hint: 'O que é, por que importa e quanto investir' },
      { id: 'locais', label: 'Ações locais', hint: 'Grátis ou quase' },
      { id: 'metricas', label: 'Métricas e rotina', hint: 'O que olhar toda segunda' },
    ],
  },
  {
    path: '/marca',
    label: 'Marca & Loja',
    icon: 'pao-de-forma',
    desc: 'Identidade visual, cardápio, uniformes, fachada e vagas.',
    sections: [
      { id: 'identidade', label: 'Identidade', hint: 'Cores e grafismos' },
      { id: 'cardapio', label: 'Cardápio', hint: 'Café da manhã com preços' },
      { id: 'uniformes', label: 'Uniformes e fachada', hint: 'A marca na rua' },
      { id: 'vagas', label: 'Vagas', hint: '6 vagas abertas' },
    ],
  },
]

/* ---------- Plano ---------- */
export const PHASES = [
  { d: '4 a 7/12', t: 'Montar o perfil', p: 'Bio, destaques e os 12 primeiros posts.', v: 'Sem anúncio', start: '2026-12-04', end: '2026-12-07' },
  { d: '8 a 14/12', t: 'Mostrar quem já está aqui', p: 'Equipe, clientes de sempre e fornadas.', v: 'R$ 35/dia', start: '2026-12-08', end: '2026-12-14' },
  { d: '15 a 31/12', t: 'Manter e trazer clientes', p: 'Café da manhã, mistos e pão do dia no balcão e no WhatsApp.', v: 'R$ 40 a 50/dia', start: '2026-12-15', end: '2026-12-31' },
  { d: 'Janeiro em diante', t: 'Rotina e remarketing', p: 'Dois anúncios fixos e revisão toda segunda.', v: 'R$ 20 a 25/dia', start: '2027-01-01', end: '2099-12-31' },
]
export const currentPhase = (now = new Date()) => {
  const day = now.toISOString().slice(0, 10)
  const i = PHASES.findIndex((p) => day <= p.end)
  return i === -1 ? PHASES.length - 1 : i
}

export const GOALS = [
  'Deixar o perfil pronto para converter: bio, destaques e pelo menos 12 posts até 14/12.',
  'Levar os clientes atuais para o Instagram: 1.000 seguidores locais em 90 dias, começando por quem já compra no balcão.',
  'Gerar pedidos pelo WhatsApp e Direct: começar com 5 por dia, principalmente café da manhã e pães na chapa.',
  'Manter o movimento do balcão, mesmo com a concorrência nova.',
]

export const COMPETITION_WEEK = [
  'Coloque um cartaz com QR Code no caixa: "Siga a Nossa Padaria e ganhe um pão de queijo". Quem já compra vira seguidor primeiro.',
  'Lance um cartão fidelidade, por exemplo 10 cafés e o próximo grátis. Isso dá motivo para o cliente continuar voltando.',
  'Peça aos clientes de sempre uma avaliação no Google Maps. Quem procurar "padaria em Taguatinga" vai ver a Nossa Padaria com nota e comentários.',
  'Publique o post da identidade e um post "Desde fevereiro na QI 24", com fotos da equipe e da fachada.',
  'Mude o grupo de avisos do WhatsApp para só a padaria postar e divulgue o link no caixa e no Instagram.',
  'Oriente a equipe a falar o nome da padaria no atendimento ("Bom dia, bem-vindo à Nossa Padaria") e a usar uniforme e crachá.',
]
export const DIFFERENTIATE = [
  ['A padaria do bairro', 'Mostre clientes antigos, a equipe que conhece todo mundo pelo nome e a rotina desde fevereiro.'],
  ['Constância', 'Pão saindo toda hora, aberto até 21h de segunda a sábado e no domingo de manhã.'],
  ['Marca bem marcada', 'Use sempre "Nossa Padaria · QI 24, Taguatinga" no perfil, nos anúncios e na fachada, para ninguém confundir.'],
]
export const AVOID = [
  'Não citar, comparar ou criticar a concorrente nos posts e anúncios.',
  'Não baixar preços por impulso. Prefira o cartão fidelidade, que mantém a margem.',
]

export const ROLES = [
  ['Bio, legendas, hashtags, roteiros de Reels', 'Escreve tudo pronto para copiar', 'Aprova ou ajusta'],
  ['Calendário de posts', 'Monta o plano semanal e o mensal', 'Grava fotos e vídeos na padaria'],
  ['Publicar posts', 'Preenche o post no Instagram aberto no Chrome', 'Confirma a publicação'],
  ['Campanhas no Gerenciador de Anúncios', 'Configura público, objetivo, orçamento e texto', 'Cadastra o cartão ou Pix e confirma o lançamento'],
  ['Responder Direct e comentários', 'Sugere respostas e um roteiro de atendimento', 'Envia as respostas'],
  ['Relatório de resultados', 'Lê as métricas e sugere ajustes toda semana', 'Decide onde colocar mais verba'],
]

/* ---------- Instagram ---------- */
export const PROFILE_CHECK = [
  'Mudar para conta profissional, na categoria Padaria',
  'Foto de perfil: logo ou fachada, legível em tamanho pequeno',
  'Bio com o que vende, o bairro, o horário e um convite para chamar no WhatsApp',
  'Link do WhatsApp e endereço no botão de contato',
  'Destaques: Cardápio, Vagas, Como chegar, Avaliações',
  '12 posts publicados (lista abaixo)',
  'Perfil da Empresa no Google criado e com fotos',
]
export const BIO = 'A padaria é nossa. E é sua também\nPão quentinho e café feitos com carinho\nSt. QI 24, Taguatinga – DF\nSeg a sáb 6h–21h · Dom 6h–13h'
export const FIRST_POSTS = [
  'Fachada com a frase "Desde fevereiro na QI 24"',
  'Reel do pão francês saindo do forno',
  'Carrossel com os 5 mais vendidos e os preços',
  'A equipe ou o padeiro, mostrando quem faz o pão',
  'Reel do café sendo passado',
  'Cardápio do café da manhã com preços',
  'Reel com o corte de um pão recheado ou de um bolo',
  'Pão na chapa com café: o clássico da casa',
  'Cesta de café da manhã',
  'Bastidores da madrugada: "Às 4h a gente já está aqui"',
  'Mapa de como chegar e pontos de referência',
  'Cardápio completo em carrossel',
]
export const PILLARS = [
  ['Desejo', 40, 'Pão saindo do forno, recheio, café, close de textura. É o melhor material para anúncios.', 'croissant'],
  ['Oferta', 25, 'Cardápio, preço do dia, novidades.', 'pao-de-queijo'],
  ['Bastidores', 20, 'Madrugada, equipe, receita, "o que sai agora".', 'baguetes'],
  ['Comunidade', 15, 'Clientes marcando a padaria, avaliações, parceiros do bairro.', 'paes-coracao'],
]
export const WEEK = [
  ['Segunda', 'Reel', 'Primeira fornada da semana', 1],
  ['Terça', 'Carrossel', 'Item do cardápio com preço', 2],
  ['Quarta', 'Reel', 'Bastidores ou receita', 3],
  ['Quinta', 'Foto', 'Produto em destaque', 4],
  ['Sexta', 'Reel', '"Seu fim de semana começa aqui" com o café da manhã', 5],
  ['Todos os dias', 'Stories', '"Saiu agora" às 6h e às 16h, enquetes e caixinha de perguntas', -1],
]
export const DECEMBER = [
  ['4 a 7/12', 'Montar o perfil', 'Os 12 primeiros posts e os destaques', 'Nenhum'],
  ['8 a 14/12', 'Mostrar quem já está aqui', 'Equipe, clientes de sempre e fornadas', 'Alcance e clientes atuais, R$ 35/dia'],
  ['15 a 21/12', 'Café da manhã', 'Café da manhã, pão na chapa e mistos', 'Mensagens no WhatsApp, R$ 20/dia'],
  ['22 a 24/12', 'Horário especial', 'Horário de 24 e 25/12, pão do dia e bastidores', 'Alcance no bairro, R$ 15/dia'],
  ['26 a 31/12', 'Movimento de fim de ano', 'Horário de 31/12 e 1/1, salgados e lanches do balcão', 'Mensagens, R$ 25/dia'],
]
export const ID_SLIDES = [
  ['Capa', 'Logo vertical bege sobre vermelho, com "Apresentamos nossa identidade"'],
  ['O nome', '"A padaria é nossa. E é sua também." e o possessivo que vale para os dois lados'],
  ['Conceitos', 'Pertencimento, proximidade, reciprocidade, familiaridade e autenticidade'],
  ['O símbolo', 'Pães em forma de coração dentro do arco do forno'],
  ['Nossas cores', 'Vermelho #b43326, bege #f3ead5 e ocre #e0b56a'],
  ['Nossos traços', 'Os 6 grafismos de pães'],
  ['Fechamento', 'Logo horizontal, "Venha conhecer a Nossa Padaria.", endereço, horário e @nossapadaria.df'],
]
export const ID_CAPTION = `A padaria é nossa. E é sua também.

Apresentamos a nova identidade da Nossa Padaria: um símbolo de pães em forma de coração, dentro do arco do forno, nas cores do pão saindo quentinho.

Arrasta pro lado e conhece cada detalhe.

St. QI 24, Taguatinga – DF
Seg a sáb 6h–21h · Dom 6h–13h

#NossaPadaria #Taguatinga #PadariaDF #Brasília`

/* ---------- Vendas ---------- */
export const WHATS_GROUP = [
  'No grupo, abra os dados do grupo, toque em <b>Permissões</b> e, em <b>Enviar mensagens</b>, deixe apenas os administradores.',
  'Mande uma mensagem fixada explicando a mudança: "A partir de hoje este grupo é só para avisos de fornada. Para reservas e dúvidas, chame no número da padaria."',
  'Se o grupo crescer, transforme-o em uma <b>Comunidade</b> do WhatsApp com um grupo de avisos. Ela comporta muito mais gente e mantém os avisos organizados.',
  'Publique o link do grupo num destaque do Instagram ("Avisos") e no cartaz com QR Code do caixa.',
]
export const WHATS_SEND = [
  ['Saiu agora', 'Pão, salgados e doces, com uma foto rápida tirada na hora.'],
  ['Caldos do dia', 'E o horário em que ficam prontos.'],
  ['Avisos', 'Horários especiais de feriado e avisos de vagas.'],
  ['Limite', 'De 3 a 6 avisos por dia, no máximo, para ninguém silenciar o grupo.'],
]
export const WHATS_PIN = 'A partir de hoje este grupo é só para avisos de fornada. Para reservas e dúvidas, chame no número da padaria.'
export const QUICK_REPLY = 'Oi! Para reservar, mande o salgado, a quantidade e o horário de retirada.'
export const RESERVATIONS = [
  'Deixe uma resposta rápida pronta no WhatsApp Business e no Direct do Instagram (texto acima).',
  'Confirme cada reserva com o nome do cliente e o horário. Anote num caderno ou numa planilha no balcão.',
  'Use o Direct do Instagram para receber reservas de quem chega pelos posts, e leve a conversa para o WhatsApp da padaria quando for preciso.',
  'Nos anúncios de mensagens, a chamada pode ser "Reserve seus salgados pelo WhatsApp".',
]
export const CAMPAIGNS = [
  { n: 'Bairro conhece', para: 'Fazer quem mora ou trabalha perto descobrir que a Nossa Padaria existe.', quem: 'Pessoas a até 3 km da QI 24, de 18 anos para cima.', mostra: 'Vídeos curtos do pão saindo do forno, da equipe e da fachada.', meta: 'Reconhecimento (alcance)', min: 10, max: 15, icon: 'baguetes' },
  { n: 'Pedidos', para: 'Fazer a pessoa chamar a padaria no WhatsApp para pedir ou reservar.', quem: 'Pessoas a até 5 km, de 25 a 60 anos.', mostra: 'Produtos do cardápio com o preço, como o pão na chapa e o misto.', meta: 'Engajamento, com destino a mensagens no WhatsApp', min: 20, max: 25, icon: 'pao-de-queijo' },
  { n: 'Lembrar quem já conhece', para: 'Aparecer de novo para quem já é cliente ou já viu os vídeos, para a pessoa voltar. Isso se chama remarketing.', quem: 'Contatos do WhatsApp da padaria (com autorização) e quem já interagiu com o perfil ou assistiu metade de um Reels.', mostra: 'O cartão fidelidade e o "siga e ganhe um pão de queijo".', meta: 'Mensagens', min: 5, max: 10, icon: 'paes-coracao' },
]
export const TESTING = [
  'Para cada campanha, faça de 3 a 4 versões do anúncio, com fotos ou vídeos diferentes. Você não sabe de antemão qual vai funcionar melhor.',
  'Deixe rodar 7 dias. Depois, desligue as versões em que cada conversa no WhatsApp custou mais de R$ 5, ou que quase ninguém clicou.',
  'Passe o dinheiro das versões desligadas para a que foi melhor.',
  'Quando a mesma pessoa já tiver visto o anúncio mais de 3 vezes, em média, troque a foto ou o vídeo. Senão as pessoas cansam e param de prestar atenção.',
]

export const TRAFFIC_STEPS = [
  ['Você escolhe um post', 'Um vídeo do pão saindo do forno, uma foto do misto com o preço.', 'croissant'],
  ['Define quanto quer gastar', 'Por exemplo, R$ 10 por dia. Você pode pausar ou parar quando quiser.', 'pao-de-queijo'],
  ['Escolhe quem vai ver', 'Só quem mora ou passa perto da QI 24, na idade que você escolher.', 'paes-coracao'],
  ['O Instagram mostra o post', 'Ele aparece no feed e nos stories dessas pessoas, com a palavra "Patrocinado".', 'baguetes'],
]
export const FLYER_VS_AD = [
  ['Quem recebe', 'Quem passar na rua, more perto ou não', 'Só quem mora ou circula no raio que você escolhe'],
  ['Quanto custa', 'Gráfica e alguém para entregar', 'O valor por dia que você decide, a partir de poucos reais'],
  ['Dá para medir?', 'Não. Você não sabe quantos leram', 'Sim. Você vê quantos viram, clicaram e mandaram mensagem'],
  ['Dá para mudar?', 'Só imprimindo de novo', 'Na hora, pelo celular'],
]
export const TRAFFIC_WHY = [
  ['Quem não conhece, não compra', 'Muita gente perto da QI 24 ainda não sabe que a padaria existe. Os posts normais só chegam a quem já segue o perfil. O anúncio leva a padaria até quem ainda não segue.', 'baguetes'],
  ['A concorrência abriu ao lado', 'Com a Sua Padaria por perto, quem aparecer primeiro e mais vezes no celular do bairro é lembrado na hora de comprar o pão.', 'croissant'],
  ['Cliente de padaria volta', 'Pão e café se compram quase todo dia. Quem vira cliente não compra uma vez só: volta toda semana, por meses. Por isso cada cliente novo vale muito.', 'paes-coracao'],
  ['Você controla o dinheiro', 'Você decide quanto gastar por dia, vê o resultado em números e pode parar quando quiser. Não é um contrato.', 'pao-de-forma'],
]
export const TRAFFIC_CHAIN = ['Anúncio aparece no celular', 'A pessoa vê o pão quentinho', 'Segue o perfil ou chama no WhatsApp', 'Vem até o balcão', 'Gosta e volta toda semana', 'Mais movimento e mais faturamento']
export const GLOSSARY = [
  ['Tráfego pago', 'Pagar para uma rede social mostrar seus posts para mais pessoas. "Tráfego" é o movimento de gente que chega ao seu perfil ou WhatsApp.'],
  ['Campanha', 'Um conjunto de anúncios com um mesmo objetivo, por exemplo "trazer pedidos pelo WhatsApp".'],
  ['Público', 'Quem vai ver o anúncio: a região, a idade e outros filtros que você escolhe.'],
  ['Criativo', 'A foto, o vídeo e o texto do anúncio, ou seja, o que a pessoa vê.'],
  ['Alcance', 'Quantas pessoas diferentes viram o anúncio.'],
  ['Frequência', 'Quantas vezes, em média, a mesma pessoa viu o anúncio. Acima de 3, é hora de trocar o criativo.'],
  ['Custo por conversa', 'Quanto você pagou, em média, para cada pessoa que mandou mensagem no WhatsApp. A meta é até R$ 5.'],
  ['Remarketing', 'Mostrar o anúncio de novo para quem já conhece a padaria, para lembrar e trazer de volta.'],
  ['Gerenciador de Anúncios', 'O site da Meta (dona do Instagram e do Facebook) onde se criam os anúncios e se veem os resultados.'],
]
export const LOCALS = [
  ['Google Maps', 'Criar o Perfil da Empresa, postar fotos toda semana e pedir avaliações no caixa. Quem busca "padaria perto de mim" chega por aqui.', 'pao-de-forma'],
  ['QR Code no balcão', '"Siga a gente e veja o que acabou de sair do forno".', 'croissant'],
  ['Cartão fidelidade', '10 cafés e o próximo é grátis, com o carimbo divulgado nos stories.', 'paes-coracao'],
  ['Parcerias no bairro', 'Academias, escritórios e condomínios. Ofereça café da manhã corporativo e troque divulgação.', 'rosca'],
  ['Microinfluenciadores do DF', 'Perfis do bairro com 2 a 20 mil seguidores, pagos com uma cesta.', 'pao-de-queijo'],
  ['Repostar clientes', 'Todo story em que a padaria for marcada vai para os destaques de Avaliações.', 'baguetes'],
  ['Grupo de avisos no WhatsApp', 'O grupo que já existe, com o "saiu agora" de pães, salgados, doces e caldos, agora só com mensagens da padaria.', 'croissant'],
]
export const METRICS = [
  ['Custo por conversa no WhatsApp', 'Gerenciador de Anúncios', 'Até R$ 5'],
  ['Frequência do anúncio', 'Gerenciador de Anúncios', 'Abaixo de 3'],
  ['Seguidores novos por semana', 'Insights do Instagram', '50 ou mais'],
  ['Ofertas do anúncio usadas no caixa', 'Anotação no caixa', '10 ou mais por semana'],
  ['Pedidos pelo WhatsApp', 'Contagem no WhatsApp Business', '5 ou mais por dia'],
]
export const ROUTINE = [
  'Abra o Gerenciador de Anúncios e peça ao Claude no Chrome para ler os resultados da semana.',
  'Pause o pior anúncio e coloque a verba dele no melhor.',
  'Planeje com o Claude os 5 posts da semana e grave os vídeos na terça de manhã.',
  'Compare com a semana anterior as anotações do caixa e os pedidos do WhatsApp.',
]

/* ---------- Marca & Loja ---------- */
export const COLORS = [
  ['Vermelho', '#b43326', 'fundos e destaques'],
  ['Creme', '#f3ead5', 'fundos claros'],
  ['Dourado', '#e0b56a', 'apoio e preços'],
]
export const MENU = [
  { t: 'Cafés', icon: 'croissant', items: [['Café pequeno', 'R$ 2,00', 'no copo'], ['Café médio', 'R$ 3,00', 'no copo'], ['Café na xícara', 'R$ 4,00'], ['Café com leite', 'R$ 5,00'], ['Leite com achocolatado', 'R$ 5,00']] },
  { t: 'Na chapa', icon: 'pao-de-forma', items: [['Pão com manteiga', 'R$ 4,00'], ['Pão com ovo', 'R$ 6,00'], ['Pão com queijo', 'R$ 6,00'], ['Pão com ovo e queijo', 'R$ 8,00']] },
  { t: 'Mistos', icon: 'pao-de-queijo', items: [['Misto simples', 'R$ 9,00', 'presunto e queijo'], ['Misto completo', 'R$ 12,00', 'presunto, queijo e ovo']] },
]
export const MENU_USE = [
  'Imprima em A4 e coloque no balcão e na parede atrás do caixa.',
  'Poste no destaque Cardápio do Instagram e fixe nos stories da semana de lançamento.',
  'Suba uma foto do cardápio no Perfil da Empresa no Google, na parte de Cardápio.',
  'Use os itens e preços nos anúncios de café da manhã.',
]
export const UNIFORMS = [
  ['Fachada', 'Letreiro em chapa vermelha com moldura dourada, símbolo e nome em creme. Toldo listrado vermelho e creme, adesivo do símbolo na porta e placa "QI 24".', 'St. QI 24, Taguatinga'],
  ['Camiseta', 'Três cores: vermelha com estampa creme, creme com estampa vermelha e dourada com estampa vermelha. Logo pequena no peito, e baguete, croissant, pão de queijo e rosca nas costas, sem texto.', 'Toda a equipe; também pode ser vendida aos clientes'],
  ['Avental', 'Sarja vermelha, logo creme no peito, bolso frontal e pesponto dourado.', 'Balcão e produção'],
  ['Boné', 'Sarja vermelha com o símbolo bordado em creme.', 'Balcão'],
  ['Touca', 'Creme com faixa vermelha.', 'Padeiros, confeiteiros e cozinha'],
  ['Crachá', 'PVC creme com faixa vermelha, foto, nome e função.', 'Toda a equipe'],
]
export const UNIFORM_IG = [
  'Quando os uniformes chegarem, faça um post apresentando a equipe uniformizada.',
  'Grave Reels dos bastidores com o uniforme aparecendo. Isso reforça a marca sem precisar de arte.',
  'Use uma foto da fachada no destaque Como chegar e no Perfil da Empresa no Google.',
  'Se as camisetas fizerem sucesso, mostre nos stories as que estão à venda no balcão.',
]
export const JOBS = [
  { n: 'Padeiro(a)', bg: 'r', icon: 'baguetes', icons: 'Baguetes, pão de forma, coração, pão de queijo', d: ['Preparar massas e pães do dia', 'Cuidar da fermentação e do forno', 'Manter a produção organizada'] },
  { n: 'Atendente de balcão', bg: 'c', icon: 'croissant', icons: 'Croissant, coração, pão de queijo, rosca', d: ['Atender os clientes com simpatia', 'Organizar a vitrine', 'Operar o caixa e anotar reservas'] },
  { n: 'Confeiteiro(a)', bg: 'r', icon: 'rosca', icons: 'Rosca, croissant, coração, pão de forma', d: ['Produzir bolos, tortas e doces', 'Decorar com capricho', 'Cuidar do estoque de insumos'] },
  { n: 'Auxiliar de produção', bg: 'c', icon: 'pao-de-forma', icons: 'Pão de forma, baguetes, coração, croissant', d: ['Apoiar padeiros e confeiteiros', 'Pesar e separar ingredientes', 'Manter bancadas limpas'] },
  { n: 'Auxiliar de limpeza', bg: 'r', icon: 'pao-de-queijo', icons: 'Pão de queijo, coração, rosca, baguetes', d: ['Limpar salão, cozinha e banheiros', 'Seguir as rotinas de higiene', 'Organizar os materiais'] },
  { n: 'Auxiliar de cozinha', bg: 'c', icon: 'paes-coracao', icons: 'Pão de queijo, croissant, coração, pão de forma', d: ['Preparar salgados e caldos', 'Higienizar e cortar ingredientes', 'Apoiar a montagem dos pedidos'] },
]
export const JOBS_HOW = [
  'Publique as 6 artes juntas num carrossel do feed, com a legenda "Estamos contratando em Taguatinga" e o e-mail para currículos.',
  'Repita cada arte nos stories ao longo da semana e salve todas num destaque chamado Vagas.',
  'Impulsione o carrossel por 5 a 7 dias, com R$ 10 por dia e público num raio de 8 km da QI 24. Essa verba é separada dos anúncios de vendas.',
  'Compartilhe as artes em grupos de emprego de Taguatinga no Facebook e no WhatsApp, e imprima uma delas para a vitrine.',
  'Quando a vaga for preenchida, apague a arte do destaque e pause o impulsionamento.',
]

