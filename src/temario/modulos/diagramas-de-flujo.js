const r = String.raw;

export default {
  intro: r`El **diagrama de flujo** dibuja el algoritmo con figuras normalizadas unidas por flechas, y la **prueba de escritorio** lo ejecuta a mano, renglón por renglón, anotando cada variable. En el primer parcial el ejercicio 1 pide las dos cosas antes del código. La prueba de escritorio automática de esta guía hace exactamente eso: probala con tus propios datos.`,
  teoria: [
    {
      id: 'algoritmo', titulo: 'Algoritmo: las cuatro condiciones de Knuth',
      texto: r`Un algoritmo es un conjunto de instrucciones que permite obtener una salida específica a partir de una entrada conocida. Para que sea un **algoritmo informático**, según Donald Knuth tiene que ser:

1. **Secuencial**: los pasos tienen un orden perfectamente definido.
2. **Definido**: cada paso está especificado sin ambigüedad para cada caso.
3. **General**: sirve para todos los casos dentro del ámbito de validez de la solución.
4. **Finito**: termina después de una cantidad finita de pasos.

*Ingresar A y B y mostrar A / B* **no** es un algoritmo informático: con B = 0 el resultado no está definido y la solución no es general.`,
    },
    {
      id: 'simbolos', titulo: 'Los símbolos del diagrama de flujo',
      texto: r`| Figura | Nombre | Para qué |
|---|---|---|
| Óvalo | Inicio / fin | Empieza y termina el diagrama (o la función: su nombre con parámetros y ~Retornar~). |
| Paralelogramo | Entrada de datos | Las variables que se leen por teclado: ~x~, ~nota~. |
| Rectángulo | Proceso | Cálculos y asignaciones: ~suma ← suma + x~. |
| Rombo | Decisión | Una condición con dos salidas, **V** y **F**. Es el único con dos salidas. |
| Pantalla (desplegado) | Salida | Lo que se muestra: ~"Promedio:", prom~. |
| Hexágono | Ciclo con contador | ~i ← 1 … N~: la repetición del ~for~. |
| Rectángulo con barras | Subproceso | Llamada a una función que tiene su propio diagrama. |
| Círculo | Conector | Une líneas (por ejemplo, donde se juntan las ramas de un si). |

En los diagramas de esta guía la asignación se escribe con flecha (~←~), como en la cátedra: ~cant ← cant + 1~ se lee "cant **toma** el valor cant + 1".

Las **ventajas** de diagramar: el dibujo se entiende rápido, ayuda a identificar las actividades, es simple de hacer y no depende del lenguaje.`,
    },
    {
      id: 'prueba', titulo: 'Prueba de escritorio',
      texto: r`Es la ejecución **a mano** del algoritmo con datos concretos para entender qué hace o verificar que cumple el enunciado, sin ejecutarlo en la computadora. Es una tabla: en la primera fila van los identificadores, y debajo los valores que va tomando cada uno.

Para *ingresar tres enteros y mostrar el promedio* con 4, 8 y 9:

| Paso | A | B | C | S | P | Pantalla |
|---|---|---|---|---|---|---|
| leer A, B, C | 4 | 8 | 9 | | | |
| S ← A + B + C | | | | 21 | | |
| P ← S / 3 | | | | | 7 | |
| mostrar P | | | | | | 7 |

Elegí datos que pongan a prueba los bordes: el primer dato ya es el de corte, todos iguales, valores negativos, el máximo al final.`,
    },
    {
      id: 'estructurada', titulo: 'Programación estructurada y diseño descendente',
      texto: r`El **teorema fundamental de la programación estructurada** (Böhm y Jacopini) dice que cualquier algoritmo se puede escribir combinando solo tres estructuras, cada una con **una entrada y una salida**:

- **Secuencial**: una instrucción después de otra.
- **De selección** (decisión): ~if~ / ~else~.
- **De repetición**: ~while~ y ~for~.

Nada de saltos arbitrarios (el viejo ~goto~). El **diseño descendente** (*top-down*) parte el problema en subproblemas más chicos, y cada uno en otros, hasta llegar a pasos simples. Es la base de las funciones.

Pautas de la cátedra para diseñar: entender el enunciado y armar los diccionarios; identificar datos de entrada y su forma de carga (¿N conocido? ¿corte con un valor?); inicializar contadores y acumuladores **antes** del ciclo; mostrar los resultados **después** del ciclo; y probar con una prueba de escritorio.`,
    },
  ],
  ejercicios: [
    {
      id: 'e1', fuente: 'Unidad 2', lab: 'prueba-de-escritorio',
      enunciado: r`Diagramá y codificá: *ingresar tres valores enteros, calcular y mostrar el promedio*.`,
      pasos: [
        r`Secuencia: entrada A, B, C → proceso S ← A + B + C → proceso P ← S / 3 → salida P.`,
        r`~~~python
a = int(input('A: '))
b = int(input('B: '))
c = int(input('C: '))
s = a + b + c
p = s / 3
print('Promedio:', p)
~~~
~~~c
#include <stdio.h>

int main() {
    int a, b, c, s;
    float p;
    printf("A: ");
    scanf("%d", &a);
    printf("B: ");
    scanf("%d", &b);
    printf("C: ");
    scanf("%d", &c);
    s = a + b + c;
    p = s / 3.0;
    printf("Promedio: %.2f\n", p);
    return 0;
}
~~~`,
        r`En C, ~s / 3~ sería división entera: con 4, 8 y 8 daría 6 en lugar de 6,67. Por eso ~3.0~.`,
      ],
    },
    {
      id: 'e2', fuente: 'Unidad 2', lab: 'prueba-de-escritorio',
      enunciado: r`Hacé la prueba de escritorio de "el mayor de una serie que termina en cero" con 7, 12, 4, 0.`,
      pasos: [
        r`Inicio: cant ← 0, mayor ← 0. Se lee x = 7.`,
        r`x ≠ 0 (V): cant = 1, como es el primero, mayor = 7. Se lee 12.`,
        r`12 ≠ 0: cant = 2, 12 > 7 → mayor = 12. Se lee 4. 4 ≠ 0: cant = 3, 4 > 12 es F. Se lee 0.`,
        r`0 ≠ 0 es F: sale del ciclo. cant > 0 → muestra "Mayor: 12".`,
      ],
      respuesta: r`Mayor: 12. Comparalo con la tabla que arma la portada.`,
    },
    {
      id: 'e3', fuente: 'Unidad 2',
      enunciado: r`¿Qué figura lleva cada instrucción? a) ~leer sueldo~ b) ~neto ← sueldo * 0.8~ c) ~¿neto > 100000?~ d) ~mostrar neto~ e) ~para i de 1 a N~`,
      pasos: [
        r`a) Paralelogramo (entrada). b) Rectángulo (proceso). c) Rombo (decisión).`,
        r`d) Pantalla o desplegado (salida). e) Hexágono (ciclo con contador).`,
      ],
    },
    {
      id: 'e4', fuente: 'Unidad 2',
      enunciado: r`Encontrá el error: un diagrama lee N, hace ~suma ← suma + x~ dentro del ciclo, y después del ciclo pone ~suma ← 0~ y muestra la suma.`,
      pasos: [
        r`La inicialización está **después** del ciclo: la suma siempre se muestra como 0.`,
        r`Además, al entrar al ciclo ~suma~ no tiene valor (en Python sería un error; en C, basura).`,
        r`Va antes del ciclo: ~suma ← 0~, después el ciclo, después mostrar.`,
      ],
    },
    {
      id: 'e5', fuente: 'Unidad 2',
      enunciado: r`Partí con diseño descendente: *leer las notas de N alumnos, mostrar el promedio y cuántos aprobaron (nota ≥ 6)*.`,
      pasos: [
        r`Subproblema 1: leer N (validando que sea positivo).`,
        r`Subproblema 2: repetir N veces: leer la nota, acumularla y, si es ≥ 6, contarla.`,
        r`Subproblema 3: calcular el promedio = suma / N y mostrar promedio y aprobados.`,
      ],
    },
  ],
  preguntas: [
    { id: 'm03-q1', p: r`¿Cuál es la única figura con dos salidas?`, opciones: ['El rectángulo', 'El rombo', 'El paralelogramo', 'El óvalo'], ok: 1, por: r`El rombo (decisión) tiene una salida por verdadero y otra por falso.` },
    { id: 'm03-q2', p: r`Un algoritmo que con ciertos datos no termina nunca no cumple la condición de ser…`, opciones: ['secuencial', 'definido', 'general', 'finito'], ok: 3, por: r`**Finito**: tiene que terminar después de una cantidad finita de pasos.` },
    { id: 'm03-q3', p: r`¿Qué es una prueba de escritorio?`, opciones: ['Compilar el programa', 'Ejecutar el algoritmo a mano, anotando los valores de las variables', 'Dibujar el diagrama', 'Ejecutar el programa en la computadora con datos de prueba y mirar la salida'], ok: 1, por: r`Una tabla con las variables y los valores que toman paso a paso, sin computadora.` },
    { id: 'm03-q4', p: r`Según el teorema de la programación estructurada, alcanza con…`, opciones: ['secuencia, selección y repetición', 'secuencia y goto', 'funciones y recursión', 'if y goto'], ok: 0, por: r`Böhm y Jacopini: tres estructuras de una entrada y una salida alcanzan para cualquier algoritmo.` },
    { id: 'm03-q5', p: r`¿Dónde se inicializa un acumulador?`, opciones: ['Dentro del ciclo', 'Antes del ciclo', 'Después del ciclo', 'No hace falta'], ok: 1, por: r`Antes: si se inicializa adentro, se pone en cero en cada vuelta y pierde lo acumulado.` },
    { id: 'm03-q6', p: r`En el diagrama, ~mostrar promedio~ va en…`, opciones: ['un paralelogramo, igual que la entrada', 'un rectángulo', 'la figura de desplegado o pantalla', 'un hexágono'], ok: 2, por: r`La salida de información va en el símbolo de desplegado; el paralelogramo es para la entrada.` },
  ],
};
