const r = String.raw;

export default {
  intro: r`Una función es **recursiva** cuando se llama a sí misma para resolver una versión más chica del mismo problema. Ficha 11: caso base, caso recursivo, cómo crece la **pila de llamadas** y cuándo conviene (y cuándo no) frente a un ciclo.`,
  teoria: [
    {
      id: 'definicion', titulo: 'Caso base y caso recursivo',
      texto: r`Muchas definiciones matemáticas ya son recursivas: ~n! = n × (n − 1)!~, con ~0! = 1~. Una función recursiva tiene dos partes:

- **Caso base**: un caso tan simple que se resuelve sin llamarse (~n == 0~ devuelve 1). Sin él, la recursión no termina.
- **Caso recursivo**: se resuelve usando el resultado de la función con un problema **más chico** (~n - 1~), que se acerca al caso base.

~~~python
def factorial(n):
    if n == 0:
        return 1
    return n * factorial(n - 1)
~~~
~~~c
int factorial(int n) {
    if (n == 0) {
        return 1;
    }
    return n * factorial(n - 1);
}
~~~`,
    },
    {
      id: 'pila', titulo: 'La pila de llamadas',
      texto: r`Cada llamada crea un **registro de activación** nuevo, con sus propias variables locales y parámetros, que se apila en el **stack** (pila de ejecución). ~factorial(3)~:

~~~
factorial(3) espera 3 × factorial(2)
  factorial(2) espera 2 × factorial(1)
    factorial(1) espera 1 × factorial(0)
      factorial(0) devuelve 1          ← caso base
    factorial(1) devuelve 1 × 1 = 1
  factorial(2) devuelve 2 × 1 = 2
factorial(3) devuelve 3 × 2 = 6
~~~

Primero se **apilan** las llamadas hasta el caso base; después se **desapilan** resolviendo las multiplicaciones pendientes. Si no hay caso base (o no se lo alcanza), la pila se llena: en Python, ~RecursionError~ (el límite es unas 1000 llamadas); en C, el programa termina con *stack overflow*.`,
    },
    {
      id: 'fibonacci', titulo: 'Recursión múltiple: Fibonacci',
      texto: r`La sucesión de Fibonacci: ~fib(0) = 0~, ~fib(1) = 1~, ~fib(n) = fib(n − 1) + fib(n − 2)~.

~~~python
def fib(n):
    if n <= 1:
        return n
    return fib(n - 1) + fib(n - 2)
~~~
~~~c
int fib(int n) {
    if (n <= 1) {
        return n;
    }
    return fib(n - 1) + fib(n - 2);
}
~~~

Cada llamada genera **dos**: el árbol de llamadas crece de forma exponencial y ~fib(5)~ ya calcula ~fib(2)~ tres veces. ~fib(40)~ hace cientos de millones de llamadas. La versión con un ciclo y dos variables hace 40 vueltas.`,
    },
    {
      id: 'cuando', titulo: '¿Recursión o ciclo?',
      texto: r`Todo algoritmo recursivo se puede escribir con ciclos (iterativo) y viceversa.

- **A favor** de la recursión: algunos problemas son naturalmente recursivos (recorrer estructuras anidadas, divide y vencerás como la búsqueda binaria o el *quicksort*, las Torres de Hanoi) y la solución queda corta y clara.
- **En contra**: cada llamada consume memoria de la pila y tiempo; si las llamadas repiten trabajo (Fibonacci), puede ser muchísimo más lenta.

Regla práctica: si la versión iterativa es igual de clara (factorial, sumar un vector), usá el ciclo.

La búsqueda binaria se escribe recursiva muy natural:

~~~python
def binaria(v, x, izq, der):
    if izq > der:
        return -1
    c = (izq + der) // 2
    if v[c] == x:
        return c
    if x < v[c]:
        return binaria(v, x, izq, c - 1)
    return binaria(v, x, c + 1, der)
~~~`,
    },
  ],
  ejercicios: [
    {
      id: 'e1', fuente: 'Ficha 11', lab: 'arbol-de-llamadas',
      enunciado: r`Escribí una función recursiva que sume los dígitos de un entero positivo.`,
      pasos: [
        r`Caso base: un número de una cifra (~n < 10~) devuelve ~n~.`,
        r`Caso recursivo: el último dígito más la suma de los demás: ~n % 10 + suma_digitos(n // 10)~.
~~~python
def suma_digitos(n):
    if n < 10:
        return n
    return n % 10 + suma_digitos(n // 10)
~~~
~~~c
int suma_digitos(int n) {
    if (n < 10) {
        return n;
    }
    return n % 10 + suma_digitos(n / 10);
}
~~~`,
      ],
      respuesta: r`~suma_digitos(472)~ = 2 + 7 + 4 = 13.`,
    },
    {
      id: 'e2', fuente: 'Ficha 11', lab: 'arbol-de-llamadas',
      enunciado: r`¿Cuántas llamadas hace ~fib(5)~ en total?`,
      pasos: [
        r`Llamadas(n) = 1 + Llamadas(n − 1) + Llamadas(n − 2), con Llamadas(0) = Llamadas(1) = 1.`,
        r`L(2) = 3, L(3) = 5, L(4) = 9, L(5) = 15.`,
      ],
      respuesta: r`15 llamadas para un resultado de 5.`,
    },
    {
      id: 'e3', fuente: 'Ficha 11',
      enunciado: r`Encontrá el error:
~~~python
def potencia(b, e):
    return b * potencia(b, e - 1)
~~~`,
      pasos: [
        r`No tiene caso base: ~e~ baja sin límite y termina en ~RecursionError~.`,
        r`Falta ~if e == 0: return 1~ al principio.`,
      ],
    },
    {
      id: 'e4', fuente: 'Ficha 11',
      enunciado: r`Escribí ~invertir(s)~ recursiva que devuelva la cadena al revés.`,
      pasos: [
        r`Caso base: cadena vacía o de un carácter.`,
        r`Caso recursivo: el último carácter más la inversión del resto: ~s[-1] + invertir(s[:-1])~.`,
      ],
    },
    {
      id: 'e5', fuente: 'Ficha 11',
      enunciado: r`¿Qué muestra?
~~~python
def f(n):
    if n > 0:
        f(n - 1)
        print(n)

f(3)
~~~`,
      pasos: [
        r`El ~print~ está **después** de la llamada: se ejecuta al desapilar.`,
        r`Se apilan f(3), f(2), f(1), f(0); f(0) no hace nada; al volver se muestra 1, después 2, después 3.`,
      ],
      respuesta: r`1, 2 y 3. Si el print estuviera antes de la llamada, saldrían 3, 2 y 1.`,
    },
  ],
  preguntas: [
    { id: 'm16-q1', p: r`¿Qué pasa si una función recursiva no tiene caso base?`, opciones: ['Devuelve 0', 'Se llama indefinidamente hasta agotar la pila', 'No compila', 'Se convierte en un ciclo'], ok: 1, por: r`En Python termina con ~RecursionError~; en C, con *stack overflow*.` },
    { id: 'm16-q2', p: r`¿Qué guarda cada registro de activación en la pila?`, opciones: ['El código de la función', 'Los parámetros y las variables locales de esa llamada', 'Una copia de todas las variables globales del programa en ese momento', 'El resultado final'], ok: 1, por: r`Cada llamada tiene sus propias copias.` },
    { id: 'm16-q3', p: r`¿Por qué el Fibonacci recursivo es lento?`, opciones: ['Porque usa sumas', 'Porque recalcula los mismos valores muchas veces', 'Porque las sumas de enteros grandes son más lentas que las multiplicaciones', 'No es lento'], ok: 1, por: r`Cada llamada genera dos y los subproblemas se repiten: crecimiento exponencial.` },
    { id: 'm16-q4', p: r`En el caso recursivo, el problema tiene que…`, opciones: ['ser igual', 'acercarse al caso base', 'agrandarse', 'cambiar de tipo'], ok: 1, por: r`Si no se achica hacia el caso base, nunca termina.` },
    { id: 'm16-q5', p: r`¿Cuál de estos problemas es naturalmente recursivo?`, opciones: ['Sumar dos números', 'Torres de Hanoi', 'Leer un dato', 'Mostrar un mensaje'], ok: 1, por: r`Mover n discos = mover n − 1, mover uno, mover n − 1.` },
    { id: 'm16-q6', p: r`¿Todo algoritmo recursivo tiene una versión iterativa?`, opciones: ['Sí', 'No', 'Solo en C', 'Solo si es Fibonacci'], ok: 0, por: r`Siempre se puede (en el peor caso, manejando una pila propia).` },
  ],
};
