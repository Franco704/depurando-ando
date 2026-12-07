// Diagrama de flujo en SVG a partir del árbol del programa, con las figuras de la plantilla de diagramación:
// terminal (inicio/fin), rectángulo (proceso), paralelogramo (entrada), desplegado o pantalla (salida, como en la cátedra), rombo (decisión),
// hexágono (ciclo for) y rectángulo con barras (llamada a un subprograma).
// Cada bloque se mide (extensión a la izquierda y derecha de su eje, alto) y después se dibuja.
import { preparar } from '../motor/programa.js';

const NS = 'http://www.w3.org/2000/svg';
const CW = 7.6;          // ancho de un carácter de la fuente monoespaciada a 12,5 px
const H = 38;            // alto de una figura
const HD = 54;           // alto del rombo
const G = 22;            // separación vertical (con flecha)
const MARGEN = 14;

const el = (tag, attrs = {}, texto) => {
  const e = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) if (v != null) e.setAttribute(k, v);
  if (texto != null) e.textContent = texto;
  return e;
};

// Texto de cada figura, independiente del lenguaje (la cátedra usa ← para asignar).
const legible = (e) => String(e).replace(/\s*==\s*/g, ' = ').replace(/!=/g, '≠').replace(/>=/g, '≥').replace(/<=/g, '≤')
  .replace(/\band\b/g, 'y').replace(/\bor\b/g, 'o').replace(/\bnot\b/g, 'no').replace(/\bTrue\b/g, 'V').replace(/\bFalse\b/g, 'F');
const hastaMenosUno = (e) => (/^-?\d+$/.test(e) ? String(+e - 1) : /^(.*)\s*\+\s*1$/.test(e) ? e.replace(/\s*\+\s*1$/, '') : `${e} − 1`);
export function rotulo(n) {
  switch (n.t) {
    case 'leer': return n.v;
    case 'asig': return `${n.v} ← ${legible(n.e)}`;
    case 'escribir': return [n.msg && `"${n.msg}"`, ...(n.e || []).map(legible)].filter(Boolean).join(', ');
    case 'si': case 'mientras': return legible(n.c);
    case 'para': {
      const neg = n.paso && +n.paso < 0;
      const fin = neg ? (/^-?\d+$/.test(n.hasta) ? String(+n.hasta + 1) : `${n.hasta} + 1`) : hastaMenosUno(n.hasta);
      return `${n.v} ← ${n.desde || '0'} … ${fin}${n.paso ? `, paso ${n.paso}` : ''}`;
    }
    case 'llamar': return legible(n.e);
    case 'retornar': return n.e ? `Retornar ${legible(n.e)}` : 'Retornar';
    case 'cortar': return 'Cortar ciclo';
    default: return n.t;
  }
}
const anchoTexto = (s) => Math.max(64, s.length * CW + 28);

// ——— Medición ———
function medir(n) {
  const r = rotulo(n);
  if (n.t === 'si') {
    const wd = anchoTexto(r) + 34;
    const si = medirLista(n.si), no = medirLista(n.no || []);
    const offR = Math.max(wd / 2 + 12, si.L + 24), offL = Math.max(wd / 2 + 12, no.L ? no.R + 24 : wd / 2 + 12);
    const alto = HD / 2 + G + Math.max(si.h, no.h, 8) + G;
    return { n, r, wd, si, no, offR, offL, L: offL + (no.L || 0), R: offR + si.R, h: alto };
  }
  if (n.t === 'mientras' || n.t === 'para') {
    const wd = anchoTexto(r) + (n.t === 'mientras' ? 34 : 16);
    const cuerpo = medirLista(n.cuerpo);
    const L = Math.max(cuerpo.L, wd / 2) + 22, R = Math.max(cuerpo.R, wd / 2) + 22;
    const alto = 12 + (n.t === 'mientras' ? HD : H) + G + cuerpo.h + 16 + 14;
    return { n, r, wd, cuerpo, L, R, h: alto };
  }
  const w = anchoTexto(r) + (n.t === 'leer' ? 18 : n.t === 'escribir' ? 28 : n.t === 'llamar' ? 16 : 0);
  return { n, r, w, L: w / 2, R: w / 2, h: H };
}

function medirLista(lista) {
  const hijos = lista.map(medir);
  if (!hijos.length) return { hijos, L: 0, R: 0, h: 0 };
  return { hijos, L: Math.max(...hijos.map((x) => x.L)), R: Math.max(...hijos.map((x) => x.R)), h: hijos.reduce((a, x) => a + x.h, 0) + G * (hijos.length - 1) };
}

