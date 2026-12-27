/** Química; Tema 3: dibujos que usan varias lecciones y ejercicios. */
import { CAL } from "../uni-calc/dibujo";
import { Grafica, Punto, Rotulo, Segmento } from "../uni-calc/grafica";
import { Pulsador } from "../uni-inf/hardware";
import { Lienzo, T } from "../uni-myt/dibujo";
import { GRUPO14, GRUPO16, type FichasReto } from "./tema3";

export type Atomo = { dx: number; dy: number; s: string; r?: number; fill?: string };

/** Molécula: el primer átomo es el central y se une con todos los demás. */
export function Molecula({ x, y, atomos }: { x: number; y: number; atomos: readonly Atomo[] }) {
  const [c, ...resto] = atomos;
  return (
    <g>
      {resto.map((a, k) => (
        <path key={k} d={`M${x + c!.dx} ${y + c!.dy} L${x + a.dx} ${y + a.dy}`} stroke={CAL.ink} strokeWidth={4} />
      ))}
      {atomos.map((a, k) => (
        <g key={k}>
          <circle cx={x + a.dx} cy={y + a.dy} r={a.r ?? 20} fill={a.fill ?? "#e2e8f0"} stroke={CAL.ink} strokeWidth={2} />
          <T x={x + a.dx} y={y + a.dy + 6} size={17} bold>{a.s}</T>
        </g>
      ))}
    </g>
  );
}

/** Celda cúbica vista en perspectiva, con sus átomos en vértices, centro o caras. */
export function Celda({ x, y, s, tipo, nombre }: { x: number; y: number; s: number; tipo: "simple" | "cuerpo" | "caras"; nombre?: string }) {
  const d = s * 0.42;
  const V = (i: number, j: number, k: number): [number, number] => [x + i * s + k * d, y + j * s - k * d];
  const vertices = [0, 1].flatMap((k) => [0, 1].flatMap((j) => [0, 1].map((i) => V(i, j, k))));
  const caras: [number, number][] = [V(0.5, 0.5, 0), V(0.5, 0.5, 1), V(0, 0.5, 0.5), V(1, 0.5, 0.5), V(0.5, 0, 0.5), V(0.5, 1, 0.5)];
  const aristas = [0, 1].flatMap((a) => [0, 1].flatMap((b) => [
    [V(0, a, b), V(1, a, b)], [V(a, 0, b), V(a, 1, b)], [V(a, b, 0), V(a, b, 1)],
  ]));
  return (
    <g>
      {aristas.map(([p, r], k) => <path key={k} d={`M${p![0]} ${p![1]} L${r![0]} ${r![1]}`} stroke={CAL.muted} strokeWidth={1.8} />)}
      {vertices.map(([cx, cy], k) => <circle key={k} cx={cx} cy={cy} r={s * 0.1} fill={CAL.f} />)}
      {tipo === "cuerpo" && <circle cx={V(0.5, 0.5, 0.5)[0]} cy={V(0.5, 0.5, 0.5)[1]} r={s * 0.14} fill={CAL.bad} />}
      {tipo === "caras" && caras.map(([cx, cy], k) => <circle key={k} cx={cx} cy={cy} r={s * 0.1} fill={CAL.g} />)}
      {nombre && <T x={x + (s + d) / 2} y={y + s + 34} size={17} bold>{nombre}</T>}
    </g>
  );
}

/** Puntos de ebullición de los hidruros de los grupos 14 y 16 frente a la masa molar. */
export function Hidruros({ beat, conH2 = false }: { beat: number; conH2?: boolean }) {
  const grupo = (lista: readonly { f: string; M: number; t: number }[], color: string, e: Parameters<typeof Punto>[0]["e"], dy: number) => (
    <>
      {lista.slice(1).map((h, k) => <Segmento key={h.f} e={e} a={[lista[k]!.M, lista[k]!.t]} b={[h.M, h.t]} color={color} width={2.4} dashed={k === 0} />)}
      {lista.map((h) => (
        <g key={h.f}>
          <Punto e={e} x={h.M} y={h.t} color={color} />
          <Rotulo e={e} x={h.M} y={h.t} dy={h.f === "H₂S" ? 20 : dy} dx={h.f.startsWith("SiH") ? 20 : 6} size={17} bold color={color}>{h.f}</Rotulo>
        </g>
      ))}
    </>
  );
  return (
    <Grafica
      label="Puntos de ebullición de los hidruros frente a la masa molar"
      vista={{ xMin: -4, xMax: 145, yMin: conH2 ? -285 : -195, yMax: 140 }}
      area={{ left: 56, right: 466, top: 16, bottom: 286 }}
      xLabel=""
      yLabel="°C"
      sinCuadricula
      xMarcas={[50, 100].map((v) => ({ v, label: String(v) }))}
      yMarcas={[{ v: -100, label: "−100" }, { v: 100, label: "100" }]}
    >
      {(e) => (
        <>
          <Rotulo e={e} x={58} y={0} dy={-10} size={14} color={CAL.axis}>M (g/mol) →</Rotulo>
          {grupo(GRUPO16, CAL.f, e, -10)}
          {beat >= 1 && grupo(GRUPO14, CAL.g, e, 20)}
          {conH2 && (
            <>
              <Punto e={e} x={2} y={-252.8} color={CAL.bad} />
              <Rotulo e={e} x={2} y={-252.8} dx={24} dy={5} size={17} bold color={CAL.bad}>H₂</Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

/** Reto de fichas: cada fila se cambia pulsando su ficha. */
export function Fichas({ label, reto, valor, ok, onChange }: {
  label: string; reto: FichasReto; valor: readonly number[]; ok: boolean; onChange: (v: number[]) => void;
}) {
  return (
    <Lienzo label={label} interactive>
      {reto.filas.map((f, k) => {
        const y = 24 + k * 72;
        return (
          <g key={f.nombre}>
            <rect x={12} y={y} width={456} height={62} rx={8} fill={CAL.card} stroke={CAL.cardBorder} />
            <T x={28} y={y + 27} size={19} bold anchor="start">{f.nombre}</T>
            <T x={28} y={y + 49} size={15} color={CAL.muted} anchor="start">{f.pie}</T>
            <Pulsador x={300} y={y + 11} w={154} h={40} texto={reto.opciones[valor[k] ?? 0]!} label={f.nombre} ok={ok} size={17}
              onPress={() => onChange(reto.filas.map((_, j) => (j === k ? ((valor[j] ?? 0) + 1) % reto.opciones.length : (valor[j] ?? 0))))} />
          </g>
        );
      })}
    </Lienzo>
  );
}

export const validarFichas = (reto: FichasReto) => (raw: unknown): { v: number[]; checked: boolean } => {
  const s = (raw ?? {}) as { v?: unknown; checked?: unknown };
  const v = s.v;
  const ok = Array.isArray(v) && v.length === reto.filas.length && v.every((n) => Number.isInteger(n) && n >= 0 && n < reto.opciones.length);
  return { v: ok ? (v as number[]) : reto.filas.map(() => 0), checked: s.checked === true };
};
