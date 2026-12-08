"use client";

import type { ReactNode } from "react";
import { enCirculo, type Pt } from "./geometry";
import { Compas, Regla, poseCompas } from "./instruments";
import { AMBAR, AZUL, usePaso, type BenchBlock } from "./scenes";
import { ANCHO_ESTADO_COMPAS, EstadoCompas, type EstadoCompasId } from "./estado-compas";
import { ArcoAnim, MSHEET, lerp, lerpP, tramo, useProgreso } from "./scenes-compas";
import { Hoja, Marca } from "./scenes-elementos";
import { Seg, Txt } from "./scenes-proporcion";

/**
 * Cómo se usa el compás: partes, abertura con la regla, clavar la punta seca, trazar un arco y trasladar una distancia.
 * Cada paso es una animación corta (sin animación o con «reducir movimiento» salta al estado final).
 */

const ROJO = "#e5484d";

/** Compás que toma una medida (`a`–`b`), se lleva al centro `c` y traza el arco hacia `dirAng` sin cambiar la abertura. */
function compasTransporte(a: Pt, b: Pt, c: Pt, dirAng: number, p: number) {
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const ini = enCirculo(c, len, dirAng - 22);
  const t1 = tramo(p, 0, 0.2);
  const t2 = tramo(p, 0.2, 0.45);
  const t3 = tramo(p, 0.45, 0.85);
  if (t2 <= 0) return { t3, pose: poseCompas(a, lerpP(a, b, Math.max(t1, 0.08))) };
  if (t2 < 1) return { t3, pose: poseCompas(lerpP(a, c, t2), lerpP(b, ini, t2)) };
  return { t3, pose: poseCompas(c, enCirculo(c, len, lerp(dirAng - 22, dirAng + 22, t3))) };
}

const suave = (x: number) => x * x * (3 - 2 * x);