// ——— Dibujo ———
function figura(capa, m, cx, y) {
  const g = el('g', { class: `fig fig--${m.n.t}`, 'data-id': m.n.id });
  const w = m.w, x = cx - w / 2;
  let forma;
  switch (m.n.t) {
    case 'leer': forma = el('path', { d: `M${x + 10} ${y}H${x + w}L${x + w - 10} ${y + H}H${x}Z` }); break;
    // Desplegado: punta a la izquierda, lado curvo a la derecha
    case 'escribir': forma = el('path', { d: `M${x} ${y + H / 2}L${x + 12} ${y}H${x + w - 14}A14 ${H / 2} 0 0 1 ${x + w - 14} ${y + H}H${x + 12}Z` }); break;
    case 'retornar': case 'cortar': forma = el('rect', { x, y, width: w, height: H, rx: H / 2 }); break;
    case 'llamar': forma = el('g', {}); forma.append(el('rect', { x, y, width: w, height: H }), el('path', { d: `M${x + 8} ${y}V${y + H}M${x + w - 8} ${y}V${y + H}` })); break;
    default: forma = el('rect', { x, y, width: w, height: H, rx: 2 });
  }
  g.append(forma, el('text', { x: cx, y: y + H / 2 + 4.5, 'text-anchor': 'middle' }, m.r));
  capa.append(g);
}

// Cada diagrama tiene su propia punta de flecha: un id repetido en un SVG oculto deja sin flechas a los demás
let punta = 'punta';
let diagramas = 0;
const linea = (capa, puntos, flecha = false) => capa.append(el('polyline', { points: puntos.map((p) => p.join(',')).join(' '), class: 'flujo', 'marker-end': flecha ? `url(#${punta})` : null }));
const etiqueta = (capa, x, y, t) => capa.append(el('text', { x, y, class: 'rama', 'text-anchor': 'middle' }, t));

// Dibuja una lista con su eje en cx desde y; devuelve el y donde termina (o null si termina en un retorno).
function dibujarLista(capa, med, cx, y) {
  let actual = y;
  med.hijos.forEach((m, i) => {
    if (i) { linea(capa, [[cx, actual], [cx, actual + G]], true); actual += G; }
    dibujar(capa, m, cx, actual);
    actual += m.h;
  });
  return actual;
}

const terminaEnRetorno = (lista) => lista.length && ['retornar'].includes(lista.at(-1).t);

function dibujar(capa, m, cx, y) {
  const n = m.n;
  if (n.t === 'si') {
    const g = el('g', { class: 'fig fig--si', 'data-id': n.id });
    const w2 = m.wd / 2;
    g.append(el('path', { d: `M${cx} ${y}L${cx + w2} ${y + HD / 2}L${cx} ${y + HD}L${cx - w2} ${y + HD / 2}Z` }), el('text', { x: cx, y: y + HD / 2 + 4.5, 'text-anchor': 'middle' }, m.r));
    capa.append(g);
    const yr = y + HD / 2, yb = yr + G, yf = y + m.h - 6;
    const xr = cx + m.offR, xl = cx - m.offL;
    // Rama verdadera a la derecha
    linea(capa, [[cx + w2, yr], [xr, yr], [xr, yb]], !!m.si.hijos.length);
    etiqueta(capa, cx + w2 + 10, yr - 6, 'V');
    const finSi = m.si.hijos.length ? dibujarLista(capa, m.si, xr, yb) : yb;
    if (!terminaEnRetorno(n.si)) linea(capa, [[xr, finSi], [xr, yf], [cx + 6, yf]]);
    // Rama falsa a la izquierda
    const xf = m.no.hijos.length ? xl : cx - w2 - 12;
    linea(capa, [[cx - w2, yr], [xf, yr], [xf, yb]], !!m.no.hijos.length);
    etiqueta(capa, cx - w2 - 10, yr - 6, 'F');
    const finNo = m.no.hijos.length ? dibujarLista(capa, m.no, xl, yb) : yb;
    if (!terminaEnRetorno(n.no || [])) linea(capa, [[xf, finNo], [xf, yf], [cx - 6, yf]]);
    capa.append(el('circle', { cx, cy: yf, r: 6, class: 'conector' }));
    return;
  }
  if (n.t === 'mientras' || n.t === 'para') {
    const g = el('g', { class: `fig fig--${n.t}`, 'data-id': n.id });
    const w2 = m.wd / 2, y0 = y + 12, alto = n.t === 'mientras' ? HD : H;
    if (n.t === 'mientras') g.append(el('path', { d: `M${cx} ${y0}L${cx + w2} ${y0 + HD / 2}L${cx} ${y0 + HD}L${cx - w2} ${y0 + HD / 2}Z` }));
    else g.append(el('path', { d: `M${cx - w2 + 12} ${y0}H${cx + w2 - 12}L${cx + w2} ${y0 + H / 2}L${cx + w2 - 12} ${y0 + H}H${cx - w2 + 12}L${cx - w2} ${y0 + H / 2}Z` }));
    g.append(el('text', { x: cx, y: y0 + alto / 2 + 4.5, 'text-anchor': 'middle' }, m.r));
    capa.append(g);
    linea(capa, [[cx, y], [cx, y0]], true);
    const yc = y0 + alto + G;
    linea(capa, [[cx, y0 + alto], [cx, yc]], true);
    etiqueta(capa, cx + 10, y0 + alto + 13, 'V');
    const fin = dibujarLista(capa, m.cuerpo, cx, yc);
    const xi = cx - m.L + 4, xd = cx + m.R - 4, ys = y + m.h - 2;
    // Vuelta a la condición por la izquierda
    linea(capa, [[cx, fin], [cx, fin + 16], [xi, fin + 16], [xi, y + 4], [cx, y + 4]], true);
    // Salida por la derecha
    linea(capa, [[cx + w2, y0 + alto / 2], [xd, y0 + alto / 2], [xd, ys], [cx, ys]]);
    etiqueta(capa, cx + w2 + 10, y0 + alto / 2 - 6, 'F');
    return;
  }
  figura(capa, m, cx, y);
}

