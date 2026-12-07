const r = String.raw;

export default {
  intro: r`Una **cadena** es una secuencia de caracteres: un nombre, una patente, una frase. En Python es el tipo ~str~, con muchos métodos ya hechos; en C es un arreglo de ~char~ terminado en ~'\0'~, que se maneja con las funciones de ~string.h~. Figura en el temario del segundo parcial y aparece en casi todos los ejercicios de registros y archivos (descripciones, matrículas, destinos).`,
  aviso: 'Las fichas recopiladas no traen una ficha propia de cadenas: este módulo cubre lo que se usa en los parciales.',
  teoria: [
    {
      id: 'str', titulo: 'Cadenas en Python',
      texto: r`~~~python
s = 'Algoritmos'
print(len(s))       # 10
print(s[0], s[-1])  # A s
print(s + ' y datos')
print('go' in s)    # True
for letra in s:
    print(letra)
~~~

Las cadenas son **inmutables**: ~s[0] = 'a'~ da error. Para "cambiar" una cadena se arma otra nueva.

Se comparan con ~==~, ~<~, ~>~ en **orden lexicográfico** (de diccionario, según el código de cada carácter): ~'Ana' < 'Beto'~ es ~True~, pero ojo, ~'beto' < 'Ana'~ es ~False~ porque las mayúsculas tienen códigos menores que las minúsculas.`,
    },
    {
      id: 'rebanadas', titulo: 'Índices y rebanadas',
      texto: r`Una **rebanada** (*slice*) ~s[desde:hasta:paso]~ extrae una parte, con la misma lógica que ~range~: el **hasta no se incluye**.

| Expresión | Con ~s = 'Algoritmos'~ |
|---|---|
| ~s[0:4]~ | ~'Algo'~ |
| ~s[4:]~ | ~'ritmos'~ (hasta el final) |
| ~s[:3]~ | ~'Alg'~ (desde el principio) |
| ~s[-3:]~ | ~'mos'~ (los tres últimos) |
| ~s[::2]~ | ~'Agrto'~ (de a dos) |
| ~s[::-1]~ | ~'somtiroglA'~ (al revés) |

Las rebanadas también funcionan con listas.`,
    },
    {
      id: 'metodos', titulo: 'Métodos de str más usados',
      texto: r`| Método | Qué hace | Ejemplo |
|---|---|---|
| ~upper()~, ~lower()~ | mayúsculas, minúsculas | ~'Ana'.upper()~ → ~'ANA'~ |
| ~strip()~ | saca espacios y saltos de línea de los extremos | ~' hola\n'.strip()~ → ~'hola'~ |
| ~split(sep)~ | parte en una lista | ~'a;b;c'.split(';')~ → ~['a', 'b', 'c']~ |
| ~join(lista)~ | une una lista con un separador | ~'-'.join(['a', 'b'])~ → ~'a-b'~ |
| ~find(sub)~ | posición de la primera aparición, o −1 | ~'banana'.find('na')~ → ~2~ |
| ~count(sub)~ | cuántas veces aparece | ~'banana'.count('a')~ → ~3~ |
| ~replace(a, b)~ | reemplaza | ~'2,5'.replace(',', '.')~ → ~'2.5'~ |
| ~startswith(p)~ | ¿empieza con…? | ~'AE405'.startswith('AE')~ |
| ~isdigit()~ | ¿son todos dígitos? | ~'2024'.isdigit()~ |

Como las cadenas son inmutables, todos devuelven una cadena **nueva**: ~s.upper()~ no cambia ~s~; hay que asignar ~s = s.upper()~.`,
    },
    {
      id: 'c', titulo: 'Cadenas en C',
      texto: r`En C una cadena es un arreglo de ~char~ que termina con el carácter nulo ~'\0'~. ~char nombre[20]~ guarda hasta 19 letras más el ~'\0'~.

~~~c
#include <stdio.h>
#include <string.h>

int main() {
    char a[30] = "Hola";
    char b[30];
    strcpy(b, a);              /* b = a  (con = no se puede) */
    strcat(b, " mundo");       /* b = b + " mundo" */
    printf("%s %d\n", b, (int) strlen(b));   /* Hola mundo 10 */
    if (strcmp(a, "Hola") == 0) {            /* comparar: 0 si son iguales */
        printf("Iguales\n");
    }
    return 0;
}
~~~

| Python | C (~string.h~) |
|---|---|
| ~len(s)~ | ~strlen(s)~ |
| ~b = a~ | ~strcpy(b, a)~ |
| ~a + b~ | ~strcat(a, b)~ (a debe tener lugar) |
| ~a == b~, ~a < b~ | ~strcmp(a, b) == 0~, ~strcmp(a, b) < 0~ |

**Leer** una cadena: ~scanf("%s", s)~ corta en el primer espacio. Para leer una línea entera (un apellido y nombre, una frase) se usa ~fgets(s, tamaño, stdin)~, que guarda también el ~'\n'~ final; se saca con ~s[strcspn(s, "\n")] = '\0';~.

> ~if (a == b)~ entre cadenas compila, pero compara **direcciones**, no contenido. Siempre ~strcmp~.`,
    },
  ],
  ejercicios: [
    {
      id: 'e1', fuente: 'Segundo parcial 2018', lab: 'rebanadas',
      enunciado: r`Dada una lista de frases, mostrá la más larga y su tamaño.`,
      pasos: [
        r`~~~python
def mas_larga(frases):
    pos = 0
    for i in range(1, len(frases)):
        if len(frases[i]) > len(frases[pos]):
            pos = i
    return pos

p = mas_larga(frases)
print(frases[p], len(frases[p]))
~~~
~~~c
int mas_larga(char frases[][101], int n) {
    int i, pos = 0;
    for (i = 1; i < n; i++) {
        if (strlen(frases[i]) > strlen(frases[pos])) {
            pos = i;
        }
    }
    return pos;
}
~~~`,
        r`En C, un vector de frases es una matriz de ~char~: cada fila es una cadena.`,
      ],
    },
    {
      id: 'e2', fuente: 'Cadenas', lab: 'rebanadas',
      enunciado: r`¿Es palíndromo? (se lee igual al derecho y al revés, sin contar espacios ni mayúsculas).`,
      pasos: [
        r`Normalizar: ~t = s.replace(' ', '').lower()~.`,
        r`Comparar con la rebanada invertida: ~t == t[::-1]~.`,
        r`En C: dos índices, uno desde cada punta, avanzando hacia el medio mientras los caracteres coincidan.`,
      ],
      respuesta: r`'Anita lava la tina' es palíndromo.`,
    },
    {
      id: 'e3', fuente: 'Cadenas',
      enunciado: r`Contá las palabras de una frase.`,
      pasos: [
        r`En Python: ~len(frase.split())~ (sin argumento, ~split~ corta por cualquier cantidad de espacios).`,
        r`En C: recorrer y contar cada vez que un carácter no es espacio y el anterior sí (o es el primero).`,
      ],
    },
    {
      id: 'e4', fuente: 'Segundo parcial 2023',
      enunciado: r`La baja lógica se hace "pasando como parámetro la matrícula del vehículo". ¿Cómo se compara la matrícula leída con la de cada registro?`,
      pasos: [
        r`Python: ~if reg.matricula == matricula:~.`,
        r`C: ~if (strcmp(reg.matricula, matricula) == 0)~. Con ~==~ compararía direcciones y nunca encontraría nada.`,
      ],
    },
    {
      id: 'e5', fuente: 'Cadenas', lab: 'rebanadas',
      enunciado: r`Con ~s = 'UTN-FRT-2026'~: a) ~s[4:7]~ b) ~s[-4:]~ c) ~s.split('-')~ d) ~s.find('FRT')~`,
      pasos: [
        r`a) ~'FRT'~ b) ~'2026'~ c) ~['UTN', 'FRT', '2026']~ d) ~4~.`,
      ],
    },
  ],
  preguntas: [
    { id: 'm12-q1', p: r`¿Qué da ~'programa'[2:5]~?`, opciones: ["'rog'", "'ogr'", "'ogra'", "'rogr'"], ok: 1, por: r`Índices 2, 3 y 4: o, g, r. El 5 no se incluye.` },
    { id: 'm12-q2', p: r`¿Qué pasa con ~s = 'hola'; s[0] = 'H'~?`, opciones: ["s queda 'Hola'", 'Error: las cadenas son inmutables', "s queda 'Hhola'", 'No hace nada'], ok: 1, por: r`~str~ es inmutable. Se arma otra: ~s = 'H' + s[1:]~.` },
    { id: 'm12-q3', p: r`En C, ¿cómo se comparan dos cadenas?`, opciones: ['a == b', 'strcmp(a, b) == 0', 'strcpy(a, b)', 'a.equals(b)'], ok: 1, por: r`~strcmp~ devuelve 0 si son iguales, negativo si la primera va antes, positivo si va después.` },
    { id: 'm12-q4', p: r`¿Cuántos caracteres útiles caben en ~char nombre[10]~?`, opciones: ['10', '9', '11', '8'], ok: 1, por: r`Uno se reserva para el ~'\0'~ final.` },
    { id: 'm12-q5', p: r`¿Qué devuelve ~'banana'.find('x')~?`, opciones: ['0', 'None', '-1', 'Error'], ok: 2, por: r`~find~ devuelve −1 si no la encuentra (~index~, en cambio, da error).` },
    { id: 'm12-q6', p: r`¿Por qué ~scanf("%s", s)~ no sirve para leer "Juan Pérez"?`, opciones: ['Porque tiene tilde', 'Porque corta en el primer espacio', 'Porque a la cadena le falta el & delante para que scanf la pueda guardar', 'Sí sirve'], ok: 1, por: r`~%s~ lee hasta un espacio: guarda solo "Juan". Para la línea entera, ~fgets~.` },
    { id: 'm12-q7', p: r`¿Es verdadero ~'Zeta' < 'auto'~ en Python?`, opciones: ['Sí, las mayúsculas tienen códigos menores', 'No, porque la Z va después de la a en el abecedario', 'Da error', 'Depende del idioma'], ok: 0, por: r`Se comparan códigos: ~'Z'~ es 90 y ~'a'~ es 97.` },
  ],
};
