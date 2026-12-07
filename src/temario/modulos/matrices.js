const r = String.raw;

export default {
  intro: r`Una **matriz** organiza los datos en filas y columnas: unidades vendidas por electrodoméstico (filas) y sucursal (columnas), ventas por empleado y día de la semana. Cada elemento se accede con **dos índices**, ~m[f][c]~. Es el ejercicio 1 de casi todos los segundos parciales: cargar, totalizar por fila o por columna, y encontrar el mayor o el menor total.`,
  teoria: [
    {
      id: 'crear', titulo: 'Crear y recorrer una matriz',
      texto: r`En Python una matriz es una **lista de listas**: cada fila es una lista. Se crea por comprensión (Ficha 13):

~~~python
filas, columnas = 3, 7
m = [[0] * columnas for f in range(filas)]
m[1][4] = 25             # fila 1, columna 4
print(len(m), len(m[0])) # 3 7
~~~
~~~c
#define FILAS 3
#define COLUMNAS 7
int m[FILAS][COLUMNAS] = {0};
m[1][4] = 25;
~~~

> No crees la matriz con ~[[0] * columnas] * filas~: repite **la misma fila** tres veces, y cambiar ~m[0][0]~ cambia las tres. La comprensión crea una fila nueva por vuelta.

El recorrido **por filas** usa un ~for~ de filas por fuera y uno de columnas por dentro:

~~~python
def cargar(m):
    for f in range(len(m)):
        for c in range(len(m[f])):
            m[f][c] = int(input('Fila ' + str(f) + ', columna ' + str(c) + ': '))
~~~
~~~c
void cargar(int m[][COLUMNAS], int filas) {
    int f, c;
    for (f = 0; f < filas; f++) {
        for (c = 0; c < COLUMNAS; c++) {
            printf("Fila %d, columna %d: ", f, c);
            scanf("%d", &m[f][c]);
        }
    }
}
~~~

En C, al pasar una matriz a una función hay que indicar el tamaño de las **columnas** (~int m[][COLUMNAS]~): el compilador lo necesita para calcular dónde empieza cada fila. Las filas pueden ir vacías.`,
    },
    {
      id: 'totales', titulo: 'Totales por fila y por columna',
      texto: r`- **Total de una fila** ~f~: se fija la fila y se recorren las columnas.
- **Total de una columna** ~c~: se fija la columna y se recorren las filas. Para todas las columnas, el ciclo de **columnas va afuera**.

~~~python
def sucursal_mayor(m):
    """Columna (sucursal) con más unidades vendidas."""
    mejor, mayor = 0, -1
    for c in range(len(m[0])):
        total = 0
        for f in range(len(m)):
            total += m[f][c]
        if total > mayor:
            mayor, mejor = total, c
    return mejor

def promedio_fila(m, f):
    return sum(m[f]) / len(m[f])
~~~
~~~c
int sucursal_mayor(int m[][COLUMNAS], int filas) {
    int f, c, total, mejor = 0, mayor = -1;
    for (c = 0; c < COLUMNAS; c++) {
        total = 0;
        for (f = 0; f < filas; f++) {
            total += m[f][c];
        }
        if (total > mayor) {
            mayor = total;
            mejor = c;
        }
    }
    return mejor;
}
~~~

El acumulador del total se **reinicia** en cada vuelta del ciclo externo: es el total de esa fila o columna, no el de toda la matriz.`,
    },
    {
      id: 'conteo', titulo: 'Matrices de conteo y acumulación',
      texto: r`Igual que con los vectores de contadores, cuando cada dato trae **dos códigos** (por ejemplo, sexo 1–2 y deporte 0–2), se usan como índices de una matriz de contadores:

~~~python
cuenta = [[0] * 3 for s in range(2)]
for i in range(n):
    sexo = int(input('Sexo (1 o 2): '))
    deporte = int(input('Deporte (0, 1 o 2): '))
    cuenta[sexo - 1][deporte] += 1
print('Mujeres que eligen vóley:', cuenta[1][1])
~~~

Una sola pasada por los datos responde cualquier pregunta del tipo "cuántos de tal sexo eligieron tal deporte".`,
    },
    {
      id: 'tres', titulo: 'Arreglos de tres dimensiones',
      texto: r`La idea se extiende: un cine con P salas de M filas y N columnas de butacas es un arreglo ~sala[p][f][c]~ (o M × N × P, según cómo lo ordene el enunciado). Se recorre con **tres** ciclos anidados.

~~~python
salas = [[[0] * n for f in range(m)] for s in range(p)]
for s in range(p):
    ocupados = 0
    for f in range(m):
        for c in range(n):
            ocupados += salas[s][f][c]
~~~
~~~c
int salas[P][M][N];
for (s = 0; s < P; s++) {
    ocupados = 0;
    for (f = 0; f < M; f++)
        for (c = 0; c < N; c++)
            ocupados += salas[s][f][c];
}
~~~

Como cada butaca vale 0 (libre) o 1 (ocupada), **sumar** es lo mismo que **contar** las ocupadas.`,
    },
  ],
  ejercicios: [
    {
      id: 'e1', fuente: 'Segundo parcial 2023', lab: 'recorrer-matriz',
      enunciado: r`Un comercio registra la venta de N empleados en los 7 días de la semana en una matriz N × 7. Encontrar el empleado con la recaudación semanal más baja.`,
      pasos: [
        r`Total por **fila** (cada empleado). Se compara cada total con el menor hasta ahora.`,
        r`El primer empleado se toma como menor de entrada: ~menor = sum(m[0])~, ~quien = 0~.`,
        r`Resuelto completo en *Parciales resueltos*, 24/11/2023 tema 2.`,
      ],
    },
    {
      id: 'e2', fuente: 'Recuperatorio 2023', lab: 'recorrer-matriz',
      enunciado: r`Heladería: matriz 3 × 7 (postres × días). Total de ventas de la semana y venta semanal de un postre cuyo índice se ingresa en main.`,
      pasos: [
        r`Total general: doble ciclo acumulando todo.`,
        r`Venta de un postre: suma de **su fila**: ~sum(m[postre])~ en Python, un solo ciclo sobre las columnas en C.`,
        r`Validá que el índice ingresado esté entre 0 y 2 antes de usarlo.`,
      ],
    },
    {
      id: 'e3', fuente: 'Ficha 13',
      enunciado: r`¿Qué muestra?
~~~python
m = [[0] * 2] * 2
m[0][0] = 5
print(m)
~~~`,
      pasos: [
        r`~[[0] * 2] * 2~ repite la misma lista dos veces: las dos filas son el **mismo objeto**.`,
      ],
      respuesta: r`[[5, 0], [5, 0]]. Con ~[[0] * 2 for f in range(2)]~ daría [[5, 0], [0, 0]].`,
    },
    {
      id: 'e4', fuente: 'Segundo parcial 2023', lab: 'recorrer-matriz',
      enunciado: r`M repartidores (filas) y N entregas (columnas) con la distancia de cada una, validando que sea mayor que cero. ¿Quién recorrió la mayor distancia promedio?`,
      pasos: [
        r`La validación va **dentro** del doble ciclo de carga: un ~while d <= 0~ alrededor de cada lectura.`,
        r`Promedio por fila = total de la fila / N. Como todas las filas tienen N columnas, el mayor promedio es el de mayor total: se puede comparar directamente el total.`,
      ],
    },
    {
      id: 'e5', fuente: 'Segundo parcial 2022', lab: 'recorrer-matriz',
      enunciado: r`Cines del Solar: arreglo de salas con butacas 0/1. ¿Qué sala tiene más asientos ocupados?`,
      pasos: [
        r`Tres ciclos: sala por fuera, filas y columnas por dentro. Contador de ocupados reiniciado por sala.`,
        r`Se guarda la sala con el contador más alto. Resuelto en *Parciales resueltos*, 18/11/2022.`,
      ],
    },
  ],
  preguntas: [
    { id: 'm11-q1', p: r`Para el total de cada **columna**, ¿qué ciclo va por fuera?`, opciones: ['El de filas', 'El de columnas', 'Da igual', 'Hace falta un solo ciclo'], ok: 1, por: r`Se fija una columna (ciclo externo) y se recorren todas sus filas (interno).` },
    { id: 'm11-q2', p: r`En C, ¿cómo se declara el parámetro de una matriz de enteros con 7 columnas?`, opciones: ['int m[][]', 'int m[][7]', 'int m[7][]', 'int **m'], ok: 1, por: r`El compilador necesita la cantidad de columnas para ubicar cada fila.` },
    { id: 'm11-q3', p: r`¿Cuántos elementos tiene una matriz de 4 × 6?`, opciones: ['10', '24', '46', '20'], ok: 1, por: r`Filas por columnas: 24.` },
    { id: 'm11-q4', p: r`¿Cuál es la forma correcta de crear una matriz de 3 × 4 en cero en Python?`, opciones: ['[[0] * 4] * 3', '[[0] * 4 for f in range(3)]', '[0] * 12', '[[0] * 3] * 4'], ok: 1, por: r`La comprensión crea una lista nueva por fila. La primera opción repite la misma fila.` },
    { id: 'm11-q5', p: r`Si ~m~ es una matriz de Python, ~len(m[0])~ es…`, opciones: ['la cantidad de filas', 'la cantidad de columnas (de la fila 0)', 'el total de elementos de la matriz (filas por columnas)', 'el primer elemento'], ok: 1, por: r`~m[0]~ es la primera fila; su largo es la cantidad de columnas.` },
    { id: 'm11-q6', p: r`¿Dónde se inicializa el acumulador del total de cada fila?`, opciones: ['Antes de los dos ciclos, para que acumule el total de toda la matriz', 'Dentro del ciclo externo, antes del interno', 'Dentro del ciclo interno', 'Después de los dos ciclos'], ok: 1, por: r`Así arranca en cero para cada fila nueva.` },
  ],
};
