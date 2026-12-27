import type { ExerciseFigure, ExerciseSpec } from "../ExerciseSheet";
import { StatementTable } from "../statement-table";
import { tablesFigure } from "./hoja-figuras";
import { dniLetter, simPeriod } from "../../uni-pcp/hoja";
import {
  boardWalk,
  checkWalk,
  designWalk,
  distanceWalk,
  dniWalk,
  miles,
  queryWalk,
  shipKeyWalk,
  simulationWalks,
  splitWalk,
  type NormTable,
  type Ship,
} from "../../uni-pcp/hoja-walk";

/**
 * Problemas del Tema 8 (Excel y bases de datos) de Planificación y Control de la Producción. Son problemas de examen
 * de la asignatura con el enunciado redactado de nuevo («Problemas de repaso; N»); los números se han comprobado con
 * `uni-pcp/hoja.ts`. Van ordenados por tipo de problema (`kind`). La hoja, las tablas que se parten al normalizar y la
 * cuadrícula de la consulta se rellenan casilla a casilla dentro de su paso (`walk`, con `uni-pcp/hoja-walk.ts`).
 */

const r = String.raw;
const HOJA = "Fórmulas en la hoja";
const SIM = "Simulación";
const BD = "Diseño de la base de datos";
const CONSULTA = "Consultas";

// Problema 1: distancias Manhattan entre cinco puntos.
const PTS = [
  ["A", 1, 1],
  ["B", 2, 3],
  ["C", 4, 2],
  ["D", 4, 4],
  ["E", 5, 0],
] as const;
const DIST_W = distanceWalk(PTS);
const ROW_A = PTS.map((b) => Math.abs(1 - b[1]) + Math.abs(1 - b[2]));

// Problema 2: tablero de barcos.
const SHIPS: Ship[] = [
  ["Fragata", "B", 2, 3],
  ["Fragata", "C", 2, 3],
  ["Fragata", "D", 2, 3],
  ["Lancha", "E", 5, 1],
];
const KEYS = shipKeyWalk(SHIPS);
const BOARD = boardWalk(SHIPS, KEYS.list, ["A1", "B2", "C2", "D2", "C5", "E5"]);

// Problema 3: letra del DNI.
const DNI = 47123456;

// Problema 4: simulación de un producto perecedero.
const COSTS = {
  price: 3,
  fixed: 45000,
  variable: 0.45,
  scrap: 0.5,
  production: 40000,
};
const DEM = [10000, 20000, 40000, 60000] as const;
const PR = [0.1, 0.45, 0.3, 0.15] as const;
const PROFIT = DEM.map((d) => simPeriod(COSTS, d).profit);
const SIM_W = simulationWalks(COSTS, DEM, PR, [0.63, 0.07, 0.32, 0.91]);

