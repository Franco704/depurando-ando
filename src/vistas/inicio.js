import { h, svg, ICONOS } from '../ui/atomos/h.js';
import { filaModulo } from '../ui/moleculas/moleculas.js';
import { trazador } from '../ui/organismos/trazador.js';
import { PARCIALES, MODULOS, modulosDe } from '../temario/indice.js';
import { EXAMENES } from '../examenes/examenes.js';
import { PROGRAMAS } from '../programas/indice.js';
import { OTRAS_GUIAS } from '../estudio/otras-guias.js';

const enlaceBoton = (href, texto, variante = 'primario', icono = null) =>
  h('a', { class: `boton boton--${variante}`, href }, icono && svg(ICONOS[icono], { tam: 18 }), h('span', {}, texto));

// Portada: un programa real que se ejecuta solo. La figura que corre se marca con resaltador
// y la prueba de escritorio se va llenando al lado, como se hace a mano en el parcial.
function portada(s) {
  const t = trazador(PROGRAMAS['mayor-hasta-cero'], { compacto: true, editable: false, auto: true, alTerminar: () => setTimeout(() => t.isConnected && t.reproducir(), 2600) });
  const raiz = h('section', { class: 'portada', 'aria-labelledby': 'portada-titulo' },
    h('div', { class: 'portada__texto' },
      h('h1', { class: 'portada__titulo', id: 'portada-titulo' }, 'Algoritmos y Estructuras de Datos'),
      h('p', { class: 'portada__bajada' }, 'Del enunciado al diagrama, del diagrama al código y del código a la prueba de escritorio. Teoría de la cátedra, programas que se ejecutan paso a paso en Python y en C, laboratorios, juegos y los parciales resueltos.'),
      h('div', { class: 'portada__acciones' },
        enlaceBoton(`#/modulo/${(MODULOS.find((m) => !s.leidos[m.id]) || MODULOS[0]).id}`, s.leidos.m01 ? 'Seguir donde dejé' : 'Empezar por el principio', 'primario'),
        enlaceBoton('#/laboratorio/prueba-de-escritorio', 'Probar la prueba de escritorio', 'secundario', 'lab'))),
    h('figure', { class: 'portada__escena', style: { margin: 0 } },
      t,
      h('figcaption', { class: 'portada__pie' }, 'Se leen 7, 12, 4 y 0: el programa cuenta los números y se queda con el mayor. Cada figura que se ejecuta se marca en amarillo.')));
  raiz.destruir = t.destruir;
  return raiz;
}

export function vistaInicio(raiz, _params, { almacen }) {
  const s = almacen.leer();
  const hero = portada(s);
  raiz.append(hero, cuerpo(s), parciales(), agradecimiento(), otrasGuias());
  return () => hero.destruir();
}

function cuerpo(s) {
  return h('div', { class: 'inicio__parciales' },
    PARCIALES.map((p) => {
      const mods = modulosDe(p.n);
      return h('section', { class: 'parcial', dataset: { parcial: p.n }, 'aria-labelledby': `parcial-${p.n}` },
        h('header', { class: 'parcial__cabecera' },
          h('p', { class: 'parcial__tema' }, p.tema),
          h('h2', { class: 'parcial__titulo', id: `parcial-${p.n}` }, p.titulo),
          h('p', { class: 'parcial__descripcion' }, p.descripcion),
          p.n < 3 && h('div', { class: 'parcial__acciones' },
            enlaceBoton(`#/simulacro/${p.n}`, 'Simulacro de preguntas', 'secundario'),
            enlaceBoton(`#/examenes?s=${p.n === 1 ? 'primero' : 'segundo'}`, 'Parciales resueltos', 'fantasma'))),
        h('div', { class: 'parcial__ruta' }, mods.map((m) => filaModulo(m, { leido: s.leidos[m.id] }))));
    }));
}

// Los parciales tomados, para ir directo a practicar con el formato real
function parciales() {
  const n = EXAMENES.reduce((a, e) => a + e.items.length, 0);
  return h('section', { class: 'bloque inicio__examenes' },
    h('h2', { class: 'bloque__titulo' }, 'Parciales tomados, resueltos'),
    h('p', { class: 'bloque__bajada' }, `${EXAMENES.length} parciales y recuperatorios de 2018 a 2024 con ${n} ejercicios, cada uno con su análisis, el diagrama de flujo cuando lo piden y el código en Python y en C. Todo el código se compiló y se probó con datos.`),
    h('div', { class: 'parcial__acciones' }, enlaceBoton('#/examenes', 'Ver los parciales resueltos', 'secundario', 'examen')));
}

const agradecimiento = () =>
  h('section', { class: 'gracias', 'aria-labelledby': 'gracias' },
    h('h2', { class: 'gracias__titulo', id: 'gracias' }, 'Gracias'),
    h('p', { class: 'gracias__texto' },
      'A ', h('strong', {}, 'Anita Aramayo'), ', por conseguir todo el material de esta guía: las fichas de clase, las unidades de la cátedra y las fotos de los parciales. Sin ese trabajo no habría teoría, ni parciales resueltos, ni simulacros.'),
    h('p', { class: 'gracias__texto' },
      'A la cátedra de Algoritmos y Estructuras de Datos de la UTN-FRT, por las unidades de comprensión de problemas y diseño de algoritmos y por los parciales de los que salen los ejercicios resueltos.'),
    h('p', { class: 'gracias__texto' },
      'A ', h('strong', {}, 'Valerio Frittelli'), ', autor de las fichas de clase en Python que la cátedra usa como teoría: casi todos los ejemplos de esta guía siguen su forma de explicar.'),
  );

const otrasGuias = () =>
  h('section', { class: 'otras-guias', 'aria-labelledby': 'otras-guias' },
    h('h2', { class: 'bloque__titulo', id: 'otras-guias' }, 'También probá'),
    OTRAS_GUIAS.map(({ anio, guias }) => [
      h('h3', { class: 'otras-guias__anio' }, anio),
      h('ul', { class: 'otras-guias__lista' }, guias.map(([nombre, materia, slug]) =>
        h('li', { class: 'otras-guias__item' },
          h('a', { class: 'otras-guias__sitio', href: `https://franco704.github.io/${slug}/`, target: '_blank', rel: 'noopener' },
            h('strong', {}, nombre), h('span', {}, materia)),
          h('a', { class: 'otras-guias__repo', href: `https://github.com/Franco704/${slug}`, target: '_blank', rel: 'noopener', 'aria-label': `Repositorio de ${nombre}` }, 'repositorio')))),
    ]));
