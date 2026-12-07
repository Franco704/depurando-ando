import { conProgramas } from './comun.js';

const r = String.raw;
export default {
  ancho: true,
  resumen: r`Un vector guarda todos los datos para poder recorrerlos más de una vez. En la tabla, la columna ~v~ muestra el arreglo completo en cada paso.`,
  observa: [
    r`Primero se crea el vector con ~[0] * n~ y después cada lectura llena la casilla ~v[i]~.`,
    r`Para *cuántos superan el promedio* hacen falta dos recorridos: uno para sumar y otro para comparar.`,
    r`En C el vector se declara con un tamaño máximo (~float v[100]~) y se usan solo las primeras ~n~ casillas.`,
  ],
  montar: (m) => conProgramas(m, ['vector-mayor', 'superan-promedio']),
};
