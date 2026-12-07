// Cada ejercicio de parcial se ejecuta con python3 y compilado con gcc, con los datos de sus casos:
// las dos salidas tienen que ser la esperada (palabra por palabra, los números con tolerancia de 0,01).
import { test } from 'node:test';
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { EXAMENES } from '../src/examenes/examenes.js';
import { correrPython, correrC, normalizar, comparar, carpeta } from './ejecutar.js';

// Los mensajes de lectura salen pegados a la salida: input('...') en Python y printf("...") sin % ni \n en C.
const promptsDe = (py, c) => [
  ...[...py.matchAll(/input\('([^']*)'\)/g)].map((m) => m[1]),
  ...[...c.matchAll(/printf\("([^"%\\]*)"\);/g)].map((m) => m[1]),
].filter(Boolean);

for (const e of EXAMENES) {
  for (const it of e.items) {
    test(`${e.id} ${it.n}: Python y C dan la salida esperada`, () => {
      const prompts = promptsDe(it.python, it.c);
      (it.casos || []).forEach((caso, k) => {
        const esperada = caso.espera.split(/\s+/).filter(Boolean);
        for (const [leng, correr, codigo] of [['Python', correrPython, it.python], ['C', correrC, it.c]]) {
          const dir = carpeta();
          for (const [nombre, contenido] of Object.entries(caso.archivos || {})) writeFileSync(join(dir, nombre), contenido);
          comparar(normalizar(correr(codigo, caso.entradas, dir), prompts), esperada, `${e.id} ${it.n} caso ${k + 1}: ${leng}`);
        }
      });
    });
  }
}
