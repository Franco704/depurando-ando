const r = String.raw;

// Primeros parciales y recuperatorios, transcriptos de las fotos (material reunido por Anita Aramayo).
// Cada ítem: enunciado, resolución (análisis), código en Python y en C, y casos que los tests corren con python3 y gcc.
// tema = módulo de la guía donde se estudia (m05 while, m08 funciones, m10 vectores...).

const PY_MAIN = "\n\nif __name__ == '__main__':\n    main()\n";

// El ejercicio del colegio se tomó en el recuperatorio de 2023 y otra vez en 2024.
const COLEGIO = {
  enunciado: r`En un colegio se realiza una evaluación de matemáticas. Las calificaciones de los N estudiantes se registran en un vector, donde el subíndice indica el número de estudiante.

a) Mediante una función **sin tipo**, ingresar las calificaciones en el vector.

b) Encontrar el promedio de las calificaciones y el porcentaje de desaprobados (se aprueba con 7 o más). Mostrar el resultado en ~main()~.`,
  resolucion: r`**Datos:** N y las N notas. **Resultados:** promedio y porcentaje de desaprobados. **Condición:** desaprobado si nota < 7.

La carga es la función estándar de vector. Después, un solo recorrido acumula la suma y cuenta las notas menores que 7: promedio = suma / N y porcentaje = desaprobados × 100 / N.`,
  python: r`def cargar(n):
    notas = [0.0] * n
    for i in range(n):
        notas[i] = float(input('Calificación: '))
    return notas


def main():
    n = int(input('Cantidad de estudiantes: '))
    notas = cargar(n)
    suma = 0
    desaprobados = 0
    for nota in notas:
        suma += nota
        if nota < 7:
            desaprobados += 1
    if n > 0:
        print(f'Promedio: {suma / n:.2f}')
        print(f'Desaprobados: {desaprobados * 100 / n:.2f} %')` + PY_MAIN,
  c: r`#include <stdio.h>

void cargar(float notas[], int n);

int main() {
    float notas[100], suma = 0;
    int n, i, desaprobados = 0;
    printf("Cantidad de estudiantes: ");
    scanf("%d", &n);
    cargar(notas, n);
    for (i = 0; i < n; i++) {
        suma += notas[i];
        if (notas[i] < 7) {
            desaprobados++;
        }
    }
    if (n > 0) {
        printf("Promedio: %.2f\n", suma / n);
        printf("Desaprobados: %.2f %%\n", desaprobados * 100.0 / n);
    }
    return 0;
}

void cargar(float notas[], int n) {
    int i;
    for (i = 0; i < n; i++) {
        printf("Calificación: ");
        scanf("%f", &notas[i]);
    }
}
`,
  casos: [{ entradas: ['5', '7', '4', '9', '6.5', '10'], espera: 'Promedio: 7.30 Desaprobados: 40.00 %' }],
};

