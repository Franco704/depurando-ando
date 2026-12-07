import { barajar } from './indice.js';
import { PROGRAMAS } from '../programas/indice.js';
import { aPython, aC, preparar } from '../motor/programa.js';

// tabla-for (3 líneas) es trivial y contar-intervalo (29 en C) es eterno: quedan afuera.
const ELEGIBLES = ['mayor-hasta-cero', 'promedio-hasta-cero', 'validar-tres-digitos', 'clasificar-nota', 'es-primo', 'mayor-menor-for', 'secuencial'];

// Asignaciones de un literal que van juntas (cant = 0 / mayor = 0) pueden ir en cualquier orden entre sí:
// se ordena cada tramo de ese tipo antes de comparar. En C también las declaraciones consecutivas.
const intercambiable = (l) => /^\s*\w+ = [\w.'"-]+;?$/.test(l) || /^\s*(int|float|char) [^=(]+;$/.test(l);
export function normalizar(lineas) {
  const r = [];
  for (let i = 0; i < lineas.length;) {
    if (!intercambiable(lineas[i])) { r.push(lineas[i++]); continue; }
    const tramo = [];
    while (i < lineas.length && intercambiable(lineas[i])) tramo.push(lineas[i++]);
    r.push(...tramo.sort());
  }
  return r;
}
export const estaBien = (propuesta, original) => normalizar(propuesta).join('\n') === normalizar(original).join('\n');

export function lineasDe(id, leng) {
  const prog = PROGRAMAS[id];
  preparar(prog);
  return (leng === 'c' ? aC(prog) : aPython(prog)).map((l) => l.texto).filter((t) => t.trim() !== '');
}

export default {
  montar(j) {
    const rondas = barajar(ELEGIBLES).slice(0, 3);
    let k = 0, puntos = 0;
    const zona = j.h('div', { class: 'juego__tarjeta' });
    const aviso = j.h('p', { class: 'juego__aviso', 'aria-live': 'polite' });
    const ronda = () => {
      if (k === rondas.length) { j.terminar(puntos, `Ordenaste ${rondas.length} programas.`); return; }
      const id = rondas[k], leng = j.lenguaje();
      // En C el marco (#include, int main() {, return 0; y la llave final) queda fijo: se ordena lo de adentro.
      const original = lineasDe(id, leng);
      const fijasIni = leng === 'c' ? 2 : 0, fijasFin = leng === 'c' ? 2 : 0, n = original.length;
      const indices = [...original.keys()];
      const orden = [...indices.slice(0, fijasIni), ...barajar(indices.slice(fijasIni, n - fijasFin)), ...indices.slice(n - fijasFin)];
      let intentos = 0;
      const lista = j.h('ol', { class: 'parsons' });
      const pintar = (marcar = false) => {
        lista.replaceChildren(...orden.map((idx, pos) => {
          const fija = pos < fijasIni || pos >= n - fijasFin;
          return j.h('li', { class: [fija && 'es-fija', !fija && marcar && (original[idx] === original[pos] ? 'es-correcta' : 'es-incorrecta')] },
            !fija && j.h('button', { type: 'button', 'aria-label': 'Subir la línea', disabled: pos === fijasIni, onclick: () => mover(pos, -1) }, '↑'),
            j.h('code', {}, original[idx]),
            !fija && j.h('button', { type: 'button', 'aria-label': 'Bajar la línea', disabled: pos === n - fijasFin - 1, onclick: () => mover(pos, 1) }, '↓'));
        }));
      };
      const mover = (pos, d) => {
        [orden[pos], orden[pos + d]] = [orden[pos + d], orden[pos]];
        pintar();
        lista.children[pos + d]?.querySelectorAll('button')[d < 0 ? 0 : 1]?.focus();
      };
      const comprobar = () => {
        intentos++;
        if (estaBien(orden.map((i) => original[i]), original)) {
          const ganados = Math.max(10, 50 - 10 * (intentos - 1));
          puntos += ganados;
          aviso.classList.remove('juego__aviso--mal');
          aviso.textContent = `¡Funciona! ${ganados} puntos (${intentos} ${intentos === 1 ? 'intento' : 'intentos'}).`;
          k++;
          setTimeout(ronda, 1200);
        } else {
          pintar(true);
          aviso.classList.add('juego__aviso--mal');
          aviso.textContent = 'Todavía no. En verde, las líneas que ya están en su lugar.';
        }
      };
      zona.replaceChildren(
        j.h('p', { class: 'juego__reloj' }, `Programa ${k + 1} de ${rondas.length} · ${puntos} puntos`),
        j.h('p', {}, j.h('strong', {}, PROGRAMAS[id].titulo), '. ', PROGRAMAS[id].resumen),
        lista,
        j.h('div', { class: 'juego__acciones' }, j.boton('Comprobar', comprobar, { variante: 'primario', icono: 'ok' })));
      pintar();
    };
    j.area.append(zona, aviso);
    ronda();
  },
};
