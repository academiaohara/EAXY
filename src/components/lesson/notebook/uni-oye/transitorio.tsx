"use client";

import { CAL } from "../uni-calc/dibujo";
import { Curva, Grafica, type Fn, type Vista } from "../uni-calc/grafica";
import { Lienzo, T } from "../uni-myt/dibujo";
import { Boton } from "../uni-num/boton";

/** Piezas de las lecciones de transitorios, alterna y oscilación forzada. */

/** Circuito de una malla: la fuente a la izquierda y los elementos en serie, con su rótulo. */
export function Malla({ fuente, elementos, nota, label }: { fuente: string; elementos: string[]; nota?: string; label: string }) {
  const ancho = 300 / Math.max(1, elementos.length);
  return (
    <Lienzo label={label}>
      <path d="M90 90 H420 V230 H90 Z" fill="none" stroke={CAL.ink} strokeWidth={3} />
      <circle cx={90} cy={160} r={28} fill={CAL.gTint} stroke={CAL.g} strokeWidth={3} />
      <T x={90} y={167} size={19} bold>{fuente}</T>
      {elementos.map((texto, k) => (
        <g key={texto}>
          <rect x={120 + k * ancho + 8} y={68} width={ancho - 16} height={44} rx={8} fill={CAL.fTint} stroke={CAL.f} strokeWidth={2.5} />
          <T x={120 + k * ancho + ancho / 2} y={96} size={17} bold>{texto}</T>
        </g>
      ))}
      {nota && <T x={255} y={282} size={18} bold>{nota}</T>}
    </Lienzo>
  );
}

/** Gráfica de una o dos curvas; la segunda va discontinua. */
export function Curvas({ label, vista, f, g, xLabel = "t", yLabel }: { label: string; vista: Vista; f: Fn; g?: Fn; xLabel?: string; yLabel: string }) {
  return (
    <Grafica label={label} vista={vista} xLabel={xLabel} yLabel={yLabel}>
      {(e) => (
        <>
          {g && <Curva e={e} f={g} color={CAL.g} dashed />}
          <Curva e={e} f={f} />
        </>
      )}
    </Grafica>
  );
}

/** Reto de un solo valor: se cambia con dos botones y la curva responde. */
export function RetoValor({ label, vista, f, marca, texto, menos, mas, onMenos, onMas, ok, xLabel = "t", yLabel }: {
  label: string; vista: Vista; f: Fn; marca?: { x: number; y: number }; texto: string; menos: string; mas: string;
  onMenos: () => void; onMas: () => void; ok: boolean; xLabel?: string; yLabel: string;
}) {
  return (
    <Grafica label={label} interactive vista={vista} xLabel={xLabel} yLabel={yLabel} area={{ left: 40, right: 466, top: 16, bottom: 250 }}
      overlay={() => (
        <>
          <Boton x={50} y={280} texto="−" label={menos} onPress={onMenos} />
          <text x={240} y={302} textAnchor="middle" fontSize={17} fontWeight={700} fill={CAL.ink}>{texto}</text>
          <Boton x={380} y={280} texto="+" label={mas} onPress={onMas} />
        </>
      )}>
      {(e) => (
        <>
          <Curva e={e} f={f} color={ok ? CAL.ok : CAL.p} />
          {marca && <circle cx={e.X(marca.x)} cy={e.Y(marca.y)} r={7} fill="none" stroke={CAL.bad} strokeWidth={3} />}
        </>
      )}
    </Grafica>
  );
}
