// Un programa se escribe una sola vez como árbol de instrucciones y de ahí salen el código Python, el código C,
// el diagrama de flujo y la ejecución paso a paso. Las expresiones se escriben en sintaxis de Python;
// cuando C necesita otra cosa (una conversión a float, un tamaño), la instrucción trae su versión en `c`.
//
// Programa: { script?, funciones: [{ nombre, params: [[nombre, tipo]], retorna?, tipos: { var: tipo }, cuerpo }] }
// Tipos: int, float, str, bool, int[], float[]. La función 'main' es la de arranque.
// Instrucciones:
//   { t: 'leer', v, msg }                 v = int(input(msg))
//   { t: 'asig', v, e, c? }               v = e
//   { t: 'escribir', msg?, e?: [expr], fmt?: [tipo] }   print(msg, *e)
//   { t: 'si', c, si: [], no?: [] }
//   { t: 'mientras', c, cuerpo: [] }
//   { t: 'para', v, desde?, hasta, paso?, cuerpo: [] }   for v in range(desde, hasta, paso)
//   { t: 'llamar', e }                    instrucción que solo llama a una función
//   { t: 'retornar', e? }
//   { t: 'cortar' }                       break
// Cualquier instrucción admite `c` (texto C que reemplaza la expresión) y `nota` (comentario).

let siguienteId = 0;

// Asigna un id estable a cada instrucción (se usa para marcar la línea y la figura que se ejecuta).
export function preparar(prog) {
  if (prog.preparado) return prog;
  const recorrer = (lista) => lista.forEach((n) => {
    n.id = `n${++siguienteId}`;
    for (const k of ['si', 'no', 'cuerpo']) if (n[k]) recorrer(n[k]);
  });
  prog.funciones.forEach((f) => { f.id = `n${++siguienteId}`; f.fin = `n${++siguienteId}`; recorrer(f.cuerpo); });
  prog.preparado = true;
  return prog;
}

export const funcionPrincipal = (prog) => prog.funciones.find((f) => f.nombre === 'main');

// ——— Expresiones ———
// Python → C: operadores lógicos, división entera, booleanos y comillas.
export function exprC(e) {
  return String(e)
    .replace(/'([^']*)'/g, '"$1"')
    .replace(/\band\b/g, '&&').replace(/\bor\b/g, '||').replace(/\bnot\s+/g, '!')
    .replace(/\/\//g, '/').replace(/\bTrue\b/g, '1').replace(/\bFalse\b/g, '0');
}

// Python → JavaScript para evaluar. Solo el subconjunto que usan los programas de la guía.
export function exprJS(e) {
  let s = String(e)
    .replace(/\band\b/g, '&&').replace(/\bor\b/g, '||').replace(/\bnot\s+/g, '!')
    .replace(/\bTrue\b/g, 'true').replace(/\bFalse\b/g, 'false').replace(/\bNone\b/g, 'null')
    .replace(/\[([^\[\]]+)\]\s*\*\s*(\w+)/g, 'Array($2).fill($1)');
  // a // b → divEnt(a, b), con operandos simples (nombre, número, v[i] o paréntesis)
  const op = String.raw`(\w+(?:\[[^\]]+\])?|\([^()]*\))`;
  const re = new RegExp(`${op}\\s*\\/\\/\\s*${op}`);
  while (re.test(s)) s = s.replace(re, 'divEnt($1, $2)');
  return s;
}

const tipoBase = (t) => String(t).replace('[]', '');

// Formato de un valor como lo imprime Python
export function formatear(v, tipo) {
  if (typeof v === 'boolean') return v ? 'True' : 'False';
  if (v === null || v === undefined) return 'None';
  if (Array.isArray(v)) return `[${v.map((x) => (typeof x === 'string' ? `'${x}'` : formatear(x))).join(', ')}]`;
  if (typeof v === 'number') {
    if (tipo === 'float' && Number.isInteger(v)) return `${v}.0`;
    return String(v);
  }
  return String(v);
}

// ——— Python ———
const sangria = (n, lenguaje) => ' '.repeat(4 * n);