export const PRIMEROS = [
  {
    id: 'p1-2022-t1', parcial: 1, fecha: '8 de julio de 2022', tema: 'tema 1',
    items: [
      {
        n: 'Ejercicio 1', tema: 'm08', tipo: 'practica', pide: 'Diagrama y código',
        enunciado: r`En una universidad se ingresa la información de las N facultades y la cantidad de egresados de cada una. Las facultades se identifican con números enteros: 0 (Agronomía), 1 (Arquitectura), 3 (Medicina), etc.

a) La carga de los datos se realiza mediante una función **sin tipo**. Durante la carga, determinar la facultad con mayor cantidad de egresados; el número de facultad y la cantidad de egresados se muestran en ~main~.

b) Encontrar y mostrar el promedio de egresados de todas las facultades.`,
        resolucion: r`**Datos:** N; por cada facultad, su número y sus egresados. **Resultados:** facultad con más egresados (número y cantidad) y promedio de egresados.

Es el patrón del **mayor** dentro de un ciclo de N vueltas: en la primera vuelta (~i == 0~) el dato es el mayor por definición; después, se reemplaza si llega uno más grande. En el mismo ciclo se **acumulan** los egresados para el promedio. Como la función es *sin tipo* y main tiene que mostrar tres valores, en C los recibe por **puntero**; en Python se devuelven juntos con ~return~.`,
        python: r`def cargar(n):
    mayor_fac = 0
    mayor_egr = 0
    total = 0
    for i in range(n):
        fac = int(input('Número de facultad: '))
        egr = int(input('Egresados: '))
        total += egr
        if i == 0 or egr > mayor_egr:
            mayor_fac = fac
            mayor_egr = egr
    return mayor_fac, mayor_egr, total


def main():
    n = int(input('Cantidad de facultades: '))
    mayor_fac, mayor_egr, total = cargar(n)
    if n > 0:
        print('Facultad con más egresados:', mayor_fac, 'con', mayor_egr)
        print(f'Promedio de egresados: {total / n:.2f}')` + PY_MAIN,
        c: r`#include <stdio.h>

void cargar(int n, int *mayor_fac, int *mayor_egr, int *total);

int main() {
    int n, mayor_fac, mayor_egr, total;
    printf("Cantidad de facultades: ");
    scanf("%d", &n);
    cargar(n, &mayor_fac, &mayor_egr, &total);
    if (n > 0) {
        printf("Facultad con más egresados: %d con %d\n", mayor_fac, mayor_egr);
        printf("Promedio de egresados: %.2f\n", (float) total / n);
    }
    return 0;
}

void cargar(int n, int *mayor_fac, int *mayor_egr, int *total) {
    int i, fac, egr;
    *mayor_fac = 0;
    *mayor_egr = 0;
    *total = 0;
    for (i = 0; i < n; i++) {
        printf("Número de facultad: ");
        scanf("%d", &fac);
        printf("Egresados: ");
        scanf("%d", &egr);
        *total += egr;
        if (i == 0 || egr > *mayor_egr) {
            *mayor_fac = fac;
            *mayor_egr = egr;
        }
    }
}
`,
        casos: [{ entradas: ['3', '0', '120', '1', '300', '3', '250'], espera: 'Facultad con más egresados: 1 con 300 Promedio de egresados: 223.33' }],
      },
      {
        n: 'Ejercicio 2', tema: 'm08', tipo: 'practica', pide: 'Código',
        enunciado: r`Ingresar dos valores enteros A y B, extremos de un intervalo cerrado [A, B].

a) Usando una función **con tipo**, ingresar una cantidad no determinada de valores enteros; el ingreso termina con un cero. Mostrar en ~main~ cuántos valores están dentro del intervalo y cuántos fuera.

b) Determinar y mostrar en la misma función el porcentaje de los valores ingresados que están en el intervalo.`,
        resolucion: r`**Datos:** A, B y los valores (corte en cero). **Resultados:** cuántos dentro, cuántos fuera, porcentaje dentro. **Condición:** está dentro si ~A <= x <= B~.

Ciclo con **corte en cero**: se lee antes del ciclo y al final de cada vuelta. Dos contadores. La función *con tipo* devuelve uno de los resultados (los de adentro) y el otro sale por puntero en C (en Python se devuelven los dos). El porcentaje se muestra dentro de la función, como pide el punto b, cuidando no dividir por cero si el primer valor ya es 0.`,
        python: r`def contar(a, b):
    dentro = 0
    fuera = 0
    x = int(input('Valor (0 para terminar): '))
    while x != 0:
        if a <= x <= b:
            dentro += 1
        else:
            fuera += 1
        x = int(input('Valor (0 para terminar): '))
    total = dentro + fuera
    if total > 0:
        print(f'Porcentaje en el intervalo: {dentro * 100 / total:.2f} %')
    return dentro, fuera


def main():
    a = int(input('A: '))
    b = int(input('B: '))
    dentro, fuera = contar(a, b)
    print('Dentro:', dentro)
    print('Fuera:', fuera)` + PY_MAIN,
        c: r`#include <stdio.h>

int contar(int a, int b, int *fuera);

int main() {
    int a, b, dentro, fuera;
    printf("A: ");
    scanf("%d", &a);
    printf("B: ");
    scanf("%d", &b);
    dentro = contar(a, b, &fuera);
    printf("Dentro: %d\n", dentro);
    printf("Fuera: %d\n", fuera);
    return 0;
}

int contar(int a, int b, int *fuera) {
    int x, dentro = 0, total;
    *fuera = 0;
    printf("Valor (0 para terminar): ");
    scanf("%d", &x);
    while (x != 0) {
        if (x >= a && x <= b) {
            dentro++;
        } else {
            (*fuera)++;
        }
        printf("Valor (0 para terminar): ");
        scanf("%d", &x);
    }
    total = dentro + *fuera;
    if (total > 0) {
        printf("Porcentaje en el intervalo: %.2f %%\n", dentro * 100.0 / total);
    }
    return dentro;
}
`,
        nota: r`En C, ~(*fuera)++~ lleva paréntesis: ~*fuera++~ incrementaría el puntero, no el valor.`,
        casos: [{ entradas: ['10', '20', '5', '10', '15', '25', '20', '0'], espera: 'Porcentaje en el intervalo: 60.00 % Dentro: 3 Fuera: 2' }],
      },
    ],
  },
  {
    id: 'p1-2022-t2', parcial: 1, fecha: '8 de julio de 2022', tema: 'tema 2',
    items: [
      {
        n: 'Ejercicio 1', tema: 'm10', tipo: 'practica', pide: 'Diagrama y código',
        enunciado: r`Se ingresa una cantidad no conocida de valores reales; el ingreso termina al registrar el valor cero.

a) Determinar y mostrar el promedio de los valores ingresados.

b) A través de una función **sin tipo**, encontrar la cantidad de valores superiores al promedio y mostrar el resultado en ~main~.`,
        resolucion: r`**Datos:** los valores (corte en cero). **Resultados:** promedio y cuántos lo superan.

El promedio recién se conoce al terminar la carga, y para contar cuántos lo superan hay que **volver a mirar** los valores: por eso se guardan en un **vector** (dos pasadas). La primera pasada carga y acumula; la segunda, dentro de la función, compara cada valor con el promedio. Es el programa *Cuántos superan el promedio* de la guía.

En la foto, una línea del enunciado (un punto c sobre el valor más alto) quedó ilegible: se resuelven a y b.`,
        diagrama: 'superan-promedio',
        python: r`def superan(valores, promedio):
    cant = 0
    for x in valores:
        if x > promedio:
            cant += 1
    return cant


def main():
    valores = []
    suma = 0
    x = float(input('Valor (0 para terminar): '))
    while x != 0:
        valores.append(x)
        suma += x
        x = float(input('Valor (0 para terminar): '))
    if len(valores) > 0:
        promedio = suma / len(valores)
        print(f'Promedio: {promedio:.2f}')
        print('Superan el promedio:', superan(valores, promedio))` + PY_MAIN,
        c: r`#include <stdio.h>

void superan(float v[], int n, float promedio, int *cant);

int main() {
    float v[100], x, suma = 0, promedio;
    int n = 0, cant;
    printf("Valor (0 para terminar): ");
    scanf("%f", &x);
    while (x != 0) {
        v[n] = x;
        n++;
        suma += x;
        printf("Valor (0 para terminar): ");
        scanf("%f", &x);
    }
    if (n > 0) {
        promedio = suma / n;
        printf("Promedio: %.2f\n", promedio);
        superan(v, n, promedio, &cant);
        printf("Superan el promedio: %d\n", cant);
    }
    return 0;
}

void superan(float v[], int n, float promedio, int *cant) {
    int i;
    *cant = 0;
    for (i = 0; i < n; i++) {
        if (v[i] > promedio) {
            (*cant)++;
        }
    }
}
`,
        nota: r`En Python la función devuelve la cantidad con ~return~: es la forma natural en ese lenguaje (ver *Funciones con tipo y sin tipo*).`,
        casos: [{ entradas: ['4', '8', '6', '2', '0'], espera: 'Promedio: 5.00 Superan el promedio: 2' }],
      },
      {
        n: 'Ejercicio 2', tema: 'm08', tipo: 'practica', pide: 'Código',
        enunciado: r`En una escuela se practican tres deportes. Para conocer la preferencia de cada alumno se cargan los datos de los N alumnos: edad, sexo (1 masculino, 2 femenino) y deporte preferido (0 hockey, 1 vóley, 2 atletismo).

a) La carga se realiza en una función **con tipo**. En ~main~ se muestra la cantidad de alumnas que eligen vóley y el promedio de edad de los alumnos varones.`,
        resolucion: r`**Datos:** N; por alumno, edad, sexo y deporte. **Resultados:** cantidad de mujeres que eligen vóley; promedio de edad de los varones. **Condiciones:** ~sexo == 2 and deporte == 1~; ~sexo == 1~.

Un ciclo de N vueltas con un contador para el primer resultado y un acumulador más un contador para el promedio (que se divide solo si hubo varones). La función *con tipo* devuelve el contador y deja el promedio por puntero (en Python, devuelve los dos).`,
        python: r`def cargar(n):
    mujeres_voley = 0
    suma_edad = 0
    varones = 0
    for i in range(n):
        edad = int(input('Edad: '))
        sexo = int(input('Sexo (1 M, 2 F): '))
        deporte = int(input('Deporte (0 hockey, 1 vóley, 2 atletismo): '))
        if sexo == 2 and deporte == 1:
            mujeres_voley += 1
        if sexo == 1:
            suma_edad += edad
            varones += 1
    promedio = suma_edad / varones if varones > 0 else 0
    return mujeres_voley, promedio


def main():
    n = int(input('Cantidad de alumnos: '))
    mujeres_voley, promedio = cargar(n)
    print('Alumnas que eligen vóley:', mujeres_voley)
    print(f'Promedio de edad de los varones: {promedio:.2f}')` + PY_MAIN,
        c: r`#include <stdio.h>

int cargar(int n, float *promedio);

int main() {
    int n, mujeres_voley;
    float promedio;
    printf("Cantidad de alumnos: ");
    scanf("%d", &n);
    mujeres_voley = cargar(n, &promedio);
    printf("Alumnas que eligen vóley: %d\n", mujeres_voley);
    printf("Promedio de edad de los varones: %.2f\n", promedio);
    return 0;
}

int cargar(int n, float *promedio) {
    int i, edad, sexo, deporte, mujeres_voley = 0, suma_edad = 0, varones = 0;
    for (i = 0; i < n; i++) {
        printf("Edad: ");
        scanf("%d", &edad);
        printf("Sexo (1 M, 2 F): ");
        scanf("%d", &sexo);
        printf("Deporte (0 hockey, 1 vóley, 2 atletismo): ");
        scanf("%d", &deporte);
        if (sexo == 2 && deporte == 1) {
            mujeres_voley++;
        }
        if (sexo == 1) {
            suma_edad += edad;
            varones++;
        }
    }
    *promedio = varones > 0 ? (float) suma_edad / varones : 0;
    return mujeres_voley;
}
`,
        casos: [{ entradas: ['4', '15', '2', '1', '17', '1', '0', '16', '2', '1', '19', '1', '2'], espera: 'Alumnas que eligen vóley: 2 Promedio de edad de los varones: 18.00' }],
      },
    ],
  },
  {
    id: 'p1-2023-t1', parcial: 1, fecha: '28 de julio de 2023', tema: 'tema 1',
    items: [
      {
        n: 'Ejercicio 1', tema: 'm05', tipo: 'practica', pide: 'Diagrama y código',
        enunciado: r`Se ingresan uno a uno N números enteros de tres dígitos. Verificar que cada valor tenga tres dígitos; si no, pedirlo de nuevo.

a) Determinar el porcentaje de valores comprendidos en el intervalo cerrado [236, 319] a través de una función **sin tipo**. Mostrar el porcentaje en ~main()~.

b) Promedio de los números ingresados.`,
        resolucion: r`**Datos:** N y los N valores. **Resultados:** porcentaje en [236, 319] y promedio. **Condiciones:** válido si ~100 <= x <= 999~; en el intervalo si ~236 <= x <= 319~.

La **validación** es un ~while~ que repite la lectura mientras el dato sea inválido (el programa *Validar un dato* de la guía). Afuera, un ciclo de N vueltas cuenta los valores del intervalo y acumula la suma. La función sin tipo hace la carga y deja los dos resultados por puntero en C.`,
        diagrama: 'validar-tres-digitos',
        python: r`def leer_tres_digitos():
    x = int(input('Número de tres dígitos: '))
    while x < 100 or x > 999:
        x = int(input('Número de tres dígitos: '))
    return x


def procesar(n):
    en_intervalo = 0
    suma = 0
    for i in range(n):
        x = leer_tres_digitos()
        suma += x
        if 236 <= x <= 319:
            en_intervalo += 1
    return en_intervalo * 100 / n, suma / n


def main():
    n = int(input('Cantidad de números: '))
    if n > 0:
        porcentaje, promedio = procesar(n)
        print(f'En [236, 319]: {porcentaje:.2f} %')
        print(f'Promedio: {promedio:.2f}')` + PY_MAIN,
        c: r`#include <stdio.h>

int leer_tres_digitos(void);
void procesar(int n, float *porcentaje, float *promedio);

int main() {
    int n;
    float porcentaje, promedio;
    printf("Cantidad de números: ");
    scanf("%d", &n);
    if (n > 0) {
        procesar(n, &porcentaje, &promedio);
        printf("En [236, 319]: %.2f %%\n", porcentaje);
        printf("Promedio: %.2f\n", promedio);
    }
    return 0;
}

int leer_tres_digitos(void) {
    int x;
    printf("Número de tres dígitos: ");
    scanf("%d", &x);
    while (x < 100 || x > 999) {
        printf("Número de tres dígitos: ");
        scanf("%d", &x);
    }
    return x;
}

void procesar(int n, float *porcentaje, float *promedio) {
    int i, x, en_intervalo = 0, suma = 0;
    for (i = 0; i < n; i++) {
        x = leer_tres_digitos();
        suma += x;
        if (x >= 236 && x <= 319) {
            en_intervalo++;
        }
    }
    *porcentaje = en_intervalo * 100.0 / n;
    *promedio = (float) suma / n;
}
`,
        nota: r`Si los negativos de tres dígitos (−100 a −999) también valen, la condición pasa a usar el valor absoluto: ~abs(x) < 100 or abs(x) > 999~.`,
        casos: [{ entradas: ['4', '50', '250', '1000', '300', '100', '999'], espera: 'En [236, 319]: 50.00 % Promedio: 412.25' }],
      },
      {
        n: 'Ejercicio 2', tema: 'm10', tipo: 'practica', pide: 'Código',
        enunciado: r`Los pacientes con síntomas de cierta enfermedad son **ingresados** al hospital si tienen un valor superior a 0,6 en la medición de un índice, y son **operados** si el valor es superior a 0,9. Se debe verificar que los índices sean válidos (entre 0 y 1).

a) Leer el índice de cada paciente y guardarlo en un vector. La carga se hace con una función **sin tipo** y termina cuando se ingresa un cero.

b) Calcular el porcentaje de pacientes ingresados que serán operados y mostrar la cantidad total de pacientes ingresados.`,
        resolucion: r`**Datos:** los índices (corte en cero, válidos en (0, 1]). **Resultados:** cantidad de ingresados y porcentaje de operados **sobre los ingresados**. **Condiciones:** ingresado si índice > 0,6; operado si índice > 0,9 (todo operado también es ingresado).

La carga combina **corte en cero** y **validación**: un índice fuera de rango se vuelve a pedir. El vector se completa con un contador de posiciones. Después se recorre una vez para contar ingresados y operados. El porcentaje se calcula sobre los ingresados, no sobre todos los pacientes.`,
        python: r`def leer_indice():
    x = float(input('Índice (0 para terminar): '))
    while x < 0 or x > 1:
        x = float(input('Índice (0 para terminar): '))
    return x


def cargar():
    indices = []
    x = leer_indice()
    while x != 0:
        indices.append(x)
        x = leer_indice()
    return indices


def main():
    indices = cargar()
    ingresados = 0
    operados = 0
    for x in indices:
        if x > 0.6:
            ingresados += 1
        if x > 0.9:
            operados += 1
    print('Pacientes ingresados:', ingresados)
    if ingresados > 0:
        print(f'Operados: {operados * 100 / ingresados:.2f} %')` + PY_MAIN,
        c: r`#include <stdio.h>

float leer_indice(void);
void cargar(float v[], int *n);

int main() {
    float v[100];
    int n, i, ingresados = 0, operados = 0;
    cargar(v, &n);
    for (i = 0; i < n; i++) {
        if (v[i] > 0.6) {
            ingresados++;
        }
        if (v[i] > 0.9) {
            operados++;
        }
    }
    printf("Pacientes ingresados: %d\n", ingresados);
    if (ingresados > 0) {
        printf("Operados: %.2f %%\n", operados * 100.0 / ingresados);
    }
    return 0;
}

float leer_indice(void) {
    float x;
    printf("Índice (0 para terminar): ");
    scanf("%f", &x);
    while (x < 0 || x > 1) {
        printf("Índice (0 para terminar): ");
        scanf("%f", &x);
    }
    return x;
}

void cargar(float v[], int *n) {
    float x;
    *n = 0;
    x = leer_indice();
    while (x != 0) {
        v[*n] = x;
        (*n)++;
        x = leer_indice();
    }
}
`,
        casos: [{ entradas: ['0.5', '0.95', '1.5', '0.7', '0.92', '-0.3', '0.61', '0'], espera: 'Pacientes ingresados: 4 Operados: 50.00 %' }],
      },
    ],
  },
  {
    id: 'p1-2023-t2', parcial: 1, fecha: '28 de julio de 2023', tema: 'tema 2',
    items: [
      {
        n: 'Ejercicio 1', tema: 'm09', tipo: 'practica', pide: 'Diagrama y código',
        enunciado: r`Una empresa de energía eléctrica ingresa para cada usuario el número de medidor y la lectura actual y la anterior. La carga termina cuando se ingresa un número de medidor igual a cero.

a) Calcular el consumo de cada usuario (lectura actual menos lectura anterior) con una función **sin tipo**. El consumo se muestra en ~main~.

b) Determinar y mostrar el consumo total.`,
        resolucion: r`**Datos:** por usuario, medidor, lectura actual y anterior (corte con medidor 0). **Resultados:** consumo de cada usuario y consumo total. **Condición vinculante:** consumo = actual − anterior.

Ciclo con corte en el **medidor**: se lee el medidor antes del ciclo y al final de cada vuelta; las lecturas, solo si el medidor no es cero. La función sin tipo recibe las dos lecturas y deja el consumo en una variable de main mediante un **puntero** (es el ejemplo del módulo *Parámetros*). main lo muestra y lo acumula.`,
        python: r`def consumo(actual, anterior):
    return actual - anterior


def main():
    total = 0
    medidor = int(input('Medidor (0 para terminar): '))
    while medidor != 0:
        actual = int(input('Lectura actual: '))
        anterior = int(input('Lectura anterior: '))
        c = consumo(actual, anterior)
        print('Consumo del medidor', medidor, ':', c)
        total += c
        medidor = int(input('Medidor (0 para terminar): '))
    print('Consumo total:', total)` + PY_MAIN,
        c: r`#include <stdio.h>

void consumo(int actual, int anterior, int *c);

int main() {
    int medidor, actual, anterior, c, total = 0;
    printf("Medidor (0 para terminar): ");
    scanf("%d", &medidor);
    while (medidor != 0) {
        printf("Lectura actual: ");
        scanf("%d", &actual);
        printf("Lectura anterior: ");
        scanf("%d", &anterior);
        consumo(actual, anterior, &c);
        printf("Consumo del medidor %d : %d\n", medidor, c);
        total += c;
        printf("Medidor (0 para terminar): ");
        scanf("%d", &medidor);
    }
    printf("Consumo total: %d\n", total);
    return 0;
}

void consumo(int actual, int anterior, int *c) {
    *c = actual - anterior;
}
`,
        nota: r`En Python no hay punteros a variables simples: la función devuelve el consumo con ~return~.`,
        casos: [{ entradas: ['101', '500', '350', '202', '1200', '1000', '0'], espera: 'Consumo del medidor 101 : 150 Consumo del medidor 202 : 200 Consumo total: 350' }],
      },
      {
        n: 'Ejercicio 2', tema: 'm10', tipo: 'practica', pide: 'Código',
        enunciado: r`Una fábrica metalúrgica fabrica N piezas de acero y registra en un arreglo unidimensional el peso de cada pieza.

a) Realizar la carga del vector con una función **sin tipo**.

b) Determinar el porcentaje de piezas que pesan menos de 9,8 kg.

c) Determinar el peso total de las piezas procesadas.`,
        resolucion: r`**Datos:** N y los N pesos. **Resultados:** porcentaje de piezas livianas y peso total. **Condición:** liviana si peso < 9,8.

Carga estándar de vector y un recorrido que acumula el peso y cuenta las piezas de menos de 9,8 kg. Porcentaje = livianas × 100 / N.`,
        python: r`def cargar(n):
    pesos = [0.0] * n
    for i in range(n):
        pesos[i] = float(input('Peso de la pieza: '))
    return pesos


def main():
    n = int(input('Cantidad de piezas: '))
    pesos = cargar(n)
    livianas = 0
    total = 0
    for p in pesos:
        total += p
        if p < 9.8:
            livianas += 1
    if n > 0:
        print(f'Menos de 9,8 kg: {livianas * 100 / n:.2f} %')
    print(f'Peso total: {total:.2f}')` + PY_MAIN,
        c: r`#include <stdio.h>

void cargar(float pesos[], int n);

int main() {
    float pesos[100], total = 0;
    int n, i, livianas = 0;
    printf("Cantidad de piezas: ");
    scanf("%d", &n);
    cargar(pesos, n);
    for (i = 0; i < n; i++) {
        total += pesos[i];
        if (pesos[i] < 9.8f) {
            livianas++;
        }
    }
    if (n > 0) {
        printf("Menos de 9,8 kg: %.2f %%\n", livianas * 100.0 / n);
    }
    printf("Peso total: %.2f\n", total);
    return 0;
}

void cargar(float pesos[], int n) {
    int i;
    for (i = 0; i < n; i++) {
        printf("Peso de la pieza: ");
        scanf("%f", &pesos[i]);
    }
}
`,
        nota: r`En C, ~9.8f~ es un ~float~ como los pesos. Sin la ~f~ es un ~double~, y un peso leído como 9.8 (que en float queda en 9.8000002) daría "no es menor" por una diferencia de redondeo.`,
        casos: [{ entradas: ['4', '9.5', '10.2', '9.8', '7'], espera: 'Menos de 9,8 kg: 50.00 % Peso total: 36.50' }],
      },
    ],
  },
  {
    id: 'p1-2023-t1-b', parcial: 1, fecha: '28 de julio de 2023', tema: 'tema 1, otra comisión',
    items: [
      {
        n: 'Ejercicio 1', tema: 'm05', tipo: 'practica', pide: 'Diagrama y código',
        enunciado: r`Ingresar el sueldo bruto de cada empleado; la carga termina cuando se ingresa un cero.

a) Calcular mediante una función **sin tipo** el monto total de sueldos netos a pagar a fin de mes, sabiendo que a cada sueldo bruto se le descuenta un 20 % de retenciones.

b) Mostrar el resultado en ~main()~.`,
        resolucion: r`**Datos:** los sueldos brutos (corte en cero). **Constante:** 20 % de retenciones. **Resultado:** total de netos. **Condición vinculante:** neto = bruto × 0,8.

Ciclo con corte en cero dentro de la función, con un **acumulador** de netos. En C el total vuelve a main por puntero.`,
        diagrama: 'promedio-hasta-cero',
        python: r`def total_neto():
    total = 0
    bruto = float(input('Sueldo bruto (0 para terminar): '))
    while bruto != 0:
        total += bruto * 0.8
        bruto = float(input('Sueldo bruto (0 para terminar): '))
    return total


def main():
    print(f'Total de sueldos netos: {total_neto():.2f}')` + PY_MAIN,
        c: r`#include <stdio.h>

void total_neto(float *total);

int main() {
    float total;
    total_neto(&total);
    printf("Total de sueldos netos: %.2f\n", total);
    return 0;
}

void total_neto(float *total) {
    float bruto;
    *total = 0;
    printf("Sueldo bruto (0 para terminar): ");
    scanf("%f", &bruto);
    while (bruto != 0) {
        *total += bruto * 0.8;
        printf("Sueldo bruto (0 para terminar): ");
        scanf("%f", &bruto);
    }
}
`,
        nota: r`El diagrama enlazado es el del patrón (corte en cero con acumulador); acá el acumulador suma ~bruto * 0.8~.`,
        casos: [{ entradas: ['1000', '2500.5', '0'], espera: 'Total de sueldos netos: 2800.40' }],
      },
      {
        n: 'Ejercicio 2', tema: 'm10', tipo: 'practica', pide: 'Código',
        enunciado: r`Una empresa de taxis registra los kilómetros recorridos por cada uno de los N autos en un arreglo unidimensional.

a) Realizar la carga del vector con una función **sin tipo**.

b) Determinar y mostrar el promedio de kilómetros recorridos por los autos.`,
        resolucion: r`**Datos:** N y los kilómetros de cada auto. **Resultado:** promedio. Carga de vector y un recorrido con acumulador; promedio = suma / N.`,
        python: r`def cargar(n):
    km = [0.0] * n
    for i in range(n):
        km[i] = float(input('Kilómetros del auto: '))
    return km


def main():
    n = int(input('Cantidad de autos: '))
    km = cargar(n)
    suma = 0
    for x in km:
        suma += x
    if n > 0:
        print(f'Promedio de kilómetros: {suma / n:.2f}')` + PY_MAIN,
        c: r`#include <stdio.h>

void cargar(float km[], int n);

int main() {
    float km[100], suma = 0;
    int n, i;
    printf("Cantidad de autos: ");
    scanf("%d", &n);
    cargar(km, n);
    for (i = 0; i < n; i++) {
        suma += km[i];
    }
    if (n > 0) {
        printf("Promedio de kilómetros: %.2f\n", suma / n);
    }
    return 0;
}

void cargar(float km[], int n) {
    int i;
    for (i = 0; i < n; i++) {
        printf("Kilómetros del auto: ");
        scanf("%f", &km[i]);
    }
}
`,
        casos: [{ entradas: ['3', '120', '80.5', '99.5'], espera: 'Promedio de kilómetros: 100.00' }],
      },
    ],
  },
  {
    id: 'p1-2023-t2-b', parcial: 1, fecha: '28 de julio de 2023', tema: 'tema 2, otra comisión',
    items: [
      {
        n: 'Ejercicio 1', tema: 'm05', tipo: 'practica', pide: 'Diagrama y código',
        enunciado: r`En una feria de libros se quiere hacer una estadística de las personas que concurrieron: se ingresan las edades de un grupo indeterminado de personas.

a) Mostrar en ~main()~ la edad media y el total de personas ingresadas.

b) El porcentaje de personas jubiladas (se considera jubilada a una persona de más de 65 años).`,
        resolucion: r`**Datos:** las edades (corte en cero: el enunciado no fija el valor de corte, y una edad 0 no es válida). **Resultados:** total de personas, edad media, porcentaje de jubilados. **Condición:** jubilado si edad > 65 (65 justo no cuenta).

Ciclo con corte en cero, un contador de personas, un acumulador de edades y un contador de jubilados. Los dos cocientes se calculan al final, solo si hubo al menos una persona.`,
        diagrama: 'promedio-hasta-cero',
        python: r`def main():
    personas = 0
    suma = 0
    jubilados = 0
    edad = int(input('Edad (0 para terminar): '))
    while edad != 0:
        personas += 1
        suma += edad
        if edad > 65:
            jubilados += 1
        edad = int(input('Edad (0 para terminar): '))
    print('Total de personas:', personas)
    if personas > 0:
        print(f'Edad media: {suma / personas:.2f}')
        print(f'Jubilados: {jubilados * 100 / personas:.2f} %')` + PY_MAIN,
        c: r`#include <stdio.h>

int main() {
    int edad, personas = 0, suma = 0, jubilados = 0;
    printf("Edad (0 para terminar): ");
    scanf("%d", &edad);
    while (edad != 0) {
        personas++;
        suma += edad;
        if (edad > 65) {
            jubilados++;
        }
        printf("Edad (0 para terminar): ");
        scanf("%d", &edad);
    }
    printf("Total de personas: %d\n", personas);
    if (personas > 0) {
        printf("Edad media: %.2f\n", (float) suma / personas);
        printf("Jubilados: %.2f %%\n", jubilados * 100.0 / personas);
    }
    return 0;
}
`,
        casos: [{ entradas: ['30', '70', '66', '65', '20', '0'], espera: 'Total de personas: 5 Edad media: 50.20 Jubilados: 40.00 %' }],
      },
      {
        n: 'Ejercicio 2', tema: 'm10', tipo: 'practica', pide: 'Código',
        enunciado: r`En una competencia deportiva se registra el puntaje (del 1 al 10) obtenido por un participante en N pruebas. Los puntajes se guardan en un vector cuyo subíndice indica el número de prueba.

a) Mediante una función **sin tipo**, ingresar los puntajes en el vector.

b) Encontrar el promedio de los puntajes y el porcentaje de pruebas superadas con un puntaje mayor o igual a 8.`,
        resolucion: r`**Datos:** N y los N puntajes (válidos de 1 a 10). **Resultados:** promedio y porcentaje de pruebas con 8 o más.

En la carga conviene **validar** el rango 1–10 (el enunciado lo fija). Después, un recorrido con acumulador y contador.`,
        python: r`def cargar(n):
    puntajes = [0] * n
    for i in range(n):
        p = int(input('Puntaje (1 a 10): '))
        while p < 1 or p > 10:
            p = int(input('Puntaje (1 a 10): '))
        puntajes[i] = p
    return puntajes


def main():
    n = int(input('Cantidad de pruebas: '))
    puntajes = cargar(n)
    suma = 0
    altas = 0
    for p in puntajes:
        suma += p
        if p >= 8:
            altas += 1
    if n > 0:
        print(f'Promedio: {suma / n:.2f}')
        print(f'Con 8 o más: {altas * 100 / n:.2f} %')` + PY_MAIN,
        c: r`#include <stdio.h>

void cargar(int puntajes[], int n);

int main() {
    int puntajes[100], n, i, suma = 0, altas = 0;
    printf("Cantidad de pruebas: ");
    scanf("%d", &n);
    cargar(puntajes, n);
    for (i = 0; i < n; i++) {
        suma += puntajes[i];
        if (puntajes[i] >= 8) {
            altas++;
        }
    }
    if (n > 0) {
        printf("Promedio: %.2f\n", (float) suma / n);
        printf("Con 8 o más: %.2f %%\n", altas * 100.0 / n);
    }
    return 0;
}

void cargar(int puntajes[], int n) {
    int i;
    for (i = 0; i < n; i++) {
        printf("Puntaje (1 a 10): ");
        scanf("%d", &puntajes[i]);
        while (puntajes[i] < 1 || puntajes[i] > 10) {
            printf("Puntaje (1 a 10): ");
            scanf("%d", &puntajes[i]);
        }
    }
}
`,
        casos: [{ entradas: ['4', '8', '10', '6', '11', '7'], espera: 'Promedio: 7.75 Con 8 o más: 50.00 %' }],
      },
    ],
  },
  {
    id: 'p1-2023-recup-t1', parcial: 1, recuperatorio: true, fecha: '9 de agosto de 2023', tema: 'tema 1',
    items: [
      {
        n: 'Ejercicio 1', tema: 'm05', tipo: 'practica', pide: 'Diagrama y código',
        enunciado: r`Una clínica necesita estadísticas sobre la presión arterial de sus pacientes.

a) Solicitar la presión sistólica y diastólica de cada paciente.

b) Calcular y mostrar el promedio de la presión sistólica y el de la diastólica.

c) Calcular y mostrar cuántos pacientes tienen la sistólica por encima de 120 mmHg.
La carga termina cuando se ingresa un valor negativo o cero para la sistólica.`,
        resolucion: r`**Datos:** por paciente, sistólica y diastólica (corte con sistólica ≤ 0). **Resultados:** dos promedios y un contador. **Condición:** sistólica > 120.

El corte se controla con la **sistólica**: se lee antes del ciclo y al final de cada vuelta; la diastólica se pide solo para los pacientes válidos. Un contador de pacientes, dos acumuladores y un contador de hipertensos.`,
        python: r`def main():
    pacientes = 0
    suma_sis = 0
    suma_dia = 0
    altos = 0
    sis = float(input('Sistólica (0 o negativo para terminar): '))
    while sis > 0:
        dia = float(input('Diastólica: '))
        pacientes += 1
        suma_sis += sis
        suma_dia += dia
        if sis > 120:
            altos += 1
        sis = float(input('Sistólica (0 o negativo para terminar): '))
    if pacientes > 0:
        print(f'Promedio sistólica: {suma_sis / pacientes:.2f}')
        print(f'Promedio diastólica: {suma_dia / pacientes:.2f}')
    print('Sistólica mayor a 120:', altos)` + PY_MAIN,
        c: r`#include <stdio.h>

int main() {
    float sis, dia, suma_sis = 0, suma_dia = 0;
    int pacientes = 0, altos = 0;
    printf("Sistólica (0 o negativo para terminar): ");
    scanf("%f", &sis);
    while (sis > 0) {
        printf("Diastólica: ");
        scanf("%f", &dia);
        pacientes++;
        suma_sis += sis;
        suma_dia += dia;
        if (sis > 120) {
            altos++;
        }
        printf("Sistólica (0 o negativo para terminar): ");
        scanf("%f", &sis);
    }
    if (pacientes > 0) {
        printf("Promedio sistólica: %.2f\n", suma_sis / pacientes);
        printf("Promedio diastólica: %.2f\n", suma_dia / pacientes);
    }
    printf("Sistólica mayor a 120: %d\n", altos);
    return 0;
}
`,
        casos: [{ entradas: ['130', '85', '110', '70', '125', '80', '0'], espera: 'Promedio sistólica: 121.67 Promedio diastólica: 78.33 Sistólica mayor a 120: 2' }],
      },
      { n: 'Ejercicio 2', tema: 'm10', tipo: 'practica', pide: 'Código', ...COLEGIO },
    ],
  },
  {
    id: 'p1-2023-recup-t2', parcial: 1, recuperatorio: true, fecha: '9 de agosto de 2023', tema: 'tema 2',
    items: [
      {
        n: 'Ejercicio 1', tema: 'm05', tipo: 'practica', pide: 'Diagrama y código',
        enunciado: r`Una empresa de logística necesita estadísticas sobre los envíos de sus camiones. De cada camión se registran los kilómetros recorridos y el peso del envío.

a) Pedir los datos de cada camión.

b) Calcular y mostrar el promedio de kilómetros y el promedio de peso.

c) Calcular y mostrar el porcentaje de camiones con un envío de más de 1000 kg.
La carga termina cuando se ingresa un valor negativo o cero para los kilómetros.`,
        resolucion: r`**Datos:** kilómetros y peso de cada camión (corte con kilómetros ≤ 0). **Resultados:** dos promedios y un porcentaje. **Condición:** peso > 1000.

Mismo esquema que el de la presión arterial: el dato de corte (kilómetros) se lee antes del ciclo y al final de cada vuelta. Un contador de camiones, dos acumuladores y un contador de envíos pesados.`,
        python: r`def main():
    camiones = 0
    suma_km = 0
    suma_peso = 0
    pesados = 0
    km = float(input('Kilómetros (0 o negativo para terminar): '))
    while km > 0:
        peso = float(input('Peso del envío: '))
        camiones += 1
        suma_km += km
        suma_peso += peso
        if peso > 1000:
            pesados += 1
        km = float(input('Kilómetros (0 o negativo para terminar): '))
    if camiones > 0:
        print(f'Promedio de km: {suma_km / camiones:.2f}')
        print(f'Promedio de peso: {suma_peso / camiones:.2f}')
        print(f'Más de 1000 kg: {pesados * 100 / camiones:.2f} %')` + PY_MAIN,
        c: r`#include <stdio.h>

int main() {
    float km, peso, suma_km = 0, suma_peso = 0;
    int camiones = 0, pesados = 0;
    printf("Kilómetros (0 o negativo para terminar): ");
    scanf("%f", &km);
    while (km > 0) {
        printf("Peso del envío: ");
        scanf("%f", &peso);
        camiones++;
        suma_km += km;
        suma_peso += peso;
        if (peso > 1000) {
            pesados++;
        }
        printf("Kilómetros (0 o negativo para terminar): ");
        scanf("%f", &km);
    }
    if (camiones > 0) {
        printf("Promedio de km: %.2f\n", suma_km / camiones);
        printf("Promedio de peso: %.2f\n", suma_peso / camiones);
        printf("Más de 1000 kg: %.2f %%\n", pesados * 100.0 / camiones);
    }
    return 0;
}
`,
        casos: [{ entradas: ['300', '800', '150', '1200', '450', '1500', '-1'], espera: 'Promedio de km: 300.00 Promedio de peso: 1166.67 Más de 1000 kg: 66.67 %' }],
      },
      {
        n: 'Ejercicio 2', tema: 'm10', tipo: 'practica', pide: 'Código',
        enunciado: r`Se registran las alturas de una cantidad indeterminada de personas en un vector, donde el subíndice indica el número de persona. La carga termina cuando se ingresa una altura cero.

a) Ingresar las alturas en el vector con una función **sin tipo**.

b) Encontrar la altura promedio, la más alta y la más baja.`,
        resolucion: r`**Datos:** las alturas (corte en cero). **Resultados:** promedio, máximo y mínimo.

La carga con corte llena el vector y cuenta cuántas posiciones se usaron (en C, ese contador vuelve por puntero). Después, un recorrido que arranca con ~mayor = menor = v[0]~ y compara el resto: así no hace falta inventar un valor inicial.`,
        diagrama: 'mayor-menor-for',
        python: r`def cargar():
    alturas = []
    a = float(input('Altura (0 para terminar): '))
    while a != 0:
        alturas.append(a)
        a = float(input('Altura (0 para terminar): '))
    return alturas


def main():
    alturas = cargar()
    if len(alturas) > 0:
        suma = 0
        mayor = alturas[0]
        menor = alturas[0]
        for a in alturas:
            suma += a
            if a > mayor:
                mayor = a
            if a < menor:
                menor = a
        print(f'Altura promedio: {suma / len(alturas):.2f}')
        print(f'Más alta: {mayor:.2f}')
        print(f'Más baja: {menor:.2f}')` + PY_MAIN,
        c: r`#include <stdio.h>

void cargar(float v[], int *n);

int main() {
    float v[100], suma = 0, mayor, menor;
    int n, i;
    cargar(v, &n);
    if (n > 0) {
        mayor = v[0];
        menor = v[0];
        for (i = 0; i < n; i++) {
            suma += v[i];
            if (v[i] > mayor) {
                mayor = v[i];
            }
            if (v[i] < menor) {
                menor = v[i];
            }
        }
        printf("Altura promedio: %.2f\n", suma / n);
        printf("Más alta: %.2f\n", mayor);
        printf("Más baja: %.2f\n", menor);
    }
    return 0;
}

void cargar(float v[], int *n) {
    float a;
    *n = 0;
    printf("Altura (0 para terminar): ");
    scanf("%f", &a);
    while (a != 0) {
        v[*n] = a;
        (*n)++;
        printf("Altura (0 para terminar): ");
        scanf("%f", &a);
    }
}
`,
        nota: r`En otra versión de este tema, con N personas, se pedía una función **con tipo** ~calcularEstadisticas~: devuelve el promedio y deja el mayor y el menor por puntero.`,
        casos: [{ entradas: ['1.70', '1.85', '1.60', '0'], espera: 'Altura promedio: 1.72 Más alta: 1.85 Más baja: 1.60' }],
      },
    ],
  },
  {
    id: 'p1-2024-tt1', parcial: 1, fecha: '2 de julio de 2024', tema: 'turno tarde, tema 1',
    items: [
      {
        n: 'Ejercicio 1', tema: 'm08', tipo: 'practica', pide: 'Código',
        enunciado: r`En un puesto de recolección de envases plásticos se registran las entregas de una cantidad no predeterminada de personas. Las entregas terminan cuando se ingresa un cero como cantidad de envases. Cada persona que entrega 30 o más envases recibe un plantín. Todos los resultados se muestran en ~main~.

a) Determinar el porcentaje de personas que recibieron un plantín. La comprobación (recibe o no) se implementa con una función **con tipo**.

b) Determinar con una función **sin tipo** la cantidad promedio de envases por entrega.`,
        resolucion: r`**Datos:** cantidad de envases de cada entrega (corte en cero). **Resultados:** porcentaje con plantín y promedio de envases. **Condición:** plantín si envases ≥ 30.

La función con tipo es un **predicado**: recibe la cantidad y devuelve verdadero o falso (en C, 1 o 0). main la usa dentro del ciclo para contar. La función sin tipo recibe el total y la cantidad de entregas y deja el promedio en una variable de main (puntero en C).`,
        python: r`def recibe_plantin(envases):
    return envases >= 30


def promedio(total, entregas):
    return total / entregas


def main():
    entregas = 0
    total = 0
    plantines = 0
    envases = int(input('Envases entregados (0 para terminar): '))
    while envases != 0:
        entregas += 1
        total += envases
        if recibe_plantin(envases):
            plantines += 1
        envases = int(input('Envases entregados (0 para terminar): '))
    if entregas > 0:
        print(f'Recibieron plantín: {plantines * 100 / entregas:.2f} %')
        print(f'Promedio de envases: {promedio(total, entregas):.2f}')` + PY_MAIN,
        c: r`#include <stdio.h>

int recibe_plantin(int envases);
void promedio(int total, int entregas, float *prom);

int main() {
    int envases, entregas = 0, total = 0, plantines = 0;
    float prom;
    printf("Envases entregados (0 para terminar): ");
    scanf("%d", &envases);
    while (envases != 0) {
        entregas++;
        total += envases;
        if (recibe_plantin(envases)) {
            plantines++;
        }
        printf("Envases entregados (0 para terminar): ");
        scanf("%d", &envases);
    }
    if (entregas > 0) {
        promedio(total, entregas, &prom);
        printf("Recibieron plantín: %.2f %%\n", plantines * 100.0 / entregas);
        printf("Promedio de envases: %.2f\n", prom);
    }
    return 0;
}

int recibe_plantin(int envases) {
    return envases >= 30;
}

void promedio(int total, int entregas, float *prom) {
    *prom = (float) total / entregas;
}
`,
        casos: [{ entradas: ['30', '10', '45', '29', '0'], espera: 'Recibieron plantín: 50.00 % Promedio de envases: 28.50' }],
      },
      {
        n: 'Ejercicio 2', tema: 'm10', tipo: 'practica', pide: 'Código',
        enunciado: r`Un mozo registra en un vector las propinas que recibió en un turno en el que atendió 25 veces su mesa. Suponga que el vector ya existe y está cargado. Todos los resultados se muestran en ~main~.

a) Con una función **con tipo**, indicar la propina más alta y el total de propinas.

b) Con una función **sin tipo**, determinar el porcentaje de clientes que no dejaron propina.`,
        resolucion: r`**Datos:** el vector de 25 propinas (ya cargado). **Resultados:** propina máxima, total y porcentaje de propinas iguales a cero.

"El vector ya existe": no se pide cargarlo, así que el código lo declara con valores (en el parcial alcanza con recibirlo como parámetro). La función con tipo devuelve el máximo y deja el total por puntero; la sin tipo cuenta los ceros y deja el porcentaje por puntero.`,
        python: r`def mayor_y_total(propinas):
    mayor = propinas[0]
    total = 0
    for p in propinas:
        total += p
        if p > mayor:
            mayor = p
    return mayor, total


def sin_propina(propinas):
    ceros = 0
    for p in propinas:
        if p == 0:
            ceros += 1
    return ceros * 100 / len(propinas)


def main():
    propinas = [500, 0, 1200, 300, 0, 800, 650, 0, 1500, 400, 200, 0, 900,
                1000, 350, 0, 700, 450, 600, 0, 250, 1100, 0, 550, 750]
    mayor, total = mayor_y_total(propinas)
    print(f'Propina más alta: {mayor:.2f}')
    print(f'Total de propinas: {total:.2f}')
    print(f'Sin propina: {sin_propina(propinas):.2f} %')` + PY_MAIN,
        c: r`#include <stdio.h>
#define N 25

float mayor_y_total(float v[], int n, float *total);
void sin_propina(float v[], int n, float *porcentaje);

int main() {
    float propinas[N] = {500, 0, 1200, 300, 0, 800, 650, 0, 1500, 400, 200, 0, 900,
                         1000, 350, 0, 700, 450, 600, 0, 250, 1100, 0, 550, 750};
    float mayor, total, porcentaje;
    mayor = mayor_y_total(propinas, N, &total);
    sin_propina(propinas, N, &porcentaje);
    printf("Propina más alta: %.2f\n", mayor);
    printf("Total de propinas: %.2f\n", total);
    printf("Sin propina: %.2f %%\n", porcentaje);
    return 0;
}

float mayor_y_total(float v[], int n, float *total) {
    int i;
    float mayor = v[0];
    *total = 0;
    for (i = 0; i < n; i++) {
        *total += v[i];
        if (v[i] > mayor) {
            mayor = v[i];
        }
    }
    return mayor;
}

void sin_propina(float v[], int n, float *porcentaje) {
    int i, ceros = 0;
    for (i = 0; i < n; i++) {
        if (v[i] == 0) {
            ceros++;
        }
    }
    *porcentaje = ceros * 100.0 / n;
}
`,
        casos: [{ entradas: [], espera: 'Propina más alta: 1500.00 Total de propinas: 12200.00 Sin propina: 28.00 %' }],
      },
    ],
  },
  {
    id: 'p1-2024-tt2', parcial: 1, fecha: '2 de julio de 2024', tema: 'turno tarde, tema 2',
    items: [
      {
        n: 'Ejercicio 1', tema: 'm08', tipo: 'practica', pide: 'Código',
        enunciado: r`Un proveedor de internet registra las cobranzas a sus abonados: número de abonado, monto de la cuota y servicio contratado (1: internet hogareño, 2: internet corporativo).

a) Determinar el total recaudado, el monto de cuota más alto y a qué abonado perteneció. Implementar una función **sin tipo**.

b) Indicar el porcentaje de la recaudación que representa el servicio 2 y mostrarlo en la función principal. Usar una función **con tipo**.`,
        resolucion: r`**Datos:** por cobranza, abonado, monto y servicio. El enunciado no dice cuántas son: se toma **corte con abonado 0**. **Resultados:** total, cuota máxima con su abonado, porcentaje del servicio 2. **Condición vinculante:** porcentaje = total del servicio 2 × 100 / total.

La función sin tipo hace la carga: acumula el total general y el del servicio 2, y guarda el máximo **junto con el abonado** (se actualizan los dos en el mismo ~if~). La función con tipo solo divide y devuelve el porcentaje.`,
        python: r`def cargar():
    total = 0
    total2 = 0
    mayor = 0
    abonado_mayor = 0
    abonado = int(input('Abonado (0 para terminar): '))
    while abonado != 0:
        monto = float(input('Monto de la cuota: '))
        servicio = int(input('Servicio (1 o 2): '))
        total += monto
        if servicio == 2:
            total2 += monto
        if monto > mayor:
            mayor = monto
            abonado_mayor = abonado
        abonado = int(input('Abonado (0 para terminar): '))
    return total, total2, mayor, abonado_mayor


def porcentaje(parte, total):
    return parte * 100 / total


def main():
    total, total2, mayor, abonado_mayor = cargar()
    print(f'Total recaudado: {total:.2f}')
    print(f'Cuota más alta: {mayor:.2f} del abonado', abonado_mayor)
    if total > 0:
        print(f'Servicio 2: {porcentaje(total2, total):.2f} %')` + PY_MAIN,
        c: r`#include <stdio.h>

void cargar(float *total, float *total2, float *mayor, int *abonado_mayor);
float porcentaje(float parte, float total);

int main() {
    float total, total2, mayor;
    int abonado_mayor;
    cargar(&total, &total2, &mayor, &abonado_mayor);
    printf("Total recaudado: %.2f\n", total);
    printf("Cuota más alta: %.2f del abonado %d\n", mayor, abonado_mayor);
    if (total > 0) {
        printf("Servicio 2: %.2f %%\n", porcentaje(total2, total));
    }
    return 0;
}

void cargar(float *total, float *total2, float *mayor, int *abonado_mayor) {
    int abonado, servicio;
    float monto;
    *total = 0;
    *total2 = 0;
    *mayor = 0;
    *abonado_mayor = 0;
    printf("Abonado (0 para terminar): ");
    scanf("%d", &abonado);
    while (abonado != 0) {
        printf("Monto de la cuota: ");
        scanf("%f", &monto);
        printf("Servicio (1 o 2): ");
        scanf("%d", &servicio);
        *total += monto;
        if (servicio == 2) {
            *total2 += monto;
        }
        if (monto > *mayor) {
            *mayor = monto;
            *abonado_mayor = abonado;
        }
        printf("Abonado (0 para terminar): ");
        scanf("%d", &abonado);
    }
}

float porcentaje(float parte, float total) {
    return parte * 100 / total;
}
`,
        nota: r`Arrancar el máximo en 0 sirve porque las cuotas son positivas; si no, se usa la bandera de la primera vuelta.`,
        casos: [{ entradas: ['101', '5000', '1', '102', '12000', '2', '103', '8000', '2', '0'], espera: 'Total recaudado: 25000.00 Cuota más alta: 12000.00 del abonado 102 Servicio 2: 80.00 %' }],
      },
      {
        n: 'Ejercicio 2', tema: 'm10', tipo: 'practica', pide: 'Código',
        enunciado: r`Un productor de limones registra las toneladas producidas por cada una de sus 25 hectáreas. Suponga que el vector que guarda esa información ya existe y tiene datos.

a) Ingresar en ~main()~, por única vez, el precio de venta de una tonelada. Determinar con una función **con tipo** el valor de la producción.

b) Determinar con una función **sin tipo** el rendimiento más alto entre todas las hectáreas.`,
        resolucion: r`**Datos:** el vector de 25 producciones (ya cargado) y el precio por tonelada. **Resultados:** valor de la producción = suma de toneladas × precio; máximo del vector.

La función con tipo recorre el vector, acumula las toneladas y devuelve el total por el precio. La sin tipo busca el máximo y lo deja por puntero. El vector se declara con datos porque "ya existe".`,
        python: r`def valor_produccion(toneladas, precio):
    total = 0
    for t in toneladas:
        total += t
    return total * precio


def mayor_rendimiento(toneladas):
    mayor = toneladas[0]
    for t in toneladas:
        if t > mayor:
            mayor = t
    return mayor


def main():
    toneladas = [12, 15.5, 9, 20, 18, 11, 14, 16, 13, 17, 10, 19, 22,
                 8, 15, 14.5, 12, 21, 16, 9.5, 18, 13, 17, 11, 20]
    precio = float(input('Precio de la tonelada: '))
    print(f'Valor de la producción: {valor_produccion(toneladas, precio):.2f}')
    print(f'Rendimiento más alto: {mayor_rendimiento(toneladas):.2f}')` + PY_MAIN,
        c: r`#include <stdio.h>
#define N 25

float valor_produccion(float v[], int n, float precio);
void mayor_rendimiento(float v[], int n, float *mayor);

int main() {
    float toneladas[N] = {12, 15.5, 9, 20, 18, 11, 14, 16, 13, 17, 10, 19, 22,
                          8, 15, 14.5, 12, 21, 16, 9.5, 18, 13, 17, 11, 20};
    float precio, mayor;
    printf("Precio de la tonelada: ");
    scanf("%f", &precio);
    mayor_rendimiento(toneladas, N, &mayor);
    printf("Valor de la producción: %.2f\n", valor_produccion(toneladas, N, precio));
    printf("Rendimiento más alto: %.2f\n", mayor);
    return 0;
}

float valor_produccion(float v[], int n, float precio) {
    int i;
    float total = 0;
    for (i = 0; i < n; i++) {
        total += v[i];
    }
    return total * precio;
}

void mayor_rendimiento(float v[], int n, float *mayor) {
    int i;
    *mayor = v[0];
    for (i = 0; i < n; i++) {
        if (v[i] > *mayor) {
            *mayor = v[i];
        }
    }
}
`,
        casos: [{ entradas: ['1000'], espera: 'Valor de la producción: 371500.00 Rendimiento más alto: 22.00' }],
      },
    ],
  },
  {
    id: 'p1-2024-tm1', parcial: 1, fecha: '2 de julio de 2024', tema: 'turno mañana, tema 1',
    items: [
      {
        n: 'Ejercicio 1', tema: 'm08', tipo: 'practica', pide: 'Código',
        enunciado: r`Una estación de servicio vende dos combustibles: Súper (código 1) y Premium (código 2). Al inicio, por única vez, se ingresa el precio por litro de cada uno y la cantidad N de ventas; de cada venta se registra el código de combustible y los litros. Todos los resultados se muestran en ~main()~.

a) Determinar con una función **con tipo** la recaudación total de las ventas.

b) Determinar con una función **sin tipo** qué combustible vendió más litros.`,
        resolucion: r`**Datos:** dos precios, N y por venta código y litros. **Resultados:** recaudación total y el combustible con más litros. **Condición vinculante:** recaudación = Σ litros × precio del código.

La función con tipo lee las N ventas, acumula los litros de cada combustible (que salen por puntero) y devuelve la recaudación. La sin tipo compara los dos acumulados y deja el nombre del ganador. Con un empate, se informa empate.`,
        python: r`def ventas(n, precio_super, precio_premium):
    recaudacion = 0
    litros_super = 0
    litros_premium = 0
    for i in range(n):
        codigo = int(input('Combustible (1 Súper, 2 Premium): '))
        litros = float(input('Litros: '))
        if codigo == 1:
            litros_super += litros
            recaudacion += litros * precio_super
        else:
            litros_premium += litros
            recaudacion += litros * precio_premium
    return recaudacion, litros_super, litros_premium


def mas_vendido(litros_super, litros_premium):
    if litros_super > litros_premium:
        return 'Súper'
    elif litros_premium > litros_super:
        return 'Premium'
    return 'empate'


def main():
    precio_super = float(input('Precio Súper: '))
    precio_premium = float(input('Precio Premium: '))
    n = int(input('Cantidad de ventas: '))
    recaudacion, litros_super, litros_premium = ventas(n, precio_super, precio_premium)
    print(f'Recaudación total: {recaudacion:.2f}')
    print('Más litros vendidos:', mas_vendido(litros_super, litros_premium))` + PY_MAIN,
        c: r`#include <stdio.h>
#include <string.h>

float ventas(int n, float precio_super, float precio_premium, float *litros_super, float *litros_premium);
void mas_vendido(float litros_super, float litros_premium, char nombre[]);

int main() {
    float precio_super, precio_premium, recaudacion, litros_super, litros_premium;
    int n;
    char nombre[10];
    printf("Precio Súper: ");
    scanf("%f", &precio_super);
    printf("Precio Premium: ");
    scanf("%f", &precio_premium);
    printf("Cantidad de ventas: ");
    scanf("%d", &n);
    recaudacion = ventas(n, precio_super, precio_premium, &litros_super, &litros_premium);
    mas_vendido(litros_super, litros_premium, nombre);
    printf("Recaudación total: %.2f\n", recaudacion);
    printf("Más litros vendidos: %s\n", nombre);
    return 0;
}

float ventas(int n, float precio_super, float precio_premium, float *litros_super, float *litros_premium) {
    int i, codigo;
    float litros, recaudacion = 0;
    *litros_super = 0;
    *litros_premium = 0;
    for (i = 0; i < n; i++) {
        printf("Combustible (1 Súper, 2 Premium): ");
        scanf("%d", &codigo);
        printf("Litros: ");
        scanf("%f", &litros);
        if (codigo == 1) {
            *litros_super += litros;
            recaudacion += litros * precio_super;
        } else {
            *litros_premium += litros;
            recaudacion += litros * precio_premium;
        }
    }
    return recaudacion;
}

void mas_vendido(float litros_super, float litros_premium, char nombre[]) {
    if (litros_super > litros_premium) {
        strcpy(nombre, "Súper");
    } else if (litros_premium > litros_super) {
        strcpy(nombre, "Premium");
    } else {
        strcpy(nombre, "empate");
    }
}
`,
        nota: r`En Python ~mas_vendido~ devuelve el nombre; en C, una función *void* deja la cadena en un arreglo de main (los arreglos se pasan por referencia sin ~&~).`,
        casos: [{ entradas: ['1000', '1200', '3', '1', '20', '2', '15', '1', '10'], espera: 'Recaudación total: 48000.00 Más litros vendidos: Súper' }],
      },
      { n: 'Ejercicio 2', tema: 'm10', tipo: 'practica', pide: 'Código', ...COLEGIO },
    ],
  },
  {
    id: 'p1-modelo-a', parcial: 1, tema: 'modelo A',
    detalle: 'Hoja de parcial sin fecha, del material de la cátedra.',
    items: [
      {
        n: 'Ejercicio 1', tema: 'm08', tipo: 'practica', pide: 'Diagrama y código',
        enunciado: r`En una granja se ingresan N pares de valores: la especie (0: gallina, 1: pavo, 2: pato) y la cantidad de huevos que hay en la incubadora.

a) Determinar cuántos pollos, pavos y patitos se tendrán el mes siguiente, sabiendo que se reservan 12 huevos de cada especie para experimentos (usar una función **sin tipo**).

b) Calcular y mostrar la ganancia neta: los ingresos son $5,8 por animal, sin importar la especie, y los gastos de mantenimiento son el 30 % de los ingresos.`,
        resolucion: r`**Datos:** N y los pares (especie, huevos). **Constantes:** 12 huevos de reserva, $5,8 por animal, 30 % de gastos. **Resultados:** tres totales y la ganancia neta. **Condiciones vinculantes:** animales de una especie = huevos − 12 (nunca menos de 0); ingresos = 5,8 × animales; neta = ingresos − 0,3 × ingresos.

Un **vector de 3 contadores** indexado por la especie evita tres ~if~: ~huevos[especie] += cant~. La función sin tipo hace la carga y descuenta la reserva. Si una especie tiene menos de 12 huevos, no nace ninguno de esa especie.`,
        python: r`def cargar(n):
    huevos = [0, 0, 0]
    for i in range(n):
        especie = int(input('Especie (0 gallina, 1 pavo, 2 pato): '))
        cant = int(input('Huevos en incubadora: '))
        huevos[especie] += cant
    for e in range(3):
        huevos[e] = max(huevos[e] - 12, 0)
    return huevos


def main():
    n = int(input('Cantidad de registros: '))
    animales = cargar(n)
    print('Pollos:', animales[0])
    print('Pavos:', animales[1])
    print('Patos:', animales[2])
    ingresos = 5.8 * (animales[0] + animales[1] + animales[2])
    gastos = ingresos * 0.3
    print(f'Ganancia neta: {ingresos - gastos:.2f}')` + PY_MAIN,
        c: r`#include <stdio.h>

void cargar(int n, int animales[]);

int main() {
    int n, animales[3];
    float ingresos, gastos;
    printf("Cantidad de registros: ");
    scanf("%d", &n);
    cargar(n, animales);
    printf("Pollos: %d\n", animales[0]);
    printf("Pavos: %d\n", animales[1]);
    printf("Patos: %d\n", animales[2]);
    ingresos = 5.8 * (animales[0] + animales[1] + animales[2]);
    gastos = ingresos * 0.3;
    printf("Ganancia neta: %.2f\n", ingresos - gastos);
    return 0;
}

void cargar(int n, int animales[]) {
    int i, especie, cant;
    for (i = 0; i < 3; i++) {
        animales[i] = 0;
    }
    for (i = 0; i < n; i++) {
        printf("Especie (0 gallina, 1 pavo, 2 pato): ");
        scanf("%d", &especie);
        printf("Huevos en incubadora: ");
        scanf("%d", &cant);
        animales[especie] += cant;
    }
    for (i = 0; i < 3; i++) {
        animales[i] -= 12;
        if (animales[i] < 0) {
            animales[i] = 0;
        }
    }
}
`,
        casos: [{ entradas: ['4', '0', '50', '1', '20', '0', '10', '2', '8'], espera: 'Pollos: 48 Pavos: 8 Patos: 0 Ganancia neta: 227.36' }],
      },
      {
        n: 'Ejercicio 2', tema: 'm10', tipo: 'practica', pide: 'Código',
        enunciado: r`Una empresa de transporte registra en un vector el combustible consumido por cada uno de sus N camiones; el número de camión es el subíndice.

a) Ingresar los datos del vector y encontrar el número de camión que consumió más combustible.

b) Encontrar con funciones **con tipo** el promedio de consumo y el porcentaje de camiones con un consumo superior al promedio. Mostrar los valores en ~main()~.`,
        resolucion: r`**Datos:** N y el consumo de cada camión. **Resultados:** posición del máximo, promedio y porcentaje sobre el promedio.

Para el número de camión se guarda la **posición** del máximo, no el valor. El promedio necesita una pasada completa y el porcentaje otra (hay que comparar contra el promedio ya calculado): dos funciones con tipo, la segunda recibe el promedio como parámetro.`,
        diagrama: 'superan-promedio',
        python: r`def promedio(v):
    suma = 0
    for x in v:
        suma += x
    return suma / len(v)


def porcentaje_superan(v, prom):
    cant = 0
    for x in v:
        if x > prom:
            cant += 1
    return cant * 100 / len(v)


def main():
    n = int(input('Cantidad de camiones: '))
    consumo = [0.0] * n
    mayor = 0
    for i in range(n):
        consumo[i] = float(input('Combustible consumido: '))
        if consumo[i] > consumo[mayor]:
            mayor = i
    if n > 0:
        prom = promedio(consumo)
        print('Camión que más consumió:', mayor)
        print(f'Promedio: {prom:.2f}')
        print(f'Sobre el promedio: {porcentaje_superan(consumo, prom):.2f} %')` + PY_MAIN,
        c: r`#include <stdio.h>

float promedio(float v[], int n);
float porcentaje_superan(float v[], int n, float prom);

int main() {
    float consumo[100], prom;
    int n, i, mayor = 0;
    printf("Cantidad de camiones: ");
    scanf("%d", &n);
    for (i = 0; i < n; i++) {
        printf("Combustible consumido: ");
        scanf("%f", &consumo[i]);
        if (consumo[i] > consumo[mayor]) {
            mayor = i;
        }
    }
    if (n > 0) {
        prom = promedio(consumo, n);
        printf("Camión que más consumió: %d\n", mayor);
        printf("Promedio: %.2f\n", prom);
        printf("Sobre el promedio: %.2f %%\n", porcentaje_superan(consumo, n, prom));
    }
    return 0;
}

float promedio(float v[], int n) {
    int i;
    float suma = 0;
    for (i = 0; i < n; i++) {
        suma += v[i];
    }
    return suma / n;
}

float porcentaje_superan(float v[], int n, float prom) {
    int i, cant = 0;
    for (i = 0; i < n; i++) {
        if (v[i] > prom) {
            cant++;
        }
    }
    return cant * 100.0 / n;
}
`,
        casos: [{ entradas: ['4', '100', '250', '80', '170'], espera: 'Camión que más consumió: 1 Promedio: 150.00 Sobre el promedio: 50.00 %' }],
      },
    ],
  },
  {
    id: 'p1-modelo-b', parcial: 1, tema: 'modelo B',
    detalle: 'Hoja de parcial sin fecha, del material de la cátedra.',
    items: [
      {
        n: 'Ejercicio 1', tema: 'm08', tipo: 'practica', pide: 'Diagrama y código',
        enunciado: r`En una panadería se ingresa el precio del pan y la venta de cada turno del día (0: mañana, 1: tarde, 2: noche) durante los N días del mes.

a) Encontrar y mostrar el monto total por turno (cantidad × precio).

b) Con una función **sin tipo**, encontrar el porcentaje que representa el monto de cada turno. Los porcentajes se muestran en ~main()~.`,
        resolucion: r`**Datos:** N y, para cada día y turno, precio y cantidad vendida. **Resultados:** monto de cada turno y su porcentaje sobre el total. **Condición vinculante:** monto = cantidad × precio; porcentaje = monto del turno × 100 / monto total.

El enunciado de la foto es ambiguo ("cantidad × precio promedio"); se toma que cada día y turno se registra el precio y la cantidad. Dos ciclos anidados (días y turnos) y un **vector de 3 acumuladores** indexado por el turno. La función sin tipo llena un segundo vector con los porcentajes: los vectores se pasan por referencia, así que main los ve.`,
        python: r`def porcentajes(montos):
    total = montos[0] + montos[1] + montos[2]
    porc = [0.0, 0.0, 0.0]
    for t in range(3):
        porc[t] = montos[t] * 100 / total
    return porc


def main():
    n = int(input('Cantidad de días: '))
    montos = [0.0, 0.0, 0.0]
    for dia in range(n):
        for t in range(3):
            precio = float(input('Precio del pan: '))
            cant = float(input('Cantidad vendida: '))
            montos[t] += precio * cant
    porc = porcentajes(montos)
    for t in range(3):
        print(f'Turno {t}: {montos[t]:.2f} ({porc[t]:.2f} %)')` + PY_MAIN,
        c: r`#include <stdio.h>

void porcentajes(float montos[], float porc[]);

int main() {
    float montos[3] = {0, 0, 0}, porc[3], precio, cant;
    int n, dia, t;
    printf("Cantidad de días: ");
    scanf("%d", &n);
    for (dia = 0; dia < n; dia++) {
        for (t = 0; t < 3; t++) {
            printf("Precio del pan: ");
            scanf("%f", &precio);
            printf("Cantidad vendida: ");
            scanf("%f", &cant);
            montos[t] += precio * cant;
        }
    }
    porcentajes(montos, porc);
    for (t = 0; t < 3; t++) {
        printf("Turno %d: %.2f (%.2f %%)\n", t, montos[t], porc[t]);
    }
    return 0;
}

void porcentajes(float montos[], float porc[]) {
    int t;
    float total = montos[0] + montos[1] + montos[2];
    for (t = 0; t < 3; t++) {
        porc[t] = montos[t] * 100 / total;
    }
}
`,
        casos: [{ entradas: ['2', '100', '10', '100', '5', '120', '5', '110', '10', '100', '10', '120', '0'], espera: 'Turno 0: 2100.00 (50.00 %) Turno 1: 1500.00 (35.71 %) Turno 2: 600.00 (14.29 %)' }],
      },
      {
        n: 'Ejercicio 2', tema: 'm10', tipo: 'practica', pide: 'Código',
        enunciado: r`En una organización pública se registran en un vector los documentos de las N personas que ingresaron en el mes.

a) Ingresar los valores en el vector y encontrar la cantidad de personas con documento mayor a 40.000.000.

b) Con una función **con tipo** que recibe como parámetro un número de documento, determinar si corresponde a una persona ingresada en el mes. Mostrar el mensaje en ~main()~.`,
        resolucion: r`**Datos:** N, los documentos y un documento a buscar. **Resultados:** cantidad de documentos mayores a 40 000 000 y si el buscado está.

El punto b es la **búsqueda secuencial**: la función recorre el vector y devuelve verdadero en cuanto lo encuentra, o falso al terminar. main decide el mensaje según lo que devuelve.`,
        diagrama: 'busqueda-secuencial',
        python: r`def ingreso(docs, buscado):
    for d in docs:
        if d == buscado:
            return True
    return False


def main():
    n = int(input('Cantidad de personas: '))
    docs = [0] * n
    mayores = 0
    for i in range(n):
        docs[i] = int(input('Documento: '))
        if docs[i] > 40000000:
            mayores += 1
    print('Documentos mayores a 40.000.000:', mayores)
    buscado = int(input('Documento a buscar: '))
    if ingreso(docs, buscado):
        print('La persona ingresó en el mes')
    else:
        print('La persona no ingresó en el mes')` + PY_MAIN,
        c: r`#include <stdio.h>

int ingreso(int docs[], int n, int buscado);

int main() {
    int docs[100], n, i, mayores = 0, buscado;
    printf("Cantidad de personas: ");
    scanf("%d", &n);
    for (i = 0; i < n; i++) {
        printf("Documento: ");
        scanf("%d", &docs[i]);
        if (docs[i] > 40000000) {
            mayores++;
        }
    }
    printf("Documentos mayores a 40.000.000: %d\n", mayores);
    printf("Documento a buscar: ");
    scanf("%d", &buscado);
    if (ingreso(docs, n, buscado)) {
        printf("La persona ingresó en el mes\n");
    } else {
        printf("La persona no ingresó en el mes\n");
    }
    return 0;
}

int ingreso(int docs[], int n, int buscado) {
    int i;
    for (i = 0; i < n; i++) {
        if (docs[i] == buscado) {
            return 1;
        }
    }
    return 0;
}
`,
        casos: [
          { entradas: ['4', '38000000', '41500000', '45000000', '30111222', '45000000'], espera: 'Documentos mayores a 40.000.000: 2 La persona ingresó en el mes' },
          { entradas: ['2', '38000000', '41500000', '1234'], espera: 'Documentos mayores a 40.000.000: 1 La persona no ingresó en el mes' },
        ],
      },
    ],
  },
];
