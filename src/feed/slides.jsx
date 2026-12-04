// Artes dos posts: mesma composição do feed.html original, medida em cqw (1080 px = 100cqw)
import { LOGO as L, icon as ic } from '../data'

const foot = (bg) => `<div class="ft"><span>@nossapadaria.df</span><img src="${bg === 'r' ? L.sb : L.sv}" alt=""></div>`

const S = {
  logo: (o) => `<div class="sl ${o.bg} center">${o.k ? `<div class="k">${o.k}</div>` : ''}<img class="${o.wide ? 'wide' : 'big'}" src="${o.img}" alt="Logo Nossa Padaria">${o.t ? `<p class="ti" style="font-size:7.4cqw;margin-top:6cqw">${o.t}</p>` : ''}${o.b ? `<div class="bd">${o.b}</div>` : ''}</div>`,
  title: (o) => `<div class="sl ${o.bg}${o.center ? ' center' : ''}">${o.icon ? `<img class="ic" src="${o.icon}" alt="">` : ''}${o.pill ? `<div><span class="pill">${o.pill}</span></div>` : ''}${o.k ? `<div class="k">${o.k}</div>` : ''}<p class="ti">${o.t}</p>${o.b ? `<div class="bd">${o.b}</div>` : ''}${foot(o.bg)}</div>`,
  list: (o) => `<div class="sl ${o.bg}" style="justify-content:flex-start;padding-top:12%"><div class="hd"><img src="${o.icon}" alt=""><b>${o.t}</b></div>${o.items.map((i) => `<div class="li"><span>${i[0]}${i[2] ? ` <small>(${i[2]})</small>` : ''}</span><i></i><b>${i[1]}</b></div>`).join('')}${o.b ? `<div class="bd" style="font-size:3cqw">${o.b}</div>` : ''}${foot(o.bg)}</div>`,
  words: (o) => `<div class="sl r center"><div class="k">${o.k}</div><div class="words">${o.w.join('<br>')}</div>${foot('r')}</div>`,
  colors: () => `<div class="sl r"><p class="ti" style="color:var(--cream)">Nossas cores</p><div class="bd">O vermelho do forno, o bege da farinha e o ocre da casca dourada.</div><div class="sw"><div style="background:#b43326;color:#f3ead5"><b>Vermelho</b>#b43326</div><div style="background:#f3ead5;color:#b43326"><b>Bege</b>#f3ead5</div><div style="background:#e0b56a;color:#3a1a14"><b>Ocre</b>#e0b56a</div></div></div>`,
  icons: () => `<div class="sl c"><p class="ti">Nossos traços</p><div class="bd">Os pães da casa, com o mesmo traço do símbolo.</div><div class="gi">${['baguetes', 'croissant', 'pao-de-queijo', 'pao-de-forma', 'rosca', 'paes-coracao'].map((n) => `<img src="${ic(n)}" alt="">`).join('')}</div></div>`,
  vaga: (o) => `<div class="sl ${o.bg}"><img class="ic" src="${ic(o.icon, o.bg === 'r' ? 'creme' : 'vermelho')}" alt=""><div class="k">Estamos contratando</div><p class="ti">${o.n}</p><ul class="du">${o.d.map((x) => `<li>${x}</li>`).join('')}</ul><div class="bd" style="font-size:3.2cqw">Envie seu currículo para<br><b>nossapadaria.sac@gmail.com</b></div>${foot(o.bg)}</div>`,
}

export const slideBg = (s) => s.bg || (s.s === 'words' || s.s === 'colors' ? 'r' : 'c')

export function Slide({ s, className = '' }) {
  return <div className={`sl-host ${className}`} dangerouslySetInnerHTML={{ __html: S[s.s](s) }} />
}
