"use client";

import { CAL } from "../../uni-calc/dibujo";
import type { Formato, HojaCalc } from "../../uni-inf/formulas";
import { Columnas, Excel, vista, type Marca } from "../../uni-inf/hoja";
import { grafico5, renglones, tablaXl, xl } from "../../uni-inf/tema7";
import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec, type ExerciseStep } from "../ExerciseSheet";

/**
 * University; Fundamentos de Informática; Tema 7 Hoja de cálculo: ejercicios agrupados por tipo. Los que llevan `source`
 * son los cinco apartados de una prueba de laboratorio real, sin decir de dónde; sus datos no se conocen, así que se
 * resuelven con las celdas. Los demás son propios. Dudas en `src/lib/tutor/dudas/uni-inf7.ts`.
 */

const s = (tex: string, say: string): ExerciseStep => ({ tex, say });
/** Paso con la hoja al lado, ya rellena. */
const con = (tex: string, say: string): ExerciseStep => ({ tex, say, fig: { from: 0 } });

const REFS = "Fórmulas y referencias";
const SUMAS = "Sumas, porcentajes y decimales";
const COND = "Condiciones y formato condicional";
const CONTAR = "Contar y buscar los menores";
const GRAF = "Gráficos";
const LAB = "Examen de laboratorio";

