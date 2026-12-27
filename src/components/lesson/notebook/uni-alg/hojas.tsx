"use client";

import type { ComponentProps, ReactNode } from "react";
import { Notebook, Reveal, CheckButton, type NotebookPage } from "../notebook";
import { PageHeading, WorkedSteps } from "../primitives";
import { Feedback } from "../derivadas-1bach/shared";
import { hsub } from "../svg-sub";
import type { NotebookDoubt } from "../tutor";
import { CAL, q } from "../uni-calc/dibujo";
import type { Ejes } from "../uni-calc/grafica";
import { Plano, vistaPlano, type Cx } from "./plano";
import { LEVEL, type Check } from "./tema5";

/**
 * Armazón de las lecciones de los Temas 5 y 6 de Álgebra: hojas de «Explicar» (textos por pasos y dibujo), una de «Cómo se
 * calcula» y, si lo hay, el reto. Cada lección solo aporta sus textos, sus figuras y el estado del reto.
 */

export type HojaTeoria = { titulo: string; eyebrow: string; textos: ReactNode[]; figura: (beat: number) => ReactNode };
export type HojaCalculo = {
  titulo: string;
  /** Rótulo de la hoja (por defecto, «Cómo se calcula; fórmula y proceso»); por ejemplo, «Cómo se decide». */
  eyebrow?: string;
  lead: ReactNode;
  caption: string;
  steps: { tex: string; reason: string }[];
};
export type HojaReto = { titulo: string; lead: ReactNode; caption: string; result: Check | null; onCheck: () => void; figura: ReactNode };

