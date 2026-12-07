import { h } from './h.js';
import { codigoDual } from './codigo.js';

// Texto de teoría con un Markdown mínimo: párrafos, ~código~, **negrita**, *cursiva*, listas "- " y "1. ",
// subtítulos "### ", notas "> ", tablas "| a | b |" y bloques ~~~python / ~~~c / ~~~ (consola).
// Se usa ~ en lugar del acento grave porque el contenido vive en template literals de JavaScript.
// Un bloque ~~~python seguido de uno ~~~c se muestra como un solo código con pestañas.
export function texto(md) {
  const frag = document.createDocumentFragment();
  const partes = String(md).trim().split(/^~~~(\w*)\n([\s\S]*?)^~~~[ \t]*$/m);
  // split con dos grupos: [texto, lenguaje, código, texto, lenguaje, código, …]
  for (let i = 0; i < partes.length; i += 3) {
    bloquesDeTexto(partes[i], frag);
    if (i + 1 >= partes.length) break;
    const leng = partes[i + 1], cod = partes[i + 2];
    const siguiente = partes[i + 4] !== undefined && !partes[i + 3].trim() ? { leng: partes[i + 4], cod: partes[i + 5] } : null;
    if (siguiente && leng === 'python' && siguiente.leng === 'c') {
      frag.append(codigoDual({ python: cod, c: siguiente.cod }));
      i += 3;
    } else if (leng === 'python' || leng === 'c') frag.append(codigoDual({ [leng]: cod }));
    else frag.append(h('pre', { class: 'consola' }, cod.replace(/\n$/, '')));
  }
  return frag;
}

function bloquesDeTexto(md, frag) {
  if (!md.trim()) return;
  // Un párrafo seguido de una lista sin línea en blanco ("Propiedades:\n1. …") se separa en dos bloques.
  const bloques = md.trim().replace(/^(?!- |\d+\. |\|)(.+)\n(?=- |\d+\. )/gm, '$1\n\n').split(/\n\s*\n/);
  for (const bloque of bloques) {
    const b = bloque.trim();
    if (b.startsWith('### ')) frag.append(h('h4', { class: 'subtitulo' }, enLinea(b.slice(4))));
    else if (b.startsWith('> ')) frag.append(h('aside', { class: 'nota' }, h('p', {}, enLinea(b.replace(/^> ?/gm, '').replace(/\n/g, ' ')))));
    else if (b.startsWith('|')) frag.append(tabla(b));
    else if (/^- /.test(b)) frag.append(h('ul', {}, b.split(/\n(?=- )/).map((li) => h('li', {}, enLinea(li.slice(2))))));
    else if (/^\d+\. /.test(b)) frag.append(h('ol', {}, b.split(/\n(?=\d+\. )/).map((li) => h('li', {}, enLinea(li.replace(/^\d+\. /, ''))))));
    else frag.append(h('p', {}, enLinea(b.replace(/\n/g, ' '))));
  }
}

// Las celdas se separan por | fuera del código en línea (~a or b~ puede tener barras).
const celdas = (fila) => fila.trim().replace(/^\||\|$/g, '').split(/\|(?=(?:[^~]*~[^~]*~)*[^~]*$)/).map((c) => c.trim());
function tabla(b) {
  const filas = b.split('\n').filter((f) => !/^\|[\s|:-]+\|?$/.test(f.trim())).map(celdas);
  const [cab, ...resto] = filas;
  return h('div', { class: 'tabla' }, h('table', {},
    h('thead', {}, h('tr', {}, cab.map((c) => h('th', { scope: 'col' }, enLinea(c))))),
    h('tbody', {}, resto.map((f) => h('tr', {}, f.map((c) => h('td', {}, enLinea(c))))))));
}

export function enLinea(s) {
  const nodos = [];
  const re = /~([^~\n]+)~|\*\*([^*]+)\*\*|\*([^*\s][^*]*)\*/g;
  let ultimo = 0, m;
  while ((m = re.exec(s))) {
    if (m.index > ultimo) nodos.push(s.slice(ultimo, m.index));
    if (m[1]) nodos.push(h('code', { class: 'cod' }, m[1]));
    else if (m[2]) nodos.push(h('strong', {}, enLinea(m[2])));
    else nodos.push(h('em', {}, m[3]));
    ultimo = re.lastIndex;
  }
  if (ultimo < s.length) nodos.push(s.slice(ultimo));
  return nodos;
}
