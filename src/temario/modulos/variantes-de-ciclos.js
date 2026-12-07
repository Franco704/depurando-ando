const r = String.raw;

export default {
  intro: r`La Ficha 7 completa los ciclos: ~break~ para cortar, ~continue~ para saltear una vuelta, el ~else~ de los ciclos de Python, los tres tipos generales de ciclo (0-N, 1-N y N-M) y cómo se escribe en Python el ~do-while~ que C sí tiene. También, ciclos dentro de ciclos.`,
  teoria: [
    {
      id: 'break', titulo: 'break y continue',
      texto: r`- ~break~ **corta** el ciclo de inmediato: no vuelve a evaluar la condición y sigue después del ciclo.
- ~continue~ **saltea** el resto del cuerpo y pasa a la siguiente vuelta (en el ~while~, vuelve a evaluar la condición; en el ~for~, toma el próximo valor).

Funcionan igual en Python y en C. ¿Es primo? Se busca un divisor y, apenas aparece uno, no hace falta seguir:

~~~python
n = int(input('Número: '))
primo = n > 1
for d in range(2, n):
    if n % d == 0:
        primo = False
        break
print('Es primo' if primo else 'No es primo')
~~~
~~~c
#include <stdio.h>

int main() {
    int n, d, primo;
    printf("Número: ");
    scanf("%d", &n);
    primo = n > 1;
    for (d = 2; d < n; d++) {
        if (n % d == 0) {
            primo = 0;
            break;
        }
    }
    printf(primo ? "Es primo\n" : "No es primo\n");
    return 0;
}
~~~

> Usá ~break~ con moderación: un ciclo con varias salidas es más difícil de seguir en una prueba de escritorio. Muchas veces una bandera en la condición (~while i < n and not encontrado~) se lee mejor.`,
    },
    {
      id: 'else', titulo: 'El else de los ciclos (solo Python)',
      texto: r`En Python, un ~while~ o un ~for~ pueden llevar ~else~: ese bloque se ejecuta si el ciclo terminó **normalmente**, es decir, **sin** ~break~.

~~~python
for d in range(2, n):
    if n % d == 0:
        print('No es primo: divisible por', d)
        break
else:
    print('Es primo')
~~~

C no tiene nada parecido: ahí se usa una bandera. Como no existe en C ni en el diagrama de flujo, en el parcial conviene la versión con bandera.`,
    },
    {
      id: 'tipos', titulo: 'Ciclos 0-N, 1-N y N-M',
      texto: r`| Tipo | Se ejecuta | Ejemplo | En Python | En C |
|---|---|---|---|---|
| **0-N** | cero o más veces | carga con corte | ~while cond:~ | ~while (cond)~ |
| **1-N** | al menos una vez | un menú, validar | ~while True:~ … ~if not cond: break~ | ~do { … } while (cond);~ |
| **N-M** | una cantidad conocida | N datos | ~for i in range(n):~ | ~for (…; …; …)~ |

### El ciclo 1-N
C tiene ~do-while~: primero ejecuta el cuerpo y después evalúa la condición.

~~~c
do {
    printf("Opción (1 a 3): ");
    scanf("%d", &op);
} while (op < 1 || op > 3);
~~~

Python no lo tiene: se simula con ~while True~ y un ~break~ al final cuando la condición de seguir es falsa.

~~~python
while True:
    op = int(input('Opción (1 a 3): '))
    if 1 <= op <= 3:
        break
~~~`,
    },
    {
      id: 'anidados', titulo: 'Ciclos anidados',
      texto: r`Un ciclo puede ir dentro de otro: por cada vuelta del externo, el interno da **todas** sus vueltas. Con 3 vueltas afuera y 4 adentro, el cuerpo interno se ejecuta 12 veces. Es la base del recorrido de matrices (filas por fuera, columnas por dentro).

~~~python
for i in range(1, 4):
    for j in range(1, 4):
        print(i * j, end=' ')
    print()
~~~
~~~c
for (i = 1; i < 4; i++) {
    for (j = 1; j < 4; j++) {
        printf("%d ", i * j);
    }
    printf("\n");
}
~~~

Muestra una tabla de 3 × 3. ~print(..., end=' ')~ cambia el salto de línea final por un espacio.

Un ~break~ dentro del ciclo interno corta **solo el interno**.`,
    },
  ],
  ejercicios: [
    {
      id: 'e1', fuente: 'Ficha 7', lab: 'break-y-banderas',
      enunciado: r`¿Qué muestra?
~~~python
for i in range(10):
    if i % 2 == 0:
        continue
    if i > 6:
        break
    print(i)
~~~`,
      pasos: [
        r`Los pares se saltean con ~continue~. Se muestran los impares mientras no pasen de 6.`,
        r`i = 1, 3, 5 se muestran; i = 7 es impar y > 6: ~break~.`,
      ],
      respuesta: r`1, 3 y 5.`,
    },
    {
      id: 'e2', fuente: 'Ficha 7',
      enunciado: r`Escribí un menú que se repita hasta elegir la opción 0 (salir), en Python y en C.`,
      pasos: [
        r`Es un ciclo 1-N: el menú se muestra al menos una vez.
~~~python
while True:
    print('1. Cargar  2. Listar  0. Salir')
    op = int(input('Opción: '))
    if op == 1:
        print('Cargando…')
    elif op == 2:
        print('Listando…')
    elif op == 0:
        break
~~~
~~~c
do {
    printf("1. Cargar  2. Listar  0. Salir\n");
    printf("Opción: ");
    scanf("%d", &op);
    if (op == 1) {
        printf("Cargando…\n");
    } else if (op == 2) {
        printf("Listando…\n");
    }
} while (op != 0);
~~~`,
      ],
    },
    {
      id: 'e3', fuente: 'Ficha 7', lab: 'break-y-banderas',
      enunciado: r`Buscá el primer múltiplo de 7 en una serie de números que termina en 0, sin usar ~break~.`,
      pasos: [
        r`Bandera ~encontrado = False~ y la condición del ciclo combina las dos razones para seguir:
~~~python
encontrado = False
x = int(input('x: '))
while x != 0 and not encontrado:
    if x % 7 == 0:
        encontrado = True
    else:
        x = int(input('x: '))
if encontrado:
    print('Primer múltiplo de 7:', x)
~~~`,
      ],
    },
    {
      id: 'e4', fuente: 'Ficha 7',
      enunciado: r`¿Cuántas veces se ejecuta ~print~?
~~~python
for i in range(4):
    for j in range(i):
        print(i, j)
~~~`,
      pasos: [
        r`El interno da i vueltas: 0 + 1 + 2 + 3.`,
      ],
      respuesta: r`6 veces.`,
    },
    {
      id: 'e5', fuente: 'Ficha 7',
      enunciado: r`Mostrá los números primos entre 2 y 30.`,
      pasos: [
        r`Ciclo externo sobre los candidatos; interno, la búsqueda de divisor con ~break~ (o el ~else~ del ~for~):
~~~python
for n in range(2, 31):
    for d in range(2, n):
        if n % d == 0:
            break
    else:
        print(n, end=' ')
~~~`,
      ],
      respuesta: r`2 3 5 7 11 13 17 19 23 29.`,
    },
  ],
  preguntas: [
    { id: 'm07-q1', p: r`¿Qué hace ~continue~?`, opciones: ['Termina el ciclo', 'Pasa a la siguiente vuelta sin ejecutar el resto del cuerpo', 'Repite la vuelta actual desde el principio sin volver a evaluar la condición', 'Sale del programa'], ok: 1, por: r`Saltea lo que queda del cuerpo y vuelve a la condición (o al próximo valor del for).` },
    { id: 'm07-q2', p: r`¿Cuándo se ejecuta el ~else~ de un ~for~ en Python?`, opciones: ['Siempre', 'Si el ciclo no se ejecutó nunca', 'Si el ciclo terminó sin break', 'Si hubo un break'], ok: 2, por: r`Solo si el ciclo terminó normalmente, sin ~break~.` },
    { id: 'm07-q3', p: r`¿Cómo se escribe en Python un ciclo que se ejecuta al menos una vez?`, opciones: ['do … while', 'while True con un break cuando hay que salir', 'for i in range(1)', 'No se puede'], ok: 1, por: r`Python no tiene ~do-while~: se usa ~while True~ y un ~break~.` },
    { id: 'm07-q4', p: r`Un ~break~ dentro de un ciclo anidado corta…`, opciones: ['los dos ciclos, el interno y el externo, y sigue después de ambos', 'solo el ciclo más interno que lo contiene', 'el programa', 'solo el externo'], ok: 1, por: r`Sale únicamente del ciclo en el que está escrito.` },
    { id: 'm07-q5', p: r`Validar un dato hasta que sea correcto es naturalmente un ciclo…`, opciones: ['0-N', '1-N', 'N-M', 'infinito'], ok: 1, por: r`Hay que pedirlo al menos una vez: es un 1-N (~do-while~ en C).` },
    { id: 'm07-q6', p: r`Con un for externo de 5 vueltas y uno interno de 3, ¿cuántas veces se ejecuta el cuerpo interno?`, opciones: ['8', '15', '5', '3'], ok: 1, por: r`Por cada una de las 5 vueltas externas, 3 internas: 15.` },
  ],
};
