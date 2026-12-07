import { PROGRAMAS } from '../programas/indice.js';

// Piezas que comparten varios laboratorios (no es un laboratorio: no está en el registro).

// Prueba de escritorio de uno de varios programas del catálogo, con selector arriba.
export function conProgramas(m, ids, inicial = ids[0]) {
  const lugar = m.h('div', { class: 'lab__trazador' });
  const resumen = m.h('p', { class: 'lab__pista' });
  let actual = null;
  const elegir = (id) => {
    actual?.destruir();
    actual = m.trazador(id);
    resumen.textContent = PROGRAMAS[id].resumen;
    lugar.replaceChildren(actual);
  };
  m.vista.append(
    ids.length > 1 && m.selector({ etiqueta: 'Programa', opciones: ids.map((id) => [id, PROGRAMAS[id].titulo]), valor: inicial, alCambiar: elegir }),
    resumen, lugar);
  elegir(inicial);
  return () => actual?.destruir();
}

// Botones Paso / Ejecutar / Reiniciar sobre una lista de estados ya calculada.
// dibujar(k) pinta el estado k. reiniciar(total) cambia la cantidad de pasos y vuelve a 0.
export function pasoAPaso(m, { total, dibujar, intervalo = 450 }) {
  let k = 0, n = total, reloj = null;
  const estado = m.h('p', { class: 'lab__pista', 'aria-live': 'polite' });
  const ir = (nuevo) => {
    k = Math.max(0, Math.min(n - 1, nuevo));
    dibujar(k);
    estado.textContent = `Paso ${k} de ${n - 1}`;
    atras.disabled = k === 0;
    paso.disabled = k === n - 1;
    if (k === n - 1) pausar();
  };
  const pausar = () => { clearInterval(reloj); reloj = null; correr.querySelector('span').textContent = 'Ejecutar'; };
  const reproducir = () => {
    if (k === n - 1) ir(0);
    correr.querySelector('span').textContent = 'Pausar';
    reloj = setInterval(() => ir(k + 1), matchMedia('(prefers-reduced-motion: reduce)').matches ? intervalo * 2.5 : intervalo);
  };
  const atras = m.boton('Atrás', () => ir(k - 1), { icono: 'atras', variante: 'fantasma' });
  const paso = m.boton('Paso', () => ir(k + 1), { icono: 'adelante', variante: 'primario' });
  const correr = m.boton('Ejecutar', () => (reloj ? pausar() : reproducir()), { icono: 'play' });
  const reinicio = m.boton('Reiniciar', () => { pausar(); ir(0); }, { icono: 'reiniciar', variante: 'fantasma' });
  const caja = m.h('div', { class: 'lab__pasos' }, m.h('div', { class: 'lab__botones' }, atras, paso, correr, reinicio), estado);
  caja.reiniciar = (total) => { pausar(); n = total; ir(0); };
  caja.ir = ir;
  caja.detener = pausar;
  ir(0);
  return caja;
}

// Celdas de un vector: valores con su índice arriba. clases(i) devuelve la clase extra de cada celda.
export const celdas = (m, valores, clases = () => '', indices = valores.map((_, i) => i)) =>
  m.h('div', { class: 'celdas' }, valores.map((v, i) => m.h('div', { class: ['celda', clases(i)] },
    m.h('span', { class: 'celda__i' }, String(indices[i])), m.h('span', { class: 'celda__v' }, m.coma(v)))));

export const azar = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
