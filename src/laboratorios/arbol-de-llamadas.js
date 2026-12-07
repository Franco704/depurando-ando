import { pasoAPaso } from './comun.js';

const r = String.raw;

const FUNCIONES = {
  factorial: {
    titulo: 'factorial(n)', max: 7, inicial: 4,
    hijos: (n) => (n === 0 ? [] : [n - 1]),
    valor: (n, v) => (n === 0 ? 1 : n * v[0]),
    cuenta: (n, v) => (n === 0 ? 'caso base: 1' : `${n} × ${v[0]} = ${n * v[0]}`),
    python: ['def factorial(n):', '    if n == 0:', '        return 1', '    return n * factorial(n - 1)'],
    c: ['int factorial(int n) {', '    if (n == 0) {', '        return 1;', '    }', '    return n * factorial(n - 1);', '}'],
  },
  fib: {
    titulo: 'fib(n)', max: 6, inicial: 4,
    hijos: (n) => (n <= 1 ? [] : [n - 1, n - 2]),
    valor: (n, v) => (n <= 1 ? n : v[0] + v[1]),
    cuenta: (n, v) => (n <= 1 ? `caso base: ${n}` : `${v[0]} + ${v[1]} = ${v[0] + v[1]}`),
    python: ['def fib(n):', '    if n <= 1:', '        return n', '    return fib(n - 1) + fib(n - 2)'],
    c: ['int fib(int n) {', '    if (n <= 1) {', '        return n;', '    }', '    return fib(n - 1) + fib(n - 2);', '}'],
  },
  suma_digitos: {
    titulo: 'suma_digitos(n)', max: 99999, inicial: 4072,
    hijos: (n) => (n < 10 ? [] : [Math.floor(n / 10)]),
    valor: (n, v) => (n < 10 ? n : (n % 10) + v[0]),
    cuenta: (n, v) => (n < 10 ? `caso base: ${n}` : `${n % 10} + ${v[0]} = ${(n % 10) + v[0]}`),
    python: ['def suma_digitos(n):', '    if n < 10:', '        return n', '    return n % 10 + suma_digitos(n // 10)'],
    c: ['int suma_digitos(int n) {', '    if (n < 10) {', '        return n;', '    }', '    return n % 10 + suma_digitos(n / 10);', '}'],
  },
};

// Arma el árbol completo y la lista de eventos (llamada o retorno) en el orden en que ocurren.
export function eventos(fn, n) {
  const eventosLista = [];
  let id = 0;
  const llamar = (x, padre) => {
    const nodo = { id: id++, n: x, padre, hijos: [], valor: null };
    eventosLista.push({ tipo: 'llamada', nodo });
    const vals = fn.hijos(x).map((h) => { const hijo = llamar(h, nodo); nodo.hijos.push(hijo); return hijo.valor; });
    nodo.valor = fn.valor(x, vals);
    nodo.cuenta = fn.cuenta(x, vals);
    eventosLista.push({ tipo: 'retorno', nodo });
    return nodo;
  };
  const raiz = llamar(n, null);
  return { raiz, eventos: eventosLista, llamadas: id };
}

