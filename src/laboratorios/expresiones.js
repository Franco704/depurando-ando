import { pasoAPaso } from './comun.js';
import { lenguajeActual } from '../ui/atomos/codigo.js';

const r = String.raw;

// Evalúa una expresión de a una operación, con las reglas de Python o de C (precedencia, tipos, cortocircuito).
const EJEMPLOS = ['2 + 3 * 4 ** 2', '17 // 5 + 17 % 5', '7 / 2 * 2', '(2 + 3) * 4 / 2', 'not 3 > 2 and 5 < 4', '0 != 0 and 10 / 0 > 1', '-7 // 2', '-7 % 3', '7 > 3 or 1 / 0 > 2'];

export function tokens(s) {
  const t = [];
  const re = /\s*(?:(\d+\.\d*|\.\d+|\d+)|(True|False|and|or|not)\b|(\*\*|\/\/|<=|>=|==|!=|&&|\|\||[-+*/%<>()!]))/y;
  let p = 0;
  while (p < s.length) {
    if (/^\s*$/.test(s.slice(p))) break;
    re.lastIndex = p;
    const x = re.exec(s);
    if (!x) throw new Error(`No entiendo lo que sigue a «${s.slice(0, p).trim() || '…'}»`);
    p = re.lastIndex;
    if (x[1]) t.push({ k: 'num', v: +x[1], f: x[1].includes('.') });
    else if (x[2] === 'True' || x[2] === 'False') t.push({ k: 'num', v: x[2] === 'True', f: false });
    else t.push({ k: 'op', v: { '&&': 'and', '||': 'or', '!': 'not' }[x[2] || x[3]] || x[2] || x[3] });
  }
  return t;
}

export function analizar(s) {
  const t = tokens(s);
  let i = 0;
  const ver = (v) => t[i]?.k === 'op' && t[i].v === v;
  const tomar = (v) => { if (!ver(v)) throw new Error(`Falta «${v}»`); i++; };
  const bin = (sig, ops) => () => {
    let a = sig();
    while (ops.some(ver)) { const op = t[i++].v; a = { t: 'bin', op, a, b: sig() }; }
    return a;
  };
  const atomo = () => {
    const x = t[i++];
    if (!x) throw new Error('La expresión está incompleta');
    if (x.k === 'num') return { t: 'lit', v: x.v, f: x.f };
    if (x.v === '(') { const e = o(); tomar(')'); return { t: 'par', e }; }
    throw new Error(`No esperaba «${x.v}»`);
  };
  const unario = () => (ver('-') ? (i++, { t: 'un', op: '-', e: unario() }) : potencia());
  const potencia = () => { const a = atomo(); return ver('**') ? (i++, { t: 'bin', op: '**', a, b: unario() }) : a; };
  const termino = bin(unario, ['*', '/', '//', '%']);
  const suma = bin(termino, ['+', '-']);
  const CMP = ['<', '<=', '>', '>=', '==', '!='];
  const cmp = () => {
    const a = suma();
    if (!CMP.some(ver)) return a;
    const op = t[i++].v, n = { t: 'bin', op, a, b: suma() };
    if (CMP.some(ver)) throw new Error('Comparaciones encadenadas: escribilas unidas con and');
    return n;
  };
  const no = () => (ver('not') ? (i++, { t: 'un', op: 'not', e: no() }) : cmp());
  const y = bin(no, ['and']);
  const o = bin(y, ['or']);
  const raiz = o();
  if (i < t.length) throw new Error(`Sobra «${t[i].v}»`);
  return raiz;
}

const OPC = { and: '&&', or: '||', not: '!' };
export function mostrar(n, c) {
  if (n.t === 'lit') {
    if (typeof n.v === 'boolean') return c ? String(+n.v) : n.v ? 'True' : 'False';
    if (n.f) return Number.isInteger(n.v) ? `${n.v}.0` : String(+n.v.toFixed(10));
    return String(n.v);
  }
  if (n.t === 'par') return n.e.t === 'lit' ? mostrar(n.e, c) : `(${mostrar(n.e, c)})`;
  if (n.t === 'un') return n.op === '-' ? `-${mostrar(n.e, c)}` : c ? `!${mostrar(n.e, c)}` : `not ${mostrar(n.e, c)}`;
  return `${mostrar(n.a, c)} ${c ? OPC[n.op] || n.op : n.op} ${mostrar(n.b, c)}`;
}

const valor = (n) => (n.t === 'par' ? valor(n.e) : n);
const num = (x) => +x.v; // True vale 1
const verdad = (x) => !!x.v;

function operar(op, a, b, c) {
  const f = a.f || b.f;
  const lit = (v, flot = f) => ({ t: 'lit', v, f: flot });
  if (c && (op === '//' || op === '**')) throw new Error(op === '//' ? 'En C no existe //: la división entre dos int ya es entera' : 'En C no existe **: se usa pow() de math.h');
  const x = num(a), y = num(b);
  switch (op) {
    case '+': return lit(x + y);
    case '-': return lit(x - y);
    case '*': return lit(x * y);
    case '/':
      if (y === 0) throw new Error(c ? 'División por cero' : 'ZeroDivisionError: división por cero');
      return c && !f ? lit(Math.trunc(x / y)) : lit(x / y, true);
    case '//': if (y === 0) throw new Error('ZeroDivisionError: división por cero'); return lit(Math.floor(x / y));
    case '%':
      if (y === 0) throw new Error(c ? 'División por cero' : 'ZeroDivisionError: división por cero');
      if (c && f) throw new Error('En C el % es solo para enteros');
      return lit(c ? x % y : x - y * Math.floor(x / y));
    case '**': return lit(x ** y, f || y < 0);
    default: {
      const v = { '<': x < y, '<=': x <= y, '>': x > y, '>=': x >= y, '==': x === y, '!=': x !== y }[op];
      return c ? lit(+v, false) : lit(v, false);
    }
  }
}

