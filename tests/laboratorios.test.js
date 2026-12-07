// La lógica de los laboratorios que reproduce reglas de Python tiene que coincidir con python3.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { rango } from '../src/laboratorios/range-a-la-vista.js';
import { indicesRebanada } from '../src/laboratorios/rebanadas.js';
import { pasosSecuencial, pasosBinaria } from '../src/laboratorios/busqueda-binaria.js';
import { ALGORITMOS } from '../src/laboratorios/ordenamiento-animado.js';
import { pasosOrden } from '../src/laboratorios/ordenar-registros.js';
import { eventos } from '../src/laboratorios/arbol-de-llamadas.js';

const python = (codigo) => execFileSync('python3', ['-I', '-c', codigo]).toString().trim().split('\n');

test('range() y las rebanadas coinciden con Python', () => {
  const R = [[1, 11, 2], [0, 5, 1], [10, 0, -2], [5, 5, 1], [3, 8, -1], [-3, 4, 3]];
  python(`for a,b,p in ${JSON.stringify(R)}: print(list(range(a,b,p)))`).forEach((l, i) => assert.equal(`[${rango(...R[i]).join(', ')}]`, l));
  const s = 'Algoritmos', n = s.length;
  const S = [[0, 4, 1], [4, null, 1], [null, 3, 1], [-3, null, 1], [null, null, 2], [null, null, -1], [8, 2, -2], [-100, 100, 1], [20, null, 1], [null, -1, -1]];
  const py = (x) => (x === null ? 'None' : x);
  python(`s='${s}'\n${S.map(([a, b, p]) => `print(s[${py(a)}:${py(b)}:${py(p)}])`).join('\n')}`)
    .forEach((l, i) => assert.equal(indicesRebanada(n, ...S[i]).map((k) => s[k]).join(''), l, JSON.stringify(S[i])));
});

test('las búsquedas encuentran lo mismo y la binaria no pasa de log2(n) + 1 comparaciones', () => {
  const v = Array.from({ length: 64 }, (_, i) => i * 3);
  for (const x of [0, 3, 93, 189, 4, 200]) {
    const s = pasosSecuencial(v, x), b = pasosBinaria(v, x);
    assert.equal(s.pos, v.indexOf(x));
    assert.equal(b.pos, v.indexOf(x));
    assert.ok(b.pasos.length <= 7, `binaria con ${x}: ${b.pasos.length}`);
  }
});

test('los tres ordenamientos ordenan y selección compara n(n−1)/2 veces', () => {
  for (let k = 0; k < 20; k++) {
    const v = Array.from({ length: 12 }, () => Math.floor(Math.random() * 50));
    for (const [nombre, a] of Object.entries(ALGORITMOS)) {
      const ult = a.pasos(v).at(-1);
      assert.deepEqual(ult.v, [...v].sort((x, y) => x - y), nombre);
      if (nombre === 'seleccion') assert.equal(ult.cmp, 66);
    }
  }
  const ordenado = Array.from({ length: 10 }, (_, i) => i);
  assert.equal(ALGORITMOS.burbuja.pasos(ordenado).at(-1).cmp, 9);
  assert.equal(ALGORITMOS.insercion.pasos(ordenado).at(-1).cmp, 9);
});

test('ordenar registros: completos quedan intactos, solo el campo los mezcla', () => {
  const inv = [{ codigo: 2, descripcion: 'B', precio: 5 }, { codigo: 1, descripcion: 'A', precio: 9 }];
  assert.deepEqual(pasosOrden(inv, 'descripcion', true).at(-1).v, [inv[1], inv[0]]);
  assert.deepEqual(pasosOrden(inv, 'precio', false).at(-1).v, [{ codigo: 2, descripcion: 'B', precio: 5 }, { codigo: 1, descripcion: 'A', precio: 9 }]);
  assert.deepEqual(pasosOrden(inv, 'codigo', false).at(-1).v, [{ codigo: 1, descripcion: 'B', precio: 5 }, { codigo: 2, descripcion: 'A', precio: 9 }]);
});

test('árbol de llamadas: valores y cantidad de llamadas', () => {
  const fib = { hijos: (n) => (n <= 1 ? [] : [n - 1, n - 2]), valor: (n, v) => (n <= 1 ? n : v[0] + v[1]), cuenta: () => '' };
  const e = eventos(fib, 5);
  assert.equal(e.raiz.valor, 5);
  assert.equal(e.llamadas, 15);
  assert.equal(e.eventos.length, 30);
});
