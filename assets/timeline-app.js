/* Hélder Palheira's timeline (recursos/timeline-chatbots/v.1.uiux), ported to the CeL lab template.
 * His code is kept as it was; only the data now comes from data/timeline.js (window.CEL_CHATBOT_TIMELINE). */
(function () {
"use strict";
const D = window.CEL_CHATBOT_TIMELINE;
const MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
const ATUALIZADO = (([a, m, d]) => `${+d} de ${MESES[m - 1]} de ${a}`)(D.updated.split('-'));
const EMPRESAS = D.empresas, CAMADAS = D.camadas, IDEIAS = D.ideias;
const ITEMS = D.items.map(i => Object.assign({}, i));
/* Fios temáticos: classificação da CeL a partir do texto, do título e da camada de cada entrada. */
const FIOS = [
  { id: 'raciocinio', nome: 'Raciocínio', def: 'Modelos que «pensam» antes de responder.',
    re: /racioc|\bo1\b|'pensa|deep think|\bR1\b/i },
  { id: 'agentes', nome: 'Agentes', def: 'A IA que executa tarefas: navega, usa o computador, trabalha em segundo plano.',
    re: /agente|operator|computer use|do computador|autopilot|segundo plano/i },
  { id: 'contexto', nome: 'Contexto longo', def: 'Janelas de contexto de 100 mil tokens ou mais: documentos e processos inteiros de uma vez.',
    re: /contexto|1M tokens|100k/i },
  { id: 'multimodal', nome: 'Voz, imagem e vídeo', def: 'Para lá do texto: ver, ouvir, falar e gerar imagem e vídeo.',
    re: /voz|imagem|imagens|vídeo|visão|multimodal|sora|dall|banana|\blive\b/i },
  { id: 'abertos', nome: 'Modelos abertos', def: 'Quem publicou modelos com pesos que se podem descarregar e correr num servidor próprio.',
    c: 'aberto' },
  { id: 'saude', nome: 'Saúde', def: 'Modelos pensados para a medicina: imagem médica, ditado clínico, processo clínico.',
    re: /médic|clínic|fhir/i, tit: /^MedGemma/ },
];

const esc = t => String(t).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const seguro = u => /^https:\/\//.test(u || '') ? u : null;
const reduz = matchMedia('(prefers-reduced-motion: reduce)');
const EMP = Object.keys(EMPRESAS), CAM = Object.keys(CAMADAS);
const nomeE = e => EMPRESAS[e].nome;
const g = (c, e) => `<i class="g ${c}"${e ? ` style="--pc:var(--c-${e})"` : ''} aria-hidden="true"></i>`;

ITEMS.forEach((i, k) => {
  i.k = k;
  const s = i.t + ' ' + i.d;
  i.fios = FIOS.filter(f => f.c ? i.c === f.c : f.re.test(s) || (f.tit && f.tit.test(i.t))).map(f => f.id);
});

/* Trimestres, do primeiro ao último, sem saltos */
const TRIS = (() => {
  const qs = ITEMS.map(i => i.q).sort();
  const [a0, t0] = qs[0].split('-Q').map(Number), [a1, t1] = qs[qs.length - 1].split('-Q').map(Number);
  const out = [];
  for (let a = a0, t = t0; a < a1 || (a === a1 && t <= t1); t === 4 ? (a++, t = 1) : t++) out.push(`${a}-Q${t}`);
  return out;
})();
const ORD = ['1.º', '2.º', '3.º', '4.º'];
const triLongo = q => { const [a, t] = q.split('-Q'); return `${ORD[t - 1]} trimestre de ${a}`; };
const triCurto = q => { const [a, t] = q.split('-Q'); return `${ORD[t - 1]} trim. ${a}`; };
const ordinal = n => `${n}.º`;
const lista = xs => xs.length < 2 ? xs.join('') : xs.slice(0, -1).join(', ') + ' e ' + xs[xs.length - 1];
const ate = ATUALIZADO.replace(/^(\d+) de (\S{3})\S* de \d+$/, 'até $1 $2');

const estado = { fio: null, sel: null, activos: new Set(EMP), camadas: new Set(CAM) };
const visivel = i => estado.activos.has(i.e) && estado.camadas.has(i.c);
const doFio = i => !estado.fio || i.fios.includes(estado.fio);

/* ── Introdução e «Quem é quem» (calculados a partir dos dados) ───────── */
document.getElementById('atualizado').textContent = ATUALIZADO;
document.getElementById('lede').textContent =
  `${ITEMS.length} marcos de ${EMP.length} empresas, do ${triLongo(TRIS[0])} ao ${triLongo(TRIS[TRIS.length - 1])}: ` +
  `os chatbots e os modelos que correm por baixo deles. Cada linha do mapa é uma empresa; a forma do ponto diz se o marco é do chatbot, ` +
  `de um modelo fechado ou de um modelo aberto. Acenda um fio para ver quem chegou primeiro a cada capacidade, e quem foi atrás.`;
document.getElementById('camadas').innerHTML = CAM.map(c =>
  `<div class="camada"><h3>${g(c)}${esc(CAMADAS[c].nome)}</h3><p>${esc(CAMADAS[c].def)}</p></div>`).join('');
document.getElementById('tabela').innerHTML =
  `<caption>Por empresa</caption>
   <thead><tr><th scope="col">Empresa</th>${CAM.map(c => `<th scope="col">${g(c)}${esc(c === 'chatbot' ? CAMADAS[c].nome : CAMADAS[c].plural)}</th>`).join('')}</tr></thead>
   <tbody>${EMP.map(e => { const x = EMPRESAS[e]; const v = s => s ? esc(s) : '<span class="nada">nenhum</span>';
     return `<tr style="--pc:var(--c-${e})"><th scope="row">${esc(x.nome)}</th>
       <td data-l="Chatbot">${esc(x.chatbot)}${x.nota ? `<span class="nota">${esc(x.nota)}</span>` : ''}</td>
       <td data-l="Modelos fechados">${v(x.fechados)}</td><td data-l="Modelos abertos">${v(x.abertos)}</td></tr>`; }).join('')}</tbody>`;
document.getElementById('ideias').innerHTML = IDEIAS.map(i => `<div class="ideia"><h3>${esc(i.t)}</h3><p>${esc(i.d)}</p></div>`).join('');

/* ── Fios ─────────────────────────────────────────────────────────────── */
const elFios = document.getElementById('fios');
[{ id: null, nome: 'Tudo' }, ...FIOS].forEach(f => {
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'fio'; b.setAttribute('role', 'radio');
  b.dataset.f = f.id || ''; b.textContent = f.nome;
  b.addEventListener('click', () => { estado.fio = f.id; desenhaMapa(); desenhaCronica(); });
  elFios.appendChild(b);
});
elFios.addEventListener('keydown', e => {
  const bs = [...elFios.children], k = bs.indexOf(document.activeElement);
  if (k < 0) return;
  const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
  if (!d) return;
  e.preventDefault(); const n = bs[(k + d + bs.length) % bs.length]; n.focus(); n.click();
});

/* Ordem de chegada por empresa no fio activo (ranking competitivo: 1, 2, 2, 4) */
function chegadas() {
  if (!estado.fio) return {};
  const prim = {};
  ITEMS.filter(i => visivel(i) && doFio(i)).forEach(i => {
    if (!prim[i.e] || i.q < prim[i.e].q || (i.q === prim[i.e].q && i.k < prim[i.e].k)) prim[i.e] = i;
  });
  const out = {};
  Object.values(prim).forEach(i => {
    out[i.e] = { item: i, rank: 1 + Object.values(prim).filter(j => j.q < i.q).length };
  });
  return out;
}

function manchete(ch) {
  const el = document.getElementById('manchete');
  const vis = ITEMS.filter(visivel);
  if (!vis.length) { el.textContent = 'Nenhuma empresa ou camada seleccionada. Use a legenda ou os filtros do percurso para voltar a mostrar.'; return; }
  if (!estado.fio) {
    const anos = {}; vis.forEach(i => anos[i.q.slice(0, 4)] = (anos[i.q.slice(0, 4)] || 0) + 1);
    const ks = Object.keys(anos).sort(), u = ks[ks.length - 1];
    const porQ = {}; vis.forEach(i => porQ[i.q] = (porQ[i.q] || 0) + 1);
    const top = Object.entries(porQ).sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? 1 : -1))[0];
    const ant = ks.slice(-4, -1).reverse().map(a => `${anos[a]} em ${a}`);
    el.innerHTML = `<b>${anos[u]} marcos em ${u}</b>${ant.length ? ', contra ' + esc(lista(ant)) : ''}. ` +
      `O trimestre com mais marcos é o ${esc(triLongo(top[0]))}, com ${top[1]}.` +
      `<span class="def">Contagem dos marcos registados nesta timeline, não de todos os lançamentos.</span>`;
    return;
  }
  const f = FIOS.find(x => x.id === estado.fio);
  const rs = Object.values(ch).sort((a, b) => a.rank - b.rank || a.item.k - b.item.k);
  if (!rs.length) { el.innerHTML = `<b>${esc(f.nome)}</b>: nenhum marco nas empresas e camadas seleccionadas.<span class="def">${esc(f.def)}</span>`; return; }
  const grupos = []; rs.forEach(r => { const x = grupos.find(y => y.q === r.item.q); x ? x.es.push(nomeE(r.item.e)) : grupos.push({ q: r.item.q, es: [nomeE(r.item.e)], item: r.item }); });
  const g0 = grupos[0];
  let txt = g0.es.length === 1
    ? `<b>${esc(f.nome)}</b> · Primeiro a chegar: ${esc(g0.es[0])}, com «${esc(g0.item.t)}» (${esc(triLongo(g0.q))}).`
    : `<b>${esc(f.nome)}</b> · Primeiros a chegar, no mesmo trimestre: ${esc(lista(g0.es))} (${esc(triLongo(g0.q))}).`;
  const resto = grupos.slice(1);
  if (resto.length) {
    const mostra = resto.slice(0, 5).map(x => `${lista(x.es)} (${triCurto(x.q)})`);
    const mais = resto.slice(5).reduce((n, x) => n + x.es.length, 0);
    txt += ` Seguiram-se ${esc(lista(mostra.concat(mais ? [`mais ${mais}`] : [])))}.`;
  }
  const sem = EMP.filter(e => estado.activos.has(e) && !ch[e]).map(nomeE);
  if (sem.length) txt += ` Sem marcos neste fio: ${esc(lista(sem))}.`;
  el.innerHTML = txt + `<span class="def">${esc(f.def)}</span>`;
}

/* ── Legenda (também filtra por camada) ──────────────────────────────── */
const elLeg = document.getElementById('legenda');
CAM.forEach(c => elLeg.insertAdjacentHTML('beforeend',
  `<button type="button" class="cam" data-c="${c}" aria-pressed="true" title="${esc(CAMADAS[c].def)}">${g(c)}${esc(CAMADAS[c].plural)} <small>${ITEMS.filter(i => i.c === c).length}</small></button>`));

/* ── Mapa ─────────────────────────────────────────────────────────────── */
const grelha = document.getElementById('grelha');
grelha.style.setProperty('--n', TRIS.length);
let primeiraVez = true, focoK = null;

function desenhaMapa() {
  [...elFios.children].forEach(b => { const on = (b.dataset.f || null) === estado.fio; b.setAttribute('aria-checked', String(on)); b.tabIndex = on ? 0 : -1; });
  grelha.classList.toggle('com-fio', !!estado.fio);
  const ch = chegadas();
  const anoPar = q => (Number(q.slice(0, 4)) % 2 === 0) ? ' par' : '';
  const y0 = (q, k) => (k === 0 || q.endsWith('Q1')) ? ' y0' : '';
  const delay = k => primeiraVez ? ` style="--d:${120 + k * 45}ms"` : '';
  let h = '';
  // Cabeçalho: anos
  h += `<div class="g-canto c1" aria-hidden="true"></div>`;
  let k = 0;
  while (k < TRIS.length) {
    const a = TRIS[k].slice(0, 4); let n = 0; while (k + n < TRIS.length && TRIS[k + n].startsWith(a)) n++;
    const ult = k + n === TRIS.length;
    h += `<div class="g-ano${n === 1 ? ' curto' : ''}" style="grid-column: span ${n}" aria-hidden="true"><span class="a">${a}${ult ? `<small>${esc(ate)}</small>` : ''}</span></div>`;
    k += n;
  }
  h += `<div class="g-canto" aria-hidden="true"></div>`;
  TRIS.forEach((q, k) => h += `<div class="g-tri${y0(q, k)}" aria-hidden="true">T${q.slice(-1)}</div>`);
  // Uma linha por empresa
  EMP.forEach(e => {
    const on = estado.activos.has(e);
    h += `<div class="lane${on ? '' : ' fora'}" style="--pc:var(--c-${e})"><b>${esc(nomeE(e))}</b><span>${esc(EMPRESAS[e].chatbot)}</span></div>`;
    TRIS.forEach((q, k) => {
      const its = on ? ITEMS.filter(i => i.e === e && i.q === q && estado.camadas.has(i.c)) : [];
      const cls = `cel${y0(q, k)}${anoPar(q)}`;
      if (!its.length) { h += `<div class="${cls}" aria-hidden="true"></div>`; return; }
      const r = ch[e] && ch[e].item.q === q ? ch[e].rank : 0;
      const sel = estado.sel && estado.sel.e === e && estado.sel.q === q;
      const nf = its.filter(doFio).length;
      const lbl = `${nomeE(e)}, ${triLongo(q)}: ${its.length} ${its.length === 1 ? 'marco' : 'marcos'}` +
        (estado.fio ? `, ${nf} no fio ${FIOS.find(f => f.id === estado.fio).nome}` : '') +
        (r ? `, ${ordinal(r)} a chegar` : '') + '. ' + its.map(i => `${i.t} (${CAMADAS[i.c].nome.toLowerCase()})`).join('; ');
      h += `<button type="button" class="${cls}" style="--pc:var(--c-${e})" data-e="${e}" data-q="${q}"` +
           ` aria-pressed="${sel}" aria-label="${esc(lbl)}" tabindex="-1">` +
           `<span class="pts"${delay(k)} aria-hidden="true">${its.map(i => `<i class="pt ${i.c} ${doFio(i) ? 'on' : 'off'}"></i>`).join('')}</span>` +
           (r ? `<b class="ord" aria-hidden="true">${ordinal(r)}</b>` : '') + `</button>`;
    });
  });
  // Cadência
  const porQ = {}; ITEMS.filter(i => visivel(i) && doFio(i)).forEach(i => porQ[i.q] = (porQ[i.q] || 0) + 1);
  const max = Math.max(1, ...Object.values(porQ));
  h += `<div class="cad-lbl" aria-hidden="true">Marcos por trimestre</div>`;
  TRIS.forEach((q, k) => {
    const n = porQ[q] || 0;
    h += `<div class="cad${y0(q, k)}${anoPar(q)}" aria-hidden="true"><span>${n || ''}</span><i style="--h:${(n / max) * 100};${primeiraVez ? `--d:${120 + k * 45}ms` : ''}"></i></div>`;
  });
  grelha.innerHTML = h;
  // Foco itinerante: uma só célula no Tab
  const bs = [...grelha.querySelectorAll('button.cel')];
  const alvo = bs.find(b => b.dataset.e + b.dataset.q === focoK) || bs.find(b => b.getAttribute('aria-pressed') === 'true') || bs[0];
  if (alvo) alvo.tabIndex = 0;
  if (primeiraVez) { setTimeout(() => grelha.classList.remove('entra'), 1400); primeiraVez = false; }
  manchete(ch);
  desenhaDetalhe();
}

function celula(e, q) { return grelha.querySelector(`button.cel[data-e="${e}"][data-q="${q}"]`); }
function vaiPara(b) {
  if (!b) return;
  grelha.querySelectorAll('button.cel').forEach(x => x.tabIndex = -1);
  b.tabIndex = 0; b.focus(); focoK = b.dataset.e + b.dataset.q;
}
grelha.addEventListener('click', ev => {
  const b = ev.target.closest('button.cel'); if (!b) return;
  const { e, q } = b.dataset;
  estado.sel = (estado.sel && estado.sel.e === e && estado.sel.q === q) ? null : { e, q };
  focoK = e + q;
  desenhaMapa();
  const nb = celula(e, q); if (nb) nb.focus();
});
grelha.addEventListener('keydown', ev => {
  const b = ev.target.closest('button.cel'); if (!b) return;
  const ei = EMP.indexOf(b.dataset.e), qi = TRIS.indexOf(b.dataset.q);
  const tem = (e, q) => celula(EMP[e], TRIS[q]);
  let n = null;
  if (ev.key === 'ArrowRight') for (let q = qi + 1; q < TRIS.length && !n; q++) n = tem(ei, q);
  if (ev.key === 'ArrowLeft') for (let q = qi - 1; q >= 0 && !n; q--) n = tem(ei, q);
  if (ev.key === 'Home') for (let q = 0; q < TRIS.length && !n; q++) n = tem(ei, q);
  if (ev.key === 'End') for (let q = TRIS.length - 1; q >= 0 && !n; q--) n = tem(ei, q);
  if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') {
    const d = ev.key === 'ArrowDown' ? 1 : -1;
    for (let e = ei + d; e >= 0 && e < EMP.length && !n; e += d)
      for (let off = 0; off < TRIS.length && !n; off++) n = tem(e, qi + off) || tem(e, qi - off);
  }
  if (ev.key === 'Escape' && estado.sel) { estado.sel = null; desenhaMapa(); vaiPara(celula(b.dataset.e, b.dataset.q)); ev.preventDefault(); return; }
  if (n) { ev.preventDefault(); vaiPara(n); n.scrollIntoView({ block: 'nearest', inline: 'nearest' }); }
});