// Problema 5: formas normales, con datos de ejemplo.
const T1: NormTable = {
  id: "t1",
  title: "Tabla 1; clave (DNI_empleado; Num_proyecto)",
  cols: ["DNI_emp.", "Num_proy.", "Nombre_emp.", "Nombre_proy.", "Horas"],
  data: [
    ["1234A", "P1", "Ana", "Puente", "20"],
    ["1234A", "P2", "Ana", "Nave", "15"],
    ["5678B", "P1", "Luis", "Puente", "30"],
    ["5678B", "P2", "Luis", "Nave", "10"],
  ],
};
const T2: NormTable = {
  id: "t2",
  title: "Tabla 2; clave DNI_empleado",
  cols: ["DNI_emp.", "Nombre_emp.", "Teléfonos", "Num_proy.", "Horas"],
  data: [
    ["1234A", "Ana", "101; 102", "P1; P2", "20; 15"],
    ["5678B", "Luis", "201", "P1", "30"],
  ],
};
const T1_CHECK = checkWalk(T1, { key: "Dep.", label: "De qué parte de la clave depende" }, [
  { value: "clave", num: r`\text{parte de la clave}` },
  { value: "clave", num: r`\text{parte de la clave}` },
  {
    value: "DNI ✗",
    num: r`\text{DNI\_empleado} \to \text{Nombre\_empleado}`,
    why: "Con el DNI ya se sabe el nombre: depende de una parte de la clave. Por eso Ana sale repetida.",
    src: [0, 1],
  },
  {
    value: "Num ✗",
    num: r`\text{Num\_proyecto} \to \text{Nombre\_proyecto}`,
    why: "Lo mismo con el proyecto: Puente se repite en cada empleado que trabaja en él.",
    src: [0, 2],
  },
  {
    value: "las dos ✓",
    num: r`\text{(DNI\_empleado; Num\_proyecto)} \to \text{Horas}`,
    why: "Las horas son de un empleado en un proyecto: necesitan la clave entera. La tabla incumple la 2FN por los dos nombres.",
  },
]);
const T1_SPLIT = splitWalk(T1_CHECK.done, [
  {
    id: "e1",
    title: "Empleados",
    cols: ["DNI_emp.", "Nombre_emp."],
    data: [
      ["1234A", "Ana"],
      ["5678B", "Luis"],
    ],
    num: r`\text{Empleados (DNI\_empleado; Nombre\_empleado)}`,
    why: "Lo que depende del DNI va con el DNI: Ana se guarda una vez.",
  },
  {
    id: "p1",
    title: "Proyectos",
    cols: ["Num_proy.", "Nombre_proy."],
    data: [
      ["P1", "Puente"],
      ["P2", "Nave"],
    ],
    num: r`\text{Proyectos (Num\_proyecto; Nombre\_proyecto)}`,
    why: "Lo que depende del proyecto, con su número.",
  },
  {
    id: "h1",
    title: "Horas",
    cols: ["DNI_emp.", "Num_proy.", "Horas"],
    data: T1.data.map((d) => [d[0]!, d[1]!, d[4]!]),
    num: r`\text{Horas (DNI\_empleado; Num\_proyecto; Horas)}`,
    why: "Con la clave entera queda solo lo que la necesita entera.",
  },
]);
const T2_CHECK = checkWalk(T2, { key: "Val.", label: "Valores en cada celda" }, [
  { value: "1", num: r`1 \text{ valor}` },
  { value: "1", num: r`1 \text{ valor}` },
  {
    value: "varios ✗",
    num: r`\text{"101; 102"}: 2 \text{ valores}`,
    why: "Dos teléfonos en una celda: no se puede buscar ni filtrar por uno. Incumple la 1FN.",
    src: [0],
  },
  { value: "varios ✗", num: r`\text{"P1; P2"}: 2 \text{ valores}`, why: "Igual con los proyectos.", src: [0] },
  { value: "varios ✗", num: r`\text{"20; 15"}: 2 \text{ valores}`, why: "Y con sus horas, que van una con cada proyecto.", src: [0] },
]);
const T2_SPLIT = splitWalk(T2_CHECK.done, [
  {
    id: "e2",
    title: "Empleados",
    cols: ["DNI_emp.", "Nombre_emp."],
    data: [
      ["1234A", "Ana"],
      ["5678B", "Luis"],
    ],
    num: r`\text{Empleados (DNI\_empleado; Nombre\_empleado)}`,
    why: "Se queda lo que tiene un solo valor por empleado.",
  },
  {
    id: "f2",
    title: "Teléfonos",
    cols: ["DNI_emp.", "Teléfono"],
    data: [
      ["1234A", "101"],
      ["1234A", "102"],
      ["5678B", "201"],
    ],
    num: r`\text{Telefonos (DNI\_empleado; Telefono)}`,
    why: "Una fila por teléfono, con el DNI para saber de quién es.",
  },
  {
    id: "h2",
    title: "Horas",
    cols: ["DNI_emp.", "Num_proy.", "Horas"],
    data: [
      ["1234A", "P1", "20"],
      ["1234A", "P2", "15"],
      ["5678B", "P1", "30"],
    ],
    num: r`\text{Horas (DNI\_empleado; Num\_proyecto; Horas)}`,
    why: "Una fila por empleado y proyecto: las horas van con su proyecto.",
  },
]);