// Diagrama de una función: terminal de inicio, el cuerpo y el terminal de fin.
export function diagrama(prog, nombre = 'main') {
  preparar(prog);
  const f = prog.funciones.find((x) => x.nombre === nombre);
  const inicio = f.nombre === 'main' ? 'Inicio' : `${f.nombre}(${f.params.map(([p]) => p).join(', ')})`;
  const cuerpo = medirLista(f.cuerpo);
  const termina = !terminaEnRetorno(f.cuerpo);
  const wIni = anchoTexto(inicio), wFin = anchoTexto('Fin');
  const L = Math.max(cuerpo.L, wIni / 2), R = Math.max(cuerpo.R, wIni / 2);
  const ancho = L + R + 2 * MARGEN;
  const alto = H + G + cuerpo.h + (termina ? G + H : 0) + 2 * MARGEN;
  const cx = MARGEN + L;
  const svg = el('svg', { viewBox: `0 0 ${ancho} ${alto}`, width: ancho, height: alto, class: 'diagrama', role: 'img', 'aria-label': `Diagrama de flujo de ${f.nombre === 'main' ? 'el programa' : `la función ${f.nombre}`}` });
  const defs = el('defs');
  punta = `punta-${++diagramas}`;
  const marca = el('marker', { id: punta, viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' });
  marca.append(el('path', { d: 'M0 0L10 5L0 10z', class: 'punta' }));
  defs.append(marca);
  svg.append(defs);
  const capa = el('g', { 'font-size': 12.5 });
  svg.append(capa);
  let y = MARGEN;
  const ini = el('g', { class: 'fig fig--terminal', 'data-id': f.id });
  ini.append(el('rect', { x: cx - wIni / 2, y, width: wIni, height: H, rx: H / 2 }), el('text', { x: cx, y: y + H / 2 + 4.5, 'text-anchor': 'middle' }, inicio));
  capa.append(ini);
  y += H;
  linea(capa, [[cx, y], [cx, y + G]], true);
  y = dibujarLista(capa, cuerpo, cx, y + G);
  if (termina) {
    linea(capa, [[cx, y], [cx, y + G]], true);
    const fin = el('g', { class: 'fig fig--terminal', 'data-id': f.fin });
    fin.append(el('rect', { x: cx - wFin / 2, y: y + G, width: wFin, height: H, rx: H / 2 }), el('text', { x: cx, y: y + G + H / 2 + 4.5, 'text-anchor': 'middle' }, 'Fin'));
    capa.append(fin);
  }
  // Marca la figura que se está ejecutando (el resaltador de la prueba de escritorio)
  svg.marcar = (id, valor) => {
    svg.querySelectorAll('.fig--activa').forEach((x) => { x.classList.remove('fig--activa'); delete x.dataset.valor; });
    const fig = id && svg.querySelector(`[data-id="${id}"]`);
    if (fig) { fig.classList.add('fig--activa'); if (valor !== undefined) fig.dataset.valor = valor ? 'V' : 'F'; }
    return fig;
  };
  return svg;
}