/* ── Cartão (partilhado pelo detalhe e pelo percurso) ────────────────── */
function cartao(i) {
  const u = seguro(i.u);
  const acende = estado.fio && i.fios.includes(estado.fio);
  const tags = i.fios.map(id => { const f = FIOS.find(x => x.id === id); return `<span class="tag${id === estado.fio ? ' on' : ''}">${esc(f.nome.toLowerCase())}</span>`; }).join('');
  return `<article class="cartao${acende ? ' acende' : ''}" style="--pc:var(--c-${i.e})">
    <p class="prod">${g(i.c, i.e)}${esc(nomeE(i.e))} · ${esc(CAMADAS[i.c].nome)}</p>
    <h4>${esc(i.t)}</h4>
    <p class="d">${esc(i.d)}</p>
    ${tags || u ? `<div class="pe">${tags}${u ? `<a class="fonte" href="${esc(u)}" target="_blank" rel="noopener">fonte<span class="sr"> (abre noutra janela)</span> ↗</a>` : ''}</div>` : ''}
  </article>`;
}

function desenhaDetalhe() {
  const el = document.getElementById('detalhe');
  if (!estado.sel) { el.innerHTML = `<p class="dica">Escolha um ponto do mapa para ver o que aconteceu nesse trimestre.</p>`; return; }
  const { e, q } = estado.sel;
  const its = ITEMS.filter(i => i.e === e && i.q === q && visivel(i));
  if (!its.length) { estado.sel = null; return desenhaDetalhe(); }
  el.innerHTML = `<div class="detalhe-cab"><h3>${esc(nomeE(e))} · ${esc(triLongo(q))}</h3>
    <div class="detalhe-acoes"><button class="lig" type="button" id="ver-percurso">Ver o trimestre no percurso</button>
    <button class="lig" type="button" id="fechar">Fechar</button></div></div>
    <div class="cartoes">${its.map(cartao).join('')}</div>`;
  document.getElementById('fechar').onclick = () => { estado.sel = null; desenhaMapa(); vaiPara(celula(e, q)); };
  document.getElementById('ver-percurso').onclick = () => saltaPara(q);
}

