// Catálogo de juegos; el código de cada uno se descarga al abrirlo. Contrato: export default { montar(j) -> limpiar? },
// donde j trae { area, h, texto, boton, codigo, lenguaje(), terminar(puntaje, texto) }.
export const JUEGOS = {
  'que-figura-es': { titulo: '¿Qué figura va?', resumen: 'Cada instrucción tiene su figura en el diagrama de flujo: leer, mostrar, decidir, repetir. Un minuto para no errar ninguna.', parcial: 1 },
  'que-imprime': { titulo: '¿Qué imprime?', resumen: 'Leé el código como en una prueba de escritorio y elegí la salida correcta. En Python o en C, el que tengas elegido.', parcial: 1 },
  'ordena-el-programa': { titulo: 'Ordená el programa', resumen: 'Las líneas de un programa de parcial vienen mezcladas: ponelas en orden hasta que funcione.', parcial: 1 },
  'clasifica-el-dato': { titulo: 'Clasificá el dato', resumen: 'Variable primaria, secundaria, constante o resultado: armá el diccionario de un enunciado de parcial.', parcial: 1 },
  'orden-relampago': { titulo: 'Orden relámpago', resumen: '¿O(1), O(log n), O(n) u O(n²)? Mirá los ciclos y decidí rápido.', parcial: 3 },
  'vf-relampago': { titulo: 'Verdadero o falso relámpago', resumen: 'Afirmaciones de toda la materia, un minuto, sin red.', parcial: 'final' },
};

export async function cargarJuego(id) {
  if (!JUEGOS[id]) return null;
  const { default: juego } = await import(`./${id}.js`);
  return { id, ...JUEGOS[id], ...juego };
}

// Entero aleatorio en [a, b]
export const azar = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
export const elegir = (lista) => lista.at(Math.floor(Math.random() * lista.length));
export const barajar = (xs) => xs.map((x) => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(([, x]) => x);
