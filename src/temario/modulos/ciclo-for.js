const r = String.raw;

export default {
  intro: r`El ~for~ es el ciclo de "sé cuántas vueltas son": N alumnos, 25 hectáreas, los 7 días de la semana. En Python recorre una **secuencia** (muy seguido la que genera ~range()~); en C es un ciclo con contador que se inicializa, se compara y se incrementa en la misma línea.`,
  teoria: [
    {
      id: 'for', titulo: 'El for de Python y el de C',
      texto: r`~~~python
for i in range(5):
    print(i)        # 0 1 2 3 4
~~~
~~~c
for (i = 0; i < 5; i++) {
    printf("%d\n", i);   /* 0 1 2 3 4 */
}
~~~

En Python, ~for variable in secuencia~ hace que la variable tome **cada elemento** de la secuencia, en orden. La secuencia puede ser un ~range~, una lista o una cadena (~for letra in 'hola'~).

En C el ~for~ tiene tres partes separadas por punto y coma: **inicialización** (una vez), **condición** (antes de cada vuelta) y **actualización** (al final de cada vuelta). Es un ~while~ escrito en una sola línea:

~~~c
i = 0;
while (i < 5) {
    printf("%d\n", i);
    i++;
}
~~~

En el diagrama de flujo se dibuja con el **hexágono** de preparación: ~i ← 0 … 4~.`,
    },
    {
      id: 'range', titulo: 'range(): desde, hasta (sin incluir) y paso',
      texto: r`| Llamada | Genera | for equivalente en C |
|---|---|---|
| ~range(5)~ | 0, 1, 2, 3, 4 | ~for (i = 0; i < 5; i++)~ |
| ~range(1, 6)~ | 1, 2, 3, 4, 5 | ~for (i = 1; i < 6; i++)~ |
| ~range(0, 10, 3)~ | 0, 3, 6, 9 | ~for (i = 0; i < 10; i += 3)~ |
| ~range(10, 0, -2)~ | 10, 8, 6, 4, 2 | ~for (i = 10; i > 0; i -= 2)~ |
| ~range(5, 5)~ | (nada) | no entra |

El **hasta no se incluye**: ~range(1, n + 1)~ va de 1 a n. Por eso para N datos se escribe ~range(n)~: da exactamente N vueltas, con ~i~ de 0 a n − 1, que son justo los índices de un vector de N elementos.`,
    },
    {
      id: 'n-datos', titulo: 'Procesar N datos',
      texto: r`Patrón de "se ingresan N valores": leer N, y repetir N veces leer y procesar.

~~~python
n = int(input('Cantidad de camiones: '))
total = 0
mayor = 0
for i in range(n):
    litros = float(input('Combustible: '))
    total += litros
    if i == 0 or litros > mayor:
        mayor = litros
        camion = i
if n > 0:
    print('Promedio:', total / n)
    print('Mayor consumo: camión', camion, 'con', mayor)
~~~
~~~c
#include <stdio.h>

int main() {
    int n, i, camion = 0;
    float litros, total = 0, mayor = 0;
    printf("Cantidad de camiones: ");
    scanf("%d", &n);
    for (i = 0; i < n; i++) {
        printf("Combustible: ");
        scanf("%f", &litros);
        total += litros;
        if (i == 0 || litros > mayor) {
            mayor = litros;
            camion = i;
        }
    }
    if (n > 0) {
        printf("Promedio: %.2f\n", total / n);
        printf("Mayor consumo: camión %d con %.2f\n", camion, mayor);
    }
    return 0;
}
~~~

La variable de control (~i == 0~) hace de bandera del primer dato.`,
    },
    {
      id: 'cual', titulo: '¿while o for?',
      texto: r`- **for**: la cantidad de repeticiones se conoce **antes** de entrar (N, 25, los 7 días, las 3 especies).
- **while**: la cantidad no se conoce y depende de los datos (hasta un cero, hasta que el dato sea válido, mientras queden dígitos).

Todo ~for~ se puede escribir como ~while~, pero no al revés con la misma claridad. En los parciales, "N tuplas", "N días" o "25 hectáreas" piden ~for~; "cantidad indeterminada" o "finaliza con cero" piden ~while~.

> No modifiques la variable de control dentro del cuerpo del ~for~. En Python no sirve (en la vuelta siguiente toma el próximo valor del range igual) y en C confunde a cualquiera que lea el código.`,
    },
  ],
  ejercicios: [
    {
      id: 'e1', fuente: 'Ficha 6', lab: 'range-a-la-vista',
      enunciado: r`¿Qué números genera cada uno? a) ~range(3, 8)~ b) ~range(20, 0, -5)~ c) ~range(1, 10, 2)~`,
      pasos: [
        r`a) 3, 4, 5, 6, 7 (el 8 no). b) 20, 15, 10, 5 (el 0 no). c) 1, 3, 5, 7, 9.`,
      ],
    },
    {
      id: 'e2', fuente: 'Ficha 6', lab: 'prueba-de-escritorio',
      enunciado: r`Mostrá la tabla de multiplicar de un número del 1 al 10.`,
      pasos: [
        r`~for i in range(1, 11):~ y en cada vuelta ~print(n, 'x', i, '=', n * i)~. En C: ~for (i = 1; i < 11; i++)~.`,
        r`Ejecutala en el laboratorio de prueba de escritorio (programa "Tabla de multiplicar").`,
      ],
    },
    {
      id: 'e3', fuente: 'Ficha 6',
      enunciado: r`Calculá la suma 1 + 2 + … + n y comparala con la fórmula de Gauss ~n·(n + 1) / 2~.`,
      pasos: [
        r`~~~python
n = int(input('n: '))
suma = 0
for i in range(1, n + 1):
    suma += i
print(suma, n * (n + 1) // 2)
~~~
~~~c
scanf("%d", &n);
suma = 0;
for (i = 1; i <= n; i++) {
    suma += i;
}
printf("%d %d\n", suma, n * (n + 1) / 2);
~~~`,
        r`Con n = 100 las dos dan 5050. El ciclo hace n sumas; la fórmula, una cuenta (lo vas a ver en *Análisis de algoritmos*).`,
      ],
    },
    {
      id: 'e4', fuente: 'Primer parcial 2024', lab: 'mayor-y-menor',
      enunciado: r`Un mozo registró las propinas de 25 mesas. Mostrá la más alta, el total y el porcentaje de mesas que no dejaron propina.`,
      pasos: [
        r`25 es fijo: ~for i in range(25)~. Tres variables: ~mayor~, ~total~ y ~sin_propina~ (contador de ceros).`,
        r`Porcentaje: ~sin_propina * 100 / 25~. La versión con vector y funciones está en *Parciales resueltos*.`,
      ],
    },
    {
      id: 'e5', fuente: 'Ficha 6',
      enunciado: r`Contá las vocales de una frase recorriéndola con ~for~.`,
      pasos: [
        r`En Python, ~for letra in frase:~ recorre carácter por carácter; ~if letra in 'aeiouAEIOU':~ cuenta.`,
        r`En C, se recorre por índice hasta el ~'\0'~ final: ~for (i = 0; frase[i] != '\0'; i++)~ (ver *Cadenas de caracteres*).`,
      ],
    },
  ],
  preguntas: [
    { id: 'm06-q1', p: r`¿Cuántas vueltas da ~for i in range(2, 9):~?`, opciones: ['9', '8', '7', '6'], ok: 2, por: r`De 2 a 8 inclusive: 9 − 2 = 7 vueltas.` },
    { id: 'm06-q2', p: r`¿Cuál es el equivalente en C de ~for i in range(10, 0, -1):~?`, opciones: ['for (i = 10; i > 0; i--)', 'for (i = 10; i >= 0; i--)', 'for (i = 0; i < 10; i++)', 'for (i = 10; i < 0; i--)'], ok: 0, por: r`Va de 10 a 1: la condición es ~i > 0~ porque el 0 no se incluye.` },
    { id: 'm06-q3', p: r`"Una empresa registra los datos de una cantidad indeterminada de envíos". ¿Qué ciclo conviene?`, opciones: ['for', 'while con corte', 'Ninguno', 'Dos for anidados'], ok: 1, por: r`Si no se sabe cuántos datos son, la cantidad de vueltas depende de los datos: ~while~ con valor de corte.` },
    { id: 'm06-q4', p: r`¿Qué valor tiene ~i~ al terminar ~for (i = 0; i < 4; i++) {}~ en C?`, opciones: ['3', '4', '5', '0'], ok: 1, por: r`Con ~i = 4~ la condición ~i < 4~ es falsa y el ciclo termina: queda en 4.` },
    { id: 'm06-q5', p: r`¿Qué muestra ~for c in 'ab': print(c * 2)~?`, opciones: ['ab ab', 'aa y bb, en dos líneas', 'a b', 'Error'], ok: 1, por: r`El for recorre la cadena letra por letra; ~'a' * 2~ es ~'aa'~.` },
    { id: 'm06-q6', p: r`¿Cuál es la parte del for de C que se ejecuta una sola vez?`, opciones: ['La condición', 'La actualización', 'La inicialización', 'El cuerpo'], ok: 2, por: r`La inicialización se ejecuta al principio; la condición antes de cada vuelta y la actualización al final de cada una.` },
  ],
};