/* ── Percurso ─────────────────────────────────────────────────────────── */
const elCron = document.getElementById('cronica'), elRegua = document.getElementById('regua');
function saltaPara(q) {
  const s = document.getElementById('q-' + q); if (!s) return;
  s.scrollIntoView({ behavior: reduz.matches ? 'auto' : 'smooth', block: 'start' });
  s.classList.remove('flash'); void s.offsetWidth; s.classList.add('flash');
  s.querySelector('.trim-cab').focus({ preventScroll: true });
}

function desenhaCronica() {
  const vis = ITEMS.filter(visivel);
  const porQ = {}; vis.forEach(i => (porQ[i.q] = porQ[i.q] || []).push(i));
  const max = Math.max(1, ...Object.values(porQ).map(x => x.length));
  // Régua: mesma leitura da cadência do mapa
  let r = '', k = 0;
  while (k < TRIS.length) {
    const a = TRIS[k].slice(0, 4); let qs = []; while (k < TRIS.length && TRIS[k].startsWith(a)) qs.push(TRIS[k++]);
    r += `<div class="r-ano"><div class="r-tris">${qs.map(q => {
      const n = (porQ[q] || []).length;
      return n ? `<button type="button" class="r-q" data-q="${q}" style="--h:${Math.max(8, n / max * 100)}" aria-label="${esc(triLongo(q))}, ${n} ${n === 1 ? 'marco' : 'marcos'}"><i></i></button>`
               : `<span class="r-q vazio" style="--h:0" aria-hidden="true"><i></i></span>`;
    }).join('')}</div><span aria-hidden="true">${a}</span></div>`;
  }
  elRegua.innerHTML = r;
  elCron.innerHTML = vis.length ? TRIS.filter(q => porQ[q]).map(q => `
    <section class="trim" id="q-${q}" data-q="${q}" aria-labelledby="h-${q}">
      <h3 class="trim-cab" tabindex="-1" id="h-${q}"><span class="ano">${q.slice(0, 4)}</span><span class="t">${ORD[q.slice(-1) - 1]} trimestre</span><span class="n">${porQ[q].length} ${porQ[q].length === 1 ? 'marco' : 'marcos'}</span></h3>
      <div class="cartoes">${porQ[q].map(cartao).join('')}</div>
    </section>`).join('') : `<p class="vazio-msg">Nenhuma empresa ou camada seleccionada.</p>`;
  const n = estado.activos.size + estado.camadas.size, tot = EMP.length + CAM.length;
  document.getElementById('nfiltro').textContent = n === tot ? '' : `· ${estado.activos.size} de ${EMP.length} empresas` +
    (estado.camadas.size < CAM.length ? `, ${estado.camadas.size} de ${CAM.length} camadas` : '');
  observa();
}
elRegua.addEventListener('click', e => { const b = e.target.closest('button.r-q'); if (b) saltaPara(b.dataset.q); });

