import { C } from "../kit";
import { Svg, T, BLUE, RED } from "../bach1/ProbabilidadLessons";
import { Mat, Slider } from "./MatricesLessons";
import { es } from "./det2b";

type Board = {
  label: string;
  cells: string[][];
  colors: Map<string, string>;
  cut?: [number, number];
  path?: number[];
  products?: number[];
  area?: boolean;
};
type Frame = [heading: string, left: Board, calculation: string, right?: Board, link?: string] | React.ReactElement;

const green = C.tangent,
  orange = C.secant,
  purple = C.point;
function grid(label: string, values: string, blue = "", gold = "", result = "", negative = ""): Board {
  const colors = new Map<string, string>();
  for (const [index, group] of [blue, gold, result, negative].entries()) {
    for (const key of group.split(" ")) if (key) colors.set(key, [BLUE, orange, green, RED][index]!);
  }
  return { label, cells: values.split("/").map((row) => row.split(" ").map((v) => v.replaceAll("-", "−"))), colors };
}

function BoardView({ board, center, single }: { board: Board; center: number; single: boolean }) {
  const { cells, colors, label, cut, path } = board;
  const rows = cells.length,
    cols = cells[0]!.length;
  const cw = Math.min(single ? 74 : 62, (single ? 380 : 184) / cols);
  const ch = Math.min(48, 144 / rows);
  const x = center - (cols * cw) / 2,
    y = 144 - (rows * ch) / 2;
  const tint = (i: number, j: number) => colors.get(String(i) + j);
  return (
    <g aria-label={label}>
      <T x={center} y={57} size={16} color={purple} bold>
        {label}
      </T>
      {board.area ? (
        <Area cells={cells} center={center} />
      ) : (
        <>
          <Mat
            x={x}
            y={y}
            rows={rows}
            cols={cols}
            cw={cw}
            ch={ch}
            cell={(i, j) => cells[i - 1]![j - 1]!}
            lit={(i, j) => !!tint(i, j)}
            cellColor={tint}
          />
          {cut && (
            <g stroke={RED} strokeWidth={2.2} opacity={0.8}>
              <line x1={x - 6} x2={x + cols * cw + 6} y1={y + (cut[0] - 0.5) * ch} y2={y + (cut[0] - 0.5) * ch} />
              <line y1={y - 4} y2={y + rows * ch + 4} x1={x + (cut[1] - 0.5) * cw} x2={x + (cut[1] - 0.5) * cw} />
            </g>
          )}
          {cols === 5 && (
            <line x1={x + 3 * cw} x2={x + 3 * cw} y1={y} y2={y + 3 * ch} stroke={C.muted} strokeDasharray="4 4" />
          )}
          {path && (
            <polyline
              points={path.map((j, i) => [x + (j - 0.5) * cw, y + (i + 0.5) * ch].join(",")).join(" ")}
              fill="none"
              stroke={tint(1, path[0]!)}
              strokeWidth={6}
              opacity={0.26}
            />
          )}
        </>
      )}
    </g>
  );
}

function Area({ cells, center }: { cells: string[][]; center: number }) {
  const [[a, b], [c, d]] = cells.map((row) => row.map((n) => Number(n.replace("−", "-")))) as [
    [number, number],
    [number, number],
  ];
  const scale = Math.min(24, 158 / (Math.abs(a) + Math.abs(b)), 134 / (Math.abs(c) + Math.abs(d)));
  const ox = center - ((a + b) * scale) / 2;
  const oy = 144 + ((c + d) * scale) / 2;
  return (
    <g transform={`translate(${ox} ${oy}) scale(${scale} ${-scale})`}>
      <polygon
        points={`0,0 ${a},${c} ${a + b},${c + d} ${b},${d}`}
        fill={a * d - b * c < 0 ? RED : green}
        fillOpacity={0.16}
        stroke={C.muted}
        strokeWidth={0.06}
      />
      <line x2={b} y2={d} stroke={orange} strokeWidth={0.15} />
      <line x2={a} y2={c} stroke={BLUE} strokeWidth={0.15} />
      <circle cx={a} cy={c} r={0.16} fill={BLUE} />
      <circle cx={b} cy={d} r={0.16} fill={orange} />
    </g>
  );
}

export function DetSlider({ min, max, value, label, onChange }: {
  min: number; max: number; value: number; label: string; onChange: (value: number) => void;
}) {
  const variable = label.endsWith(" a") ? "a" : "k";
  return (
    <svg viewBox="0 0 340 78" role="group" aria-label={label + " · control"} data-notebook-interactive="true"
      style={{ display: "block", width: "100%", marginTop: "1em", touchAction: "none" }}>
      {Array.from({ length: max - min + 1 }, (_, i) => {
        const x = 82 + 238 * i / (max - min);
        return (
          <g key={i} pointerEvents="none">
            <line x1={x} x2={x} y1={25} y2={37} stroke={C.muted} strokeWidth={1.5} />
            <T x={x} y={58} size={12} color={value === min + i ? purple : C.muted} bold>{es(min + i)}</T>
          </g>
        );
      })}
      <T x={59} y={36} anchor="end" size={13} bold color={purple}>{variable} = {es(value)}</T>
      <Slider x0={82} w={238} y={31} min={min} max={max} value={value} label={label}
        color={purple} text="" onChange={onChange} />
    </svg>
  );
}

function compare(title: string, entries: [Board, string][], conclusion: string, link = "→") {
  const compact = entries.length === 3;
  const centers = compact ? [80, 240, 400] : [114, 366];
  return (
    <Svg label={title}>
      <T x={240} y={24} size={18} bold>{title}</T>
      {entries.map(([board, calculation], i) => (
        <g key={board.label}>
          <g transform={compact ? `translate(${centers[i]} 13) scale(0.8) translate(-${centers[i]} 0)` : undefined}>
            <BoardView board={board} center={centers[i]!} single={false} />
          </g>
          <T x={centers[i]!} y={compact ? 209 : board.cells.length === 3 ? 244 : 225}
            size={Math.min(compact ? 15 : 17, (compact ? 310 : 440) / calculation.length)} bold>
            {calculation}
          </T>
        </g>
      ))}
      {!compact && <T x={240} y={150} size={16} bold color={BLUE}>{link}</T>}
      <T x={240} y={283} size={Math.min(20, 740 / conclusion.length)} bold color={green}>{conclusion}</T>
    </Svg>
  );
}

