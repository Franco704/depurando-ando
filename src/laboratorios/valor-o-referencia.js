import { pasoAPaso } from './comun.js';
import { bloqueCodigo } from '../ui/atomos/codigo.js';

const r = String.raw;

// Escenarios guionados: en cada paso, la línea que se ejecuta, los marcos de la pila y los objetos del montón.
// Un valor que empieza con → es una referencia a un objeto (Python) o la dirección de una variable (C).
const ESCENARIOS = {
  python: {
    titulo: 'Python: un int y una lista',
    lenguaje: 'python',
    codigo: ['def f(a, v):', '    a = 10', '    v[0] = 10', '', 'x = 1', 'lista = [1, 2]', 'f(x, lista)', 'print(x, lista)'],
    pasos: [
      [5, [['main', [['x', '1']]]], [], 'x guarda el entero 1.'],
      [6, [['main', [['x', '1'], ['lista', '→ objeto A']]]], [['A', '[1, 2]']], 'La lista es un objeto aparte; la variable lista guarda una referencia a él.'],
      [7, [['main', [['x', '1'], ['lista', '→ objeto A']]], ['f', [['a', '1'], ['v', '→ objeto A']]]], [['A', '[1, 2]']], 'Al llamar, a recibe el valor de x y v recibe la MISMA referencia que lista.'],
      [2, [['main', [['x', '1'], ['lista', '→ objeto A']]], ['f', [['a', '10', true], ['v', '→ objeto A']]]], [['A', '[1, 2]']], 'a = 10 crea un entero nuevo para a. La x de main no se entera.'],
      [3, [['main', [['x', '1'], ['lista', '→ objeto A']]], ['f', [['a', '10'], ['v', '→ objeto A']]]], [['A', '[10, 2]', true]], 'v[0] = 10 modifica el objeto A, que es el mismo que ve lista.'],
      [8, [['main', [['x', '1'], ['lista', '→ objeto A']]]], [['A', '[10, 2]']], 'f terminó y su marco desapareció. Se muestra: 1 [10, 2]'],
    ],
  },
  'c-valor': {
    titulo: 'C: intercambiar por valor (no funciona)',
    lenguaje: 'c',
    codigo: ['void intercambiar(int a, int b) {', '    int aux = a;', '    a = b;', '    b = aux;', '}', '', 'int main() {', '    int x = 3, y = 8;', '    intercambiar(x, y);', '    printf("%d %d\\n", x, y);', '}'],
    pasos: [
      [8, [['main', [['x', '3'], ['y', '8']]]], [], 'Dos variables en el marco de main.'],
      [9, [['main', [['x', '3'], ['y', '8']]], ['intercambiar', [['a', '3'], ['b', '8']]]], [], 'a y b son COPIAS de x e y.'],
      [2, [['main', [['x', '3'], ['y', '8']]], ['intercambiar', [['a', '3'], ['b', '8'], ['aux', '3', true]]]], [], 'aux guarda el valor de a.'],
      [3, [['main', [['x', '3'], ['y', '8']]], ['intercambiar', [['a', '8', true], ['b', '8'], ['aux', '3']]]], [], 'Se cambia la copia a.'],
      [4, [['main', [['x', '3'], ['y', '8']]], ['intercambiar', [['a', '8'], ['b', '3', true], ['aux', '3']]]], [], 'Las copias quedaron intercambiadas…'],
      [10, [['main', [['x', '3'], ['y', '8']]]], [], '…pero al volver se descartan. Se muestra: 3 8'],
    ],
  },
  'c-puntero': {
    titulo: 'C: intercambiar con punteros',
    lenguaje: 'c',
    codigo: ['void intercambiar(int *a, int *b) {', '    int aux = *a;', '    *a = *b;', '    *b = aux;', '}', '', 'int main() {', '    int x = 3, y = 8;', '    intercambiar(&x, &y);', '    printf("%d %d\\n", x, y);', '}'],
    pasos: [
      [8, [['main', [['x', '3'], ['y', '8']]]], [], 'Dos variables en el marco de main.'],
      [9, [['main', [['x', '3'], ['y', '8']]], ['intercambiar', [['a', '→ &x'], ['b', '→ &y']]]], [], 'Se pasan las DIRECCIONES: a apunta a x y b apunta a y.'],
      [2, [['main', [['x', '3'], ['y', '8']]], ['intercambiar', [['a', '→ &x'], ['b', '→ &y'], ['aux', '3', true]]]], [], '*a es "lo apuntado por a": el valor de x.'],
      [3, [['main', [['x', '8', true], ['y', '8']]], ['intercambiar', [['a', '→ &x'], ['b', '→ &y'], ['aux', '3']]]], [], '*a = *b escribe en x (a través del puntero).'],
      [4, [['main', [['x', '8'], ['y', '3', true]]], ['intercambiar', [['a', '→ &x'], ['b', '→ &y'], ['aux', '3']]]], [], '*b = aux escribe en y.'],
      [10, [['main', [['x', '8'], ['y', '3']]]], [], 'Los cambios quedaron en main. Se muestra: 8 3'],
    ],
  },
};

