import { h } from '../atomos/h.js';
import { boton } from '../atomos/controles.js';
import { codigoDual } from '../atomos/codigo.js';
import { diagrama, rotulo } from '../../graficos/diagrama.js';
import { aPython, aC, preparar } from '../../motor/programa.js';
import { trazar } from '../../motor/interprete.js';

// Prueba de escritorio automática: diagrama de flujo, código en Python y C, tabla de variables y consola,
// todos sincronizados con el paso que se está ejecutando. Lo usan la portada y los laboratorios.
let contador = 0;
const reducido = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export function trazador(prog, { entradas = prog.entradas || [], compacto = false, editable = true, auto = false, alTerminar } = {}) {
  preparar(prog);
  const main = prog.funciones.find((f) => f.nombre === 'main');
  const nodos = new Map();
  const indexar = (lista) => lista.forEach((n) => { nodos.set(n.id, n); ['si', 'no', 'cuerpo'].forEach((k) => n[k] && indexar(n[k])); });
  prog.funciones.forEach((f) => indexar(f.cuerpo));
  const vars = Object.keys(main.tipos);

  // Diagramas: uno por función (main primero)
  const funciones = [main, ...prog.funciones.filter((f) => f !== main)];
  const diagramas = funciones.map((f) => diagrama(prog, f.nombre));
  const lienzo = h('div', { class: 'trazador__diagrama', tabindex: '0', 'aria-label': 'Diagrama de flujo' }, diagramas[0]);
  const selector = funciones.length > 1 && h('div', { class: 'trazador__funciones', role: 'group', 'aria-label': 'Función que se muestra' },
    funciones.map((f, i) => h('button', { type: 'button', 'aria-pressed': String(!i), onclick: (e) => {
      lienzo.replaceChildren(diagramas[i]);
      selector.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === e.currentTarget)));
    } }, f.nombre === 'main' ? 'Programa principal' : `${f.nombre}()`)));
  const codigo = codigoDual({ python: aPython(prog), c: aC(prog) });

  // Tabla de la prueba de escritorio
  const cuerpoTabla = h('tbody');
  const tabla = h('div', { class: 'trazador__tabla', tabindex: '0', 'aria-label': 'Prueba de escritorio' },
    h('table', {},
      h('thead', {}, h('tr', {}, h('th', { scope: 'col' }, 'Paso'), h('th', { scope: 'col' }, 'Instrucción'), vars.map((v) => h('th', { scope: 'col', class: 'trazador__var' }, v)), h('th', { scope: 'col' }, 'Cond.'))),
      cuerpoTabla));
  const consola = h('pre', { class: 'consola trazador__consola', 'aria-live': 'polite', 'aria-label': 'Consola' });
  const estado = h('p', { class: 'trazador__estado', 'aria-live': 'polite' });

  let traza = trazar(prog, entradas), k = 0, reloj = null;
  const idAyuda = `ayuda-${++contador}`;

  const campo = editable && h('input', { class: 'trazador__entradas', value: entradas.join(', '), spellcheck: 'false', autocomplete: 'off', inputmode: 'text', 'aria-describedby': idAyuda });
  if (campo) campo.addEventListener('change', () => reiniciar(campo.value.split(/[,;\s]+/).filter(Boolean)));

  const anterior = boton('Atrás', () => ir(k - 1), { icono: 'atras', variante: 'fantasma' });
  const siguiente = boton('Paso', () => ir(k + 1), { icono: 'adelante', variante: 'primario' });
  const correr = boton('Ejecutar', () => (reloj ? pausar() : reproducir()), { icono: 'play', variante: 'secundario' });
  const reinicio = boton('Reiniciar', () => { pausar(); ir(0); }, { icono: 'reiniciar', variante: 'fantasma' });

  // Fila i: la instrucción del paso i con los valores que quedaron DESPUÉS de ejecutarla (los del paso i + 1).
  function filaDe(i) {
    const p = traza.pasos[i], despues = traza.pasos[i + 1] || p;
    const n = nodos.get(p.id);
    const texto = p.tipo === 'inicio' ? 'Inicio' : p.tipo === 'fin' ? 'Fin' : rotulo(n);
    return h('tr', { dataset: { paso: i } },
      h('td', { class: 'trazador__n' }, String(i + 1)),
      h('td', { class: 'trazador__instr' }, texto),
      vars.map((v) => {
        const val = despues.vars[v], antes = p.vars[v];
        const cambio = val !== undefined && JSON.stringify(val) !== JSON.stringify(antes);
        return h('td', { class: ['trazador__var', cambio && 'trazador__var--cambio'] }, val === undefined ? '' : mostrar(val));
      }),
      h('td', { class: 'trazador__cond' }, p.tipo === 'condicion' ? (p.valor ? 'V' : 'F') : ''));
  }

  function ir(nuevo) {
    const total = traza.pasos.length;
    k = Math.max(0, Math.min(total - 1, nuevo));
    const p = traza.pasos[k];
    // El paso k muestra el estado ANTES de ejecutar esa instrucción; la fila de la tabla, lo que había hasta ahí.
    diagramas.forEach((d) => d.marcar(p.id, p.tipo === 'condicion' ? p.valor : undefined));
    const fig = diagramas[0].querySelector('.fig--activa');
    if (fig && lienzo.contains(fig)) centrar(lienzo, fig);
    codigo.marcar(p.id);
    // La tabla tiene las instrucciones ya ejecutadas; la que está por ejecutarse se marca en el diagrama y el código
    cuerpoTabla.replaceChildren(...traza.pasos.slice(0, k).map((_, i) => filaDe(i)));
    cuerpoTabla.lastElementChild?.classList.add('trazador__fila--actual');
    tabla.scrollTop = tabla.scrollHeight;
    consola.textContent = p.salida.join('\n');
    const fin = k === total - 1;
    estado.textContent = traza.error && fin ? `Error: ${traza.error}` : `Paso ${k} de ${total - 1}${fin ? ': el programa terminó' : ''}`;
    estado.classList.toggle('trazador__estado--error', !!(traza.error && fin));
    anterior.disabled = k === 0;
    siguiente.disabled = fin;
    if (fin) { pausar(); alTerminar?.(); }
  }

  function reproducir() {
    if (k === traza.pasos.length - 1) ir(0);
    correr.querySelector('span').textContent = 'Pausar';
    reloj = setInterval(() => ir(k + 1), reducido() ? 1400 : 650);
  }
  function pausar() {
    clearInterval(reloj);
    reloj = null;
    correr.querySelector('span').textContent = 'Ejecutar';
  }
  function reiniciar(nuevas) {
    pausar();
    traza = trazar(prog, nuevas);
    ir(0);
  }

  // Mobile-first: en el celular se elige qué mirar (diagrama o código); desde 1024 px se ven juntos.
  const vista = h('div', { class: 'trazador__vista', dataset: { muestra: 'diagrama' } });
  const conmutador = h('div', { class: 'trazador__conmutador', role: 'group', 'aria-label': 'Qué mostrar' },
    [['diagrama', 'Diagrama'], ['codigo', 'Código']].map(([v, t]) => h('button', { type: 'button', 'aria-pressed': String(v === 'diagrama'), onclick: (e) => {
      vista.dataset.muestra = v;
      conmutador.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === e.currentTarget)));
    } }, t)));
  vista.append(h('div', { class: 'trazador__panel trazador__panel--diagrama' }, selector, lienzo), h('div', { class: 'trazador__panel trazador__panel--codigo' }, codigo));

  const raiz = h('div', { class: ['trazador', compacto && 'trazador--compacto'] },
    !compacto && conmutador,
    vista,
    h('div', { class: 'trazador__mando' },
      campo && h('label', { class: 'trazador__campo' }, h('span', {}, 'Entradas (lo que se tipea, separado por comas)'), campo),
      campo && h('p', { class: 'trazador__ayuda', id: idAyuda }, 'Cambiá los valores y apretá Enter: la prueba de escritorio se rehace.'),
      h('div', { class: 'trazador__botones' }, anterior, siguiente, correr, reinicio),
      estado),
    h('div', { class: 'trazador__salidas' },
      h('section', { class: 'trazador__bloque' }, h('h4', { class: 'trazador__titulo' }, 'Prueba de escritorio'), tabla),
      h('section', { class: 'trazador__bloque' }, h('h4', { class: 'trazador__titulo' }, 'Consola'), consola)));

  ir(0);
  if (auto && !reducido()) reproducir();
  raiz.destruir = pausar;
  raiz.reproducir = reproducir;
  raiz.reiniciar = () => { pausar(); ir(0); };
  return raiz;
}

const mostrar = (v) => (Array.isArray(v) ? `[${v.join(', ')}]` : typeof v === 'boolean' ? (v ? 'True' : 'False') : typeof v === 'string' ? `'${v}'` : String(v));

// Centra la figura activa dentro del contenedor con scroll, sin mover la página
function centrar(cont, fig) {
  const c = cont.getBoundingClientRect(), f = fig.getBoundingClientRect();
  cont.scrollBy({ top: f.top - c.top - c.height / 2 + f.height / 2, left: f.left - c.left - c.width / 2 + f.width / 2, behavior: reducido() ? 'auto' : 'smooth' });
}

