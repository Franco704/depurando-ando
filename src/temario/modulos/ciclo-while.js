const r = String.raw;

export default {
  intro: r`El ciclo ~while~ repite un bloque **mientras** una condición sea verdadera. Es el ciclo de "no sé cuántos datos vienen": la carga termina con un valor especial (un cero, un negativo) o se repite hasta que el dato sea válido. La mitad de los ejercicios del primer parcial son exactamente esto.`,
  teoria: [
    {
      id: 'while', titulo: 'El ciclo while',
      texto: r`~~~python
while condicion:
    instrucciones   # el cuerpo del ciclo
~~~
~~~c
while (condicion) {
    instrucciones;  /* el cuerpo del ciclo */
}
~~~

Se evalúa la condición; si es verdadera se ejecuta el cuerpo y se vuelve a evaluar; cuando es falsa, el programa sigue después del ciclo. Es un ciclo **0-N**: si la condición es falsa de entrada, el cuerpo no se ejecuta nunca.

Dentro del cuerpo **algo tiene que cambiar** la condición. Si no, el ciclo es infinito: ~while x != 0:~ sin volver a leer ~x~ no termina jamás.

En el diagrama: el rombo con la condición; por V se baja al cuerpo y al final una flecha **vuelve arriba**, al rombo; por F se sale.`,
    },
    {
      id: 'contadores', titulo: 'Contadores y acumuladores',
      texto: r`- Un **contador** suma una cantidad fija cada vez que pasa algo: ~cant = cant + 1~ (en C también ~cant++~). Cuenta *cuántos*.
- Un **acumulador** suma una cantidad variable: ~suma = suma + x~ (en C ~suma += x~). Junta *cuánto*.

Los dos se **inicializan antes** del ciclo (casi siempre en 0) y se usan **después**. Con ellos salen el promedio (~suma / cant~) y los porcentajes (~cant_cumplen * 100 / cant_total~).

> Antes de dividir, preguntá si el divisor es cero: si no se ingresó ningún dato, ~cant~ vale 0.`,
    },
    {
      id: 'centinela', titulo: 'Carga con corte: la lectura adelantada',
      texto: r`Cuando la carga termina con un valor de corte (un *centinela*, como el 0), se usa el patrón de **lectura adelantada**: se lee una vez **antes** del ciclo y otra vez **al final** del cuerpo. Así el valor de corte nunca se procesa como un dato.

~~~python
suma = 0
cant = 0
x = float(input('Valor (0 para terminar): '))
while x != 0:
    suma = suma + x
    cant = cant + 1
    x = float(input('Valor (0 para terminar): '))
if cant > 0:
    print('Promedio:', suma / cant)
else:
    print('No hubo valores')
~~~
~~~c
#include <stdio.h>

int main() {
    float x, suma = 0;
    int cant = 0;
    printf("Valor (0 para terminar): ");
    scanf("%f", &x);
    while (x != 0) {
        suma = suma + x;
        cant = cant + 1;
        printf("Valor (0 para terminar): ");
        scanf("%f", &x);
    }
    if (cant > 0) {
        printf("Promedio: %.2f\n", suma / cant);
    } else {
        printf("No hubo valores\n");
    }
    return 0;
}
~~~

Cuando cada registro tiene varios datos (número de medidor, lectura actual, lectura anterior), solo el **primero** se lee adelantado; los demás se leen dentro del ciclo, porque solo existen si el registro no es el de corte.`,
    },
    {
      id: 'validacion', titulo: 'Validar un dato',
      texto: r`"Verificar que el valor ingresado sea de tres dígitos; si no, pedirlo de nuevo". Es un ~while~ cuya condición es **la del dato inválido**:

~~~python
n = int(input('Número de tres dígitos: '))
while n < 100 or n > 999:
    print('Error: debe tener tres dígitos')
    n = int(input('Número de tres dígitos: '))
~~~
~~~c
printf("Número de tres dígitos: ");
scanf("%d", &n);
while (n < 100 || n > 999) {
    printf("Error: debe tener tres dígitos\n");
    printf("Número de tres dígitos: ");
    scanf("%d", &n);
}
~~~

Ojo con la negación: "válido" es ~n >= 100 and n <= 999~; "inválido" es ~n < 100 or n > 999~ (por De Morgan, el ~and~ se vuelve ~or~). En C también se puede escribir con ~do { … } while (cond);~, que siempre entra al menos una vez.`,
    },
    {
      id: 'mayor', titulo: 'El mayor y el menor de una serie',
      texto: r`Para el mayor se necesita un valor con qué comparar el primer dato. Hay dos formas:

1. **Bandera del primero**: si es el primer dato (~cant == 1~), es el mayor por ahora; después, se compara. Sirve siempre.
2. **Valor inicial extremo**: ~mayor = 0~ solo sirve si todos los datos son positivos. Para el menor, uno muy grande; en Python existe ~float('inf')~.

Si además se pide *a quién* pertenece el mayor (el número de abonado, la facultad), se guarda junto con el valor: cuando ~x > mayor~ se actualizan **los dos**, ~mayor = x~ y ~quien = abonado~.`,
    },
  ],
  ejercicios: [
    {
      id: 'e1', fuente: 'Primer parcial 2023', lab: 'ciclo-while',
      enunciado: r`En una feria de libros se ingresan las edades de una cantidad indeterminada de personas (termina con 0). Mostrar la edad media, el total de personas y el porcentaje de jubilados (más de 65 años).`,
      pasos: [
        r`Contador de personas, acumulador de edades y contador de jubilados, todos en 0 antes del ciclo. Lectura adelantada de la edad.`,
        r`~~~python
total = 0
suma = 0
jubilados = 0
edad = int(input('Edad (0 termina): '))
while edad != 0:
    total += 1
    suma += edad
    if edad > 65:
        jubilados += 1
    edad = int(input('Edad (0 termina): '))
if total > 0:
    print('Edad media:', suma / total)
    print('Personas:', total)
    print('Porcentaje de jubilados:', jubilados * 100 / total)
~~~
~~~c
#include <stdio.h>

int main() {
    int edad, total = 0, suma = 0, jubilados = 0;
    printf("Edad (0 termina): ");
    scanf("%d", &edad);
    while (edad != 0) {
        total++;
        suma += edad;
        if (edad > 65) {
            jubilados++;
        }
        printf("Edad (0 termina): ");
        scanf("%d", &edad);
    }
    if (total > 0) {
        printf("Edad media: %.2f\n", (float) suma / total);
        printf("Personas: %d\n", total);
        printf("Porcentaje de jubilados: %.2f\n", jubilados * 100.0 / total);
    }
    return 0;
}
~~~`,
        r`La versión completa, con funciones como pide el parcial, está en *Parciales resueltos*.`,
      ],
    },
    {
      id: 'e2', fuente: 'Ficha 5', lab: 'ciclo-while',
      enunciado: r`Validá que una nota esté entre 1 y 10 y, si no, pedila otra vez.`,
      pasos: [
        r`Condición del ciclo: la nota es **inválida**: ~nota < 1 or nota > 10~.`,
        r`Se lee antes del ciclo y se vuelve a leer adentro, después del mensaje de error.`,
      ],
    },
    {
      id: 'e3', fuente: 'Ficha 5',
      enunciado: r`Contá cuántos dígitos tiene un entero positivo usando ~//~.`,
      pasos: [
        r`Mientras queden dígitos (~n > 0~), sacarle uno (~n = n // 10~) y contarlo:
~~~python
n = int(input('n: '))
cifras = 0
while n > 0:
    n = n // 10
    cifras += 1
print('Cifras:', cifras)
~~~
~~~c
scanf("%d", &n);
cifras = 0;
while (n > 0) {
    n = n / 10;
    cifras++;
}
printf("Cifras: %d\n", cifras);
~~~`,
        r`Con 4072: 407, 40, 4, 0 → 4 cifras. ¿Qué pasa con n = 0? Muestra 0 cifras: habría que tratarlo aparte.`,
      ],
    },
    {
      id: 'e4', fuente: 'Primer parcial 2023',
      enunciado: r`Una empresa de energía ingresa el número de medidor y las lecturas actual y anterior de cada usuario; termina con medidor 0. Mostrar el consumo de cada uno y el consumo total.`,
      pasos: [
        r`Lectura adelantada **solo del medidor**; las lecturas se piden adentro.`,
        r`Consumo = actual − anterior; se muestra en cada vuelta y se acumula en ~total~.`,
        r`Resolución completa con la función sin tipo en *Parciales resueltos*, 28/07/2023 tema 2.`,
      ],
    },
    {
      id: 'e5', fuente: 'Ficha 5',
      enunciado: r`¿Cuántas veces se ejecuta el cuerpo? ~i = 10~ / ~while i > 0:~ / ~i = i - 3~`,
      pasos: [
        r`i toma 10, 7, 4, 1 (las cuatro son > 0) y después −2, que corta.`,
      ],
      respuesta: r`Cuatro veces; al salir, i = −2.`,
    },
  ],
  preguntas: [
    { id: 'm05-q1', p: r`¿Cuántas veces como mínimo se ejecuta el cuerpo de un while?`, opciones: ['Cero', 'Una', 'Dos', 'Depende del lenguaje'], ok: 0, por: r`La condición se evalúa antes de entrar: si es falsa de entrada, el cuerpo no se ejecuta. Es un ciclo 0-N.` },
    { id: 'm05-q2', p: r`¿Por qué se lee el dato antes del while en la carga con corte?`, opciones: ['Por costumbre', 'Para que la condición tenga un valor que evaluar y el centinela no se procese', 'Porque Python lo exige', 'Para que el ciclo se ejecute siempre al menos una vez, como un do-while'], ok: 1, por: r`Con la lectura adelantada la condición se evalúa con un dato real, y cuando llega el 0 el ciclo termina sin procesarlo.` },
    { id: 'm05-q3', p: r`La condición para seguir pidiendo un número que debe estar entre 1 y 100 es…`, opciones: ['n >= 1 and n <= 100', 'n < 1 or n > 100', 'n < 1 and n > 100', 'n != 100'], ok: 1, por: r`El ciclo repite mientras el dato sea **inválido**: menor que 1 **o** mayor que 100.` },
    { id: 'm05-q4', p: r`¿Qué diferencia hay entre un contador y un acumulador?`, opciones: ['Ninguna', 'El contador suma una cantidad fija; el acumulador, una variable', 'El contador se usa en el while y el acumulador solo en el for, nunca al revés', 'El contador solo existe en C'], ok: 1, por: r`~cant += 1~ cuenta cuántos; ~suma += x~ junta cuánto.` },
    { id: 'm05-q5', p: r`En C, ~int suma = 0, cant = 3;~ ¿qué imprime ~printf("%.2f", suma / cant)~ si suma vale 10?`, opciones: ['3.33', '3.00', 'Basura o un valor erróneo, porque se pasa un int donde se espera un float', '3'], ok: 2, por: r`~suma / cant~ es un ~int~ y ~%f~ espera un ~double~: el comportamiento es indefinido. Hay que escribir ~(float) suma / cant~.` },
    { id: 'm05-q6', p: r`Si se pide el mayor y los datos pueden ser negativos, ¿qué conviene?`, opciones: ['mayor = 0 antes del ciclo', 'Tomar el primer dato como mayor (bandera del primero)', 'mayor = -1, que es menor que cualquier dato que se pueda ingresar', 'No hace falta inicializar'], ok: 1, por: r`Con ~mayor = 0~, si todos son negativos el resultado sería 0, que ni siquiera se ingresó.` },
  ],
};
