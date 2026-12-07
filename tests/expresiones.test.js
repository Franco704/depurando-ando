// El evaluador paso a paso del laboratorio tiene que llegar al mismo valor que python3.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { analizar, evaluar } from '../src/laboratorios/expresiones.js';

const CASOS = ['2 + 3 * 4 ** 2', '17 // 5 + 17 % 5', '7 / 2 * 2', '(2 + 3) * 4 / 2', 'not 3 > 2 and 5 < 4', '0 != 0 and 10 / 0 > 1',
  '-7 // 2', '-7 % 3', '7 > 3 or 1 / 0 > 2', '2 ** 3 ** 2', '-2 ** 2', '0 or 5', '3 and 0', '7.5 // 2', '10 - 2 - 3', '1 + True', '2 ** -1', '(1 + 2) * (3 - 5) % 4'];

test('el valor final coincide con python3', () => {
  const py = execFileSync('python3', ['-I', '-c', `for e in ${JSON.stringify(CASOS)}: print(repr(eval(e)))`]).toString().trim().split('\n');
  CASOS.forEach((e, i) => {
    const pasos = evaluar(analizar(e), false);
    assert.equal(pasos.at(-1).expr, py[i], e);
  });
});

test('en C la división entre enteros trunca y // no existe', () => {
  assert.equal(evaluar(analizar('7 / 2'), true).at(-1).expr, '3');
  assert.equal(evaluar(analizar('-7 / 2'), true).at(-1).expr, '-3');
  assert.equal(evaluar(analizar('-7 % 3'), true).at(-1).expr, '-1');
  assert.ok(evaluar(analizar('7 // 2'), true).at(-1).error);
  assert.equal(evaluar(analizar('3 > 2 && !(1 == 1)'), true).at(-1).expr, '0');
});

test('cada paso dice qué operación hizo', () => {
  assert.deepEqual(evaluar(analizar('2 + 3 * 4'), false).slice(1).map((p) => p.nota), ['Producto', 'Suma']);
  assert.match(evaluar(analizar('0 and 1 / 0'), false)[1].nota, /Cortocircuito/);
});