function lesson(guide: string, frames: Frame[]) {
  return {
    beats: frames.length,
    text: [<p key="guide">{guide}</p>],
    draw(beat: number) {
      const frame = frames[beat]!;
      if (!Array.isArray(frame)) return frame;
      const [heading, left, calculation, right, link = "→"] = frame;
      const last = beat === frames.length - 1;
      return (
        <Svg label={heading}>
          <T x={240} y={24} size={Math.min(18, 805 / heading.length)} bold>
            {heading}
          </T>
          <BoardView board={left} center={right ? 114 : 240} single={!right} />
          {right && (
            <>
              <T x={240} y={151} size={20} bold color={C.muted}>
                {link}
              </T>
              <BoardView board={right} center={366} single={false} />
            </>
          )}
          {left.products ? (
            <g>
              <T x={240} y={265} size={19} bold color={left.colors.values().next().value}>
                {calculation}
              </T>
              <T x={240} y={295} size={17}>
                Suma del grupo = {left.products.map((value, i, terms) => (
                  <tspan key={i}>
                    {i > 0 && " + "}
                    <tspan fill={i === terms.length - 1 ? left.colors.values().next().value : C.ink} fontWeight={700}>
                      {value < 0 ? "(" + es(value) + ")" : es(value)}
                    </tspan>
                  </tspan>
                ))}
                {left.products.length > 1 && " = " + es(left.products.reduce((a, b) => a + b))}
              </T>
            </g>
          ) : (
            <T x={240} y={278} size={Math.min(20, 715 / calculation.length)} bold color={last ? green : C.ink}>
              {calculation.split(/([ᵗ²³])/).map((part, index) =>
                index % 2 ? (
                  <tspan key={index} dx={2} dy={-9} fontSize="68%">
                    {part === "ᵗ" ? "t" : part === "²" ? "2" : "3"}
                  </tspan>
                ) : (
                  <tspan key={index} dy={index ? 9 : 0}>{part}</tspan>
                ),
              )}
            </T>
          )}
        </Svg>
      );
    },
  };
}

const diag = "11 22",
  cross = "12 21",
  first = "11 21",
  second = "12 22";
const diag3 = "11 22 33",
  block = "11 12 21 22";
const columns = (name: string, m: string) => grid(name, m, first, second);
const area = (m: string) => ({ ...grid("Paralelogramo", m), area: true });
const product2 = "2 1/1 3";
const original = "1 3/2 1";
const triangular = "1 1/0 2";
const adj = "2 5/1 4";
const cofactors = "4 -1/-5 2";
const transposed = "4 -5/-1 2";
const example3 = "1 2 3/-1 5 1/3 6 -2";
const parameter = "a 1 1/1 a 1/1 1 a";
const large = "1 2 -3/2 1 0/-2 -1 3/-1 4 -2";
const upper = "1 2 3/0 4 5/0 0 6";
const rowSum = "4 3 7/3 1 4/-2 7 5";

function sarrus() {
  const data = "1 2 3/4 3 -1/3 4 5";
  const repeated = "1 2 3 1 2/4 3 -1 4 3/3 4 5 3 4";
  const board = grid("A con dos columnas repetidas", repeated);
  const frames: Frame[] = [
    [
      "Copiamos las dos primeras columnas a la derecha",
      grid("A", data, "11 21 31", "12 22 32"),
      "Usa Sarrus solo para matrices de orden 3.",
    ],
    [
      "La línea separa las copias de la matriz original",
      grid(board.label, repeated, "11 21 31 14 24 34", "12 22 32 15 25 35"),
      "Ahora podemos seguir cada diagonal sin saltos.",
    ],
  ];
  const groups: [number[], number[]] = [[], []];
  for (const direction of [0, 1] as const) {
    const products = groups[direction];
    for (let k = 1; k <= 3; k++) {
      const path = [0, 1, 2].map((i) => k + (direction ? 2 - i : i));
      const values = path.map((j, i) => Number(board.cells[i]![j - 1]!.replace("−", "-")));
      const product = values.reduce((a, b) => a * b, 1);
      products.push(product);
      const colors = new Map(path.map((j, i) => [String(i + 1) + j, direction ? RED : green]));
      const factors = values.map((v) => (v < 0 ? "(" + es(v) + ")" : es(v))).join(" · ");
      frames.push([
        `Sumamos los productos ${direction ? "↙" : "↘"}   (${k} de 3)`,
        { ...board, colors, path, products: [...products] },
        `${factors} = ${es(product)}`,
      ]);
    }
  }
  const sum = (terms: number[]) => terms.reduce((a, b) => a + b, 0);
  const down = sum(groups[0]), up = sum(groups[1]);
  frames.push(
    <Svg label="Restamos el segundo grupo al primero">
      <T x={240} y={28} size={18} bold>Restamos el segundo grupo al primero</T>
      <BoardView board={grid("A", data)} center={114} single={false} />
      {groups.map((terms, i) => (
        <g key={i} transform={`translate(342 ${i ? 164 : 77})`}>
          <T x={0} y={0} size={16} color={i ? RED : green}>{i ? "Diagonales ↙" : "Diagonales ↘"}</T>
          <T x={0} y={31} size={19} bold color={i ? RED : green}>
            {terms.map(v => v < 0 ? "(" + es(v) + ")" : es(v)).join(" + ")} = {es(sum(terms))}
          </T>
        </g>
      ))}
      <T x={240} y={275} size={24} bold>
        |A| = <tspan fill={green}>{es(down)}</tspan> − <tspan fill={RED}>{es(up)}</tspan> = {es(down - up)}
      </T>
    </Svg>,
  );
  return lesson(
    "En una matriz de orden 3 hay seis productos. Cada uno usa una casilla de cada fila y de cada columna. Sigue primero las diagonales verdes y después las rojas. Conserva el signo de cada número al multiplicar.",
    frames,
  );
}