export function Leccion({
  id,
  title,
  level = LEVEL,
  teoria,
  calculo,
  reto,
  dudas,
  onReset,
}: {
  id: string;
  title: string;
  /** Asignatura y tema de la cabecera (por defecto, el Tema 5). */
  level?: string;
  teoria: HojaTeoria[];
  calculo: HojaCalculo;
  /** Sin reto, la lección acaba en «Cómo se calcula». */
  reto?: HojaReto;
  dudas: readonly (readonly NotebookDoubt[])[];
  onReset: () => void;
}) {
  const pages: NotebookPage[] = [
    ...teoria.map((h, k) => ({ title: h.titulo, beats: h.textos.length, tutor: { doubts: dudas[k] } })),
    { title: calculo.titulo, tutor: { doubts: dudas[teoria.length] } },
    ...(reto ? [{ title: reto.titulo, done: reto.result?.ok === true, tutor: { doubts: dudas[teoria.length + 1] } }] : []),
  ];
  return (
    <Notebook lessonId={id} title={title} level={level} pages={pages} onReset={onReset}>
      {(page, beat) => {
        const h = teoria[page];
        if (h)
          return (
            <>
              <PageHeading eyebrow={`Explicar; ${h.eyebrow}`}>{h.titulo}</PageHeading>
              <div className="nb-columns">
                <div>
                  {h.textos.map((texto, k) => (
                    <Reveal key={k} at={k} beat={beat}>
                      {texto}
                    </Reveal>
                  ))}
                </div>
                <div>{h.figura(beat)}</div>
              </div>
            </>
          );
        if (page === teoria.length || !reto)
          return (
            <>
              <PageHeading eyebrow={calculo.eyebrow ?? "Cómo se calcula; fórmula y proceso"}>{calculo.titulo}</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">{calculo.lead}</p>
                  <p className="nb-caption">{calculo.caption}</p>
                </div>
                <WorkedSteps id={`${id}-calculo`} steps={calculo.steps} />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">{reto.titulo}</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">{reto.lead}</p>
                <p className="nb-caption">{reto.caption}</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={reto.onCheck} />
                </div>
                <Feedback result={reto.result} />
              </div>
              <div>{reto.figura}</div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

/** Los enteros no nulos entre `min` y `max`, sin los que caen pegados al borde. */
const enteros = (min: number, max: number) =>
  Array.from({ length: Math.floor(max) - Math.ceil(min) + 1 }, (_, k) => Math.ceil(min) + k)
    .filter((v) => v !== 0 && v - min > 0.15 && max - v > 0.15)
    .map((v) => ({ v, label: String(v).replace("-", "−") }));

/** `Plano` con una marca en cada unidad de los dos ejes: la cuadrícula sale cuadrada y se leen las coordenadas. */
export function PlanoUnidad(props: Omit<ComponentProps<typeof Plano>, "xMarcas" | "yMarcas">) {
  const v = vistaPlano(props.centro?.[0] ?? 0, props.centro?.[1] ?? 0, props.alto);
  return <Plano {...props} xMarcas={enteros(v.xMin, v.xMax)} yMarcas={enteros(v.yMin, v.yMax)} />;
}

/** Texto de una `Hoja` de dibujo, con subíndices a mano. */
export function Tx({
  x,
  y,
  children,
  color = CAL.ink,
  size = 15,
  anchor = "start",
  bold = false,
}: {
  x: number;
  y: number;
  children: ReactNode;
  color?: string;
  size?: number;
  anchor?: "start" | "middle" | "end";
  bold?: boolean;
}) {
  return (
    <text x={x} y={y} fontSize={size} fill={color} textAnchor={anchor} fontWeight={bold ? 700 : undefined}>
      {typeof children === "string" ? hsub(children) : children}
    </text>
  );
}

/** «antes e^{exponente} después» para un rótulo: Unicode no tiene λ ni otras letras en superíndice. */
export function Exp({ antes = "", exponente, despues = "" }: { antes?: string; exponente: string; despues?: string }) {
  return (
    <>
      <tspan>{hsub(`${antes}e`)}</tspan>
      <tspan dy="-0.5em" fontSize="72%">
        {exponente}
      </tspan>
      <tspan dy="0.36em">{despues ? hsub(despues) : "\u200B"}</tspan>
    </>
  );
}

/** Curva (x(t); y(t)) en el plano, con una punta de flecha en t = `flecha` que marca hacia dónde se recorre. */
export function Trayectoria({
  e,
  f,
  desde,
  hasta,
  flecha,
  color = CAL.p,
  width = 2.4,
  dashed = false,
}: {
  e: Ejes;
  f: (t: number) => Cx;
  desde: number;
  hasta: number;
  flecha?: number;
  color?: string;
  width?: number;
  dashed?: boolean;
}) {
  const n = 240;
  const pts = Array.from({ length: n + 1 }, (_, k) => f(desde + ((hasta - desde) * k) / n))
    // Lo que queda muy lejos de la vista no hace falta dibujarlo.
    .filter(([x, y]) => Math.abs(x) < 60 && Math.abs(y) < 60)
    .map(([x, y]) => `${q(e.X(x))},${q(e.Y(y))}`);
  let punta: ReactNode = null;
  if (flecha !== undefined) {
    const a = f(flecha);
    const b = f(flecha + 1e-3);
    const dx = e.X(b[0]) - e.X(a[0]);
    const dy = e.Y(b[1]) - e.Y(a[1]);
    const l = Math.hypot(dx, dy);
    if (l > 0) {
      const [ux, uy] = [dx / l, dy / l];
      const [x, y] = [e.X(a[0]), e.Y(a[1])];
      punta = (
        <polygon
          points={`${q(x + ux * 7)},${q(y + uy * 7)} ${q(x - ux * 4 - uy * 5)},${q(y - uy * 4 + ux * 5)} ${q(x - ux * 4 + uy * 5)},${q(y - uy * 4 - ux * 5)}`}
          fill={color}
        />
      );
    }
  }
  return (
    <g>
      <polyline points={pts.join(" ")} fill="none" stroke={color} strokeWidth={width} strokeLinejoin="round" strokeDasharray={dashed ? "6 5" : undefined} />
      {punta}
    </g>
  );
}

/** ¿Es un punto de la rejilla entera dentro de los límites? (para validar lo guardado). */
export const enRejilla = (v: unknown, min: Cx, max: Cx): v is Cx =>
  Array.isArray(v) && v.length === 2 && v.every((c, k) => Number.isInteger(c) && c >= min[k]! && c <= max[k]!);

/** ¿Es un número de la lista min, min + paso, …, max? */
export const enRango = (v: unknown, min: number, max: number, paso = 1): v is number =>
  typeof v === "number" && v >= min && v <= max && Number.isInteger((v - min) / paso);
