"use client";

import { DraggablePoint } from "../primitives";
import { useTween } from "../tween";
import { q } from "./dibujo";
import { T100, efficiency, es, optimalLoad } from "./transformador";
import { GaugeBar, PAL, useSvgPrefix } from "./tema1-primitivas";

import { hsub } from "../svg-sub";
/** Ilustraciones técnicas para «Rendimiento» (me1-05). */

export const ETA_X0 = 70;
export const ETA_X1 = 450;
const ETA_Y0 = 40;
const ETA_Y1 = 230;
export const etaCx = (c: number) => q(ETA_X0 + (c / 1.2) * (ETA_X1 - ETA_X0));
const etaCy = (eta: number) => q(ETA_Y1 - ((eta * 100 - 95) / 3.5) * (ETA_Y1 - ETA_Y0));

const ETA_CURVE = Array.from({ length: 111 }, (_, k) => {
  const c = 0.1 + k * 0.01;
  return `${k ? "L" : "M"}${etaCx(c)},${etaCy(efficiency(c))}`;
}).join(" ");

function EfficiencyAxes() {
  return (
    <g>
      <g stroke="#e2e8f0" strokeWidth={0.8}>
        {[96, 97, 98].map((p) => (
          <line key={p} x1={ETA_X0} y1={etaCy(p / 100)} x2={ETA_X1} y2={etaCy(p / 100)} />
        ))}
        {[0.5, 1].map((c) => (
          <line key={c} x1={etaCx(c)} y1={ETA_Y0 - 6} x2={etaCx(c)} y2={ETA_Y1} />
        ))}
      </g>
      <line x1={ETA_X0} y1={ETA_Y1} x2={ETA_X1 + 6} y2={ETA_Y1} stroke={PAL.ink} strokeWidth={1.3} />
      <line x1={ETA_X0} y1={ETA_Y1} x2={ETA_X0} y2={ETA_Y0 - 12} stroke={PAL.ink} strokeWidth={1.3} />
      <polygon points={`${ETA_X1 + 10},${ETA_Y1} ${ETA_X1 + 2},${ETA_Y1 - 3.5} ${ETA_X1 + 2},${ETA_Y1 + 3.5}`} fill={PAL.ink} />
      <polygon points={`${ETA_X0},${ETA_Y0 - 16} ${ETA_X0 - 3.5},${ETA_Y0 - 8} ${ETA_X0 + 3.5},${ETA_Y0 - 8}`} fill={PAL.ink} />

      {[0, 0.5, 1].map((c) => (
        <text key={c} x={etaCx(c)} y={ETA_Y1 + 16} textAnchor="middle" fontSize={11} fill={PAL.muted}>
          {es(c, 1)}
        </text>
      ))}
      {[96, 97, 98].map((p) => (
        <text key={p} x={ETA_X0 - 8} y={etaCy(p / 100) + 4} textAnchor="end" fontSize={11} fill={PAL.muted}>
          {`${p} %`}
        </text>
      ))}
      <text x={ETA_X1} y={ETA_Y1 + 31} textAnchor="end" fontSize={11.5} fontWeight={600} fill={PAL.ink}>
        índice de carga c
      </text>
      <text x={ETA_X0 + 8} y={ETA_Y0 - 8} fontSize={12} fontWeight={700} fill={PAL.ink}>
        η
      </text>
    </g>
  );
}

// ── 1. Hoja 1 · Pérdidas fijas vs. pérdidas variables ────────────────────

