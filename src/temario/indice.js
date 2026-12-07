// Mapa de la materia. Los metadatos viven acá (livianos) y el contenido de cada módulo se carga al entrar.
// En la FRT el primer parcial toma comprensión de problemas, diccionarios, diagramas de flujo, estructuras de
// decisión y repetición, funciones y vectores; el segundo, matrices, cadenas, registros y archivos.
// Recursividad, análisis de algoritmos y ordenamiento están en las fichas y en el programa: van aparte.

export const PARCIALES = [
  {
    n: 1, titulo: 'Primer parcial', tema: 'Del problema al vector',
    descripcion: 'Comprensión del problema y diccionarios, diagrama de flujo y prueba de escritorio, condicionales, ciclos while y for, funciones y arreglos de una dimensión.',
  },
  {
    n: 2, titulo: 'Segundo parcial', tema: 'Datos que se guardan',
    descripcion: 'Matrices y arreglos de más dimensiones, cadenas de caracteres, registros y arreglos de registros, archivos de texto y archivos binarios con altas, bajas y modificaciones.',
  },
  {
    n: 3, titulo: 'Además del parcial', tema: 'Para el final y para pensar mejor',
    descripcion: 'Recursividad, análisis de algoritmos y ordenamiento. Están en las fichas de la cátedra; en los parciales aparecen de costado (ordenar un listado, buscar un dato) y se preguntan en el final.',
  },
];

// id = mNN: es la ruta (#/modulo/m07) y la clave del progreso guardado, así que no cambia; archivo = el tema.
// ficha = de qué material de la cátedra sale (las fichas de Frittelli y las unidades de la FRT).
const ARCHIVOS = {
  m01: 'comprension-de-problemas', m02: 'fundamentos', m03: 'diagramas-de-flujo', m04: 'condicionales',
  m05: 'ciclo-while', m06: 'ciclo-for', m07: 'variantes-de-ciclos', m08: 'funciones', m09: 'parametros-y-modulos',
  m10: 'arreglos', m11: 'matrices', m12: 'cadenas', m13: 'registros', m14: 'archivos-de-texto', m15: 'archivos-binarios',
  m16: 'recursividad', m17: 'analisis-de-algoritmos', m18: 'ordenamiento',
};
const m = (n, parcial, ficha, titulo, resumen, labs = [], claves = '') => {
  const id = `m${String(n).padStart(2, '0')}`;
  return { id, n, archivo: ARCHIVOS[id], parcial, ficha, titulo, resumen, labs, claves };
};

export const MODULOS = [
  m(1, 1, 'Unidad 1', 'Comprensión de problemas', 'Datos, resultados, condiciones vinculantes y diccionarios', ['diccionario'], 'polya evaluacion decision compuesto primarias secundarias'),
  m(2, 1, 'Ficha 1', 'Fundamentos de programación', 'Binario, tipos, variables, asignación, operadores, input y print', ['binario', 'expresiones'], 'int float str bool div mod // % printf scanf'),
  m(3, 1, 'Unidad 2', 'Algoritmos y diagramas de flujo', 'Algoritmo, símbolos, prueba de escritorio y programación estructurada', ['prueba-de-escritorio'], 'knuth secuencial diagrama prueba escritorio'),
  m(4, 1, 'Fichas 3 y 4', 'Estructuras condicionales', 'if, else, elif, expresiones lógicas y condiciones anidadas', ['caminos-del-if'], 'if else elif and or not anidadas switch'),
  m(5, 1, 'Ficha 5', 'Ciclo while', 'Contadores, acumuladores, corte con valor especial y validación', ['ciclo-while'], 'while contador acumulador bandera centinela validar'),
  m(6, 1, 'Ficha 6', 'Ciclo for', 'range(), cantidad conocida de vueltas, mayor y menor', ['range-a-la-vista', 'mayor-y-menor'], 'for range mayor menor'),
  m(7, 1, 'Ficha 7', 'Variantes de los ciclos', 'break, continue, else en ciclos y los ciclos 0-N, 1-N y N-M', ['break-y-banderas'], 'break continue do while 1-n bandera'),
  m(8, 1, 'Ficha 8', 'Subproblemas y funciones', 'Dividir el problema, def, parámetros, return y funciones con y sin tipo', ['funciones-paso-a-paso'], 'def return void funcion procedimiento con tipo sin tipo'),
  m(9, 1, 'Fichas 9 y 10', 'Parámetros y programación modular', 'Paso de parámetros, varios retornos, valores por defecto y módulos', ['valor-o-referencia'], 'parametros referencia valor puntero import modulo defecto'),
  m(10, 1, 'Ficha 12', 'Arreglos unidimensionales', 'Vectores: carga, recorrido, búsqueda y diccionarios de Python', ['vector-paso-a-paso', 'busqueda-binaria'], 'list vector arreglo array busqueda secuencial binaria dict'),
  m(11, 2, 'Ficha 13', 'Arreglos bidimensionales', 'Matrices, totales por fila y columna, matrices de conteo y de 3 dimensiones', ['recorrer-matriz'], 'matriz bidimensional fila columna multidimensional'),
  m(12, 2, 'Tema del parcial', 'Cadenas de caracteres', 'Índices, rebanadas, métodos de str y string.h en C', ['rebanadas'], 'string str cadena char strcpy strcmp strlen split'),
  m(13, 2, 'Fichas 17 y 18', 'Registros y arreglos de registros', 'class y struct, registros anidados, listados ordenados', ['ordenar-registros'], 'registro struct class anidado jerarquizado'),
  m(14, 2, 'Ficha 21', 'Archivos de texto', 'open, modos, lectura por líneas, write y archivos con números', ['archivo-de-texto'], 'open readline write txt fgets fprintf'),
  m(15, 2, 'Ficha 23', 'Archivos binarios', 'pickle, fwrite y fread, recorrido, bajas lógicas y físicas, modificaciones', ['archivo-binario'], 'pickle dump load fwrite fread fseek tell baja logica fisica modificacion'),
  m(16, 3, 'Ficha 11', 'Recursividad', 'Caso base, pila de llamadas, factorial, Fibonacci y seguimiento', ['arbol-de-llamadas'], 'recursion recursiva caso base pila factorial fibonacci'),
  m(17, 3, 'Ficha 15', 'Análisis de algoritmos', 'Tiempo y espacio, notación Big O y órdenes clásicos', ['carrera-de-complejidad'], 'big o complejidad orden n log n cuadratico'),
  m(18, 3, 'Ficha 15 (ordenamiento)', 'Ordenamiento', 'Selección, intercambio, inserción y Shellsort', ['ordenamiento-animado'], 'burbuja seleccion insercion shell sort ordenar'),
];

export const moduloPorId = (id) => MODULOS.find((x) => x.id === id);
export const modulosDe = (parcial) => MODULOS.filter((x) => x.parcial === parcial);
export const rotulo = (m) => m.ficha;

// Carga perezosa del contenido (Virtual Proxy): el primer parcial no descarga el texto del segundo.
export async function cargarModulo(id) {
  const meta = moduloPorId(id);
  if (!meta) return null;
  const contenido = (await import(`./modulos/${meta.archivo}.js`)).default;
  return { ...meta, ...contenido };
}
