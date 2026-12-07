const r = String.raw;

export default {
  intro: r`Hasta acá los programas eran una línea recta. La **instrucción condicional** evalúa una expresión lógica y, según dé verdadero o falso, ejecuta un bloque u otro. Fichas 3 y 4: expresiones lógicas, operadores relacionales y conectores, condición doble, simple, anidada y ~elif~.`,
  teoria: [
    {
      id: 'expresiones', titulo: 'Expresiones lógicas',
      texto: r`Una **expresión lógica** vale verdadero o falso. Se arma con **operadores relacionales** y **conectores lógicos**.

| Significado | Python | C |
|---|---|---|
| igual / distinto | ~==~ ~!=~ | ~==~ ~!=~ |
| mayor, menor, mayor o igual, menor o igual | ~> < >= <=~ | ~> < >= <=~ |
| conjunción (y) | ~and~ | ~&&~ |
| disyunción (o) | ~or~ | ~||~ |
| negación | ~not~ | ~!~ |

Tabla de verdad: ~p and q~ es verdadera solo si las dos lo son; ~p or q~ es falsa solo si las dos son falsas; ~not p~ invierte.

**Precedencia**: primero los aritméticos, después los relacionales, después ~not~, después ~and~ y al final ~or~. Así, ~x > 0 and x < 10 or x == 100~ se lee ~(x > 0 and x < 10) or x == 100~. Ante la duda, paréntesis.

Python permite encadenar comparaciones: ~0 <= nota <= 10~. En C **no** (~0 <= nota <= 10~ compila pero hace otra cosa): se escribe ~nota >= 0 && nota <= 10~.

> Error clásico en C: ~if (x = 5)~ asigna 5 y siempre es verdadero. Para comparar es ~==~.`,
    },
    {
      id: 'doble', titulo: 'Condición doble y simple',
      texto: r`La **condición doble** tiene dos ramas. La **simple** no tiene rama falsa: si la condición es falsa, no hace nada.

~~~python
n = int(input('Número: '))
if n % 2 == 0:
    print('Es par')
else:
    print('Es impar')

if n < 0:
    print('Además es negativo')
~~~
~~~c
#include <stdio.h>

int main() {
    int n;
    printf("Número: ");
    scanf("%d", &n);
    if (n % 2 == 0) {
        printf("Es par\n");
    } else {
        printf("Es impar\n");
    }
    if (n < 0) {
        printf("Además es negativo\n");
    }
    return 0;
}
~~~

En Python el bloque se marca con la **sangría** (4 espacios) después de los dos puntos; en C, con **llaves**. En el diagrama, la rama V y la F salen del rombo y se juntan en un conector antes de seguir.`,
    },
    {
      id: 'anidadas', titulo: 'Condiciones anidadas y elif',
      texto: r`Una condición puede estar **dentro** de otra. Cuando hay varias opciones excluyentes, Python tiene ~elif~ (*else if*): se evalúan en orden y se ejecuta **solo la primera** verdadera.

~~~python
nota = int(input('Nota: '))
if nota < 1 or nota > 10:
    print('Nota inválida')
elif nota >= 8:
    print('Promociona')
elif nota >= 6:
    print('Regular')
else:
    print('Libre')
~~~
~~~c
if (nota < 1 || nota > 10) {
    printf("Nota inválida\n");
} else if (nota >= 8) {
    printf("Promociona\n");
} else if (nota >= 6) {
    printf("Regular\n");
} else {
    printf("Libre\n");
}
~~~

Como se evalúan en orden, en la rama ~elif nota >= 6~ ya se sabe que ~nota < 8~: no hace falta preguntarlo.

### Selección múltiple en C
C tiene ~switch~ para comparar una variable entera contra valores fijos (útil para códigos como 0: gallina, 1: pavo, 2: pato). Cada caso termina con ~break~. Python 3.10 tiene ~match~, pero en la cátedra se usa ~if~/~elif~.

~~~c
switch (especie) {
    case 0: gallinas += huevos; break;
    case 1: pavos += huevos; break;
    case 2: patos += huevos; break;
    default: printf("Especie inválida\n");
}
~~~`,
    },
    {
      id: 'bandera', titulo: 'Valores lógicos y banderas',
      texto: r`Una variable de tipo ~bool~ puede guardar el resultado de una condición: ~es_par = n % 2 == 0~. Se usa como **bandera** (*flag*) para recordar si algo pasó: ~encontrado = False~ al principio y ~encontrado = True~ cuando ocurre.

En C no hay ~bool~ en el C clásico: se usa ~int~ con 0 (falso) y cualquier otro valor (verdadero). Desde C99 existe ~stdbool.h~ con ~bool~, ~true~ y ~false~.

Las expresiones se evalúan **en cortocircuito**: en ~b != 0 and a / b > 2~, si ~b~ es 0 la segunda parte ni se evalúa (y no hay división por cero).`,
    },
  ],
  ejercicios: [
    {
      id: 'e1', fuente: 'Fichas 3 y 4', lab: 'caminos-del-if',
      enunciado: r`Leer tres números distintos y mostrar el mayor.`,
      pasos: [
        r`Comparar ~a~ con ~b~ y el ganador con ~c~. Con ~and~ queda corto:
~~~python
a = int(input('a: '))
b = int(input('b: '))
c = int(input('c: '))
if a > b and a > c:
    mayor = a
elif b > c:
    mayor = b
else:
    mayor = c
print('Mayor:', mayor)
~~~
~~~c
#include <stdio.h>

int main() {
    int a, b, c, mayor;
    printf("a: ");
    scanf("%d", &a);
    printf("b: ");
    scanf("%d", &b);
    printf("c: ");
    scanf("%d", &c);
    if (a > b && a > c) {
        mayor = a;
    } else if (b > c) {
        mayor = b;
    } else {
        mayor = c;
    }
    printf("Mayor: %d\n", mayor);
    return 0;
}
~~~`,
        r`Si se llega al ~elif~, ~a~ no es el mayor: alcanza con comparar ~b~ y ~c~.`,
      ],
    },
    {
      id: 'e2', fuente: 'Ficha 4',
      enunciado: r`Un año es bisiesto si es divisible por 4 y no por 100, o si es divisible por 400. Escribí la condición.`,
      pasos: [
        r`~(anio % 4 == 0 and anio % 100 != 0) or anio % 400 == 0~`,
        r`En C: ~(anio % 4 == 0 && anio % 100 != 0) || anio % 400 == 0~.`,
        r`Probá: 2024 sí, 1900 no, 2000 sí.`,
      ],
    },
    {
      id: 'e3', fuente: 'Primer parcial 2023',
      enunciado: r`Un paciente se interna si su índice es mayor que 0,6 y se opera si es mayor que 0,9. El índice válido está entre 0 y 1. Escribí las decisiones para un índice.`,
      pasos: [
        r`Primero validar, después de lo más exigente a lo menos:
~~~python
if indice < 0 or indice > 1:
    print('Índice inválido')
elif indice > 0.9:
    print('Se interna y se opera')
elif indice > 0.6:
    print('Se interna')
else:
    print('No se interna')
~~~
~~~c
if (indice < 0 || indice > 1) {
    printf("Índice inválido\n");
} else if (indice > 0.9) {
    printf("Se interna y se opera\n");
} else if (indice > 0.6) {
    printf("Se interna\n");
} else {
    printf("No se interna\n");
}
~~~`,
        r`Si el orden fuera al revés (primero ~> 0.6~), un índice de 0,95 entraría por "se interna" y nunca llegaría a "se opera".`,
      ],
    },
    {
      id: 'e4', fuente: 'Ficha 3',
      enunciado: r`¿Qué muestra este código con ~x = 15~?
~~~python
if x > 10:
    print('A')
if x > 5:
    print('B')
else:
    print('C')
~~~`,
      pasos: [
        r`Son **dos** ~if~ independientes, no un ~if~/~elif~.`,
        r`El primero muestra A. El segundo: 15 > 5, muestra B.`,
      ],
      respuesta: r`A y B, en dos líneas.`,
    },
    {
      id: 'e5', fuente: 'Primer parcial 2024', lab: 'caminos-del-if',
      enunciado: r`Una estación de servicio vende Súper (código 1) y Premium (código 2). Leé el código y los litros de una venta y calculá el importe con los precios ~p1~ y ~p2~; si el código no es 1 ni 2, mostrá "Código inválido".`,
      pasos: [
        r`~~~python
if codigo == 1:
    importe = litros * p1
elif codigo == 2:
    importe = litros * p2
else:
    importe = 0
    print('Código inválido')
~~~
~~~c
if (codigo == 1) {
    importe = litros * p1;
} else if (codigo == 2) {
    importe = litros * p2;
} else {
    importe = 0;
    printf("Código inválido\n");
}
~~~`,
      ],
    },
  ],
  preguntas: [
    { id: 'm04-q1', p: r`¿Cómo se escribe en C "x está entre 1 y 10 inclusive"?`, opciones: ['1 <= x <= 10', 'x >= 1 && x <= 10', 'x >= 1 || x <= 10', 'x => 1 and x <= 10'], ok: 1, por: r`En C no hay comparaciones encadenadas: se unen dos comparaciones con ~&&~.` },
    { id: 'm04-q2', p: r`¿Cuánto vale ~not (3 > 2 and 5 < 4)~?`, opciones: ['True', 'False', 'Error', '1'], ok: 0, por: r`~3 > 2~ es True, ~5 < 4~ es False; ~True and False~ es False; ~not False~ es **True**.` },
    { id: 'm04-q3', p: r`En una cadena ~if~/~elif~/~else~, ¿cuántas ramas se ejecutan?`, opciones: ['Todas las verdaderas', 'Exactamente una', 'Ninguna o una', 'La última verdadera'], ok: 1, por: r`Se ejecuta la primera rama cuya condición es verdadera; si ninguna lo es, el ~else~. Siempre **una**.` },
    { id: 'm04-q4', p: r`¿Qué pasa en C con ~if (n = 0)~?`, opciones: ['Compara n con 0', 'Asigna 0 a n y la condición es falsa', 'No compila', 'Asigna 0 y la condición es verdadera'], ok: 1, por: r`~=~ asigna; el valor de la asignación es 0, que en C es falso. Es un error clásico: se quería ~==~.` },
    { id: 'm04-q5', p: r`¿Qué precedencia es correcta, de mayor a menor?`, opciones: ['or, and, not', 'relacionales, not, and, or', 'and, or, relacionales', 'not, or, and'], ok: 1, por: r`Aritméticos, relacionales, ~not~, ~and~, ~or~.` },
    { id: 'm04-q6', p: r`Una condición **simple** es la que…`, opciones: ['tiene una sola comparación', 'no tiene rama falsa', 'no tiene rama verdadera', 'está dentro de otra'], ok: 1, por: r`Solo tiene la rama verdadera: si la condición es falsa, sigue de largo.` },
    { id: 'm04-q7', p: r`¿Para qué sirve el ~break~ en cada ~case~ de un ~switch~ en C?`, opciones: ['Para terminar el programa', 'Para que no siga ejecutando los casos siguientes', 'Es opcional y no cambia nada', 'Para volver a evaluar la variable del switch desde el primer case'], ok: 1, por: r`Sin ~break~ la ejecución "cae" en los casos de abajo.` },
  ],
};
