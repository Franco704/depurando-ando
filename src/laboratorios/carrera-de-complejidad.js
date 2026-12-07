const r = String.raw;

// Operaciones de cada orden para un n dado, y el tiempo a 100 millones de operaciones por segundo.
const ORDENES = [
  ['O(1)', 'acceder a v[i]', () => 1],
  ['O(log n)', 'búsqueda binaria', (n) => Math.max(1, Math.log2(n))],
  ['O(n)', 'búsqueda secuencial', (n) => n],
  ['O(n log n)', 'sort de Python', (n) => n * Math.max(1, Math.log2(n))],
  ['O(n²)', 'selección, burbuja', (n) => n * n],
  ['O(2ⁿ)', 'fib recursivo', (n) => 2 ** n],
];
const POR_SEGUNDO = 1e8;
// Miles con espacio fino: coma() convertiría el punto de miles en coma decimal.
const miles = (x) => Math.round(x).toLocaleString('es-AR').replace(/\./g, '\u202f');

export const legible = (x) => {
  if (!Number.isFinite(x) || x > 1e300) return 'más que átomos en el universo';
  if (x < 1e6) return miles(x);
  const e = Math.floor(Math.log10(x));
  return `${(x / 10 ** e).toFixed(1).replace('.', ',')} × 10${String(e).replace(/\d/g, (d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d])}`;
};
export const tiempo = (ops) => {
  const s = ops / POR_SEGUNDO;
  if (!Number.isFinite(s)) return '∞';
  if (s < 1e-3) return 'instantáneo';
  if (s < 1) return `${(s * 1000).toFixed(0)} ms`;
  if (s < 60) return `${s.toFixed(1).replace('.', ',')} s`;
  if (s < 3600) return `${(s / 60).toFixed(0)} min`;
  if (s < 86400) return `${(s / 3600).toFixed(0)} horas`;
  if (s < 3.15e7) return `${(s / 86400).toFixed(0)} días`;
  return `${legible(s / 3.15e7)} años`;
};

export default {
  resumen: r`Mové *n* (el tamaño de los datos) y mirá cuántas operaciones hace un algoritmo de cada orden. Las barras están en escala **logarítmica**: cada marca es 10 veces más que la anterior.`,
  observa: [
    r`Con n = 1000, ~O(n²)~ ya hace un millón de operaciones y ~O(log n)~ apenas 10.`,
    r`~O(2ⁿ)~ se vuelve imposible enseguida: con n = 60 tardaría siglos, aunque la computadora haga cien millones de operaciones por segundo.`,
    r`Duplicá n: lineal tarda el doble, cuadrático el cuádruple, logarítmico apenas un paso más.`,
  ],
  montar(m) {
    let exp = 3;
    const filas = m.h('div', { class: 'carrera' });
    const pintar = () => {
      const n = Math.round(10 ** exp);
      const ops = ORDENES.map(([, , f]) => f(n));
      const tope = 30; // escala: hasta 10³⁰
      filas.replaceChildren(...ORDENES.map(([o, ej], i) => {
        const ancho = Math.min(100, (Math.log10(Math.max(1, ops[i])) / tope) * 100);
        return m.h('div', { class: 'carrera__fila' },
          m.h('div', { class: 'carrera__nombre' }, m.h('strong', {}, o), m.h('span', { class: 'lab__pista' }, ej)),
          m.h('div', { class: 'carrera__pista' }, m.h('span', { class: ['carrera__barra', ancho >= 100 && 'es-desborde'], style: { width: `${Math.max(1, ancho)}%` } })),
          m.h('div', { class: 'carrera__dato' }, legible(ops[i]), m.h('span', { class: 'lab__pista' }, tiempo(ops[i]))));
      }));
      m.leer(m.dato('n', miles(n)), m.dato('Velocidad supuesta', '10⁸ operaciones por segundo'));
    };
    m.vista.append(m.h('div', { class: 'viz' }, filas));
    const control = m.deslizador({ etiqueta: 'n (escala logarítmica)', min: 0.3, max: 6, paso: 0.05, valor: exp, formato: (v) => miles(10 ** v), alCambiar: (v) => { exp = v; pintar(); } });
    m.panel.append(control,
      m.h('div', { class: 'lab__botones' }, [10, 60, 1000, 1000000].map((n) => m.boton(`n = ${miles(n)}`, () => { exp = Math.log10(n); control.fijar(exp); pintar(); }, { variante: 'fantasma' }))));
    pintar();
  },
};