// Problema 6: incidencias en tercera forma normal.
const DESIGN = designWalk(
  ["Clientes", "Operarios", "Incidencias"],
  [
    { name: "Nombre", table: 0, why: "Es un dato del cliente." },
    { name: "Apellidos", table: 0, why: "Del cliente." },
    { name: "Dirección", table: 0, why: "Del cliente." },
    { name: "Ciudad", table: 0, why: "Del cliente." },
    { name: "CP", table: 0, why: "Del cliente: no se repite en cada incidencia." },
    { name: "Nombre", table: 1, why: "Es un dato del operario." },
    { name: "Apellidos", table: 1, why: "Del operario." },
    { name: "Categoría", table: 1, why: "Del operario." },
    { name: "Día", table: 2, why: "Es un dato de la incidencia." },
    { name: "Día_rest.", table: 2, why: "El día en que se restablece el servicio, también de la incidencia." },
    { name: "Problema", table: 2, why: "De la incidencia." },
    { name: "Solución", table: 2, why: "De la incidencia." },
    { name: "Horas", table: 2, why: "Las horas que costó esa incidencia." },
    { name: "ID_cliente", table: 0, key: "PK", why: "Ningún campo identifica sin repetirse (dos clientes pueden llamarse igual): se añade un código." },
    { name: "ID_operario", table: 1, key: "PK", why: "Lo mismo con los operarios." },
    { name: "ID_incid.", table: 2, key: "PK", why: "Y con las incidencias." },
    { name: "ID_cliente", table: 2, key: "FK", why: "Cada incidencia guarda el código de su cliente, no su nombre: así no se repiten datos y se cumple la 3FN." },
    { name: "ID_operario", table: 2, key: "FK", why: "Y el del operario que la resuelve." },
  ],
);

// Problema 7: consulta de totales.
const QUERY = queryWalk([
  {
    field: "Fabricante",
    table: "Artículos",
    total: "Agrupar",
    sort: "Asc.",
    show: true,
    num: r`\text{Agrupar por; ascendente}`,
    why: "Una fila por fabricante, ordenados de la A a la Z.",
  },
  {
    field: "Articulo",
    table: "Artículos",
    total: "Agrupar",
    sort: "Desc.",
    show: true,
    num: r`\text{Agrupar por; descendente}`,
    why: "Y, dentro de cada fabricante, una por artículo, de la Z a la A.",
  },
  {
    field: "Importe",
    table: "Ventas",
    total: "Promedio",
    show: true,
    num: r`\text{Promedio}`,
    why: "El importe medio de cada grupo; Suma daría el total.",
  },
  {
    field: "Nombre",
    table: "Vendedores",
    total: "Donde",
    show: false,
    criteria: 'Como "?u*"',
    num: r`\text{Como "?u*"}`,
    why: "Solo filtra, no se muestra. El «?» vale por la primera letra, después la «u» y luego lo que sea.",
  },
  {
    field: "Zona",
    table: "Vendedores",
    total: "Donde",
    show: false,
    criteria: "[Zona]",
    num: r`\text{[Introduzca la zona]}`,
    why: "Un texto entre corchetes que no es un campo es un parámetro: Access lo pregunta al abrir la consulta.",
  },
]);