function lineasPython(lista, nivel, salida, tipos) {
  const L = (texto, id) => salida.push({ texto: sangria(nivel) + texto, id });
  if (!lista.length) L('pass');
  for (const n of lista) {
    if (n.nota) L(`# ${n.nota}`);
    switch (n.t) {
      case 'leer': {
        const t = tipoBase(tipos[n.v.split('[')[0]]);
        const conv = t === 'int' ? 'int' : t === 'float' ? 'float' : null;
        const input = `input('${n.msg || ''}')`;
        L(`${n.v} = ${conv ? `${conv}(${input})` : input}`, n.id);
        break;
      }
      case 'asig': L(`${n.v} = ${n.e}`, n.id); break;
      case 'escribir': L(`print(${[n.msg && `'${n.msg}'`, ...(n.e || [])].filter(Boolean).join(', ')})`, n.id); break;
      case 'llamar': L(n.e, n.id); break;
      case 'retornar': L(n.e ? `return ${n.e}` : 'return', n.id); break;
      case 'cortar': L('break', n.id); break;
      case 'mientras':
        L(`while ${n.c}:`, n.id);
        lineasPython(n.cuerpo, nivel + 1, salida, tipos);
        break;
      case 'para': {
        const args = [n.desde && n.desde !== '0' || n.paso ? n.desde || '0' : null, n.hasta, n.paso].filter(Boolean);
        L(`for ${n.v} in range(${args.join(', ')}):`, n.id);
        lineasPython(n.cuerpo, nivel + 1, salida, tipos);
        break;
      }
      case 'si': {
        L(`if ${n.c}:`, n.id);
        lineasPython(n.si, nivel + 1, salida, tipos);
        let resto = n.no;
        // Un "sino" que solo contiene otro "si" se escribe como elif
        while (resto?.length === 1 && resto[0].t === 'si' && !resto[0].nota) {
          L(`elif ${resto[0].c}:`, resto[0].id);
          lineasPython(resto[0].si, nivel + 1, salida, tipos);
          resto = resto[0].no;
        }
        if (resto?.length) { L('else:'); lineasPython(resto, nivel + 1, salida, tipos); }
        break;
      }
      default: throw new Error(`Instrucción desconocida: ${n.t}`);
    }
  }
}

// Devuelve [{ texto, id }]: una entrada por línea; id es la instrucción que la línea ejecuta.
export function aPython(prog) {
  preparar(prog);
  const salida = [];
  if (prog.script) {
    const main = funcionPrincipal(prog);
    lineasPython(main.cuerpo, 0, salida, main.tipos);
    return salida;
  }
  for (const f of prog.funciones) {
    salida.push({ texto: `def ${f.nombre}(${f.params.map(([p]) => p).join(', ')}):`, id: f.id });
    lineasPython(f.cuerpo, 1, salida, { ...Object.fromEntries(f.params), ...f.tipos });
    salida.push({ texto: '' });
  }
  salida.push({ texto: "if __name__ == '__main__':" }, { texto: '    main()' });
  return salida;
}

// ——— C ———
const C_TIPO = { int: 'int', float: 'float', bool: 'int', str: 'char' };
const FMT = { int: '%d', float: '%.2f', bool: '%d', str: '%s' };

function declaracion(nombre, tipo, param = false) {
  const base = C_TIPO[tipoBase(tipo)];
  if (tipo === 'str') return `char ${nombre}${param ? '[]' : '[50]'}`;
  if (tipo.endsWith('[]')) return `${base} ${nombre}${param ? '[]' : '[100]'}`;
  return `${base} ${nombre}`;
}

