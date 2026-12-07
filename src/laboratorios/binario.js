const r = String.raw;

// Un byte con sus 8 bits encendibles; el valor decimal, el carácter ASCII y las divisiones sucesivas por 2.
export default {
  resumen: r`Un byte son 8 bits. Tocá cada bit para encenderlo o apagarlo, o escribí un número de 0 a 255: mirá su valor en binario, la suma de potencias de 2 y el carácter que representa en ASCII.`,
  observa: [
    r`Cada bit vale el doble que el de su derecha: 1, 2, 4, 8… 128. Con los 8 encendidos se llega a 255 = 2⁸ − 1.`,
    r`Pasar de decimal a binario es dividir por 2 y leer los restos de abajo hacia arriba: es lo mismo que ~n % 2~ y ~n // 2~.`,
    r`Las letras también son números: ~'A'~ es 65 y ~'a'~ es 97. Por eso ~'Z' < 'a'~ es verdadero.`,
  ],
  montar(m) {
    let n = 45;
    const bits = [128, 64, 32, 16, 8, 4, 2, 1].map((p) => m.h('button', {
      type: 'button', class: 'bit', 'aria-label': `bit de valor ${p}`,
      onclick: () => { n ^= p; pintar(); },
    }));
    const pesos = [128, 64, 32, 16, 8, 4, 2, 1].map((p) => m.h('span', { class: 'bit__peso' }, String(p)));
    const suma = m.h('p', { class: 'binario__suma' });
    const divisiones = m.h('pre', { class: 'consola binario__div', 'aria-label': 'Divisiones sucesivas por 2' });
    const campo = m.h('input', { class: 'campo__entrada', type: 'number', min: 0, max: 255, value: n, inputmode: 'numeric', id: 'binario-n' });
    campo.addEventListener('input', () => {
      const v = Math.trunc(+campo.value);
      if (Number.isFinite(v) && v >= 0 && v <= 255) { n = v; pintar(false); }
    });
    m.vista.append(m.h('div', { class: 'viz' },
      m.h('div', { class: 'binario' }, m.h('div', { class: 'binario__fila' }, pesos), m.h('div', { class: 'binario__fila' }, bits)),
      suma, divisiones));
    m.panel.append(
      m.h('div', { class: 'campo' }, m.h('label', { class: 'campo__etiqueta', for: 'binario-n' }, 'Número decimal (0 a 255)'), campo),
      m.h('div', { class: 'lab__botones' },
        m.boton('Todo en 0', () => { n = 0; pintar(); }, { variante: 'fantasma' }),
        m.boton('Todo en 1', () => { n = 255; pintar(); }, { variante: 'fantasma' }),
        m.boton("'A'", () => { n = 65; pintar(); }, { variante: 'fantasma' }),
        m.boton("'a'", () => { n = 97; pintar(); }, { variante: 'fantasma' })));

    function pintar(actualizarCampo = true) {
      const b = n.toString(2).padStart(8, '0');
      bits.forEach((el, i) => { el.textContent = b[i]; el.setAttribute('aria-pressed', String(b[i] === '1')); });
      const partes = [128, 64, 32, 16, 8, 4, 2, 1].filter((p) => n & p);
      suma.textContent = `${b} = ${partes.length ? partes.join(' + ') : '0'} = ${n}`;
      const lineas = [];
      for (let x = n; x > 0; x = Math.floor(x / 2)) lineas.push(`${String(x).padStart(3)} // 2 = ${String(Math.floor(x / 2)).padStart(3)}   resto ${x % 2}`);
      divisiones.textContent = n ? `${lineas.join('\n')}\nRestos de abajo hacia arriba: ${n.toString(2)}` : '0 en binario es 0';
      if (actualizarCampo) campo.value = n;
      const car = n >= 32 && n < 127 ? `'${String.fromCharCode(n)}'` : 'no imprimible';
      m.leer(m.dato('Decimal', n), m.dato('Binario', b), m.dato('Hexadecimal', n.toString(16).toUpperCase().padStart(2, '0')), m.dato('Carácter ASCII', car), m.dato('En Python', `chr(${n}) / ord(…)`));
    }
    pintar();
  },
};
