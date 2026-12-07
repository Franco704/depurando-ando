const r = String.raw;

export default {
  intro: r`Cuando los datos se tienen que usar **más de una vez** (para comparar cada uno con el promedio, para ordenarlos, para buscar), no alcanza con leerlos y procesarlos al vuelo: hay que guardarlos. Un **arreglo** (vector) guarda muchos valores del mismo tipo bajo un solo nombre, y se accede a cada uno por su **índice**. En Python, con ~list~; en C, con ~tipo nombre[TAM]~.`,
  teoria: [
    {
      id: 'vector', titulo: 'Arreglos en Python y en C',
      texto: r`Un arreglo unidimensional es una secuencia de casilleros numerados desde **0**. Con N elementos, los índices van de 0 a N − 1. El acceso es **directo**: ~v[3]~ va a la cuarta casilla sin recorrer las anteriores.

~~~python
v = [0] * 5          # cinco casilleros en cero
v[0] = 12
v[4] = 7
print(v, len(v))     # [12, 0, 0, 0, 7] 5
notas = [8, 6, 10]   # creación con valores
notas.append(9)      # agrega al final: [8, 6, 10, 9]
~~~
~~~c
int v[5] = {0};      /* cinco casilleros en cero */
int notas[3] = {8, 6, 10};
v[0] = 12;
v[4] = 7;
/* el tamaño es fijo: no hay append; se declara un máximo y se lleva la cantidad usada en otra variable */
~~~

En C el tamaño se fija al declarar (suele usarse una constante: ~#define MAX 100~) y **no se controla** el índice: ~v[10]~ en un arreglo de 5 lee o pisa memoria ajena sin avisar. Python, en cambio, lanza ~IndexError~.

Python también acepta índices negativos (~v[-1]~ es el último) y la **definición por comprensión**: ~cuadrados = [i * i for i in range(5)]~.`,
    },
    {
      id: 'recorridos', titulo: 'Carga, recorrido y procesamiento',
      texto: r`El patrón de siempre: un ~for~ con el índice de 0 a n − 1.

~~~python
def cargar(n):
    v = [0] * n
    for i in range(n):
        v[i] = float(input('Valor ' + str(i) + ': '))
    return v

def promedio(v):
    suma = 0
    for i in range(len(v)):
        suma += v[i]
    return suma / len(v)

def superiores(v, valor):
    cant = 0
    for x in v:            # recorrido por valor, sin índice
        if x > valor:
            cant += 1
    return cant
~~~
~~~c
void cargar(float v[], int n) {
    int i;
    for (i = 0; i < n; i++) {
        printf("Valor %d: ", i);
        scanf("%f", &v[i]);
    }
}

float promedio(float v[], int n) {
    int i;
    float suma = 0;
    for (i = 0; i < n; i++) {
        suma += v[i];
    }
    return suma / n;
}
~~~

Cuando la carga termina con un valor de corte (y no se conoce N), en Python se usa ~append~; en C se lleva un contador ~n~ que además es el índice de la próxima casilla libre (y no puede pasar de ~MAX~).

> "El subíndice del vector indica el número de estudiante": la posición **es** el dato. Para mostrar "el camión con mayor consumo" alcanza con recordar el **índice** del mayor.`,
    },
    {
      id: 'busqueda', titulo: 'Búsqueda secuencial y binaria',
      texto: r`**Secuencial**: se compara con cada elemento, desde el primero, hasta encontrarlo o terminar. Sirve siempre. En el peor caso hace N comparaciones.

~~~python
def buscar(v, x):
    for i in range(len(v)):
        if v[i] == x:
            return i
    return -1
~~~
~~~c
int buscar(int v[], int n, int x) {
    int i;
    for (i = 0; i < n; i++) {
        if (v[i] == x) {
            return i;
        }
    }
    return -1;
}
~~~

**Binaria**: solo si el vector está **ordenado**. Se mira el elemento del medio: si es el buscado, listo; si es mayor, se descarta la mitad derecha; si es menor, la izquierda. Cada comparación descarta la mitad: con 1000 elementos alcanza con unas 10.

~~~python
def binaria(v, x):
    izq, der = 0, len(v) - 1
    while izq <= der:
        c = (izq + der) // 2
        if v[c] == x:
            return c
        if x < v[c]:
            der = c - 1
        else:
            izq = c + 1
    return -1
~~~
~~~c
int binaria(int v[], int n, int x) {
    int izq = 0, der = n - 1, c;
    while (izq <= der) {
        c = (izq + der) / 2;
        if (v[c] == x) return c;
        if (x < v[c]) der = c - 1;
        else izq = c + 1;
    }
    return -1;
}
~~~`,
    },
    {
      id: 'diccionarios', titulo: 'Arreglos de conteo y diccionarios de Python',
      texto: r`Cuando el dato es un **código** chico (especie 0, 1 o 2; turno 0, 1 o 2), el código se usa como **índice** de un vector de contadores o acumuladores. Se evita una cadena de ~if~:

~~~python
huevos = [0] * 3                 # gallina, pavo, pato
for i in range(n):
    especie = int(input('Especie (0, 1, 2): '))
    cant = int(input('Huevos: '))
    huevos[especie] += cant
~~~
~~~c
int huevos[3] = {0};
for (i = 0; i < n; i++) {
    scanf("%d %d", &especie, &cant);
    huevos[especie] += cant;
}
~~~

Python tiene además el **diccionario** (~dict~): asocia **claves** (cualquier valor inmutable, por ejemplo una cadena) con valores. Es útil cuando los códigos no son números consecutivos.

~~~python
stock = {'tornillo': 120, 'tuerca': 80}
stock['arandela'] = 50          # agrega
stock['tuerca'] -= 10           # modifica
if 'clavo' in stock:            # pregunta si la clave existe
    print(stock['clavo'])
for articulo in stock:          # recorre las claves
    print(articulo, stock[articulo])
~~~

C no trae diccionarios: se usan vectores paralelos o arreglos de registros con búsqueda.`,
    },
  ],
  ejercicios: [
    {
      id: 'e1', fuente: 'Primer parcial 2023', lab: 'vector-paso-a-paso',
      enunciado: r`Una metalúrgica registra en un vector el peso de N piezas. Cargá el vector con una función sin tipo y mostrá el porcentaje de piezas de menos de 9,8 kg y el peso total.`,
      pasos: [
        r`Tres funciones: ~cargar~, ~porcentaje_livianas~ y ~total~. El porcentaje es ~livianas * 100 / n~.`,
        r`Está resuelto completo, en Python y C, en *Parciales resueltos* (28/07/2023, tema 2).`,
      ],
    },
    {
      id: 'e2', fuente: 'Primer parcial 2022', lab: 'vector-paso-a-paso',
      enunciado: r`Se ingresan valores reales hasta un cero. Mostrar el promedio y **cuántos valores superan al promedio**. ¿Por qué hace falta un vector?`,
      pasos: [
        r`El promedio se conoce recién al final; para comparar cada valor con él hay que haberlos **guardado**.`,
        r`Carga con ~append~ hasta el 0; promedio = ~sum(v) / len(v)~; segundo recorrido contando ~x > prom~.`,
      ],
    },
    {
      id: 'e3', fuente: 'Ficha 12', lab: 'busqueda-binaria',
      enunciado: r`Buscá 23 en ~[2, 5, 8, 12, 16, 23, 38, 56, 72, 91]~ con búsqueda binaria. ¿Cuántas comparaciones hace?`,
      pasos: [
        r`izq 0, der 9, c = 4 → 16. 23 > 16: izq = 5.`,
        r`izq 5, der 9, c = 7 → 56. 23 < 56: der = 6.`,
        r`izq 5, der 6, c = 5 → 23. Encontrado en la posición 5.`,
      ],
      respuesta: r`Tres comparaciones; la secuencial habría hecho seis.`,
    },
    {
      id: 'e4', fuente: 'Primer parcial', lab: 'busqueda-binaria',
      enunciado: r`Se registran los N documentos de las personas que ingresaron en el mes. Con una función con tipo que recibe un documento, decir si esa persona ingresó.`,
      pasos: [
        r`Es una búsqueda secuencial (los documentos no están ordenados). La función devuelve ~True~/~False~ (o la posición, o −1).`,
        r`En main: ~if ingreso(docs, dni): print('Ingresó en el mes')~.`,
      ],
    },
    {
      id: 'e5', fuente: 'Ficha 12',
      enunciado: r`Contá cuántas veces aparece cada nota (1 a 10) en una lista de notas.`,
      pasos: [
        r`Vector de 11 contadores (el índice 0 no se usa) y ~frec[nota] += 1~ por cada nota.`,
        r`Con un ~dict~: ~frec[nota] = frec.get(nota, 0) + 1~.`,
      ],
    },
  ],
  preguntas: [
    { id: 'm10-q1', p: r`Con ~v = [0] * 8~, ¿cuál es el índice del último elemento?`, opciones: ['8', '7', '-8', '0'], ok: 1, por: r`Los índices van de 0 a 7. (~v[-1]~ también es el último en Python.)` },
    { id: 'm10-q2', p: r`¿Qué pasa en C si se accede a ~v[10]~ en un arreglo de 5?`, opciones: ['Error de compilación', 'IndexError', 'Se lee o pisa memoria fuera del arreglo, sin aviso', 'Devuelve 0'], ok: 2, por: r`C no controla los índices: es un error grave y silencioso.` },
    { id: 'm10-q3', p: r`¿Qué requisito tiene la búsqueda binaria?`, opciones: ['Que el vector tenga tamaño par', 'Que esté ordenado', 'Que no tenga repetidos', 'Ninguno'], ok: 1, por: r`Descarta mitades comparando con el del medio: solo funciona si está ordenado.` },
    { id: 'm10-q4', p: r`¿Cuántas comparaciones hace como máximo la búsqueda binaria en 1024 elementos?`, opciones: ['1024', '512', 'Unas 11', '32'], ok: 2, por: r`Cada paso divide por 2: log₂ 1024 = 10, más la última comparación.` },
    { id: 'm10-q5', p: r`Para acumular ventas por turno (0, 1 y 2) conviene…`, opciones: ['tres if con tres acumuladores sueltos', 'un vector de 3 acumuladores indexado por el turno', 'un vector del tamaño de la cantidad de ventas, con una casilla por venta', 'un diccionario obligatoriamente'], ok: 1, por: r`El código del turno sirve directamente de índice: ~montos[turno] += venta~.` },
    { id: 'm10-q6', p: r`En Python, ¿qué hace ~'dni' in personas~ si ~personas~ es un dict?`, opciones: ['Busca el valor', 'Pregunta si existe la clave', 'Agrega la clave', 'Da error'], ok: 1, por: r`~in~ sobre un diccionario busca entre las claves.` },
    { id: 'm10-q7', p: r`¿Por qué el ejercicio "cuántos valores superan el promedio" necesita un arreglo?`, opciones: ['No lo necesita', 'Porque el promedio se conoce al final y hay que volver a recorrer los valores', 'Porque los valores son reales y Python no puede acumular reales sin una lista', 'Porque Python lo exige'], ok: 1, por: r`Hay que procesar los datos dos veces: una para el promedio y otra para comparar.` },
  ],
};
