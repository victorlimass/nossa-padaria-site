// Posts e destaques do perfil de exemplo (conteúdo do feed.html original)
import { LOGO as L, icon as ic } from '../data'

export const ID = [
  { s: 'logo', bg: 'r', k: 'Apresentamos nossa identidade', img: L.vb },
  { s: 'title', bg: 'c', icon: L.sv, t: 'A padaria é nossa.<em>E é sua também.</em>', b: 'O nome Nossa Padaria tem um possessivo que vale para os dois lados: é a assinatura de quem faz o pão junto, todos os dias, e é o lugar que cada cliente sente como seu.' },
  { s: 'words', k: 'O que a marca quer transmitir', w: ['Pertencimento', 'Proximidade', 'Reciprocidade', 'Familiaridade', 'Autenticidade'] },
  { s: 'logo', bg: 'c', img: L.sv, t: 'O símbolo', b: 'Dois pães que se encontram e formam um coração, dentro de um arco que lembra a boca do forno de alvenaria.' },
  { s: 'colors' },
  { s: 'icons' },
  { s: 'logo', bg: 'r', img: L.hb, wide: 1, t: '<span style="font-weight:300">Venha conhecer</span><br>a Nossa Padaria.', b: 'St. QI 24, Taguatinga – DF<br>Seg a sáb 6h–21h · Dom 6h–13h' },
]
const CAFES = [['Café pequeno', 'R$ 2,00', 'no copo'], ['Café médio', 'R$ 3,00', 'no copo'], ['Café na xícara', 'R$ 4,00'], ['Café com leite', 'R$ 5,00'], ['Leite com achocolatado', 'R$ 5,00']]
const CHAPA = [['Pão com manteiga', 'R$ 4,00'], ['Pão com ovo', 'R$ 6,00'], ['Pão com queijo', 'R$ 6,00'], ['Pão com ovo e queijo', 'R$ 8,00']]
const MISTOS = [['Misto simples', 'R$ 9,00', 'presunto e queijo'], ['Misto completo', 'R$ 12,00', 'presunto, queijo e ovo']]
export const CARD = [
  { s: 'logo', bg: 'r', img: L.hb, wide: 1, t: 'Cardápio', b: 'Café da manhã de segunda a domingo' },
  { s: 'list', bg: 'c', t: 'Cafés', icon: ic('croissant'), items: CAFES },
  { s: 'list', bg: 'c', t: 'Na chapa', icon: ic('pao-de-forma'), items: CHAPA },
  { s: 'list', bg: 'c', t: 'Mistos', icon: ic('pao-de-queijo'), items: MISTOS, b: 'Preços sujeitos a alteração.' },
]
export const V = [
  ['Padeiro(a)', 'baguetes', ['Preparar massas e pães do dia', 'Cuidar da fermentação e do forno', 'Manter a produção organizada'], 'r'],
  ['Atendente de balcão', 'croissant', ['Atender os clientes com simpatia', 'Organizar a vitrine', 'Operar o caixa e anotar reservas'], 'c'],
  ['Confeiteiro(a)', 'rosca', ['Produzir bolos, tortas e doces', 'Decorar com capricho', 'Cuidar do estoque de insumos'], 'r'],
  ['Auxiliar de produção', 'pao-de-forma', ['Apoiar padeiros e confeiteiros', 'Pesar e separar ingredientes', 'Manter bancadas limpas'], 'c'],
  ['Auxiliar de limpeza', 'pao-de-queijo', ['Limpar salão, cozinha e banheiros', 'Seguir as rotinas de higiene', 'Organizar os materiais'], 'r'],
  ['Auxiliar de cozinha', 'paes-coracao', ['Preparar salgados e caldos', 'Higienizar e cortar ingredientes', 'Apoiar a montagem dos pedidos'], 'c'],
].map((v) => ({ s: 'vaga', n: v[0], icon: v[1], d: v[2], bg: v[3] }))
const COMO = { s: 'title', bg: 'c', icon: L.sv, k: 'Como chegar', t: 'St. QI 24<em>Taguatinga – DF</em>', b: 'CEP 72135-240<br>Seg a sáb 6h–21h<br>Domingo 6h–13h' }

