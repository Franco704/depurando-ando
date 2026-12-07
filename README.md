# Programando Ando

Guía de estudio de **Algoritmos y Estructuras de Datos (UTN-FRT, 1.er año, Ingeniería en Sistemas)**, armada con el material de la cátedra: las unidades de comprensión de problemas y diseño de algoritmos, las fichas de clase en Python y las fotos de los parciales tomados desde 2018.

Desde 2026 la cátedra enseña y toma en **Python**, con el diagrama de flujo. Por eso la guía arranca en Python, y todo (teoría, laboratorios, juegos y resoluciones) tiene también su versión en **C**: se cambia con un botón y la elección se recuerda.

- **Primer parcial:** comprensión de problemas y diccionarios, fundamentos, diagramas de flujo, condicionales, ciclos `while` y `for`, variantes de los ciclos, funciones con tipo y sin tipo, parámetros y módulos, arreglos unidimensionales.
- **Segundo parcial:** matrices, cadenas, registros y arreglos de registros, archivos de texto y archivos binarios (altas, recorridos, modificaciones, bajas lógicas y físicas).
- **Además del parcial:** recursividad, análisis de algoritmos y ordenamiento.
- **21 laboratorios**, entre ellos:
  - prueba de escritorio paso a paso sobre el diagrama de flujo y el código;
  - diccionarios de datos, binario y ASCII, evaluación de expresiones;
  - `range()` y rebanadas, valor o referencia;
  - búsqueda secuencial y binaria, recorridos de matrices;
  - archivos de texto y binarios, árbol de llamadas recursivas, carrera de complejidades y ordenamiento animado.
- **6 juegos:** ¿qué figura va?, ¿qué imprime?, ordená el programa, clasificá el dato, orden relámpago (Big O) y verdadero o falso relámpago.
- **Parciales resueltos:** 21 primeros y segundos parciales y recuperatorios, 42 ejercicios. Cada uno trae su análisis (datos, resultados y condiciones), el diagrama de flujo cuando lo piden y el código en Python y en C.

Todo el código de las resoluciones y de los programas de los laboratorios se ejecuta en las pruebas con `python3` y se compila con `gcc`, con datos de ejemplo.

Sitio en GitHub Pages: [franco704.github.io/programando-ando](https://franco704.github.io/programando-ando/)

## Gracias

- **Anita Aramayo**, por conseguir todo el material de esta guía: las fichas de clase, las unidades de la cátedra y las fotos de los parciales. Sin ese trabajo no habría teoría, ni parciales resueltos, ni simulacros.
- La **cátedra de Algoritmos y Estructuras de Datos de la UTN-FRT**, por las unidades y los parciales de los que salen los ejercicios.
- **Valerio Frittelli**, autor de las fichas de clase en Python que la cátedra usa como teoría.

## Cómo está hecha

HTML, CSS y JavaScript con módulos ES, sin build ni dependencias. Como los navegadores no cargan módulos desde `file://`, para verla en tu compu levantá un servidor estático en la carpeta (por ejemplo `python3 -m http.server`) y abrí `http://localhost:8000`. El progreso se guarda en el navegador (clave `programando-ando:v1`).

```
src/
  main.js            raíz de composición: conecta almacén, router y vistas
  nucleo/            router por hash y almacén observable del progreso
  motor/             un programa = un árbol: de ahí salen el Python, el C, el diagrama y la traza
  programas/         los programas de ejemplo que recorren los laboratorios
  graficos/          diagramas de flujo en SVG y Lienzo2D
  ui/atomos|moleculas|organismos/   componentes en atomic design
  temario/           índice de la materia y un archivo por módulo
  laboratorios/      un archivo por laboratorio, más su registro
  juegos/            un archivo por juego, más su registro
  examenes/          primeros y segundos parciales resueltos
  estudio/           otras guías
  vistas/            páginas
styles/              tokens, base y una hoja por nivel de atomic design
tests/               pruebas con node --test, python3 y gcc
```

El **motor** es el centro de la guía. Cada programa de ejemplo se escribe una sola vez, como árbol de instrucciones, y de ese árbol se generan:

- el código en Python y en C;
- el diagrama de flujo, con las figuras de la cátedra (la salida es el "desplegado");
- la ejecución paso a paso de la prueba de escritorio.

Diseño *mobile-first* con la identidad de la plantilla de diagramación sobre la hoja de la prueba de escritorio:

- **Colores.** Papel frío y grafito; verde plantilla para el primer parcial, tinta violeta para el segundo y azul petróleo para lo que va al final. El ámbar del resaltador marca solo la línea que se está ejecutando, y el rojo es solo para errores. En oscuro, la plantilla queda sobre una mesa de luz.
- **Tipografía.** Big Shoulders Stencil (letras caladas, como las de la plantilla) para títulos, Atkinson Hyperlegible Next para leer y Martian Mono para el código.

Para sumar un laboratorio: crear el archivo con `{ resumen, observa, montar(m) }` y agregar una línea en `src/laboratorios/indice.js`.

## Pruebas

```
npm test
```

| Prueba | Qué revisa |
|---|---|
| `tests/programas.test.js` | Cada programa del motor se ejecuta en el intérprete de la guía, en `python3` y compilado con `gcc`; las tres salidas tienen que coincidir. |
| `tests/examenes.test.js` | Cada ejercicio de parcial se ejecuta en Python y en C con sus datos, y se compara con la salida esperada. Los de archivos crean y leen archivos reales. |
| `tests/juegos.test.js` | Las salidas de "¿Qué imprime?" contra `python3` y `gcc`. |
| `tests/expresiones.test.js` y `tests/laboratorios.test.js` | Los evaluadores de los laboratorios contra Python. |
| `tests/contenido.test.js` | Cada módulo tiene teoría, ejercicios y preguntas; existen todas las referencias; la opción correcta no es casi siempre la más larga. |

## También probá

- [Proyectando Ando](https://franco704.github.io/proyectando-ando/): Álgebra y Geometría Analítica, 1.er año ([repositorio](https://github.com/Franco704/proyectando-ando))
- Las guías de 2.º, 3.er y 4.º año están en la portada, en "Otras guías".
