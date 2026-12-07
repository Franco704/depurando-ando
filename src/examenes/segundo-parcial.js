const r = String.raw;

// Segundos parciales y recuperatorios (matrices, registros y archivos), transcriptos de las fotos reunidas por Anita Aramayo.
// Cuando el enunciado dice "suponga que el archivo ya existe", main primero lo crea con datos de prueba:
// así el programa se puede ejecutar entero y los tests lo verifican.

const PY_MAIN = "\n\nif __name__ == '__main__':\n    main()\n";

// Lectura y regrabado completo de un archivo de pickle (técnica de la Ficha 23 para modificar y dar de baja).
const PY_TODOS = r`def leer_todos(nombre):
    lista = []
    tam = os.path.getsize(nombre)
    m = open(nombre, 'rb')
    while m.tell() < tam:
        lista.append(pickle.load(m))
    m.close()
    return lista


def grabar_todos(nombre, lista):
    m = open(nombre, 'wb')
    for x in lista:
        pickle.dump(x, m)
    m.close()
`;

const NOTA_EXISTE = r`El enunciado da el archivo por existente: ~main~ lo crea primero (con ~crear~) para que el programa se pueda probar de punta a punta. En el parcial, esa parte no se escribe.`;

export const SEGUNDOS = [
  {
    id: 'p2-2018', parcial: 2, fecha: '16 de noviembre de 2018', tema: 'tema 1',
    items: [
      {
        n: 'Ejercicio 1', tema: 'm14', tipo: 'practica', pide: 'Código',
        enunciado: r`Se tiene un archivo de texto con varias frases, una por línea. El archivo existe, se llama ~parafraseando.txt~ y cada línea tiene como máximo 100 caracteres.

a) Abrir el archivo y guardar cada frase en una posición de un vector.

b) Usando una función, mostrar la frase más larga y su tamaño. La posición de la frase más larga está dada por su índice en el vector.

c) Listar todas las frases.`,
        resolucion: r`**Datos:** las líneas del archivo. **Resultados:** la frase más larga (con su posición y largo) y el listado.

Se lee **línea por línea** hasta el fin del archivo (~readline()~ devuelve ~''~; ~fgets~ devuelve ~NULL~) y a cada línea se le quita el ~'\n'~ final antes de guardarla: si no, el largo tendría un carácter de más. La función de b) es la búsqueda del **máximo por posición**: devuelve el índice, y con él main muestra la frase y ~len~ / ~strlen~.

En C cada frase ocupa una fila de una matriz de ~char~ de 102 columnas: 100 caracteres, el ~'\n'~ y el ~'\0'~.`,
        python: r`import os


def leer_frases(nombre):
    frases = []
    if not os.path.exists(nombre):
        print('No se encontró el archivo')
        return frases
    m = open(nombre, 'r')
    linea = m.readline()
    while linea != '':
        frases.append(linea.rstrip('\n'))
        linea = m.readline()
    m.close()
    return frases


def mas_larga(frases):
    pos = 0
    for i in range(len(frases)):
        if len(frases[i]) > len(frases[pos]):
            pos = i
    return pos


def main():
    frases = leer_frases('parafraseando.txt')
    if len(frases) > 0:
        pos = mas_larga(frases)
        print('Frase más larga, posición', pos, 'con', len(frases[pos]), 'caracteres:')
        print(frases[pos])
    print('Todas las frases:')
    for i in range(len(frases)):
        print(i, frases[i])` + PY_MAIN,
        c: r`#include <stdio.h>
#include <string.h>
#define MAX 100
#define LARGO 102

int leer_frases(char nombre[], char frases[][LARGO]);
int mas_larga(char frases[][LARGO], int n);

int main() {
    char frases[MAX][LARGO];
    int n, i, pos;
    n = leer_frases("parafraseando.txt", frases);
    if (n > 0) {
        pos = mas_larga(frases, n);
        printf("Frase más larga, posición %d con %d caracteres:\n", pos, (int) strlen(frases[pos]));
        printf("%s\n", frases[pos]);
    }
    printf("Todas las frases:\n");
    for (i = 0; i < n; i++) {
        printf("%d %s\n", i, frases[i]);
    }
    return 0;
}

int leer_frases(char nombre[], char frases[][LARGO]) {
    int n = 0;
    FILE *m = fopen(nombre, "r");
    if (m == NULL) {
        printf("No se encontró el archivo\n");
        return 0;
    }
    while (n < MAX && fgets(frases[n], LARGO, m) != NULL) {
        frases[n][strcspn(frases[n], "\n")] = '\0';
        n++;
    }
    fclose(m);
    return n;
}

int mas_larga(char frases[][LARGO], int n) {
    int i, pos = 0;
    for (i = 0; i < n; i++) {
        if (strlen(frases[i]) > strlen(frases[pos])) {
            pos = i;
        }
    }
    return pos;
}
`,
        nota: r`~strcspn(s, "\n")~ da la posición del primer ~'\n'~ (o el largo, si no hay): poner ahí un ~'\0'~ corta la línea. En C, ~strlen~ cuenta **bytes**: una letra con tilde en UTF-8 ocupa dos.`,
        casos: [{
          entradas: [],
          archivos: { 'parafraseando.txt': 'El que busca encuentra\nPienso luego existo\nMas vale tarde que nunca\nYo solo se que no se nada\n' },
          espera: 'Frase más larga, posición 3 con 25 caracteres: Yo solo se que no se nada Todas las frases: 0 El que busca encuentra 1 Pienso luego existo 2 Mas vale tarde que nunca 3 Yo solo se que no se nada',
        }],
      },
      {
        n: 'Ejercicio 2', tema: 'm13', tipo: 'practica', pide: 'Código',
        enunciado: r`Se desea guardar el inventario de un comercio de artículos deportivos en un arreglo de registros. Cada artículo tiene código, descripción, cantidad en existencia (stock) y precio unitario de compra.

a) Ingresar N registros en el arreglo.

b) Buscar un artículo por su código y mostrarlo. Si no se encuentra, mostrar un mensaje que lo indique.

c) Mostrar todo el inventario ordenado alfabéticamente por descripción.`,
        resolucion: r`**Datos:** N artículos y un código a buscar. **Resultados:** el artículo encontrado (o el aviso) y el listado ordenado.

- a) Carga de un **arreglo de registros**: en Python, una lista de objetos de una clase; en C, un vector de ~struct~.
- b) **Búsqueda secuencial** por el campo código: la función devuelve la posición, o −1 si no está.
- c) **Ordenamiento por selección** comparando el campo descripción y moviendo el **registro entero**. En C las cadenas se comparan con ~strcmp~ (negativo si la primera va antes) y un ~struct~ se puede asignar completo con ~=~.`,
        python: r`class Articulo:
    def __init__(self, codigo, descripcion, stock, precio):
        self.codigo = codigo
        self.descripcion = descripcion
        self.stock = stock
        self.precio = precio


def cargar(n):
    articulos = []
    for i in range(n):
        codigo = int(input('Código: '))
        descripcion = input('Descripción: ')
        stock = int(input('Stock: '))
        precio = float(input('Precio de compra: '))
        articulos.append(Articulo(codigo, descripcion, stock, precio))
    return articulos


def mostrar(a):
    print(a.codigo, a.descripcion, a.stock, f'{a.precio:.2f}')


def buscar(articulos, codigo):
    for i in range(len(articulos)):
        if articulos[i].codigo == codigo:
            return i
    return -1


def ordenar(articulos):
    n = len(articulos)
    for i in range(n - 1):
        for j in range(i + 1, n):
            if articulos[j].descripcion < articulos[i].descripcion:
                articulos[i], articulos[j] = articulos[j], articulos[i]


def main():
    n = int(input('Cantidad de artículos: '))
    articulos = cargar(n)
    pos = buscar(articulos, int(input('Código a buscar: ')))
    if pos == -1:
        print('No se encontró el artículo')
    else:
        mostrar(articulos[pos])
    ordenar(articulos)
    print('Inventario ordenado:')
    for a in articulos:
        mostrar(a)` + PY_MAIN,
        c: r`#include <stdio.h>
#include <string.h>

typedef struct {
    int codigo;
    char descripcion[30];
    int stock;
    float precio;
} Articulo;

void cargar(Articulo v[], int n);
void mostrar(Articulo a);
int buscar(Articulo v[], int n, int codigo);
void ordenar(Articulo v[], int n);

int main() {
    Articulo articulos[100];
    int n, i, codigo, pos;
    printf("Cantidad de artículos: ");
    scanf("%d", &n);
    cargar(articulos, n);
    printf("Código a buscar: ");
    scanf("%d", &codigo);
    pos = buscar(articulos, n, codigo);
    if (pos == -1) {
        printf("No se encontró el artículo\n");
    } else {
        mostrar(articulos[pos]);
    }
    ordenar(articulos, n);
    printf("Inventario ordenado:\n");
    for (i = 0; i < n; i++) {
        mostrar(articulos[i]);
    }
    return 0;
}

void cargar(Articulo v[], int n) {
    int i;
    for (i = 0; i < n; i++) {
        printf("Código: ");
        scanf("%d", &v[i].codigo);
        printf("Descripción: ");
        scanf("%29s", v[i].descripcion);
        printf("Stock: ");
        scanf("%d", &v[i].stock);
        printf("Precio de compra: ");
        scanf("%f", &v[i].precio);
    }
}

void mostrar(Articulo a) {
    printf("%d %s %d %.2f\n", a.codigo, a.descripcion, a.stock, a.precio);
}

int buscar(Articulo v[], int n, int codigo) {
    int i;
    for (i = 0; i < n; i++) {
        if (v[i].codigo == codigo) {
            return i;
        }
    }
    return -1;
}

void ordenar(Articulo v[], int n) {
    int i, j;
    Articulo aux;
    for (i = 0; i < n - 1; i++) {
        for (j = i + 1; j < n; j++) {
            if (strcmp(v[j].descripcion, v[i].descripcion) < 0) {
                aux = v[i];
                v[i] = v[j];
                v[j] = aux;
            }
        }
    }
}
`,
        nota: r`Con ~scanf("%29s")~ la descripción es una sola palabra. Para aceptar espacios se usa ~scanf(" %29[^\n]", ...)~. En Python, ~input()~ ya lee la línea completa.`,
        lab: 'ordenar-registros',
        casos: [
          { entradas: ['3', '10', 'Pelota', '5', '1500', '20', 'Guantes', '3', '2500.5', '30', 'Botines', '8', '9000', '20'], espera: '20 Guantes 3 2500.50 Inventario ordenado: 30 Botines 8 9000.00 20 Guantes 3 2500.50 10 Pelota 5 1500.00' },
          { entradas: ['2', '10', 'Pelota', '5', '1500', '20', 'Guantes', '3', '2500.5', '99'], espera: 'No se encontró el artículo Inventario ordenado: 20 Guantes 3 2500.50 10 Pelota 5 1500.00' },
        ],
      },
    ],
  },
  {
    id: 'p2-2022', parcial: 2, fecha: '18 de noviembre de 2022', tema: 'tema 1',
    items: [
      {
        n: 'Ejercicio 1', tema: 'm11', tipo: 'practica', pide: 'Código',
        enunciado: r`En los cines del Solar se registra la venta de entradas en un arreglo multidimensional de M × N × P: M es la cantidad de filas de cada sala, N la cantidad de columnas y P la cantidad de salas. Se registra 0 si el asiento está libre y 1 si está ocupado.

a) Ingresar los datos en el arreglo.

b) Con una función **con tipo**, indicar el número de sala con más asientos ocupados.`,
        resolucion: r`**Datos:** M, N, P y un 0 o 1 por asiento. **Resultado:** la sala con más ocupados.

Tres ciclos anidados: el de afuera recorre las **salas** (así se carga una sala completa por vez), y adentro filas y columnas. Como los ocupados valen 1, **sumar** los valores de una sala es contar sus asientos ocupados. La función calcula esa suma por sala y se queda con la posición del máximo.

En Python el arreglo es una lista de salas, cada una una lista de filas: ~cine[s][f][c]~. En C se declara con tamaños máximos y se respeta el orden del enunciado: ~cine[f][c][s]~.`,
        python: r`def cargar(m, n, p):
    cine = []
    for s in range(p):
        sala = []
        for f in range(m):
            fila = []
            for c in range(n):
                fila.append(int(input('Asiento (0 libre, 1 ocupado): ')))
            sala.append(fila)
        cine.append(sala)
    return cine


def sala_mas_ocupada(cine):
    mejor = 0
    mejor_cant = -1
    for s in range(len(cine)):
        cant = 0
        for fila in cine[s]:
            for asiento in fila:
                cant += asiento
        if cant > mejor_cant:
            mejor = s
            mejor_cant = cant
    return mejor


def main():
    m = int(input('Filas por sala: '))
    n = int(input('Columnas por sala: '))
    p = int(input('Cantidad de salas: '))
    cine = cargar(m, n, p)
    print('Sala con más asientos ocupados:', sala_mas_ocupada(cine))` + PY_MAIN,
        c: r`#include <stdio.h>
#define MAX 10

void cargar(int cine[][MAX][MAX], int m, int n, int p);
int sala_mas_ocupada(int cine[][MAX][MAX], int m, int n, int p);

int main() {
    int cine[MAX][MAX][MAX], m, n, p;
    printf("Filas por sala: ");
    scanf("%d", &m);
    printf("Columnas por sala: ");
    scanf("%d", &n);
    printf("Cantidad de salas: ");
    scanf("%d", &p);
    cargar(cine, m, n, p);
    printf("Sala con más asientos ocupados: %d\n", sala_mas_ocupada(cine, m, n, p));
    return 0;
}

void cargar(int cine[][MAX][MAX], int m, int n, int p) {
    int f, c, s;
    for (s = 0; s < p; s++) {
        for (f = 0; f < m; f++) {
            for (c = 0; c < n; c++) {
                printf("Asiento (0 libre, 1 ocupado): ");
                scanf("%d", &cine[f][c][s]);
            }
        }
    }
}

int sala_mas_ocupada(int cine[][MAX][MAX], int m, int n, int p) {
    int f, c, s, cant, mejor = 0, mejor_cant = -1;
    for (s = 0; s < p; s++) {
        cant = 0;
        for (f = 0; f < m; f++) {
            for (c = 0; c < n; c++) {
                cant += cine[f][c][s];
            }
        }
        if (cant > mejor_cant) {
            mejor = s;
            mejor_cant = cant;
        }
    }
    return mejor;
}
`,
        nota: r`En C, al pasar un arreglo de varias dimensiones a una función solo la **primera** puede quedar vacía: ~int cine[][MAX][MAX]~.`,
        lab: 'recorrer-matriz',
        casos: [{ entradas: ['2', '2', '2', '1', '0', '0', '1', '1', '1', '1', '0'], espera: 'Sala con más asientos ocupados: 1' }],
      },
      {
        n: 'Ejercicio 2', tema: 'm15', tipo: 'practica', pide: 'Código',
        enunciado: r`Una fábrica registra los N artículos que produce en un archivo binario con el registro: código de artículo, cantidad en existencia, precio unitario de costo y precio unitario de venta.

a) Suponga que el archivo existe: dar de **baja lógica** un código de artículo determinado.

b) Con funciones **sin tipo**, encontrar el código y la existencia del artículo que deja mayor ganancia (precio de venta − precio de costo) y mostrarlos en ~main()~.`,
        resolucion: r`**Datos:** el archivo de artículos y el código a dar de baja. **Resultados:** confirmación de la baja; código y existencia del de mayor ganancia.

Una **baja lógica** no borra el registro: lo **marca** con un campo ~activo~ que se pone en falso. Por eso el registro necesita ese campo además de los del enunciado, y todos los recorridos posteriores tienen que **saltear** los inactivos.

- En C se busca el registro, se retrocede uno con ~fseek(m, -sizeof(Articulo), SEEK_CUR)~ y se graba encima.
- En Python (pickle) se leen todos, se modifica en la lista y se regraba el archivo.

La mayor ganancia es un **máximo** sobre los registros activos.`,
        python: r`import os
import pickle


class Articulo:
    def __init__(self, codigo, existencia, costo, venta):
        self.codigo = codigo
        self.existencia = existencia
        self.costo = costo
        self.venta = venta
        self.activo = True


` + PY_TODOS + r`

def crear(nombre, n):
    m = open(nombre, 'wb')
    for i in range(n):
        codigo = int(input('Código: '))
        existencia = int(input('Existencia: '))
        costo = float(input('Precio de costo: '))
        venta = float(input('Precio de venta: '))
        pickle.dump(Articulo(codigo, existencia, costo, venta), m)
    m.close()


def baja(nombre, codigo):
    articulos = leer_todos(nombre)
    encontrado = False
    for a in articulos:
        if a.activo and a.codigo == codigo:
            a.activo = False
            encontrado = True
    grabar_todos(nombre, articulos)
    return encontrado


def mayor_ganancia(nombre):
    mejor = None
    for a in leer_todos(nombre):
        if a.activo and (mejor is None or a.venta - a.costo > mejor.venta - mejor.costo):
            mejor = a
    return mejor


def main():
    nombre = 'articulos.dat'
    crear(nombre, int(input('Cantidad de artículos: ')))
    if baja(nombre, int(input('Código a dar de baja: '))):
        print('Artículo dado de baja')
    else:
        print('No se encontró el artículo')
    mejor = mayor_ganancia(nombre)
    if mejor is not None:
        print('Mayor ganancia: artículo', mejor.codigo, 'con existencia', mejor.existencia)` + PY_MAIN,
        c: r`#include <stdio.h>

typedef struct {
    int codigo;
    int existencia;
    float costo;
    float venta;
    int activo;
} Articulo;

void crear(char nombre[], int n);
int baja(char nombre[], int codigo);
void mayor_ganancia(char nombre[], int *codigo, int *existencia);

int main() {
    char nombre[] = "articulos.dat";
    int n, codigo, existencia;
    printf("Cantidad de artículos: ");
    scanf("%d", &n);
    crear(nombre, n);
    printf("Código a dar de baja: ");
    scanf("%d", &codigo);
    if (baja(nombre, codigo)) {
        printf("Artículo dado de baja\n");
    } else {
        printf("No se encontró el artículo\n");
    }
    mayor_ganancia(nombre, &codigo, &existencia);
    if (codigo != -1) {
        printf("Mayor ganancia: artículo %d con existencia %d\n", codigo, existencia);
    }
    return 0;
}

void crear(char nombre[], int n) {
    int i;
    Articulo a;
    FILE *m = fopen(nombre, "wb");
    for (i = 0; i < n; i++) {
        printf("Código: ");
        scanf("%d", &a.codigo);
        printf("Existencia: ");
        scanf("%d", &a.existencia);
        printf("Precio de costo: ");
        scanf("%f", &a.costo);
        printf("Precio de venta: ");
        scanf("%f", &a.venta);
        a.activo = 1;
        fwrite(&a, sizeof(Articulo), 1, m);
    }
    fclose(m);
}

int baja(char nombre[], int codigo) {
    Articulo a;
    int encontrado = 0;
    FILE *m = fopen(nombre, "r+b");
    while (!encontrado && fread(&a, sizeof(Articulo), 1, m) == 1) {
        if (a.activo && a.codigo == codigo) {
            a.activo = 0;
            fseek(m, -(long) sizeof(Articulo), SEEK_CUR);
            fwrite(&a, sizeof(Articulo), 1, m);
            encontrado = 1;
        }
    }
    fclose(m);
    return encontrado;
}

void mayor_ganancia(char nombre[], int *codigo, int *existencia) {
    Articulo a;
    float mejor = 0;
    FILE *m = fopen(nombre, "rb");
    *codigo = -1;
    while (fread(&a, sizeof(Articulo), 1, m) == 1) {
        if (a.activo && (*codigo == -1 || a.venta - a.costo > mejor)) {
            mejor = a.venta - a.costo;
            *codigo = a.codigo;
            *existencia = a.existencia;
        }
    }
    fclose(m);
}
`,
        nota: NOTA_EXISTE,
        lab: 'archivo-binario',
        casos: [{ entradas: ['3', '1', '10', '100', '150', '2', '5', '200', '300', '3', '8', '50', '60', '2'], espera: 'Artículo dado de baja Mayor ganancia: artículo 1 con existencia 10' }],
      },
    ],
  },
  {
    id: 'p2-2023-t1-g1', parcial: 2, fecha: '24 de noviembre de 2023', tema: 'tema 1, grupo 1',
    items: [
      {
        n: 'Ejercicio 1', tema: 'm11', tipo: 'practica', pide: 'Código',
        enunciado: r`Una empresa de electrodomésticos registra en un arreglo bidimensional de M × N las unidades vendidas de cada uno de los M electrodomésticos (filas) en cada una de sus N sucursales (columnas).

a) Con una función **sin tipo**, cargar el arreglo y determinar la sucursal con más unidades vendidas. Mostrar el resultado en ~main()~.

b) Ingresar el índice de uno de los M electrodomésticos y, con una función **con tipo**, determinar su venta promedio. Mostrar el resultado en ~main~.`,
        resolucion: r`**Datos:** M, N, la matriz y un índice de fila. **Resultados:** la columna con mayor suma y el promedio de una fila.

- a) Una **sucursal es una columna**. Su total se obtiene recorriendo la matriz **por columnas**: el ciclo de afuera va por ~c~ y el de adentro por ~f~. Con esos totales se busca la posición del máximo.
- b) Es el recorrido de **una sola fila**: se suma ~mat[fila][c]~ para todas las columnas y se divide por N.

Conviene validar que el índice esté entre 0 y M − 1.`,
        python: r`def cargar(m, n):
    mat = []
    for f in range(m):
        fila = []
        for c in range(n):
            fila.append(int(input('Unidades vendidas: ')))
        mat.append(fila)
    mejor = 0
    mejor_total = -1
    for c in range(n):
        total = 0
        for f in range(m):
            total += mat[f][c]
        if total > mejor_total:
            mejor = c
            mejor_total = total
    return mat, mejor


def promedio_fila(mat, fila):
    suma = 0
    for x in mat[fila]:
        suma += x
    return suma / len(mat[fila])


def main():
    m = int(input('Electrodomésticos (filas): '))
    n = int(input('Sucursales (columnas): '))
    mat, sucursal = cargar(m, n)
    print('Sucursal con más ventas:', sucursal)
    fila = int(input('Índice del electrodoméstico: '))
    while fila < 0 or fila >= m:
        fila = int(input('Índice del electrodoméstico: '))
    print(f'Promedio del electrodoméstico: {promedio_fila(mat, fila):.2f}')` + PY_MAIN,
        c: r`#include <stdio.h>
#define MAX 20

void cargar(int mat[][MAX], int m, int n, int *sucursal);
float promedio_fila(int mat[][MAX], int n, int fila);

int main() {
    int mat[MAX][MAX], m, n, sucursal, fila;
    printf("Electrodomésticos (filas): ");
    scanf("%d", &m);
    printf("Sucursales (columnas): ");
    scanf("%d", &n);
    cargar(mat, m, n, &sucursal);
    printf("Sucursal con más ventas: %d\n", sucursal);
    printf("Índice del electrodoméstico: ");
    scanf("%d", &fila);
    while (fila < 0 || fila >= m) {
        printf("Índice del electrodoméstico: ");
        scanf("%d", &fila);
    }
    printf("Promedio del electrodoméstico: %.2f\n", promedio_fila(mat, n, fila));
    return 0;
}

void cargar(int mat[][MAX], int m, int n, int *sucursal) {
    int f, c, total, mejor_total = -1;
    for (f = 0; f < m; f++) {
        for (c = 0; c < n; c++) {
            printf("Unidades vendidas: ");
            scanf("%d", &mat[f][c]);
        }
    }
    *sucursal = 0;
    for (c = 0; c < n; c++) {
        total = 0;
        for (f = 0; f < m; f++) {
            total += mat[f][c];
        }
        if (total > mejor_total) {
            *sucursal = c;
            mejor_total = total;
        }
    }
}

float promedio_fila(int mat[][MAX], int n, int fila) {
    int c, suma = 0;
    for (c = 0; c < n; c++) {
        suma += mat[fila][c];
    }
    return (float) suma / n;
}
`,
        lab: 'recorrer-matriz',
        casos: [{ entradas: ['2', '3', '5', '2', '7', '1', '9', '4', '0'], espera: 'Sucursal con más ventas: 1 Promedio del electrodoméstico: 4.67' }],
      },
      {
        n: 'Ejercicio 2', tema: 'm15', tipo: 'practica', pide: 'Código',
        enunciado: r`Una playa de estacionamiento gestiona sus clientes con un archivo binario de registros: matrícula (cadena), monto (float) y borrado (booleano). Suponga que el archivo ya existe y tiene registros (uno por vehículo).

a) Con una función **sin tipo**, calcular el total recaudado.

b) Con una función **con tipo**, implementar una **baja lógica** que recibe la matrícula del vehículo a eliminar. Mostrar en ~main~ si se realizó la baja o si no se encontró la matrícula.`,
        resolucion: r`**Datos:** el archivo y una matrícula. **Resultados:** total recaudado y el resultado de la baja.

- El total es un **acumulador** sobre los registros **no borrados**: el campo ~borrado~ ya existe en el registro, así que todo recorrido lo tiene que respetar.
- La baja lógica busca la matrícula (en C, con ~strcmp~), pone ~borrado~ en verdadero y graba el registro en su mismo lugar. Devuelve si lo encontró, y main elige el mensaje.

Al final se muestra el total otra vez para ver el efecto de la baja.`,
        python: r`import os
import pickle


class Cliente:
    def __init__(self, matricula, monto):
        self.matricula = matricula
        self.monto = monto
        self.borrado = False


` + PY_TODOS + r`

def crear(nombre, n):
    m = open(nombre, 'wb')
    for i in range(n):
        matricula = input('Matrícula: ')
        monto = float(input('Monto: '))
        pickle.dump(Cliente(matricula, monto), m)
    m.close()


def total_recaudado(nombre):
    total = 0
    for c in leer_todos(nombre):
        if not c.borrado:
            total += c.monto
    return total


def baja(nombre, matricula):
    clientes = leer_todos(nombre)
    encontrado = False
    for c in clientes:
        if not c.borrado and c.matricula == matricula:
            c.borrado = True
            encontrado = True
    grabar_todos(nombre, clientes)
    return encontrado


def main():
    nombre = 'playa.dat'
    crear(nombre, int(input('Cantidad de vehículos: ')))
    print(f'Total recaudado: {total_recaudado(nombre):.2f}')
    if baja(nombre, input('Matrícula a dar de baja: ')):
        print('Baja realizada')
    else:
        print('No se encontró la matrícula')
    print(f'Total vigente: {total_recaudado(nombre):.2f}')` + PY_MAIN,
        c: r`#include <stdio.h>
#include <string.h>

typedef struct {
    char matricula[10];
    float monto;
    int borrado;
} Cliente;

void crear(char nombre[], int n);
void total_recaudado(char nombre[], float *total);
int baja(char nombre[], char matricula[]);

int main() {
    char nombre[] = "playa.dat", matricula[10];
    int n;
    float total;
    printf("Cantidad de vehículos: ");
    scanf("%d", &n);
    crear(nombre, n);
    total_recaudado(nombre, &total);
    printf("Total recaudado: %.2f\n", total);
    printf("Matrícula a dar de baja: ");
    scanf("%9s", matricula);
    if (baja(nombre, matricula)) {
        printf("Baja realizada\n");
    } else {
        printf("No se encontró la matrícula\n");
    }
    total_recaudado(nombre, &total);
    printf("Total vigente: %.2f\n", total);
    return 0;
}

void crear(char nombre[], int n) {
    int i;
    Cliente c;
    FILE *m = fopen(nombre, "wb");
    for (i = 0; i < n; i++) {
        printf("Matrícula: ");
        scanf("%9s", c.matricula);
        printf("Monto: ");
        scanf("%f", &c.monto);
        c.borrado = 0;
        fwrite(&c, sizeof(Cliente), 1, m);
    }
    fclose(m);
}

void total_recaudado(char nombre[], float *total) {
    Cliente c;
    FILE *m = fopen(nombre, "rb");
    *total = 0;
    while (fread(&c, sizeof(Cliente), 1, m) == 1) {
        if (!c.borrado) {
            *total += c.monto;
        }
    }
    fclose(m);
}

int baja(char nombre[], char matricula[]) {
    Cliente c;
    int encontrado = 0;
    FILE *m = fopen(nombre, "r+b");
    while (!encontrado && fread(&c, sizeof(Cliente), 1, m) == 1) {
        if (!c.borrado && strcmp(c.matricula, matricula) == 0) {
            c.borrado = 1;
            fseek(m, -(long) sizeof(Cliente), SEEK_CUR);
            fwrite(&c, sizeof(Cliente), 1, m);
            encontrado = 1;
        }
    }
    fclose(m);
    return encontrado;
}
`,
        nota: NOTA_EXISTE,
        lab: 'archivo-binario',
        casos: [
          { entradas: ['3', 'AB123CD', '1500', 'AC456EF', '2000.5', 'AD789GH', '800', 'AC456EF'], espera: 'Total recaudado: 4300.50 Baja realizada Total vigente: 2300.00' },
          { entradas: ['1', 'AB123CD', '1500', 'ZZ999ZZ'], espera: 'Total recaudado: 1500.00 No se encontró la matrícula Total vigente: 1500.00' },
        ],
      },
    ],
  },
  {
    id: 'p2-2023-t2-g1', parcial: 2, fecha: '24 de noviembre de 2023', tema: 'tema 2, grupo 1',
    items: [
      {
        n: 'Ejercicio 1', tema: 'm11', tipo: 'practica', pide: 'Código',
        enunciado: r`En un comercio se registran las ventas de los N empleados durante los 7 días de la semana en una matriz de N × 7.

a) Cargar la matriz con las ventas de la semana mediante una función **sin tipo**.

b) Encontrar y mostrar, con una función **con tipo**, el empleado con la recaudación más baja de la semana.`,
        resolucion: r`**Datos:** N y la matriz de N × 7. **Resultado:** la fila con menor suma.

La recaudación de un empleado es la **suma de su fila**. La función recorre por filas, suma cada una y guarda la posición del **mínimo**: la primera fila es el mínimo inicial, y después se compara.

En Python la carga devuelve la matriz (crear la lista adentro y devolverla es lo natural). En C la matriz se pasa a la función *void* y se llena ahí, porque los arreglos van por referencia.`,
        python: r`def cargar(n):
    ventas = []
    for e in range(n):
        fila = []
        for d in range(7):
            fila.append(float(input('Venta del día: ')))
        ventas.append(fila)
    return ventas


def menor_recaudacion(ventas):
    menor = 0
    menor_total = 0
    for e in range(len(ventas)):
        total = 0
        for x in ventas[e]:
            total += x
        if e == 0 or total < menor_total:
            menor = e
            menor_total = total
    return menor


def main():
    n = int(input('Cantidad de empleados: '))
    ventas = cargar(n)
    if n > 0:
        print('Empleado con la recaudación más baja:', menor_recaudacion(ventas))` + PY_MAIN,
        c: r`#include <stdio.h>
#define DIAS 7

void cargar(float ventas[][DIAS], int n);
int menor_recaudacion(float ventas[][DIAS], int n);

int main() {
    float ventas[100][DIAS];
    int n;
    printf("Cantidad de empleados: ");
    scanf("%d", &n);
    cargar(ventas, n);
    if (n > 0) {
        printf("Empleado con la recaudación más baja: %d\n", menor_recaudacion(ventas, n));
    }
    return 0;
}

void cargar(float ventas[][DIAS], int n) {
    int e, d;
    for (e = 0; e < n; e++) {
        for (d = 0; d < DIAS; d++) {
            printf("Venta del día: ");
            scanf("%f", &ventas[e][d]);
        }
    }
}

int menor_recaudacion(float ventas[][DIAS], int n) {
    int e, d, menor = 0;
    float total, menor_total = 0;
    for (e = 0; e < n; e++) {
        total = 0;
        for (d = 0; d < DIAS; d++) {
            total += ventas[e][d];
        }
        if (e == 0 || total < menor_total) {
            menor = e;
            menor_total = total;
        }
    }
    return menor;
}
`,
        casos: [{ entradas: ['2', '1', '2', '3', '4', '5', '6', '7', '0', '0', '0', '0', '0', '0', '10'], espera: 'Empleado con la recaudación más baja: 1' }],
      },
      {
        n: 'Ejercicio 2', tema: 'm15', tipo: 'practica', pide: 'Código',
        enunciado: r`Una compañía con N camiones guarda de cada uno: patente, destino y valor en pesos de la carga.

a) Crear y cargar la información en un archivo con una función **sin tipo**, e indicar la patente y el destino del camión con mayor valor de carga.

b) Calcular con una función **con tipo** el porcentaje de camiones cuyo valor de carga supera los $50.000. Mostrar el resultado en ~main~.`,
        resolucion: r`**Datos:** N y los datos de cada camión. **Resultados:** patente y destino del máximo; porcentaje con carga mayor a $50.000.

- a) Se abre en ~'wb'~ (crear). Mientras se graban los registros, se busca el **máximo** y se guardan su patente y su destino. En C son cadenas: se copian con ~strcpy~ a arreglos de main.
- b) Se **recorre el archivo**, no la memoria: el enunciado quiere que el dato salga del archivo. Se cuentan los registros y los que superan 50 000.`,
        python: r`import os
import pickle


class Camion:
    def __init__(self, patente, destino, valor):
        self.patente = patente
        self.destino = destino
        self.valor = valor


def crear(nombre, n):
    mayor = None
    m = open(nombre, 'wb')
    for i in range(n):
        patente = input('Patente: ')
        destino = input('Destino: ')
        valor = float(input('Valor de la carga: '))
        c = Camion(patente, destino, valor)
        pickle.dump(c, m)
        if mayor is None or c.valor > mayor.valor:
            mayor = c
    m.close()
    return mayor.patente, mayor.destino


def porcentaje_caros(nombre):
    total = 0
    caros = 0
    tam = os.path.getsize(nombre)
    m = open(nombre, 'rb')
    while m.tell() < tam:
        c = pickle.load(m)
        total += 1
        if c.valor > 50000:
            caros += 1
    m.close()
    return caros * 100 / total


def main():
    nombre = 'camiones.dat'
    n = int(input('Cantidad de camiones: '))
    if n > 0:
        patente, destino = crear(nombre, n)
        print('Mayor valor de carga:', patente, destino)
        print(f'Más de $50.000: {porcentaje_caros(nombre):.2f} %')` + PY_MAIN,
        c: r`#include <stdio.h>
#include <string.h>

typedef struct {
    char patente[10];
    char destino[30];
    float valor;
} Camion;

void crear(char nombre[], int n, char patente[], char destino[]);
float porcentaje_caros(char nombre[]);

int main() {
    char nombre[] = "camiones.dat", patente[10], destino[30];
    int n;
    printf("Cantidad de camiones: ");
    scanf("%d", &n);
    if (n > 0) {
        crear(nombre, n, patente, destino);
        printf("Mayor valor de carga: %s %s\n", patente, destino);
        printf("Más de $50.000: %.2f %%\n", porcentaje_caros(nombre));
    }
    return 0;
}

void crear(char nombre[], int n, char patente[], char destino[]) {
    int i;
    float mayor = 0;
    Camion c;
    FILE *m = fopen(nombre, "wb");
    for (i = 0; i < n; i++) {
        printf("Patente: ");
        scanf("%9s", c.patente);
        printf("Destino: ");
        scanf("%29s", c.destino);
        printf("Valor de la carga: ");
        scanf("%f", &c.valor);
        fwrite(&c, sizeof(Camion), 1, m);
        if (i == 0 || c.valor > mayor) {
            mayor = c.valor;
            strcpy(patente, c.patente);
            strcpy(destino, c.destino);
        }
    }
    fclose(m);
}

float porcentaje_caros(char nombre[]) {
    Camion c;
    int total = 0, caros = 0;
    FILE *m = fopen(nombre, "rb");
    while (fread(&c, sizeof(Camion), 1, m) == 1) {
        total++;
        if (c.valor > 50000) {
            caros++;
        }
    }
    fclose(m);
    return caros * 100.0 / total;
}
`,
        lab: 'archivo-binario',
        casos: [{ entradas: ['3', 'AA111', 'Salta', '45000', 'BB222', 'Jujuy', '80000', 'CC333', 'Cordoba', '52000'], espera: 'Mayor valor de carga: BB222 Jujuy Más de $50.000: 66.67 %' }],
      },
    ],
  },
  {
    id: 'p2-2023-t1-g2', parcial: 2, fecha: '24 de noviembre de 2023', tema: 'tema 1, grupo 2',
    items: [
      {
        n: 'Ejercicio 1', tema: 'm11', tipo: 'practica', pide: 'Código',
        enunciado: r`Se registran en una matriz de M × N las distancias en kilómetros recorridas por M repartidores (filas) en cada una de sus N entregas (columnas).

a) Con una función **sin tipo**, cargar la matriz validando que cada distancia sea mayor a cero.

b) Con una función **con tipo**, determinar el repartidor con mayor distancia promedio. Mostrar el resultado en la función ~main~.`,
        resolucion: r`**Datos:** M, N y las distancias (válidas si > 0). **Resultado:** la fila con mayor promedio.

La carga anida la **validación** dentro de los dos ~for~: cada celda se vuelve a pedir mientras sea ≤ 0. Para el promedio por repartidor se suma la fila y se divide por N. Como todas las filas tienen N elementos, la fila de mayor promedio es también la de mayor suma; igual se calcula el promedio, porque es lo que pide el enunciado.`,
        python: r`def cargar(m, n):
    mat = []
    for f in range(m):
        fila = []
        for c in range(n):
            d = float(input('Distancia (km): '))
            while d <= 0:
                d = float(input('Distancia (km): '))
            fila.append(d)
        mat.append(fila)
    return mat


def mayor_promedio(mat):
    mejor = 0
    mejor_prom = 0
    for f in range(len(mat)):
        suma = 0
        for d in mat[f]:
            suma += d
        prom = suma / len(mat[f])
        if f == 0 or prom > mejor_prom:
            mejor = f
            mejor_prom = prom
    return mejor


def main():
    m = int(input('Repartidores: '))
    n = int(input('Entregas: '))
    mat = cargar(m, n)
    if m > 0 and n > 0:
        print('Repartidor con mayor distancia promedio:', mayor_promedio(mat))` + PY_MAIN,
        c: r`#include <stdio.h>
#define MAX 20

void cargar(float mat[][MAX], int m, int n);
int mayor_promedio(float mat[][MAX], int m, int n);

int main() {
    float mat[MAX][MAX];
    int m, n;
    printf("Repartidores: ");
    scanf("%d", &m);
    printf("Entregas: ");
    scanf("%d", &n);
    cargar(mat, m, n);
    if (m > 0 && n > 0) {
        printf("Repartidor con mayor distancia promedio: %d\n", mayor_promedio(mat, m, n));
    }
    return 0;
}

void cargar(float mat[][MAX], int m, int n) {
    int f, c;
    for (f = 0; f < m; f++) {
        for (c = 0; c < n; c++) {
            printf("Distancia (km): ");
            scanf("%f", &mat[f][c]);
            while (mat[f][c] <= 0) {
                printf("Distancia (km): ");
                scanf("%f", &mat[f][c]);
            }
        }
    }
}

int mayor_promedio(float mat[][MAX], int m, int n) {
    int f, c, mejor = 0;
    float suma, prom, mejor_prom = 0;
    for (f = 0; f < m; f++) {
        suma = 0;
        for (c = 0; c < n; c++) {
            suma += mat[f][c];
        }
        prom = suma / n;
        if (f == 0 || prom > mejor_prom) {
            mejor = f;
            mejor_prom = prom;
        }
    }
    return mejor;
}
`,
        casos: [{ entradas: ['2', '2', '5', '-1', '3', '10', '0', '2'], espera: 'Repartidor con mayor distancia promedio: 1' }],
      },
      {
        n: 'Ejercicio 2', tema: 'm15', tipo: 'practica', pide: 'Código',
        enunciado: r`En un congreso del NOA se registra la inscripción de las personas en un archivo binario con la estructura: código, apellido y nombre, provincia (1: Tucumán, 2: Salta, 3: Jujuy).

a) El archivo no existe: crearlo y grabar la información de N personas con una función **sin tipo**.

b) Con una función **con tipo**, encontrar la cantidad de personas de Tucumán y de Jujuy que asisten al congreso. Mostrar los resultados en ~main()~.`,
        resolucion: r`**Datos:** N y por persona código, apellido y nombre, provincia. **Resultados:** dos contadores.

- a) Alta con ~'wb'~ en un ciclo de N vueltas.
- b) Recorrido completo del archivo con **dos contadores**. La función con tipo devuelve uno (Tucumán) y el otro sale por puntero en C; en Python se devuelven los dos.

"Apellido y nombre" tiene espacios. En C, ~scanf("%s")~ corta en el primer espacio, así que se lee con ~scanf(" %49[^\n]", ...)~: el espacio inicial descarta el salto de línea que dejó la lectura anterior.`,
        python: r`import os
import pickle


class Inscripto:
    def __init__(self, codigo, nombre, provincia):
        self.codigo = codigo
        self.nombre = nombre
        self.provincia = provincia


def crear(nombre_archivo, n):
    m = open(nombre_archivo, 'wb')
    for i in range(n):
        codigo = int(input('Código: '))
        nombre = input('Apellido y nombre: ')
        provincia = int(input('Provincia (1 Tucumán, 2 Salta, 3 Jujuy): '))
        pickle.dump(Inscripto(codigo, nombre, provincia), m)
    m.close()


def contar(nombre_archivo):
    tucuman = 0
    jujuy = 0
    tam = os.path.getsize(nombre_archivo)
    m = open(nombre_archivo, 'rb')
    while m.tell() < tam:
        p = pickle.load(m)
        if p.provincia == 1:
            tucuman += 1
        elif p.provincia == 3:
            jujuy += 1
    m.close()
    return tucuman, jujuy


def main():
    archivo = 'congreso.dat'
    crear(archivo, int(input('Cantidad de inscriptos: ')))
    tucuman, jujuy = contar(archivo)
    print('De Tucumán:', tucuman)
    print('De Jujuy:', jujuy)` + PY_MAIN,
        c: r`#include <stdio.h>

typedef struct {
    int codigo;
    char nombre[50];
    int provincia;
} Inscripto;

void crear(char archivo[], int n);
int contar(char archivo[], int *jujuy);

int main() {
    char archivo[] = "congreso.dat";
    int n, tucuman, jujuy;
    printf("Cantidad de inscriptos: ");
    scanf("%d", &n);
    crear(archivo, n);
    tucuman = contar(archivo, &jujuy);
    printf("De Tucumán: %d\n", tucuman);
    printf("De Jujuy: %d\n", jujuy);
    return 0;
}

void crear(char archivo[], int n) {
    int i;
    Inscripto p;
    FILE *m = fopen(archivo, "wb");
    for (i = 0; i < n; i++) {
        printf("Código: ");
        scanf("%d", &p.codigo);
        printf("Apellido y nombre: ");
        scanf(" %49[^\n]", p.nombre);
        printf("Provincia (1 Tucumán, 2 Salta, 3 Jujuy): ");
        scanf("%d", &p.provincia);
        fwrite(&p, sizeof(Inscripto), 1, m);
    }
    fclose(m);
}

int contar(char archivo[], int *jujuy) {
    Inscripto p;
    int tucuman = 0;
    FILE *m = fopen(archivo, "rb");
    *jujuy = 0;
    while (fread(&p, sizeof(Inscripto), 1, m) == 1) {
        if (p.provincia == 1) {
            tucuman++;
        } else if (p.provincia == 3) {
            (*jujuy)++;
        }
    }
    fclose(m);
    return tucuman;
}
`,
        lab: 'archivo-binario',
        casos: [{ entradas: ['4', '1', 'Perez Ana', '1', '2', 'Gomez Luis', '3', '3', 'Diaz Eva', '1', '4', 'Sosa Juan', '2'], espera: 'De Tucumán: 2 De Jujuy: 1' }],
      },
    ],
  },
  {
    id: 'p2-2023-libreria', parcial: 2, fecha: '24 de noviembre de 2023', tema: 'otro tema',
    items: [
      {
        n: 'Ejercicio 1', tema: 'm13', tipo: 'practica', pide: 'Código',
        enunciado: r`Una librería gestiona sus ventas con un arreglo de registros: dni del cliente (int), nombre del libro (cadena), categoría (int: 1 novela, 2 biografía, 3 libro técnico), monto (float) y fecha (registro anidado con dd, mm y aaaa). Declarar un arreglo de 50 elementos.

a) Con una función **sin tipo**, cargar el arreglo y determinar el monto total vendido en las categorías 2 y 3 (en un solo monto).

b) Con una función **con tipo**, calcular el porcentaje de ventas de la categoría 1 y mostrarlo en ~main()~.`,
        resolucion: r`**Datos:** la cantidad de ventas (hasta 50) y por venta dni, libro, categoría, monto y fecha. **Resultados:** monto de las categorías 2 y 3; porcentaje de ventas de novelas.

El registro **anidado** (jerárquico) es un registro con un campo que es otro registro: ~venta.fecha.mes~. En C se declara primero el ~struct~ Fecha y después Venta con un campo de tipo Fecha.

- a) La carga acumula el monto de las ventas con ~categoria == 2 or categoria == 3~ (o ~!= 1~).
- b) El porcentaje es de **ventas** (cantidad de registros), no de montos: novelas × 100 / total de ventas.`,
        python: r`class Fecha:
    def __init__(self, dd, mm, aaaa):
        self.dd = dd
        self.mm = mm
        self.aaaa = aaaa


class Venta:
    def __init__(self, dni, libro, categoria, monto, fecha):
        self.dni = dni
        self.libro = libro
        self.categoria = categoria
        self.monto = monto
        self.fecha = fecha


def cargar(n):
    ventas = []
    monto_23 = 0
    for i in range(n):
        dni = int(input('DNI del cliente: '))
        libro = input('Libro: ')
        categoria = int(input('Categoría (1 Novela, 2 Biografía, 3 Técnico): '))
        monto = float(input('Monto: '))
        dd = int(input('Día: '))
        mm = int(input('Mes: '))
        aaaa = int(input('Año: '))
        ventas.append(Venta(dni, libro, categoria, monto, Fecha(dd, mm, aaaa)))
        if categoria == 2 or categoria == 3:
            monto_23 += monto
    return ventas, monto_23


def porcentaje_novelas(ventas):
    novelas = 0
    for v in ventas:
        if v.categoria == 1:
            novelas += 1
    return novelas * 100 / len(ventas)


def main():
    n = int(input('Cantidad de ventas (hasta 50): '))
    while n < 1 or n > 50:
        n = int(input('Cantidad de ventas (hasta 50): '))
    ventas, monto_23 = cargar(n)
    print(f'Monto de categorías 2 y 3: {monto_23:.2f}')
    print(f'Ventas de novelas: {porcentaje_novelas(ventas):.2f} %')` + PY_MAIN,
        c: r`#include <stdio.h>
#define MAX 50

typedef struct {
    int dd, mm, aaaa;
} Fecha;

typedef struct {
    int dni;
    char libro[40];
    int categoria;
    float monto;
    Fecha fecha;
} Venta;

void cargar(Venta v[], int n, float *monto_23);
float porcentaje_novelas(Venta v[], int n);

int main() {
    Venta ventas[MAX];
    int n;
    float monto_23;
    printf("Cantidad de ventas (hasta 50): ");
    scanf("%d", &n);
    while (n < 1 || n > MAX) {
        printf("Cantidad de ventas (hasta 50): ");
        scanf("%d", &n);
    }
    cargar(ventas, n, &monto_23);
    printf("Monto de categorías 2 y 3: %.2f\n", monto_23);
    printf("Ventas de novelas: %.2f %%\n", porcentaje_novelas(ventas, n));
    return 0;
}

void cargar(Venta v[], int n, float *monto_23) {
    int i;
    *monto_23 = 0;
    for (i = 0; i < n; i++) {
        printf("DNI del cliente: ");
        scanf("%d", &v[i].dni);
        printf("Libro: ");
        scanf(" %39[^\n]", v[i].libro);
        printf("Categoría (1 Novela, 2 Biografía, 3 Técnico): ");
        scanf("%d", &v[i].categoria);
        printf("Monto: ");
        scanf("%f", &v[i].monto);
        printf("Día: ");
        scanf("%d", &v[i].fecha.dd);
        printf("Mes: ");
        scanf("%d", &v[i].fecha.mm);
        printf("Año: ");
        scanf("%d", &v[i].fecha.aaaa);
        if (v[i].categoria == 2 || v[i].categoria == 3) {
            *monto_23 += v[i].monto;
        }
    }
}

float porcentaje_novelas(Venta v[], int n) {
    int i, novelas = 0;
    for (i = 0; i < n; i++) {
        if (v[i].categoria == 1) {
            novelas++;
        }
    }
    return novelas * 100.0 / n;
}
`,
        casos: [{ entradas: ['3', '30111222', 'Rayuela', '1', '15000', '1', '3', '2023', '28999000', 'Einstein', '2', '20000', '5', '6', '2023', '35123456', 'Algoritmos en C', '3', '30000.5', '10', '11', '2023'], espera: 'Monto de categorías 2 y 3: 50000.50 Ventas de novelas: 33.33 %' }],
      },
      {
        n: 'Ejercicio 2', tema: 'm15', tipo: 'practica', pide: 'Código',
        enunciado: r`Se cargan registros en un archivo binario con la estructura: código, descripción, precio y fecha de vencimiento (día, mes y año).

a) El archivo ya existe: agregar registros nuevos (carga indeterminada).

b) Modificar el precio de un producto determinado.`,
        resolucion: r`**Datos:** los productos nuevos (corte con código 0), un código y un precio nuevo. **Resultados:** el archivo actualizado.

- a) "Agregar a un archivo que existe" es el modo **append**: ~'ab'~. Graba al final sin borrar lo anterior (y si el archivo no existe, lo crea).
- b) **Modificación**: se busca el registro por código y se graba encima.
  - En C: ~fread~ hasta encontrarlo, ~fseek~ un registro hacia atrás y ~fwrite~.
  - En Python: leer todos, cambiar el precio en la lista y regrabar.

Al final se lista el archivo para comprobar el cambio. La fecha es un registro anidado.`,
        python: r`import os
import pickle


class Fecha:
    def __init__(self, dia, mes, anio):
        self.dia = dia
        self.mes = mes
        self.anio = anio


class Producto:
    def __init__(self, codigo, descripcion, precio, vencimiento):
        self.codigo = codigo
        self.descripcion = descripcion
        self.precio = precio
        self.vencimiento = vencimiento


` + PY_TODOS + r`

def agregar(nombre):
    m = open(nombre, 'ab')
    codigo = int(input('Código (0 para terminar): '))
    while codigo != 0:
        descripcion = input('Descripción: ')
        precio = float(input('Precio: '))
        dia = int(input('Día: '))
        mes = int(input('Mes: '))
        anio = int(input('Año: '))
        pickle.dump(Producto(codigo, descripcion, precio, Fecha(dia, mes, anio)), m)
        codigo = int(input('Código (0 para terminar): '))
    m.close()


def modificar_precio(nombre, codigo, precio):
    productos = leer_todos(nombre)
    encontrado = False
    for p in productos:
        if p.codigo == codigo:
            p.precio = precio
            encontrado = True
    grabar_todos(nombre, productos)
    return encontrado


def listar(nombre):
    for p in leer_todos(nombre):
        v = p.vencimiento
        print(p.codigo, p.descripcion, f'{p.precio:.2f}', f'{v.dia}/{v.mes}/{v.anio}')


def main():
    nombre = 'productos.dat'
    agregar(nombre)
    codigo = int(input('Código del producto a modificar: '))
    precio = float(input('Nuevo precio: '))
    if modificar_precio(nombre, codigo, precio):
        print('Precio modificado')
    else:
        print('No se encontró el producto')
    listar(nombre)` + PY_MAIN,
        c: r`#include <stdio.h>

typedef struct {
    int dia, mes, anio;
} Fecha;

typedef struct {
    int codigo;
    char descripcion[30];
    float precio;
    Fecha vencimiento;
} Producto;

void agregar(char nombre[]);
int modificar_precio(char nombre[], int codigo, float precio);
void listar(char nombre[]);

int main() {
    char nombre[] = "productos.dat";
    int codigo;
    float precio;
    agregar(nombre);
    printf("Código del producto a modificar: ");
    scanf("%d", &codigo);
    printf("Nuevo precio: ");
    scanf("%f", &precio);
    if (modificar_precio(nombre, codigo, precio)) {
        printf("Precio modificado\n");
    } else {
        printf("No se encontró el producto\n");
    }
    listar(nombre);
    return 0;
}

void agregar(char nombre[]) {
    Producto p;
    FILE *m = fopen(nombre, "ab");
    printf("Código (0 para terminar): ");
    scanf("%d", &p.codigo);
    while (p.codigo != 0) {
        printf("Descripción: ");
        scanf("%29s", p.descripcion);
        printf("Precio: ");
        scanf("%f", &p.precio);
        printf("Día: ");
        scanf("%d", &p.vencimiento.dia);
        printf("Mes: ");
        scanf("%d", &p.vencimiento.mes);
        printf("Año: ");
        scanf("%d", &p.vencimiento.anio);
        fwrite(&p, sizeof(Producto), 1, m);
        printf("Código (0 para terminar): ");
        scanf("%d", &p.codigo);
    }
    fclose(m);
}

int modificar_precio(char nombre[], int codigo, float precio) {
    Producto p;
    int encontrado = 0;
    FILE *m = fopen(nombre, "r+b");
    while (!encontrado && fread(&p, sizeof(Producto), 1, m) == 1) {
        if (p.codigo == codigo) {
            p.precio = precio;
            fseek(m, -(long) sizeof(Producto), SEEK_CUR);
            fwrite(&p, sizeof(Producto), 1, m);
            encontrado = 1;
        }
    }
    fclose(m);
    return encontrado;
}

void listar(char nombre[]) {
    Producto p;
    FILE *m = fopen(nombre, "rb");
    while (fread(&p, sizeof(Producto), 1, m) == 1) {
        printf("%d %s %.2f %d/%d/%d\n", p.codigo, p.descripcion, p.precio,
               p.vencimiento.dia, p.vencimiento.mes, p.vencimiento.anio);
    }
    fclose(m);
}
`,
        nota: r`Entre un ~fread~ y un ~fwrite~ sobre el mismo archivo tiene que haber un ~fseek~: el estándar de C lo exige al cambiar de leer a escribir.`,
        lab: 'archivo-binario',
        casos: [{ entradas: ['1', 'Leche', '950', '10', '12', '2026', '2', 'Yogur', '700', '5', '1', '2027', '0', '2', '750'], espera: 'Precio modificado 1 Leche 950.00 10/12/2026 2 Yogur 750.00 5/1/2027' }],
      },
    ],
  },
  {
    id: 'p2-2023-recup-t1', parcial: 2, recuperatorio: true, fecha: '6 de diciembre de 2023', tema: 'tema 1',
    items: [
      {
        n: 'Ejercicio 1', tema: 'm11', tipo: 'practica', pide: 'Código',
        enunciado: r`Una heladería registra las ventas semanales, de lunes a domingo, de sus tres postres helados (Escocés, Suizo y Almendrado) en un arreglo bidimensional de enteros: cada fila es un postre y cada columna un día.

a) Con una función **sin tipo**, ingresar las ventas de una semana y determinar el total de ventas. Mostrar el resultado en ~main()~.

b) Ingresar en ~main~ el índice de un postre y, con una función **con tipo**, determinar su venta semanal. Mostrar el resultado en ~main()~.`,
        resolucion: r`**Datos:** la matriz de 3 × 7 y un índice de postre. **Resultados:** total general y total de una fila.

- a) La carga recorre la matriz completa y **acumula** cada valor: el total general es la suma de todas las celdas.
- b) Recorre **una fila** (la del postre elegido), con el índice validado entre 0 y 2.

Un vector con los nombres de los postres permite mostrar el nombre en lugar del número.`,
        python: r`POSTRES = ['Escocés', 'Suizo', 'Almendrado']


def cargar():
    ventas = []
    total = 0
    for p in range(3):
        fila = []
        for d in range(7):
            x = int(input('Ventas del día: '))
            fila.append(x)
            total += x
        ventas.append(fila)
    return ventas, total


def venta_semanal(ventas, postre):
    suma = 0
    for x in ventas[postre]:
        suma += x
    return suma


def main():
    ventas, total = cargar()
    print('Total de ventas:', total)
    postre = int(input('Índice del postre (0 a 2): '))
    while postre < 0 or postre > 2:
        postre = int(input('Índice del postre (0 a 2): '))
    print('Venta semanal de', POSTRES[postre], ':', venta_semanal(ventas, postre))` + PY_MAIN,
        c: r`#include <stdio.h>
#define M 3
#define N 7

void cargar(int ventas[][N], int *total);
int venta_semanal(int ventas[][N], int postre);

int main() {
    char postres[M][12] = {"Escocés", "Suizo", "Almendrado"};
    int ventas[M][N], total, postre;
    cargar(ventas, &total);
    printf("Total de ventas: %d\n", total);
    printf("Índice del postre (0 a 2): ");
    scanf("%d", &postre);
    while (postre < 0 || postre > 2) {
        printf("Índice del postre (0 a 2): ");
        scanf("%d", &postre);
    }
    printf("Venta semanal de %s : %d\n", postres[postre], venta_semanal(ventas, postre));
    return 0;
}

void cargar(int ventas[][N], int *total) {
    int p, d;
    *total = 0;
    for (p = 0; p < M; p++) {
        for (d = 0; d < N; d++) {
            printf("Ventas del día: ");
            scanf("%d", &ventas[p][d]);
            *total += ventas[p][d];
        }
    }
}

int venta_semanal(int ventas[][N], int postre) {
    int d, suma = 0;
    for (d = 0; d < N; d++) {
        suma += ventas[postre][d];
    }
    return suma;
}
`,
        casos: [{ entradas: ['1', '2', '3', '4', '5', '6', '7', '2', '2', '2', '2', '2', '2', '2', '0', '0', '0', '0', '0', '0', '5', '1'], espera: 'Total de ventas: 47 Venta semanal de Suizo : 14' }],
      },
      {
        n: 'Ejercicio 2', tema: 'm15', tipo: 'practica', pide: 'Código',
        enunciado: r`Una empresa de envío de encomiendas registra su actividad en un archivo binario con la estructura: código de envío, destino, valor y enviado (verdadero/falso). Suponga que el archivo ya existe y tiene datos.

a) Con una función **con tipo**, determinar el valor total de las encomiendas ya despachadas (enviadas). Mostrar el resultado en ~main()~.

b) Con una función **sin tipo**, implementar una **baja física** que recibe el código de envío a eliminar. Mostrar el resultado en ~main()~.`,
        resolucion: r`**Datos:** el archivo y un código. **Resultados:** valor total de lo enviado; el archivo sin el registro.

- a) Acumulador de ~valor~ sobre los registros con ~enviado~ verdadero.
- b) Una **baja física** saca el registro del archivo de verdad:
  - Se copian a un archivo **temporal** todos los registros **menos** el que se borra.
  - Después se reemplaza el original: en C, ~remove~ y ~rename~.
  - En Python con pickle, alcanza con leer todos y regrabar sin ese registro.

Como la función es *sin tipo*, en C avisa si lo encontró con un puntero a un entero de main.`,
        python: r`import os
import pickle


class Envio:
    def __init__(self, codigo, destino, valor, enviado):
        self.codigo = codigo
        self.destino = destino
        self.valor = valor
        self.enviado = enviado


` + PY_TODOS + r`

def crear(nombre, n):
    m = open(nombre, 'wb')
    for i in range(n):
        codigo = int(input('Código de envío: '))
        destino = input('Destino: ')
        valor = float(input('Valor: '))
        enviado = int(input('Enviado (1 sí, 0 no): ')) == 1
        pickle.dump(Envio(codigo, destino, valor, enviado), m)
    m.close()


def total_enviado(nombre):
    total = 0
    for e in leer_todos(nombre):
        if e.enviado:
            total += e.valor
    return total


def baja_fisica(nombre, codigo):
    quedan = []
    encontrado = False
    for e in leer_todos(nombre):
        if e.codigo == codigo:
            encontrado = True
        else:
            quedan.append(e)
    grabar_todos(nombre, quedan)
    return encontrado


def main():
    nombre = 'envios.dat'
    crear(nombre, int(input('Cantidad de envíos: ')))
    print(f'Valor despachado: {total_enviado(nombre):.2f}')
    if baja_fisica(nombre, int(input('Código a eliminar: '))):
        print('Envío eliminado')
    else:
        print('No se encontró el envío')
    for e in leer_todos(nombre):
        print(e.codigo, e.destino, f'{e.valor:.2f}', 'sí' if e.enviado else 'no')` + PY_MAIN,
        c: r`#include <stdio.h>

typedef struct {
    int codigo;
    char destino[30];
    float valor;
    int enviado;
} Envio;

void crear(char nombre[], int n);
float total_enviado(char nombre[]);
void baja_fisica(char nombre[], int codigo, int *encontrado);
void listar(char nombre[]);

int main() {
    char nombre[] = "envios.dat";
    int n, codigo, encontrado;
    printf("Cantidad de envíos: ");
    scanf("%d", &n);
    crear(nombre, n);
    printf("Valor despachado: %.2f\n", total_enviado(nombre));
    printf("Código a eliminar: ");
    scanf("%d", &codigo);
    baja_fisica(nombre, codigo, &encontrado);
    if (encontrado) {
        printf("Envío eliminado\n");
    } else {
        printf("No se encontró el envío\n");
    }
    listar(nombre);
    return 0;
}

void crear(char nombre[], int n) {
    int i;
    Envio e;
    FILE *m = fopen(nombre, "wb");
    for (i = 0; i < n; i++) {
        printf("Código de envío: ");
        scanf("%d", &e.codigo);
        printf("Destino: ");
        scanf("%29s", e.destino);
        printf("Valor: ");
        scanf("%f", &e.valor);
        printf("Enviado (1 sí, 0 no): ");
        scanf("%d", &e.enviado);
        fwrite(&e, sizeof(Envio), 1, m);
    }
    fclose(m);
}

float total_enviado(char nombre[]) {
    Envio e;
    float total = 0;
    FILE *m = fopen(nombre, "rb");
    while (fread(&e, sizeof(Envio), 1, m) == 1) {
        if (e.enviado) {
            total += e.valor;
        }
    }
    fclose(m);
    return total;
}

void baja_fisica(char nombre[], int codigo, int *encontrado) {
    Envio e;
    FILE *m = fopen(nombre, "rb");
    FILE *t = fopen("temporal.dat", "wb");
    *encontrado = 0;
    while (fread(&e, sizeof(Envio), 1, m) == 1) {
        if (e.codigo == codigo) {
            *encontrado = 1;
        } else {
            fwrite(&e, sizeof(Envio), 1, t);
        }
    }
    fclose(m);
    fclose(t);
    remove(nombre);
    rename("temporal.dat", nombre);
}

void listar(char nombre[]) {
    Envio e;
    FILE *m = fopen(nombre, "rb");
    while (fread(&e, sizeof(Envio), 1, m) == 1) {
        printf("%d %s %.2f %s\n", e.codigo, e.destino, e.valor, e.enviado ? "sí" : "no");
    }
    fclose(m);
}
`,
        nota: NOTA_EXISTE,
        lab: 'archivo-binario',
        casos: [{ entradas: ['3', '10', 'Salta', '1500', '1', '20', 'Tucuman', '2000', '0', '30', 'Jujuy', '700.5', '1', '20'], espera: 'Valor despachado: 2200.50 Envío eliminado 10 Salta 1500.00 sí 30 Jujuy 700.50 sí' }],
      },
    ],
  },
  {
    id: 'p2-2023-recup-t2', parcial: 2, recuperatorio: true, fecha: '6 de diciembre de 2023', tema: 'tema 2',
    items: [
      {
        n: 'Ejercicio 1', tema: 'm13', tipo: 'practica', pide: 'Código',
        enunciado: r`Un centro médico registra la información de sus N pacientes en un arreglo de registros: código, nombre, edad, sexo (1 masculino, 2 femenino) y fecha de atención (día, mes, año), usando un registro jerarquizado.

a) Realizar la carga del arreglo con una función **sin tipo**.

b) Encontrar con una función **con tipo** el promedio de los pacientes de sexo masculino que superan los 45 años. Mostrar el resultado en ~main()~.`,
        resolucion: r`**Datos:** N y los registros. **Resultado:** promedio de edad de los varones mayores de 45. **Condición:** ~sexo == 1 and edad > 45~.

"Registro jerarquizado" = **anidado**: la fecha de atención es un registro dentro del paciente. La función con tipo recorre el arreglo, acumula la edad y cuenta los que cumplen las dos condiciones, y devuelve el cociente (o 0 si no hay ninguno).

La frase "el promedio de pacientes" admite otra lectura: la **proporción** de varones mayores de 45 sobre el total. En ese caso se divide el contador por N. Conviene aclararlo en el parcial.`,
        python: r`class Fecha:
    def __init__(self, dia, mes, anio):
        self.dia = dia
        self.mes = mes
        self.anio = anio


class Paciente:
    def __init__(self, codigo, nombre, edad, sexo, atencion):
        self.codigo = codigo
        self.nombre = nombre
        self.edad = edad
        self.sexo = sexo
        self.atencion = atencion


def cargar(n):
    pacientes = []
    for i in range(n):
        codigo = int(input('Código: '))
        nombre = input('Nombre: ')
        edad = int(input('Edad: '))
        sexo = int(input('Sexo (1 M, 2 F): '))
        dia = int(input('Día: '))
        mes = int(input('Mes: '))
        anio = int(input('Año: '))
        pacientes.append(Paciente(codigo, nombre, edad, sexo, Fecha(dia, mes, anio)))
    return pacientes


def promedio_varones_45(pacientes):
    suma = 0
    cant = 0
    for p in pacientes:
        if p.sexo == 1 and p.edad > 45:
            suma += p.edad
            cant += 1
    if cant == 0:
        return 0
    return suma / cant


def main():
    pacientes = cargar(int(input('Cantidad de pacientes: ')))
    print(f'Promedio de edad (varones de más de 45): {promedio_varones_45(pacientes):.2f}')` + PY_MAIN,
        c: r`#include <stdio.h>

typedef struct {
    int dia, mes, anio;
} Fecha;

typedef struct {
    int codigo;
    char nombre[30];
    int edad;
    int sexo;
    Fecha atencion;
} Paciente;

void cargar(Paciente v[], int n);
float promedio_varones_45(Paciente v[], int n);

int main() {
    Paciente pacientes[100];
    int n;
    printf("Cantidad de pacientes: ");
    scanf("%d", &n);
    cargar(pacientes, n);
    printf("Promedio de edad (varones de más de 45): %.2f\n", promedio_varones_45(pacientes, n));
    return 0;
}

void cargar(Paciente v[], int n) {
    int i;
    for (i = 0; i < n; i++) {
        printf("Código: ");
        scanf("%d", &v[i].codigo);
        printf("Nombre: ");
        scanf("%29s", v[i].nombre);
        printf("Edad: ");
        scanf("%d", &v[i].edad);
        printf("Sexo (1 M, 2 F): ");
        scanf("%d", &v[i].sexo);
        printf("Día: ");
        scanf("%d", &v[i].atencion.dia);
        printf("Mes: ");
        scanf("%d", &v[i].atencion.mes);
        printf("Año: ");
        scanf("%d", &v[i].atencion.anio);
    }
}

float promedio_varones_45(Paciente v[], int n) {
    int i, suma = 0, cant = 0;
    for (i = 0; i < n; i++) {
        if (v[i].sexo == 1 && v[i].edad > 45) {
            suma += v[i].edad;
            cant++;
        }
    }
    if (cant == 0) {
        return 0;
    }
    return (float) suma / cant;
}
`,
        casos: [{ entradas: ['4', '1', 'Ana', '50', '2', '1', '2', '2023', '2', 'Luis', '60', '1', '3', '2', '2023', '3', 'Juan', '47', '1', '4', '2', '2023', '4', 'Pedro', '30', '1', '5', '2', '2023'], espera: 'Promedio de edad (varones de más de 45): 53.50' }],
      },
      {
        n: 'Ejercicio 2', tema: 'm15', tipo: 'practica', pide: 'Código',
        enunciado: r`Una empresa de vuelos registra sus N vuelos en un archivo llamado ~vuelos.dat~ con la estructura: número de vuelo, destino y cantidad de pasajes vendidos.

a) Con una función **sin tipo**, crear el archivo binario e ingresar los datos de los N vuelos.

b) Con una función **con tipo**, ingresar un número de vuelo y, si se encuentra, modificar la cantidad de pasajes vendidos. Indicar en ~main()~ si se encontró o no el vuelo.`,
        resolucion: r`**Datos:** N vuelos; un número de vuelo y la nueva cantidad de pasajes. **Resultados:** el archivo modificado y el mensaje.

- a) Alta con ~'wb'~.
- b) **Modificación** con búsqueda: la función lee el número, recorre el archivo y, si lo encuentra, pide la cantidad nueva y graba el registro en su lugar. En C, ~fseek~ un registro atrás y ~fwrite~ con el archivo abierto en ~"r+b"~. Devuelve verdadero o falso, y main muestra el mensaje.

El listado final permite comprobar el cambio.`,
        python: r`import os
import pickle


class Vuelo:
    def __init__(self, numero, destino, pasajes):
        self.numero = numero
        self.destino = destino
        self.pasajes = pasajes


` + PY_TODOS + r`

def crear(nombre, n):
    m = open(nombre, 'wb')
    for i in range(n):
        numero = int(input('Número de vuelo: '))
        destino = input('Destino: ')
        pasajes = int(input('Pasajes vendidos: '))
        pickle.dump(Vuelo(numero, destino, pasajes), m)
    m.close()


def modificar(nombre):
    numero = int(input('Vuelo a modificar: '))
    vuelos = leer_todos(nombre)
    for v in vuelos:
        if v.numero == numero:
            v.pasajes = int(input('Pasajes vendidos: '))
            grabar_todos(nombre, vuelos)
            return True
    return False


def main():
    nombre = 'vuelos.dat'
    crear(nombre, int(input('Cantidad de vuelos: ')))
    if modificar(nombre):
        print('Vuelo modificado')
    else:
        print('No se encontró el vuelo')
    for v in leer_todos(nombre):
        print(v.numero, v.destino, v.pasajes)` + PY_MAIN,
        c: r`#include <stdio.h>

typedef struct {
    int numero;
    char destino[30];
    int pasajes;
} Vuelo;

void crear(char nombre[], int n);
int modificar(char nombre[]);

int main() {
    char nombre[] = "vuelos.dat";
    int n;
    Vuelo v;
    FILE *m;
    printf("Cantidad de vuelos: ");
    scanf("%d", &n);
    crear(nombre, n);
    if (modificar(nombre)) {
        printf("Vuelo modificado\n");
    } else {
        printf("No se encontró el vuelo\n");
    }
    m = fopen(nombre, "rb");
    while (fread(&v, sizeof(Vuelo), 1, m) == 1) {
        printf("%d %s %d\n", v.numero, v.destino, v.pasajes);
    }
    fclose(m);
    return 0;
}

void crear(char nombre[], int n) {
    int i;
    Vuelo v;
    FILE *m = fopen(nombre, "wb");
    for (i = 0; i < n; i++) {
        printf("Número de vuelo: ");
        scanf("%d", &v.numero);
        printf("Destino: ");
        scanf("%29s", v.destino);
        printf("Pasajes vendidos: ");
        scanf("%d", &v.pasajes);
        fwrite(&v, sizeof(Vuelo), 1, m);
    }
    fclose(m);
}

int modificar(char nombre[]) {
    Vuelo v;
    int numero;
    FILE *m = fopen(nombre, "r+b");
    printf("Vuelo a modificar: ");
    scanf("%d", &numero);
    while (fread(&v, sizeof(Vuelo), 1, m) == 1) {
        if (v.numero == numero) {
            printf("Pasajes vendidos: ");
            scanf("%d", &v.pasajes);
            fseek(m, -(long) sizeof(Vuelo), SEEK_CUR);
            fwrite(&v, sizeof(Vuelo), 1, m);
            fclose(m);
            return 1;
        }
    }
    fclose(m);
    return 0;
}
`,
        lab: 'archivo-binario',
        casos: [
          { entradas: ['2', '100', 'Salta', '50', '200', 'Lima', '120', '200', '130'], espera: 'Vuelo modificado 100 Salta 50 200 Lima 130' },
          { entradas: ['2', '100', 'Salta', '50', '200', 'Lima', '120', '999'], espera: 'No se encontró el vuelo 100 Salta 50 200 Lima 120' },
        ],
      },
    ],
  },
];