export const POSTS = [
  { pin: 1, slides: ID, cap: 'A padaria é nossa. E é sua também. ❤️🥖\n\nApresentamos a nova identidade da Nossa Padaria: um símbolo de pães em forma de coração, dentro do arco do forno, nas cores do pão saindo quentinho.\n\nArrasta pro lado e conhece cada detalhe 👉\n\n📍 St. QI 24, Taguatinga – DF\n⏰ Seg a sáb 6h–21h · Dom 6h–13h\n\n#NossaPadaria #Taguatinga #PadariaDF #Brasília', why: 'Primeiro post, fixado. Apresenta a marca e explica o nome.' },
  { pin: 1, slides: [{ s: 'title', bg: 'r', icon: L.sb, k: 'Nossa Padaria', t: 'Desde fevereiro<em>na QI 24.</em>', b: 'Pão quentinho, café e a mesma turma de sempre atrás do balcão.' }, { s: 'title', bg: 'c', icon: ic('paes-coracao'), t: 'Obrigado por<em>fazer parte.</em>', b: 'Cada cliente que volta todo dia faz a Nossa Padaria ser o que ela é. Agora a gente também está aqui no Instagram.' }], cap: 'Desde fevereiro na QI 24 ❤️\n\nObrigado a cada cliente que passa aqui todo dia. A padaria é nossa — e é de vocês também.\n\nAgora estamos no Instagram: segue a gente pra ver o que sai do forno.\n\n📍 St. QI 24, Taguatinga – DF', why: 'Fixado. Mostra que a padaria já é do bairro há meses, sem citar ninguém.' },
  { pin: 1, slides: CARD, cap: 'Nosso cardápio do café da manhã ☕🥖\n\nCafé no copo a partir de R$ 2, pão na chapa, mistos e muito mais.\n\nSalva esse post pra consultar depois 📌\n\n📍 St. QI 24, Taguatinga – DF\n⏰ Seg a sáb 6h–21h · Dom 6h–13h', why: 'Fixado. Responde a pergunta que mais chega: o que tem e quanto custa.' },
  { slides: [{ s: 'title', bg: 'g', icon: ic('baguetes'), pill: 'Saiu agora', t: 'Pão quentinho<em>toda hora.</em>', b: 'Entre no nosso grupo de avisos no WhatsApp e saiba na hora quando sai pão, salgado ou doce.' }], cap: 'Saiu agora! 🥖🔥\n\nQuer saber na hora quando sai pão, salgado ou doce? Entra no nosso grupo de avisos no WhatsApp — link na bio.', why: 'Leva o seguidor para o grupo de avisos do WhatsApp.' },
  { slides: [{ s: 'title', bg: 'r', icon: L.sb, k: 'Vagas abertas', t: 'Vem trabalhar<em>com a gente.</em>', b: '6 vagas na Nossa Padaria. Arraste para ver todas.' }, ...V], cap: 'Estamos contratando! 🧑‍🍳\n\nPadeiro(a), atendente de balcão, confeiteiro(a), auxiliar de produção, auxiliar de limpeza e auxiliar de cozinha.\n\nEnvie seu currículo para nossapadaria.sac@gmail.com\n\n📍 St. QI 24, Taguatinga – DF', why: 'Junta as 6 artes de vaga num carrossel só.' },
  { slides: [{ s: 'list', bg: 'c', t: 'Cafés', icon: ic('croissant'), items: CAFES, b: 'Café passado na hora, o dia todo.' }], cap: 'Café a partir de R$ 2 ☕\n\nNo copo, na xícara, com leite. Passado na hora, o dia todo.\n\n#CaféDaManhã #Taguatinga', why: 'Preço baixo do café é argumento forte para trazer gente nova.' },
  { slides: [{ s: 'title', bg: 'r', icon: ic('rosca', 'creme'), k: 'Para os dias frios', t: 'Tem caldo<em>quentinho.</em>', b: 'Pergunte os sabores do dia no balcão ou no nosso grupo de avisos.' }], cap: 'Tem caldo quentinho na Nossa Padaria 🍲\n\nOs sabores do dia saem no nosso grupo de avisos do WhatsApp.', why: 'Divulga os caldos. Quando houver sabores e preços, eles entram aqui.' },
  { slides: [{ s: 'title', bg: 'c', icon: ic('pao-de-queijo'), k: 'Reservas', t: 'Reserve seus<em>salgados.</em>', b: 'Mande no Direct ou no WhatsApp:<br>1. o salgado<br>2. a quantidade<br>3. o horário de retirada' }], cap: 'Vai receber visita ou quer garantir seu lanche? 😋\n\nReserve seus salgados pelo Direct ou pelo WhatsApp: diga o salgado, a quantidade e o horário que vai buscar.', why: 'Transforma o Direct em pedido: é o tipo de post que os anúncios de mensagem vão impulsionar.' },
  { slides: [{ s: 'title', bg: 'g', icon: L.sv, k: 'Grupo de avisos', t: 'Saiba primeiro<em>o que saiu.</em>', b: 'Pão, salgado, doce e caldo do dia: a gente avisa no grupo do WhatsApp. Só a padaria posta, sem conversa paralela.' }], cap: 'Tem grupo de avisos da Nossa Padaria no WhatsApp 📲\n\nA gente avisa quando sai pão, salgado, doce e caldo. Entra pelo link na bio ou pelo QR Code no caixa.', why: 'Explica o grupo depois da mudança para "só administradores".' },
  { slides: [COMO], cap: 'Estamos na St. QI 24, Taguatinga 📍\n\nSegunda a sábado das 6h às 21h e domingo das 6h às 13h.\n\nToque em "Como chegar" no nosso perfil.', why: 'Endereço e horário sempre à mão. Também vira destaque.' },
  { slides: [{ s: 'title', bg: 'r', icon: ic('pao-de-forma', 'creme'), k: 'Na chapa', t: 'Pão com ovo<em>e queijo.</em>', b: 'R$ 8,00<br>O clássico do café da manhã.' }], cap: 'O clássico: pão com ovo e queijo na chapa 🍳🧀\n\nR$ 8,00. Combina com um café na xícara.', why: 'Post de produto com preço, bom para anúncio no horário do café.' },
  { slides: [{ s: 'title', bg: 'c', icon: ic('croissant'), k: 'Mistos', t: 'Misto<em>completo.</em>', b: 'Presunto, queijo e ovo.<br><b style="color:#b43326;font-size:6cqw">R$ 12,00</b>' }], cap: 'Misto completo: presunto, queijo e ovo 🥪\n\nR$ 12,00. Pede no balcão!', why: 'Fecha a primeira leva com mais um produto e preço.' },
]

export const HL = [
  { n: 'Nossa marca', icon: ic('paes-coracao'), slides: ID },
  { n: 'Cardápio', icon: ic('croissant'), slides: CARD },
  { n: 'Avisos', icon: ic('pao-de-queijo'), slides: [POSTS[3].slides[0], POSTS[8].slides[0]] },
  { n: 'Reservas', icon: ic('rosca'), slides: POSTS[7].slides },
  { n: 'Vagas', icon: ic('baguetes'), slides: V },
  { n: 'Como chegar', icon: ic('pao-de-forma'), slides: [COMO] },
]
