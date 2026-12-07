// Programas de ejemplo escritos una vez para el motor: de cada uno salen Python, C, diagrama y prueba de escritorio.
// Cada uno trae entradas de ejemplo (lo que se tipea) y los tests verifican que python3 y gcc den la misma salida.
const P = (titulo, resumen, entradas, prog) => ({ titulo, resumen, entradas, ...prog });

export const PROGRAMAS = {
  'mayor-hasta-cero': P('El mayor de una serie que termina en cero',
    'Se leen números hasta que llega un 0. Cuenta cuántos entraron y recuerda el mayor: contador, bandera del primero y comparación.',
    ['7', '12', '4', '0'], {
      script: true,
      funciones: [{ nombre: 'main', params: [], tipos: { x: 'int', cant: 'int', mayor: 'int' }, cuerpo: [
        { t: 'asig', v: 'cant', e: '0' },
        { t: 'asig', v: 'mayor', e: '0' },
        { t: 'leer', v: 'x', msg: 'Número (0 para terminar): ' },
        { t: 'mientras', c: 'x != 0', cuerpo: [
          { t: 'asig', v: 'cant', e: 'cant + 1' },
          { t: 'si', c: 'cant == 1 or x > mayor', si: [{ t: 'asig', v: 'mayor', e: 'x' }] },
          { t: 'leer', v: 'x', msg: 'Número (0 para terminar): ' },
        ] },
        { t: 'si', c: 'cant > 0', si: [{ t: 'escribir', msg: 'Mayor:', e: ['mayor'] }], no: [{ t: 'escribir', msg: 'No se ingresaron números' }] },
      ] }],
    }),

  'secuencial': P('Secuencia: área y perímetro',
    'Tres pasos en orden, sin decisiones: leer, calcular, mostrar. Es la estructura más simple de un algoritmo.',
    ['3', '4.5'], {
      script: true,
      funciones: [{ nombre: 'main', params: [], tipos: { base: 'float', altura: 'float', area: 'float', perimetro: 'float' }, cuerpo: [
        { t: 'leer', v: 'base', msg: 'Base: ' },
        { t: 'leer', v: 'altura', msg: 'Altura: ' },
        { t: 'asig', v: 'area', e: 'base * altura' },
        { t: 'asig', v: 'perimetro', e: '2 * (base + altura)' },
        { t: 'escribir', msg: 'Área:', e: ['area'] },
        { t: 'escribir', msg: 'Perímetro:', e: ['perimetro'] },
      ] }],
    }),

  'par-impar': P('¿Par o impar?',
    'Una condición doble: el resto de dividir por 2 decide qué rama se ejecuta.',
    ['17'], {
      script: true,
      funciones: [{ nombre: 'main', params: [], tipos: { n: 'int' }, cuerpo: [
        { t: 'leer', v: 'n', msg: 'Número: ' },
        { t: 'si', c: 'n % 2 == 0', si: [{ t: 'escribir', msg: 'Es par' }], no: [{ t: 'escribir', msg: 'Es impar' }] },
      ] }],
    }),

  'clasificar-nota': P('Clasificar una nota',
    'Condiciones encadenadas (if, elif, else): se evalúan en orden y entra solo en la primera verdadera.',
    ['8'], {
      script: true,
      funciones: [{ nombre: 'main', params: [], tipos: { nota: 'int' }, cuerpo: [
        { t: 'leer', v: 'nota', msg: 'Nota (1 a 10): ' },
        { t: 'si', c: 'nota < 1 or nota > 10', si: [{ t: 'escribir', msg: 'Nota inválida' }], no: [
          { t: 'si', c: 'nota >= 8', si: [{ t: 'escribir', msg: 'Promociona' }], no: [
            { t: 'si', c: 'nota >= 6', si: [{ t: 'escribir', msg: 'Regular' }], no: [{ t: 'escribir', msg: 'Libre' }] },
          ] },
        ] },
      ] }],
    }),

  'promedio-hasta-cero': P('Promedio con corte en cero',
    'Acumulador y contador en un ciclo while con lectura adelantada: se lee antes de entrar y al final de cada vuelta.',
    ['8', '6', '10', '0'], {
      script: true,
      funciones: [{ nombre: 'main', params: [], tipos: { x: 'float', suma: 'float', cant: 'int', prom: 'float' }, cuerpo: [
        { t: 'asig', v: 'suma', e: '0' },
        { t: 'asig', v: 'cant', e: '0' },
        { t: 'leer', v: 'x', msg: 'Valor (0 para terminar): ' },
        { t: 'mientras', c: 'x != 0', cuerpo: [
          { t: 'asig', v: 'suma', e: 'suma + x' },
          { t: 'asig', v: 'cant', e: 'cant + 1' },
          { t: 'leer', v: 'x', msg: 'Valor (0 para terminar): ' },
        ] },
        { t: 'si', c: 'cant > 0', si: [
          { t: 'asig', v: 'prom', e: 'suma / cant' },
          { t: 'escribir', msg: 'Promedio:', e: ['prom'] },
        ], no: [{ t: 'escribir', msg: 'No hubo valores' }] },
      ] }],
    }),

  'tabla-for': P('Tabla de multiplicar',
    'Un ciclo for sobre range(1, 11): la variable de control toma 1, 2, …, 10 y el ciclo termina solo.',
    ['7'], {
      script: true,
      funciones: [{ nombre: 'main', params: [], tipos: { n: 'int', i: 'int' }, cuerpo: [
        { t: 'leer', v: 'n', msg: 'Tabla del: ' },
        { t: 'para', v: 'i', desde: '1', hasta: '11', cuerpo: [{ t: 'escribir', e: ['n', "'x'", 'i', "'='", 'n * i'] }] },
      ] }],
    }),

  'validar-tres-digitos': P('Validar un dato',
    'El clásico de los parciales: se pide el número y, mientras no cumpla la condición, se vuelve a pedir.',
    ['57', '1234', '236'], {
      script: true,
      funciones: [{ nombre: 'main', params: [], tipos: { n: 'int' }, cuerpo: [
        { t: 'leer', v: 'n', msg: 'Número de tres dígitos: ' },
        { t: 'mientras', c: 'n < 100 or n > 999', cuerpo: [
          { t: 'escribir', msg: 'Error: debe tener tres dígitos' },
          { t: 'leer', v: 'n', msg: 'Número de tres dígitos: ' },
        ] },
        { t: 'escribir', msg: 'Aceptado:', e: ['n'] },
      ] }],
    }),

  'es-primo': P('¿Es primo? (con break)',
    'Busca un divisor entre 2 y n − 1; apenas encuentra uno, corta el ciclo con break. Una bandera recuerda lo que pasó.',
    ['91'], {
      script: true,
      funciones: [{ nombre: 'main', params: [], tipos: { n: 'int', d: 'int', primo: 'bool' }, cuerpo: [
        { t: 'leer', v: 'n', msg: 'Número: ' },
        { t: 'asig', v: 'primo', e: 'n > 1' },
        { t: 'para', v: 'd', desde: '2', hasta: 'n', cuerpo: [
          { t: 'si', c: 'n % d == 0', si: [{ t: 'asig', v: 'primo', e: 'False' }, { t: 'cortar' }] },
        ] },
        { t: 'si', c: 'primo', si: [{ t: 'escribir', msg: 'Es primo' }], no: [{ t: 'escribir', msg: 'No es primo' }] },
      ] }],
    }),

  'funcion-factorial': P('Una función con retorno',
    'main lee n y llama a factorial(n). La función tiene sus propias variables y devuelve el resultado con return.',
    ['5'], {
      funciones: [
        { nombre: 'factorial', params: [['n', 'int']], retorna: 'int', tipos: { f: 'int', i: 'int' }, cuerpo: [
          { t: 'asig', v: 'f', e: '1' },
          { t: 'para', v: 'i', desde: '2', hasta: 'n + 1', cuerpo: [{ t: 'asig', v: 'f', e: 'f * i' }] },
          { t: 'retornar', e: 'f' },
        ] },
        { nombre: 'main', params: [], tipos: { num: 'int', r: 'int' }, cuerpo: [
          { t: 'leer', v: 'num', msg: 'n: ' },
          { t: 'asig', v: 'r', e: 'factorial(num)' },
          { t: 'escribir', msg: 'Factorial:', e: ['r'] },
        ] },
      ],
    }),

  'vector-mayor': P('Cargar un vector y buscar el mayor',
    'Se crea el arreglo, se carga con un for y se recorre de nuevo para encontrar el mayor y su posición.',
    ['4', '30', '75', '12', '75'], {
      funciones: [{ nombre: 'main', params: [], tipos: { n: 'int', v: 'int[]', i: 'int', pos: 'int' }, cuerpo: [
        { t: 'leer', v: 'n', msg: 'Cantidad: ' },
        { t: 'asig', v: 'v', e: '[0] * n', c: '' },
        { t: 'para', v: 'i', hasta: 'n', cuerpo: [{ t: 'leer', v: 'v[i]', msg: 'Valor: ' }] },
        { t: 'asig', v: 'pos', e: '0' },
        { t: 'para', v: 'i', desde: '1', hasta: 'n', cuerpo: [
          { t: 'si', c: 'v[i] > v[pos]', si: [{ t: 'asig', v: 'pos', e: 'i' }] },
        ] },
        { t: 'escribir', msg: 'Mayor:', e: ['v[pos]'] },
        { t: 'escribir', msg: 'En la posición:', e: ['pos'] },
      ] }],
    }),

  'busqueda-secuencial': P('Búsqueda secuencial',
    'Recorre el vector hasta encontrar el valor o llegar al final. Una función devuelve la posición, o −1 si no está.',
    ['5', '4', '8', '15', '16', '23', '16'], {
      funciones: [
        { nombre: 'buscar', params: [['v', 'int[]'], ['n', 'int'], ['x', 'int']], retorna: 'int', tipos: { i: 'int' }, cuerpo: [
          { t: 'para', v: 'i', hasta: 'n', cuerpo: [{ t: 'si', c: 'v[i] == x', si: [{ t: 'retornar', e: 'i' }] }] },
          { t: 'retornar', e: '-1' },
        ] },
        { nombre: 'main', params: [], tipos: { n: 'int', v: 'int[]', i: 'int', x: 'int', pos: 'int' }, cuerpo: [
          { t: 'leer', v: 'n', msg: 'Cantidad: ' },
          { t: 'asig', v: 'v', e: '[0] * n', c: '' },
          { t: 'para', v: 'i', hasta: 'n', cuerpo: [{ t: 'leer', v: 'v[i]', msg: 'Valor: ' }] },
          { t: 'leer', v: 'x', msg: 'Buscar: ' },
          { t: 'asig', v: 'pos', e: 'buscar(v, n, x)' },
          { t: 'si', c: 'pos == -1', si: [{ t: 'escribir', msg: 'No está' }], no: [{ t: 'escribir', msg: 'Está en la posición', e: ['pos'] }] },
        ] },
      ],
    }),

  'contar-intervalo': P('Contar dentro de un intervalo',
    'Varios contadores a la vez: dentro y fuera de [a, b], con porcentaje al final. Sale en los primeros parciales.',
    ['10', '20', '15', '3', '20', '25', '0'], {
      script: true,
      funciones: [{ nombre: 'main', params: [], tipos: { a: 'int', b: 'int', x: 'int', dentro: 'int', fuera: 'int', porc: 'float' }, cuerpo: [
        { t: 'leer', v: 'a', msg: 'Desde: ' },
        { t: 'leer', v: 'b', msg: 'Hasta: ' },
        { t: 'asig', v: 'dentro', e: '0' },
        { t: 'asig', v: 'fuera', e: '0' },
        { t: 'leer', v: 'x', msg: 'Valor (0 corta): ' },
        { t: 'mientras', c: 'x != 0', cuerpo: [
          { t: 'si', c: 'x >= a and x <= b', si: [{ t: 'asig', v: 'dentro', e: 'dentro + 1' }], no: [{ t: 'asig', v: 'fuera', e: 'fuera + 1' }] },
          { t: 'leer', v: 'x', msg: 'Valor (0 corta): ' },
        ] },
        { t: 'si', c: 'dentro + fuera > 0', si: [
          { t: 'asig', v: 'porc', e: 'dentro * 100 / (dentro + fuera)', c: 'dentro * 100.0 / (dentro + fuera)' },
          { t: 'escribir', msg: 'Dentro:', e: ['dentro'] },
          { t: 'escribir', msg: 'Fuera:', e: ['fuera'] },
          { t: 'escribir', msg: 'Porcentaje dentro:', e: ['porc'] },
        ] },
      ] }],
    }),
  'mayor-menor-for': P('El mayor y el menor de N datos',
    'La cantidad se conoce de antemano: for con range(n). La variable de control i == 0 hace de bandera del primer dato.',
    ['5', '14', '-3', '27', '8', '27'], {
      script: true,
      funciones: [{ nombre: 'main', params: [], tipos: { n: 'int', i: 'int', x: 'int', mayor: 'int', menor: 'int' }, cuerpo: [
        { t: 'leer', v: 'n', msg: 'Cantidad: ' },
        { t: 'asig', v: 'mayor', e: '0' },
        { t: 'asig', v: 'menor', e: '0' },
        { t: 'para', v: 'i', hasta: 'n', cuerpo: [
          { t: 'leer', v: 'x', msg: 'Valor: ' },
          { t: 'si', c: 'i == 0 or x > mayor', si: [{ t: 'asig', v: 'mayor', e: 'x' }] },
          { t: 'si', c: 'i == 0 or x < menor', si: [{ t: 'asig', v: 'menor', e: 'x' }] },
        ] },
        { t: 'si', c: 'n > 0', si: [{ t: 'escribir', msg: 'Mayor:', e: ['mayor'] }, { t: 'escribir', msg: 'Menor:', e: ['menor'] }] },
      ] }],
    }),

  'superan-promedio': P('Cuántos superan el promedio',
    'El promedio se conoce recién al final: por eso los valores se guardan en un vector y se recorren dos veces.',
    ['4', '6.5', '9', '4', '7.5'], {
      funciones: [{ nombre: 'main', params: [], tipos: { n: 'int', v: 'float[]', i: 'int', suma: 'float', prom: 'float', cant: 'int' }, cuerpo: [
        { t: 'leer', v: 'n', msg: 'Cantidad: ' },
        { t: 'asig', v: 'v', e: '[0.0] * n', c: '' },
        { t: 'asig', v: 'suma', e: '0' },
        { t: 'para', v: 'i', hasta: 'n', cuerpo: [
          { t: 'leer', v: 'v[i]', msg: 'Valor: ' },
          { t: 'asig', v: 'suma', e: 'suma + v[i]' },
        ] },
        { t: 'asig', v: 'prom', e: 'suma / n' },
        { t: 'asig', v: 'cant', e: '0' },
        { t: 'para', v: 'i', hasta: 'n', cuerpo: [
          { t: 'si', c: 'v[i] > prom', si: [{ t: 'asig', v: 'cant', e: 'cant + 1' }] },
        ] },
        { t: 'escribir', msg: 'Promedio:', e: ['prom'] },
        { t: 'escribir', msg: 'Superan el promedio:', e: ['cant'] },
      ] }],
    }),
};

export async function programa(id) { return PROGRAMAS[id] ? { id, ...PROGRAMAS[id] } : null; }
