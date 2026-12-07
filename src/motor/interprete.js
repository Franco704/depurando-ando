// Intérprete paso a paso (generador): cada instrucción que se va a ejecutar y cada condición evaluada es un paso.
// Es lo mismo que hacés en una prueba de escritorio, pero sin equivocarte de renglón.
import { preparar, funcionPrincipal, exprJS, formatear } from './programa.js';

const MAX_PASOS = 20000;

// Funciones de Python que usan los programas, con el comportamiento de Python
const PREDEFINIDAS = {
  int: (x) => (typeof x === 'string' ? parseInt(x, 10) : Math.trunc(x)),
  float: Number,
  str: (x) => formatear(x),
  abs: Math.abs,
  max: (...xs) => Math.max(...(xs.length === 1 ? xs[0] : xs)),
  min: (...xs) => Math.min(...(xs.length === 1 ? xs[0] : xs)),
  len: (x) => x.length,
  sum: (xs) => xs.reduce((a, b) => a + b, 0),
  round: (x, d = 0) => (d ? Math.round(x * 10 ** d) / 10 ** d : Math.round(x)),
  divEnt: (a, b) => Math.floor(a / b),
};

class Cortar {}
class Retorno { constructor(valor) { this.valor = valor; } }

const compiladas = new Map();
function evaluar(e, ambito) {
  let fn = compiladas.get(e);
  if (!fn) {
    // eslint-disable-next-line no-new-func -- expresiones escritas por la guía, nunca por el usuario
    fn = new Function('ambito', `with (ambito) { return (${exprJS(e)}); }`);
    compiladas.set(e, fn);
  }
  return fn(ambito);
}

const copia = (vars) => Object.fromEntries(Object.entries(vars).map(([k, v]) => [k, Array.isArray(v) ? [...v] : v]));

