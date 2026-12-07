import { h } from '../ui/atomos/h.js';
import { texto } from '../ui/atomos/texto.js';
import { codigoDual, lenguajeActual } from '../ui/atomos/codigo.js';
import { boton } from '../ui/atomos/controles.js';
import { JUEGOS, cargarJuego } from '../juegos/indice.js';
import { progreso } from '../nucleo/almacen.js';

const parcial = { 1: 'Primer parcial', 2: 'Segundo parcial', final: 'Toda la materia' };

export function vistaJuegos(raiz, _p, { almacen }) {
  document.title = 'Juegos · Programando Ando';
  const mejores = almacen.leer().juegos || {};
  raiz.append(h('div', { class: 'pagina' },
    h('header', { class: 'pagina__cabecera' },
      h('h1', { class: 'pagina__titulo' }, 'Juegos'),
      h('p', { class: 'pagina__bajada' }, 'Práctica rápida para que leer código, elegir la figura del diagrama o calcular el orden de un algoritmo salga sin pensar. Cada juego guarda tu mejor puntaje en este navegador.')),
    h('ul', { class: 'catalogo__lista' }, Object.entries(JUEGOS).map(([id, j]) =>
      h('li', {}, h('a', { class: 'catalogo__item', href: `#/juego/${id}`, dataset: { parcial: j.parcial === 'final' ? 3 : j.parcial } },
        h('span', { class: 'catalogo__nombre' }, j.titulo),
        h('span', { class: 'catalogo__tps' }, `${parcial[j.parcial]}. ${j.resumen}`),
        mejores[id] && h('span', { class: 'chip chip--eje' }, `mejor: ${mejores[id]}`)))))));
}

export function vistaJuego(raiz, { id }, { almacen }) {
  let limpiar = null, vivo = true;
  cargarJuego(id).then((juego) => {
    if (!vivo) return;
    if (!juego) { raiz.append(h('p', { class: 'vacio' }, 'Ese juego no existe. Elegí uno de la lista.')); return; }
    document.title = `${juego.titulo} · Programando Ando`;
    const area = h('div', { class: 'juego__area' });
    const empezar = () => {
      limpiar?.();
      area.replaceChildren();
      limpiar = juego.montar({
        area, h, texto, boton, codigo: codigoDual, lenguaje: lenguajeActual,
        terminar(puntaje, mensaje) {
          limpiar?.(); limpiar = null;
          const antes = almacen.leer().juegos?.[id] || 0;
          progreso.puntaje(almacen, id, puntaje);
          globalThis.gcEvento?.('juego', id);
          area.replaceChildren(h('div', { class: 'juego__fin', role: 'status' },
            h('p', { class: 'juego__puntaje' }, `${puntaje} puntos`),
            h('p', {}, mensaje, puntaje > antes ? ' Es tu mejor puntaje.' : ` Tu mejor puntaje es ${antes}.`),
            boton('Jugar otra vez', empezar, { variante: 'primario', icono: 'reiniciar' })));
        },
      }) || null;
    };
    raiz.append(h('div', { class: 'pagina juego', dataset: { parcial: juego.parcial === 'final' ? 3 : juego.parcial } },
      h('p', { class: 'modulo__contexto' }, h('a', { href: '#/juegos' }, 'Juegos')),
      h('h1', { class: 'pagina__titulo' }, juego.titulo),
      h('p', { class: 'pagina__bajada' }, juego.resumen),
      area));
    empezar();
  });
  return () => { vivo = false; limpiar?.(); };
}
