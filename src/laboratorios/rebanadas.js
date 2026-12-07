const r = String.raw;

// Índices que toma s[desde:hasta:paso] con las reglas de Python (vacíos, negativos y fuera de rango).
export function indicesRebanada(n, desde, hasta, paso) {
  if (paso === 0) throw new Error('El paso no puede ser 0 (ValueError)');
  const norm = (x, def, min, max) => {
    if (x === null) return def;
    if (x < 0) x += n;
    return Math.max(min, Math.min(max, x));
  };
  const a = paso > 0 ? norm(desde, 0, 0, n) : norm(desde, n - 1, -1, n - 1);
  const b = paso > 0 ? norm(hasta, n, 0, n) : norm(hasta, -1, -1, n - 1);
  const v = [];
  for (let i = a; paso > 0 ? i < b : i > b; i += paso) v.push(i);
  return v;
}

const leerNum = (s) => (s.trim() === '' ? null : Number.isInteger(+s) ? +s : NaN);

export default {
  resumen: r`Escribí una cadena y los tres valores de la rebanada ~s[desde:hasta:paso]~ (cualquiera puede quedar vacío). Arriba de cada letra está su índice positivo y abajo el negativo.`,
  observa: [
    r`Igual que en ~range~, el *hasta* no se incluye: ~s[0:4]~ son 4 caracteres.`,
    r`Un índice negativo cuenta desde el final: ~s[-1]~ es el último. ~s[-3:]~ son los tres últimos.`,
    r`Las rebanadas nunca dan ~IndexError~: si el índice se pasa del largo, se recorta. ~s[::-1]~ da la cadena al revés.`,
  ],
  montar(m) {
    let s = 'Algoritmos';
    const campos = {};
    const entrada = (clave, etiqueta, valor) => {
      const id = `reb-${clave}`;
      campos[clave] = m.h('input', { class: 'campo__entrada', id, value: valor, autocomplete: 'off', spellcheck: 'false', inputmode: clave === 's' ? 'text' : 'numeric' });
      campos[clave].addEventListener('input', pintar);
      return m.h('div', { class: 'campo' }, m.h('label', { class: 'campo__etiqueta', for: id }, etiqueta), campos[clave]);
    };
    const zona = m.h('div', { class: 'viz' });
    m.vista.append(zona);
    m.panel.append(entrada('s', 'Cadena s', s), m.h('div', { class: 'rebanada__campos' }, entrada('a', 'desde', '0'), entrada('b', 'hasta', '4'), entrada('p', 'paso', '')),
      m.h('div', { class: 'lab__botones' }, [['0', '4', ''], ['4', '', ''], ['-3', '', ''], ['', '', '2'], ['', '', '-1']].map(([a, b, p]) =>
        m.boton(`s[${a}:${b}${p ? `:${p}` : ''}]`, () => { campos.a.value = a; campos.b.value = b; campos.p.value = p; pintar(); }, { variante: 'fantasma' }))));

    function pintar() {
      s = campos.s.value;
      const a = leerNum(campos.a.value), b = leerNum(campos.b.value), p = leerNum(campos.p.value) ?? 1;
      const expr = `s[${campos.a.value.trim()}:${campos.b.value.trim()}${campos.p.value.trim() ? `:${campos.p.value.trim()}` : ''}]`;
      if ([a, b, p].some(Number.isNaN)) { m.leer(m.dato('Error', 'los índices tienen que ser enteros')); return; }
      let elegidos;
      try { elegidos = indicesRebanada(s.length, a, b, p); } catch (e) { m.leer(m.dato('Error', e.message)); return; }
      const orden = new Map(elegidos.map((i, k) => [i, k + 1]));
      zona.replaceChildren(
        m.h('div', { class: 'celdas' }, [...s].map((ch, i) => m.h('div', { class: ['celda', orden.has(i) && 'celda--activa'] },
          m.h('span', { class: 'celda__i' }, String(i)),
          m.h('span', { class: 'celda__v' }, ch === ' ' ? '␣' : ch),
          m.h('span', { class: 'celda__i celda__i--abajo' }, String(i - s.length)),
          orden.has(i) && m.h('span', { class: 'celda__orden' }, `${orden.get(i)}º`)))),
        m.codigo({ python: [`s = '${s}'`, `print(${expr})`], c: [
          `char s[] = "${s}";`,
          `/* C no tiene rebanadas: se recorren los índices ${elegidos.length ? elegidos.join(', ') : '(ninguno)'} */`,
          ...(p > 0 && elegidos.length ? [`for (i = ${elegidos[0]}; i < ${elegidos.at(-1) + 1}; i += ${p}) putchar(s[i]);`] : p < 0 && elegidos.length ? [`for (i = ${elegidos[0]}; i > ${elegidos.at(-1) - 1}; i -= ${-p}) putchar(s[i]);`] : [])] }));
      const res = elegidos.map((i) => s[i]).join('');
      m.leer(m.dato('Resultado', `'${res}'`), m.dato('Largo del resultado', res.length), m.dato('len(s)', s.length));
    }
    pintar();
  },
};
