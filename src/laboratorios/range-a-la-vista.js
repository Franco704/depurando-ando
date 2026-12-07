import { pasoAPaso, celdas } from './comun.js';

const r = String.raw;

export const rango = (a, b, p) => {
  const v = [];
  if (p > 0) for (let i = a; i < b && v.length < 200; i += p) v.push(i);
  if (p < 0) for (let i = a; i > b && v.length < 200; i += p) v.push(i);
  return v;
};

export default {
  resumen: r`Mové *desde*, *hasta* y *paso* y mirá qué valores toma la variable del ~for~. Al lado, el ~for~ de C que hace exactamente lo mismo.`,
  observa: [
    r`El *hasta* **nunca** se incluye: ~range(1, 6)~ termina en 5. En C se nota en el ~<~ (y no ~<=~) de la condición.`,
    r`Con paso negativo hay que ir de mayor a menor; si no, el rango queda vacío y el ciclo no da ni una vuelta.`,
    r`La cantidad de vueltas de ~range(n)~ es exactamente ~n~, y los valores son los índices de un vector de ~n~ elementos.`,
  ],
  montar(m) {
    let a = 1, b = 11, p = 2, valores = [];
    const zona = m.h('div', {});
    const codigo = m.h('div', {});
    const player = pasoAPaso(m, {
      total: 1,
      dibujar: (k) => {
        zona.replaceChildren(valores.length
          ? celdas(m, valores, (j) => (j === k - 1 ? 'celda--activa' : j < k - 1 ? 'celda--ok' : ''), valores.map((_, j) => `vuelta ${j + 1}`))
          : m.h('p', { class: 'lab__pista' }, 'El rango está vacío: el ciclo no se ejecuta.'));
        m.leer(m.dato('Vueltas', valores.length), m.dato('Valor de i ahora', k === 0 ? '— (todavía no entró)' : valores[k - 1]));
      },
    });
    const actualizar = () => {
      valores = rango(a, b, p);
      const py = p === 1 ? (a === 0 ? `range(${b})` : `range(${a}, ${b})`) : `range(${a}, ${b}, ${p})`;
      const cond = p > 0 ? `i < ${b}` : `i > ${b}`;
      const inc = p === 1 ? 'i++' : p === -1 ? 'i--' : p > 0 ? `i += ${p}` : `i -= ${-p}`;
      codigo.replaceChildren(m.codigo({ python: [`for i in ${py}:`, '    print(i)'], c: [`for (i = ${a}; ${cond}; ${inc}) {`, '    printf("%d\\n", i);', '}'] }));
      player.reiniciar(valores.length + 1);
    };
    const control = (etiqueta, min, max, valor, fijar) => m.deslizador({ etiqueta, min, max, paso: 1, valor, formato: (v) => String(v), alCambiar: (v) => { fijar(v); actualizar(); } });
    // El paso 0 no existe (range da error): el deslizador salta de −1 a 1.
    const pasoCtl = control('paso (nunca 0)', -5, 5, p, (v) => { p = v || (p > 0 ? -1 : 1); if (!v) pasoCtl.fijar(p); });
    m.vista.append(m.h('div', { class: 'viz' }, codigo, zona, player));
    m.panel.append(
      control('desde', -10, 20, a, (v) => (a = v)),
      control('hasta (no se incluye)', -10, 20, b, (v) => (b = v)),
      pasoCtl);
    actualizar();
    return player.detener;
  },
};
