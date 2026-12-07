import { pasoAPaso, azar } from './comun.js';

const r = String.raw;

const F = 4, C = 6;
const RECORRIDOS = {
  filas: {
    titulo: 'Total de cada fila',
    orden: () => Array.from({ length: F * C }, (_, k) => [Math.floor(k / C), k % C]),
    python: ['for f in range(len(m)):', '    total = 0', '    for c in range(len(m[f])):', '        total += m[f][c]', '    print(f, total)'],
    c: ['for (f = 0; f < FILAS; f++) {', '    total = 0;', '    for (c = 0; c < COLUMNAS; c++) {', '        total += m[f][c];', '    }', '    printf("%d %d\\n", f, total);', '}'],
  },
  columnas: {
    titulo: 'Total de cada columna',
    orden: () => Array.from({ length: F * C }, (_, k) => [k % F, Math.floor(k / F)]),
    python: ['for c in range(len(m[0])):', '    total = 0', '    for f in range(len(m)):', '        total += m[f][c]', '    print(c, total)'],
    c: ['for (c = 0; c < COLUMNAS; c++) {', '    total = 0;', '    for (f = 0; f < FILAS; f++) {', '        total += m[f][c];', '    }', '    printf("%d %d\\n", c, total);', '}'],
  },
  fila: {
    titulo: 'Solo la fila 2',
    orden: () => Array.from({ length: C }, (_, c) => [2, c]),
    python: ['f = 2', 'total = sum(m[f])   # o un for sobre las columnas'],
    c: ['f = 2;', 'total = 0;', 'for (c = 0; c < COLUMNAS; c++) {', '    total += m[f][c];', '}'],
  },
};

export default {
  ancho: true,
  resumen: r`Ventas de 4 vendedores (filas) en 6 días (columnas). Elegí el recorrido y avanzá: el orden en que se visitan las casillas lo deciden qué ciclo va afuera y cuál adentro.`,
  observa: [
    r`Por filas, el índice de **columna** cambia más rápido (es el ciclo interno). Por columnas, al revés.`,
    r`El acumulador ~total~ vuelve a 0 cada vez que empieza una fila (o columna) nueva: se inicializa **dentro** del ciclo externo.`,
    r`El mayor total se marca al terminar: para el "vendedor que más vendió" hay que recordar el índice de la fila, no solo el total.`,
  ],
  montar(m) {
    let mat = Array.from({ length: F }, () => Array.from({ length: C }, () => azar(0, 20)));
    let rec = RECORRIDOS.filas, orden = rec.orden();
    const tabla = m.h('div', {});
    const codigo = m.h('div', {});
    const player = pasoAPaso(m, {
      total: orden.length + 1,
      intervalo: 350,
      dibujar: (k) => {
        const visitadas = new Set(orden.slice(0, k).map(([f, c]) => `${f},${c}`));
        const actual = k ? orden[k - 1] : null;
        const porColumna = rec === RECORRIDOS.columnas;
        // Totales parciales hasta el paso k
        const totF = Array(F).fill(null), totC = Array(C).fill(null);
        orden.slice(0, k).forEach(([f, c]) => { totF[f] = (totF[f] ?? 0) + mat[f][c]; totC[c] = (totC[c] ?? 0) + mat[f][c]; });
        const terminado = k === orden.length;
        const lista = porColumna ? totC : totF;
        const mejor = terminado && rec !== RECORRIDOS.fila ? lista.indexOf(Math.max(...lista)) : -1;
        tabla.replaceChildren(m.h('table', { class: 'matriz-lab' },
          m.h('thead', {}, m.h('tr', {}, m.h('th', {}, ''), Array.from({ length: C }, (_, c) => m.h('th', { scope: 'col' }, `c = ${c}`)), !porColumna && m.h('th', { scope: 'col' }, 'total'))),
          m.h('tbody', {}, mat.map((fila, f) => m.h('tr', {},
            m.h('th', { scope: 'row' }, `f = ${f}`),
            fila.map((x, c) => m.h('td', { class: [visitadas.has(`${f},${c}`) && 'es-visitada', actual && actual[0] === f && actual[1] === c && 'es-actual'] }, String(x))),
            !porColumna && m.h('td', { class: ['matriz-lab__total', mejor === f && 'es-mejor'] }, totF[f] ?? '')))),
          porColumna && m.h('tfoot', {}, m.h('tr', {}, m.h('th', { scope: 'row' }, 'total'), totC.map((t, c) => m.h('td', { class: ['matriz-lab__total', mejor === c && 'es-mejor'] }, t ?? ''))))));
        m.leer(
          m.dato('Casilla actual', actual ? `m[${actual[0]}][${actual[1]}] = ${mat[actual[0]][actual[1]]}` : '—'),
          m.dato('total', actual ? (porColumna ? totC[actual[1]] : totF[actual[0]]) : 0),
          mejor >= 0 && m.dato(porColumna ? 'Día con más ventas' : 'Vendedor con más ventas', `${porColumna ? 'columna' : 'fila'} ${mejor} (${lista[mejor]})`));
      },
    });
    const elegir = (clave) => {
      rec = RECORRIDOS[clave];
      orden = rec.orden();
      codigo.replaceChildren(m.codigo({ python: rec.python, c: rec.c }));
      player.reiniciar(orden.length + 1);
    };
    m.vista.append(m.h('div', { class: 'viz' }, m.h('div', { class: 'matriz-lab__arriba' }, tabla, codigo), player));
    m.panel.append(
      m.selector({ etiqueta: 'Recorrido', opciones: Object.entries(RECORRIDOS).map(([k, x]) => [k, x.titulo]), valor: 'filas', alCambiar: elegir }),
      m.boton('Otras ventas', () => { mat = mat.map((f) => f.map(() => azar(0, 20))); player.reiniciar(orden.length + 1); }, { variante: 'fantasma', icono: 'reiniciar' }));
    elegir('filas');
    return player.detener;
  },
};
