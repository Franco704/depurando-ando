// Corre código real: python3 y gcc en una carpeta temporal. Lo usan los tests de programas y de exámenes.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import assert from 'node:assert/strict';

export const carpeta = () => mkdtempSync(join(tmpdir(), 'programando-ando-'));

export function correrPython(codigo, entradas, dir = carpeta()) {
  writeFileSync(join(dir, 'prog.py'), codigo);
  return execFileSync('python3', ['-I', 'prog.py'], { cwd: dir, input: entradas.join('\n') + '\n', encoding: 'utf8', timeout: 10000 });
}

export function correrC(codigo, entradas, dir = carpeta()) {
  writeFileSync(join(dir, 'prog.c'), codigo);
  execFileSync('gcc', ['-std=c11', '-Wall', '-Werror', '-Wno-unused-result', '-o', 'prog', 'prog.c', '-lm'], { cwd: dir, encoding: 'utf8' });
  return execFileSync(join(dir, 'prog'), [], { cwd: dir, input: entradas.join('\n') + '\n', encoding: 'utf8', timeout: 10000 });
}

// Quita los mensajes de los input()/printf de lectura y deja las palabras de la salida.
export function normalizar(salida, prompts) {
  let s = salida;
  for (const p of [...new Set(prompts)].sort((a, b) => b.length - a.length)) s = s.split(p).join('\n');
  return s.split(/\s+/).filter(Boolean);
}

// Palabra por palabra; los números se comparan con tolerancia de 0,01
export function comparar(obtenida, esperada, nombre) {
  const iguales = obtenida.length === esperada.length && obtenida.every((w, i) => {
    const a = parseFloat(w), b = parseFloat(esperada[i]);
    return w === esperada[i] || (!Number.isNaN(a) && !Number.isNaN(b) && Math.abs(a - b) < 0.011);
  });
  assert.ok(iguales, `${nombre}\n  obtuvo:   ${obtenida.join(' ')}\n  esperaba: ${esperada.join(' ')}`);
}