function lineasC(lista, nivel, salida, tipos) {
  const L = (texto, id) => salida.push({ texto: sangria(nivel) + texto, id });
  const tipoDe = (e, i, n) => n.fmt?.[i] || tipos[e] || (/\[/.test(e) && tipoBase(tipos[e.split('[')[0]] || 'int')) || 'int';
  for (const n of lista) {
    if (n.nota) L(`/* ${n.nota} */`);
    switch (n.t) {
      case 'leer': {
        const t = tipoBase(tipos[n.v.split('[')[0]]);
        if (n.msg) L(`printf("${n.msg}");`, n.id);
        L(t === 'str' ? `scanf("%s", ${n.v});` : `scanf("${t === 'float' ? '%f' : '%d'}", &${n.v});`, n.id);
        break;
      }
      case 'asig': if (n.c !== '') L(`${n.v} = ${n.c || exprC(n.e)};`, n.id); break; // c: '' = no hace falta en C
      case 'escribir': {
        // Los textos entre comillas van dentro del formato; el resto, como %d / %.2f / %s
        const es = n.e || [];
        const literal = (e) => /^'[^']*'$/.test(e);
        const formato = [n.msg, ...es.map((e, i) => (literal(e) ? e.slice(1, -1) : FMT[tipoDe(e, i, n)]))].filter(Boolean).join(' ');
        L(`printf("${formato}\\n"${es.filter((e) => !literal(e)).map((e) => `, ${exprC(e)}`).join('')});`, n.id);
        break;
      }
      case 'llamar': L(`${n.c || exprC(n.e)};`, n.id); break;
      case 'retornar': L(n.e ? `return ${n.c || exprC(n.e)};` : 'return;', n.id); break;
      case 'cortar': L('break;', n.id); break;
      case 'mientras':
        L(`while (${n.cc || exprC(n.c)}) {`, n.id);
        lineasC(n.cuerpo, nivel + 1, salida, tipos);
        L('}');
        break;
      case 'para': {
        const paso = n.paso ? (+n.paso < 0 ? `${n.v} -= ${-n.paso}` : `${n.v} += ${n.paso}`) : `${n.v}++`;
        const comp = n.paso && +n.paso < 0 ? '>' : '<';
        L(`for (${n.v} = ${exprC(n.desde || '0')}; ${n.v} ${comp} ${n.hc || exprC(n.hasta)}; ${paso}) {`, n.id);
        lineasC(n.cuerpo, nivel + 1, salida, tipos);
        L('}');
        break;
      }
      case 'si': {
        L(`if (${n.cc || exprC(n.c)}) {`, n.id);
        lineasC(n.si, nivel + 1, salida, tipos);
        let resto = n.no;
        while (resto?.length === 1 && resto[0].t === 'si' && !resto[0].nota) {
          L(`} else if (${resto[0].cc || exprC(resto[0].c)}) {`, resto[0].id);
          lineasC(resto[0].si, nivel + 1, salida, tipos);
          resto = resto[0].no;
        }
        if (resto?.length) { L('} else {'); lineasC(resto, nivel + 1, salida, tipos); }
        L('}');
        break;
      }
      default: throw new Error(`Instrucción desconocida: ${n.t}`);
    }
  }
}

const firma = (f) => `${f.nombre === 'main' ? 'int' : f.retorna ? C_TIPO[f.retorna] : 'void'} ${f.nombre}(${f.params.map(([p, t]) => declaracion(p, t, true)).join(', ') || (f.nombre === 'main' ? '' : 'void')})`;

export function aC(prog) {
  preparar(prog);
  const salida = [{ texto: '#include <stdio.h>' }, { texto: '' }];
  const otras = prog.funciones.filter((f) => f.nombre !== 'main');
  if (otras.length) {
    otras.forEach((f) => salida.push({ texto: `${firma(f)};` }));
    salida.push({ texto: '' });
  }
  // Como en la cátedra: prototipos, main y después las demás funciones
  for (const f of [funcionPrincipal(prog), ...otras]) {
    salida.push({ texto: `${firma(f)} {`, id: f.id });
    // Declaraciones agrupadas por tipo, como se escriben a mano
    const grupos = {};
    for (const [v, t] of Object.entries(f.tipos || {})) {
      const clave = t === 'str' || t.endsWith('[]') ? `${v}` : C_TIPO[t];
      (grupos[clave] ||= []).push([v, t]);
    }
    for (const vars of Object.values(grupos)) {
      const [v0, t0] = vars[0];
      salida.push({ texto: `    ${vars.length > 1 ? `${C_TIPO[t0]} ${vars.map(([v]) => v).join(', ')}` : declaracion(v0, t0)};` });
    }
    if (Object.keys(grupos).length) salida.push({ texto: '' });
    lineasC(f.cuerpo, 1, salida, { ...Object.fromEntries(f.params), ...f.tipos });
    if (f.nombre === 'main') salida.push({ texto: '    return 0;' });
    salida.push({ texto: '}' });
    if (f !== otras.at(-1) && otras.length) salida.push({ texto: '' });
  }
  return salida;
}

export const comoTexto = (lineas) => lineas.map((l) => l.texto).join('\n');
