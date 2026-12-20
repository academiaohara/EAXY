"use client";

import { DraggablePoint } from "../primitives";
import { useTween } from "../tween";
import { q } from "./dibujo";
import { PAR, es, sharing } from "./transformador";
import { GaugeBar, PAL, TransformerSymbol, VecArrow } from "./tema1-primitivas";

import { hsub } from "../svg-sub";
/** Ilustraciones técnicas para «Transformadores en paralelo» (me1-07). */

const SMAX = 1200;
const STEP = 10;
const X0 = 90;
const X1 = 420;
const sx = (s: number) => q(X0 + (s / SMAX) * (X1 - X0));

function ParallelPair({
  ca,
  cb,
  showGauges,
}: {
  ca: number;
  cb: number;
  showGauges: boolean;
}) {
  const units = [
    { x: 146, name: "Trafo A", meta: `${PAR.sa} kVA; ε_cc ${PAR.ea} %`, c: ca },
    { x: 334, name: "Trafo B", meta: `${PAR.sb} kVA; ε_cc ${PAR.eb} %`, c: cb },
  ];

  return (
    <g>
      {/* Barras de alta y baja */}
      <line x1={38} y1={48} x2={442} y2={48} stroke={PAL.primary} strokeWidth={4} strokeLinecap="round" />
      <text x={40} y={36} fontSize={11.5} fontWeight={700} fill={PAL.primary}>
        Barras de alta
      </text>

      <line x1={38} y1={174} x2={442} y2={174} stroke={PAL.secondary} strokeWidth={4} strokeLinecap="round" />
      <text x={40} y={193} fontSize={11.5} fontWeight={700} fill={PAL.secondary}>
        Barras de baja
      </text>

      {units.map((t) => {
        const over = t.c > 1 + 1e-9;
        const nearMax = Math.abs(t.c - 1) <= 0.015;
        const color = over ? PAL.alert : nearMax ? PAL.nominal : PAL.primary;
        return (
          <g key={t.name}>
            <line x1={t.x} y1={48} x2={t.x} y2={84} stroke={PAL.ink} strokeWidth={1.8} />
            <line x1={t.x} y1={138} x2={t.x} y2={174} stroke={PAL.ink} strokeWidth={1.8} />
            <circle cx={t.x} cy={48} r={3.5} fill={PAL.primary} />
            <circle cx={t.x} cy={174} r={3.5} fill={PAL.secondary} />

            <TransformerSymbol cx={t.x} cy={111} r={14} />

            <rect x={t.x + 22} y={88} width={96} height={44} rx={8} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
            <text x={t.x + 70} y={106} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PAL.ink}>
              {hsub(t.name)}
            </text>
            <text x={t.x + 70} y={122} textAnchor="middle" fontSize={10} fontWeight={600} fill={PAL.muted}>
              {hsub(t.meta)}
            </text>

            {showGauges && (
              <g>
                <GaugeBar
                  x={t.x - 52}
                  y={212}
                  w={104}
                  value={t.c}
                  max={1.25}
                  nominalAt={1}
                  color={color}
                  label={t.name.slice(-1)}
                  text={`${es(t.c * 100, 0)} %${over ? "!" : ""}`}
                />
              </g>
            )}
          </g>
        );
      })}
    </g>
  );
}

// ── 1. Hoja 1 · Condiciones para acoplar ──────────────────────────────────

