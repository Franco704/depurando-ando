const r = String.raw;

export default {
  intro: r`Ordenar es poner los elementos de un arreglo de menor a mayor (o por algún campo). Hace falta para listar ordenado y para poder usar la búsqueda binaria. Los tres métodos **simples**, todos ~O(n²)~: **selección**, **burbuja** e **inserción**. Mirá cómo se mueve cada uno en el laboratorio de ordenamiento animado.`,
  teoria: [
    {
      id: 'seleccion', titulo: 'Selección directa',
      texto: r`Para cada posición ~i~, se busca el menor de lo que queda (de ~i~ en adelante) y se lo pone en ~i~. Después de la vuelta ~i~, las primeras ~i + 1~ casillas están ordenadas y no se tocan más.

~~~python
def seleccion(v):
    n = len(v)
    for i in range(n - 1):
        for j in range(i + 1, n):
            if v[i] > v[j]:
                v[i], v[j] = v[j], v[i]
~~~
~~~c
void seleccion(int v[], int n) {
    int i, j, aux;
    for (i = 0; i < n - 1; i++) {
        for (j = i + 1; j < n; j++) {
            if (v[i] > v[j]) {
                aux = v[i];
                v[i] = v[j];
                v[j] = aux;
            }
        }
    }
}
~~~

Es la versión que más se usa en la cátedra (compara la casilla ~i~ con cada una de las siguientes e intercambia cuando están desordenadas). Una variante más eficiente guarda el **índice** del menor y hace un solo intercambio por vuelta.

En Python, ~v[i], v[j] = v[j], v[i]~ intercambia sin variable auxiliar. En C hace falta el ~aux~ (el intercambio de la Unidad 1).`,
    },
    {
      id: 'burbuja', titulo: 'Burbuja (intercambio directo)',
      texto: r`Se comparan los elementos **vecinos** y se intercambian si están desordenados. En cada pasada, el mayor de lo que queda "sube" como una burbuja hasta el final. Si en una pasada no hubo ningún intercambio, el arreglo ya está ordenado y se puede cortar.

~~~python
def burbuja(v):
    n = len(v)
    ordenado = False
    i = 0
    while i < n - 1 and not ordenado:
        ordenado = True
        for j in range(n - 1 - i):
            if v[j] > v[j + 1]:
                v[j], v[j + 1] = v[j + 1], v[j]
                ordenado = False
        i += 1
~~~
~~~c
void burbuja(int v[], int n) {
    int i = 0, j, aux, ordenado = 0;
    while (i < n - 1 && !ordenado) {
        ordenado = 1;
        for (j = 0; j < n - 1 - i; j++) {
            if (v[j] > v[j + 1]) {
                aux = v[j];
                v[j] = v[j + 1];
                v[j + 1] = aux;
                ordenado = 0;
            }
        }
        i++;
    }
}
~~~

Con la bandera, si el arreglo ya está ordenado hace una sola pasada: mejor caso ~O(n)~.`,
    },
    {
      id: 'insercion', titulo: 'Inserción directa',
      texto: r`Como al ordenar cartas en la mano: se toma el elemento ~i~ y se lo **inserta** en su lugar dentro de la parte ya ordenada (a su izquierda), corriendo un lugar a la derecha los mayores.

~~~python
def insercion(v):
    for i in range(1, len(v)):
        x = v[i]
        j = i - 1
        while j >= 0 and v[j] > x:
            v[j + 1] = v[j]
            j -= 1
        v[j + 1] = x
~~~
~~~c
void insercion(int v[], int n) {
    int i, j, x;
    for (i = 1; i < n; i++) {
        x = v[i];
        j = i - 1;
        while (j >= 0 && v[j] > x) {
            v[j + 1] = v[j];
            j--;
        }
        v[j + 1] = x;
    }
}
~~~

El ~j >= 0~ va **primero** en la condición: si ~j~ llega a −1, el cortocircuito evita mirar ~v[-1]~ (que en Python es el último elemento, y en C, memoria ajena).`,
    },
    {
      id: 'comparacion', titulo: 'Comparación y ordenamientos rápidos',
      texto: r`| Método | Peor caso | Ya ordenado | Idea |
|---|---|---|---|
| Selección | ~O(n²)~ | ~O(n²)~ | elegir el menor de lo que queda |
| Burbuja (con bandera) | ~O(n²)~ | ~O(n)~ | intercambiar vecinos |
| Inserción | ~O(n²)~ | ~O(n)~ | insertar en la parte ordenada |

Existen métodos ~O(n log n)~ (*quicksort*, *mergesort*, *heapsort*, el *Shellsort* mejora la inserción), basados en dividir el problema. Python trae ~v.sort()~ (modifica la lista) y ~sorted(v)~ (devuelve una nueva), que usan *Timsort*, ~O(n log n)~. Para ordenar de mayor a menor: ~v.sort(reverse=True)~; por un campo: ~v.sort(key=lambda p: p.precio)~.

En el parcial se espera uno de los métodos simples escrito a mano, salvo que el enunciado permita lo contrario.`,
    },
  ],
  ejercicios: [
    {
      id: 'e1', fuente: 'Ordenamiento', lab: 'ordenamiento-animado',
      enunciado: r`Ordená ~[5, 2, 8, 1]~ por selección y mostrá el vector después de cada vuelta del ciclo externo.`,
      pasos: [
        r`i = 0: se compara v[0] con cada siguiente e intercambia cuando es mayor: [2, 5, 8, 1] → [1, 5, 8, 2].`,
        r`i = 1: 5 > 8 no; 5 > 2 sí → [1, 2, 8, 5].`,
        r`i = 2: 8 > 5 sí → [1, 2, 5, 8].`,
      ],
      respuesta: r`[1, 5, 8, 2], [1, 2, 8, 5], [1, 2, 5, 8].`,
    },
    {
      id: 'e2', fuente: 'Ordenamiento', lab: 'ordenamiento-animado',
      enunciado: r`Hacé la primera pasada de burbuja sobre ~[4, 3, 6, 1]~.`,
      pasos: [
        r`4 > 3: intercambia → [3, 4, 6, 1]. 4 > 6: no. 6 > 1: intercambia → [3, 4, 1, 6].`,
        r`El 6 (el mayor) quedó al final.`,
      ],
    },
    {
      id: 'e3', fuente: 'Ordenamiento',
      enunciado: r`Ordená un vector de registros de alumnos de **mayor a menor** por promedio.`,
      pasos: [
        r`Cambiar la comparación: ~if v[i].promedio < v[j].promedio:~ e intercambiar los registros completos.`,
      ],
    },
    {
      id: 'e4', fuente: 'Ordenamiento',
      enunciado: r`¿Cuántas comparaciones hace selección con un vector de 5 elementos?`,
      pasos: [
        r`4 + 3 + 2 + 1 = 10 = n(n − 1)/2. Siempre las mismas, esté como esté el vector.`,
      ],
      respuesta: r`10.`,
    },
    {
      id: 'e5', fuente: 'Ordenamiento', lab: 'ordenamiento-animado',
      enunciado: r`¿Qué método conviene para un vector que está casi ordenado?`,
      pasos: [
        r`Inserción (o burbuja con bandera): con pocos elementos fuera de lugar, hacen casi ~n~ operaciones.`,
        r`Selección hace siempre ~n(n − 1)/2~ comparaciones.`,
      ],
    },
  ],
  preguntas: [
    { id: 'm18-q1', p: r`¿Qué orden tiene el método de selección en el peor caso?`, opciones: ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'], ok: 2, por: r`Dos ciclos anidados que dependen de n.` },
    { id: 'm18-q2', p: r`En burbuja, ¿qué queda en su lugar después de la primera pasada?`, opciones: ['El menor, al principio', 'El mayor, al final', 'El del medio', 'Nada seguro'], ok: 1, por: r`El mayor sube intercambio tras intercambio hasta la última casilla.` },
    { id: 'm18-q3', p: r`¿Para qué sirve la bandera en burbuja?`, opciones: ['Para contar intercambios', 'Para cortar si en una pasada no hubo intercambios', 'Para marcar cuál es el mayor de la pasada y llevarlo directamente al final', 'No sirve'], ok: 1, por: r`Si no hubo intercambios, ya está ordenado.` },
    { id: 'm18-q4', p: r`¿Qué hace ~sorted(v)~ en Python?`, opciones: ['Ordena v', 'Devuelve una lista nueva ordenada y deja v igual', 'Ordena la misma lista v y además devuelve una copia ordenada', 'Da error'], ok: 1, por: r`~v.sort()~ ordena la misma lista; ~sorted~ crea otra.` },
    { id: 'm18-q5', p: r`En inserción, ¿por qué ~j >= 0~ va antes de ~v[j] > x~?`, opciones: ['Por estilo', 'Para que, si j llega a −1, no se acceda a v[j]', 'Porque comparar índices es más rápido que comparar valores del vector', 'Da igual el orden'], ok: 1, por: r`Gracias al cortocircuito, si la primera es falsa la segunda no se evalúa.` },
    { id: 'm18-q6', p: r`En C, ¿qué hace falta para intercambiar dos elementos?`, opciones: ['Nada', 'Una variable auxiliar', 'La función swap de stdio.h', 'Un puntero'], ok: 1, por: r`~aux = a; a = b; b = aux;~` },
  ],
};