/* A régua marca o trimestre que está logo abaixo da barra fixa. */
let obs, barraH = 80;
function medeBarra() {
  barraH = document.querySelector('.barra').offsetHeight;
  document.documentElement.style.setProperty('--barra-h', barraH + 'px');
}
function observa() {
  if (obs) obs.disconnect();
  if (!('IntersectionObserver' in window)) return;
  medeBarra();
  obs = new IntersectionObserver(es => {
    es.filter(x => x.isIntersecting).forEach(x => {
      const q = x.target.dataset.q;
      elRegua.querySelectorAll('.r-q').forEach(b => b.setAttribute('aria-current', String(b.dataset.q === q)));
      const b = elRegua.querySelector(`.r-q[data-q="${q}"]`);
      if (b) elRegua.scrollLeft = Math.max(0, b.offsetLeft - elRegua.clientWidth / 2);
    });
  }, { rootMargin: `-${barraH + 16}px 0px -${Math.max(0, innerHeight - barraH - 76)}px 0px` });
  elCron.querySelectorAll('.trim').forEach(s => obs.observe(s));
}

/* ── Filtros (empresas no painel; camadas no painel e na legenda do mapa) */
const elChips = document.getElementById('chips'), elTipos = document.getElementById('tipos');
EMP.forEach(e => elChips.insertAdjacentHTML('beforeend',
  `<button type="button" class="chip" data-e="${e}" style="--pc:var(--c-${e})" aria-pressed="true">${esc(nomeE(e))}</button>`));