// Ejecuta el programa con la lista de entradas (lo que se tipearía en el teclado).
// Cada paso: { id, tipo: 'instruccion' | 'condicion' | 'fin', valor?, vars, salida, funcion }
export function* ejecutar(prog, entradas = []) {
  preparar(prog);
  const cola = [...entradas];
  const salida = [], impreso = []; // salida: la consola con el eco de lo tipeado; impreso: solo los print
  let pasos = 0, ultimas = {};
  const funciones = Object.fromEntries(prog.funciones.map((f) => [f.nombre, f]));

  function ambitoDe(vars, tipos) {
    // Las variables se leen y escriben en vars; lo demás (funciones del programa y de Python), afuera.
    return new Proxy(vars, {
      has: (_, k) => k in vars || k in tipos || k in PREDEFINIDAS || k in funciones,
      get: (_, k) => {
        if (k === Symbol.unscopables) return undefined;
        if (k in vars) return vars[k];
        if (k in PREDEFINIDAS) return PREDEFINIDAS[k];
        if (k in funciones) return (...args) => llamarCompleta(funciones[k], args);
        throw new Error(`La variable ${String(k)} no tiene valor todavía`);
      },
      set: (_, k, v) => { vars[k] = v; return true; },
    });
  }

  // Una función llamada desde una expresión se ejecuta entera (sus pasos no se muestran uno por uno).
  function llamarCompleta(f, args) {
    const gen = correr(f, args, false);
    let r = gen.next();
    while (!r.done) r = gen.next();
    return r.value;
  }

  function leer(tipo) {
    if (!cola.length) throw new Error('Faltan datos de entrada: el programa pidió otro valor y no hay más.');
    const crudo = cola.shift();
    const valor = tipo === 'int' ? parseInt(crudo, 10) : tipo === 'float' ? parseFloat(String(crudo).replace(',', '.')) : String(crudo);
    if (tipo !== 'str' && Number.isNaN(valor)) throw new Error(`"${crudo}" no es un número válido`);
    return valor;
  }

  function* correr(f, args, visible) {
    const vars = Object.fromEntries(f.params.map(([p], i) => [p, args[i]]));
    const tipos = { ...Object.fromEntries(f.params), ...f.tipos };
    const ambito = ambitoDe(vars, tipos);
    const paso = (id, tipo, valor) => {
      if (++pasos > MAX_PASOS) throw new Error('El programa no termina: superó los 20 000 pasos (¿un ciclo infinito?).');
      ultimas = copia(vars);
      return { id, tipo, valor, vars: ultimas, salida: [...salida], funcion: f.nombre };
    };
    const tipoEscrito = (e, v, i, n) => n.fmt?.[i] || tipos[e] || (typeof v === 'number' && (!Number.isInteger(v) || /[^/]\/[^/]/.test(e)) ? 'float' : null);

    function* bloque(lista) {
      for (const n of lista) {
        if (visible) yield paso(n.id, 'instruccion');
        switch (n.t) {
          case 'leer': {
            const destino = n.v.match(/^(\w+)\[(.+)\]$/);
            const v = leer(String(tipos[destino ? destino[1] : n.v]).replace('[]', ''));
            if (destino) vars[destino[1]][evaluar(destino[2], ambito)] = v;
            else vars[n.v] = v;
            salida.push(`${n.msg || ''}${formatear(v)}`);
            break;
          }
          case 'asig': {
            const destino = n.v.match(/^(\w+)\[(.+)\]$/);
            const valor = evaluar(n.e, ambito);
            if (destino) vars[destino[1]][evaluar(destino[2], ambito)] = valor;
            else vars[n.v] = valor;
            break;
          }
          case 'escribir': {
            const valores = (n.e || []).map((e, i) => formatear(evaluar(e, ambito), tipoEscrito(e, evaluar(e, ambito), i, n)));
            const linea = [n.msg, ...valores].filter((x) => x !== undefined && x !== '').join(' ');
            salida.push(linea);
            impreso.push(linea);
            break;
          }
          case 'llamar': evaluar(n.e, ambito); break;
          case 'retornar': throw new Retorno(n.e ? evaluar(n.e, ambito) : null);
          case 'cortar': throw new Cortar();
          case 'si': {
            const c = !!evaluar(n.c, ambito);
            if (visible) yield paso(n.id, 'condicion', c);
            yield* bloque(c ? n.si : n.no || []);
            break;
          }
          case 'mientras': {
            try {
              for (;;) {
                const c = !!evaluar(n.c, ambito);
                if (visible) yield paso(n.id, 'condicion', c);
                if (!c) break;
                yield* bloque(n.cuerpo);
              }
            } catch (e) { if (!(e instanceof Cortar)) throw e; }
            break;
          }
          case 'para': {
            const desde = evaluar(n.desde || '0', ambito), hasta = evaluar(n.hasta, ambito), p = n.paso ? evaluar(n.paso, ambito) : 1;
            try {
              for (let i = desde; p > 0 ? i < hasta : i > hasta; i += p) {
                vars[n.v] = i;
                if (visible) yield paso(n.id, 'condicion', true);
                yield* bloque(n.cuerpo);
              }
              if (visible) yield paso(n.id, 'condicion', false);
            } catch (e) { if (!(e instanceof Cortar)) throw e; }
            break;
          }
          default: throw new Error(`Instrucción desconocida: ${n.t}`);
        }
      }
    }

    try {
      yield* bloque(f.cuerpo);
    } catch (e) {
      if (e instanceof Retorno) return e.valor;
      throw e;
    }
    return null;
  }

  const main = funcionPrincipal(prog);
  yield { id: main.id, tipo: 'inicio', vars: {}, salida: [], funcion: 'main' };
  yield* correr(main, [], true);
  yield { id: main.fin, tipo: 'fin', vars: ultimas, salida: [...salida], impreso, funcion: 'main' };
}

// Corre todo y devuelve los pasos (o el error con los pasos hasta ahí).
export function trazar(prog, entradas) {
  const pasos = [];
  try {
    for (const p of ejecutar(prog, entradas)) pasos.push(p);
    return { pasos, error: null };
  } catch (e) {
    return { pasos, error: e.message };
  }
}

// Solo lo que imprimió el programa, sin el eco de las lecturas (para los tests).
export function salidaDe(prog, entradas) {
  const { pasos, error } = trazar(prog, entradas);
  if (error) throw new Error(error);
  return pasos.at(-1).impreso;
}