export function ParallelConditionsFigure({ beat }: { beat: number }) {
  const alertAlpha = useTween(beat >= 1 ? 1 : 0, beat, 380);

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Dos transformadores conectados en paralelo"
    >
      <ParallelPair ca={0} cb={0} showGauges={false} />

      {/* Flecha de corriente de circulación en vacío si no coinciden */}
      {alertAlpha > 0.02 && (
        <g opacity={alertAlpha}>
          <VecArrow x1={188} y1={164} x2={292} y2={164} color={PAL.alert} width={2} head={7} dashed />
          <text x={240} y={156} textAnchor="middle" fontSize={10} fontWeight={700} fill={PAL.alert}>
            {hsub("circulación en vacío si r_{tA} ≠ r_{tB}")}
          </text>
        </g>
      )}

      {/* Tarjeta resumen de condiciones */}
      <rect x={28} y={214} width={424} height={88} rx={12} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={44} y={238} fontSize={11.5} fontWeight={700} fill={PAL.primary}>
        {hsub("1. Misma relación de transformación rₜ (misma toma)")}
      </text>
      <text x={44} y={258} fontSize={11.5} fontWeight={700} fill={PAL.secondary}>
        2. Mismo índice horario (mismo desfase alta–baja)
      </text>
      <text x={44} y={280} fontSize={11} fontWeight={600} fill={alertAlpha > 0.5 ? PAL.alert : PAL.muted}>
        {hsub("3. Tensiones de cortocircuito ε_cc parecidas para repartir bien la carga")}
      </text>
    </svg>
  );
}

// ── 2. Hoja 2 · Reparto de una carga de ejemplo (700 kVA) ────────────────

export function LoadSharingFigure() {
  const load = 700;
  const { ca, cb } = sharing(load);

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label={`Reparto de una carga de ${load} kVA entre A y B`}
    >
      <ParallelPair ca={ca} cb={cb} showGauges />

      <rect x={64} y={250} width={352} height={52} rx={10} fill={PAL.primaryTint} stroke="#1d5bbf44" strokeWidth={1} />
      <text x={240} y={271} textAnchor="middle" fontSize={12} fontWeight={700} fill={PAL.primary}>
        {`Carga de ejemplo: ${load} kVA`}
      </text>
      <text x={240} y={290} textAnchor="middle" fontSize={11} fontWeight={600} fill={PAL.ink}>
        {`A ≈ ${es(ca * PAR.sa, 0)} kVA (${es(ca * 100, 0)} %); B ≈ ${es(cb * PAR.sb, 0)} kVA (${es(cb * 100, 0)} %)`}
      </text>
    </svg>
  );
}

// ── 3. Hoja 4 · Reto interactivo: carga máxima sin sobrecargar ───────────

export function ParallelChallengeFigure({
  s,
  solved,
  onChangeS,
}: {
  s: number;
  solved: boolean;
  onChangeS: (nextS: number) => void;
}) {
  const { ca, cb } = sharing(s);
  const over = ca > 1 + 1e-9 || cb > 1 + 1e-9;

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Reto: carga total de dos transformadores en paralelo"
    >
      <ParallelPair ca={ca} cb={cb} showGauges />

      {/* Pista de control de carga */}
      <rect x={24} y={252} width={432} height={58} rx={10} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={36} y={274} fontSize={11.5} fontWeight={600} fill={PAL.muted}>
        Arrastra la carga total (límite de barra al 100 %):
      </text>
      <text
        x={444}
        y={274}
        textAnchor="end"
        fontSize={13}
        fontWeight={700}
        fill={over ? PAL.alert : solved ? PAL.nominal : PAL.flux}
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        {`${s} kVA`}
      </text>

      <line x1={X0} x2={X1} y1={292} y2={292} stroke="#cbd5e1" strokeWidth={4} strokeLinecap="round" />
      <line x1={X0} x2={sx(s)} y1={292} y2={292} stroke={over ? PAL.alert : solved ? PAL.nominal : PAL.flux} strokeWidth={4} strokeLinecap="round" />

      <DraggablePoint
        x={sx(s)}
        y={292}
        label={`carga total: ${s} kVA`}
        color={over ? PAL.alert : solved ? PAL.nominal : PAL.flux}
        step={(X1 - X0) / (SMAX / STEP)}
        onMove={(mx) => {
          const nextS = Math.max(0, Math.min(SMAX, Math.round((((mx - X0) / (X1 - X0)) * SMAX) / STEP) * STEP));
          onChangeS(nextS);
        }}
      />
    </svg>
  );
}
