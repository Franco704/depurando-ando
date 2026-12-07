import { barajar } from './indice.js';
import { relampago } from './relampago.js';

const r = String.raw;
// [python, c, orden, por qué]
export const FRAGMENTOS = [
  ['x = v[i]', 'x = v[i];', '1', r`El acceso por índice es directo: no depende de n.`],
  ['s = n * (n + 1) // 2', 's = n * (n + 1) / 2;', '1', r`Una cuenta fija, sin ciclos.`],
  ['for i in range(n):\n    s += v[i]', 'for (i = 0; i < n; i++)\n    s += v[i];', 'n', r`Un ciclo de n vueltas con cuerpo constante.`],
  ['for i in range(n):\n    for j in range(n):\n        c += 1', 'for (i = 0; i < n; i++)\n    for (j = 0; j < n; j++)\n        c++;', 'n2', r`n vueltas por n vueltas.`],
  ['while n > 1:\n    n = n // 2', 'while (n > 1)\n    n = n / 2;', 'log', r`Se divide por 2 en cada vuelta: ~log₂ n~ vueltas.`],
  ['for i in range(n):\n    for j in range(10):\n        c += 1', 'for (i = 0; i < n; i++)\n    for (j = 0; j < 10; j++)\n        c++;', 'n', r`El ciclo interno es fijo (10): 10·n sigue siendo ~O(n)~.`],
  ['for i in range(n):\n    for j in range(i, n):\n        c += 1', 'for (i = 0; i < n; i++)\n    for (j = i; j < n; j++)\n        c++;', 'n2', r`n + (n − 1) + … + 1 = n(n + 1)/2.`],
  ['i = 1\nwhile i < n:\n    i = i * 2', 'i = 1;\nwhile (i < n)\n    i = i * 2;', 'log', r`i se duplica: llega a n en ~log₂ n~ pasos.`],
  ['for i in range(n):\n    print(i)\nfor j in range(n):\n    print(j)', 'for (i = 0; i < n; i++)\n    printf("%d", i);\nfor (j = 0; j < n; j++)\n    printf("%d", j);', 'n', r`Dos ciclos **seguidos** (no anidados): 2n.`],
  ['búsqueda binaria en un vector ordenado', 'búsqueda binaria en un vector ordenado', 'log', r`Cada comparación descarta la mitad.`],
  ['búsqueda secuencial (peor caso)', 'búsqueda secuencial (peor caso)', 'n', r`Puede tener que mirar los n elementos.`],
  ['ordenamiento por selección', 'ordenamiento por selección', 'n2', r`Siempre n(n − 1)/2 comparaciones.`],
  ['for i in range(100):\n    s += i', 'for (i = 0; i < 100; i++)\n    s += i;', '1', r`100 vueltas fijas: no depende de n.`],
  ['for f in range(n):\n    for c in range(m):\n        t += mat[f][c]', 'for (f = 0; f < n; f++)\n    for (c = 0; c < m; c++)\n        t += mat[f][c];', 'n2', r`Recorrer una matriz de n × n (con m = n) es ~O(n²)~: n·m en general.`],
  ['if v[0] > v[n - 1]:\n    print(v[0])', 'if (v[0] > v[n - 1])\n    printf("%d", v[0]);', '1', r`Una comparación y un acceso, sin ciclos.`],
  ['ordenamiento burbuja (peor caso)', 'ordenamiento burbuja (peor caso)', 'n2', r`Con el vector al revés hace todas las pasadas.`],
];

export default {
  montar(j) {
    const leng = j.lenguaje();
    return relampago(j, {
      banco: barajar(FRAGMENTOS).map(([py, c, ok, por]) => ({ ok, por, consigna: () => j.h('pre', { class: 'consola juego__fragmento' }, leng === 'c' ? c : py) })),
      opciones: [['1', 'O(1)'], ['log', 'O(log n)'], ['n', 'O(n)'], ['n2', 'O(n²)']],
      pregunta: '¿De qué orden es?',
      unidad: 'fragmentos',
    });
  },
};
