import { conProgramas } from './comun.js';

const r = String.raw;
export default {
  ancho: true,
  resumen: r`Buscar el mayor y el menor es un patrón que aparece en casi todos los parciales. Con ~for~ (sabés cuántos datos son) o con ~while~ (hasta un corte), la idea es la misma: el primer dato es el mayor y el menor por ahora.`,
  observa: [
    r`Con ~i == 0~ el primer dato inicializa mayor y menor: así funciona aunque todos los datos sean negativos.`,
    r`Si se repite el mayor, la comparación ~>~ no lo reemplaza: queda el primero que apareció. Con ~>=~ quedaría el último.`,
    r`Cambiá las entradas a todos negativos y mirá que el resultado sigue siendo correcto.`,
  ],
  montar: (m) => conProgramas(m, ['mayor-menor-for', 'mayor-hasta-cero']),
};
