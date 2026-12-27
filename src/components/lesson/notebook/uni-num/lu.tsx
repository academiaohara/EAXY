/** Métodos Numéricos; la eliminación de Gauss dibujada: P, L y U cambian a la vez, paso a paso. */
import { CAL, q } from "../uni-calc/dibujo";
import { Hoja, MatrizSvg } from "../uni-alg/matriz";
import { T } from "../uni-myt/dibujo";
import { eliminacion, frac, type M, type PasoLu } from "./metodos-3";

/** Matriz con su nombre encima; `x`, `y` es la esquina superior izquierda. */
export function Matriz({ x, y, nombre, filas, cw = 44, ch = 32, marca, pivotes, size = 17 }: {
  x: number; y: number; nombre?: string; filas: (string | number)[][]; cw?: number; ch?: number;
  marca?: (i: number, j: number) => string | undefined; pivotes?: [number, number][]; size?: number;
}) {
  const ancho = (filas[0]?.length ?? 1) * cw + 20;
  return (
    <g>
      {nombre && <T x={q(x + ancho / 2)} y={y - 12} size={18} bold>{nombre}</T>}
      <MatrizSvg x={x} y={y} filas={filas.map((f) => f.map((v) => (typeof v === "number" ? frac(v) : v)))} cw={cw} ch={ch} marca={marca} pivotes={pivotes} fontSize={size} />
    </g>
  );
}

const F = (i: number) => `F_${i + 1}`;
function rotulo(p: PasoLu): [string, string] {
  if (p.tipo === "inicio") return ["Punto de partida: U = A y L = I", "Debajo de la diagonal de U queremos ceros."];
  if (p.tipo === "permuta") return [`Cambiamos ${F(p.col)} y ${F(p.fila)}`, "Sube la fila con el mayor valor absoluto."];
  const signo = p.m < 0 ? `+ ${frac(-p.m)}` : `− ${frac(p.m)}`;
  return [`${F(p.fila)} ${signo}·${F(p.col)}`, `El multiplicador ${frac(p.m)} se guarda en L.`];
}

/** `hasta` = número de operaciones hechas (0 = datos). Con `pivote` se dibuja además P. */
export function LuPasos({ label, A, pivote = false, hasta }: { label: string; A: M; pivote?: boolean; hasta: number }) {
  const pasos = eliminacion(A, pivote);
  const p = pasos[Math.max(0, Math.min(hasta, pasos.length - 1))]!;
  const n = A.length;
  const cw = pivote ? (n > 3 ? 34 : 50) : 52;
  const ancho = n * cw + 20;
  /** P solo lleva ceros y unos: más estrecha, para que quepan las fracciones de L y U. */
  const cwP = pivote && n <= 3 ? 28 : cw;
  const anchoP = n * cwP + 20;
  const xs = pivote ? [6, 6 + anchoP + 12, 6 + anchoP + ancho + 24] : [240 - ancho - 16, 0, 256];
  const [titulo, detalle] = rotulo(p);
  return (
    <Hoja label={label}>
      <T x={240} y={38} size={19} bold color={CAL.p}>{titulo}</T>
      {pivote && <Matriz x={xs[0]!} y={100} nombre="P" filas={p.P} cw={cwP} ch={36} />}
      <Matriz x={pivote ? xs[1]! : xs[0]!} y={100} nombre="L" filas={p.L} cw={cw} ch={36}
        marca={(i, j) => (p.tipo === "resta" && i === p.fila && j === p.col ? CAL.pTint : undefined)} />
      <Matriz x={xs[2]!} y={100} nombre="U" filas={p.U} cw={cw} ch={36}
        marca={(i) => (p.tipo !== "inicio" && i === p.fila ? CAL.pTint : p.tipo !== "inicio" && i === p.col ? CAL.okTint : undefined)}
        pivotes={p.tipo === "inicio" ? [] : [[p.col, p.col]]} />
      <T x={240} y={262} size={17}>{detalle}</T>
      <T x={240} y={296} size={17} color={CAL.muted}>{pivote ? "PA = LU" : "A = LU"}</T>
    </Hoja>
  );
}
