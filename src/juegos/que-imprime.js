import { barajar } from './indice.js';

// Cada programita está en los dos lenguajes, con su salida en cada uno (los tests los ejecutan con python3 y gcc).
// opciones: la salida correcta de cada lenguaje más distractores; se muestran 4.
const C = (cuerpo, antes = '') => `#include <stdio.h>\n${antes}\nint main() {\n${cuerpo.replace(/^/gm, '    ')}\n    return 0;\n}`;

export const BANCO = [
  { py: 'x = 7 // 2 * 2\nprint(x)', c: C('int x = 7 / 2 * 2;\nprintf("%d\\n", x);'), salida: { python: '6', c: '6' }, opciones: ['6', '7', '7.0', '8'] },
  { py: 'print(7 / 2, 7 % 2)', c: C('printf("%d %d\\n", 7 / 2, 7 % 2);'), salida: { python: '3.5 1', c: '3 1' }, opciones: ['3.5 1', '3 1', '3.5 0', '4 1'] },
  { py: "for i in range(1, 10, 3):\n    print(i, end=' ')", c: C('int i;\nfor (i = 1; i < 10; i += 3) {\n    printf("%d ", i);\n}'), salida: { python: '1 4 7', c: '1 4 7' }, opciones: ['1 4 7', '1 4 7 10', '1 3 6 9', '0 3 6 9'] },
  { py: 'i = 10\nc = 0\nwhile i > 0:\n    i -= 3\n    c += 1\nprint(c, i)', c: C('int i = 10, c = 0;\nwhile (i > 0) {\n    i -= 3;\n    c++;\n}\nprintf("%d %d\\n", c, i);'), salida: { python: '4 -2', c: '4 -2' }, opciones: ['4 -2', '3 1', '4 1', '3 -2'] },
  { py: "n = 5\nif n % 2 == 0:\n    print('par')\nelif n > 3:\n    print('grande')\nelse:\n    print('chico')", c: C('int n = 5;\nif (n % 2 == 0) {\n    printf("par\\n");\n} else if (n > 3) {\n    printf("grande\\n");\n} else {\n    printf("chico\\n");\n}'), salida: { python: 'grande', c: 'grande' }, opciones: ['grande', 'par', 'chico', 'impar'] },
  { py: 's = 0\nfor i in range(4):\n    s += i\nprint(s)', c: C('int i, s = 0;\nfor (i = 0; i < 4; i++) {\n    s += i;\n}\nprintf("%d\\n", s);'), salida: { python: '6', c: '6' }, opciones: ['6', '10', '4', '3'] },
  { py: 'a = 3\nb = a\na = 5\nprint(a, b)', c: C('int a = 3, b;\nb = a;\na = 5;\nprintf("%d %d\\n", a, b);'), salida: { python: '5 3', c: '5 3' }, opciones: ['5 3', '5 5', '3 3', '3 5'] },
  { py: 'v = [4, 8, 1, 6]\nm = v[0]\nfor x in v:\n    if x < m:\n        m = x\nprint(m)', c: C('int v[4] = {4, 8, 1, 6}, m = v[0], i;\nfor (i = 0; i < 4; i++) {\n    if (v[i] < m) {\n        m = v[i];\n    }\n}\nprintf("%d\\n", m);'), salida: { python: '1', c: '1' }, opciones: ['1', '4', '6', '8'] },
  { py: 'x = 0\nfor i in range(3):\n    for j in range(i):\n        x += 1\nprint(x)', c: C('int i, j, x = 0;\nfor (i = 0; i < 3; i++) {\n    for (j = 0; j < i; j++) {\n        x++;\n    }\n}\nprintf("%d\\n", x);'), salida: { python: '3', c: '3' }, opciones: ['3', '9', '6', '0'] },
  { py: 'n = 1234\ns = 0\nwhile n > 0:\n    s += n % 10\n    n //= 10\nprint(s)', c: C('int n = 1234, s = 0;\nwhile (n > 0) {\n    s += n % 10;\n    n /= 10;\n}\nprintf("%d\\n", s);'), salida: { python: '10', c: '10' }, opciones: ['10', '4', '1234', '4321'] },
  { py: "for i in range(5):\n    if i == 3:\n        break\n    print(i, end=' ')", c: C('int i;\nfor (i = 0; i < 5; i++) {\n    if (i == 3) {\n        break;\n    }\n    printf("%d ", i);\n}'), salida: { python: '0 1 2', c: '0 1 2' }, opciones: ['0 1 2', '0 1 2 3', '0 1 2 4', '3'] },
  { py: "for i in range(5):\n    if i % 2 == 1:\n        continue\n    print(i, end=' ')", c: C('int i;\nfor (i = 0; i < 5; i++) {\n    if (i % 2 == 1) {\n        continue;\n    }\n    printf("%d ", i);\n}'), salida: { python: '0 2 4', c: '0 2 4' }, opciones: ['0 2 4', '1 3', '0 1 2 3 4', '0 2'] },
  { py: 'def f(x):\n    x = x * 2\n    return x\n\na = 4\nb = f(a)\nprint(a, b)', c: C('int a = 4, b;\nb = f(a);\nprintf("%d %d\\n", a, b);', 'int f(int x) {\n    x = x * 2;\n    return x;\n}'), salida: { python: '4 8', c: '4 8' }, opciones: ['4 8', '8 8', '4 4', '8 4'] },
  { py: 'v = [1, 2, 3]\nw = v\nw[0] = 9\nprint(v[0])', c: C('int v[3] = {1, 2, 3};\nint *w = v;\nw[0] = 9;\nprintf("%d\\n", v[0]);'), salida: { python: '9', c: '9' }, opciones: ['9', '1', '0', '3'] },
  { py: 'x = 5\nif x > 2 and x < 4:\n    print("A")\nelse:\n    print("B")', c: C('int x = 5;\nif (x > 2 && x < 4) {\n    printf("A\\n");\n} else {\n    printf("B\\n");\n}'), salida: { python: 'B', c: 'B' }, opciones: ['B', 'A', 'A y B', 'Nada'] },
  { py: 'cont = 0\nfor i in range(10, 0, -2):\n    cont += 1\nprint(cont, i)', c: C('int i, cont = 0;\nfor (i = 10; i > 0; i -= 2) {\n    cont++;\n}\nprintf("%d %d\\n", cont, i);'), salida: { python: '5 2', c: '5 0' }, opciones: ['5 2', '5 0', '6 0', '4 2'] },
  { py: 'm = [[1, 2, 3], [4, 5, 6]]\nt = 0\nfor f in range(2):\n    t += m[f][2]\nprint(t)', c: C('int m[2][3] = {{1, 2, 3}, {4, 5, 6}};\nint f, t = 0;\nfor (f = 0; f < 2; f++) {\n    t += m[f][2];\n}\nprintf("%d\\n", t);'), salida: { python: '9', c: '9' }, opciones: ['9', '5', '21', '6'] },
  { py: "s = 'parcial'\nprint(s[1:4], len(s))", c: C('char s[] = "parcial";\nprintf("%.3s %d\\n", s + 1, (int) strlen(s));', '#include <string.h>'), salida: { python: 'arc 7', c: 'arc 7' }, opciones: ['arc 7', 'parc 7', 'arci 7', 'arc 8'] },
];