function minorSteps(values: string, row: number, col: number, signed: boolean) {
  const source = grid("A", values);
  const minor = source.cells.filter((_, i) => i + 1 !== row).map((r) => r.filter((_, j) => j + 1 !== col));
  const [[a, b], [c, d]] = minor.map((r) => r.map((v) => Number(v.replace("−", "-")))) as [
    [number, number],
    [number, number],
  ];
  const det = a * d - b * c;
  const sign = (row + col) % 2 ? -1 : 1;
  const remaining = source.cells
    .flatMap((r, i) => r.map((_, j) => (i + 1 !== row && j + 1 !== col ? String(i + 1) + (j + 1) : "")))
    .join(" ");
  const cut: Board = { ...grid("A", values, remaining), cut: [row, col] };
  const small = minor.map((r) => r.join(" ")).join("/");
  const frames: Frame[] = [
    ["Localizamos la casilla de partida", grid("A", values, String(row) + col), `Fila ${row}, columna ${col}`],
    ["Tachamos su fila y su columna", cut, "Leemos las cuatro casillas que quedan, en orden."],
    ["Calculamos la diagonal principal", cut, `${es(a)} · (${es(d)}) = ${es(a * d)}`, grid("Menor", small, diag)],
    ["Multiplicamos la otra diagonal", cut, `${es(b)} · ${es(c)} = ${es(b * c)}`, grid("Menor", small, "", cross)],
    ["Restamos los productos", grid("Menor", small, diag, cross), `${es(a * d)} − (${es(b * c)}) = ${es(det)}`],
  ];
  if (signed)
    frames.push([
      "Aplicamos el signo de la posición original",
      grid("Signos", "+ - +/- + -/+ - +", String(row) + col),
      `${row} + ${col} = ${row + col}   →   adjunto = ${sign < 0 ? "−" : "+"}(${es(det)}) = ${es(sign * det)}`,
      grid("Menor", small),
    ]);
  return lesson(
    signed
      ? "El adjunto combina dos datos. Calcula el menor y aplica el signo de la casilla original. Si la suma de sus índices es impar, cambia el signo del menor."
      : "El menor complementario es el determinante que queda al eliminar una fila y una columna. Mantén el orden de las casillas que sobreviven.",
    frames,
  );
}

