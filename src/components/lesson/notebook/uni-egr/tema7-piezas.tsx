"use client";

import { CAL } from "../uni-calc/dibujo";
import { Globos, type Marca } from "./conjunto";
import { Rotulo, TINTA } from "./linea";
import type { Montaje } from "./montaje";
import { AA, MONTAJE, R4, RUEDA, RUEDA_1, TENSOR } from "./tema7";
import { Vistas } from "./vistas";

export const MARCAS_TENSOR: readonly Marca[] = [
  { n: 1, en: [7, 30], u: -2, lado: "arriba" }, { n: 2, en: [-4, -6], u: -4, lado: "abajo" }, { n: 3, en: [29, -9], u: 22, lado: "abajo" },
  { n: 4, en: [19, 28], u: 22, lado: "arriba" }, { n: 5, en: [45.5, -12], u: 42, lado: "abajo" }, { n: 6, en: [51, 8], u: 50, lado: "arriba" },
];

/** La polea tensora cortada, con sus marcas. `solo` tiñe una pieza. */
export function Tensor({ marcas = 6, solo, label = "Conjunto de la polea tensora, cortado, con sus marcas" }: { marcas?: number; solo?: number | readonly number[]; label?: string }) {
  return (
    <Vistas modelo={TENSOR} vistas={["alzado"]} cortes={[AA]} titulo={false} margen={[60, 56]} w={480} h={340} label={label}
      tono={(z) => ([solo].flat().includes(z.pz) ? CAL.pTint : undefined)}>
      {(m) => <Globos m={m} marcas={MARCAS_TENSOR.slice(0, marcas)} />}
    </Vistas>
  );
}

export const MARCAS_MONTAJE: readonly Marca[] = [
  { n: 1, en: [3, 29], u: -6, lado: "arriba" }, { n: 2, en: [-5, -4], u: -6, lado: "abajo" }, { n: 3, en: [9, 19], u: 12, lado: "arriba" },
  { n: 4, en: [-0.8, -12], u: 8, lado: "abajo" }, { n: 5, en: [40, -18], u: 42, lado: "abajo" }, { n: 6, en: [34, 11], u: 34, lado: "arriba" },
];

export function Montado({ marcas = 0, tono = [], label = "Eje montado sobre un rodamiento, cortado" }: { marcas?: number; tono?: readonly number[]; label?: string }) {
  return (
    <Vistas modelo={MONTAJE} vistas={["alzado"]} cortes={[AA]} titulo={false} margen={[60, 56]} w={480} h={340} label={label}
      tono={(z) => (tono.includes(z.pz) ? CAL.pTint : undefined)}>
      {(m) => <Globos m={m} marcas={MARCAS_MONTAJE.slice(0, marcas)} />}
    </Vistas>
  );
}

/** Línea primitiva de la rueda, a trazo y punto. */
export function Primitiva({ m, rotulo = false, dp = R4.dp, x = [7, 29] }: { m: Montaje; rotulo?: boolean; dp?: number; x?: readonly [number, number] }) {
  const a = m.vistas.alzado;
  const p = m.vistas.perfil;
  const tp = { stroke: TINTA.corte, strokeWidth: 1.3, strokeDasharray: "12 3 2 3", fill: "none" };
  return (
    <g>
      {a && [1, -1].map((s) => <line key={s} x1={Math.round(a.X(x[0]))} x2={Math.round(a.X(x[1]))} y1={Math.round(a.Y((s * dp) / 2))} y2={Math.round(a.Y((s * dp) / 2))} {...tp} />)}
      {p && <circle cx={Math.round(p.X(0))} cy={Math.round(p.Y(0))} r={Math.round((dp / 2) * p.k)} {...tp} />}
      {a && rotulo && <Rotulo x={Math.round(a.X(30)) + 6} y={Math.round(a.Y(dp / 2)) + 5} anchor="start" size={14}>primitivo</Rotulo>}
    </g>
  );
}

export function RuedaCortada({ primitiva = true, rayado = true }: { primitiva?: boolean; rayado?: boolean }) {
  return (
    <Vistas modelo={RUEDA} vistas={["alzado"]} cortes={[AA]} capas={{ rayado }} margen={[80, 40]} label="Rueda dentada en corte" titulo={false}>
      {(m) => (primitiva ? <Primitiva m={m} rotulo /> : null)}
    </Vistas>
  );
}

export function RuedaDeLado() {
  return (
    <Vistas modelo={RUEDA_1} vistas={["perfil"]} label="Vista de lado de la rueda" w={360} h={330}>
      {(m) => <Primitiva m={m} />}
    </Vistas>
  );
}