export function LossesCurveFigure({ beat }: { beat: number }) {
  const cuAlpha = useTween(beat >= 1 ? 1 : 0, beat, 400);
  const yBase = 262;
  const ly = (w: number) => q(yBase - w * 0.09);
  const copt = optimalLoad();
  const cuPath = Array.from({ length: 61 }, (_, k) => {
    const c = k * 0.02;
    return `${k ? "L" : "M"}${etaCx(c)},${ly(c * c * T100.pcc)}`;
  }).join(" ");

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Pérdidas en el hierro constantes y en el cobre crecientes con la carga"
    >
      {/* Rejilla */}
      <g stroke="#e2e8f0" strokeWidth={0.8}>
        {[500, 1000, 1500, 2000].map((w) => (
          <g key={w}>
            <line x1={ETA_X0} y1={ly(w)} x2={ETA_X1} y2={ly(w)} />
            <text x={ETA_X0 - 8} y={ly(w) + 4} textAnchor="end" fontSize={10.5} fill={PAL.muted}>
              {hsub(w)}
            </text>
          </g>
        ))}
      </g>

      {/* Ejes */}
      <line x1={ETA_X0} y1={yBase} x2={ETA_X1 + 6} y2={yBase} stroke={PAL.ink} strokeWidth={1.3} />
      <line x1={ETA_X0} y1={yBase} x2={ETA_X0} y2={38} stroke={PAL.ink} strokeWidth={1.3} />
      <polygon points={`${ETA_X1 + 10},${yBase} ${ETA_X1 + 2},${yBase - 3.5} ${ETA_X1 + 2},${yBase + 3.5}`} fill={PAL.ink} />
      <polygon points={`${ETA_X0},34 ${ETA_X0 - 3.5},42 ${ETA_X0 + 3.5},42`} fill={PAL.ink} />

      {[0, 0.5, 1].map((c) => (
        <text key={c} x={etaCx(c)} y={yBase + 16} textAnchor="middle" fontSize={11} fill={PAL.muted}>
          {es(c, 1)}
        </text>
      ))}
      <text x={ETA_X1} y={yBase + 32} textAnchor="end" fontSize={11.5} fontWeight={600} fill={PAL.ink}>
        índice de carga c
      </text>
      <text x={ETA_X0 + 8} y={44} fontSize={11.5} fontWeight={700} fill={PAL.ink}>
        pérdidas (W)
      </text>

      {/* Banda y recta de pérdidas en el hierro P₀ */}
      <rect x={ETA_X0} y={ly(400)} width={ETA_X1 - ETA_X0} height={q(yBase - ly(400))} fill={PAL.fluxTint} opacity={0.85} />
      <line x1={ETA_X0} y1={ly(400)} x2={ETA_X1} y2={ly(400)} stroke={PAL.flux} strokeWidth={2.8} />
      <rect x={302} y={ly(400) - 26} width={158} height={22} rx={6} fill="#ffffff" stroke="#b4530944" strokeWidth={1} />
      <text x={381} y={ly(400) - 11} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.flux}>
        {hsub("Hierro (fijas): P₀ = 400 W")}
      </text>

      {/* Parábola del cobre c²·Pcc (Paso 2) */}
      {cuAlpha > 0.02 && (
        <g opacity={cuAlpha}>
          <path d={cuPath} fill="none" stroke={PAL.primary} strokeWidth={3} strokeLinecap="round" />
          <rect x={212} y={76} width={154} height={22} rx={6} fill="#ffffff" stroke="#1d5bbf44" strokeWidth={1} />
          <text x={289} y={91} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.primary}>
            {hsub("Cobre: c²·1 500 W")}
          </text>

          {/* Cruce P_Cu = P_Fe */}
          <line x1={etaCx(copt)} y1={ly(400)} x2={etaCx(copt)} y2={yBase} stroke={PAL.nominal} strokeDasharray="4 3" strokeWidth={1.3} />
          <circle cx={etaCx(copt)} cy={ly(400)} r={6} fill={PAL.nominalTint} stroke={PAL.nominal} strokeWidth={1.5} />
          <circle cx={etaCx(copt)} cy={ly(400)} r={3.2} fill={PAL.nominal} />
          <text x={etaCx(copt) + 8} y={ly(400) + 18} fontSize={10.5} fontWeight={700} fill={PAL.nominal}>
            {hsub("P_Cu = P₀ (c ≈ 0,52)")}
          </text>
        </g>
      )}
    </svg>
  );
}

// ── 2. Hoja 2 · Curva de rendimiento y punto óptimo ──────────────────────

