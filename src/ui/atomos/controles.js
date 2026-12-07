import { h, svg, ICONOS } from './h.js';

let secuencia = 0;
const idUnico = (p) => `${p}-${++secuencia}`;

export const boton = (etiqueta, onclick, { variante = 'secundario', icono = null, ...resto } = {}) =>
  h('button', { type: 'button', class: `boton boton--${variante}`, onclick, ...resto }, icono && svg(ICONOS[icono], { tam: 18 }), etiqueta && h('span', {}, etiqueta));

export const botonIcono = (icono, etiqueta, onclick, resto = {}) =>
  h('button', { type: 'button', class: 'boton-icono', 'aria-label': etiqueta, title: etiqueta, onclick, ...resto }, svg(ICONOS[icono]));

export const chip = (texto, { tono = 'neutro' } = {}) => h('span', { class: `chip chip--${tono}` }, texto);

// Deslizador con su etiqueta y valor visible. Devuelve el contenedor; el valor se lee con .valor
export function deslizador({ etiqueta, min, max, paso = 0.01, valor, formato: f = (v) => (+v).toFixed(2), alCambiar }) {
  const formato = (v) => String(f(v)).replace(/(\d)\.(\d)/g, '$1,$2');
  const id = idUnico('d');
  const salida = h('output', { for: id, class: 'deslizador__valor' }, formato(valor));
  const input = h('input', { id, type: 'range', min, max, step: paso, value: valor, class: 'deslizador__rango' });
  const caja = h('div', { class: 'deslizador' }, h('label', { for: id, class: 'deslizador__etiqueta' }, etiqueta), salida, input);
  input.addEventListener('input', () => {
    salida.textContent = formato(+input.value);
    alCambiar?.(+input.value);
  });
  caja.leer = () => +input.value;
  caja.fijar = (v) => { input.value = v; salida.textContent = formato(v); };
  return caja;
}

// Campo de texto para escribir una función; muestra el error de sintaxis debajo.
export function campoFuncion({ etiqueta, valor, alCambiar, ayuda = null }) {
  const id = idUnico('f');
  const error = h('p', { class: 'campo__error', 'aria-live': 'polite' });
  const input = h('input', { id, class: 'campo__entrada', value: valor, spellcheck: 'false', autocomplete: 'off', autocapitalize: 'off', inputmode: 'text' });
  const caja = h('div', { class: 'campo' }, h('label', { for: id, class: 'campo__etiqueta' }, etiqueta), input, ayuda && h('p', { class: 'campo__ayuda' }, ayuda), error);
  let espera;
  input.addEventListener('input', () => {
    clearTimeout(espera);
    espera = setTimeout(() => {
      const msg = alCambiar(input.value);
      error.textContent = msg || '';
      input.toggleAttribute('aria-invalid', !!msg);
    }, 250);
  });
  caja.fijar = (v) => { input.value = v; input.dispatchEvent(new Event('input')); };
  return caja;
}

// Grupo de opciones excluyentes (radio con aspecto de segmentos).
export function selector({ etiqueta, opciones, valor, alCambiar }) {
  const nombre = idUnico('s');
  return h('fieldset', { class: 'selector' },
    h('legend', { class: 'selector__etiqueta' }, etiqueta),
    h('div', { class: 'selector__opciones' },
      opciones.map(([v, texto]) => h('label', { class: 'selector__opcion' },
        h('input', { type: 'radio', name: nombre, value: v, checked: v === valor, onchange: () => alCambiar(v) }),
        h('span', {}, texto)))));
}

// Matriz editable: una grilla de casillas numéricas entre corchetes. Acepta "1/2" y coma decimal.
// .leer() devuelve la matriz; .fijar(M) la reemplaza. Una casilla inválida se marca y no dispara alCambiar.
export function entradaMatriz({ etiqueta, valor, alCambiar }) {
  const m = valor.length, n = valor[0].length;
  const leerCasilla = (s) => {
    const t = s.trim().replace(',', '.').replace('−', '-');
    const [a, b] = t.split('/');
    const v = b === undefined ? +a : +a / +b;
    return t !== '' && Number.isFinite(v) ? v : null;
  };
  const casillas = valor.map((f, i) => f.map((x, j) => h('input', {
    class: 'matriz__casilla', inputmode: 'decimal', value: String(+x.toFixed(4)).replace('.', ','), autocomplete: 'off',
    'aria-label': `${etiqueta}, fila ${i + 1}, columna ${j + 1}`,
  })));
  const leer = () => casillas.map((f) => f.map((c) => leerCasilla(c.value)));
  const caja = h('fieldset', { class: 'matriz-entrada' }, h('legend', { class: 'selector__etiqueta' }, etiqueta),
    h('div', { class: 'matriz', style: `--columnas:${n}` }, casillas.flat()));
  caja.addEventListener('input', (e) => {
    const v = leerCasilla(e.target.value);
    e.target.toggleAttribute('aria-invalid', v === null);
    const M = leer();
    if (M.flat().every((x) => x !== null)) alCambiar?.(M);
  });
  caja.leer = leer;
  caja.fijar = (M) => M.forEach((f, i) => f.forEach((x, j) => (casillas[i][j].value = String(+x.toFixed(4)).replace('.', ','))));
  caja.dimension = [m, n];
  return caja;
}