export function CompasUso({ block }: { block: BenchBlock }) {
  const [step, setStep] = usePaso();
  const p = useProgreso(step, [1, 3600, 2600, 5200, 5200][step] ?? 1);
  let comp: ReturnType<typeof poseCompas> | null = null;
  const dibujo: ReactNode[] = [];

  if (step === 0) {
    // las partes
    const n: Pt = [255, 296];
    const m: Pt = [365, 296];
    comp = poseCompas(n, m);
    const h: Pt = [comp.pose.x, comp.pose.y];
    dibujo.push(
      <g key="partes" data-testid="bench-compas-partes">
        <Seg a={[200, 296]} b={[420, 296]} w={1} dash="5 4" />
        <Seg a={[n[0] - 14, n[1] + 24]} b={[n[0] - 1, n[1] + 3]} color={AZUL} w={1.2} />
        <Txt p={[n[0] - 100, n[1] + 40]} color={AZUL} size={14}>punta seca</Txt>
        <Seg a={[m[0] + 14, m[1] + 24]} b={[m[0] + 1, m[1] + 3]} color={AMBAR} w={1.2} />
        <Txt p={[m[0] + 4, m[1] + 40]} color={AMBAR} size={14}>mina</Txt>
        <Txt p={[h[0] + 16, h[1] + 5]} size={14}>bisagra</Txt>
        <Txt p={[h[0] + 12, h[1] - 22]} size={14}>asa</Txt>
      </g>,
    );
  } else if (step === 1) {
    // la abertura se toma con la regla: punta seca en el 0 y mina en la medida
    const R: Pt = [70, 262];
    const t = suave(tramo(p, 0.1, 0.85));
    const mm = lerp(25, 65, t);
    comp = poseCompas(R, [R[0] + mm, R[1]]);
    dibujo.push(
      <g key="regla" data-testid="bench-compas-regla">
        <Regla pose={{ x: R[0], y: R[1], rot: 0 }} len={300} />
      </g>,
      <g key="marcas">
        <Marca p={R} color={AZUL} r={3.6} />
        {p > 0.85 ? <Marca p={[R[0] + 65, R[1]]} color={AMBAR} r={3.6} /> : null}
        {p > 0.85 ? <Txt p={[R[0] + 12, R[1] + 56]} color={AMBAR} size={15}>abertura = radio = 65 mm</Txt> : null}
      </g>,
    );
  } else if (step === 2) {
    // clavar la punta seca en el centro
    const C: Pt = [310, 262];
    const r = 100;
    const baja = (1 - suave(tramo(p, 0, 0.45))) * 50;
    comp = poseCompas([C[0], C[1] - baja], [C[0] + r, C[1] - baja]);
    dibujo.push(
      <g key="centro" data-testid="bench-compas-centro">
        <Seg a={[C[0] - 7, C[1]]} b={[C[0] + 7, C[1]]} w={1.2} />
        <Seg a={[C[0], C[1] - 7]} b={[C[0], C[1] + 7]} w={1.2} />
        <Txt p={[C[0] - 22, C[1] + 22]} size={14}>C</Txt>
        {p > 0.45 ? <circle cx={C[0]} cy={C[1]} r={12 + 4 * Math.sin(p * 18)} fill="none" stroke={AZUL} strokeWidth="1.6" opacity="0.7" /> : null}
      </g>,
    );
  } else if (step === 3) {
    // girar y trazar el arco; la circunferencia completa queda como guía
    const C: Pt = [250, 275];
    const r = 120;
    const t = tramo(p, 0.1, 0.85);
    const ang = lerp(-40, 40, suave(t));
    comp = poseCompas(C, enCirculo(C, r, ang));
    dibujo.push(
      <g key="arco" data-testid="bench-compas-arco">
        <circle cx={C[0]} cy={C[1]} r={r} fill="none" stroke="#8f98a3" strokeWidth="0.8" strokeDasharray="4 5" opacity={0.7 * tramo(p, 0.85, 1)} />
        <ArcoAnim c={C} r={r} a1={-40} a2={40} t={suave(t)} />
        <Seg a={[C[0] - 7, C[1]]} b={[C[0] + 7, C[1]]} w={1.2} />
        <Seg a={[C[0], C[1] - 7]} b={[C[0], C[1] + 7]} w={1.2} />
        <Txt p={[C[0] - 20, C[1] + 22]} size={14}>C</Txt>
        {p > 0.9 ? <Txt p={[C[0] + 20, C[1] + 64]} color={AMBAR} size={14}>todos los puntos, a la misma distancia r</Txt> : null}
      </g>,
    );
  } else {
    // trasladar una distancia sin medirla
    const A: Pt = [60, 180];
    const B: Pt = [180, 180];
    const N: Pt = [240, 312];
    const M: Pt = [N[0] + 120, N[1]];
    const r = compasTransporte(A, B, N, 0, p);
    comp = r.pose;
    const hecho = p > 0.88;
    dibujo.push(
      <g key="traslado" data-testid="bench-compas-traslado">
        <Seg a={A} b={B} color={AMBAR} w={3} />
        <Marca p={A} />
        <Marca p={B} />
        <Txt p={[A[0] - 6, A[1] + 22]} size={14}>A</Txt>
        <Txt p={[B[0] - 4, B[1] + 22]} size={14}>B</Txt>
        <Seg a={[40, N[1]]} b={[520, N[1]]} w={1} dash="5 4" />
        <Marca p={N} />
        <Txt p={[N[0] - 6, N[1] + 22]} size={14}>N</Txt>
        <ArcoAnim c={N} r={120} a1={-22} a2={22} t={r.t3} />
        {hecho ? (
          <g data-testid="bench-compas-traslado-fin">
            <Marca p={M} color={ROJO} r={3.8} />
            <Txt p={[M[0] - 4, M[1] + 22]} color={ROJO} size={14}>M</Txt>
            <Seg a={N} b={M} color={ROJO} w={4} />
            <Txt p={[N[0] + 28, N[1] - 12]} color={ROJO} size={15}>NM = AB</Txt>
          </g>
        ) : null}
      </g>,
    );
  }

  // estado del compás en cada momento (en el último paso cambia: toma la medida, se clava y traza)
  const estado: EstadoCompasId | null = step === 1 ? "abriendo" : step === 2 ? "pinchando" : step === 3 ? "dibujando" : step === 4 ? (p < 0.45 ? "abriendo" : p < 0.55 ? "pinchando" : "dibujando") : null;

  return (
    <Hoja scene="compas-uso" block={block} step={step} setStep={setStep} label="Hoja con un compás: partes, abertura, centro, arco y traslado de una distancia" testId="bench-compas-uso">
      {dibujo}
      <EstadoCompas x={MSHEET.x + MSHEET.w - ANCHO_ESTADO_COMPAS - 10} y={MSHEET.y + 10} estado={estado} />
      {comp ? (
        <g data-testid="bench-compas" pointerEvents="none">
          <Compas pose={comp.pose} open={comp.open} />
        </g>
      ) : null}
    </Hoja>
  );
}