export const EXERCISES: ExerciseSpec[] = [
  // ── Fórmulas y referencias ──────────────────────────────────────────────
  {
    title: "¿Qué queda al copiar?",
    level: "basico",
    lesson: 1,
    kind: REFS,
    statement: "En la celda D2 está escrita la fórmula =B2*C2. Escribe la fórmula que queda al copiarla: a) en D3; b) en D6; c) en E2.",
    steps: [
      s(renglones("D3: =B3*C3"), "a) Bajamos una fila: los dos números suben 1."),
      s(renglones("D6: =B6*C6"), "b) Bajamos cuatro filas: los dos números suben 4."),
      s(renglones("E2: =C2*D2"), "c) Vamos una columna a la derecha: las dos letras avanzan una, y las filas no cambian."),
    ],
    answer: "a) =B3*C3; b) =B6*C6; c) =C2*D2",
  },
  {
    title: "La comisión que sale a cero",
    level: "medio",
    lesson: 1,
    kind: REFS,
    datos: true,
    statement: "Cada vendedor cobra una comisión sobre sus ventas, y el tipo está en B6. En C2 se ha escrito =B2*B6 y se ha copiado hasta C4. C2 sale bien, pero C3 y C4 salen a 0. ¿Qué ha pasado? Corrige la fórmula y calcula las tres comisiones.",
    steps: [
      s(renglones("C3: =B3*B7", "C4: =B4*B8"), "Leemos las copias: el tipo se busca en B7 y en B8, que están vacías."),
      s(renglones("C2: =B2*$B$6"), "Fijamos la celda común. Las ventas se quedan relativas, porque cada fila tiene las suyas."),
      con(renglones("C2: 2000*0,05 = 100", "C3: 3500*0,05 = 175", "C4: 1200*0,05 = 60"), "Copiamos la fórmula corregida y comprobamos las tres filas."),
    ],
    answer: "Falta fijar B6: con =B2*$B$6 salen 100, 175 y 60",
  },
  {
    title: "Una tabla entera con una sola fórmula",
    level: "reto",
    lesson: 1,
    kind: REFS,
    datos: true,
    statement: "En A2:A4 están las horas de tres trabajos, y en B1:C1, dos tarifas por hora. Escribe en B2 una fórmula que, copiada a toda la zona B2:C4, dé el coste de cada trabajo con cada tarifa.",
    steps: [
      s(renglones("B2: =A2*B1"), "Escribimos la primera casilla: horas por tarifa."),
      s(renglones("al bajar: B1 no debe bajar", "=A2*B$1"), "Pensamos en la copia hacia abajo: la tarifa está siempre en la fila 1, así que fijamos esa fila."),
      s(renglones("a la derecha: A2 no debe moverse", "=$A2*B$1"), "Pensamos en la copia hacia la derecha: las horas están siempre en la columna A, así que fijamos esa columna."),
      con(renglones("C4: =$A4*C$1", "5*15 = 75"), "Comprobamos la casilla más lejana: usa las horas de su fila y la tarifa de su columna."),
    ],
    answer: "=$A2*B$1",
  },
  // ── Sumas, porcentajes y decimales ──────────────────────────────────────
  {
    title: "Total de tres apartados y su porcentaje",
    level: "basico",
    lesson: 2,
    kind: SUMAS,
    source: LAB,
    statement: "En la columna B de una hoja está el total de estudiantes de cada grado y de cada apartado. Rellena la celda M9 con el número total de estudiantes de los grados científico-técnicos (CIT), que son los apartados 05 (celda B56), 06 (celda B69) y 07 (celda B72), y la celda M10 con el porcentaje que ese total representa frente al total de estudiantes de todos los grados (celda B8). Todos los valores se calculan con fórmulas y, si hay decimales, se ven dos.",
    steps: [
      s(renglones("M9: =SUMA(B56;B69;B72)"), "Sumamos los tres apartados. Son celdas sueltas: las separamos con punto y coma."),
      s(renglones("M9: número; 0 decimales"), "Dejamos M9 sin decimales, porque cuenta personas."),
      s(renglones("M10: =M9/B8"), "Dividimos la parte entre el total. Usamos M9, que ya está calculada."),
      s(renglones("M10: porcentaje; 2 decimales"), "Le damos a M10 formato de porcentaje, sin multiplicar por 100."),
    ],
    answer: "M9: =SUMA(B56;B69;B72); M10: =M9/B8, en porcentaje con 2 decimales",
  },
  {
    title: "Un porcentaje mayor que 100",
    level: "medio",
    lesson: 2,
    kind: SUMAS,
    datos: true,
    statement: "Se quiere saber qué porcentaje de los alumnos estudia en la rama TÉCNICA. Se ha escrito =SUMA(B2:B4)/B7 y sale 120,00 %. Las filas en mayúsculas son subtotales. ¿Qué falla? Corrígelo.",
    steps: [
      s(renglones("600 + 350 + 250 = 1200"), "Hacemos la suma: entran el subtotal y también los dos grados que ya incluye."),
      s(renglones("1200/1000 = 120 %"), "Vemos el error: cada alumno de la rama se ha contado dos veces."),
      con(renglones("=B2/B7", "600/1000 = 60 %"), "Usamos solo el subtotal. También valdría =SUMA(B3:B4)/B7."),
    ],
    answer: "Se cuenta dos veces cada alumno; con =B2/B7 sale 60,00 %",
  },
  {
    title: "Dos decimales que no cuadran",
    level: "reto",
    lesson: 2,
    kind: SUMAS,
    datos: true,
    statement: "En B2 y B3 hay dos recargos de 0,335 €. En B4 se ha escrito =B2+B3. Las tres celdas tienen formato de dos decimales, y se ve 0,34 más 0,34 igual a 0,67. ¿Está mal la hoja? ¿Qué fórmula haría que el total cuadre con lo que se ve?",
    steps: [
      s(renglones("0,335 + 0,335 = 0,67"), "Sumamos lo que valen las celdas, no lo que se ve: el resultado es correcto."),
      s(renglones("0,335 se ve 0,34"), "Miramos el formato: solo cambia lo que se escribe en pantalla."),
      s(renglones("=REDONDEAR(B2;2)+REDONDEAR(B3;2)"), "Si el total tiene que cuadrar, redondeamos de verdad cada recargo antes de sumar."),
      s(renglones("0,34 + 0,34 = 0,68"), "Con esa fórmula sumamos los valores ya redondeados."),
    ],
    answer: "No está mal: suma los valores exactos; redondeando antes sale 0,68",
  },
  // ── Condiciones y formato condicional ───────────────────────────────────
  {
    title: "SÍ, NO y una regla en rojo",
    level: "basico",
    lesson: 3,
    kind: COND,
    source: LAB,
    statement: "En la columna C de una hoja está el número de hombres de cada grado y en la D, el de mujeres. El primer grado está en la fila 57. Pon en la columna E un SÍ o un NO según que en esa fila el número de hombres sea mayor o igual que el doble del número de mujeres. Después, con Formato condicional; Reglas para resaltar celdas, construye una regla que coloree de rojo las celdas con SÍ.",
    steps: [
      s(renglones("C57>=2*D57"), "Traducimos la condición en la primera fila: el 2 multiplica a las mujeres."),
      s(renglones('E57: =SI(C57>=2*D57;"SÍ";"NO")'), "La metemos en la función SI, con los dos textos entre comillas."),
      s(renglones('E58: =SI(C58>=2*D58;"SÍ";"NO")'), "Copiamos hacia abajo. En las filas de los subtotales no la ponemos."),
      s(renglones("selección: solo las celdas con SÍ o NO"), "Seleccionamos el rango de la regla, sin el título de la columna."),
      s(renglones('es igual a: "SÍ"', "formato: relleno rojo"), "Elegimos «Es igual a…», escribimos SÍ y escogemos el rojo."),
    ],
    answer: '=SI(C57>=2*D57;"SÍ";"NO") y una regla «Es igual a SÍ» en rojo',
  },
  {
    title: "Apto, no apto o no presentado",
    level: "medio",
    lesson: 3,
    kind: COND,
    datos: true,
    statement: "En la columna B están las notas; la celda queda vacía si el alumno no se ha presentado. Escribe en C2 una fórmula que ponga NP si no hay nota, Apto si la nota es 5 o más y No apto en otro caso.",
    steps: [
      s(renglones("1) vacía: NP", "2) 5 o más: Apto", "3) si no: No apto"), "Ordenamos los casos. Son tres, y un SI solo tiene dos salidas: hacen falta dos."),
      s(renglones('=SI(B2="";"NP";...)'), "Preguntamos primero si la celda está vacía."),
      s(renglones('SI(B2>=5;"Apto";"No apto")'), "En el sitio del «si no» ponemos otro SI, que separa los otros dos casos."),
      con(renglones('=SI(B2="";"NP";', '  SI(B2>=5;"Apto";"No apto"))'), "Juntamos las dos partes y cerramos los dos paréntesis."),
    ],
    answer: '=SI(B2="";"NP";SI(B2>=5;"Apto";"No apto"))',
  },
  {
    title: "Descuento a partir de 10 unidades",
    level: "medio",
    lesson: 3,
    kind: COND,
    datos: true,
    statement: "Una tienda hace un 10 % de descuento a partir de 10 unidades. En B están las unidades y en C, el precio. Escribe en D2 el importe, con el descuento si corresponde.",
    steps: [
      s(renglones("B2>=10"), "Traducimos «a partir de 10»: el 10 también tiene descuento."),
      s(renglones("sin descuento: B2*C2", "con descuento: B2*C2*0,9"), "Escribimos las dos cuentas. Quitar un 10 % es quedarse con el 90 %."),
      con(renglones("=SI(B2>=10;B2*C2*0,9;B2*C2)", "12*5*0,9 = 54", "10*4*0,9 = 36", "3*8 = 24"), "Las metemos en SI, sin comillas porque no son textos, y comprobamos las tres filas."),
    ],
    answer: "=SI(B2>=10;B2*C2*0,9;B2*C2); salen 54, 36 y 24",
  },
  // ── Contar y buscar los menores ─────────────────────────────────────────
  {
    title: "¿Cuántos SÍ hay?",
    level: "basico",
    lesson: 4,
    kind: CONTAR,
    source: LAB,
    statement: "En la columna E, desde la fila 57 hasta la 90, hay un SÍ o un NO en cada grado, según que los hombres sean al menos el doble que las mujeres. Las filas de los subtotales están vacías. Rellena la celda M12 con el número de grados en los que se cumple, usando los valores SÍ y NO ya calculados.",
    steps: [
      s(renglones("dónde: E57:E90", 'qué: "SÍ"'), "Buscamos los dos datos de la función: en qué celdas miramos y qué contamos."),
      s(renglones('M12: =CONTAR.SI(E57:E90;"SÍ")'), "Escribimos la función. Las celdas vacías no son SÍ, así que no molestan."),
      s(renglones('=CONTAR.SI(E57:E90;"NO")'), "Comprobamos en una celda aparte: los SÍ y los NO deben sumar el número de grados."),
    ],
    answer: 'M12: =CONTAR.SI(E57:E90;"SÍ")',
  },
  {
    title: "Porcentaje de aprobados",
    level: "medio",
    lesson: 4,
    kind: CONTAR,
    datos: true,
    statement: "En B2:B6 están las notas de cinco alumnos. Calcula con una fórmula el porcentaje de aprobados (5 o más), con dos decimales.",
    steps: [
      s(renglones('=CONTAR.SI(B2:B6;">=5")', "aprobados: 3"), "Contamos los aprobados. La comparación va entera entre comillas."),
      s(renglones("=CONTAR(B2:B6)", "notas: 5"), "Contamos cuántas notas hay con CONTAR, que cuenta las celdas con números."),
      con(renglones('=CONTAR.SI(B2:B6;">=5")/CONTAR(B2:B6)', "3/5 = 60,00 %"), "Dividimos la parte entre el total y damos formato de porcentaje."),
    ],
    answer: "Aprueba el 60,00 %",
  },
  {
    title: "El mínimo y el siguiente, y nada más",
    level: "reto",
    lesson: 4,
    kind: CONTAR,
    source: LAB,
    statement: "En la columna B, desde la fila 56 hasta la 90, está el total de alumnos de los grados científico-técnicos. Las celdas B56, B69 y B72 son los subtotales de los tres apartados. Da el nombre GradosCIT al rango formado por los totales de cada grado, sin los subtotales. En la columna F, con una fórmula, consigue que solo se vean el mínimo de ese rango y el siguiente, cada uno en su fila. En las demás filas no se verá nada.",
    steps: [
      s(renglones("B57:B68", "B70:B71", "B73:B90"), "Seleccionamos los tres trozos que hay entre los subtotales. El segundo y el tercero los añadimos con la tecla Ctrl."),
      s(renglones("cuadro de nombres: GradosCIT"), "Escribimos el nombre a la izquierda de la barra de fórmulas y pulsamos Intro."),
      s(renglones("K.ESIMO.MENOR(GradosCIT;2)"), "Buscamos el valor límite: el segundo más pequeño."),
      s(renglones("F57: =SI(B57<=K.ESIMO.MENOR(GradosCIT;2);", '  B57;"")'), "Si el valor no pasa del límite, lo mostramos; si no, ponemos un texto vacío."),
      s(renglones("F58: =SI(B58<=K.ESIMO.MENOR(GradosCIT;2);", '  B58;"")'), "Copiamos hacia abajo: B57 pasa a B58 y el nombre no se mueve."),
    ],
    answer: 'F57: =SI(B57<=K.ESIMO.MENOR(GradosCIT;2);B57;"")',
  },
  {
    title: "Un empate en el precio más bajo",
    level: "reto",
    lesson: 4,
    kind: CONTAR,
    datos: true,
    statement: `En B2:B5 están los precios de cuatro tiendas. En C2 se escribe ${xl('=SI(B2<=K.ESIMO.MENOR(B$2:B$5;2);B2;"")')} y se copia hasta C5. ¿Qué se ve en la columna C? ¿Cómo se calcula el segundo precio distinto?`,
    steps: [
      s(renglones("18,5; 18,5; 19,9; 21"), "Ordenamos los precios: el más bajo está repetido."),
      s(renglones("K.ESIMO.MENOR(B$2:B$5;2) = 18,5"), "Buscamos el segundo puesto: lo ocupa el otro 18,5."),
      con(renglones("C3: 18,5", "C5: 18,5"), "Solo vemos las dos tiendas empatadas. El 19,9 no aparece."),
      s(renglones("=CONTAR.SI(B2:B5;MIN(B2:B5))", "repetidos: 2"), "Para el siguiente precio distinto, contamos cuántas veces sale el mínimo."),
      s(renglones("=K.ESIMO.MENOR(B2:B5;2+1)", "19,9"), "Pedimos el puesto que va detrás de los repetidos: el tercero."),
    ],
    answer: "Se ven los dos 18,5; el segundo precio distinto es 19,9",
  },
  // ── Gráficos ────────────────────────────────────────────────────────────
  {
    title: "¿Qué sale en la leyenda?",
    level: "basico",
    lesson: 5,
    kind: GRAF,
    datos: true,
    statement: "En la hoja hay tres ciudades y sus días de sol y de lluvia. Se selecciona B2:C4 y se inserta un gráfico de columnas agrupadas. ¿Cuántas series y categorías tiene? ¿Qué nombres salen? ¿Qué habría que seleccionar?",
    steps: [
      s(renglones("series: 2 (columnas B y C)", "categorías: 3 (filas 2, 3 y 4)"), "Contamos: cada columna de números es una serie y cada fila, una categoría."),
      s(renglones("leyenda: Serie1; Serie2", "eje X: 1; 2; 3"), "Miramos qué rótulos hemos seleccionado: ninguno. El programa pone los suyos."),
      s(renglones("A1:C4"), "Ampliamos la selección a la fila de títulos y a la columna de nombres."),
    ],
    answer: "2 series y 3 categorías, sin nombres; hay que seleccionar A1:C4",
  },
  {
    title: "Gráfico de columnas 3D según un modelo",
    level: "medio",
    lesson: 5,
    kind: GRAF,
    source: LAB,
    statement: "Inserta un gráfico de columnas 3D que compare el número total de hombres (columna C) y de mujeres (columna D) en los apartados 05, 06 y 07 (filas 56, 69 y 72), según un modelo impreso. Al insertarlo se seleccionarán los títulos de las columnas C y D. Deberá presentar: título descriptivo en negrita y de 12 puntos; área, planos y series con los colores del modelo; eje Y en negro, hasta 25000 y con marcas principales hacia el exterior; líneas de cuadrícula principales de 0,75 puntos, sólidas y en negro.",
    steps: [
      s(renglones("títulos de A, C y D", "A56; C56:D56", "A69; C69:D69", "A72; C72:D72"), "Seleccionamos con Ctrl los títulos y, de cada apartado, su nombre y sus dos números."),
      s(renglones("Insertar; Columna 3D agrupada"), "Insertamos el gráfico y comprobamos que hay dos series y tres grupos."),
      s(renglones("título: negrita; 12 puntos"), "Escribimos el título del modelo y le damos formato desde la pestaña Inicio."),
      s(renglones("eje Y: máximo 25000", "línea: negra", "marca principal: exterior"), "Abrimos Formato del eje y ajustamos el eje vertical."),
      s(renglones("cuadrícula: sólida; negra; 0,75 pto"), "Abrimos el formato de las líneas de cuadrícula."),
      con(renglones("área del gráfico; planos", "serie Hombres; serie Mujeres"), "Damos a cada parte el color del modelo. El dibujo lleva datos inventados."),
    ],
    answer: "Selección con títulos, columna 3D agrupada y, después, formato parte por parte",
  },
  {
    title: "El máximo y las marcas del eje",
    level: "medio",
    lesson: 5,
    kind: GRAF,
    statement: "El dato más grande de un gráfico es 18700. Se duda entre poner el máximo del eje Y en 10000, en 25000 o en 100000, con una marca cada 5000. ¿Cuál conviene? ¿Cuántas marcas tendrá el eje, contando la del 0?",
    steps: [
      s(renglones("10000: menor que 18700"), "Descartamos 10000: la columna más alta quedaría cortada."),
      s(renglones("18700/100000 = 19 % del alto"), "Descartamos 100000: hasta la columna más alta se vería muy pequeña."),
      s(renglones("25000/5000 = 5", "5 + 1 = 6"), "Elegimos 25000 y contamos los tramos. Hay una marca más, la del 0."),
    ],
    answer: "Conviene 25000, con 6 marcas",
  },
];