export const HOJA_EXERCISES: ExerciseSpec[] = [
  // ── Fórmulas en la hoja ────────────────────────────────────────────────
  {
    title: "Matriz de distancias con una sola fórmula",
    level: "medio",
    lesson: 1,
    source: "Problemas de repaso; 1",
    kind: HOJA,
    statement: (
      <>
        <p>
          En A2:C6 hay cinco puntos con sus coordenadas. La columna A tiene el nombre del punto, la B la x y la C la y, y el rango A2:C6 se llama
          «datos».
        </p>
        <StatementTable corner="Punto" head={PTS.map((p) => p[0])} rows={[{ label: "x", cells: PTS.map((p) => p[1]) }, { label: "y", cells: PTS.map((p) => p[2]) }]} />
        <p>
          Se quiere la matriz de distancias en F2:J6, con los nombres de los puntos en E2:E6 y en F1:J1. La distancia entre dos puntos es la suma de
          las diferencias de sus coordenadas en valor absoluto (distancia Manhattan).
        </p>
        <p>a) Escribe la fórmula de F2 que, arrastrada a toda la matriz, da cada distancia. b) Rellena la matriz, empezando por la fila del punto A.</p>
      </>
    ),
    steps: [
      {
        part: "a) Fórmula de F2",
        tex: r`d(i, j) = |x_i - x_j| + |y_i - y_j|`,
        say: "La distancia de la fila i a la columna j: diferencia de x más diferencia de y, en valor absoluto.",
      },
      {
        tex: r`x_i, y_i:\ \text{\$B2 y \$C2}`,
        say: "El punto de la fila está en la propia fila 2 de los datos. Al arrastrar a la derecha no debe cambiar de columna: dólar delante de la letra.",
      },
      {
        tex: r`x_j:\ \text{BUSCARV(F\$1; datos; 2; 0)}`,
        say: "El punto de la columna se busca por su nombre, que está en la fila 1. Al bajar no debe cambiar de fila: dólar delante del 1. La columna 3 da su y.",
      },
      {
        tex: r`F2:\ \text{=ABS(\$B2-BUSCARV(F\$1;datos;2;0))}`,
        say: "La fórmula de F2 empieza con la diferencia de las x, en valor absoluto.",
      },
      {
        tex: r`\text{+ABS(\$C2-BUSCARV(F\$1;datos;3;0))}`,
        say: "Y sigue, en la misma celda, con la de las y. «datos» es un nombre y no se mueve al arrastrar.",
      },
      {
        part: "b) La matriz",
        say: "La fórmula copiada a cada casilla, con lo que se ha movido, y la distancia que da. La matriz es simétrica: cada casilla de arriba escribe también la de abajo.",
        walk: DIST_W,
      },
    ],
    answer: `F2: =ABS($B2-BUSCARV(F$1;datos;2;0))+ABS($C2-BUSCARV(F$1;datos;3;0)); fila de A: ${ROW_A.join("; ")}.`,
  },
  {
    title: "Tablero de barcos con BUSCARV",
    level: "reto",
    lesson: 2,
    source: "Problemas de repaso; 2",
    kind: HOJA,
    statement: (
      <>
        <p>
          Un tablero de barcos ocupa G3:P12: las columnas A a J están en G2:P2 y las filas 1 a 10 en F3:F12. La lista de barcos está en A3:D22: en la B
          la columna de cada casilla ocupada, en la C su fila y en la D el tamaño del barco. La columna A está libre. Las primeras filas de la lista:
        </p>
        <StatementTable
          corner="Fila"
          head={["B; columna", "C; fila", "D; tamaño", "Barco"]}
          rows={SHIPS.map((s, k) => ({ label: k + 3, cells: [s[1], s[2], s[3], s[0]] }))}
        />
        <p>
          a) Qué hay que poner en la columna A para poder buscar cada casilla. b) Qué fórmula se pone en G3 para que, arrastrada a todo el tablero,
          escriba el tamaño del barco en las casillas ocupadas y deje vacías las demás. c) Cómo se pintan de gris las casillas ocupadas.
        </p>
      </>
    ),
    steps: [
      {
        part: "a) Clave de búsqueda",
        tex: r`A3:\ \text{=B3\&C3}`,
        say: "BUSCARV busca un solo valor en la primera columna. Se une la columna y la fila en un texto: así cada casilla tiene una clave.",
        walk: KEYS.walk,
      },
      {
        part: "b) Fórmula del tablero",
        tex: r`\text{G\$2\&\$F3}`,
        say: "La clave de la casilla: su columna está en la fila 2 y su fila en la columna F. Al arrastrar, la fila 2 y la columna F no deben moverse.",
      },
      {
        tex: r`\text{BUSCARV(G\$2\&\$F3; \$A\$3:\$D\$22; 4; 0)}`,
        say: "Se busca la clave exacta en la lista y se devuelve la columna 4, el tamaño. La lista no se mueve: referencia absoluta.",
      },
      {
        tex: r`G3:\ \text{=SI.ERROR(BUSCARV(...);"")}`,
        say: "Donde no hay barco, BUSCARV da error. SI.ERROR lo cambia por un texto vacío.",
      },
      {
        say: "La fórmula arrastrada por un trozo del tablero: en cada casilla, la clave que arma y lo que devuelve.",
        walk: BOARD,
      },
      {
        part: "c) Formato condicional",
        tex: r`\text{G3:P12; fórmula =G3<>""}`,
        say: "Se selecciona el tablero y se pone un formato condicional con fórmula, escrita para G3: se pinta si la celda no está vacía.",
      },
    ],
    answer: 'A3: =B3&C3; G3: =SI.ERROR(BUSCARV(G$2&$F3;$A$3:$D$22;4;0);""); formato condicional en G3:P12 con =G3<>"".',
  },
  {
    title: "Letra del DNI sin la función RESIDUO",
    level: "medio",
    lesson: 4,
    source: "Problemas de repaso; 3",
    kind: HOJA,
    statement: (
      <>
        <p>
          La letra del DNI se obtiene con el resto de dividir el número entre 23: cada resto de 0 a 22 tiene su letra. La tabla está en A2:B24, con el
          resto en la columna A y la letra en la B.
        </p>
        <p>
          a) Escribe una fórmula que dé la letra del número que se escriba en E1, sin usar RESIDUO. b) Halla la letra del DNI {miles(DNI)}.
        </p>
      </>
    ),
    steps: [
      {
        part: "a) La fórmula",
        tex: r`\text{resto} = n - 23 \cdot \lfloor n/23 \rfloor`,
        say: "El resto es el número menos 23 veces el cociente entero.",
      },
      {
        tex: r`\text{E1-23*REDONDEAR.MENOS(E1/23;0)}`,
        say: "REDONDEAR.MENOS con 0 decimales da el cociente entero.",
      },
      {
        tex: r`\text{=BUSCARV(resto;A2:B24;2;0)}`,
        say: "Con el resto se busca la letra, en la columna 2 de la tabla. En la celda, «resto» se cambia por la expresión del paso anterior.",
      },
      {
        part: "b) Un DNI",
        say: "La fórmula se calcula de dentro afuera: la división, el cociente entero, el resto y la letra.",
        walk: dniWalk(DNI),
      },
    ],
    answer: `=BUSCARV(E1-23*REDONDEAR.MENOS(E1/23;0);A2:B24;2;0); ${DNI}${dniLetter(DNI)}.`,
  },
  // ── Simulación ─────────────────────────────────────────────────────────
  {
    title: "Simulación de la producción de un perecedero",
    level: "reto",
    lesson: 3,
    source: "Problemas de repaso; 4",
    kind: SIM,
    statement: (
      <>
        <p>
          Una empresa fabrica 40 000 zumos por periodo y los vende a 3 € cada uno. Tiene 45 000 € de costes fijos por periodo y 0,45 € de coste
          variable por zumo fabricado. Lo que no se vende se desecha, con un coste de 0,50 € por zumo. Los datos están en B1:B5 (precio; fijos;
          variable; desecho; producción).
        </p>
        <StatementTable
          caption="Demanda por periodo; tabla en A8:B11"
          corner="Demanda"
          head={DEM.map((d) => miles(d))}
          rows={[{ label: "Probabilidad", cells: PR.map((p) => p.toFixed(2).replace(".", ",")) }]}
        />
        <p>
          a) Qué se pone en A8:A11. b) Escribe las fórmulas de la fila 5 de la simulación: aleatorio (E), demanda (F), vendido (G), desechado (H) y
          beneficio (I). c) Calcula el beneficio con cada demanda y el beneficio esperado.
        </p>
      </>
    ),
    steps: [
      {
        part: "a) La tabla de tramos",
        say: "El límite inferior de cada tramo: la probabilidad acumulada de las demandas anteriores.",
        walk: SIM_W.tramos,
      },
      {
        part: "b) Fórmulas de la fila 5",
        tex: r`E5:\ \text{=ALEATORIO()};\quad F5:\ \text{=BUSCARV(E5;\$A\$8:\$B\$11;2;1)}`,
        say: "Un aleatorio por periodo, y su demanda con la búsqueda aproximada en la tabla de tramos.",
      },
      {
        tex: r`G5:\ \text{=MIN(F5;\$B\$5)};\quad H5:\ \text{=\$B\$5-G5}`,
        say: "Se vende lo que se pide, como mucho lo fabricado. El resto se desecha.",
      },
      {
        tex: r`I5:\ \text{=\$B\$1*G5-\$B\$2-\$B\$3*\$B\$5-\$B\$4*H5}`,
        say: "Ingresos menos fijos, menos variable de lo fabricado, menos desecho. Los datos van con referencia absoluta para arrastrar hacia abajo.",
      },
      {
        say: "Las fórmulas arrastradas hacia abajo, con cuatro aleatorios de ejemplo (en la hoja cambian cada vez que se recalcula).",
        walk: SIM_W.simulation,
      },
      {
        part: "c) Beneficio esperado",
        say: "El beneficio con cada demanda y, pesado con su probabilidad, el beneficio esperado.",
        walk: SIM_W.expected,
      },
    ],
    answer: `A8:A11: 0; 0,10; 0,55; 0,85; beneficio ${miles(PROFIT[0]!)}; ${miles(PROFIT[1]!)}; ${miles(PROFIT[2]!)} €; esperado ${miles(SIM_W.total)} €.`,
  },
  // ── Diseño de la base de datos ─────────────────────────────────────────
  {
    title: "Primera y segunda forma normal",
    level: "medio",
    lesson: 5,
    source: "Problemas de repaso; 5",
    kind: BD,
    statement: (
      <>
        <p>Indica qué forma normal incumple cada tabla y cómo se arregla.</p>
        <p>
          Tabla 1, con clave (DNI_empleado; Num_proyecto): Nombre_empleado; Nombre_proyecto; Horas, que son las horas de ese empleado en ese proyecto.
        </p>
        <StatementTable corner="" head={T1.cols} rows={T1.data.map((d, k) => ({ label: k + 1, cells: d }))} />
        <p>
          Tabla 2, con clave DNI_empleado: Nombre_empleado; Telefonos; Num_proyectos; Horas. Un empleado tiene varios teléfonos y trabaja en varios
          proyectos, y todos se escriben en la misma celda.
        </p>
        <StatementTable corner="" head={T2.cols} rows={T2.data.map((d, k) => ({ label: k + 1, cells: d }))} />
      </>
    ),
    steps: [
      {
        part: "Tabla 1",
        say: "Campo a campo, de qué parte de la clave depende.",
        walk: T1_CHECK.walk,
      },
      {
        say: "Se parte en tres tablas: una por cada parte de la clave con sus datos, y la de horas con la clave entera.",
        walk: T1_SPLIT,
        fig: { from: 0 },
      },
      {
        part: "Tabla 2",
        say: "Campo a campo, cuántos valores tiene cada celda.",
        walk: T2_CHECK.walk,
      },
      {
        say: "Cada campo de varios valores va a una tabla nueva con la clave original, una fila por valor.",
        walk: T2_SPLIT,
      },
    ],
    answer:
      "Tabla 1: incumple la 2FN; se parte en Empleados, Proyectos y Horas. Tabla 2: incumple la 1FN; teléfonos y proyectos van a tablas propias con el DNI.",
  },
  {
    title: "Base de datos de incidencias en tercera forma normal",
    level: "reto",
    lesson: 5,
    source: "Problemas de repaso; 6",
    kind: BD,
    statement: (
      <>
        <p>
          Una empresa de mantenimiento quiere guardar sus incidencias. De cada cliente: nombre, apellidos, dirección, ciudad y código postal. De cada
          operario: nombre, apellidos y categoría. De cada incidencia: el día en que ocurre, el día en que se restablece el servicio, el problema, la
          solución y las horas que costó resolverla.
        </p>
        <p>Cada incidencia es de un cliente y la resuelve un operario. Diseña las tablas en tercera forma normal, con sus claves y relaciones.</p>
      </>
    ),
    steps: [
      {
        say: "Una tabla por cada cosa de la que se guardan datos. Cada campo va a la tabla de la que es dato; después, las claves.",
        walk: DESIGN,
      },
      {
        tex: r`\text{Clientes 1:N Incidencias; Operarios 1:N Incidencias}`,
        say: "Un cliente puede tener muchas incidencias y un operario resolver muchas: dos relaciones uno a varios.",
        fig: { from: 0 },
      },
    ],
    answer:
      "Clientes, Operarios e Incidencias, cada una con un código como clave primaria; Incidencias guarda los códigos del cliente y del operario como claves ajenas; dos relaciones uno a varios.",
  },
  // ── Consultas ──────────────────────────────────────────────────────────
  {
    title: "Consulta de totales con criterios",
    level: "medio",
    lesson: 6,
    source: "Problemas de repaso; 7",
    kind: CONSULTA,
    statement: (
      <>
        <p>
          Una base de datos tiene las tablas Ventas (Id_venta; Id_articulo; Id_vendedor; Importe), Artículos (Id_articulo; Articulo; Fabricante) y
          Vendedores (Id_vendedor; Nombre; Zona), relacionadas por sus códigos.
        </p>
        <p>
          Diseña una consulta que dé el importe medio de las ventas por fabricante y artículo, solo de los vendedores cuyo nombre tenga la «u» como
          segunda letra y de una zona que se pida al abrir la consulta. El resultado va ordenado por fabricante ascendente y por artículo descendente.
        </p>
      </>
    ),
    steps: [
      {
        tex: r`\text{Ventas; Artículos; Vendedores}`,
        say: "Las tres tablas: los campos que se muestran o se filtran están repartidos entre ellas.",
      },
      {
        say: "La cuadrícula de diseño, campo a campo: de qué tabla sale, qué total lleva, cómo se ordena, si se muestra y su criterio.",
        walk: QUERY,
      },
    ],
    answer:
      'Agrupar por Fabricante (ascendente) y Articulo (descendente); Promedio de Importe; Donde Nombre Como "?u*" y Zona = [Introduzca la zona].',
  },
];

