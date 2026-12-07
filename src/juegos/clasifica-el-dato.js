import { barajar } from './indice.js';
import { CLASES, PROBLEMAS } from '../laboratorios/diccionario.js';

// Los elementos de los enunciados del laboratorio de diccionarios, de a uno y mezclados.
export default {
  montar(j) {
    const rondas = barajar(PROBLEMAS.flatMap((p) => p.items.map(([texto, ok, por]) => ({ texto, ok, por, enunciado: p.enunciado })))).slice(0, 12);
    let k = 0, puntos = 0;
    const tarjeta = j.h('div', { class: 'juego__tarjeta' });
    const aviso = j.h('p', { class: 'juego__aviso', 'aria-live': 'polite' });
    const mostrar = () => {
      if (k === rondas.length) { j.terminar(puntos * 10, `Clasificaste bien ${puntos} de ${rondas.length} elementos.`); return; }
      const it = rondas[k];
      const responder = (v) => {
        if (v === it.ok) { puntos++; aviso.classList.remove('juego__aviso--mal'); aviso.textContent = `Bien. ${it.por}`; }
        else { aviso.classList.add('juego__aviso--mal'); aviso.textContent = `Era ${CLASES.find(([c]) => c === it.ok)[1].toLowerCase()}. ${it.por}`; }
        k++;
        mostrar();
      };
      tarjeta.replaceChildren(
        j.h('p', { class: 'juego__reloj' }, `${k + 1} de ${rondas.length} · ${puntos} bien`),
        j.h('p', { class: 'diccionario__enunciado' }, it.enunciado),
        j.h('p', { class: 'juego__consigna' }, j.h('strong', {}, it.texto)),
        j.h('div', { class: 'juego__opciones' }, CLASES.filter(([v]) => v).map(([v, t]) => j.h('button', { type: 'button', class: 'juego__opcion', onclick: () => responder(v) }, t))));
    };
    j.area.append(tarjeta, aviso);
    mostrar();
  },
};
