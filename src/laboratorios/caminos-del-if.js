import { conProgramas } from './comun.js';

const r = String.raw;
export default {
  ancho: true,
  resumen: r`Una decisión parte el diagrama en dos caminos. Cambiá el dato y mirá por qué rama pasa la ejecución: en una cadena de ~elif~ entra solo en la primera condición verdadera.`,
  observa: [
    r`Con la nota 7 se evalúan tres condiciones: la de inválida (F), la de ≥ 8 (F) y la de ≥ 6 (V). Las de abajo ya no se miran.`,
    r`Probá los bordes: 0, 1, 6, 8, 10 y 11. Los errores de un if casi siempre están en un ~>~ que debía ser ~>=~.`,
    r`En C las mismas decisiones se escriben con ~else if~ y la condición va entre paréntesis.`,
  ],
  montar: (m) => conProgramas(m, ['clasificar-nota', 'par-impar']),
};