// ── Dibujos ───────────────────────────────────────────────────────────────
export type HojaEjercicio = {
  label: string;
  hoja: HojaCalc;
  anchos: number[];
  filas: number;
  /** Celdas que se rellenan en la resolución: hasta entonces se ven vacías. */
  solucion?: readonly string[];
  formatos?: Readonly<Record<string, Formato>>;
  marcas?: Marca[];
};

/** Hojas de los ejercicios, por título. Las celdas de la solución llevan su fórmula y se calculan. */
export const HOJAS: Record<string, HojaEjercicio> = {
  "La comisión que sale a cero": {
    label: "Ventas de tres vendedores y tipo de comisión en B6",
    hoja: { ...tablaXl([["Vendedor", "Ventas", "Comisión"], ["Ana", "2000"], ["Luis", "3500"], ["Eva", "1200"], [], ["Tipo", "0,05"]]), C2: "=B2*$B$6", C3: "=B3*$B$6", C4: "=B4*$B$6" },
    anchos: [130, 120, 130],
    filas: 6,
    solucion: ["C2", "C3", "C4"],
    marcas: [{ r: "B6", color: CAL.g }],
  },
  "Una tabla entera con una sola fórmula": {
    label: "Horas en la columna A y tarifas en la fila 1",
    hoja: { B1: "10", C1: "15", A2: "2", A3: "4", A4: "5", B2: "=$A2*B$1", C2: "=$A2*C$1", B3: "=$A3*B$1", C3: "=$A3*C$1", B4: "=$A4*B$1", C4: "=$A4*C$1" },
    anchos: [120, 120, 120],
    filas: 4,
    solucion: ["B2", "C2", "B3", "C3", "B4", "C4"],
    marcas: [{ r: "A2:A4", color: CAL.f }, { r: "B1:C1", color: CAL.g }],
  },
  "Un porcentaje mayor que 100": {
    label: "Alumnos por grado, con subtotales por rama y total en B7",
    hoja: { ...tablaXl([["Grado", "Alumnos", "Parte"], ["TÉCNICA", "=SUMA(B3:B4)"], ["Obras", "350"], ["Minas", "250"], ["SALUD", "=B6"], ["Enfermería", "400"], ["TOTAL", "=B2+B5"]]), C2: "=B2/B7" },
    anchos: [140, 120, 120],
    filas: 7,
    solucion: ["C2"],
    formatos: { C2: { pct: true, dec: 2 } },
  },
  "Dos decimales que no cuadran": {
    label: "Dos recargos de 0,335 y su suma, con formato de dos decimales",
    hoja: { ...tablaXl([["Concepto", "Euros"], ["Recargo 1", "0,335"], ["Recargo 2", "0,335"], ["Total", "=B2+B3"]]) },
    anchos: [150, 130],
    filas: 4,
    formatos: { B: { dec: 2 } },
  },
  "Apto, no apto o no presentado": {
    label: "Notas de tres alumnos; la de Eva está vacía",
    hoja: { ...tablaXl([["Alumno", "Nota", "Resultado"], ["Ana", "7,5"], ["Luis", "4,9"], ["Eva"], ["Hugo", "5"]]), ...Object.fromEntries([2, 3, 4, 5].map((f) => [`C${f}`, `=SI(B${f}="";"NP";SI(B${f}>=5;"Apto";"No apto"))`])) },
    anchos: [130, 100, 140],
    filas: 5,
    solucion: ["C2", "C3", "C4", "C5"],
  },
  "Descuento a partir de 10 unidades": {
    label: "Unidades y precio de tres productos",
    hoja: { ...tablaXl([["Producto", "Unidades", "Precio", "Importe"], ["Libreta", "12", "5"], ["Rotulador", "10", "4"], ["Archivador", "3", "8"]]), ...Object.fromEntries([2, 3, 4].map((f) => [`D${f}`, `=SI(B${f}>=10;B${f}*C${f}*0,9;B${f}*C${f})`])) },
    anchos: [126, 116, 94, 114],
    filas: 4,
    solucion: ["D2", "D3", "D4"],
  },
  "Porcentaje de aprobados": {
    label: "Notas de cinco alumnos en B2:B6",
    hoja: { ...tablaXl([["Alumno", "Nota"], ["Ana", "7"], ["Luis", "4,5"], ["Eva", "5"], ["Hugo", "9"], ["Sara", "3"], ["Aprobados"]]), B7: '=CONTAR.SI(B2:B6;">=5")/CONTAR(B2:B6)' },
    anchos: [150, 130],
    filas: 7,
    solucion: ["B7"],
    formatos: { B7: { pct: true, dec: 2 } },
    marcas: [{ r: "B2:B6" }],
  },
  "Un empate en el precio más bajo": {
    label: "Precios de cuatro tiendas; dos de ellas con el más bajo",
    hoja: { ...tablaXl([["Tienda", "Precio", "Menores"], ["Norte", "19,9"], ["Sur", "18,5"], ["Este", "21"], ["Oeste", "18,5"]]), ...Object.fromEntries([2, 3, 4, 5].map((f) => [`C${f}`, `=SI(B${f}<=K.ESIMO.MENOR(B$2:B$5;2);B${f};"")`])) },
    anchos: [130, 110, 130],
    filas: 5,
    solucion: ["C2", "C3", "C4", "C5"],
  },
  "¿Qué sale en la leyenda?": {
    label: "Días de sol y de lluvia en tres ciudades, con B2:C4 seleccionado",
    hoja: tablaXl([["Ciudad", "Sol", "Lluvia"], ["Bilbao", "120", "180"], ["Sevilla", "230", "55"], ["Madrid", "210", "65"]]),
    anchos: [130, 110, 110],
    filas: 4,
    marcas: [{ r: "B2:C4", color: CAL.p }],
  },
};

