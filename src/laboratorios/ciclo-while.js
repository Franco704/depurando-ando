import { conProgramas } from './comun.js';

const r = String.raw;
export default {
  ancho: true,
  resumen: r`Un ~while~ repite mientras la condición sea verdadera. Mirá cómo la lectura adelantada evita procesar el valor de corte, y cómo el contador y el acumulador crecen vuelta a vuelta.`,
  observa: [
    r`El dato se lee **antes** del ciclo y otra vez al **final** del cuerpo: el 0 nunca llega a sumarse.`,
    r`Si la primera entrada ya es 0, el cuerpo no se ejecuta ni una vez: por eso se pregunta ~cant > 0~ antes de dividir.`,
    r`En la validación, el ciclo se repite mientras el dato es **inválido**; con un dato bueno de entrada, no entra.`,
  ],
  montar: (m) => conProgramas(m, ['promedio-hasta-cero', 'validar-tres-digitos']),
};
