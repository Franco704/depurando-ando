import { pasoAPaso, celdas, azar } from './comun.js';

const r = String.raw;

// Cada búsqueda se precalcula como una lista de estados; los dos lados avanzan con el mismo botón.
export function pasosSecuencial(v, x) {
  const p = [];
  for (let i = 0; i < v.length; i++) {
    p.push({ i, nota: `¿v[${i}] == ${x}? ${v[i] === x ? 'Sí' : 'No'}` });
    if (v[i] === x) return { pasos: p, pos: i };
  }
  return { pasos: p, pos: -1 };
}

export function pasosBinaria(v, x) {
  const p = [];
  let izq = 0, der = v.length - 1;
  while (izq <= der) {
    const c = Math.floor((izq + der) / 2);
    const nota = v[c] === x ? `v[${c}] es ${x}: encontrado` : x < v[c] ? `${x} < v[${c}] = ${v[c]}: descarto la derecha` : `${x} > v[${c}] = ${v[c]}: descarto la izquierda`;
    p.push({ izq, der, c, nota });
    if (v[c] === x) return { pasos: p, pos: c };
    if (x < v[c]) der = c - 1; else izq = c + 1;
  }
  return { pasos: p, pos: -1 };
}

const nuevoVector = (n) => {
  const s = new Set();
  while (s.size < n) s.add(azar(1, 99));
  return [...s].sort((a, b) => a - b);
};

export default {
  ancho: true,
  resumen: r`El mismo vector **ordenado**, el mismo valor buscado, dos algoritmos. Cada paso es una comparación: mirá cuántas necesita cada uno.`,
  observa: [
    r`La secuencial mira una casilla por comparación; la binaria descarta **la mitad** de lo que queda.`,
    r`Con 32 elementos la binaria nunca necesita más de 6 comparaciones (2⁵ = 32). La secuencial puede necesitar 32.`,
    r`Buscá un valor que no está: la secuencial recorre todo; la binaria termina cuando ~izq > der~.`,
  ],
  montar(m) {
    let n = 32, v = nuevoVector(n), x = v[23], sec, bin;
    const zonaSec = m.h('div', {}), zonaBin = m.h('div', {});
    const notaSec = m.h('p', { class: 'lab__pista' }), notaBin = m.h('p', { class: 'lab__pista' });
    const player = pasoAPaso(m, {
      total: 1,
      intervalo: 700,
      dibujar: (k) => {
        if (!sec) return;
        const s = sec.pasos[Math.min(k, sec.pasos.length) - 1];
        zonaSec.replaceChildren(celdas(m, v, (i) => (!s ? '' : i === s.i ? (sec.pos === i && k >= sec.pasos.length ? 'celda--ok' : 'celda--activa') : i < s.i ? 'celda--fuera' : '')));
        notaSec.textContent = !s ? 'Sin comparar todavía.' : `${Math.min(k, sec.pasos.length)} comparaciones. ${s.nota}${k >= sec.pasos.length && sec.pos < 0 ? '. No está.' : ''}`;
        const b = bin.pasos[Math.min(k, bin.pasos.length) - 1];
        zonaBin.replaceChildren(celdas(m, v, (i) => (!b ? '' : i < b.izq || i > b.der ? 'celda--fuera' : i === b.c ? (bin.pos === i ? 'celda--ok' : 'celda--activa') : i === b.izq || i === b.der ? 'celda--marca' : '')));
        notaBin.textContent = !b ? 'Sin comparar todavía.' : `${Math.min(k, bin.pasos.length)} comparaciones. izq = ${b.izq}, der = ${b.der}, medio = ${b.c}. ${b.nota}${k >= bin.pasos.length && bin.pos < 0 ? '. izq > der: no está.' : ''}`;
      },
    });
    const calcular = () => {
      sec = pasosSecuencial(v, x);
      bin = pasosBinaria(v, x);
      player.reiniciar(Math.max(sec.pasos.length, bin.pasos.length) + 1);
      m.leer(m.dato('Buscado', x), m.dato('Secuencial', `${sec.pasos.length} comparaciones`), m.dato('Binaria', `${bin.pasos.length} comparaciones`));
    };
    const campo = m.h('input', { class: 'campo__entrada', type: 'number', id: 'bb-x', value: x, inputmode: 'numeric' });
    campo.addEventListener('change', () => { x = Math.trunc(+campo.value); calcular(); });
    m.vista.append(m.h('div', { class: 'viz' },
      m.h('h4', { class: 'trazador__titulo' }, 'Búsqueda secuencial'), zonaSec, notaSec,
      m.h('h4', { class: 'trazador__titulo' }, 'Búsqueda binaria'), zonaBin, notaBin, player));
    m.panel.append(
      m.h('div', { class: 'campo' }, m.h('label', { class: 'campo__etiqueta', for: 'bb-x' }, 'Valor a buscar'), campo),
      m.h('div', { class: 'lab__botones' },
        m.boton('Uno al azar del vector', () => { x = v[azar(0, n - 1)]; campo.value = x; calcular(); }, { variante: 'fantasma' }),
        m.boton('Uno que no está', () => { do x = azar(1, 99); while (v.includes(x)); campo.value = x; calcular(); }, { variante: 'fantasma' }),
        m.boton('Otro vector', () => { v = nuevoVector(n); x = v[azar(0, n - 1)]; campo.value = x; calcular(); }, { variante: 'fantasma' })),
      m.selector({ etiqueta: 'Tamaño', opciones: [[16, '16'], [32, '32'], [64, '64']], valor: n, alCambiar: (t) => { n = +t; v = nuevoVector(n); x = v[azar(0, n - 1)]; campo.value = x; calcular(); } }));
    calcular();
    return player.detener;
  },
};
