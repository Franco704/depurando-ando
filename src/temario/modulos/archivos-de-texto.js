const r = String.raw;

export default {
  intro: r`Todo lo que vimos vive en la memoria principal y se pierde cuando el programa termina. Un **archivo** guarda los datos en el disco, de forma **permanente**. En un archivo de **texto** los datos se guardan como caracteres que se pueden abrir con cualquier editor, organizados en **líneas**. Ficha 21: abrir, leer, escribir, cerrar.`,
  teoria: [
    {
      id: 'abrir', titulo: 'Abrir y cerrar un archivo',
      texto: r`Para usar un archivo se lo **abre** indicando su nombre y el **modo**; al terminar, se lo **cierra** (así lo escrito se guarda de verdad en el disco y se libera el recurso).

| Modo | Python | C | Qué hace |
|---|---|---|---|
| lectura | ~'r'~ | ~"r"~ | lee; el archivo tiene que existir |
| escritura | ~'w'~ | ~"w"~ | crea el archivo; **si existía, lo vacía** |
| agregado | ~'a'~ | ~"a"~ | escribe al final, sin borrar lo que había |

~~~python
m = open('notas.txt', 'w')
m.write('Ana;8\n')
m.write('Beto;6\n')
m.close()
~~~
~~~c
#include <stdio.h>

int main() {
    FILE *m = fopen("notas.txt", "w");
    if (m == NULL) {
        printf("No se pudo abrir\n");
        return 1;
    }
    fprintf(m, "Ana;8\n");
    fprintf(m, "Beto;6\n");
    fclose(m);
    return 0;
}
~~~

~write~ no agrega el salto de línea: hay que escribir el ~\n~. En C, ~fopen~ devuelve ~NULL~ si no pudo abrir (por ejemplo, el archivo a leer no existe): siempre se controla. En Python, abrir para leer un archivo inexistente lanza ~FileNotFoundError~; se puede preguntar antes con ~os.path.exists(nombre)~.`,
    },
    {
      id: 'leer', titulo: 'Leer línea por línea',
      texto: r`~~~python
m = open('notas.txt', 'r')
for linea in m:
    linea = linea.strip()           # saca el '\n' del final
    nombre, nota = linea.split(';')
    print(nombre, int(nota))
m.close()
~~~
~~~c
FILE *m = fopen("notas.txt", "r");
char nombre[30];
int nota;
while (fscanf(m, "%29[^;];%d\n", nombre, &nota) == 2) {
    printf("%s %d\n", nombre, nota);
}
fclose(m);
~~~

En Python, ~for linea in m~ recorre el archivo línea por línea hasta el final. También están ~m.readline()~ (una línea; devuelve ~''~ al llegar al final) y ~m.read()~ (todo el archivo en una cadena).

En C, ~fscanf~ devuelve cuántos datos pudo leer: el ciclo sigue mientras lea los dos. Para líneas completas se usa ~fgets(linea, tam, m)~, que devuelve ~NULL~ al final del archivo. ~%29[^;]~ quiere decir "hasta 29 caracteres que no sean punto y coma".

### La forma con with
En Python, ~with~ cierra el archivo solo, aunque haya un error:

~~~python
with open('notas.txt') as m:
    for linea in m:
        print(linea.strip())
~~~`,
    },
    {
      id: 'vector', titulo: 'Del archivo a un vector',
      texto: r`El segundo parcial de 2018 pide cargar las frases de ~parafraseando.txt~ en un vector y procesarlas. Patrón:

~~~python
def cargar(nombre):
    frases = []
    m = open(nombre, 'r')
    for linea in m:
        frases.append(linea.strip())
    m.close()
    return frases
~~~
~~~c
int cargar(char *nombre, char frases[][101], int max) {
    int n = 0;
    FILE *m = fopen(nombre, "r");
    if (m == NULL) return 0;
    while (n < max && fgets(frases[n], 101, m) != NULL) {
        frases[n][strcspn(frases[n], "\n")] = '\0';
        n++;
    }
    fclose(m);
    return n;
}
~~~

En C la función devuelve cuántas líneas cargó, porque el arreglo tiene un tamaño máximo fijo.`,
    },
    {
      id: 'cuando', titulo: '¿Texto o binario?',
      texto: r`| | Texto | Binario |
|---|---|---|
| Se abre con un editor | sí | no (se ven símbolos raros) |
| Cómo se guarda un número | como caracteres: ~1234~ ocupa 4 bytes | como en memoria: un ~int~ ocupa siempre 4 bytes |
| Estructura | líneas de largo variable | registros (en C, de tamaño fijo) |
| Acceso | secuencial, de principio a fin | secuencial o **directo** (~seek~) |
| Uso típico | configuraciones, listados, intercambio de datos | registros de un sistema: productos, camiones, vuelos |

Los parciales recientes usan archivos binarios de registros (próximo módulo). Los de texto aparecen para cargar listas o mostrar reportes.`,
    },
  ],
  ejercicios: [
    {
      id: 'e1', fuente: 'Segundo parcial 2018', lab: 'archivo-de-texto',
      enunciado: r`Cargá en un vector las líneas de ~parafraseando.txt~ y mostrá la frase más larga y su cantidad de caracteres.`,
      pasos: [
        r`Carga con ~for linea in m: frases.append(linea.strip())~.`,
        r`Búsqueda del máximo comparando ~len(frases[i])~. Resuelto y probado en *Parciales resueltos*.`,
      ],
    },
    {
      id: 'e2', fuente: 'Ficha 21', lab: 'archivo-de-texto',
      enunciado: r`¿Qué contiene ~datos.txt~ después de ejecutar esto dos veces?
~~~python
m = open('datos.txt', 'w')
m.write('hola\n')
m.close()
~~~`,
      pasos: [
        r`El modo ~'w'~ vacía el archivo cada vez que se abre.`,
      ],
      respuesta: r`Una sola línea, "hola". Con ~'a'~ tendría dos.`,
    },
    {
      id: 'e3', fuente: 'Ficha 21',
      enunciado: r`Contá cuántas líneas y cuántas palabras tiene un archivo de texto.`,
      pasos: [
        r`~~~python
lineas = palabras = 0
m = open('texto.txt')
for linea in m:
    lineas += 1
    palabras += len(linea.split())
m.close()
print(lineas, palabras)
~~~`,
      ],
    },
    {
      id: 'e4', fuente: 'Ficha 21',
      enunciado: r`Guardá en ~aprobados.txt~ los alumnos de ~notas.txt~ (formato ~nombre;nota~) con nota mayor o igual a 6.`,
      pasos: [
        r`Dos archivos abiertos a la vez: uno en ~'r'~ y otro en ~'w'~.`,
        r`Por cada línea: ~nombre, nota = linea.strip().split(';')~ y, si ~int(nota) >= 6~, ~sal.write(nombre + '\n')~.`,
      ],
    },
    {
      id: 'e5', fuente: 'Ficha 21',
      enunciado: r`En C, ¿qué pasa si se hace ~fopen("no_existe.txt", "r")~ y se usa el resultado sin controlar?`,
      pasos: [
        r`~fopen~ devuelve ~NULL~; usar ~fscanf~ o ~fgets~ con ~NULL~ hace que el programa termine con un error de segmentación.`,
        r`Siempre: ~if (m == NULL) { … }~.`,
      ],
    },
  ],
  preguntas: [
    { id: 'm14-q1', p: r`¿Qué hace el modo ~'w'~ si el archivo ya existe?`, opciones: ['Agrega al final', 'Lo vacía y escribe desde cero', 'Da error', 'Lo abre para leer'], ok: 1, por: r`Por eso para agregar se usa ~'a'~.` },
    { id: 'm14-q2', p: r`¿Por qué se usa ~linea.strip()~ al leer?`, opciones: ['Para pasar a mayúsculas', 'Para sacar el salto de línea final (y espacios de los extremos)', 'Para partir la línea en una lista de campos separados por espacios', 'No hace falta nunca'], ok: 1, por: r`Cada línea leída termina con ~'\n'~.` },
    { id: 'm14-q3', p: r`¿Qué devuelve ~fopen~ en C si no puede abrir el archivo?`, opciones: ['0', '-1', 'NULL', 'EOF'], ok: 2, por: r`Un puntero nulo: hay que controlarlo antes de usar el archivo.` },
    { id: 'm14-q4', p: r`¿Qué ventaja tiene ~with open(...) as m:~?`, opciones: ['Lee más rápido', 'Cierra el archivo automáticamente al salir del bloque', 'Permite abrir archivos binarios, que con open solo no se pueden abrir', 'Ninguna'], ok: 1, por: r`Aunque ocurra un error dentro del bloque, el archivo se cierra.` },
    { id: 'm14-q5', p: r`¿Qué devuelve ~m.readline()~ cuando ya no quedan líneas?`, opciones: ['None', "Una cadena vacía ''", "'\\n'", 'Lanza un error'], ok: 1, por: r`Una línea vacía del archivo sería ~'\n'~; el final del archivo es ~''~.` },
    { id: 'm14-q6', p: r`¿Por qué los datos de un archivo sobreviven al programa?`, opciones: ['Porque están en la memoria principal', 'Porque se guardan en memoria secundaria (el disco)', 'Porque Python guarda solo todas las variables al terminar el programa', 'No sobreviven'], ok: 1, por: r`La memoria principal se libera al terminar; el disco es permanente.` },
  ],
};
