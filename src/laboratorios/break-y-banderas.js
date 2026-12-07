import { conProgramas } from './comun.js';

const r = String.raw;
export default {
  ancho: true,
  resumen: r`Buscar un divisor y cortar apenas aparece. ~break~ sale del ciclo sin terminar las vueltas; la bandera ~primo~ recuerda qué pasó para decidirlo después.`,
  observa: [
    r`Con 91 el ciclo corta en d = 7: no prueba los divisores que faltan.`,
    r`Con un primo (por ejemplo 97) el ~break~ nunca se ejecuta y el ciclo da todas las vueltas.`,
    r`La bandera arranca en ~n > 1~: así 0 y 1 no quedan como primos.`,
  ],
  montar: (m) => conProgramas(m, ['es-primo']),
};
