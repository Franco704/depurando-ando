const r = String.raw;

export default {
  intro: r`Dos programas pueden dar el mismo resultado y tardar muy distinto. El **análisis de algoritmos** (Ficha 15) estima cómo crece el tiempo (o la memoria) cuando crece el tamaño de los datos, sin cronometrar: contando operaciones y quedándose con lo que domina. Es lo que permite decir que la búsqueda binaria es mejor que la secuencial sin ejecutarlas.`,
  teoria: [
    {
      id: 'contar', titulo: 'Contar operaciones',
      texto: r`El tiempo depende de la computadora, el lenguaje y la carga del sistema. Para comparar **algoritmos** se cuenta cuántas veces se ejecuta la **operación crítica** (la comparación en una búsqueda, la suma en un acumulado) en función del tamaño ~n~ de los datos.

~~~python
suma = 0
for i in range(n):          # n vueltas
    suma += v[i]            # 1 suma por vuelta → n sumas

for i in range(n):          # n vueltas
    for j in range(n):      # n vueltas cada una
        cuenta += 1         # n × n = n² veces
~~~

No importa el valor exacto, sino **cómo crece**: si ~n~ se duplica, el primero tarda el doble; el segundo, el cuádruple.`,
    },
    {
      id: 'casos', titulo: 'Mejor caso, peor caso y caso medio',
      texto: r`Con el mismo ~n~, el tiempo puede depender de **cuáles** son los datos. En la búsqueda secuencial de ~x~ en ~n~ elementos:

- **Mejor caso**: ~x~ está primero → 1 comparación.
- **Peor caso**: ~x~ está último o no está → ~n~ comparaciones.
- **Caso medio**: en promedio, ~n/2~.

Se suele analizar el **peor caso**: es una garantía (nunca tarda más que eso).`,
    },
    {
      id: 'o-grande', titulo: 'Notación O grande',
      texto: r`~O(f(n))~ describe el orden de crecimiento quedándose con el término que domina y sin constantes: ~3n² + 5n + 2~ es ~O(n²)~, porque para ~n~ grande el ~n²~ se come al resto.

| Orden | Nombre | Ejemplo | n = 1000 |
|---|---|---|---|
| ~O(1)~ | constante | acceder a ~v[i]~, la fórmula de Gauss | 1 |
| ~O(log n)~ | logarítmico | búsqueda binaria | ≈ 10 |
| ~O(n)~ | lineal | búsqueda secuencial, sumar un vector | 1000 |
| ~O(n log n)~ | | ordenamientos rápidos (*quicksort*, *mergesort*, el ~sort~ de Python) | ≈ 10 000 |
| ~O(n²)~ | cuadrático | selección, burbuja, inserción | 1 000 000 |
| ~O(2ⁿ)~ | exponencial | Fibonacci recursivo | inabordable |

Un algoritmo ~O(n²)~ con 1000 datos hace un millón de operaciones; con un millón de datos, un billón. Uno ~O(n log n)~ con un millón de datos hace unos 20 millones.`,
    },
    {
      id: 'reglas', titulo: 'Reglas para calcular el orden',
      texto: r`- Instrucciones simples (asignar, comparar, una cuenta): ~O(1)~.
- **Secuencia**: se queda el mayor. ~O(n)~ seguido de ~O(n²)~ es ~O(n²)~.
- **Condicional**: el peor de sus ramas.
- **Ciclo**: cantidad de vueltas × costo del cuerpo. Un ~for~ de n vueltas con cuerpo ~O(1)~ es ~O(n)~; dos anidados de n, ~O(n²)~.
- **Ciclo que divide**: si la variable se divide por 2 en cada vuelta (~while n > 0: n //= 2~), da ~log₂ n~ vueltas: ~O(log n)~.

En los ciclos anidados donde el interno depende del externo (~for j in range(i)~), las vueltas suman ~0 + 1 + … + (n − 1) = n(n − 1)/2~, que sigue siendo ~O(n²)~.`,
    },
  ],
  ejercicios: [
    {
      id: 'e1', fuente: 'Ficha 15', lab: 'carrera-de-complejidad',
      enunciado: r`¿De qué orden es cada fragmento?
a) ~for i in range(n): for j in range(10): x += 1~
b) ~i = n~ / ~while i > 1: i = i // 2~
c) ~for i in range(n): for j in range(i, n): x += 1~`,
      pasos: [
        r`a) El interno da 10 vueltas fijas: 10n → ~O(n)~.`,
        r`b) Se divide por 2 cada vuelta → ~O(log n)~.`,
        r`c) n + (n − 1) + … + 1 = n(n + 1)/2 → ~O(n²)~.`,
      ],
    },
    {
      id: 'e2', fuente: 'Ficha 15', lab: 'carrera-de-complejidad',
      enunciado: r`Un algoritmo ~O(n²)~ tarda 2 segundos con 10 000 datos. ¿Cuánto tarda, aproximadamente, con 30 000?`,
      pasos: [
        r`Los datos se triplican; el tiempo crece con el cuadrado: 3² = 9 veces más.`,
      ],
      respuesta: r`Unos 18 segundos.`,
    },
    {
      id: 'e3', fuente: 'Ficha 15',
      enunciado: r`Compará en el peor caso la búsqueda secuencial y la binaria con un millón de elementos.`,
      pasos: [
        r`Secuencial: un millón de comparaciones, ~O(n)~.`,
        r`Binaria: ~log₂(1 000 000)~ ≈ 20 comparaciones, ~O(log n)~. Pero exige el vector ordenado, y ordenarlo cuesta ~O(n log n)~: conviene si se va a buscar muchas veces.`,
      ],
    },
    {
      id: 'e4', fuente: 'Ficha 15',
      enunciado: r`Sumar los números de 1 a n con un ciclo o con ~n·(n + 1)/2~: ¿qué orden tiene cada uno?`,
      pasos: [
        r`El ciclo: ~O(n)~. La fórmula: ~O(1)~, tarda lo mismo con n = 10 que con n = 10⁹.`,
      ],
    },
    {
      id: 'e5', fuente: 'Ficha 15',
      enunciado: r`¿Por qué se descartan las constantes? ¿No es mejor un algoritmo de ~2n~ operaciones que uno de ~5n~?`,
      pasos: [
        r`Para n chicos sí; pero los dos crecen igual (duplicar n duplica el tiempo). Las constantes dependen de la máquina y del lenguaje.`,
        r`Lo que cambia la historia es el **orden**: ningún ~5n~ pierde contra ~n²~ cuando n es grande.`,
      ],
    },
  ],
  preguntas: [
    { id: 'm17-q1', p: r`¿Qué orden tiene ~5n² + 100n + 3~?`, opciones: ['O(n)', 'O(n²)', 'O(5n²)', 'O(100n)'], ok: 1, por: r`Domina el término de mayor grado y se descartan las constantes.` },
    { id: 'm17-q2', p: r`¿Qué orden tiene la búsqueda binaria?`, opciones: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], ok: 1, por: r`Cada comparación descarta la mitad.` },
    { id: 'm17-q3', p: r`¿Por qué se suele analizar el peor caso?`, opciones: ['Porque es el caso que más se repite en la práctica con datos reales', 'Porque garantiza un límite: nunca tarda más', 'Porque es el más fácil', 'Porque el mejor caso no existe'], ok: 1, por: r`Es una cota segura para cualquier entrada.` },
    { id: 'm17-q4', p: r`Dos for anidados de n vueltas cada uno, con un cuerpo O(1), son…`, opciones: ['O(n)', 'O(2n)', 'O(n²)', 'O(log n)'], ok: 2, por: r`n vueltas × n vueltas.` },
    { id: 'm17-q5', p: r`¿Qué orden tiene acceder a ~v[500]~ en un arreglo?`, opciones: ['O(1)', 'O(500)', 'O(n)', 'O(log n)'], ok: 0, por: r`El acceso por índice es directo, sin recorrer.` },
    { id: 'm17-q6', p: r`Si un algoritmo O(n) tarda 1 s con n = 1000, con n = 4000 tarda unos…`, opciones: ['1 s', '4 s', '16 s', '2 s'], ok: 1, por: r`Lineal: los datos se multiplican por 4, el tiempo también.` },
  ],
};