export default {
  montar(j) {
    const rondas = barajar(BANCO).slice(0, 10);
    let k = 0, puntos = 0;
    const tarjeta = j.h('div', { class: 'juego__tarjeta' });
    const aviso = j.h('div', { class: 'juego__aviso', 'aria-live': 'polite' });
    const mostrar = () => {
      if (k === rondas.length) { j.terminar(puntos * 10, `Acertaste ${puntos} de ${rondas.length} salidas.`); return; }
      const it = rondas[k], leng = j.lenguaje();
      const correcta = it.salida[leng];
      const opciones = barajar([correcta, ...barajar(it.opciones.filter((o) => o !== correcta)).slice(0, 3)]);
      const botones = opciones.map((o) => j.h('button', { type: 'button', class: 'juego__opcion', onclick: () => {
        botones.forEach((b) => { b.disabled = true; });
        if (o === correcta) { puntos++; aviso.textContent = ''; aviso.classList.remove('juego__aviso--mal'); }
        else { aviso.textContent = `Imprime ${correcta}.`; aviso.classList.add('juego__aviso--mal'); }
        boton.hidden = false;
      } }, j.h('code', {}, o)));
      const boton = j.boton(k === rondas.length - 1 ? 'Ver el resultado' : 'Siguiente', () => { k++; aviso.textContent = ''; mostrar(); }, { variante: 'primario', icono: 'adelante' });
      boton.hidden = true;
      tarjeta.replaceChildren(
        j.h('p', { class: 'juego__reloj' }, `Programa ${k + 1} de ${rondas.length} · ${puntos} bien`),
        j.codigo({ python: it.py, c: it.c }),
        j.h('p', { class: 'lab__pista' }, '¿Qué muestra en pantalla?'),
        j.h('div', { class: 'juego__opciones' }, botones),
        j.h('div', { class: 'juego__acciones' }, boton));
    };
    j.area.append(tarjeta, aviso);
    mostrar();
  },
};