export default {
  ancho: true,
  resumen: r`Cada llamada recursiva abre un marco nuevo en la pila. Avanzá y mirá cómo se apilan las llamadas hasta el caso base y cómo se resuelven al volver. A la derecha, el árbol completo de llamadas.`,
  observa: [
    r`Las llamadas se **apilan** hasta el caso base y recién ahí empiezan a devolver valores, en orden inverso.`,
    r`En ~fib~ cada llamada abre dos: el árbol se ensancha y los mismos valores se calculan varias veces (mirá cuántas veces aparece ~fib(2)~).`,
    r`La pila nunca es más alta que la rama más larga del árbol: para ~factorial(n)~, n + 1 marcos.`,
  ],
  montar(m) {
    let clave = 'factorial', fn = FUNCIONES.factorial, n = fn.inicial, datos = eventos(fn, n);
    const pila = m.h('div', { class: 'pila' });
    const arbol = m.h('div', { class: 'arbol', tabindex: '0', 'aria-label': 'Árbol de llamadas' });
    const codigo = m.h('div', {});
    const nota = m.h('p', { class: 'lab__pista', 'aria-live': 'polite' });
    const player = pasoAPaso(m, {
      total: datos.eventos.length + 1,
      intervalo: 500,
      dibujar: (k) => {
        const hechos = datos.eventos.slice(0, k);
        const abiertos = new Set(), resueltos = new Set();
        for (const e of hechos) (e.tipo === 'llamada' ? abiertos : resueltos).add(e.nodo.id);
        const ult = hechos.at(-1);
        // La pila: los nodos llamados y todavía no resueltos, del más viejo al más nuevo
        const activos = [];
        for (const e of hechos) {
          if (e.tipo === 'llamada') activos.push(e.nodo);
          else activos.splice(activos.indexOf(e.nodo), 1);
        }
        pila.replaceChildren(...activos.map((x, i) => m.h('div', { class: ['marco', i === activos.length - 1 && 'marco--tope'] }, `${clave}(${x.n})`, m.h('span', { class: 'lab__pista' }, ' esperando…'))));
        if (!activos.length) pila.append(m.h('p', { class: 'lab__pista' }, k ? `Pila vacía: el resultado es ${datos.raiz.valor}` : 'Pila vacía'));
        const nodo = (x) => m.h('li', {},
          m.h('span', { class: ['arbol__nodo', resueltos.has(x.id) ? 'es-resuelto' : abiertos.has(x.id) ? 'es-abierto' : 'es-futuro', ult?.nodo === x && 'es-ultimo'] },
            `${clave}(${x.n})`, resueltos.has(x.id) && m.h('b', {}, ` = ${x.valor}`)),
          x.hijos.length > 0 && m.h('ul', {}, x.hijos.map(nodo)));
        arbol.replaceChildren(m.h('ul', {}, nodo(datos.raiz)));
        nota.textContent = !ult ? 'Todavía no se llamó a la función.' : ult.tipo === 'llamada' ? `Se llama a ${clave}(${ult.nodo.n}).` : `${clave}(${ult.nodo.n}) devuelve ${ult.nodo.valor} (${ult.nodo.cuenta}).`;
        m.leer(m.dato('Llamadas hechas', hechos.filter((e) => e.tipo === 'llamada').length), m.dato('Llamadas en total', datos.llamadas), m.dato('Altura de la pila', activos.length));
      },
    });
    const calcular = () => {
      datos = eventos(fn, n);
      codigo.replaceChildren(m.codigo({ python: fn.python, c: fn.c }));
      player.reiniciar(datos.eventos.length + 1);
    };
    const control = m.h('div', {});
    const armarControl = () => control.replaceChildren(m.deslizador({ etiqueta: 'n', min: 0, max: fn.max, paso: 1, valor: n, formato: (v) => String(v), alCambiar: (v) => { n = v; calcular(); } }));
    m.vista.append(m.h('div', { class: 'viz' }, m.h('div', { class: 'recursion' },
      m.h('div', {}, m.h('h4', { class: 'trazador__titulo' }, 'Pila de llamadas'), pila),
      m.h('div', {}, m.h('h4', { class: 'trazador__titulo' }, 'Árbol de llamadas'), arbol)), nota, player, codigo));
    m.panel.append(
      m.selector({ etiqueta: 'Función', opciones: Object.entries(FUNCIONES).map(([k, f]) => [k, f.titulo]), valor: clave, alCambiar: (k) => { clave = k; fn = FUNCIONES[k]; n = fn.inicial; armarControl(); calcular(); } }),
      control);
    armarControl();
    calcular();
    return player.detener;
  },
};
