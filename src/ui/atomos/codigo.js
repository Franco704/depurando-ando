import { h } from './h.js';

// Resaltado mínimo de Python y C: comentarios, cadenas, números, palabras clave y llamadas.
const CLAVES = {
  python: new Set('def return if elif else while for in range break continue pass and or not True False None import from as with open global class try except finally lambda is del'.split(' ')),
  c: new Set('int float double char void return if else while for do break continue switch case default struct typedef const sizeof include define FILE NULL long unsigned bool true false'.split(' ')),
};
const PREDEF = {
  python: new Set('print input int float str len abs max min sum round list dict append pickle'.split(' ')),
  c: new Set('printf scanf fopen fclose fread fwrite fseek ftell fgets fputs fprintf fscanf feof rewind strcpy strcmp strlen strcat gets puts main'.split(' ')),
};
const TOKEN = /(#.*$|\/\/.*$|\/\*.*?\*\/)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(\b\d+(?:\.\d+)?\b)|([A-Za-z_]\w*)|(\s+|.)/g;

export function resaltar(linea, lenguaje) {
  const nodos = [];
  let m;
  TOKEN.lastIndex = 0;
  while ((m = TOKEN.exec(linea))) {
    const [t, com, cad, num, id] = m;
    if (com && (lenguaje === 'python' ? com.startsWith('#') : !com.startsWith('#') || /^#\s*(include|define)/.test(com))) nodos.push(h('span', { class: com.startsWith('#') && lenguaje === 'c' ? 'tk-pre' : 'tk-com' }, t));
    else if (com) nodos.push(t);
    else if (cad) nodos.push(h('span', { class: 'tk-cad' }, t));
    else if (num) nodos.push(h('span', { class: 'tk-num' }, t));
    else if (id && CLAVES[lenguaje].has(id)) nodos.push(h('span', { class: 'tk-clave' }, t));
    else if (id && PREDEF[lenguaje].has(id)) nodos.push(h('span', { class: 'tk-fn' }, t));
    else nodos.push(t);
  }
  return nodos;
}

// Bloque de código con números de línea. lineas: [string] o [{ texto, id }]. .marcar(id) resalta las líneas de esa instrucción.
export function bloqueCodigo(lineas, lenguaje, { titulo = null } = {}) {
  const filas = lineas.map((l, i) => {
    const texto = typeof l === 'string' ? l : l.texto;
    return h('span', { class: 'codigo__linea', dataset: { id: l.id || '' } },
      h('span', { class: 'codigo__n', 'aria-hidden': 'true' }, String(i + 1)),
      h('span', { class: 'codigo__texto' }, resaltar(texto, lenguaje), '\n'));
  });
  const pre = h('pre', { class: 'codigo__pre', tabindex: '0', 'aria-label': titulo || `Código ${lenguaje === 'c' ? 'C' : 'Python'}` }, h('code', {}, filas));
  pre.marcar = (id) => {
    let primera = null;
    filas.forEach((f) => {
      const activa = !!id && f.dataset.id === id;
      f.classList.toggle('codigo__linea--activa', activa);
      if (activa && !primera) primera = f;
    });
    // Desplaza solo dentro del bloque, sin mover la página
    if (primera) {
      const top = primera.offsetTop - pre.clientHeight / 2;
      pre.scrollTo({ top: Math.max(0, top), behavior: 'auto' });
    }
  };
  return pre;
}

// El lenguaje elegido es global: se guarda en <html data-lenguaje> y lo persiste main.js al oír el evento.
export const lenguajeActual = () => document.documentElement.dataset.lenguaje || 'python';
export function elegirLenguaje(l) {
  document.documentElement.dataset.lenguaje = l;
  dispatchEvent(new CustomEvent('lenguaje', { detail: l }));
}

// Código en los dos lenguajes con pestañas. Si solo hay uno, se muestra ese con una aclaración.
export function codigoDual({ python, c, titulo = null }) {
  const caja = h('figure', { class: 'codigo' });
  const tieneAmbos = python != null && c != null;
  const panel = (leng, lineas) => {
    const p = h('div', { class: 'codigo__panel', dataset: { leng } }, bloqueCodigo(lineas, leng, { titulo }));
    p.crudo = lineas.map((l) => (typeof l === 'string' ? l : l.texto)).join('\n');
    return p;
  };
  const pestañas = tieneAmbos && h('div', { class: 'codigo__pestanas', role: 'group', 'aria-label': 'Lenguaje del código' },
    ['python', 'c'].map((l) => h('button', { type: 'button', class: 'codigo__pestana', dataset: { leng: l }, onclick: () => elegirLenguaje(l) }, l === 'c' ? 'C' : 'Python')),
    h('button', { type: 'button', class: 'codigo__copiar', onclick: (e) => copiar(e.currentTarget) }, 'Copiar'));
  const separar = (x) => (Array.isArray(x) ? x : String(x).replace(/\n$/, '').split('\n'));
  caja.append(...[
    titulo && h('figcaption', { class: 'codigo__titulo' }, titulo),
    pestañas,
    python != null && panel('python', separar(python)),
    c != null && panel('c', separar(c)),
    !tieneAmbos && h('p', { class: 'codigo__solo' }, python != null ? 'Solo en Python.' : 'Solo en C.')].filter(Boolean));
  if (!tieneAmbos) caja.dataset.unico = 'true';
  function copiar(boton) {
    const visible = caja.querySelector(`.codigo__panel[data-leng="${lenguajeActual()}"]`) || caja.querySelector('.codigo__panel');
    navigator.clipboard?.writeText(visible.crudo).then(() => {
      boton.textContent = 'Copiado';
      setTimeout(() => (boton.textContent = 'Copiar'), 1500);
    });
  }
  caja.marcar = (id) => caja.querySelectorAll('.codigo__pre').forEach((p) => p.marcar(id));
  return caja;
}