export const detPages = {
  orderTwo: lesson(
    "El determinante de una matriz cuadrada es un número. En orden 2 multiplicamos en diagonal y restamos. Su valor absoluto mide el área del paralelogramo formado por las columnas.",
    [
      ["Localiza las dos diagonales", grid("A", "a b/c d", diag, cross), "|A| = a · d − b · c"],
      ["Multiplica en la diagonal principal", grid("A", product2, diag), "2 · 3 = 6"],
      ["Multiplica en la otra diagonal", grid("A", product2, "", cross), "1 · 1 = 1"],
      ["Resta el segundo producto al primero", grid("A", product2, diag, cross), "|A| = 6 − 1 = 5"],
      ["Cada columna dibuja un lado", columns("Columnas de A", product2), "Área = 5 unidades cuadradas", area(product2)],
    ],
  ),
  zero: lesson(
    "Cuando las columnas son proporcionales, los dos lados quedan sobre una misma recta. La figura pierde su altura y el determinante se anula.",
    [
      ["Dejamos libre el número k", grid("A", "2 k/3 6", diag, cross), "|A| = 2 · 6 − 3 · k"],
      ["Buscamos un determinante nulo", grid("A", "2 k/3 6", "", cross), "12 − 3k = 0"],
      ["Despejamos k", columns("A", "2 4/3 6"), "3k = 12    →    k = 4"],
      [
        "La segunda columna es el doble de la primera",
        columns("A", "2 4/3 6"),
        "12 − 12 = 0    →    área nula",
        area("2 4/3 6"),
      ],
    ],
  ),
  sarrus: sarrus(),
  transpose: lesson(
    "Trasponer convierte filas en columnas sin cambiar el determinante. Por eso las propiedades que se aplican a una fila sirven también para una columna.",
    [
      [
        "La primera fila pasa a la primera columna",
        grid("A", "2 1/5 4", "11 12"),
        "El 2 y el 1 mantienen su orden.",
        grid("Traspuesta", "2 ?/1 ?", first),
      ],
      [
        "La segunda fila pasa a la segunda columna",
        grid("A", "2 1/5 4", "", "21 22"),
        "El 5 queda encima del 4.",
        grid("Traspuesta", "2 5/1 4", "", second),
      ],
      ["El producto principal se conserva", grid("A", "2 1/5 4", diag), "2 · 4 = 8", grid("Traspuesta", "2 5/1 4", diag)],
      compare("Trasponer conserva el determinante", [
        [grid("A · Original", "2 1/5 4", "11 12", "21 22"), "|A| = 2 · 4 − 1 · 5 = 3"],
        [grid("B · Traspuesta", "2 5/1 4", first, second), "|B| = 2 · 4 − 5 · 1 = 3"],
      ], "|B| = |A| = 3"),
    ],
  ),
  scale: lesson(
    "Al multiplicar una sola fila o columna por k, cada producto del determinante recibe ese factor una vez. Un factor negativo también invierte el signo.",
    [
      ["Partimos de dos columnas", columns("A", "2 1/0 2"), "|A| = 2 · 2 − 1 · 0 = 4", area("2 1/0 2")],
      [
        "Duplicamos solo la columna azul",
        grid("Antes", "2 1/0 2", first),
        "2 · (2, 0) = (4, 0)",
        grid("Después", "4 1/0 2", first),
      ],
      [
        "La altura es la misma y la base es el doble",
        columns("Nueva matriz", "4 1/0 2"),
        "4 · 2 − 1 · 0 = 8",
        area("4 1/0 2"),
      ],
      <Svg key="compare" label="Comparamos los determinantes">
        <T x={240} y={24} size={18} bold>Comparamos los determinantes</T>
        <BoardView board={grid("A · Original", "2 1/0 2", first)} center={114} single={false} />
        <BoardView board={grid("B · Primera columna doble", "4 1/0 2", first)} center={366} single={false} />
        <T x={240} y={150} size={18} bold color={BLUE}>× 2 →</T>
        <T x={114} y={225} size={17} bold>|A| = <tspan fill={BLUE}>2</tspan> · 2 − 1 · 0 = 4</T>
        <T x={366} y={225} size={17} bold>|B| = <tspan fill={BLUE}>4</tspan> · 2 − 1 · 0 = 8</T>
        <T x={240} y={275} size={20} bold color={green}>|B| = 2 · |A| = 2 · 4 = 8</T>
      </Svg>,
    ],
  ),
  split: lesson(
    "Podemos descomponer una columna que es suma de dos vectores. La otra columna debe permanecer idéntica en los dos determinantes. En general, el determinante de una suma de matrices no es la suma de sus determinantes.",
    [
      ["Descomponemos la columna naranja", columns("Original", "3 1/0 5"), "(1, 5) = (0, 2) + (1, 3)"],
      ["Conservamos la primera columna", columns("Primer sumando", "3 0/0 2"), "3 · 2 − 0 · 0 = 6", area("3 0/0 2")],
      ["Usamos la otra parte de la suma", columns("Segundo sumando", "3 1/0 3"), "3 · 3 − 1 · 0 = 9", area("3 1/0 3")],
      ["Recuperamos la columna original", columns("Original", "3 1/0 5"), "3 · 5 − 1 · 0 = 15", area("3 1/0 5")],
      compare("Solo se descompone la segunda columna", [
        [columns("A · Original", "3 1/0 5"), "|A| = 3 · 5 − 1 · 0 = 15"],
        [columns("B · Primera parte", "3 0/0 2"), "|B| = 3 · 2 − 0 · 0 = 6"],
        [columns("C · Segunda parte", "3 1/0 3"), "|C| = 3 · 3 − 1 · 0 = 9"],
      ], "|A| = |B| + |C| = 6 + 9 = 15"),
    ],
  ),
  swap: lesson(
    "Al intercambiar dos filas o dos columnas se invierte el signo del determinante. El área se conserva, pero cambia la orientación.",
    [
      ["Calculamos el valor inicial", columns("A", original), "1 · 1 − 3 · 2 = −5", area(original)],
      [
        "Cambiamos de sitio las dos columnas",
        columns("Antes", original),
        "C₁ ↔ C₂",
        grid("Después", "3 1/1 2", second, first),
      ],
      compare("El intercambio invierte el signo", [
        [columns("A · Original", original), "|A| = 1 · 1 − 3 · 2 = −5"],
        [grid("B · Columnas cambiadas", "3 1/1 2", second, first), "|B| = 3 · 2 − 1 · 1 = 5"],
      ], "|B| = −|A| = −(−5) = 5", "C₁ ↔ C₂"),
      compare("¿Qué ocurre si las columnas son iguales?", [
        [columns("A · Original", "1 1/2 2"), "|A| = 1 · 2 − 1 · 2 = 0"],
        [grid("B · Tras el intercambio", "1 1/2 2", second, first), "|B| = 1 · 2 − 1 · 2 = 0"],
      ], "|A| = −|A|   →   |A| = 0", "C₁ ↔ C₂"),
    ],
  ),
  dependent: lesson(
    "Una columna que se puede construir sumando múltiplos de las demás hace que el determinante valga cero. Comprueba la relación en todas las filas.",
    [
      ["Comparamos las tres columnas", grid("A", rowSum, "11 21 31", "12 22 32", "13 23 33"), "¿Es C₃ igual a C₁ + C₂?"],
      ...["4 + 3 = 7", "3 + 1 = 4", "−2 + 7 = 5"].map((calc, k): Frame => [
        "Comprobamos la fila " + (k + 1),
        grid("A", rowSum, k + 1 + "1", k + 1 + "2", k + 1 + "3"),
        calc,
      ]),
      [
        "En las tres filas se cumple la misma relación",
        grid("A", rowSum, "11 21 31", "12 22 32", "13 23 33"),
        "C₃ = C₁ + C₂   →   C₃ − C₁ − C₂ = 0",
      ],
      ["Comprobamos las diagonales descendentes", grid("A", rowSum, diag3), "20 + (−24) + 147 = 143"],
      ["Comprobamos las diagonales ascendentes", grid("A", rowSum, "", "13 22 31"), "(−14) + 112 + 45 = 143"],
      compare("Restamos las dos primeras columnas a la tercera", [
        [grid("A · Columnas dependientes", rowSum, "11 21 31", "12 22 32", "13 23 33"), "|A| = 143 − 143 = 0"],
        [grid("B · Columna nula", "4 3 0/3 1 0/-2 7 0", "11 21 31", "12 22 32", "13 23 33"), "|B| = 0 + 0 + 0 = 0"],
      ], "|A| = |B| = 0"),
    ],
  ),
  shear: lesson(
    "Sumar a una columna un múltiplo de otra conserva el determinante. Sirve para crear ceros antes de desarrollar. La columna que usamos como apoyo permanece fija.",
    [
      ["Queremos anular el 3 de la segunda columna", columns("A", original), "|A| = 1 − 6 = −5"],
      [
        "Restamos tres veces la primera columna",
        grid("Antes", original, "11", "12"),
        "3 − 3 · 1 = 0",
        grid("C₂ − 3C₁", "1 0/2 ?", "", "12"),
      ],
      ["Repetimos abajo", grid("Antes", original, "21", "22"), "1 − 3 · 2 = −5", grid("C₂ − 3C₁", "1 0/2 -5", "", "22")],
      ["El determinante se conserva", columns("Nueva matriz", "1 0/2 -5"), "1 · (−5) − 0 · 2 = −5", area("1 0/2 -5")],
      compare("Restar tres veces la primera columna conserva el valor", [
        [columns("A · Original", original), "|A| = 1 · 1 − 3 · 2 = −5"],
        [columns("B · C₂ − 3C₁", "1 0/2 -5"), "|B| = 1 · (−5) − 0 · 2 = −5"],
      ], "|B| = |A| = −5"),
    ],
  ),
  product: lesson(
    "Para matrices cuadradas del mismo orden podemos multiplicar primero los determinantes. El resultado coincide con el determinante del producto. La misma regla no vale para la suma.",
    [
      ["Calculamos el primer determinante", grid("A", "1 2/2 1", diag, cross), "|A| = 1 − 4 = −3"],
      ["Calculamos el segundo", grid("B", "2 0/0 2", diag, cross), "|B| = 4 − 0 = 4"],
      compare("Multiplicamos los determinantes", [
        [grid("A", "1 2/2 1", diag, cross), "|A| = 1 · 1 − 2 · 2 = −3"],
        [grid("B", "2 0/0 2", diag, cross), "|B| = 2 · 2 − 0 · 0 = 4"],
      ], "|A| · |B| = (−3) · 4 = −12", "·"),
      compare("Comprobamos el determinante del producto", [
        [grid("A", "1 2/2 1", diag, cross), "|A| = 1 · 1 − 2 · 2 = −3"],
        [grid("B", "2 0/0 2", diag, cross), "|B| = 2 · 2 − 0 · 0 = 4"],
        [grid("AB = 2A", "2 4/4 2", diag, cross), "|AB| = 2 · 2 − 4 · 4 = −12"],
      ], "|AB| = |A| · |B| = (−3) · 4 = −12"),
    ],
  ),
  allRows: lesson(
    "En una matriz de orden n hay n filas. Si multiplicas toda la matriz por k, sacas un factor k de cada fila. Por eso el determinante se multiplica por kⁿ.",
    [
      ["Partimos de una matriz de orden 2", columns("A", triangular), "|A| = 1 · 2 − 1 · 0 = 2", area(triangular)],
      compare("Duplicamos la primera fila", [
        [grid("A · Original", triangular, "11 12"), "|A| = 1 · 2 − 1 · 0 = 2"],
        [grid("B · Una fila doble", "2 2/0 2", "11 12"), "|B| = 2 · 2 − 2 · 0 = 4"],
      ], "|B| = 2 · |A| = 2 · 2 = 4", "× 2 →"),
      compare("Duplicamos también la segunda fila", [
        [grid("B · Una fila doble", "2 2/0 2", "", "21 22"), "|B| = 2 · 2 − 2 · 0 = 4"],
        [grid("2A · Dos filas dobles", "2 2/0 4", "", "21 22"), "|2A| = 2 · 4 − 2 · 0 = 8"],
      ], "|2A| = 2 · |B| = 2 · 4 = 8", "× 2 →"),
      ["El área se ha cuadruplicado", columns("2A", "2 2/0 4"), "|2A| = 2² · 2 = 8", area("2 2/0 4")],
      compare("En orden 2 aparecen dos factores", [
        [columns("A · Original", triangular), "|A| = 1 · 2 − 1 · 0 = 2"],
        [columns("2A", "2 2/0 4"), "|2A| = 2 · 4 − 2 · 0 = 8"],
      ], "|2A| = 2 · 2 · |A| = 4 · 2 = 8", "× 2 →"),
      compare("En orden 3 aparecen tres factores", [
        [grid("I de orden 3", "1 0 0/0 1 0/0 0 1", diag3), "|I| = 1 · 1 · 1 = 1"],
        [grid("2I", "2 0 0/0 2 0/0 0 2", diag3), "|2I| = 2 · 2 · 2 = 8"],
      ], "|2I| = 2 · 2 · 2 · |I| = 8 · 1 = 8", "× 2 →"),
    ],
  ),
  reciprocal: lesson(
    "La inversa deshace la transformación. Al multiplicar una matriz por su inversa obtenemos la identidad, cuyo determinante vale 1. Solo podemos despejar si el determinante original es distinto de cero.",
    [
      ["Calculamos el determinante de A", grid("A", triangular, diag, cross), "|A| = 2"],
      [
        "El producto tiene que ser la identidad",
        grid("A", triangular),
        "|A| · det(inversa) = 1",
        grid("Identidad", "1 0/0 1", diag),
      ],
      [
        "Dividimos entre el determinante original",
        grid("A", triangular),
        "det(inversa) = 1 / 2",
        grid("Inversa", "1 -0,5/0 0,5", diag),
      ],
      compare("El determinante de la inversa es el recíproco", [
        [grid("A · Original", triangular, diag, cross), "|A| = 1 · 2 − 1 · 0 = 2"],
        [grid("B · Inversa de A", "1 -0,5/0 0,5", diag, cross), "|B| = 1 · 0,5 − (−0,5) · 0 = 0,5"],
      ], "|B| = 1 / |A| = 1 / 2 = 0,5"),
    ],
  ),
  minor: minorSteps(example3, 2, 2, false),
  signs: lesson(
    "El signo de un adjunto depende de la posición, no del número de la casilla. Suma el índice de fila y el de columna. Una suma par conserva el menor y una impar lo cambia de signo.",
    [
      ["Empezamos con un signo positivo", grid("Signos", "+ ? ?/? ? ?/? ? ?", "11"), "1 + 1 = 2   →   par"],
      [
        "Alternamos a lo largo de la fila",
        grid("Signos", "+ - +/? ? ?/? ? ?", "11 13", "", "", "12"),
        "1 + 2 = 3   →   impar",
      ],
      [
        "También alternamos al bajar",
        grid("Signos", "+ - +/- + -/+ - +", "11 13 22 31 33", "", "", "12 21 23 32"),
        "3 + 2 = 5   →   signo negativo",
      ],
      [
        "Buscamos la fila 2 y la columna 1",
        grid("Signos", "+ - +/- + -/+ - +", "", "", "", "21"),
        "2 + 1 = 3   →   A₂₁ = −α₂₁",
      ],
    ],
  ),
  signedMinor: minorSteps(example3, 2, 1, true),
  expand: lesson(
    "Para desarrollar por una fila, multiplica cada elemento por su adjunto y suma. Si un elemento vale cero, su término desaparece. Se puede hacer lo mismo por una columna.",
    [
      ["Elegimos la primera fila", grid("A", "3 0 5/2 7 0/4 0 1", "11 12 13"), "|A| = 3 · A₁₁ + 0 · A₁₂ + 5 · A₁₃"],
      [
        "Calculamos el primer adjunto",
        grid("A", "3 0 5/2 7 0/4 0 1", "11", "", "22 23 32 33"),
        "A₁₁ = 7 · 1 − 0 · 0 = 7",
        grid("Menor", "7 0/0 1", diag),
      ],
      ["El término central vale cero", grid("A", "3 0 5/2 7 0/4 0 1", "", "12"), "0 · A₁₂ = 0"],
      [
        "Calculamos el último adjunto",
        grid("A", "3 0 5/2 7 0/4 0 1", "13", "", "21 22 31 32"),
        "A₁₃ = 2 · 0 − 7 · 4 = −28",
        grid("Menor", "2 7/4 0", "", cross),
      ],
      ["Sumamos los productos", grid("A", "3 0 5/2 7 0/4 0 1", "11", "", "13"), "|A| = 3 · 7 + 5 · (−28) = −119"],
    ],
  ),
  sparse: lesson(
    "Busca la fila o la columna con más ceros. En este ejemplo solo hace falta calcular un adjunto. Recuerda que su signo viene de la posición original.",
    [
      ["La segunda columna tiene dos ceros", grid("A", "1 0 2/3 0 1/2 4 5", "12 22", "32"), "|A| = 4 · A₃₂"],
      [
        "Tachamos la fila 3 y la columna 2",
        { ...grid("A", "1 0 2/3 0 1/2 4 5", "11 13 21 23"), cut: [3, 2] },
        "1 · 1 − 2 · 3 = −5",
        grid("Menor", "1 2/3 1", diag, cross),
      ],
      [
        "La posición tiene signo negativo",
        grid("Signos", "+ - +/- + -/+ - +", "", "", "", "32"),
        "3 + 2 = 5   →   A₃₂ = −(−5) = 5",
      ],
      ["Multiplicamos por la entrada original", grid("A", "1 0 2/3 0 1/2 4 5", "", "32"), "|A| = 4 · 5 = 20"],
    ],
  ),
  createZeros: lesson(
    "Si no hay una línea cómoda, créala. Restar a una fila un múltiplo de otra conserva el determinante. Luego desarrolla por la columna con más ceros.",
    [
      ["Usamos el 1 superior como pivote", grid("A", "1 2 1/2 5 3/3 7 5", "11", "21 31"), "Queremos anular el 2 y el 3."],
      [
        "Restamos dos veces la primera fila",
        grid("Antes", "1 2 1/2 5 3/3 7 5", "11 12 13", "21 22 23"),
        "F₂ − 2F₁ = (0, 1, 1)",
        grid("Después", "1 2 1/0 1 1/3 7 5", "", "", "21 22 23"),
      ],
      [
        "Restamos tres veces la primera fila",
        grid("Antes", "1 2 1/0 1 1/3 7 5", "11 12 13", "31 32 33"),
        "F₃ − 3F₁ = (0, 1, 2)",
        grid("Después", "1 2 1/0 1 1/0 1 2", "", "", "31 32 33"),
      ],
      [
        "Desarrollamos por la primera columna",
        grid("A transformada", "1 2 1/0 1 1/0 1 2", "11 21 31", "", "22 23 32 33"),
        "|A| = 1 · (2 − 1) = 1",
        grid("Menor", "1 1/1 2", diag, cross),
      ],
    ],
  ),
  diagonal: lesson(
    "En una matriz triangular, todos los elementos de un lado de la diagonal principal son cero. El único producto que puede sobrevivir es el de la diagonal. Esta regla también vale para la triangular inferior.",
    [
      [
        "Localizamos los ceros bajo la diagonal",
        grid("Triangular superior", upper, "21 31 32"),
        "Podemos desarrollar por la primera columna.",
      ],
      [
        "El primer factor es 1",
        grid("A", upper, "11", "", "22 23 32 33"),
        "|A| = 1 · (4 · 6 − 5 · 0)",
        grid("Menor", "4 5/0 6", diag, cross),
      ],
      ["Quedan los tres factores de la diagonal", grid("A", upper, "", "", "11 22 33"), "|A| = 1 · 4 · 6 = 24"],
      ["La identidad es un caso particular", grid("I", "1 0 0/0 1 0/0 0 1", "", "", diag3), "|I| = 1 · 1 · 1 = 1"],
    ],
  ),
  orderFour: lesson(
    "A partir del orden 4 no se puede usar Sarrus. Si la matriz es triangular, basta recorrer la diagonal. De lo contrario, podemos triangular con operaciones por filas controlando cómo cambia el determinante.",
    [
      ...["1", "1 · (−1) = −1", "(−1) · 2 = −2", "(−2) · (−2) = 4"].map((calc, k): Frame => [
        "Multiplicamos hasta la fila " + (k + 1),
        grid("Orden 4", "1 2 3 4/0 -1 -2 -3/0 0 2 3/0 0 0 -2", ["11", "22", "33", "44"].slice(0, k + 1).join(" ")),
        calc,
      ]),
      [
        "Otro ejemplo con una incógnita",
        grid("Buscamos |A| = 24", "1 2 3 4/0 2 1 0/0 0 4 3/0 0 0 a", "11 22 33", "44"),
        "1 · 2 · 4 · a = 24   →   a = 3",
      ],
    ],
  ),
  rowRules: lesson(
    "Antes de triangular, distingue las tres operaciones. Sumar un múltiplo de otra fila conserva el valor. Intercambiar dos filas invierte el signo. Escalar una fila multiplica el determinante por el mismo factor.",
    [
      ["Calculamos el punto de partida", grid("A", "1 2/2 5", diag, cross), "|A| = 5 − 4 = 1"],
      compare("Restamos dos veces la primera fila a la segunda", [
        [grid("A · Original", "1 2/2 5", "11 12", "21 22"), "|A| = 1 · 5 − 2 · 2 = 1"],
        [grid("B · F₂ − 2F₁", "1 2/0 1", "11 12", "21 22"), "|B| = 1 · 1 − 2 · 0 = 1"],
      ], "|B| = |A| = 1"),
      compare("Volvemos a A e intercambiamos filas", [
        [grid("A · Original", "1 2/2 5", "11 12", "21 22"), "|A| = 1 · 5 − 2 · 2 = 1"],
        [grid("B · Filas cambiadas", "2 5/1 2", "21 22", "11 12"), "|B| = 2 · 2 − 5 · 1 = −1"],
      ], "|B| = −|A| = −1", "F₁ ↔ F₂"),
      compare("Volvemos a A y triplicamos la fila 1", [
        [grid("A · Original", "1 2/2 5", "11 12"), "|A| = 1 · 5 − 2 · 2 = 1"],
        [grid("B · Primera fila triple", "3 6/2 5", "11 12"), "|B| = 3 · 5 − 6 · 2 = 3"],
      ], "|B| = 3 · |A| = 3 · 1 = 3", "× 3 →"),
    ],
  ),
  polynomial: lesson(
    "Las operaciones por filas también sirven cuando hay letras. Buscamos diferencias que cancelen términos y mantenemos los factores visibles para reconocer los valores que anulan el determinante.",
    [
      [
        "Comparamos las filas con la primera",
        grid("A", "a a a/a+b a a/a a+c a", "11 12 13", "21 32"),
        "Solo dos casillas son distintas de a.",
      ],
      [
        "Restamos la primera fila a la segunda",
        grid("F₂ → F₂ − F₁", "a a a/b 0 0/a a+c a", "", "21 22 23"),
        "(a + b) − a = b",
      ],
      ["Hacemos lo mismo en la tercera", grid("F₃ → F₃ − F₁", "a a a/b 0 0/0 c 0", "", "31 32 33"), "(a + c) − a = c"],
      [
        "Desarrollamos por la última columna",
        grid("Solo queda a", "a a a/b 0 0/0 c 0", "13", "", "21 22 31 32"),
        "El signo de la posición (1, 3) es positivo.",
        grid("Menor", "b 0/0 c", diag),
      ],
      [
        "Multiplicamos los tres factores",
        grid("Matriz transformada", "a a a/b 0 0/0 c 0", "", "", "13 21 32"),
        "|A| = a · (b · c − 0) = abc",
      ],
    ],
  ),
  singular: lesson(
    "Una matriz cuadrada es invertible exactamente cuando su determinante es distinto de cero. Para encontrar las excepciones, igualamos a cero cada factor del determinante.",
    [
      ["La matriz es triangular", grid("A", "a 1 1/0 a 1/0 0 a−2", diag3), "|A| = a · a · (a − 2)"],
      ["El primer factor se anula con a = 0", grid("a = 0", "0 1 1/0 0 1/0 0 -2", "", "", "", "11 22"), "0² · (−2) = 0"],
      ["El último factor se anula con a = 2", grid("a = 2", "2 1 1/0 2 1/0 0 0", "", "", "", "33"), "2² · (2 − 2) = 0"],
      [
        "Los demás valores sí dan inversa",
        grid("Por ejemplo, a = 3", "3 1 1/0 3 1/0 0 1", "", "", diag3),
        "3² · (3 − 2) = 9 ≠ 0",
      ],
    ],
  ),
  equation: lesson(
    "Una ecuación con determinantes se convierte en una ecuación numérica. Al despejar un cuadrado, comprueba los dos signos posibles.",
    [
      ["Buscamos un determinante igual a 10", grid("A", "x 2/3 x", diag, cross), "x · x − 2 · 3 = 10"],
      ["Sumamos 6 en los dos miembros", grid("A", "x 2/3 x", diag), "x² − 6 = 10   →   x² = 16"],
      ["Comprobamos la raíz positiva", grid("x = 4", "4 2/3 4", diag, cross), "4 · 4 − 6 = 10"],
      ["Comprobamos la raíz negativa", grid("x = −4", "-4 2/3 -4", diag, cross), "(−4) · (−4) − 6 = 10"],
      [
        "Las dos soluciones son válidas",
        grid("x = 4", "4 2/3 4", diag),
        "x = 4   o   x = −4",
        grid("x = −4", "-4 2/3 -4", diag),
      ],
    ],
  ),
  cofactorMatrix: lesson(
    "En esta lección llamamos adjunta a la matriz de los adjuntos. Para cada posición, tacha su fila y su columna en A. En orden 2 sobrevive un número. Aplica el signo y coloca el resultado en la posición de partida.",
    [
      ...["A₁₁ = +4", "A₁₂ = −1", "A₂₁ = −5", "A₂₂ = +2"].map((calc, k): Frame => {
        const row = Math.floor(k / 2) + 1,
          col = (k % 2) + 1;
        const built = ["4 ?/? ?", "4 -1/? ?", "4 -1/-5 ?", "4 -1/-5 2"][k]!;
        return [
          `Tachamos la fila ${row} y la columna ${col}`,
          { ...grid("A", adj, String(3 - row) + (3 - col)), cut: [row, col] },
          calc,
          grid("Adjunta", built, String(row) + col),
        ];
      }),
      [
        "Los signos negativos están fuera de la diagonal",
        grid("Signos", "+ -/- +", diag, "", "", cross),
        "Cada adjunto ocupa su posición original.",
        grid("Adjunta", cofactors, diag, "", "", cross),
      ],
    ],
  ),
  adjProduct: lesson(
    "Primero trasponemos la matriz de los adjuntos. Al multiplicar A por esa traspuesta, la diagonal contiene el determinante de A y las otras casillas se anulan.",
    [
      ["El determinante de A es 3", grid("A", adj, diag, cross), "2 · 4 − 5 · 1 = 3"],
      [
        "Trasponemos la adjunta",
        grid("Adjunta", cofactors, "12", "21"),
        "Intercambiamos las entradas de fuera de la diagonal.",
        grid("Traspuesta", transposed, "21", "12"),
      ],
      ...["2 · 4 + 5 · (−1) = 3", "2 · (−5) + 5 · 2 = 0", "1 · 4 + 4 · (−1) = 0", "1 · (−5) + 4 · 2 = 3"].map(
        (calc, k): Frame => [
          `Fila ${Math.floor(k / 2) + 1} por columna ${(k % 2) + 1}`,
          grid("A", adj, k < 2 ? "11" : "21", k < 2 ? "12" : "22"),
          calc,
          grid("Traspuesta", transposed, k % 2 ? "12" : "11", k % 2 ? "22" : "21"),
          "·",
        ],
      ),
      [
        "Reunimos los cuatro resultados",
        grid("Producto", "3 0/0 3", "", "", diag),
        "A · Adj(A)ᵗ = 3I",
        grid("Identidad", "1 0/0 1", diag),
        "= 3 ·",
      ],
    ],
  ),
  cofactorThree: minorSteps("2 -1 0/-1 0 2/1 1 1", 2, 2, true),
  inverse: lesson(
    "Si el determinante no es cero, calcula la adjunta, traspón sus filas y columnas y divide cada casilla por el determinante. El producto con A debe ser la identidad.",
    [
      ["Comprobamos que hay inversa", grid("A", adj, diag, cross), "|A| = 8 − 5 = 3 ≠ 0"],
      [
        "Calculamos los adjuntos con sus signos",
        grid("A", adj, diag, cross),
        "Fuera de la diagonal, cambiamos el signo del menor.",
        grid("Adjunta", cofactors, diag, cross),
      ],
      [
        "Trasponemos la adjunta",
        grid("Adjunta", cofactors, "12", "21"),
        "La primera fila pasa a ser la primera columna.",
        grid("Traspuesta", transposed, "21", "12"),
      ],
      [
        "Dividimos cada entrada entre 3",
        grid("Traspuesta", transposed, "11 12", "21 22"),
        "Inversa = (1 / 3) · Adj(A)ᵗ",
        grid("Inversa", "4⁄3 -5⁄3/-1⁄3 2⁄3", "11 12", "21 22"),
      ],
    ],
  ),
  shortcut: lesson(
    "En orden 2 podemos combinar la adjunta y la traspuesta en un solo paso. Intercambia los dos números de la diagonal principal y cambia el signo de los otros dos. Al final divide por el determinante.",
    [
      [
        "Intercambiamos la diagonal",
        grid("A", "a b/c d", "11", "22"),
        "a y d cambian de sitio.",
        grid("Paso intermedio", "d b/c a", "22", "11"),
      ],
      [
        "Cambiamos los otros dos signos",
        grid("Paso intermedio", "d b/c a", "", "", cross),
        "b pasa a −b y c pasa a −c.",
        grid("Numerador", "d -b/-c a", "", "", cross),
      ],
      [
        "Probamos con números",
        grid("A", "1 1/2 1", diag, cross),
        "|A| = 1 − 2 = −1",
        grid("Numerador", "1 -1/-2 1", diag, cross),
      ],
      [
        "Dividimos entre −1",
        grid("Numerador", "1 -1/-2 1", diag, cross),
        "Cambian los cuatro signos.",
        grid("Inversa", "-1 1/2 -1", diag, cross),
      ],
    ],
  ),
  verify: lesson(
    "Multiplica la matriz original por tu candidata a inversa. Comprueba los cuatro valores. En la diagonal deben aparecer unos y fuera de ella, ceros.",
    [
      ...["1 · (−1) + 1 · 2 = 1", "1 · 1 + 1 · (−1) = 0", "2 · (−1) + 1 · 2 = 0", "2 · 1 + 1 · (−1) = 1"].map(
        (calc, k): Frame => [
          `Comprobamos la casilla (${Math.floor(k / 2) + 1}, ${(k % 2) + 1})`,
          grid("A", "1 1/2 1", k < 2 ? "11" : "21", k < 2 ? "12" : "22"),
          calc,
          grid("Inversa", "-1 1/2 -1", k % 2 ? "12" : "11", k % 2 ? "22" : "21"),
          "·",
        ],
      ),
      ["El producto es la identidad", grid("Resultado", "1 0/0 1", "", "", diag), "La inversa es correcta."],
    ],
  ),
  rank: lesson(
    "Un menor de orden k es el determinante de una submatriz cuadrada de k filas y k columnas. El rango es el mayor orden para el que existe un menor distinto de cero.",
    [
      [
        "Contamos las filas y columnas",
        grid("A", "1 3/0 -2/5 -1/-2 3", first, second),
        "Cuatro filas y dos columnas. Rango ≤ 2.",
      ],
      [
        "Elegimos las dos primeras filas",
        grid("A", "1 3/0 -2/5 -1/-2 3", block),
        "Usamos las dos columnas.",
        grid("Submatriz", "1 3/0 -2", block),
      ],
      ["Calculamos el menor", grid("Submatriz", "1 3/0 -2", diag, cross), "1 · (−2) − 3 · 0 = −2 ≠ 0"],
      [
        "Hemos alcanzado el máximo posible",
        grid("A", "1 3/0 -2/5 -1/-2 3", "", "", block),
        "Rango ≥ 2 y rango ≤ 2   →   rango = 2",
      ],
    ],
  ),
  border: lesson(
    "Orlar un menor consiste en añadir una fila y una columna. Si encontramos un menor mayor que tampoco se anula, el rango aumenta al menos hasta ese orden. Si uno se anula, prueba las demás ampliaciones posibles.",
    [
      ["El menor de partida vale −3", grid("B", large, block), "1 · 1 − 2 · 2 = −3", grid("Orden 2", "1 2/2 1", block)],
      [
        "Añadimos la tercera fila y la tercera columna",
        grid("B", large, block, "13 23 31 32 33"),
        "La zona naranja amplía el menor.",
        grid("Orden 3", "1 2 -3/2 1 0/-2 -1 3", block, "13 23 31 32 33"),
      ],
      [
        "Sumamos la fila 2 a la fila 3",
        grid("Antes", "1 2 -3/2 1 0/-2 -1 3", "21 22 23", "31 32 33"),
        "F₃ + F₂ = (0, 0, 3)",
        grid("Después", "1 2 -3/2 1 0/0 0 3", "", "", "31 32 33"),
      ],
      [
        "Desarrollamos por la última fila",
        grid("Orden 3", "1 2 -3/2 1 0/0 0 3", block, "33"),
        "3 · (−3) = −9 ≠ 0   →   rango = 3",
      ],
    ],
  ),
  bound: lesson(
    "Una submatriz cuadrada necesita tantas filas como columnas. Por eso el rango nunca supera la menor de las dos dimensiones. Tener espacio para un menor no garantiza que sea distinto de cero.",
    [
      ["Hay cuatro filas disponibles", grid("B", large, "11 12 13", "21 22 23"), "Podemos elegir cuatro filas, pero…"],
      [
        "Solo tenemos tres columnas",
        grid("B", large, "11 21 31 41", "12 22 32 42", "13 23 33 43"),
        "No cabe una submatriz de 4 × 4.",
      ],
      [
        "Probamos una submatriz de 3 × 3",
        grid("B", large, "", "", "11 12 13 21 22 23 31 32 33"),
        "El menor anterior vale −9.",
      ],
      [
        "Ya no hace falta buscar más",
        grid("Orden máximo", "1 2 -3/2 1 0/-2 -1 3", "", "", diag3),
        "Rango = 3 = mínimo de 4 y 3",
      ],
    ],
  ),
  cases: lesson(
    "El determinante de orden 3 decide cuándo el rango es máximo. Si se anula, hay que estudiar los menores de orden 2 para distinguir los casos especiales.",
    [
      ["El parámetro aparece en la diagonal", grid("A", parameter, diag3), "Calculamos el determinante por Sarrus."],
      ["Sumamos los tres productos descendentes", grid("A", parameter, diag3), "a³ + 1 + 1 = a³ + 2"],
      [
        "Restamos los tres productos ascendentes",
        grid("A", parameter, "", "", "", "13 22 31"),
        "a³ + 2 − (a + a + a) = a³ − 3a + 2",
      ],
      ["Factorizamos para localizar los ceros", grid("A", parameter, diag3), "a³ − 3a + 2 = (a − 1)² · (a + 2)"],
      [
        "Separamos los dos casos especiales",
        grid("a = 1", "1 1 1/1 1 1/1 1 1", diag3),
        "Si a ≠ 1 y a ≠ −2, el rango es 3.",
        grid("a = −2", "-2 1 1/1 -2 1/1 1 -2", "", diag3),
        "o",
      ],
    ],
  ),
  one: lesson(
    "Para a = 1 se anula el determinante de orden 3. Comprueba qué sucede con cualquier pareja de filas y busca después una casilla no nula.",
    [
      [
        "Sustituimos a por 1",
        grid("A", parameter, diag3),
        "(1 − 1)² · (1 + 2) = 0",
        grid("a = 1", "1 1 1/1 1 1/1 1 1", diag3),
      ],
      [
        "Tomamos dos filas y dos columnas",
        grid("A", "1 1 1/1 1 1/1 1 1", block),
        "1 · 1 − 1 · 1 = 0",
        grid("Menor", "1 1/1 1", diag, cross),
      ],
      [
        "Todas las filas son iguales",
        grid("A", "1 1 1/1 1 1/1 1 1", "11 12 13", "21 22 23", "31 32 33"),
        "Todos los menores de orden 2 valen cero.",
      ],
      ["Una casilla basta para el orden 1", grid("A", "1 1 1/1 1 1/1 1 1", "", "", "11"), "1 ≠ 0   →   rango = 1"],
    ],
  ),
  minusTwo: lesson(
    "Para a = −2 también se anula el determinante de orden 3. Ahora basta encontrar un menor de orden 2 distinto de cero para determinar el rango.",
    [
      [
        "Sustituimos a por −2",
        grid("A", parameter, diag3),
        "(−2 − 1)² · (−2 + 2) = 0",
        grid("a = −2", "-2 1 1/1 -2 1/1 1 -2", diag3),
      ],
      [
        "Probamos el menor superior izquierdo",
        grid("A", "-2 1 1/1 -2 1/1 1 -2", block),
        "El rango es menor que 3.",
        grid("Orden 2", "-2 1/1 -2", block),
      ],
      ["Este menor sí es distinto de cero", grid("Menor", "-2 1/1 -2", diag, cross), "(−2) · (−2) − 1 · 1 = 3 ≠ 0"],
      [
        "Comparamos los dos valores especiales",
        grid("a = 1", "1 1 1/1 1 1/1 1 1", "", "", "11"),
        "Con 1 el rango es 1. Con −2 el rango es 2.",
        grid("a = −2", "-2 1 1/1 -2 1/1 1 -2", "", "", block),
        "y",
      ],
    ],
  ),
};
