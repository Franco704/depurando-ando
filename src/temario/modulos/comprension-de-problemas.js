const r = String.raw;

export default {
  intro: r`Antes de escribir una línea de código hay que **entender el problema**: qué datos tengo, qué resultados me piden y qué relación los une. La cátedra lo formaliza con tres **diccionarios** (de datos, de resultados y de condiciones vinculantes) y en el primer parcial figura como tema propio: "comprensión de problemas, diccionarios".`,
  teoria: [
    {
      id: 'dato', titulo: 'Dato, información y tipos de datos',
      texto: r`Un **dato** es una representación formalizada de hechos, conceptos o instrucciones, adecuada para comunicarla y procesarla. Es el punto de partida para obtener un resultado. La **información** se organiza en tres niveles:

- **Entidad**: la cosa de la que se habla (un auto).
- **Atributo**: una característica de la entidad (modelo, patente).
- **Valor**: lo que cuantifica al atributo (2022, AE 405 KB).

Los datos se clasifican así:

| Clase | | Ejemplos |
|---|---|---|
| Simples | Numéricos | enteros (~3~, ~-8~) y reales (~5.3~, ~0.3~) |
| Simples | No numéricos | carácter (~'a'~, ~'4'~) y lógicos (~True~, ~False~) |
| Estructurados | Estáticos | arreglos, cadenas de caracteres, registros |
| Estructurados | Dinámicos | archivos, listas, pilas, colas, árboles, grafos |

Las **constantes** reciben un valor al principio y no cambian; las **variables** pueden cambiar durante la ejecución. A ambas se las nombra con **identificadores**.`,
    },
    {
      id: 'asignacion', titulo: 'Asignación, transferencia e intercambio',
      texto: r`La **asignación** le da un valor a una variable: ~A = 4~. La **transferencia unidireccional** copia el valor de una variable en otra: ~B = A~ (ahora las dos valen 4).

La **transferencia bidireccional** (intercambio) es el primer "problema" clásico: si hacés ~A = B~ y después ~B = A~, **perdiste** el valor original de A. Hace falta una variable **auxiliar**:

~~~python
aux = a
a = b
b = aux
~~~
~~~c
aux = a;
a = b;
b = aux;
~~~

> En Python también existe ~a, b = b, a~, pero en el parcial conviene mostrar que entendés por qué hace falta el auxiliar: es lo que se hace en C y en el diagrama.`,
    },
    {
      id: 'problema', titulo: 'Qué es un problema',
      texto: r`Según Herminia Azinián, hay un **problema** cuando hay tres elementos bien definidos: una **situación inicial**, una **situación final** u objetivo y **restricciones** sobre los métodos u operaciones permitidos. Un problema exige razonar; un **ejercicio** solo aplica un procedimiento conocido.

Los problemas elementales se clasifican en:

- **De evaluación**: a partir de los datos, con cálculos precisos, se llega al resultado (el área de un cuadrado).
- **De decisión**: a partir de los datos se plantea una condición que exige elegir (¿es par?).
- **Compuestos**: tienen una parte de evaluación y otra de decisión. *Ingresar los catetos de un triángulo rectángulo y decir si la hipotenusa es mayor que 5*: evaluar la hipotenusa y después decidir.

Para resolverlos sirven los pasos de Pólya que trae la unidad 2: **comprender** el problema (¿cuáles son los inputs, los outputs, las condiciones? dibujar un esquema), **concebir un plan** (¿vi uno parecido? ¿puedo simplificarlo?), **ejecutarlo** y **revisar** (¿puedo controlar el resultado? ¿sirve para otros problemas?).`,
    },
    {
      id: 'partes', titulo: 'Las partes de un problema',
      texto: r`Todo enunciado se desarma en tres partes:

- **Datos**: lo que se conoce. Aparecen con "se ingresa", "se conoce", "dados".
- **Resultados**: lo que se pide. Aparecen con "calcular", "determinar", "mostrar", "obtener".
- **Condiciones vinculantes**: las relaciones (fórmulas, decisiones) que llevan de los datos a los resultados.

*Ingresar el lado de un cuadrado y encontrar su área*: dato ~l~, resultado ~A~, condición vinculante ~A = l * l~.`,
    },
    {
      id: 'diccionarios', titulo: 'Los tres diccionarios',
      texto: r`Cada parte del problema se documenta en su **diccionario**. Cada identificador lleva su **formato** (tipo de dato) y una **descripción** breve.

### Diccionario de datos
- **Variables primarias**: surgen del enunciado ("se ingresan las notas").
- **Variables secundarias**: no están en el enunciado; las crea quien programa como nexo entre datos y resultados (contadores, acumuladores, auxiliares).
- **Constantes**: valores fijos del enunciado (la cantidad 3, el 20 % de descuento).

### Diccionario de resultados
Las variables que se piden y las **constantes de salida** (mensajes como "Iguales").

### Diccionario de condiciones vinculantes
Las relaciones numeradas en orden: 1, 2, 3…

Ejemplo de la cátedra, *ingresar tres valores reales y mostrar su promedio*:

| | | Identificador | Formato | Descripción |
|---|---|---|---|---|
| Variables | Primarias | A, B, C | Real | Valores ingresados |
| | Secundarias | S | Real | Suma de los tres valores |
| Constantes | | N | Entero | Cantidad de valores = 3 |

| | Identificador | Formato | Descripción |
|---|---|---|---|
| Variables | P | Real | Promedio de los tres valores |

| Número | Descripción |
|---|---|
| 1 | S = A + B + C |
| 2 | P = S / N |

> Los diccionarios no son un trámite: si no podés llenarlos, todavía no entendiste el problema. Y una variable que no aparece en ninguno es una variable que sobra.`,
    },
  ],
  ejercicios: [
    {
      id: 'e1', fuente: 'Unidad 1',
      enunciado: r`Ingresar dos valores enteros A y B. Si A es mayor que B, calcular la resta; si B es mayor que A, la suma; si son iguales, mostrar "Iguales". Armá los tres diccionarios.`,
      pasos: [
        r`**Datos**: A y B, enteros, primarias. No hacen falta secundarias ni constantes de entrada.`,
        r`**Resultados**: R (entero, resta), S (entero, suma) y la constante Mensaje1 = "Iguales" (cadena).`,
        r`**Condiciones vinculantes**: 1) si A > B entonces R = A − B; 2) si B > A entonces S = A + B; 3) si A = B mostrar Mensaje1.`,
      ],
      respuesta: r`Es un problema **compuesto**: decide (comparar) y evalúa (restar o sumar).`,
    },
    {
      id: 'e2', fuente: 'Primer parcial 2023',
      enunciado: r`*Ingresar por cada empleado el sueldo bruto; la carga termina con un cero. Calcular el monto total de sueldos netos a pagar, con un descuento del 20 % por retenciones.* Armá el diccionario de datos.`,
      pasos: [
        r`Primaria: ~sb~ (real), sueldo bruto de cada empleado.`,
        r`Secundaria: ~neto~ (real), sueldo neto de cada uno. No está en el enunciado: la creás para calcular.`,
        r`Constantes: ~DESC~ = 0.20 (real) y el valor de corte 0.`,
        r`Resultado: ~total~ (real), suma de los netos. Condiciones: 1) neto = sb × (1 − DESC); 2) total = total + neto, mientras sb ≠ 0.`,
      ],
      respuesta: r`Primaria sb; secundaria neto; constantes DESC = 0,20 y corte 0; resultado total.`,
    },
    {
      id: 'e3', fuente: 'Unidad 1',
      enunciado: r`Intercambiá los valores de A = 5 y B = 9 y hacé la prueba de escritorio.`,
      pasos: [
        r`~aux = a~ → aux = 5, a = 5, b = 9.`,
        r`~a = b~ → aux = 5, a = 9, b = 9.`,
        r`~b = aux~ → aux = 5, a = 9, b = 5.`,
      ],
      respuesta: r`A = 9 y B = 5. Sin ~aux~, el 5 se habría perdido en el segundo paso.`,
    },
    {
      id: 'e4', fuente: 'Unidad 1',
      enunciado: r`Clasificá: a) calcular el IVA de un precio; b) decir si un año es bisiesto; c) calcular el área de un círculo y decir si supera 100.`,
      pasos: [
        r`a) Evaluación: un cálculo directo, ~iva = precio * 0.21~.`,
        r`b) Decisión: hay que preguntar por divisibilidad (por 4, por 100, por 400).`,
        r`c) Compuesto: primero evaluar el área y después decidir si es mayor que 100.`,
      ],
    },
    {
      id: 'e5', fuente: 'Unidad 2',
      enunciado: r`¿Es un algoritmo informático? *Ingresar dos enteros A y B, calcular y mostrar A / B.*`,
      pasos: [
        r`Revisá las cuatro condiciones de Knuth: secuencial, definido, general y finito.`,
        r`Si B = 0 la división no está definida: no es **definido** ni **general** (no sirve para todo el universo de datos).`,
        r`Se arregla con una decisión: si B = 0 mostrar un mensaje; si no, dividir.`,
      ],
      respuesta: r`Tal como está, no. Agregando el control de B = 0, sí.`,
    },
  ],
  preguntas: [
    { id: 'm01-q1', p: r`En el enunciado "*se ingresan las notas de N alumnos y se pide el promedio*", ¿qué es el acumulador de las notas?`, opciones: ['Una variable primaria', 'Una variable secundaria', 'Una constante', 'Un resultado'], ok: 1, por: r`No aparece en el enunciado: la crea quien programa como nexo entre los datos (las notas) y el resultado (el promedio). Eso es una variable **secundaria**.` },
    { id: 'm01-q2', p: r`¿Qué hace falta para intercambiar el valor de dos variables con transferencias unidireccionales?`, opciones: ['Nada, alcanza con a = b y b = a', 'Una variable auxiliar', 'Un ciclo', 'Una constante'], ok: 1, por: r`Con ~a = b~ el valor original de ~a~ se pierde. Se guarda antes en ~aux~.` },
    { id: 'm01-q3', p: r`"Ingresar el radio y decir si el área supera 50" es un problema…`, opciones: ['de evaluación', 'de decisión', 'compuesto', 'que no es un problema'], ok: 2, por: r`Tiene una parte de **evaluación** (calcular el área) y otra de **decisión** (comparar con 50).` },
    { id: 'm01-q4', p: r`Según Azinián, ¿cuáles son los tres elementos de un problema?`, opciones: ['Datos, proceso y salida', 'Situación inicial, situación final y restricciones', 'Entidad, atributo y valor', 'Inicio, desarrollo y fin'], ok: 1, por: r`Una situación inicial, un objetivo por alcanzar y restricciones sobre los métodos u operaciones.` },
    { id: 'm01-q5', p: r`¿En qué diccionario va el mensaje "No hay datos" que el programa debe mostrar?`, opciones: ['Datos, como constante', 'Resultados, como constante', 'Condiciones vinculantes', 'En ninguno'], ok: 1, por: r`Los mensajes que se muestran son **constantes del diccionario de resultados**.` },
    { id: 'm01-q6', p: r`En "AUTO, MODELO, 2022", ¿qué es MODELO?`, opciones: ['Entidad', 'Atributo', 'Valor', 'Identificador'], ok: 1, por: r`AUTO es la entidad, MODELO es una característica (**atributo**) y 2022 es su valor.` },
    { id: 'm01-q7', p: r`Un archivo es un dato…`, opciones: ['simple numérico', 'estructurado estático', 'estructurado dinámico', 'lógico'], ok: 2, por: r`En la clasificación de la cátedra, archivos, listas, pilas, colas, árboles y grafos son estructurados **dinámicos**; arreglos, cadenas y registros, estáticos.` },
  ],
};
