import { conProgramas } from './comun.js';

const r = String.raw;
export default {
  ancho: true,
  resumen: r`Cuando main llama a una función, la ejecución salta a su diagrama y vuelve con el resultado. Cada función tiene su propio diagrama: cambialo con los botones de arriba del dibujo.`,
  observa: [
    r`El parámetro recibe el **valor** del argumento: dentro de factorial, ~n~ es una copia de ~num~.`,
    r`~return~ termina la función en el acto: en la búsqueda, apenas encuentra el valor deja de recorrer.`,
    r`Las variables de la función (~f~, ~i~) no aparecen en la tabla de main: son locales.`,
  ],
  montar: (m) => conProgramas(m, ['funcion-factorial', 'busqueda-secuencial']),
};