export default {
  resumen: r`¿Qué ve el que llama cuando una función modifica un parámetro? Elegí un escenario y avanzá: a la izquierda la pila de marcos (una caja por función activa) y, en Python, los objetos a los que apuntan las variables.`,
  observa: [
    r`En Python, asignarle al parámetro (~a = 10~) solo cambia la variable local. Modificar el objeto (~v[0] = 10~) se ve desde afuera, porque es el mismo objeto.`,
    r`En C todo se pasa por valor: para que la función cambie una variable de main, recibe su dirección (~&x~) y escribe a través del puntero (~*a~).`,
    r`Cuando la función termina, su marco desaparece con todas sus variables locales.`,
  ],
  montar(m) {
    let esc = ESCENARIOS.python;
    const zona = m.h('div', { class: 'memoria' });
    const nota = m.h('p', { class: 'lab__pista', 'aria-live': 'polite' });
    const hacerCodigo = (e) => bloqueCodigo(e.codigo.map((texto, i) => ({ texto, id: String(i + 1) })), e.lenguaje);
    let codigo = hacerCodigo(esc);
    const caja = m.h('div', {}, codigo);
    const player = pasoAPaso(m, {
      total: esc.pasos.length,
      intervalo: 1400,
      dibujar: (k) => {
        const [linea, marcos, objetos, texto] = esc.pasos[k];
        codigo.marcar(String(linea));
        nota.textContent = texto;
        const valor = ([nombre, v, cambio]) => m.h('div', { class: ['memoria__var', cambio && 'memoria__var--cambio'] }, m.h('span', {}, nombre), m.h('code', {}, v));
        zona.replaceChildren(
          m.h('div', { class: 'memoria__pila' }, m.h('h4', { class: 'trazador__titulo' }, 'Pila de marcos'),
            m.h('div', { class: 'pila' }, marcos.map(([f, vars], i) => m.h('div', { class: ['marco', i === marcos.length - 1 && 'marco--tope'] }, m.h('strong', {}, f), vars.map(valor))))),
          esc.lenguaje === 'python' && m.h('div', { class: 'memoria__monton' }, m.h('h4', { class: 'trazador__titulo' }, 'Objetos'),
            objetos.length ? objetos.map(([id, v, cambio]) => m.h('div', { class: ['marco', cambio && 'marco--tope'] }, m.h('strong', {}, `objeto ${id}`), m.h('code', {}, v))) : m.h('p', { class: 'lab__pista' }, '(ninguno todavía)')));
      },
    });
    const elegir = (clave) => {
      esc = ESCENARIOS[clave];
      codigo = hacerCodigo(esc);
      caja.replaceChildren(codigo);
      player.reiniciar(esc.pasos.length);
    };
    m.vista.append(m.h('div', { class: 'viz' }, m.h('div', { class: 'memoria__arriba' }, caja, zona), nota, player));
    m.panel.append(m.selector({ etiqueta: 'Escenario', opciones: Object.entries(ESCENARIOS).map(([k, e]) => [k, e.titulo]), valor: 'python', alCambiar: elegir }));
    return player.detener;
  },
};
