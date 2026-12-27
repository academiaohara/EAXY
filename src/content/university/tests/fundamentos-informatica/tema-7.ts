import { renglones, xl } from "@/components/lesson/notebook/uni-inf/tema7";
import type { TestQuestion } from "../types";

const r = String.raw;

/** Tema 7. Hoja de cálculo: referencias, porcentajes, SI, formato condicional, CONTAR.SI, menores y gráficos. */
export const TEMA_7: TestQuestion[] = [
  {
    id: "i7-copiar",
    lesson: "referencias",
    q: "En D2 está escrita la fórmula =B2*C2. ¿Qué fórmula queda al copiarla en D5?",
    options: ["=B2*C2", "=E2*F2", "=B5*C5", "=B5*C2"],
    answer: 2,
    steps: [
      { say: "De D2 a D5 se bajan tres filas y no se cambia de columna:", tex: renglones("filas: +3; columnas: 0") },
      { say: "Las dos referencias son relativas y se mueven lo mismo:", tex: renglones("B2: B5", "C2: C5") },
    ],
  },
  {
    id: "i7-dolar",
    lesson: "referencias",
    q: "El tipo de IVA está en B6. ¿Cómo hay que escribirlo en C2 para poder copiar la fórmula hacia abajo?",
    options: [xl("B6"), xl("B$6"), xl("$B6"), xl("(B6)")],
    answer: 1,
    steps: [
      { say: "Al copiar hacia abajo cambian los números de fila:", tex: renglones("B6; B7; B8") },
      { say: "El dólar fija lo que tiene justo detrás, así que va delante del número:", tex: renglones("B$6; B$6; B$6") },
    ],
  },
  {
    id: "i7-mixta",
    lesson: "referencias",
    q: `En B2 está la fórmula ${xl("=$A2*B$1")}. ¿Qué queda al copiarla en C3?`,
    options: [xl("=$A3*C$1"), xl("=$B3*C$2"), xl("=$A2*B$1"), xl("=$A3*B$1")],
    answer: 0,
    steps: [
      { say: "De B2 a C3 se baja una fila y se va una columna a la derecha:", tex: renglones("fila: +1; columna: +1") },
      { say: "En la primera referencia solo se puede mover la fila:", tex: renglones("$A2: $A3") },
      { say: "En la segunda, solo la columna:", tex: renglones("B$1: C$1") },
    ],
  },
  {
    id: "i7-igual",
    lesson: "referencias",
    q: "En una celda se escribe B2*C2, sin nada delante. ¿Qué se ve?",
    options: ["El resultado de la multiplicación", "Un cero", "Un error", "El texto B2*C2"],
    answer: 3,
    steps: [
      { say: "La hoja solo calcula lo que empieza por el signo igual:", tex: renglones("=B2*C2") },
      { say: "Lo demás, si no es un número, lo guarda como texto:", tex: renglones("B2*C2: texto") },
    ],
  },
  {
    id: "i7-suma",
    lesson: "sumas-y-porcentajes",
    q: "¿Cuántas celdas suma la fórmula =SUMA(B2;B5)?",
    options: ["4", "2", "3", "7"],
    answer: 1,
    steps: [
      { say: "El punto y coma separa datos sueltos:", tex: renglones("B2 y B5") },
      { say: "Para sumar también las de en medio harían falta los dos puntos:", tex: renglones("B2:B5: B2, B3, B4 y B5") },
    ],
  },
  {
    id: "i7-porcentaje",
    lesson: "sumas-y-porcentajes",
    q: "B2 vale 900 y el total, B6, vale 3600. En C2 está =B2/B6, con formato de porcentaje y dos decimales. ¿Qué se ve?",
    options: ["0,25 %", "4,00 %", "2500,00 %", "25,00 %"],
    answer: 3,
    steps: [
      { say: "Se divide la parte entre el total:", tex: r`\dfrac{900}{3600} = 0{,}25` },
      { say: "El formato de porcentaje multiplica por 100 y añade el signo:", tex: r`0{,}25 \cdot 100 = 25` },
    ],
  },
  {
    id: "i7-div0",
    lesson: "sumas-y-porcentajes",
    q: "En C2 se escribe =B2/B6, donde B6 es el total y no hay nada debajo. Al copiarla, C3 da #¡DIV/0!. ¿Por qué?",
    options: ["Porque divide entre B7, que está vacía", "Porque B3 es demasiado pequeño", "Porque falta el formato de porcentaje", "Porque un total no se puede dividir"],
    answer: 0,
    steps: [
      { say: "La fórmula que ha quedado en C3 es:", tex: renglones("=B3/B7") },
      { say: "Una celda vacía cuenta como cero en una división:", tex: renglones("B3/0: #¡DIV/0!") },
    ],
  },
  {
    id: "i7-visible",
    lesson: "sumas-y-porcentajes",
    q: "A1 contiene =1/3 con formato de dos decimales, y se ve 0,33. En A2 se escribe =A1*3, también con dos decimales. ¿Qué se ve en A2?",
    options: ["0,99", "0,33", "1,00", "1,33"],
    answer: 2,
    steps: [
      { say: "El formato no cambia el valor guardado en A1:", tex: renglones("A1: 0,333333...") },
      { say: "La cuenta se hace con ese valor, no con lo que se ve:", tex: r`\dfrac{1}{3} \cdot 3 = 1` },
    ],
  },
  {
    id: "i7-al-menos",
    lesson: "si-y-formato-condicional",
    q: "B2 es el número de hombres y C2, el de mujeres. ¿Qué condición dice que los hombres son al menos el doble que las mujeres?",
    options: ["B2>2*C2", "2*B2>=C2", "B2>=2*C2", "B2<=2*C2"],
    answer: 2,
    steps: [
      { say: "«El doble que las mujeres» es:", tex: renglones("2*C2") },
      { say: "«Al menos» admite que sean iguales:", tex: renglones("B2>=2*C2") },
    ],
  },
  {
    id: "i7-redondeado",
    lesson: "si-y-formato-condicional",
    q: 'B2 vale 4,9, pero su formato no muestra decimales y se ve un 5. ¿Qué da =SI(B2>=5;"Apto";"No apto")?',
    options: ["No apto", "Apto", "FALSO", "Un error"],
    answer: 0,
    steps: [
      { say: "La condición mira el valor, no el formato:", tex: renglones("4,9>=5: no se cumple") },
      { say: "Cuando no se cumple, la función da su tercera parte:", tex: renglones('SI(condición; "Apto"; "No apto")') },
    ],
  },
  {
    id: "i7-comillas",
    lesson: "si-y-formato-condicional",
    q: "¿Qué fórmula escribe SÍ cuando B2 es mayor que 10 y NO en otro caso?",
    options: ["=SI(B2>10;SÍ;NO)", '=SI("B2>10";"SÍ";"NO")', '=SI(B2>10:"SÍ":"NO")', '=SI(B2>10;"SÍ";"NO")'],
    answer: 3,
    steps: [
      { say: "La condición se calcula, así que no lleva comillas:", tex: renglones("B2>10") },
      { say: "Los textos que se escriben sí las llevan:", tex: renglones('"SÍ"; "NO"') },
      { say: "Las tres partes se separan con punto y coma:", tex: renglones("SI(...;...;...)") },
    ],
  },
  {
    id: "i7-regla",
    lesson: "si-y-formato-condicional",
    q: "Una regla de formato condicional pone en rojo las celdas con SÍ. Cambia un dato y una celda pasa de SÍ a NO. ¿Qué ocurre con su color?",
    options: ["Sigue en rojo hasta que se borra la regla", "Deja de estar en rojo sin hacer nada", "Hay que volver a crear la regla", "Toda la columna pierde el color"],
    answer: 1,
    steps: [
      { say: "La regla se comprueba cada vez que cambia la hoja:", tex: renglones("¿es igual a SÍ?") },
      { say: "Esa celda ya no la cumple y las demás no han cambiado:", tex: renglones("NO: sin color") },
    ],
  },
  {
    id: "i7-contar",
    lesson: "contar-y-menores",
    q: 'En B2:B6 están los valores 4; 5; 7; 5 y 9. ¿Qué da =CONTAR.SI(B2:B6;">5")?',
    options: ["2", "4", "16", "5"],
    answer: 0,
    steps: [
      { say: "El criterio pide los mayores que 5, sin incluir el 5:", tex: renglones("7; 9") },
      { say: "La función dice cuántos hay, no cuánto suman:", tex: renglones("2 celdas") },
    ],
  },
  {
    id: "i7-contar-texto",
    lesson: "contar-y-menores",
    q: "¿Qué fórmula cuenta los SÍ que hay en E2:E20?",
    options: ["=CONTAR(E2:E20)", '=CONTAR.SI("SÍ";E2:E20)', "=SUMA(E2:E20)", '=CONTAR.SI(E2:E20;"SÍ")'],
    answer: 3,
    steps: [
      { say: "Hay que contar solo las celdas que cumplen algo:", tex: renglones("CONTAR.SI") },
      { say: "Primero se dice dónde se busca y después, qué:", tex: renglones('E2:E20; "SÍ"') },
    ],
  },
  {
    id: "i7-kesimo",
    lesson: "contar-y-menores",
    q: "En B2:B5 están los valores 12; 8; 15 y 9. ¿Qué da =K.ESIMO.MENOR(B2:B5;2)?",
    options: ["8", "9", "12", "2"],
    answer: 1,
    steps: [
      { say: "Se ordenan de menor a mayor:", tex: renglones("8; 9; 12; 15") },
      { say: "El 2 pide el que está en segundo lugar:", tex: renglones("1.º: 8", "2.º: 9") },
    ],
  },
  {
    id: "i7-vacio",
    lesson: "contar-y-menores",
    q: "En una columna solo deben verse algunos valores. ¿Qué se pone en la última parte de SI para que en las demás filas no se vea nada?",
    options: ["0", '"0"', '""', "La palabra nada"],
    answer: 2,
    steps: [
      { say: "La función siempre da algo, así que hay que darle un texto:", tex: renglones('"texto"') },
      { say: "Si entre las comillas no hay nada, el texto está vacío:", tex: renglones('""') },
    ],
  },
  {
    id: "i7-nombre",
    lesson: "contar-y-menores",
    q: "En C2 está =MIN(GradosCIT), donde GradosCIT es el nombre de un rango. Se copia en C3. ¿Qué queda?",
    options: ["=MIN(GradosCIT), con las mismas celdas", "=MIN(GradosCIT), con el rango una fila más abajo", "Un error, porque el nombre ya se ha usado", "=MIN(GradosCIT2)"],
    answer: 0,
    steps: [
      { say: "Un nombre señala unas celdas concretas:", tex: renglones("GradosCIT: B3:B9") },
      { say: "Al copiar solo se mueven las referencias relativas, y un nombre no lo es:", tex: renglones("C3: =MIN(GradosCIT)") },
    ],
  },
  {
    id: "i7-series",
    lesson: "graficos",
    q: "Se selecciona A1:C4: en la columna A hay tres ciudades; en B, los días de sol; en C, los de lluvia; en la fila 1, los títulos. ¿Cuántas series tiene el gráfico de columnas?",
    options: ["3", "4", "6", "2"],
    answer: 3,
    steps: [
      { say: "Cada columna de números es una serie:", tex: renglones("Sol; Lluvia") },
      { say: "La columna A da los nombres del eje X, y no es una serie:", tex: renglones("3 ciudades: 3 categorías") },
    ],
  },
  {
    id: "i7-serie1",
    lesson: "graficos",
    q: "La leyenda de un gráfico dice Serie1 y Serie2. ¿Qué ha faltado al seleccionar los datos?",
    options: ["La columna de los totales", "La fila de títulos de las columnas", "La tecla Ctrl", "El título del gráfico"],
    answer: 1,
    steps: [
      { say: "La leyenda usa el título de cada columna:", tex: renglones("Hombres; Mujeres") },
      { say: "Si no está en la selección, el programa pone un nombre provisional:", tex: renglones("Serie1; Serie2") },
    ],
  },
  {
    id: "i7-total",
    lesson: "graficos",
    q: "Un gráfico compara tres ramas y, por error, se ha incluido también la fila con la suma de las tres. ¿Qué se nota en el dibujo?",
    options: ["La leyenda desaparece", "Las tres ramas suman 100 %", "Las columnas de las ramas quedan pequeñas al lado de la del total", "El eje Y empieza en el total"],
    answer: 2,
    steps: [
      { say: "La suma es mayor que cada rama:", tex: renglones("8600; 9100; 18700", "suma: 36400") },
      { say: "El eje tiene que llegar hasta ella, y las demás ocupan menos alto:", tex: renglones("máximo: 40000") },
    ],
  },
];
