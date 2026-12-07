// Cada programa del motor se ejecuta tres veces: en el intérprete de la guía, con python3 y compilado con gcc.
// Las tres salidas tienen que coincidir (los números, con tolerancia: C muestra los float con dos decimales).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PROGRAMAS } from '../src/programas/indice.js';
import { aPython, aC, comoTexto } from '../src/motor/programa.js';
import { salidaDe } from '../src/motor/interprete.js';
import { correrPython, correrC, normalizar, comparar } from './ejecutar.js';

for (const [id, prog] of Object.entries(PROGRAMAS)) {
  test(`programa ${id}: intérprete, Python y C dicen lo mismo`, () => {
    // Los mensajes de las lecturas aparecen en la consola real pegados a la salida: se quitan antes de comparar
    const lecturas = (lista) => lista.flatMap((n) => [n.t === 'leer' && n.msg, ...['si', 'no', 'cuerpo'].flatMap((k) => lecturas(n[k] || []))]);
    const prompts = prog.funciones.flatMap((f) => lecturas(f.cuerpo)).filter(Boolean);
    const deMotor = normalizar(salidaDe(prog, prog.entradas).join('\n'), []);
    const py = normalizar(correrPython(comoTexto(aPython(prog)), prog.entradas), prompts);
    const c = normalizar(correrC(comoTexto(aC(prog)), prog.entradas), prompts);
    comparar(py, deMotor, `${id}: Python`);
    comparar(c, deMotor, `${id}: C`);
  });
}
