const r = String.raw;

export default {
  intro: r`Un **registro** agrupa datos de **distinto tipo** que describen una misma cosa: un producto tiene código (entero), descripción (cadena) y precio (real). Cada dato es un **campo**. Fichas 17 y 18: definirlos, armar **arreglos de registros**, buscarlos y ordenarlos por un campo. Son la base de los archivos del segundo parcial.`,
  teoria: [
    {
      id: 'registro', titulo: 'Definir y usar un registro',
      texto: r`En Python un registro se define con una **clase** cuyo constructor ~__init__~ crea los campos; en C, con ~struct~.

~~~python
class Producto:
    def __init__(self, codigo, descripcion, precio):
        self.codigo = codigo
        self.descripcion = descripcion
        self.precio = precio

def to_string(p):
    return str(p.codigo) + ' ' + p.descripcion + ' $' + str(p.precio)

p = Producto(101, 'Lapicera', 850.0)
p.precio = p.precio * 1.1          # se accede con el punto
print(to_string(p))
~~~
~~~c
#include <stdio.h>
#include <string.h>

typedef struct {
    int codigo;
    char descripcion[40];
    float precio;
} Producto;

int main() {
    Producto p;
    p.codigo = 101;
    strcpy(p.descripcion, "Lapicera");
    p.precio = 850.0;
    p.precio = p.precio * 1.1;
    printf("%d %s $%.2f\n", p.codigo, p.descripcion, p.precio);
    return 0;
}
~~~

Con ~typedef~ el tipo se llama directamente ~Producto~ (sin escribir ~struct~ cada vez). En C los registros se **copian** al asignar (~q = p~ copia todos los campos); en Python ~q = p~ hace que las dos variables apunten al **mismo** registro.`,
    },
    {
      id: 'anidados', titulo: 'Registros anidados',
      texto: r`Un campo puede ser a su vez un registro. La librería del segundo parcial guarda la **fecha** de cada venta como un registro con día, mes y año:

~~~python
class Fecha:
    def __init__(self, dia, mes, anio):
        self.dia = dia
        self.mes = mes
        self.anio = anio

class Venta:
    def __init__(self, codigo, categoria, monto, fecha):
        self.codigo = codigo
        self.categoria = categoria
        self.monto = monto
        self.fecha = fecha

v = Venta(7, 2, 15400.0, Fecha(14, 11, 2023))
print(v.fecha.mes)      # 11
~~~
~~~c
typedef struct {
    int dia, mes, anio;
} Fecha;

typedef struct {
    int codigo, categoria;
    float monto;
    Fecha fecha;
} Venta;

/* v.fecha.mes */
~~~`,
    },
    {
      id: 'arreglo', titulo: 'Arreglos de registros',
      texto: r`El caso típico: un vector donde cada casilla es un registro. Se carga con una función y se recorre accediendo a ~v[i].campo~.

~~~python
def cargar(n):
    v = [None] * n
    for i in range(n):
        codigo = int(input('Código: '))
        descripcion = input('Descripción: ')
        precio = float(input('Precio: '))
        v[i] = Producto(codigo, descripcion, precio)
    return v

def buscar(v, codigo):
    for i in range(len(v)):
        if v[i].codigo == codigo:
            return i
    return -1
~~~
~~~c
void cargar(Producto v[], int n) {
    int i;
    for (i = 0; i < n; i++) {
        printf("Código: ");
        scanf("%d", &v[i].codigo);
        printf("Descripción: ");
        scanf("%39s", v[i].descripcion);
        printf("Precio: ");
        scanf("%f", &v[i].precio);
    }
}

int buscar(Producto v[], int n, int codigo) {
    int i;
    for (i = 0; i < n; i++) {
        if (v[i].codigo == codigo) {
            return i;
        }
    }
    return -1;
}
~~~

En Python el vector se crea con ~[None] * n~ y cada casilla recibe un registro **nuevo** en cada vuelta. (Con ~[Producto(0, '', 0)] * n~ las n casillas serían el mismo registro.)`,
    },
    {
      id: 'ordenar', titulo: 'Ordenar por un campo',
      texto: r`Para listar "ordenado por descripción" se ordena el vector comparando **ese campo**, pero se intercambian los **registros completos** (si se intercambiara solo el campo, se mezclarían los datos de un producto con los de otro).

~~~python
def ordenar_por_descripcion(v):
    n = len(v)
    for i in range(n - 1):
        for j in range(i + 1, n):
            if v[i].descripcion > v[j].descripcion:
                v[i], v[j] = v[j], v[i]
~~~
~~~c
void ordenar_por_descripcion(Producto v[], int n) {
    int i, j;
    Producto aux;
    for (i = 0; i < n - 1; i++) {
        for (j = i + 1; j < n; j++) {
            if (strcmp(v[i].descripcion, v[j].descripcion) > 0) {
                aux = v[i];
                v[i] = v[j];
                v[j] = aux;
            }
        }
    }
}
~~~

Es el método de **selección directa** (ver *Ordenamiento*). En Python también existe ~v.sort(key=lambda p: p.descripcion)~, pero en el parcial se espera el algoritmo.`,
    },
  ],
  ejercicios: [
    {
      id: 'e1', fuente: 'Segundo parcial 2018', lab: 'ordenar-registros',
      enunciado: r`Inventario: arreglo de registros con código, descripción, cantidad y precio. a) Dado un código, mostrar los datos del producto o "no existe". b) Listar el inventario ordenado por descripción.`,
      pasos: [
        r`a) Búsqueda secuencial por el campo ~codigo~ que devuelve la posición o −1.`,
        r`b) Ordenamiento por selección comparando ~descripcion~ e intercambiando registros completos, y después un ~for~ que muestra cada uno.`,
        r`Resuelto y verificado en *Parciales resueltos*, 16/11/2018.`,
      ],
    },
    {
      id: 'e2', fuente: 'Segundo parcial 2023',
      enunciado: r`Librería: 50 ventas con código, categoría (1 a 3), monto y fecha (registro anidado). Mostrar el monto total de las categorías 2 y 3 y el porcentaje de ventas de la categoría 1.`,
      pasos: [
        r`Un recorrido: si la categoría es 2 o 3 se acumula el monto; si es 1 se cuenta.`,
        r`Porcentaje: ~cant_cat1 * 100 / 50~. La fecha no interviene en los cálculos, pero hay que cargarla.`,
      ],
    },
    {
      id: 'e3', fuente: 'Ficha 17',
      enunciado: r`¿Qué muestra?
~~~python
a = Producto(1, 'Goma', 300)
b = a
b.precio = 500
print(a.precio)
~~~`,
      pasos: [
        r`~b = a~ no copia el registro: ~a~ y ~b~ son dos nombres del **mismo** objeto.`,
      ],
      respuesta: r`500. En C, ~b = a~ sí copia y ~a.precio~ seguiría en 300.`,
    },
    {
      id: 'e4', fuente: 'Recuperatorio 2023',
      enunciado: r`Centro médico: registros con nombre, edad, sexo y fecha de consulta. Mostrar el promedio de edad de los pacientes varones mayores de 45.`,
      pasos: [
        r`Filtro doble: ~p.sexo == 'M' and p.edad > 45~. Acumular edades y contar.`,
        r`El enunciado original es ambiguo (se puede leer como "promedio de edad de los varones" y "cuántos son mayores de 45"). En el parcial, escribí cuál interpretación usaste.`,
      ],
    },
    {
      id: 'e5', fuente: 'Ficha 18', lab: 'ordenar-registros',
      enunciado: r`¿Por qué al ordenar un arreglo de registros por precio no alcanza con intercambiar los precios?`,
      pasos: [
        r`Porque el precio quedaría asociado a otro código y otra descripción: se rompe el registro.`,
        r`Se compara un campo y se intercambian los registros enteros.`,
      ],
    },
  ],
  preguntas: [
    { id: 'm13-q1', p: r`¿Qué diferencia a un registro de un arreglo?`, opciones: ['Ninguna', 'El registro agrupa campos de distinto tipo, accedidos por nombre; el arreglo, elementos del mismo tipo, por índice', 'El registro es más rápido', 'El arreglo puede guardar registros, pero un registro nunca puede tener un arreglo adentro'], ok: 1, por: r`~p.precio~ contra ~v[3]~.` },
    { id: 'm13-q2', p: r`En C, ¿cómo se accede al mes de la fecha de la venta ~v[i]~?`, opciones: ['v[i].mes', 'v[i].fecha.mes', 'v.fecha[i].mes', 'v[i]->mes'], ok: 1, por: r`Primero la casilla, después el campo ~fecha~, después su campo ~mes~.` },
    { id: 'm13-q3', p: r`¿Qué hace ~typedef~ en ~typedef struct {…} Producto;~?`, opciones: ['Crea una variable llamada Producto y reserva memoria para sus campos', 'Le da el nombre Producto al tipo struct', 'Reserva memoria', 'Es obligatorio para usar struct'], ok: 1, por: r`Define un nombre de tipo; después se declaran variables con ~Producto p;~.` },
    { id: 'm13-q4', p: r`En Python, ¿cómo se crea un vector de n registros distintos?`, opciones: ['[Producto(0, "", 0)] * n', '[None] * n y asignar un Producto nuevo a cada casilla', 'Producto * n', 'list(Producto)'], ok: 1, por: r`La primera opción repite el mismo objeto n veces.` },
    { id: 'm13-q5', p: r`Al ordenar registros por descripción en C, la comparación correcta es…`, opciones: ['v[i].descripcion > v[j].descripcion', 'strcmp(v[i].descripcion, v[j].descripcion) > 0', 'v[i] > v[j]', 'strcpy(v[i].descripcion, v[j].descripcion)'], ok: 1, por: r`Las cadenas se comparan con ~strcmp~.` },
    { id: 'm13-q6', p: r`En Python, ~q = p~ con un registro…`, opciones: ['copia todos los campos a un registro nuevo, igual que en C', 'hace que q y p sean el mismo registro', 'da error', 'copia solo el primer campo'], ok: 1, por: r`Las variables guardan referencias: después de ~q = p~, modificar ~q.precio~ modifica ~p.precio~.` },
  ],
};
