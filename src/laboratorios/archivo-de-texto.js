const r = String.raw;

// El archivo es una cadena; el puntero de posición avanza con cada readline().
export default {
  resumen: r`Un archivo de texto es una sucesión de caracteres, y las líneas se separan con ~'\n'~ (acá se ve como ↵). Leé línea por línea, escribí en modo ~'w'~ o agregá en modo ~'a'~ y mirá qué le pasa al contenido y al puntero de posición.`,
  observa: [
    r`~readline()~ devuelve la línea **con** su ~'\n'~ final: por eso se usa ~strip()~ antes de ~split(';')~.`,
    r`Al llegar al final, ~readline()~ devuelve ~''~ (cadena vacía): es la señal de fin de archivo.`,
    r`Abrir en ~'w'~ borra todo lo que había. ~'a'~ escribe al final sin tocar lo anterior.`,
  ],
  montar(m) {
    let contenido = 'Ana;8\nBeto;6\nCarla;10\n', pos = 0, ultima = null;
    const zona = m.h('div', { class: 'archivo-texto', 'aria-label': 'Contenido del archivo, carácter por carácter' });
    const consola = m.h('pre', { class: 'consola', 'aria-live': 'polite' });
    const linea = m.h('input', { class: 'campo__entrada', id: 'at-linea', value: 'Diego;7', autocomplete: 'off', spellcheck: 'false' });
    const pintar = () => {
      // Después de cada '\n' va un corte de renglón, así el archivo se ve en líneas como en un editor.
      zona.replaceChildren(...[...contenido].flatMap((ch, i) => [m.h('span', {
        class: ['archivo-texto__c', ch === '\n' && 'archivo-texto__c--fin', i === pos && 'es-puntero', ultima && i >= ultima[0] && i < ultima[1] && 'es-leida'],
      }, ch === '\n' ? '↵' : ch === ' ' ? '␣' : ch), ch === '\n' && m.h('span', { class: 'archivo-texto__salto' })].filter(Boolean)), m.h('span', { class: ['archivo-texto__c', 'archivo-texto__eof', pos >= contenido.length && 'es-puntero'] }, 'EOF'));
      m.leer(m.dato('Tamaño', `${new TextEncoder().encode(contenido).length} bytes`), m.dato('Líneas', (contenido.match(/\n/g) || []).length), m.dato('m.tell()', pos));
    };
    const salida = (txt) => { consola.textContent = txt; };
    const leerLinea = () => {
      const fin = contenido.indexOf('\n', pos);
      const hasta = fin === -1 ? contenido.length : fin + 1;
      const l = contenido.slice(pos, hasta);
      ultima = [pos, hasta];
      pos = hasta;
      if (!l) salida(">>> m.readline()\n''\n# cadena vacía: se terminó el archivo");
      else {
        const limpia = l.replace(/\n$/, '');
        salida(`>>> linea = m.readline()\n${JSON.stringify(l).replace(/^"|"$/g, "'")}\n>>> linea.strip().split(';')\n[${limpia.split(';').map((x) => `'${x}'`).join(', ')}]`);
      }
      pintar();
    };
    m.vista.append(m.h('div', { class: 'viz' }, zona, consola));
    m.panel.append(
      m.h('div', { class: 'lab__botones' },
        m.boton("open('notas.txt', 'r')", () => { pos = 0; ultima = null; salida(">>> m = open('notas.txt', 'r')\n# el puntero queda al principio"); pintar(); }, { variante: 'fantasma' }),
        m.boton('m.readline()', leerLinea, { variante: 'primario' })),
      m.h('div', { class: 'campo' }, m.h('label', { class: 'campo__etiqueta', for: 'at-linea' }, 'Línea a escribir'), linea),
      m.h('div', { class: 'lab__botones' },
        m.boton("Escribir con 'w'", () => { contenido = `${linea.value}\n`; pos = contenido.length; ultima = null; salida(`>>> m = open('notas.txt', 'w')   # ¡vacía el archivo!\n>>> m.write('${linea.value}\\n')`); pintar(); }),
        m.boton("Agregar con 'a'", () => { contenido += `${linea.value}\n`; pos = contenido.length; ultima = null; salida(`>>> m = open('notas.txt', 'a')\n>>> m.write('${linea.value}\\n')`); pintar(); }),
        m.boton('Volver al ejemplo', () => { contenido = 'Ana;8\nBeto;6\nCarla;10\n'; pos = 0; ultima = null; salida(''); pintar(); }, { variante: 'fantasma', icono: 'reiniciar' })),
      m.codigo({
        python: ["m = open('notas.txt', 'r')", 'for linea in m:', "    nombre, nota = linea.strip().split(';')", '    print(nombre, int(nota))', 'm.close()'],
        c: ['FILE *m = fopen("notas.txt", "r");', 'while (fscanf(m, "%29[^;];%d\\n", nombre, &nota) == 2) {', '    printf("%s %d\\n", nombre, nota);', '}', 'fclose(m);'],
      }));
    pintar();
  },
};
