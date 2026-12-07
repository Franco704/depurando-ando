// Ronda relámpago compartida: un minuto, una consigna por vez, botones de respuesta y explicación al errar.
// banco: [{ consigna: Node, ok, por }]; opciones: [[valor, etiqueta]].
export function relampago(j, { banco, opciones, pregunta, unidad }) {
  let k = 0, puntos = 0;
  const fin = Date.now() + 60000;
  const reloj = j.h('p', { class: 'juego__reloj' });
  const vista = j.h('div', { class: 'juego__consigna', 'aria-live': 'polite' });
  const aviso = j.h('div', { class: 'juego__aviso', 'aria-live': 'polite' });
  const mostrar = () => vista.replaceChildren(banco[k % banco.length].consigna());
  const responder = (v) => {
    const it = banco[k % banco.length];
    if (v === it.ok) { puntos++; aviso.replaceChildren(); aviso.classList.remove('juego__aviso--mal'); }
    else {
      aviso.classList.add('juego__aviso--mal');
      aviso.replaceChildren(j.h('strong', {}, `Era ${opciones.find(([o]) => o === it.ok)[1]}. `), j.texto(it.por));
    }
    k++;
    mostrar();
  };
  j.area.append(j.h('div', { class: 'juego__tarjeta' }, reloj, j.h('p', { class: 'lab__pista' }, pregunta), vista),
    j.h('div', { class: 'juego__opciones' }, opciones.map(([v, t]) => j.h('button', { type: 'button', class: 'juego__opcion', onclick: () => responder(v) }, t))),
    aviso);
  mostrar();
  const tic = setInterval(() => {
    const s = Math.max(0, Math.ceil((fin - Date.now()) / 1000));
    reloj.textContent = `Quedan ${s} s · ${puntos} de ${k}`;
    if (!s) { clearInterval(tic); j.terminar(puntos * 10, `Respondiste bien ${puntos} de ${k} ${unidad}.`); }
  }, 250);
  return () => clearInterval(tic);
}
