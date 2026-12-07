import { pasoAPaso, azar } from './comun.js';

const r = String.raw;

// Cada algoritmo genera la lista de estados: el vector, las posiciones comparadas y las que ya quedaron fijas.
export const ALGORITMOS = {
  seleccion: {
    titulo: 'Selección',
    pasos(v0) {
      const v = [...v0], p = [], n = v.length;
      let cmp = 0, inter = 0;
      for (let i = 0; i < n - 1; i++) {
        for (let j = i + 1; j < n; j++) {
          cmp++;
          if (v[i] > v[j]) { [v[i], v[j]] = [v[j], v[i]]; inter++; }
          p.push({ v: [...v], comp: [i, j], fijos: i, cmp, inter });
        }
      }
      p.push({ v: [...v], comp: [], fijos: n, cmp, inter });
      return p;
    },
    python: ['for i in range(n - 1):', '    for j in range(i + 1, n):', '        if v[i] > v[j]:', '            v[i], v[j] = v[j], v[i]'],
    c: ['for (i = 0; i < n - 1; i++)', '    for (j = i + 1; j < n; j++)', '        if (v[i] > v[j]) {', '            aux = v[i]; v[i] = v[j]; v[j] = aux;', '        }'],
  },
  burbuja: {
    titulo: 'Burbuja',
    pasos(v0) {
      const v = [...v0], p = [], n = v.length;
      let cmp = 0, inter = 0, i = 0, ordenado = false;
      while (i < n - 1 && !ordenado) {
        ordenado = true;
        for (let j = 0; j < n - 1 - i; j++) {
          cmp++;
          if (v[j] > v[j + 1]) { [v[j], v[j + 1]] = [v[j + 1], v[j]]; inter++; ordenado = false; }
          p.push({ v: [...v], comp: [j, j + 1], finales: i, cmp, inter });
        }
        i++;
      }
      p.push({ v: [...v], comp: [], fijos: n, cmp, inter });
      return p;
    },
    python: ['ordenado = False', 'i = 0', 'while i < n - 1 and not ordenado:', '    ordenado = True', '    for j in range(n - 1 - i):', '        if v[j] > v[j + 1]:', '            v[j], v[j + 1] = v[j + 1], v[j]', '            ordenado = False', '    i += 1'],
    c: ['while (i < n - 1 && !ordenado) {', '    ordenado = 1;', '    for (j = 0; j < n - 1 - i; j++)', '        if (v[j] > v[j + 1]) {', '            aux = v[j]; v[j] = v[j + 1]; v[j + 1] = aux;', '            ordenado = 0;', '        }', '    i++;', '}'],
  },
  insercion: {
    titulo: 'Inserción',
    pasos(v0) {
      const v = [...v0], p = [], n = v.length;
      let cmp = 0, inter = 0;
      for (let i = 1; i < n; i++) {
        const x = v[i];
        let j = i - 1;
        while (j >= 0) {
          cmp++;
          if (v[j] <= x) { p.push({ v: [...v], comp: [j, j + 1], orden: i, cmp, inter }); break; }
          v[j + 1] = v[j];
          v[j] = x;
          inter++;
          p.push({ v: [...v], comp: [j, j + 1], orden: i, cmp, inter });
          j--;
        }
      }
      p.push({ v: [...v], comp: [], fijos: n, cmp, inter });
      return p;
    },
    python: ['for i in range(1, n):', '    x = v[i]', '    j = i - 1', '    while j >= 0 and v[j] > x:', '        v[j + 1] = v[j]', '        j -= 1', '    v[j + 1] = x'],
    c: ['for (i = 1; i < n; i++) {', '    x = v[i];', '    j = i - 1;', '    while (j >= 0 && v[j] > x) {', '        v[j + 1] = v[j];', '        j--;', '    }', '    v[j + 1] = x;', '}'],
  },
};

const DATOS = {
  azar: (n) => Array.from({ length: n }, () => azar(5, 100)),
  casi: (n) => { const v = Array.from({ length: n }, (_, i) => 5 + Math.round((i * 95) / (n - 1))); for (let k = 0; k < 2; k++) { const i = azar(0, n - 2); [v[i], v[i + 1]] = [v[i + 1], v[i]]; } return v; },
  invertido: (n) => Array.from({ length: n }, (_, i) => 100 - Math.round((i * 95) / (n - 1))),
};

export default {
  ancho: true,
  resumen: r`Los tres métodos simples sobre los mismos datos. En amarillo, las dos posiciones que se están comparando; en verde, lo que ya quedó en su lugar. Probá con datos al azar, casi ordenados o al revés.`,
  observa: [
    r`Selección hace **siempre** n(n − 1)/2 comparaciones, estén como estén los datos.`,
    r`Con datos casi ordenados, burbuja (con bandera) e inserción terminan enseguida: su mejor caso es ~O(n)~.`,
    r`Con datos al revés, los tres hacen el máximo trabajo: es el peor caso, ~O(n²)~.`,
  ],
  montar(m) {
    let n = 16, clave = 'seleccion', datos = DATOS.azar(n), pasos = [];
    const barras = m.h('div', { class: 'barras', 'aria-hidden': 'true' });
    const codigo = m.h('div', {});
    const player = pasoAPaso(m, {
      total: 1,
      intervalo: 120,
      dibujar: (k) => {
        const p = k === 0 ? { v: datos, comp: [], cmp: 0, inter: 0 } : pasos[k - 1];
        const fija = (i) => (p.fijos !== undefined && (p.fijos === n || i < p.fijos)) || (p.finales !== undefined && i >= n - p.finales);
        barras.replaceChildren(...p.v.map((x, i) => m.h('span', { class: [p.comp.includes(i) && 'es-comparada', fija(i) && 'es-final'], style: { height: `${x}%` } })));
        m.leer(m.dato('Comparaciones', p.cmp), m.dato('Intercambios (o corrimientos)', p.inter), m.dato('Vector', `[${p.v.join(', ')}]`));
      },
    });
    const calcular = () => {
      const a = ALGORITMOS[clave];
      pasos = a.pasos(datos);
      codigo.replaceChildren(m.codigo({ python: a.python, c: a.c }));
      player.reiniciar(pasos.length + 1);
    };
    let tipo = 'azar';
    m.vista.append(m.h('div', { class: 'viz' }, barras, player, codigo));
    m.panel.append(
      m.selector({ etiqueta: 'Algoritmo', opciones: Object.entries(ALGORITMOS).map(([k, a]) => [k, a.titulo]), valor: clave, alCambiar: (k) => { clave = k; calcular(); } }),
      m.selector({ etiqueta: 'Datos', opciones: [['azar', 'Al azar'], ['casi', 'Casi ordenados'], ['invertido', 'Al revés']], valor: tipo, alCambiar: (t) => { tipo = t; datos = DATOS[t](n); calcular(); } }),
      m.boton('Otros datos', () => { datos = DATOS[tipo](n); calcular(); }, { variante: 'fantasma', icono: 'reiniciar' }));
    calcular();
    return player.detener;
  },
};
