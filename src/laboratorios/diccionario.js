const r = String.raw;

// Clasificar cada elemento del enunciado en los diccionarios de la cátedra y corregir.
export const CLASES = [
  ['', 'Elegí…'],
  ['primaria', 'Dato: variable primaria'],
  ['secundaria', 'Dato: variable secundaria'],
  ['constante', 'Dato: constante'],
  ['resultado', 'Resultado'],
  ['condicion', 'Condición vinculante'],
];

export const PROBLEMAS = [
  {
    titulo: 'Sueldo neto',
    enunciado: 'Ingresar el sueldo bruto de un empleado y mostrar el sueldo neto, sabiendo que se le descuenta un 20 % de aportes.',
    items: [
      ['sueldo bruto', 'primaria', 'Se ingresa por teclado: es un dato de entrada.'],
      ['20 % de aportes', 'constante', 'Es un valor fijo del enunciado: no se ingresa ni cambia.'],
      ['descuento', 'secundaria', 'Es un valor intermedio que se calcula a partir del bruto.'],
      ['sueldo neto', 'resultado', 'Es lo que se pide mostrar.'],
      ['neto = bruto − descuento', 'condicion', 'Relaciona datos con resultados: es una condición vinculante.'],
    ],
  },
  {
    titulo: 'Promedio de tres notas',
    enunciado: 'Ingresar las tres notas de un alumno, calcular el promedio e informar si aprobó (promedio mayor o igual a 6).',
    items: [
      ['nota 1, nota 2, nota 3', 'primaria', 'Se ingresan por teclado.'],
      ['6', 'constante', 'La nota mínima de aprobación es fija.'],
      ['suma de las notas', 'secundaria', 'Valor intermedio para llegar al promedio.'],
      ['promedio', 'resultado', 'Se pide mostrarlo.'],
      ['mensaje "aprobó"', 'resultado', 'También es una salida pedida.'],
      ['promedio = suma / 3', 'condicion', 'Fórmula que vincula los datos con el resultado.'],
      ['aprobó si promedio ≥ 6', 'condicion', 'Regla del enunciado que decide el resultado.'],
    ],
  },
  {
    titulo: 'Feria de libros',
    enunciado: 'Se ingresan las edades de los visitantes de una feria hasta una edad 0. Informar la edad promedio y el porcentaje de jubilados (más de 65 años).',
    items: [
      ['edad', 'primaria', 'Se lee una vez por visitante.'],
      ['0 (fin de la carga)', 'constante', 'Valor de corte fijo.'],
      ['65', 'constante', 'Límite fijo del enunciado.'],
      ['cantidad de visitantes', 'secundaria', 'Contador intermedio.'],
      ['suma de edades', 'secundaria', 'Acumulador intermedio.'],
      ['cantidad de jubilados', 'secundaria', 'Contador intermedio.'],
      ['edad promedio', 'resultado', 'Se pide informarla.'],
      ['porcentaje de jubilados', 'resultado', 'Se pide informarlo.'],
      ['porcentaje = jubilados × 100 / visitantes', 'condicion', 'Fórmula que vincula intermedios con un resultado.'],
    ],
  },
];

export default {
  resumen: r`Antes de programar, la cátedra pide los tres **diccionarios**: datos (variables primarias, secundarias y constantes), resultados y condiciones vinculantes. Clasificá cada elemento del enunciado y corregí.`,
  observa: [
    r`Una **variable primaria** se ingresa; una **secundaria** se calcula en el medio y no se pide mostrarla.`,
    r`Si el enunciado pide *informar* o *mostrar* algo, es un **resultado**.`,
    r`Las fórmulas y reglas que unen datos con resultados son **condiciones vinculantes**.`,
  ],
  montar(m) {
    const caja = m.h('div', { class: 'viz' });
    m.vista.append(caja);
    const pintar = (k) => {
      const p = PROBLEMAS[k];
      const filas = p.items.map(([texto, ok, por]) => {
        const sel = m.h('select', { class: 'campo__entrada', 'aria-label': `Clasificación de: ${texto}` },
          CLASES.map(([v, t]) => m.h('option', { value: v }, t)));
        const nota = m.h('p', { class: 'lab__pista' });
        const fila = m.h('li', { class: 'diccionario__fila' }, m.h('strong', {}, texto), sel, nota);
        fila.corregir = () => {
          const bien = sel.value === ok;
          fila.classList.toggle('es-correcta', bien);
          fila.classList.toggle('es-incorrecta', !bien);
          nota.textContent = bien ? `Bien. ${por}` : `Es ${CLASES.find(([v]) => v === ok)[1].toLowerCase()}. ${por}`;
          return bien;
        };
        return fila;
      });
      const resultado = m.h('p', { class: 'lab__pista', 'aria-live': 'polite' });
      caja.replaceChildren(
        m.h('p', { class: 'diccionario__enunciado' }, p.enunciado),
        m.h('ol', { class: 'diccionario' }, filas),
        m.h('div', { class: 'lab__botones' },
          m.boton('Corregir', () => {
            const bien = filas.filter((f) => f.corregir()).length;
            resultado.textContent = `${bien} de ${filas.length} bien clasificados.`;
          }, { variante: 'primario', icono: 'ok' })),
        resultado);
    };
    m.panel.append(m.selector({ etiqueta: 'Problema', opciones: PROBLEMAS.map((p, i) => [i, p.titulo]), valor: 0, alCambiar: (v) => pintar(+v) }));
    pintar(0);
  },
};
