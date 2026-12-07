import { lenguajeActual } from '../ui/atomos/codigo.js';
import { azar } from './comun.js';

const r = String.raw;

// Tamaños medidos: sizeof del struct de C (char[10], char[30], float, int) = 48 bytes;
// pickle de un Camion definido en el programa principal = 94 bytes + los bytes UTF-8 de patente y destino.
const bytes = (s) => new TextEncoder().encode(s).length;
const tam = (reg, c) => (c ? 48 : 94 + bytes(reg.patente) + bytes(reg.destino));
const INICIAL = [
  { patente: 'AB123CD', destino: 'Córdoba', peso: 52000, activo: true },
  { patente: 'AE405XY', destino: 'Salta', peso: 31500, activo: true },
  { patente: 'AA001ZZ', destino: 'Buenos Aires', peso: 47800, activo: true },
  { patente: 'AF777QR', destino: 'Jujuy', peso: 60250, activo: true },
];
const DESTINOS = ['Tucumán', 'Mendoza', 'Rosario', 'Neuquén', 'Corrientes'];

export default {
  ancho: true,
  resumen: r`Un archivo de registros de camiones, visto byte a byte. Cada bloque es un registro; la flecha es el puntero de posición. Leé, mové el puntero, modificá y dale de baja a registros, en Python (~pickle~) o en C (~fread~/~fwrite~).`,
  observa: [
    r`En C todos los registros miden ~sizeof(Camion)~ = 48 bytes: el registro ~i~ empieza en ~i * 48~ y se puede ir directo con ~fseek~.`,
    r`Con ~pickle~ cada registro mide lo que necesita (una patente o un destino más largo ocupa más): para llegar al registro ~i~ hay que leer los anteriores.`,
    r`La baja lógica deja el registro en su lugar (marcado como inactivo); la física lo saca y el archivo se achica.`,
  ],
  montar(m) {
    let c = lenguajeActual() === 'c', regs = INICIAL.map((x) => ({ ...x })), pos = 0, ultimo = null;
    const tira = m.h('div', { class: 'archivo-bin', 'aria-label': 'Archivo: registros y puntero de posición' });
    const consola = m.h('pre', { class: 'consola', 'aria-live': 'polite' });
    const inicios = () => regs.reduce((a, reg) => [...a, a.at(-1) + tam(reg, c)], [0]);
    const tamTotal = () => inicios().at(-1);
    const decir = (python, cc) => { consola.textContent = c ? cc : python; };

    const pintar = () => {
      const ini = inicios();
      tira.replaceChildren(...regs.map((reg, i) => m.h('div', {
        class: ['archivo-bin__reg', !reg.activo && 'es-inactivo', i === ultimo && 'es-leido'],
        style: { flexGrow: tam(reg, c) },
      },
        pos === ini[i] && m.h('span', { class: 'archivo-bin__puntero', 'aria-label': 'puntero' }, '▼'),
        m.h('span', { class: 'archivo-bin__off' }, `byte ${ini[i]}`),
        m.h('strong', {}, reg.patente), m.h('span', {}, reg.destino), m.h('span', {}, `${m.coma(reg.peso)} kg`),
        m.h('span', { class: 'archivo-bin__tam' }, `${tam(reg, c)} bytes${reg.activo ? '' : ' · inactivo'}`))),
      m.h('div', { class: 'archivo-bin__eof' }, pos >= tamTotal() && m.h('span', { class: 'archivo-bin__puntero' }, '▼'), 'EOF'));
      m.leer(m.dato('Tamaño del archivo', `${tamTotal()} bytes`), m.dato(c ? 'ftell(m)' : 'm.tell()', pos), m.dato('Registros', regs.length));
    };

    const leer = () => {
      const ini = inicios(), i = ini.indexOf(pos);
      if (i === -1 || i >= regs.length) {
        ultimo = null;
        decir(`>>> m.tell() < os.path.getsize('camiones.dat')\nFalse   # ${pos} no es menor que ${tamTotal()}: no hay más registros`, '>>> fread(&cam, sizeof(Camion), 1, m)\n0   /* no leyó nada: fin del archivo */');
      } else {
        ultimo = i;
        pos = ini[i + 1];
        const x = regs[i];
        decir(`>>> cam = pickle.load(m)\n>>> cam.patente, cam.destino, cam.peso, cam.activo\n('${x.patente}', '${x.destino}', ${x.peso}.0, ${x.activo ? 'True' : 'False'})`,
          `>>> fread(&cam, sizeof(Camion), 1, m)\n1   /* leyó un registro: ${x.patente} ${x.destino} ${x.peso}.00 activo=${+x.activo} */`);
      }
      pintar();
    };
    const irA = () => {
      const i = azar(0, regs.length - 1), ini = inicios();
      ultimo = null;
      pos = ini[i];
      decir(`# Con pickle no se puede calcular dónde empieza el registro ${i}:\n# los tamaños varían. Hay que leer los ${i} anteriores (o guardar m.tell() de antes).\n>>> m.seek(${ini[i]}, 0)   # solo porque ya conocíamos esa posición`,
        `>>> fseek(m, ${i} * sizeof(Camion), SEEK_SET)\n/* ${i} × 48 = ${ini[i]}: acceso directo al registro ${i} */`);
      pintar();
    };
    const modificar = () => {
      if (ultimo === null) { decir('# Primero leé un registro.', '/* Primero leé un registro. */'); return; }
      const x = regs[ultimo], ini = inicios();
      x.peso += 1000;
      decir(`>>> pos = ${ini[ultimo]}   # se guardó m.tell() ANTES de leerlo\n>>> cam.peso = ${x.peso}\n>>> m.seek(pos, 0)\n>>> pickle.dump(cam, m)   # mismo tamaño: entra justo en su lugar`,
        `>>> cam.peso = ${x.peso};\n>>> fseek(m, -(long) sizeof(Camion), SEEK_CUR)   /* vuelve 48 bytes */\n>>> fwrite(&cam, sizeof(Camion), 1, m)`);
      pintar();
    };
    const bajaLogica = () => {
      if (ultimo === null) { decir('# Primero leé un registro.', '/* Primero leé un registro. */'); return; }
      regs[ultimo].activo = false;
      decir(">>> cam.activo = False\n>>> m.seek(pos, 0)\n>>> pickle.dump(cam, m)   # el registro sigue en el archivo",
        '>>> cam.activo = 0;\n>>> fseek(m, -(long) sizeof(Camion), SEEK_CUR)\n>>> fwrite(&cam, sizeof(Camion), 1, m)   /* sigue en el archivo */');
      pintar();
    };
    const bajaFisica = () => {
      const antes = regs.length;
      regs = regs.filter((x) => x.activo);
      pos = 0;
      ultimo = null;
      const n = antes - regs.length;
      decir(`# Se copian a temporal.dat los ${regs.length} activos y se descartan ${n}:\n>>> os.remove('camiones.dat')\n>>> os.rename('temporal.dat', 'camiones.dat')`,
        `/* Se copian a temporal.dat los ${regs.length} activos y se descartan ${n}: */\n>>> remove("camiones.dat");\n>>> rename("temporal.dat", "camiones.dat");`);
      pintar();
    };
    const alta = () => {
      const reg = { patente: `A${String.fromCharCode(65 + azar(0, 25))}${azar(100, 999)}${String.fromCharCode(65 + azar(0, 25), 65 + azar(0, 25))}`, destino: DESTINOS[azar(0, DESTINOS.length - 1)], peso: azar(20, 70) * 1000, activo: true };
      regs.push(reg);
      pos = tamTotal();
      ultimo = null;
      decir(`>>> m = open('camiones.dat', 'ab')\n>>> pickle.dump(Camion('${reg.patente}', '${reg.destino}', ${reg.peso}), m)   # va al final`,
        `>>> m = fopen("camiones.dat", "ab");\n>>> fwrite(&cam, sizeof(Camion), 1, m);   /* va al final */`);
      pintar();
    };

    m.vista.append(m.h('div', { class: 'viz' }, tira, consola));
    m.panel.append(
      m.selector({ etiqueta: 'Lenguaje', opciones: [['python', 'Python (pickle)'], ['c', 'C (fread/fwrite)']], valor: c ? 'c' : 'python', alCambiar: (v) => { c = v === 'c'; pos = 0; ultimo = null; consola.textContent = ''; pintar(); } }),
      m.h('div', { class: 'lab__botones' },
        m.boton('Al principio', () => { pos = 0; ultimo = null; decir('>>> m.seek(0, 0)', '>>> fseek(m, 0, SEEK_SET)'); pintar(); }, { variante: 'fantasma' }),
        m.boton('Leer el siguiente', leer, { variante: 'primario' }),
        m.boton('Ir a un registro', irA)),
      m.h('div', { class: 'lab__botones' },
        m.boton('Modificar el leído (+1000 kg)', modificar),
        m.boton('Baja lógica del leído', bajaLogica),
        m.boton('Baja física de los inactivos', bajaFisica),
        m.boton('Alta (al final)', alta),
        m.boton('Volver al ejemplo', () => { regs = INICIAL.map((x) => ({ ...x })); pos = 0; ultimo = null; consola.textContent = ''; pintar(); }, { variante: 'fantasma', icono: 'reiniciar' })));
    pintar();
  },
};
