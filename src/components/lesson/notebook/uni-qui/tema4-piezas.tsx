"use client";

import { DraggablePoint } from "../primitives";
import { CAL, Lectura } from "../uni-calc/dibujo";
import { Lienzo, T } from "../uni-myt/dibujo";
import { BarrasP, GAS, Recipiente, VAPOR, estadoVapor } from "./recipiente";
import { EMBOLO as E } from "./tema4";

/** Reto con émbolo que se arrastra: gas seco (opcional) y vapor. */
export function RetoEmbolo({ label, V, gas = 0, vapor, pv, onChange }: { label: string; V: number; gas?: number; vapor: number; pv: number; onChange: (V: number) => void }) {
  const s = estadoVapor({ V, gas, vapor, pv });
  const paso = E.h / E.max;
  const top = E.y + E.h - V * paso;
  const max = Math.max(gas / 3, pv) * 1.15;
  const n = (v: number) => String(Math.round(v)).replace(".", ",");
  return (
    <Lienzo label={label} interactive>
      <Recipiente {...E} nivel={V / E.max} gas={gas ? 9 : 0} vapor={8} liquido={s.liquido} vastago={6} />
      <DraggablePoint x={E.x + E.w / 2} y={top - 6} step={paso} label={`Volumen del recipiente: ${V} litros`} hitArea={{ x: E.x, y: top - 24, width: E.w, height: 30 }}
        onMove={(_, y) => onChange(Math.max(E.min, Math.min(E.max, Math.round((E.y + E.h - y - 6) / paso))))} />
      <T x={E.x + E.w / 2} y={305} size={20} bold>{`V = ${V} L`}</T>
      <BarrasP x={gas ? 270 : 320} y={70} h={180} max={gas ? max : pv * 1.3} tope={{ i: gas ? 1 : 0, p: pv, label: `tope ${pv}` }} barras={[
        ...(gas ? [{ label: "aire", p: s.pGas, color: GAS, valor: n(s.pGas) }] : []),
        { label: "vapor", p: s.pVap, color: VAPOR, valor: s.saturado ? undefined : n(s.pVap) },
      ]} />
      <T x={345} y={300} size={15} color={CAL.muted}>presiones en mmHg</T>
      {s.liquido > 0 && <Lectura x={300} y={10} w={150} tone="p" lines={["hay líquido"]} />}
    </Lienzo>
  );
}