CAM.forEach(c => elTipos.insertAdjacentHTML('beforeend',
  `<button type="button" class="chip" data-c="${c}" aria-pressed="true">${g(c)}${esc(CAMADAS[c].plural)}</button>`));
function sincroniza() {
  document.querySelectorAll('[data-c]').forEach(b => b.setAttribute('aria-pressed', String(estado.camadas.has(b.dataset.c))));
  elChips.querySelectorAll('[data-e]').forEach(b => b.setAttribute('aria-pressed', String(estado.activos.has(b.dataset.e))));
}
function aplica() { sincroniza(); desenhaMapa(); desenhaCronica(); }
elChips.addEventListener('click', ev => {
  const b = ev.target.closest('.chip'); if (!b) return; const e = b.dataset.e;
  estado.activos.has(e) ? estado.activos.delete(e) : estado.activos.add(e); aplica();
});
function alternaCamada(ev) {
  const b = ev.target.closest('[data-c]'); if (!b) return; const c = b.dataset.c;
  estado.camadas.has(c) ? estado.camadas.delete(c) : estado.camadas.add(c); aplica();
}
elTipos.addEventListener('click', alternaCamada);
elLeg.addEventListener('click', alternaCamada);
document.getElementById('todos').onclick = () => { EMP.forEach(e => estado.activos.add(e)); CAM.forEach(c => estado.camadas.add(c)); aplica(); };
document.getElementById('nenhum').onclick = () => { estado.activos.clear(); aplica(); };
document.addEventListener('keydown', e => { if (e.key === 'Escape') { const d = document.getElementById('filtros'); if (d.open) { d.open = false; d.querySelector('summary').focus(); } } });
document.addEventListener('click', e => { const d = document.getElementById('filtros'); if (d.open && !d.contains(e.target)) d.open = false; });

/* ── Arranque ─────────────────────────────────────────────────────────── */
if (reduz.matches) grelha.classList.remove('entra');
desenhaMapa();
desenhaCronica();
// Em ecrã estreito o mapa transborda: começa no presente e avisa que se pode recuar.
const ms = document.getElementById('mapa-scroll');
let mexeu = false;
['pointerdown', 'wheel', 'touchstart', 'keydown'].forEach(ev => ms.addEventListener(ev, () => mexeu = true, { passive: true }));
function ajustaScroll() {
  const tem = ms.scrollWidth > ms.clientWidth + 4;
  document.body.classList.toggle('tem-scroll', tem);
  if (tem && !mexeu) ms.scrollLeft = ms.scrollWidth;
}
ajustaScroll(); addEventListener('resize', () => { ajustaScroll(); observa(); }); addEventListener('load', ajustaScroll);
if (document.fonts) document.fonts.ready.then(ajustaScroll);
})();
