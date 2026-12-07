// Registro de laboratorios: el catálogo conoce el título; el código de cada uno se descarga al abrirlo (proxy virtual).
// El parcial de cada uno sale del módulo que lo usa (temario/indice.js).
export const LABORATORIOS = {
  diccionario: { titulo: 'Armá el diccionario del problema' },
  binario: { titulo: 'Bits y bytes' },
  expresiones: { titulo: 'Evaluá una expresión paso a paso' },
  'prueba-de-escritorio': { titulo: 'Prueba de escritorio automática' },
  'caminos-del-if': { titulo: 'Los caminos de un if' },
  'ciclo-while': { titulo: 'Ciclo while: contadores y acumuladores' },
  'range-a-la-vista': { titulo: 'range() a la vista' },
  'mayor-y-menor': { titulo: 'El mayor y el menor con for' },
  'break-y-banderas': { titulo: 'break y banderas' },
  'funciones-paso-a-paso': { titulo: 'Una función, paso a paso' },
  'valor-o-referencia': { titulo: '¿Por valor o por referencia?' },
  'vector-paso-a-paso': { titulo: 'Un vector, paso a paso' },
  'busqueda-binaria': { titulo: 'Búsqueda secuencial contra binaria' },
  'recorrer-matriz': { titulo: 'Recorrer una matriz' },
  rebanadas: { titulo: 'Índices y rebanadas de una cadena' },
  'ordenar-registros': { titulo: 'Ordenar un arreglo de registros' },
  'archivo-de-texto': { titulo: 'Un archivo de texto por dentro' },
  'archivo-binario': { titulo: 'Un archivo binario por dentro' },
  'arbol-de-llamadas': { titulo: 'El árbol de llamadas recursivas' },
  'carrera-de-complejidad': { titulo: 'Carrera de órdenes de complejidad' },
  'ordenamiento-animado': { titulo: 'Algoritmos de ordenamiento en carrera' },
};

export async function cargarLaboratorio(id) {
  if (!LABORATORIOS[id]) return null;
  const { default: lab } = await import(`./${id}.js`);
  return { id, ...LABORATORIOS[id], ...lab };
}
