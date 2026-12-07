const r = String.raw;

export default {
  intro: r`La Ficha 1 va de la computadora al primer programa: qué es un algoritmo y un programa, cómo se representa la información en binario, y los ladrillos de Python (tipos, variables, asignación, ~print()~, ~input()~ y operadores). Cada ejemplo está también en C, que es como se tomaba hasta 2024.`,
  teoria: [
    {
      id: 'programa', titulo: 'Algoritmo, programa y lenguaje',
      texto: r`Un **algoritmo** es una secuencia finita y ordenada de pasos que resuelve un problema. Un **programa** es ese algoritmo escrito en un **lenguaje de programación** para que lo ejecute una computadora.

- **Python** es *interpretado*: el intérprete lee y ejecuta el programa instrucción por instrucción (~python3 programa.py~). Se puede probar código suelto en el *shell* (~>>>~).
- **C** es *compilado*: un compilador traduce todo el programa a código de máquina (~gcc programa.c -o programa~) y después se ejecuta el resultado.

La computadora tiene **procesador** (ejecuta instrucciones), **memoria principal** (guarda datos y programa mientras corre, se borra al apagar) y **memoria secundaria** (disco: guarda archivos de forma permanente).`,
    },
    {
      id: 'binario', titulo: 'Representación en binario',
      texto: r`Toda la información se guarda en **bits** (0 o 1). Ocho bits forman un **byte**. Con ~n~ bits se representan ~2ⁿ~ valores distintos: con un byte, 256 (de 0 a 255).

Un número en binario se lee sumando potencias de 2: ~1011~ = 1·8 + 0·4 + 1·2 + 1·1 = **11**. Para pasar de decimal a binario se divide sucesivamente por 2 y se leen los restos de abajo hacia arriba.

| Unidad | Equivale a |
|---|---|
| 1 byte | 8 bits |
| 1 KiB | 1024 bytes |
| 1 MiB | 1024 KiB |
| 1 GiB | 1024 MiB |

Los caracteres también son números: en ASCII, ~'A'~ es 65 y ~'a'~ es 97. En Python ~ord('A')~ da 65 y ~chr(65)~ da ~'A'~; en C un ~char~ es directamente un entero chico.`,
    },
    {
      id: 'variables', titulo: 'Tipos, variables y asignación',
      texto: r`Una **variable** es un nombre asociado a un lugar de memoria que guarda un valor. En Python no se declara el tipo: lo toma del valor asignado (*tipado dinámico*). En C hay que **declararla** antes de usarla.

| Tipo | Python | C | Ejemplo |
|---|---|---|---|
| Entero | ~int~ | ~int~ | ~25~ |
| Real | ~float~ | ~float~ / ~double~ | ~3.75~ |
| Cadena | ~str~ | ~char nombre[50]~ | ~'Ana'~ |
| Lógico | ~bool~ | ~int~ (0 es falso) | ~True~ |

~~~python
edad = 19
altura = 1.72
nombre = 'Ana'
aprobado = True
~~~
~~~c
int edad = 19;
float altura = 1.72;
char nombre[50] = "Ana";
int aprobado = 1;
~~~

Reglas para los identificadores: empiezan con letra o guion bajo, siguen con letras, dígitos o guiones bajos, sin espacios ni tildes, y distinguen mayúsculas (~suma~ y ~Suma~ son distintas). No pueden ser palabras reservadas (~if~, ~while~, ~int~…).

> La asignación ~x = x + 1~ no es una ecuación: se evalúa la derecha con el valor viejo de ~x~ y el resultado se guarda en ~x~.`,
    },
    {
      id: 'entrada-salida', titulo: 'Mostrar en pantalla y cargar por teclado',
      texto: r`~print()~ muestra valores separados por un espacio y termina con un salto de línea. ~input()~ muestra un mensaje, espera que se tipee algo y lo devuelve **siempre como cadena**: para usarlo como número hay que convertirlo con ~int()~ o ~float()~.

~~~python
nombre = input('Nombre: ')
edad = int(input('Edad: '))
print('Hola', nombre, 'el año que viene tenés', edad + 1)
~~~
~~~c
#include <stdio.h>

int main() {
    char nombre[50];
    int edad;
    printf("Nombre: ");
    scanf("%s", nombre);
    printf("Edad: ");
    scanf("%d", &edad);
    printf("Hola %s el año que viene tenés %d\n", nombre, edad + 1);
    return 0;
}
~~~

En C, ~printf~ usa **especificadores de formato**: ~%d~ (int), ~%f~ (float, ~%.2f~ con dos decimales), ~%c~ (char), ~%s~ (cadena). ~scanf~ necesita la **dirección** de la variable: ~&edad~ (las cadenas no llevan ~&~ porque ya son una dirección).`,
    },
    {
      id: 'operadores', titulo: 'Operadores aritméticos',
      texto: r`| Operación | Python | C | Ejemplo | Resultado |
|---|---|---|---|---|
| Suma, resta, producto | ~+ - *~ | ~+ - *~ | ~7 * 2~ | ~14~ |
| División real | ~/~ | ~/~ con algún float | ~7 / 2~ | ~3.5~ |
| División entera (div) | ~//~ | ~/~ entre enteros | ~7 // 2~ | ~3~ |
| Resto (mod) | ~%~ | ~%~ | ~7 % 2~ | ~1~ |
| Potencia | ~**~ | ~pow()~ de math.h | ~2 ** 10~ | ~1024~ |

**Cuidado con la división en C**: si los dos operandos son enteros, ~/~ trunca. ~7 / 2~ da 3. Para un promedio hay que forzar un real: ~(float) suma / n~ o ~suma / 2.0~. En Python ~/~ siempre da real.

**Precedencia**: primero ~**~, después ~*~, ~/~, ~//~, ~%~ (de izquierda a derecha), y al final ~+~ y ~-~. Los paréntesis mandan: ~(a + b) / 2~ no es lo mismo que ~a + b / 2~.

Trucos que se usan todo el tiempo: ~n % 2 == 0~ dice si ~n~ es par; ~n % 10~ es el último dígito y ~n // 10~ le saca el último dígito.`,
    },
  ],
  ejercicios: [
    {
      id: 'e1', fuente: 'Ficha 1', lab: 'binario',
      enunciado: r`Pasá 45 a binario y 110110 a decimal.`,
      pasos: [
        r`45 / 2 = 22 resto **1**; 22 / 2 = 11 resto **0**; 11 / 2 = 5 resto **1**; 5 / 2 = 2 resto **1**; 2 / 2 = 1 resto **0**; 1 / 2 = 0 resto **1**.`,
        r`Leyendo los restos de abajo hacia arriba: ~101101~.`,
        r`110110 = 32 + 16 + 4 + 2 = **54**.`,
      ],
      respuesta: r`45 = 101101 y 110110 = 54.`,
    },
    {
      id: 'e2', fuente: 'Ficha 1', lab: 'expresiones',
      enunciado: r`¿Cuánto vale cada expresión en Python? a) ~17 // 5~ b) ~17 % 5~ c) ~2 + 3 * 4 ** 2~ d) ~(2 + 3) * 4 / 2~`,
      pasos: [
        r`a) ~17 // 5~ = 3 (cociente entero). b) ~17 % 5~ = 2 (resto).`,
        r`c) Primero la potencia: ~4 ** 2~ = 16; después el producto: 3 × 16 = 48; al final 2 + 48 = **50**.`,
        r`d) Paréntesis: 5; 5 × 4 = 20; 20 / 2 = **10.0** (con ~/~ siempre da real en Python).`,
      ],
    },
    {
      id: 'e3', fuente: 'Ficha 1',
      enunciado: r`Escribí un programa que lea un número de tres cifras y muestre la suma de sus dígitos.`,
      pasos: [
        r`Con ~%~ y ~//~ se separan los dígitos: unidades ~n % 10~, decenas ~n // 10 % 10~, centenas ~n // 100~.
~~~python
n = int(input('Número de tres cifras: '))
u = n % 10
d = n // 10 % 10
c = n // 100
print('Suma de dígitos:', u + d + c)
~~~
~~~c
#include <stdio.h>

int main() {
    int n, u, d, c;
    printf("Número de tres cifras: ");
    scanf("%d", &n);
    u = n % 10;
    d = n / 10 % 10;
    c = n / 100;
    printf("Suma de dígitos: %d\n", u + d + c);
    return 0;
}
~~~`,
      ],
      respuesta: r`Con 472: 2 + 7 + 4 = 13.`,
    },
    {
      id: 'e4', fuente: 'Ficha 1',
      enunciado: r`En C, ~int a = 7, b = 2; float p = a / b;~ ¿Cuánto vale ~p~? ¿Cómo se corrige?`,
      pasos: [
        r`~a / b~ es una división entre enteros: da 3, y recién ahí se guarda en el float: ~p~ = 3.0.`,
        r`Se corrige convirtiendo antes de dividir: ~p = (float) a / b;~ que da 3.5.`,
      ],
      respuesta: r`~p~ = 3.00; con el *cast* ~(float) a / b~, 3.50.`,
    },
    {
      id: 'e5', fuente: 'Ficha 1', lab: 'prueba-de-escritorio',
      enunciado: r`Calculá el área y el perímetro de un rectángulo a partir de la base y la altura.`,
      pasos: [
        r`Datos: base y altura (reales). Resultados: área y perímetro. Condiciones: área = base × altura; perímetro = 2 × (base + altura).`,
        r`Es una estructura **secuencial**: leer, calcular, mostrar. Mirala ejecutarse en el laboratorio de prueba de escritorio (programa "Secuencia: área y perímetro").`,
      ],
    },
  ],
  preguntas: [
    { id: 'm02-q1', p: r`¿Qué devuelve ~input()~ en Python?`, opciones: ['Un int', 'Un float', 'Siempre una cadena (str)', 'Depende de lo que se tipee'], ok: 2, por: r`Siempre devuelve ~str~. Por eso se escribe ~int(input(...))~ o ~float(input(...))~ para leer números.` },
    { id: 'm02-q2', p: r`En C, ¿cuánto vale ~9 / 2~?`, opciones: ['4.5', '4', '5', '1'], ok: 1, por: r`Entre dos enteros, ~/~ es división entera: 4. Para obtener 4.5 hay que usar ~9 / 2.0~ o un cast.` },
    { id: 'm02-q3', p: r`¿Cuántos valores distintos se representan con 10 bits?`, opciones: ['10', '100', '1024', '512'], ok: 2, por: r`Con ~n~ bits hay ~2ⁿ~ combinaciones: 2¹⁰ = 1024.` },
    { id: 'm02-q4', p: r`¿Cuál es un identificador válido?`, opciones: ['2do_valor', 'valor maximo', 'while', 'valor_maximo'], ok: 3, por: r`No puede empezar con dígito, ni tener espacios, ni ser una palabra reservada.` },
    { id: 'm02-q5', p: r`¿Qué muestra ~print(7 % 3, 7 // 3)~?`, opciones: ['1 2', '2 1', '2.33 1', '1 2.33'], ok: 0, por: r`~7 % 3~ es el resto (1) y ~7 // 3~ el cociente entero (2).` },
    { id: 'm02-q6', p: r`En ~scanf("%d", &n);~, ¿para qué está el ~&~?`, opciones: ['Indica que n es entero', 'Pasa la dirección de memoria de n para que scanf pueda guardar ahí', 'Indica que n se lee como entero sin signo, en lugar de con signo', 'Es opcional'], ok: 1, por: r`~scanf~ necesita saber **dónde** guardar lo que lee: ~&n~ es la dirección de ~n~.` },
    { id: 'm02-q7', p: r`¿Qué diferencia hay entre Python y C en cómo se ejecutan?`, opciones: ['Ninguna', 'Python se interpreta instrucción por instrucción; C se compila a código de máquina antes de ejecutar', 'C se interpreta línea por línea y Python se compila entero a código de máquina antes de ejecutar', 'Los dos se compilan'], ok: 1, por: r`Python es interpretado y C es compilado (por ejemplo, con gcc).` },
  ],
};
