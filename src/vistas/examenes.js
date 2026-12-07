import { h } from '../ui/atomos/h.js';
import { texto } from '../ui/atomos/texto.js';
import { boton, chip } from '../ui/atomos/controles.js';
import { codigoDual } from '../ui/atomos/codigo.js';
import { pregunta } from '../ui/moleculas/moleculas.js';
import { diagrama } from '../graficos/diagrama.js';
import { EXAMENES, examenPorId } from '../examenes/examenes.js';
import { PROGRAMAS } from '../programas/indice.js';
import { moduloPorId } from '../temario/indice.js';

// Ítem de parcial con la resolución oculta hasta que la pidas: análisis, diagrama (si lo piden) y código.
export function itemExamen(it, { abierto = false } = {}) {
  const m = moduloPorId(it.tema);
  let cuerpo;
  if (it.tipo === 'opcion') {
    cuerpo = pregunta({ id: `ex-${it.n}`, p: it.enunciado, opciones: it.opciones, ok: it.ok, por: it.resolucion });
  } else {
    const prog = it.diagrama && PROGRAMAS[it.diagrama];
    const res = h('div', { class: 'item-examen__resolucion', hidden: !abierto },
      h('div', { class: 'prosa' }, texto(it.resolucion)),
      prog && h('figure', { class: 'item-examen__diagrama' },
        h('figcaption', {}, 'Diagrama de flujo', prog.funciones.length > 1 ? ' (programa principal y funciones)' : ''),
        h('div', { class: 'item-examen__figuras' }, prog.funciones.map((f) => diagrama(prog, f.nombre))),
        h('a', { class: 'enlace-lab', href: `#/laboratorio/prueba-de-escritorio?p=${it.diagrama}` }, 'Ejecutarlo paso a paso')),
      (it.python || it.c) && codigoDual({ python: it.python, c: it.c, titulo: 'Código' }),
      it.nota && h('div', { class: 'item-examen__nota prosa' }, texto(it.nota)));
    const ver = boton(abierto ? 'Ocultar resolución' : 'Ver resolución', () => {
      res.hidden = !res.hidden;
      ver.querySelector('span').textContent = res.hidden ? 'Ver resolución' : 'Ocultar resolución';
    });
    cuerpo = [h('div', { class: 'item-examen__enunciado prosa' }, texto(it.enunciado)), ver, res];
  }
  return h('article', { class: 'item-examen', id: `item-${it.n}`, dataset: { parcial: m?.parcial } },
    h('header', { class: 'item-examen__cabecera' },
      h('span', { class: 'item-examen__n' }, it.n),
      it.pide && chip(it.pide),
      m && h('a', { class: 'chip chip--eje', href: `#/modulo/${m.id}` }, m.titulo)),
    cuerpo,
    it.lab && h('a', { class: 'enlace-lab', href: `#/laboratorio/${it.lab}` }, 'Verlo en el laboratorio'));
}

const lista = (examenes) => h('ul', { class: 'lista-finales' }, examenes.map((e) =>
  h('li', {}, h('a', { class: 'lista-finales__item', href: `#/examen/${e.id}` },
    h('span', { class: 'lista-finales__fecha' }, e.nombre),
    h('span', { class: 'lista-finales__temas' }, temas(e))))));

const temas = (e) => {
  const ts = [...new Set(e.items.map((i) => moduloPorId(i.tema)?.titulo.toLowerCase()))];
  return `${e.items.length} ${e.items.length === 1 ? 'ejercicio' : 'ejercicios'}: ${ts.join(', ')}`;
};

export function vistaExamenes(raiz, { consulta }) {
  document.title = 'Parciales resueltos · Programando Ando';
  const grupo = (p) => EXAMENES.filter((e) => e.parcial === p);
  raiz.append(h('div', { class: 'pagina' },
    h('header', { class: 'pagina__cabecera' },
      h('h1', { class: 'pagina__titulo' }, 'Parciales resueltos'),
      h('div', { class: 'prosa pagina__bajada' }, texto(`Transcriptos de las fotos de los parciales de la FRT y resueltos ejercicio por ejercicio. Hasta 2024 se pedían en **lenguaje C**; desde 2026 la cátedra enseña y toma en **Python** (con el diagrama de flujo), así que cada resolución trae los dos: elegí el lenguaje en la barra o en las pestañas del código. Todo el código de esta página se compiló y se probó con datos (~npm test~). Se puntúa también prolijidad y ortografía, y "no se consideran los ejercicios a medias".`))),
    h('section', { class: 'bloque', id: 'primero', dataset: { parcial: 1 } },
      h('h2', { class: 'bloque__titulo' }, 'Primer parcial'),
      h('p', { class: 'bloque__bajada' }, 'Dos ejercicios en dos horas: uno con diagrama de flujo y código, otro solo código. Ciclos con corte en cero o con N datos, contadores, acumuladores, porcentajes, máximos, funciones "con tipo" y "sin tipo" y vectores.'),
      lista(grupo(1))),
    h('section', { class: 'bloque', id: 'segundo', dataset: { parcial: 2 } },
      h('h2', { class: 'bloque__titulo' }, 'Segundo parcial'),
      h('p', { class: 'bloque__bajada' }, 'Un ejercicio de matrices o arreglos de registros y otro de archivos (binarios casi siempre): crear, recorrer, buscar, modificar y dar de baja.'),
      lista(grupo(2)))));
  const ancla = consulta.get('s');
  if (ancla) requestAnimationFrame(() => document.getElementById(ancla)?.scrollIntoView());
}

export function vistaExamen(raiz, { id, consulta }) {
  const e = examenPorId(id);
  if (!e) { raiz.append(h('p', { class: 'vacio' }, 'No encontré ese parcial. Volvé a la lista de parciales resueltos.')); return; }
  document.title = `${e.nombre} · Programando Ando`;
  raiz.append(h('div', { class: 'pagina', dataset: { parcial: e.parcial } },
    h('p', { class: 'modulo__contexto' }, h('a', { href: '#/examenes' }, 'Parciales resueltos')),
    h('h1', { class: 'pagina__titulo' }, e.nombre),
    e.detalle && h('p', { class: 'pagina__bajada' }, e.detalle),
    e.items.map((it) => itemExamen(it, { abierto: consulta.get('i') === it.n }))));
  const i = consulta.get('i');
  if (i) requestAnimationFrame(() => document.getElementById(`item-${i}`)?.scrollIntoView());
}