// Reduce el árbol en el orden de evaluación de Python/C; cada operación agrega un paso.
export function evaluar(raiz, c) {
  const pasos = [{ expr: mostrar(raiz, c), nota: 'Expresión original' }];
  const reemplazar = (n, x) => { for (const k of Object.keys(n)) delete n[k]; Object.assign(n, x); };
  const anotar = (nota) => pasos.push({ expr: mostrar(raiz, c), nota });
  const ev = (n) => {
    if (n.t === 'lit') return;
    if (n.t === 'par') { ev(n.e); return; }
    if (n.t === 'un') {
      ev(n.e);
      const x = valor(n.e), op = n.op;
      if (op === '-') reemplazar(n, { t: 'lit', v: -num(x), f: x.f });
      else reemplazar(n, c ? { t: 'lit', v: +!verdad(x), f: false } : { t: 'lit', v: !verdad(x), f: false });
      anotar(op === '-' ? 'Menos unario' : `Negación (${c ? '!' : 'not'})`);
      return;
    }
    ev(n.a);
    const a = valor(n.a), op = n.op; // reemplazar() borra n.op: se guarda antes
    if (op === 'and' || op === 'or') {
      const corta = op === 'and' ? !verdad(a) : verdad(a);
      if (corta) {
        reemplazar(n, c ? { t: 'lit', v: +verdad(a), f: false } : { ...a });
        anotar(`Cortocircuito: con ${op === 'and' ? 'el lado izquierdo falso, and' : 'el lado izquierdo verdadero, or'} ya tiene resultado y la derecha no se evalúa`);
        return;
      }
      ev(n.b);
      const b = valor(n.b);
      reemplazar(n, c ? { t: 'lit', v: +verdad(b), f: false } : { ...b });
      anotar(`${c ? OPC[op] : op}: el resultado lo decide el lado derecho`);
      return;
    }
    ev(n.b);
    reemplazar(n, operar(op, a, valor(n.b), c));
    anotar(NOMBRES[op] || `Comparación (${c ? 'en C da 1 o 0' : 'da True o False'})`);
  };
  try { ev(raiz); } catch (e) { pasos.push({ expr: mostrar(raiz, c), nota: `Error: ${e.message}`, error: true }); }
  return pasos;
}
const NOMBRES = { '+': 'Suma', '-': 'Resta', '*': 'Producto', '/': 'División', '//': 'División entera', '%': 'Resto', '**': 'Potencia (primero, y de derecha a izquierda)' };

export default {
  resumen: r`Escribí una expresión (o elegí un ejemplo) y mirá cómo se evalúa **de a una operación**, respetando la precedencia. Cambiá entre Python y C: la misma cuenta puede dar distinto.`,
  observa: [
    r`~**~ va antes que ~*~ y ~/~, y esos antes que ~+~ y ~-~. Con igual precedencia se evalúa de izquierda a derecha.`,
    r`~7 / 2~ da 3.5 en Python y 3 en C (entre enteros). ~-7 // 2~ da −4 en Python: redondea hacia abajo, no hacia el cero.`,
    r`Con ~and~ y ~or~ se evalúa primero el lado izquierdo; si ya decide el resultado, el derecho ni se mira (por eso ~0 != 0 and 10 / 0 > 1~ no da error).`,
  ],
  montar(m) {
    let c = lenguajeActual() === 'c';
    let texto = EJEMPLOS[0];
    const lista = m.h('ol', { class: 'evaluacion' });
    const error = m.h('p', { class: 'campo__error', 'aria-live': 'polite' });
    let pasos = [];
    const player = pasoAPaso(m, {
      total: 1,
      dibujar: (k) => lista.replaceChildren(...pasos.slice(0, k + 1).map((p, i) => m.h('li', { class: ['evaluacion__paso', i === k && 'evaluacion__paso--actual', p.error && 'evaluacion__paso--error'] },
        m.h('code', {}, p.expr), m.h('span', { class: 'lab__pista' }, p.nota)))),
    });
    const calcular = () => {
      try {
        pasos = evaluar(analizar(texto), c);
        error.textContent = '';
      } catch (e) { pasos = [{ expr: texto, nota: e.message, error: true }]; error.textContent = e.message; }
      player.reiniciar(pasos.length);
      player.ir(pasos.length - 1);
    };
    const campo = m.h('input', { class: 'campo__entrada', value: texto, spellcheck: 'false', autocomplete: 'off', id: 'expr-campo' });
    campo.addEventListener('change', () => { texto = campo.value; calcular(); });
    m.vista.append(m.h('div', { class: 'viz' }, lista, player));
    m.panel.append(
      m.h('div', { class: 'campo' }, m.h('label', { class: 'campo__etiqueta', for: 'expr-campo' }, 'Expresión (Enter para evaluar)'), campo, error),
      m.selector({ etiqueta: 'Reglas de', opciones: [['python', 'Python'], ['c', 'C']], valor: c ? 'c' : 'python', alCambiar: (v) => { c = v === 'c'; calcular(); } }),
      m.h('div', { class: 'lab__botones' }, EJEMPLOS.map((e) => m.boton(e, () => { texto = campo.value = e; calcular(); }, { variante: 'fantasma' }))));
    calcular();
    return player.detener;
  },
};