export const HOJA_FIGURES: (ExerciseFigure | null)[] = [
  null,
  null,
  null,
  null,
  tablesFigure({
    label: "Empleados, proyectos y horas tras pasar a segunda forma normal",
    tables: [
      {
        x: 10,
        y: 40,
        w: 140,
        title: "Empleados",
        fields: [{ name: "DNI_empleado", pk: true }, { name: "Nombre_emp." }],
      },
      {
        x: 330,
        y: 40,
        w: 140,
        title: "Proyectos",
        fields: [{ name: "Num_proyecto", pk: true }, { name: "Nombre_proy." }],
      },
      {
        x: 180,
        y: 170,
        w: 120,
        title: "Horas",
        fields: [
          { name: "DNI_empleado", pk: true },
          { name: "Num_proyecto", pk: true },
          { name: "Horas" },
        ],
      },
    ],
    relations: [
      { x1: 150, y1: 73, x2: 180, y2: 203 },
      { x1: 330, y1: 73, x2: 300, y2: 225 },
    ],
  }),
  tablesFigure({
    label: "Clientes, operarios e incidencias con sus claves y relaciones",
    tables: [
      {
        x: 10,
        y: 20,
        w: 130,
        title: "Clientes",
        fields: [
          { name: "ID_cliente", pk: true },
          { name: "Nombre" },
          { name: "Apellidos" },
          { name: "Dirección" },
          { name: "Ciudad" },
          { name: "CP" },
        ],
      },
      {
        x: 170,
        y: 90,
        w: 150,
        title: "Incidencias",
        fields: [
          { name: "ID_incidencia", pk: true },
          { name: "Día" },
          { name: "Día_restablece" },
          { name: "Problema" },
          { name: "Solución" },
          { name: "Horas" },
          { name: "ID_cliente", fk: true },
          { name: "ID_operario", fk: true },
        ],
      },
      {
        x: 345,
        y: 20,
        w: 130,
        title: "Operarios",
        fields: [
          { name: "ID_operario", pk: true },
          { name: "Nombre" },
          { name: "Apellidos" },
          { name: "Categoría" },
        ],
      },
    ],
    relations: [
      { x1: 140, y1: 53, x2: 170, y2: 255 },
      { x1: 345, y1: 53, x2: 320, y2: 277 },
    ],
  }),
  null,
];
