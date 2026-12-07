// Estructura del contenido: módulos completos, referencias que existen y código en línea que cierra.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { MODULOS, cargarModulo } from '../src/temario/indice.js';
import { LABORATORIOS } from '../src/laboratorios/indice.js';
import { JUEGOS } from '../src/juegos/indice.js';
import { EXAMENES } from '../src/examenes/examenes.js';
import { PROGRAMAS } from '../src/programas/indice.js';

const modulos = await Promise.all(MODULOS.map((m) => cargarModulo(m.id)));
const ids = new Set(MODULOS.map((m) => m.id));

// Saca los bloques ~~~ y cuenta los ~ que quedan: tienen que ir de a pares.
const tildesImpares = (s) => (String(s).replace(/^~~~\w*\n[\s\S]*?^~~~[ \t]*$/gm, '').match(/~/g) || []).length % 2 === 1;
const textos = (m) => [m.intro, ...m.teoria.map((t) => t.texto), ...m.ejercicios.flatMap((e) => [e.enunciado, ...(e.pasos || []), e.respuesta]), ...m.preguntas.flatMap((q) => [q.p, q.por, ...q.opciones])];

test('cada módulo tiene teoría, ejercicios y preguntas', () => {
  modulos.forEach((m, k) => {
    const id = MODULOS[k].id;
    assert.ok(m.intro, `${id} sin intro`);
    assert.ok(m.teoria?.length >= 3, `${id}: poca teoría`);
    assert.ok(m.ejercicios?.length >= 5, `${id}: pocos ejercicios`);
    assert.ok(m.preguntas?.length >= 6, `${id}: pocas preguntas`);
  });
});

test('ningún código en línea queda abierto', () => {
  modulos.forEach((m, k) => { for (const t of textos(m)) if (t) assert.ok(!tildesImpares(t), `${MODULOS[k].id}: ~ impar en «${String(t).slice(0, 80)}»`); });
  for (const e of EXAMENES) for (const i of e.items) for (const t of [i.enunciado, i.resolucion, i.nota]) if (t) assert.ok(!tildesImpares(t), `${e.id} ${i.n}: ~ impar`);
});

test('preguntas: ids únicos y respuesta válida', () => {
  const vistos = new Set();
  for (const m of modulos) for (const q of m.preguntas) {
    assert.ok(!vistos.has(q.id), `id repetido ${q.id}`);
    vistos.add(q.id);
    assert.ok(q.ok >= 0 && q.ok < q.opciones.length, `${q.id}: ok fuera de rango`);
    assert.ok(q.por, `${q.id}: falta la explicación`);
  }
});

test('la opción correcta no es casi siempre la más larga', () => {
  const todas = modulos.flatMap((m) => m.preguntas);
  const larga = todas.filter((q) => q.opciones[q.ok].length === Math.max(...q.opciones.map((o) => o.length))).length;
  assert.ok(larga / todas.length < 0.5, `${larga} de ${todas.length} correctas son la opción más larga`);
});

test('referencias: laboratorios, módulos, exámenes, juegos y programas existen', () => {
  for (const m of MODULOS) for (const l of m.labs) assert.ok(LABORATORIOS[l], `${m.id}: laboratorio ${l} no existe`);
  modulos.forEach((m, k) => { for (const e of m.ejercicios) if (e.lab) assert.ok(LABORATORIOS[e.lab], `${MODULOS[k].id}: lab ${e.lab}`); });
  const exIds = new Set();
  for (const e of EXAMENES) {
    assert.ok(!exIds.has(e.id), `examen repetido ${e.id}`);
    exIds.add(e.id);
    for (const i of e.items) {
      assert.ok(ids.has(i.tema), `${e.id} ${i.n}: tema ${i.tema}`);
      assert.ok(i.resolucion && i.python && i.c, `${e.id} ${i.n}: falta resolución o código`);
      assert.ok(i.casos?.length, `${e.id} ${i.n}: sin casos de prueba`);
      if (i.diagrama) assert.ok(PROGRAMAS[i.diagrama], `${e.id} ${i.n}: programa ${i.diagrama}`);
    }
  }
  for (const id of Object.keys(LABORATORIOS)) assert.ok(existsSync(`src/laboratorios/${id}.js`), `falta src/laboratorios/${id}.js`);
  for (const id of Object.keys(JUEGOS)) assert.ok(existsSync(`src/juegos/${id}.js`), `falta src/juegos/${id}.js`);
  for (const l of Object.keys(LABORATORIOS)) assert.ok(MODULOS.some((m) => m.labs.includes(l)), `laboratorio ${l} sin módulo`);
});

test('todo src/ es JavaScript válido', () => {
  for (const f of readdirSync('src', { recursive: true }).filter((f) => f.endsWith('.js'))) execFileSync(process.execPath, ['--check', `src/${f}`]);
});
