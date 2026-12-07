// Todos los parciales resueltos en una sola lista, con nombre legible.
import { PRIMEROS } from './primer-parcial.js';
import { SEGUNDOS } from './segundo-parcial.js';

export const EXAMENES = [...PRIMEROS, ...SEGUNDOS].map((e) => ({ ...e, nombre: `${e.recuperatorio ? 'Recuperatorio del' : ''} ${e.parcial === 1 ? 'primer' : 'segundo'} parcial${e.fecha ? ` del ${e.fecha}` : ''}${e.tema ? `, ${e.tema}` : ''}`.trim().replace(/^./, (c) => c.toUpperCase()) }));

export const examenPorId = (id) => EXAMENES.find((e) => e.id === id);

// Los ejercicios de todos los parciales que se estudian en un módulo
export const itemsDeModulo = (id) => EXAMENES.flatMap((e) => e.items.filter((i) => i.tema === id).map((i) => ({ ...i, examen: e })));
