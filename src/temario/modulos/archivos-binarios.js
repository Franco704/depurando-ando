const r = String.raw;

export default {
  intro: r`El ejercicio 2 de todos los segundos parciales: un archivo de **registros** (artículos, camiones, vuelos, encomiendas) donde hay que **crear** (dar de alta), **listar**, **buscar**, **modificar** y dar de **baja**. En Python los registros se graban con el módulo ~pickle~ (Ficha 23); en C, con ~fwrite~ y ~fread~ de registros de tamaño fijo.`,
  teoria: [
    {
      id: 'pickle', titulo: 'Grabar y leer registros',
      texto: r`~pickle.dump(objeto, archivo)~ **serializa** el registro (lo convierte en bytes) y lo graba; ~pickle.load(archivo)~ lee el siguiente. El archivo se abre en modo binario: ~'wb'~, ~'ab'~, ~'rb'~, ~'r+b'~.

~~~python
import pickle
import os

class Camion:
    def __init__(self, patente, destino, peso):
        self.patente = patente
        self.destino = destino
        self.peso = peso

def alta(nombre):
    m = open(nombre, 'ab')
    patente = input('Patente: ')
    destino = input('Destino: ')
    peso = float(input('Peso: '))
    pickle.dump(Camion(patente, destino, peso), m)
    m.close()

def listar(nombre):
    if not os.path.exists(nombre):
        print('El archivo no existe')
        return
    tam = os.path.getsize(nombre)
    m = open(nombre, 'rb')
    while m.tell() < tam:
        c = pickle.load(m)
        print(c.patente, c.destino, c.peso)
    m.close()
~~~
~~~c
#include <stdio.h>

typedef struct {
    char patente[10];
    char destino[30];
    float peso;
} Camion;

void alta(char *nombre) {
    Camion c;
    FILE *m = fopen(nombre, "ab");
    printf("Patente: ");
    scanf("%9s", c.patente);
    printf("Destino: ");
    scanf("%29s", c.destino);
    printf("Peso: ");
    scanf("%f", &c.peso);
    fwrite(&c, sizeof(Camion), 1, m);
    fclose(m);
}

void listar(char *nombre) {
    Camion c;
    FILE *m = fopen(nombre, "rb");
    if (m == NULL) {
        printf("El archivo no existe\n");
        return;
    }
    while (fread(&c, sizeof(Camion), 1, m) == 1) {
        printf("%s %s %.2f\n", c.patente, c.destino, c.peso);
    }
    fclose(m);
}
~~~

**Fin del archivo**: en Python se compara la posición actual (~m.tell()~) con el tamaño (~os.path.getsize~), como en la Ficha 23. En C, ~fread~ devuelve cuántos registros leyó: cuando devuelve 0, se terminó.`,
    },
    {
      id: 'directo', titulo: 'Acceso directo: seek y tell',
      texto: r`El archivo tiene un **puntero de posición** que avanza a medida que se lee o se escribe. Se puede mover:

| | Python | C |
|---|---|---|
| dónde estoy | ~m.tell()~ | ~ftell(m)~ |
| ir a la posición p (desde el principio) | ~m.seek(p, 0)~ | ~fseek(m, p, SEEK_SET)~ |
| moverse p bytes desde la posición actual | ~m.seek(p, 1)~ (solo en binario) | ~fseek(m, p, SEEK_CUR)~ |
| ir al final | ~m.seek(0, 2)~ | ~fseek(m, 0, SEEK_END)~ |

En C los registros miden siempre ~sizeof(Camion)~ bytes, así que el registro número ~i~ empieza en ~i * sizeof(Camion)~ y se puede ir **directo** a él. Para **modificar** el registro recién leído, se retrocede un registro y se sobrescribe:

~~~c
fseek(m, -(long) sizeof(Camion), SEEK_CUR);
fwrite(&c, sizeof(Camion), 1, m);
fseek(m, 0, SEEK_CUR);   /* necesario entre escribir y volver a leer */
~~~

Con ~pickle~ los registros **no** tienen tamaño fijo (una patente más larga ocupa más bytes). Para modificar se guarda la posición **antes** de leer (~pos = m.tell()~) y, si el registro nuevo ocupa lo mismo, se vuelve con ~m.seek(pos)~ y se graba encima. Si puede cambiar de tamaño (o por simplicidad), se usa la técnica de reescribir el archivo completo: leer todos los registros a una lista, modificar, y volver a grabar con ~'wb'~.`,
    },
    {
      id: 'bajas', titulo: 'Baja lógica y baja física',
      texto: r`- **Baja lógica**: el registro **sigue en el archivo** pero se lo marca como borrado con un campo extra (~activo = False~, o en C ~int activo~ en 0). Los listados y los cálculos lo saltean. Es rápida y se puede deshacer.
- **Baja física**: el registro **desaparece**. Se copian todos los registros que quedan a un archivo temporal y después se reemplaza el original.

~~~python
def baja_fisica(nombre, patente):
    tam = os.path.getsize(nombre)
    m = open(nombre, 'rb')
    t = open('temporal.dat', 'wb')
    while m.tell() < tam:
        c = pickle.load(m)
        if c.patente != patente:
            pickle.dump(c, t)
    m.close()
    t.close()
    os.remove(nombre)
    os.rename('temporal.dat', nombre)
~~~
~~~c
void baja_fisica(char *nombre, char *patente) {
    Camion c;
    FILE *m = fopen(nombre, "rb");
    FILE *t = fopen("temporal.dat", "wb");
    while (fread(&c, sizeof(Camion), 1, m) == 1) {
        if (strcmp(c.patente, patente) != 0) {
            fwrite(&c, sizeof(Camion), 1, t);
        }
    }
    fclose(m);
    fclose(t);
    remove(nombre);
    rename("temporal.dat", nombre);
}
~~~

Una baja **lógica** en C se hace leyendo hasta encontrar el registro, poniendo ~c.activo = 0~ y sobrescribiéndolo con ~fseek~ hacia atrás. En Python, con la técnica de la lista: se leen todos, se marca el que corresponde y se graban de nuevo.`,
    },
    {
      id: 'menu', titulo: 'El programa completo: menú de opciones',
      texto: r`El parcial suele pedir "un menú con las siguientes opciones". Esqueleto:

~~~python
def main():
    nombre = 'camiones.dat'
    op = -1
    while op != 0:
        print('1. Alta  2. Listar  3. Mayor peso  0. Salir')
        op = int(input('Opción: '))
        if op == 1:
            alta(nombre)
        elif op == 2:
            listar(nombre)
        elif op == 3:
            mayor_peso(nombre)
~~~
~~~c
int main() {
    int op;
    char nombre[] = "camiones.dat";
    do {
        printf("1. Alta  2. Listar  3. Mayor peso  0. Salir\n");
        printf("Opción: ");
        scanf("%d", &op);
        switch (op) {
            case 1: alta(nombre); break;
            case 2: listar(nombre); break;
            case 3: mayor_peso(nombre); break;
        }
    } while (op != 0);
    return 0;
}
~~~

Cada opción abre el archivo, hace lo suyo y lo cierra. Los cálculos (el mayor, porcentajes, totales) son los mismos patrones de siempre, recorriendo el archivo en vez de un vector.`,
    },
  ],
  ejercicios: [
    {
      id: 'e1', fuente: 'Segundo parcial 2023', lab: 'archivo-binario',
      enunciado: r`Camiones en un archivo: a) crear el archivo; b) mostrar la patente y el destino del camión de mayor peso; c) el porcentaje de camiones de más de 50.000 kg.`,
      pasos: [
        r`a) Alta con ~pickle.dump~ (o ~fwrite~) en un ciclo con corte.`,
        r`b) y c) Un recorrido: mayor con su patente y destino, y dos contadores (total y pesados).`,
        r`Resuelto y probado en *Parciales resueltos*, 24/11/2023 tema 2.`,
      ],
    },
    {
      id: 'e2', fuente: 'Segundo parcial 2022', lab: 'archivo-binario',
      enunciado: r`Artículos con código, descripción, stock, precio de costo y de venta y un campo de estado. a) Baja lógica de un artículo por código. b) El artículo de mayor ganancia (venta − costo) y su stock.`,
      pasos: [
        r`a) Buscar el código y poner ~activo~ en falso, sin sacar el registro.`,
        r`b) Recorrer salteando los inactivos y guardar el de mayor ~venta - costo~.`,
      ],
    },
    {
      id: 'e3', fuente: 'Recuperatorio 2023',
      enunciado: r`Encomiendas: mostrar el total enviado y hacer la **baja física** de una encomienda por número.`,
      pasos: [
        r`Total: recorrido acumulando.`,
        r`Baja física: copiar a ~temporal.dat~ todas menos la buscada; borrar el original y renombrar el temporal.`,
      ],
    },
    {
      id: 'e4', fuente: 'Ficha 23',
      enunciado: r`¿Por qué este ciclo de lectura de Python termina con un error?
~~~python
m = open('datos.dat', 'rb')
while True:
    r = pickle.load(m)
    print(r.codigo)
~~~`,
      pasos: [
        r`No controla el fin del archivo: después del último registro, ~pickle.load~ lanza ~EOFError~.`,
        r`Corrección: ~while m.tell() < os.path.getsize('datos.dat'):~.`,
      ],
    },
    {
      id: 'e5', fuente: 'Recuperatorio 2023', lab: 'archivo-binario',
      enunciado: r`Vuelos: modificar la cantidad de pasajes vendidos de un vuelo cuyo código se ingresa.`,
      pasos: [
        r`En C: leer registro por registro; al encontrar el código, cambiar el campo, ~fseek(m, -(long) sizeof(Vuelo), SEEK_CUR)~ y ~fwrite~. El archivo se abre en ~"r+b"~.`,
        r`En Python: cargar todos en una lista, modificar el que corresponde y grabar la lista con ~'wb'~.`,
      ],
    },
  ],
  preguntas: [
    { id: 'm15-q1', p: r`¿Qué hace ~pickle.dump(r, m)~?`, opciones: ['Lee un registro', 'Convierte el registro en bytes y lo graba en el archivo', 'Borra el registro', 'Lee el siguiente registro del archivo y lo convierte en un objeto de Python'], ok: 1, por: r`Serializa y graba. ~pickle.load~ hace lo inverso.` },
    { id: 'm15-q2', p: r`¿Cómo se detecta el fin de un archivo de pickle, según la Ficha 23?`, opciones: ['Cuando load devuelve None', 'Comparando m.tell() con os.path.getsize()', 'Con fread', 'No se puede'], ok: 1, por: r`Mientras la posición actual sea menor que el tamaño, quedan registros.` },
    { id: 'm15-q3', p: r`¿Qué diferencia hay entre baja lógica y física?`, opciones: ['Ninguna', 'La lógica marca el registro como inactivo; la física lo saca del archivo', 'La física solo marca el registro y la lógica lo borra del disco definitivamente', 'La lógica borra el archivo'], ok: 1, por: r`La física requiere reescribir el archivo (por ejemplo, con un temporal).` },
    { id: 'm15-q4', p: r`En C, ¿qué devuelve ~fread(&c, sizeof(c), 1, m)~ al llegar al final?`, opciones: ['1', '0', '-1', 'NULL'], ok: 1, por: r`Devuelve la cantidad de registros leídos: 0 si no pudo leer ninguno.` },
    { id: 'm15-q5', p: r`¿Para qué sirve ~fseek(m, -(long) sizeof(R), SEEK_CUR)~?`, opciones: ['Para ir al principio', 'Para retroceder un registro y sobrescribir el que se acaba de leer', 'Para ir al final', 'Para ir directamente al último registro del archivo y agregar uno nuevo'], ok: 1, por: r`Después de leer, el puntero quedó al principio del siguiente: se vuelve un registro atrás.` },
    { id: 'm15-q6', p: r`¿Con qué modo se agregan registros sin borrar los que hay?`, opciones: ["'wb'", "'rb'", "'ab'", "'w'"], ok: 2, por: r`~'ab'~: agregado en binario.` },
    { id: 'm15-q7', p: r`¿Por qué en C se puede calcular dónde empieza el registro i?`, opciones: ['Porque los registros están ordenados', 'Porque todos miden sizeof del struct', 'Porque se guardan como texto', 'No se puede'], ok: 1, por: r`Empieza en ~i * sizeof(R)~. Con pickle no, porque cada registro ocupa lo que necesita.` },
  ],
};
