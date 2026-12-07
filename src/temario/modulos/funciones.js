const r = String.raw;

export default {
  intro: r`Un problema grande se parte en **subproblemas**, y cada subproblema se resuelve con una **función**: un bloque con nombre que recibe datos (**parámetros**) y puede devolver un resultado (**return**). Los parciales piden casi siempre "a través de una función **con tipo**" o "**sin tipo**", y "mostrar el resultado en main". Acá está qué significa eso en C y en Python.`,
  teoria: [
    {
      id: 'subproblemas', titulo: 'Subproblemas y subrutinas',
      texto: r`La mayoría de los problemas son **compuestos**: se dividen en subproblemas cada vez más simples (diseño descendente). Cada uno se programa como una **subrutina** (función o procedimiento). Ventajas:

- **Abstracción**: quien usa ~promedio(v, n)~ no necesita saber cómo está hecha.
- **Reutilización**: se escribe una vez y se llama todas las veces que haga falta.
- **Menos errores**: cada función es chica y se prueba por separado.
- **Trabajo en equipo**: cada persona programa funciones distintas.

Cuando se **llama** a una función, el programa salta a su código, lo ejecuta y **vuelve** al punto donde se la llamó. En el diagrama, la llamada es un rectángulo con barras laterales y la función tiene su propio diagrama, que empieza con su nombre y termina con ~Retornar~.`,
    },
    {
      id: 'def', titulo: 'Definir y llamar una función',
      texto: r`~~~python
def factorial(n):
    f = 1
    for i in range(2, n + 1):
        f = f * i
    return f

def main():
    num = int(input('n: '))
    print('Factorial:', factorial(num))

if __name__ == '__main__':
    main()
~~~
~~~c
#include <stdio.h>

int factorial(int n);   /* prototipo */

int main() {
    int num;
    printf("n: ");
    scanf("%d", &num);
    printf("Factorial: %d\n", factorial(num));
    return 0;
}

int factorial(int n) {
    int f = 1, i;
    for (i = 2; i <= n; i++) {
        f = f * i;
    }
    return f;
}
~~~

- La **cabecera** tiene el nombre y los **parámetros formales** (~n~). Al llamar, se pasan los **parámetros actuales** o argumentos (~num~): el valor de ~num~ se copia en ~n~.
- ~return~ termina la función y devuelve el valor.
- En C, cada función declara el **tipo que devuelve** (~int~) y el de cada parámetro. Si la función está escrita después de ~main~, hace falta el **prototipo** arriba.
- En Python, ~if __name__ == '__main__': main()~ arranca el programa (así lo escriben las fichas).
- Las variables creadas dentro de una función son **locales**: existen solo mientras la función se ejecuta.`,
    },
    {
      id: 'con-sin-tipo', titulo: 'Funciones con tipo y sin tipo',
      texto: r`| | C | Python |
|---|---|---|
| **Con tipo** | declara un tipo de retorno (~int~, ~float~) y devuelve un valor con ~return valor;~ | ~def~ con ~return valor~ |
| **Sin tipo** | ~void~: no devuelve nada | ~def~ sin ~return~ (devuelve ~None~) |

Cuando el parcial pide "una función **sin tipo** que calcule X y mostrar X en main", en C la función tiene que dejar el resultado en una variable de main, y para eso recibe un **puntero** a esa variable (ver *Parámetros*):

~~~c
void calcular_total(float v[], int n, float *total) {
    int i;
    *total = 0;
    for (i = 0; i < n; i++) {
        *total += v[i];
    }
}
/* en main: calcular_total(pesos, n, &total); printf("%.2f", total); */
~~~

En Python no existen los punteros a variables simples. Lo natural es **devolver** el resultado con ~return~ (aunque sean varios: ~return total, mayor~). Si el enunciado exige una función "sin return", la alternativa es que modifique una **lista** que recibe (las listas se pasan por referencia) o que muestre el resultado ella misma.

> Regla de la cátedra: **no usar variables globales**. Todo lo que una función necesita entra por parámetros, y todo lo que produce sale por ~return~ (o por puntero en C).`,
    },
    {
      id: 'carga', titulo: 'La función de carga',
      texto: r`Casi todos los parciales piden "la carga de los datos se realiza mediante una función". Patrón para un vector:

~~~python
def cargar(n):
    v = [0] * n
    for i in range(n):
        v[i] = float(input('Peso de la pieza ' + str(i) + ': '))
    return v

def main():
    n = int(input('Cantidad de piezas: '))
    pesos = cargar(n)
~~~
~~~c
void cargar(float v[], int n) {
    int i;
    for (i = 0; i < n; i++) {
        printf("Peso de la pieza %d: ", i);
        scanf("%f", &v[i]);
    }
}
/* en main: float pesos[100]; … cargar(pesos, n); */
~~~

En C el arreglo se declara en ~main~ con un tamaño máximo y la función lo llena: los arreglos en C se pasan **siempre por referencia**, así que una función ~void~ alcanza.`,
    },
  ],
  ejercicios: [
    {
      id: 'e1', fuente: 'Ficha 8', lab: 'funciones-paso-a-paso',
      enunciado: r`Escribí ~menor(a, b)~ que devuelva el menor de dos números y usala para el menor de tres.`,
      pasos: [
        r`~~~python
def menor(a, b):
    if a < b:
        return a
    return b

def main():
    x = int(input('x: '))
    y = int(input('y: '))
    z = int(input('z: '))
    print('Menor:', menor(menor(x, y), z))
~~~
~~~c
int menor(int a, int b) {
    if (a < b) {
        return a;
    }
    return b;
}
/* en main: printf("Menor: %d\n", menor(menor(x, y), z)); */
~~~`,
        r`La llamada interna se resuelve primero y su resultado pasa como argumento de la externa.`,
      ],
    },
    {
      id: 'e2', fuente: 'Primer parcial 2024',
      enunciado: r`Reciclado: cada persona que entrega 30 envases o más recibe un plantín. "Esta comprobación debe implementarse a través de una función con tipo".`,
      pasos: [
        r`La comprobación devuelve un valor lógico: es una función **con tipo** (~int~ en C, ~bool~ en Python).
~~~python
def recibe_plantin(envases):
    return envases >= 30
~~~
~~~c
int recibe_plantin(int envases) {
    return envases >= 30;
}
~~~`,
        r`En main: ~if recibe_plantin(envases): con_plantin += 1~. El ejercicio entero está en *Parciales resueltos*.`,
      ],
    },
    {
      id: 'e3', fuente: 'Ficha 8',
      enunciado: r`¿Qué muestra?
~~~python
def doble(x):
    x = x * 2
    return x

a = 5
b = doble(a)
print(a, b)
~~~`,
      pasos: [
        r`El valor de ~a~ se copia en el parámetro ~x~. Cambiar ~x~ no cambia ~a~.`,
      ],
      respuesta: r`5 10.`,
    },
    {
      id: 'e4', fuente: 'Ficha 8',
      enunciado: r`Encontrá el error:
~~~python
def promedio(v, n):
    suma = 0
    for i in range(n):
        suma += v[i]
    prom = suma / n

p = promedio([4, 6], 2)
print(p)
~~~`,
      pasos: [
        r`La función calcula ~prom~ pero **no lo devuelve**: no tiene ~return~, así que devuelve ~None~ y se muestra ~None~.`,
        r`Además ~prom~ es local: no existe fuera de la función. Falta ~return suma / n~.`,
      ],
    },
    {
      id: 'e5', fuente: 'Primer parcial 2024',
      enunciado: r`Limones: el precio de la tonelada se ingresa en main y "a través de una función con tipo" se calcula el valor de la producción de las 25 hectáreas (vector ya cargado). ¿Qué parámetros recibe la función?`,
      pasos: [
        r`Necesita el vector de toneladas, su tamaño y el precio: ~valor_produccion(toneladas, 25, precio)~.`,
        r`Devuelve ~precio * (suma de las toneladas)~: es con tipo (~float~).`,
      ],
    },
  ],
  preguntas: [
    { id: 'm08-q1', p: r`¿Qué devuelve en Python una función que no tiene ~return~?`, opciones: ['0', 'Nada: da error usarla', 'None', 'El último valor calculado'], ok: 2, por: r`Devuelve ~None~. Es el equivalente de una función ~void~ de C.` },
    { id: 'm08-q2', p: r`En C, ¿qué es una función "sin tipo"?`, opciones: ['Una función sin parámetros', 'Una función void, que no devuelve valor', 'Una función sin nombre', 'Una función que devuelve int'], ok: 1, por: r`~void~ indica que no devuelve nada.` },
    { id: 'm08-q3', p: r`¿Para qué sirve el prototipo en C?`, opciones: ['Para ejecutar más rápido', 'Para que el compilador conozca la función antes de su definición', 'Para que la función se ejecute antes que main, apenas arranca el programa', 'Es obligatorio en todas las funciones'], ok: 1, por: r`Si la función se define después de ~main~, el prototipo le dice al compilador su tipo y sus parámetros.` },
    { id: 'm08-q4', p: r`Los parámetros que aparecen en la cabecera de la función se llaman…`, opciones: ['actuales', 'formales', 'globales', 'argumentos de main'], ok: 1, por: r`Formales en la definición; actuales (o argumentos) en la llamada.` },
    { id: 'm08-q5', p: r`¿Qué pasa con las variables locales de una función cuando termina?`, opciones: ['Siguen existiendo', 'Se convierten en globales', 'Dejan de existir', 'Se guardan en el disco'], ok: 2, por: r`Se crean al llamar a la función y desaparecen cuando termina.` },
    { id: 'm08-q6', p: r`"No usar variables globales" significa que…`, opciones: ['no se pueden usar funciones', 'los datos entran por parámetros y los resultados salen por return o punteros', 'todas las variables se declaran dentro de main y las funciones las leen desde ahí', 'no se puede usar print'], ok: 1, por: r`Cada función recibe lo que necesita por parámetros y entrega lo que produce, sin depender de variables declaradas fuera.` },
  ],
};