export function EfficiencyCurveFigure({ beat }: { beat: number }) {
  const idPrefix = useSvgPrefix();
  const maxAlpha = useTween(beat >= 1 ? 1 : 0, beat, 400);
  const copt = optimalLoad();
  const xOpt = etaCx(copt);
  const yOpt = etaCy(efficiency(copt));
  const gradId = `${idPrefix}-eta-area`;
  const areaD = `${ETA_CURVE} L${etaCx(1.2)},${ETA_Y1} L${etaCx(0.1)},${ETA_Y1} Z`;

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Curva de rendimiento con su máximo"
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={PAL.primary} stopOpacity={0.18} />
          <stop offset="100%" stopColor={PAL.primary} stopOpacity={0.02} />
        </linearGradient>
      </defs>

      <EfficiencyAxes />
      <path d={areaD} fill={`url(#${gradId})`} />
      <path d={ETA_CURVE} fill="none" stroke={PAL.primary} strokeWidth={3} strokeLinecap="round" />

      <text x={172} y={182} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={PAL.flux}>
        {hsub("Pesa P₀")}
      </text>
      <text x={392} y={136} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={PAL.primary}>
        {hsub("Pesa c²·P_cc")}
      </text>

      {maxAlpha > 0.02 && (
        <g opacity={maxAlpha}>
          <line x1={xOpt} y1={yOpt} x2={xOpt} y2={ETA_Y1} stroke={PAL.nominal} strokeWidth={1.5} strokeDasharray="4 3" />
          <circle cx={xOpt} cy={yOpt} r={9} fill={PAL.nominalTint} stroke={PAL.nominal} strokeWidth={1.3} />
          <circle cx={xOpt} cy={yOpt} r={4.5} fill={PAL.nominal} />

          <rect x={q(xOpt - 78)} y={q(yOpt - 53)} width={156} height={37} rx={8} fill="#ffffff" stroke="#167a3f55" strokeWidth={1.1} />
          <text x={xOpt} y={q(yOpt - 37)} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.nominal}>
            {`Máximo · c ≈ ${es(copt, 2)}`}
          </text>
          <text x={xOpt} y={q(yOpt - 22)} textAnchor="middle" fontSize={10} fontWeight={600} fill={PAL.muted}>
            {hsub("P_Cu = P_Fe = 400 W")}
          </text>
        </g>
      )}
    </svg>
  );
}

// ── 3. Hoja 4 · Reto interactivo: igualar cobre y hierro ─────────────────

export function MaxEfficiencyChallengeFigure({
  c,
  cu,
  eta,
  solved,
  onChangeC,
}: {
  c: number;
  cu: number;
  eta: number;
  solved: boolean;
  onChangeC: (nextC: number) => void;
}) {
  const curX = etaCx(c);
  const cuEqual = Math.abs(cu - T100.p0) <= 25;

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Reto: carga del transformador y sus pérdidas"
    >
      <EfficiencyAxes />
      {solved && <path d={ETA_CURVE} fill="none" stroke={PAL.nominal} strokeWidth={3} strokeLinecap="round" />}

      <line x1={curX} y1={ETA_Y0} x2={curX} y2={ETA_Y1} stroke={PAL.secondary} strokeWidth={1.6} strokeDasharray="4 3" />
      <rect
        x={q(Math.max(82, Math.min(358, curX - 48)))}
        y={14}
        width={96}
        height={22}
        rx={11}
        fill={solved ? PAL.nominalTint : PAL.secondaryTint}
        stroke={solved ? PAL.nominal : PAL.secondary}
        strokeOpacity={0.45}
        strokeWidth={1}
      />
      <text
        x={q(Math.max(130, Math.min(406, curX)))}
        y={29}
        textAnchor="middle"
        fontSize={12}
        fontWeight={700}
        fill={solved ? PAL.nominal : PAL.secondary}
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        {`η ≈ ${es(eta * 100, 2)} %`}
      </text>

      {/* Tarjeta inferior con barras de pérdidas alineadas en 400 W */}
      <rect x={24} y={268} width={432} height={50} rx={10} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <GaugeBar
        x={124}
        y={275}
        w={222}
        value={T100.p0}
        max={2200}
        nominalAt={T100.p0}
        color={PAL.flux}
        label="Hierro P₀"
        text="400 W"
      />
      <GaugeBar
        x={124}
        y={296}
        w={222}
        value={cu}
        max={2200}
        nominalAt={T100.p0}
        color={solved || cuEqual ? PAL.nominal : PAL.primary}
        label="Cobre c²·P_cc"
        text={`${es(cu, 0)} W`}
      />

      <DraggablePoint
        x={curX}
        y={ETA_Y1}
        label={`índice de carga: ${es(c, 2)}`}
        color={PAL.secondary}
        step={(ETA_X1 - ETA_X0) / 120}
        onMove={(mx) => {
          const nextC = Math.max(0.1, Math.min(1.2, Math.round(((mx - ETA_X0) / (ETA_X1 - ETA_X0)) * 120) / 100));
          onChangeC(nextC);
        }}
      />
    </svg>
  );
}
