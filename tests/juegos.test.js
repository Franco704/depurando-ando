// Los juegos afirman cosas sobre código: acá se verifican contra python3, gcc y el motor.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { correrPython, correrC } from './ejecutar.js';
import { BANCO } from '../src/juegos/que-imprime.js';
import { lineasDe, estaBien } from '../src/juegos/ordena-el-programa.js';
import { FRAGMENTOS } from '../src/juegos/orden-relampago.js';

test('«¿Qué imprime?»: cada salida es la real, en Python y en C', () => {
  BANCO.forEach((it, i) => {
    assert.equal(correrPython(it.py, []).trim(), it.salida.python, `programa ${i} (Python)`);
    assert.equal(correrC(it.c, []).trim(), it.salida.c, `programa ${i} (C)`);
    for (const l of ['python', 'c']) assert.ok(it.opciones.includes(it.salida[l]), `programa ${i}: falta la correcta de ${l} en las opciones`);
    assert.ok(new Set(it.opciones).size >= 4, `programa ${i}: opciones repetidas`);
  });
});

test('«Ordená el programa»: el orden original es correcto y uno mezclado no', () => {
  for (const leng of ['python', 'c']) {
    const l = lineasDe('mayor-hasta-cero', leng);
    assert.ok(estaBien(l, l));
    assert.ok(!estaBien([...l].reverse(), l));
  }
  // cant = 0 y mayor = 0 pueden ir en cualquier orden
  const l = lineasDe('mayor-hasta-cero', 'python'), i = l.findIndex((x) => x.trim() === 'cant = 0');
  const cambiado = [...l];
  [cambiado[i], cambiado[i + 1]] = [cambiado[i + 1], cambiado[i]];
  assert.ok(estaBien(cambiado, l));
});

test('«Orden relámpago»: los órdenes son de la lista de opciones', () => {
  for (const f of FRAGMENTOS) assert.ok(['1', 'log', 'n', 'n2'].includes(f[2]), f[0]);
});
