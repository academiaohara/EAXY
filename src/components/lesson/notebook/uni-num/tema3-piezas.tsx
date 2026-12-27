/** Métodos Numéricos; Tema 3: dibujos de las lecciones y de los ejercicios. */
import { CAL, q } from "../uni-calc/dibujo";
import { Hoja } from "../uni-alg/matriz";
import { pulsable } from "../uni-inf/dibujo";
import { T } from "../uni-myt/dibujo";
import { Matriz } from "./lu";
import type { M } from "./metodos-3";

type Filas = (string | number)[][];
const filas = (A: M): Filas => A.map((f) => [...f]);

/** Varias matrices o vectores en fila, centrados; `lineas` se escriben debajo. */
export function Mesa({ label, titulo, piezas, lineas = [] }: {
  label: string;
  titulo?: string;
  piezas: ({ nombre?: string; filas: Filas; cw?: number; marca?: (i: number, j: number) => string | undefined; pivotes?: [number, number][] } | string)[];
  lineas?: (string | [string, string])[];
}) {
  const anchos = piezas.map((p) => (typeof p === "string" ? 34 : (p.filas[0]!.length) * (p.cw ?? 44) + 20));
  const hueco = 8;
  const izq = 240 - (anchos.reduce((s, w) => s + w, 0) + hueco * (piezas.length - 1)) / 2;
  const xs = anchos.map((_, k) => izq + anchos.slice(0, k).reduce((s, w) => s + w + hueco, 0));
  const n = Math.max(...piezas.map((p) => (typeof p === "string" ? 0 : p.filas.length)));
  const alto = n * 32;
  return (
    <Hoja label={label}>
      {titulo && <T x={240} y={34} size={19} bold color={CAL.p}>{titulo}</T>}
      {piezas.map((p, k) => {
        const x0 = xs[k]!;
        if (typeof p === "string") return <T key={k} x={q(x0 + 17)} y={q(80 + alto / 2 + 6)} size={20}>{p}</T>;
        return <Matriz key={k} x={q(x0)} y={80 + (alto - p.filas.length * 32) / 2} nombre={p.nombre} filas={p.filas} cw={p.cw} marca={p.marca} pivotes={p.pivotes} />;
      })}
      {lineas.map((l, k) => {
        const [texto, color] = typeof l === "string" ? [l, CAL.ink] : l;
        return <T key={k} x={240} y={q(Math.max(206, 112 + alto) + 30 * k)} size={17} color={color}>{texto}</T>;
      })}
    </Hoja>
  );
}

/** Matriz con un botón bajo cada columna y a la derecha de cada fila. */
export function NormasReto({ col, fila, ok, onCol, onFila }: { col: number; fila: number; ok: boolean; onCol: (j: number) => void; onFila: (i: number) => void }) {
  const A: M = [[1, -2, 6], [-4, 5, 1], [2, -1, -3]];
  const x = 110, y = 50, cw = 66, ch = 50;
  const sel = ok ? CAL.okTint : CAL.pTint;
  const boton = (bx: number, by: number, activo: boolean, texto: string, label: string, onPress: () => void) => (
    <g key={label} {...pulsable(label, onPress)}>
      <rect x={bx} y={by} width={58} height={34} rx={8} fill={activo ? sel : CAL.card} stroke={activo ? (ok ? CAL.ok : CAL.p) : CAL.cardBorder} strokeWidth={activo ? 2.4 : 1.4} />
      <T x={bx + 29} y={by + 23} size={16} bold={activo}>{texto}</T>
    </g>
  );
  return (
    <Hoja label="Reto: elegir la columna y la fila que dan las normas" interactive>
      <Matriz x={x} y={y} nombre="A" filas={filas(A)} cw={cw} ch={ch} size={20} marca={(i, j) => (i === fila || j === col ? sel : undefined)} />
      {[0, 1, 2].map((j) => boton(x + 10 + j * cw + 4, y + 3 * ch + 18, col === j, `col ${j + 1}`, `Columna ${j + 1} para la norma 1`, () => onCol(j)))}
      {[0, 1, 2].map((i) => boton(x + 3 * cw + 42, y + i * ch + 8, fila === i, `fila ${i + 1}`, `Fila ${i + 1} para la norma infinito`, () => onFila(i)))}
      <T x={240} y={284} size={17} color={CAL.muted}>columna: norma 1; fila: norma infinito</T>
    </Hoja>
  );
}

/** Intervalo en el que queda el error relativo. */
export function Intervalo({ label, bajo, alto, centro, lineas, beat }: { label: string; bajo: string; alto: string; centro: string; lineas: string[]; beat: number }) {
  return (
    <Hoja label={label}>
      {lineas.map((l, k) => <T key={k} x={240} y={52 + 30 * k} size={18}>{l}</T>)}
      <line x1={40} y1={206} x2={440} y2={206} stroke={CAL.axis} strokeWidth={2} />
      <T x={240} y={270} size={17} color={CAL.muted}>{centro}</T>
      {beat >= 1 && (
        <g>
          <line x1={110} y1={206} x2={370} y2={206} stroke={CAL.p} strokeWidth={9} />
          <line x1={110} y1={188} x2={110} y2={224} stroke={CAL.p} strokeWidth={3} />
          <line x1={370} y1={188} x2={370} y2={224} stroke={CAL.p} strokeWidth={3} />
          <T x={110} y={176} size={18} bold color={CAL.p}>{bajo}</T>
          <T x={370} y={176} size={18} bold color={CAL.p}>{alto}</T>
        </g>
      )}
    </Hoja>
  );
}
