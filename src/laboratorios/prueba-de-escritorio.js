import { conProgramas } from './comun.js';
import { PROGRAMAS } from '../programas/indice.js';

const r = String.raw;
export default {
  ancho: true,
  resumen: r`Elegí un programa, cambiá las entradas y ejecutalo paso a paso. El diagrama, el código y la tabla avanzan juntos: es la prueba de escritorio que se pide en el parcial, hecha sola.`,
  observa: [
    r`Cada fila de la tabla es una instrucción ejecutada, con los valores que quedaron **después** de ejecutarla. En negrita, lo que cambió.`,
    r`En los rombos, la columna *Cond.* dice si la condición dio V o F: seguí la flecha que corresponde en el diagrama.`,
    r`Probá datos de borde: que el primer dato ya sea el de corte, todos iguales, negativos.`,
  ],
  montar(m) {
    // #/laboratorio/prueba-de-escritorio?p=ID abre ese programa (lo usan los parciales resueltos)
    const pedido = new URLSearchParams(location.hash.split('?')[1] || '').get('p');
    const ids = Object.keys(PROGRAMAS);
    return conProgramas(m, ids, ids.includes(pedido) ? pedido : 'mayor-hasta-cero');
  },
};
