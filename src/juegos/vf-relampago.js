import { barajar } from './indice.js';
import { relampago } from './relampago.js';

const r = String.raw;
// [afirmación, verdadera?, explicación]
export const AFIRMACIONES = [
  [r`~input()~ devuelve un número si se tipea un número.`, false, r`Siempre devuelve una cadena: hay que convertirla con ~int()~ o ~float()~.`],
  [r`En C, ~7 / 2~ vale 3.`, true, r`Entre dos enteros, ~/~ es división entera.`],
  [r`~range(1, 5)~ incluye al 5.`, false, r`El *hasta* nunca se incluye: 1, 2, 3, 4.`],
  [r`El cuerpo de un ~while~ puede no ejecutarse nunca.`, true, r`Si la condición es falsa de entrada, no entra: es un ciclo 0-N.`],
  [r`Un acumulador se inicializa dentro del ciclo.`, false, r`Antes del ciclo; si no, se pone en cero en cada vuelta.`],
  [r`En una cadena ~if~/~elif~/~else~ se ejecuta una sola rama.`, true, r`La primera cuya condición es verdadera, o el ~else~.`],
  [r`Una función de Python sin ~return~ devuelve 0.`, false, r`Devuelve ~None~.`],
  [r`En C, para que una función modifique una variable entera de main hay que pasarle su dirección.`, true, r`Con ~&x~, y la función la recibe como puntero.`],
  [r`En Python, modificar ~v[0]~ dentro de una función cambia la lista de quien la llamó.`, true, r`Las listas son mutables y se comparte el mismo objeto.`],
  [r`La búsqueda binaria funciona con cualquier vector.`, false, r`Solo si está ordenado.`],
  [r`~[[0] * 3] * 3~ crea una matriz de 3 × 3 con filas independientes.`, false, r`Repite la misma fila tres veces. Se usa ~[[0] * 3 for f in range(3)]~.`],
  [r`En C, las cadenas se comparan con ~strcmp~.`, true, r`Con ~==~ se comparan direcciones, no el contenido.`],
  [r`~s[::-1]~ invierte una cadena en Python.`, true, r`Paso −1: de atrás para adelante.`],
  [r`Las cadenas de Python se pueden modificar letra por letra: ~s[0] = 'A'~.`, false, r`Son inmutables: se arma una cadena nueva.`],
  [r`Abrir un archivo con ~'w'~ conserva lo que tenía.`, false, r`Lo vacía. Para agregar al final se usa ~'a'~.`],
  [r`La baja lógica saca el registro del archivo.`, false, r`Lo marca como inactivo; la baja física es la que lo saca.`],
  [r`~pickle.load~ lanza un error si se lee pasado el final del archivo.`, true, r`~EOFError~: por eso se compara ~m.tell()~ con el tamaño.`],
  [r`Una función recursiva sin caso base termina igual, pero más lento.`, false, r`No termina: agota la pila (~RecursionError~).`],
  [r`~O(n log n)~ crece más lento que ~O(n²)~.`, true, r`Para n = 1000: unas 10 000 contra 1 000 000 operaciones.`],
  [r`El ordenamiento por selección hace menos comparaciones si el vector ya está ordenado.`, false, r`Hace siempre n(n − 1)/2.`],
  [r`En el diagrama de flujo, el rombo es la única figura con dos salidas.`, true, r`Una por verdadero y otra por falso.`],
  [r`Una variable secundaria es un dato que se ingresa por teclado.`, false, r`Esa es la primaria. La secundaria es un valor intermedio que se calcula.`],
  [r`Un algoritmo tiene que ser finito.`, true, r`Es una de las cuatro condiciones de Knuth: secuencial, definido, general y finito.`],
  [r`En C, ~if (x = 0)~ compara x con 0.`, false, r`Asigna 0 a x; para comparar es ~==~.`],
  [r`~break~ dentro de dos ciclos anidados corta los dos.`, false, r`Corta solo el ciclo en el que está.`],
  [r`En C, al pasar una matriz a una función hay que indicar la cantidad de columnas.`, true, r`Por ejemplo ~int m[][7]~.`],
  [r`En Python, ~b = a~ con un registro crea una copia independiente.`, false, r`Las dos variables apuntan al mismo registro.`],
  [r`~fread~ devuelve 0 cuando llega al final del archivo.`, true, r`Devuelve la cantidad de registros que pudo leer.`],
  [r`~7 % 3~ y ~7 // 3~ valen 1 y 2.`, true, r`Resto 1, cociente entero 2.`],
  [r`El ~else~ de un ~for~ en Python se ejecuta si hubo un ~break~.`, false, r`Al revés: se ejecuta si el ciclo terminó **sin** ~break~.`],
];

export default {
  montar(j) {
    return relampago(j, {
      banco: barajar(AFIRMACIONES).map(([a, v, por]) => ({ ok: v, por, consigna: () => j.texto(a) })),
      opciones: [[true, 'Verdadero'], [false, 'Falso']],
      pregunta: '¿Verdadero o falso?',
      unidad: 'afirmaciones',
    });
  },
};
