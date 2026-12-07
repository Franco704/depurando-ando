import { elegir } from './indice.js';

// Las mismas figuras que dibuja graficos/diagrama.js, en miniatura (viewBox 84 × 40).
export const FIGURAS = {
  terminal: ['Inicio / fin', '<rect x="4" y="6" width="76" height="28" rx="14"/>'],
  entrada: ['Entrada', '<path d="M14 6H80L70 34H4Z"/>'],
  proceso: ['Proceso', '<rect x="4" y="6" width="76" height="28" rx="2"/>'],
  decision: ['Decisión', '<path d="M42 2L80 20L42 38L4 20Z"/>'],
  salida: ['Salida (desplegado)', '<path d="M4 20L16 6H66A14 14 0 0 1 66 34H16Z"/>'],
  ciclo: ['Ciclo con contador', '<path d="M14 6H70L80 20L70 34H14L4 20Z"/>'],
  subproceso: ['Subproceso', '<rect x="4" y="6" width="76" height="28"/><path d="M12 6V34M72 6V34"/>'],
};

export const INSTRUCCIONES = [
  ['Inicio', 'terminal'], ['Fin', 'terminal'], ['Retornar total', 'terminal'], ['promedio(v, n)  (cabecera de la función)', 'terminal'],
  ['leer edad', 'entrada'], ['leer x', 'entrada'], ['leer patente, destino, peso', 'entrada'], ['leer v[i]', 'entrada'],
  ['suma ← suma + x', 'proceso'], ['cant ← cant + 1', 'proceso'], ['prom ← suma / cant', 'proceso'], ['mayor ← x', 'proceso'], ['neto ← bruto × 0,8', 'proceso'],
  ['¿x ≠ 0?', 'decision'], ['¿nota ≥ 6?', 'decision'], ['¿cant > 0?', 'decision'], ['¿x > mayor o cant = 1?', 'decision'], ['mientras x ≠ 0', 'decision'],
  ['mostrar "Promedio:", prom', 'salida'], ['mostrar mayor', 'salida'], ['mostrar "Dato inválido"', 'salida'], ['mostrar porcentaje', 'salida'],
  ['i ← 0 … n − 1', 'ciclo'], ['f ← 0 … 3', 'ciclo'], ['d ← 2 … n − 1', 'ciclo'],
  ['cargar(v, n)', 'subproceso'], ['r ← factorial(num)', 'subproceso'], ['ordenar(v, n)', 'subproceso'],
];

export const miniatura = (forma) => {
  const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  s.setAttribute('viewBox', '0 0 84 40');
  s.setAttribute('aria-hidden', 'true');
  // Contenido fijo de este archivo (no viene del usuario)
  s.innerHTML = FIGURAS[forma][1];
  return s;
};

export default {
  montar(j) {
    let puntos = 0, total = 0, actual = null;
    const fin = Date.now() + 60000;
    const reloj = j.h('p', { class: 'juego__reloj' });
    const consigna = j.h('p', { class: 'juego__consigna', 'aria-live': 'polite' });
    const aviso = j.h('p', { class: 'juego__aviso', 'aria-live': 'polite' });
    const siguiente = () => {
      let otra;
      do otra = elegir(INSTRUCCIONES); while (otra === actual);
      actual = otra;
      consigna.replaceChildren(j.h('code', {}, actual[0]));
    };
    const responder = (forma) => {
      total++;
      if (forma === actual[1]) { puntos++; aviso.textContent = ''; aviso.classList.remove('juego__aviso--mal'); }
      else { aviso.textContent = `«${actual[0]}» va en ${FIGURAS[actual[1]][0].toLowerCase()}.`; aviso.classList.add('juego__aviso--mal'); }
      siguiente();
    };
    j.area.append(j.h('div', { class: 'juego__tarjeta' }, reloj, j.h('p', { class: 'lab__pista' }, '¿En qué figura del diagrama va esta instrucción?'), consigna),
      j.h('div', { class: 'figuras' }, Object.entries(FIGURAS).map(([k, [nombre]]) => j.h('button', { type: 'button', onclick: () => responder(k) }, miniatura(k), nombre))),
      aviso);
    siguiente();
    const tic = setInterval(() => {
      const s = Math.max(0, Math.ceil((fin - Date.now()) / 1000));
      reloj.textContent = `Quedan ${s} s · ${puntos} de ${total}`;
      if (!s) { clearInterval(tic); j.terminar(puntos * 10, `Ubicaste bien ${puntos} de ${total} instrucciones.`); }
    }, 250);
    return () => clearInterval(tic);
  },
};
