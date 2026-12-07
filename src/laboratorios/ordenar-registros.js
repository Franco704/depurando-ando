import { pasoAPaso } from './comun.js';

const r = String.raw;

const INVENTARIO = [
  { codigo: 104, descripcion: 'Tijera', precio: 3200 },
  { codigo: 101, descripcion: 'Lapicera', precio: 850 },
  { codigo: 107, descripcion: 'Cuaderno', precio: 4100 },
  { codigo: 102, descripcion: 'Regla', precio: 1200 },
  { codigo: 106, descripcion: 'Goma', precio: 400 },
  { codigo: 103, descripcion: 'Abrochadora', precio: 6900 },
];
const CAMPOS = ['codigo', 'descripcion', 'precio'];

// Selección directa como en la cátedra: compara v[i] con cada v[j] siguiente e intercambia si están desordenados.
// Con completo = false intercambia solo el campo (el error que rompe los registros).
export function pasosOrden(v0, campo, completo) {
  const v = v0.map((x) => ({ ...x }));
  const pasos = [{ v: v.map((x) => ({ ...x })), i: -1, j: -1, nota: 'Inventario sin ordenar' }];
  const mayor = (a, b) => (typeof a === 'string' ? a.localeCompare(b) > 0 : a > b);
  for (let i = 0; i < v.length - 1; i++) {
    for (let j = i + 1; j < v.length; j++) {
      const cambia = mayor(v[i][campo], v[j][campo]);
      if (cambia) {
        if (completo) [v[i], v[j]] = [v[j], v[i]];
        else [v[i][campo], v[j][campo]] = [v[j][campo], v[i][campo]];
      }
      pasos.push({ v: v.map((x) => ({ ...x })), i, j, cambio: cambia, nota: `¿v[${i}].${campo} > v[${j}].${campo}? ${cambia ? `Sí: se intercambia${completo ? 'n los registros' : ' solo el campo'}` : 'No'}` });
    }
  }
  return pasos;
}

export default {
  ancho: true,
  resumen: r`Un arreglo de registros de productos. Elegí el campo por el que ordenar y mirá cómo el método de selección compara ese campo pero mueve **el registro entero**. Probá también la versión equivocada.`,
  observa: [
    r`Se compara ~v[i].descripcion~ con ~v[j].descripcion~, pero se intercambian ~v[i]~ y ~v[j]~ completos.`,
    r`Con "intercambiar solo el campo", los precios terminan ordenados… y asignados a otros productos: la Goma pasa a costar lo que costaba otra cosa.`,
    r`Las cadenas se comparan en orden alfabético: en C con ~strcmp~, en Python con ~>~ directamente.`,
  ],
  montar(m) {
    let campo = 'descripcion', completo = true, pasos = [];
    const tabla = m.h('div', {});
    const nota = m.h('p', { class: 'lab__pista', 'aria-live': 'polite' });
    const codigo = m.h('div', {});
    const player = pasoAPaso(m, {
      total: 1,
      intervalo: 600,
      dibujar: (k) => {
        const p = pasos[k];
        if (!p) return;
        nota.textContent = p.nota;
        tabla.replaceChildren(m.h('table', { class: 'tabla-registros' },
          m.h('thead', {}, m.h('tr', {}, m.h('th', {}, 'i'), CAMPOS.map((c) => m.h('th', { scope: 'col', class: c === campo && 'es-campo' }, c)))),
          m.h('tbody', {}, p.v.map((reg, i) => {
            const original = INVENTARIO.find((x) => x.codigo === reg.codigo);
            const roto = CAMPOS.some((c) => reg[c] !== original[c]);
            return m.h('tr', { class: [(i === p.i || i === p.j) && 'es-comparada', p.cambio && (i === p.i || i === p.j) && 'es-cambiada', roto && 'es-rota'] },
              m.h('td', {}, String(i)), CAMPOS.map((c) => m.h('td', { class: c === campo && 'es-campo' }, String(reg[c]))));
          }))));
        const rotos = p.v.filter((reg) => CAMPOS.some((c) => reg[c] !== INVENTARIO.find((x) => x.codigo === reg.codigo)[c])).length;
        m.leer(m.dato('Comparaciones', Math.max(0, k)), m.dato('Registros con datos mezclados', rotos));
      },
    });
    const calcular = () => {
      pasos = pasosOrden(INVENTARIO, campo, completo);
      const cmpPy = `v[i].${campo} > v[j].${campo}`;
      const cmpC = campo === 'descripcion' ? `strcmp(v[i].descripcion, v[j].descripcion) > 0` : `v[i].${campo} > v[j].${campo}`;
      codigo.replaceChildren(m.codigo({
        python: ['for i in range(n - 1):', '    for j in range(i + 1, n):', `        if ${cmpPy}:`, completo ? '            v[i], v[j] = v[j], v[i]' : `            v[i].${campo}, v[j].${campo} = v[j].${campo}, v[i].${campo}   # ¡mal!`],
        c: ['for (i = 0; i < n - 1; i++) {', '    for (j = i + 1; j < n; j++) {', `        if (${cmpC}) {`,
          ...(completo ? ['            aux = v[i];', '            v[i] = v[j];', '            v[j] = aux;'] : [`            /* ¡mal! solo se intercambia el campo ${campo} */`]),
          '        }', '    }', '}'],
      }));
      player.reiniciar(pasos.length);
    };
    m.vista.append(m.h('div', { class: 'viz' }, tabla, nota, player, codigo));
    m.panel.append(
      m.selector({ etiqueta: 'Ordenar por', opciones: CAMPOS.map((c) => [c, c]), valor: campo, alCambiar: (v) => { campo = v; calcular(); } }),
      m.selector({ etiqueta: 'Al intercambiar', opciones: [['si', 'Registros completos'], ['no', 'Solo el campo (error)']], valor: 'si', alCambiar: (v) => { completo = v === 'si'; calcular(); } }));
    calcular();
    return player.detener;
  },
};
