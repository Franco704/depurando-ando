const r = String.raw;

export default {
  intro: r`Fichas 9 y 10: qué pasa exactamente cuando se pasa un parámetro (¿se copia el valor o se comparte el dato?), cómo devolver varios resultados, parámetros con valor por defecto y por palabra clave, y cómo repartir un programa en **módulos** que se importan.`,
  teoria: [
    {
      id: 'valor', titulo: 'Paso por valor y por referencia',
      texto: r`- **Por valor**: la función recibe una **copia**. Si la modifica, el original no cambia.
- **Por referencia**: la función recibe **acceso al mismo dato**. Si lo modifica, el cambio se ve afuera.

**En C** todo se pasa por valor, salvo los arreglos (que se pasan como la dirección de su primer elemento). Para que una función modifique una variable simple de quien la llama, se le pasa su **dirección** con ~&~ y la función la recibe como **puntero** (~*~):

~~~c
#include <stdio.h>

void intercambiar(int *a, int *b) {
    int aux = *a;
    *a = *b;
    *b = aux;
}

int main() {
    int x = 3, y = 8;
    intercambiar(&x, &y);
    printf("%d %d\n", x, y);   /* 8 3 */
    return 0;
}
~~~

~*a~ se lee "lo apuntado por a": la variable ~x~ de main.

**En Python** se pasa una referencia al objeto, y lo que importa es si el objeto es **mutable**:

- ~int~, ~float~, ~str~, ~bool~ y tuplas son **inmutables**: asignar al parámetro crea un objeto nuevo y el original no cambia. Se comportan como por valor.
- Las **listas** (y los diccionarios y los registros) son **mutables**: ~v[i] = 0~ dentro de la función cambia la lista de afuera.

~~~python
def poner_en_cero(v):
    for i in range(len(v)):
        v[i] = 0       # modifica la lista original

def incrementar(x):
    x = x + 1          # crea un int nuevo: el de afuera no cambia

datos = [4, 7, 1]
n = 5
poner_en_cero(datos)
incrementar(n)
print(datos, n)        # [0, 0, 0] 5
~~~`,
    },
    {
      id: 'varios', titulo: 'Devolver varios resultados',
      texto: r`En Python, ~return~ puede devolver varios valores separados por comas (una **tupla**) y quien llama los recibe en varias variables:

~~~python
def estadisticas(v):
    mayor = menor = v[0]
    suma = 0
    for x in v:
        suma += x
        if x > mayor:
            mayor = x
        if x < menor:
            menor = x
    return suma / len(v), mayor, menor

prom, alto, bajo = estadisticas([1.70, 1.85, 1.62])
~~~

En C una función devuelve un solo valor; los demás se devuelven por **punteros**:

~~~c
float estadisticas(float v[], int n, float *mayor, float *menor) {
    int i;
    float suma = 0;
    *mayor = *menor = v[0];
    for (i = 0; i < n; i++) {
        suma += v[i];
        if (v[i] > *mayor) *mayor = v[i];
        if (v[i] < *menor) *menor = v[i];
    }
    return suma / n;
}
/* en main: prom = estadisticas(alturas, n, &alto, &bajo); */
~~~

Así se resuelve "a través de una función con tipo llamada calcularEstadisticas encuentre el promedio, la más alta y la más baja".`,
    },
    {
      id: 'parametros-python', titulo: 'Parámetros por defecto, por palabra clave y variables',
      texto: r`Python permite (Ficha 10):

- **Valores por defecto**: ~def potencia(base, exp=2):~. Si no se pasa ~exp~, vale 2. Van al final de la lista.
- **Por palabra clave**: ~potencia(exp=3, base=2)~ asigna por nombre, en cualquier orden.
- **Cantidad variable**: ~def sumar(*numeros):~ recibe todos los argumentos en una tupla: ~sumar(1, 2, 3)~.

~print~ usa esto: ~print(a, b, sep=', ', end='')~ cambia el separador y el final de línea. C no tiene nada de esto (salvo ~printf~, que acepta cantidad variable de argumentos).`,
    },
    {
      id: 'modulos', titulo: 'Programación modular',
      texto: r`Un **módulo** es un archivo ~.py~ con funciones que se pueden usar desde otros programas. Se **importa**:

~~~python
# archivo calculos.py
def promedio(v):
    return sum(v) / len(v)

# archivo principal.py
import calculos
print(calculos.promedio([4, 8]))

from calculos import promedio
print(promedio([4, 8]))
~~~

Las funciones **generalizadas** (o reutilizables) resuelven un problema en general, con todo lo que varía como parámetro: ~validar(minimo, maximo)~ sirve para cualquier rango, mientras que ~validar_nota()~ solo para notas.

En C, las funciones de biblioteca se incluyen con ~#include~ (~stdio.h~, ~string.h~, ~math.h~), y un programa propio se divide en archivos ~.h~ (prototipos) y ~.c~ (definiciones).

La Ficha 10 usa como ejemplo funciones de **cálculo combinatorio**: factorial, variaciones ~V(n, k) = n! / (n − k)!~ y combinaciones ~C(n, k) = n! / (k! (n − k)!)~, cada una apoyada en la anterior.`,
    },
  ],
  ejercicios: [
    {
      id: 'e1', fuente: 'Ficha 9', lab: 'valor-o-referencia',
      enunciado: r`¿Qué muestra?
~~~python
def f(a, v):
    a = 10
    v[0] = 10

x = 1
lista = [1, 2]
f(x, lista)
print(x, lista)
~~~`,
      pasos: [
        r`~a = 10~ crea un entero nuevo dentro de la función: ~x~ sigue valiendo 1.`,
        r`~v[0] = 10~ modifica la **misma** lista que ~lista~.`,
      ],
      respuesta: r`1 [10, 2].`,
    },
    {
      id: 'e2', fuente: 'Primer parcial 2023',
      enunciado: r`Escribí una función **sin tipo** en C que calcule el consumo de un usuario (lectura actual − anterior) y lo deje en una variable de main.`,
      pasos: [
        r`Sin tipo = ~void~. El resultado vuelve por un puntero:
~~~c
void calcular_consumo(int actual, int anterior, int *consumo) {
    *consumo = actual - anterior;
}
/* en main: calcular_consumo(act, ant, &consumo); printf("%d", consumo); */
~~~`,
        r`En Python: ~def calcular_consumo(actual, anterior): return actual - anterior~.`,
      ],
    },
    {
      id: 'e3', fuente: 'Ficha 10',
      enunciado: r`Escribí ~validar(minimo, maximo, mensaje)~, una función generalizada que pida un entero hasta que esté en el rango.`,
      pasos: [
        r`~~~python
def validar(minimo, maximo, mensaje):
    n = int(input(mensaje))
    while n < minimo or n > maximo:
        print('Debe estar entre', minimo, 'y', maximo)
        n = int(input(mensaje))
    return n

nota = validar(1, 10, 'Nota: ')
edad = validar(0, 120, 'Edad: ')
~~~
~~~c
int validar(int minimo, int maximo) {
    int n;
    scanf("%d", &n);
    while (n < minimo || n > maximo) {
        printf("Debe estar entre %d y %d: ", minimo, maximo);
        scanf("%d", &n);
    }
    return n;
}
~~~`,
      ],
    },
    {
      id: 'e4', fuente: 'Ficha 10',
      enunciado: r`Calculá ~C(5, 2)~ con funciones de combinatoria.`,
      pasos: [
        r`~C(n, k) = factorial(n) // (factorial(k) * factorial(n - k))~.`,
        r`5! = 120, 2! = 2, 3! = 6 → 120 / 12 = 10.`,
      ],
      respuesta: r`10 formas de elegir 2 de 5.`,
    },
    {
      id: 'e5', fuente: 'Ficha 9',
      enunciado: r`¿Por qué este ~intercambiar~ de C no funciona?
~~~c
void intercambiar(int a, int b) {
    int aux = a;
    a = b;
    b = aux;
}
~~~`,
      pasos: [
        r`~a~ y ~b~ son copias: se intercambian las copias y las variables de main quedan igual.`,
        r`Hay que recibir punteros (~int *a, int *b~), usar ~*a~ y ~*b~, y llamar con ~intercambiar(&x, &y)~.`,
      ],
    },
  ],
  preguntas: [
    { id: 'm09-q1', p: r`En C, ¿cómo recibe una función la dirección de una variable entera?`, opciones: ['int a', 'int &a', 'int *a', 'int a[]'], ok: 2, por: r`Con un puntero: ~int *a~. Al llamar se pasa ~&variable~.` },
    { id: 'm09-q2', p: r`En Python, ¿cuál de estos tipos se puede modificar dentro de una función y el cambio se ve afuera?`, opciones: ['int', 'str', 'list', 'float'], ok: 2, por: r`Las listas son mutables. Los números y las cadenas son inmutables.` },
    { id: 'm09-q3', p: r`¿Qué recibe ~prom, mx = f(v)~ si ~f~ termina con ~return a, b~?`, opciones: ['prom = (a, b) y mx queda vacío', 'prom = a y mx = b', 'Un error', 'prom = b y mx = a'], ok: 1, por: r`La tupla ~(a, b)~ se desempaqueta en las dos variables, en orden.` },
    { id: 'm09-q4', p: r`Con ~def f(a, b=3):~, ¿qué hace ~f(1)~?`, opciones: ['Error, falta b', 'a = 1 y b = 3', 'a = 3 y b = 1', 'a = 1 y b = None'], ok: 1, por: r`~b~ toma su valor por defecto.` },
    { id: 'm09-q5', p: r`¿Por qué una función de C puede cargar un arreglo de main sin punteros explícitos?`, opciones: ['Porque es global', 'Porque los arreglos se pasan como la dirección de su primer elemento', 'Porque al pasarlo se copia el arreglo completo y al terminar se copia de vuelta', 'No puede'], ok: 1, por: r`El nombre del arreglo es la dirección de su primer elemento: la función trabaja sobre el original.` },
    { id: 'm09-q6', p: r`¿Qué es una función generalizada?`, opciones: ['Una que usa variables globales', 'Una que recibe como parámetro todo lo que puede variar, para servir en muchos casos', 'Una función sin return', 'Una función guardada en un módulo aparte que se importa desde muchos programas'], ok: 1, por: r`Es reutilizable porque no tiene valores fijos adentro: ~validar(minimo, maximo)~.` },
  ],
};