/** La pizarra dibuja la letra un 24 % más grande que la libreta (`font-size-adjust` en ejercicios.css). */
const LETRA = 18.5;
const RH = 40;
const figura = ({ label, hoja, anchos, filas, solucion = [], formatos, marcas }: HojaEjercicio): ExerciseFigure =>
  function HojaFig({ beat }: { beat: number }) {
    const w = anchos.reduce((a, b) => a + b, 0) + 26;
    return (
      <svg className="nb-graph" viewBox={`0 0 480 ${filas * RH + 38}`} role="img" aria-label={label}>
        <title>{label}</title>
        <Excel
          x={(480 - w) / 2}
          y={8}
          anchos={anchos}
          filas={filas}
          rh={RH}
          size={LETRA}
          marcas={marcas}
          celda={vista(beat === 0 ? Object.fromEntries(Object.entries(hoja).filter(([r]) => !solucion.includes(r))) : hoja, {
            formatos,
            tono: (r) => (solucion.includes(r) ? { fill: CAL.okTint, color: CAL.ok, bold: true } : undefined),
          })}
        />
      </svg>
    );
  };

const MODELO = grafico5({ cols: [true, false, true, true], filas: [true, true, true, true, false], max: "25000" });
function ModeloFig() {
  const label = "Gráfico de columnas 3D de hombres y mujeres en tres ramas, con el eje Y hasta 25000";
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label={label}>
      <title>{label}</title>
      <Columnas x={6} y={6} w={468} h={308} g={MODELO} titulo="Hombres y mujeres por rama" tres size={17} izq={72} />
    </svg>
  );
}

export const FIGURES: (ExerciseFigure | null)[] = EXERCISES.map((e) => (e.title === "Gráfico de columnas 3D según un modelo" ? ModeloFig : HOJAS[e.title] ? figura(HOJAS[e.title]!) : null));

export default function HojaCalculoEjercicios() {
  return <ExerciseNotebook id="inf7-ejercicios" title="Hoja de cálculo" level="Fundamentos de Informática; Tema 7" exercises={EXERCISES} figures={FIGURES} />;
}
