"use client";

import { useRef, type KeyboardEvent, type PointerEvent } from "react";
import { DraggablePoint } from "../primitives";
import { useTween } from "../tween";
import { plainRelation } from "../format";
import { C } from "../kit";
import { Toggle, q } from "./dibujo";
import { MOTOR, thevenin } from "./asincrona";
import { Limits, PQAxes, pq, pqArc, type PQFrame } from "./capacidad";
import {
  W41,
  W42,
  W43,
  W44,
  W45,
  W46,
  armatureQ,
  cp,
  dfigSlip,
  fieldQ,
  scigPower,
  tsr,
  w41Emax,
  w42Rated,
  w43Pmax,
} from "./generadores2";
import { Axes, curvePath, gn, gx, gy, type Graph } from "./motor";
import { IecInductor, PAL, Terminal, VecArrow, useSvgPrefix } from "./tema1-primitivas";
import { es } from "./transformador";

import { hsub } from "../svg-sub";
/** Ilustraciones técnicas del Tema 4 (Generadores II) de Máquinas Eléctricas. */

// ═══════════════════════════════════════════════════════════════════════════
// W01 · Diagrama de capacidad
// ═══════════════════════════════════════════════════════════════════════════

export const W01_F: PQFrame = { ox: 190, oy: 270, s: 150 };
const W01_RATED = { q: Math.sqrt(1 - W41.fp ** 2), p: W41.fp };

function W01BaseCurves({
  showField = true,
  showNominal = true,
  fieldAlpha = 1,
  nomAlpha = 1,
}: {
  showField?: boolean;
  showNominal?: boolean;
  fieldAlpha?: number;
  nomAlpha?: number;
}) {
  const r = pq(W01_F, W01_RATED.q, W01_RATED.p);
  const fldLbl = pq(W01_F, 0.62, 0.25);

  return (
    <g>
      <PQAxes f={W01_F} qMin={-0.9} qMax={1.1} pMax={1.1} />

      {/* Marcas numéricas en los ejes */}
      <g fontSize={10} fill={PAL.muted} style={{ fontVariantNumeric: "tabular-nums" }}>
        <text x={W01_F.ox - 6} y={pq(W01_F, 0, 0.5).y + 3} textAnchor="end">
          0,5
        </text>
        <text x={W01_F.ox - 6} y={pq(W01_F, 0, 1.0).y + 3} textAnchor="end">
          1,0
        </text>
        <text x={pq(W01_F, -0.5, 0).x} y={W01_F.oy + 13} textAnchor="middle">
          −0,5
        </text>
        <text x={pq(W01_F, 0.5, 0).x} y={W01_F.oy + 13} textAnchor="middle">
          0,5
        </text>
        <text x={pq(W01_F, 1.0, 0).x} y={W01_F.oy + 13} textAnchor="middle">
          1,0
        </text>
      </g>

      {/* Arco del inducido */}
      <path d={pqArc(W01_F, 0, 1, 1.05)} fill="none" stroke={PAL.primary} strokeWidth={2.7} strokeLinecap="round" />
      <path d={pqArc(W01_F, 0, 1, 1.05, 40, -1)} fill="none" stroke={PAL.primary} strokeWidth={2.7} strokeLinecap="round" />
      <rect x={100} y={154} width={60} height={19} rx={5} fill="#ffffff" stroke="#1d5bbf44" strokeWidth={1} />
      <text x={130} y={167} fontSize={10.5} fontWeight={700} fill={PAL.primary} textAnchor="middle">
        Inducido
      </text>

      {/* Arco del inductor */}
      {showField && fieldAlpha > 0.02 && (
        <g opacity={fieldAlpha}>
          <path
            d={pqArc(W01_F, -1 / W41.xs, w41Emax / W41.xs, 1.05)}
            fill="none"
            stroke={PAL.alert}
            strokeWidth={2.7}
            strokeLinecap="round"
          />
          <rect x={q(fldLbl.x + 18)} y={q(fldLbl.y - 11)} width={60} height={19} rx={5} fill="#ffffff" stroke="#c2410c44" strokeWidth={1} />
          <text x={q(fldLbl.x + 48)} y={q(fldLbl.y + 2)} fontSize={10.5} fontWeight={700} fill={PAL.alert} textAnchor="middle">
            Inductor
          </text>
        </g>
      )}

      {/* Punto nominal */}
      {showNominal && nomAlpha > 0.02 && (
        <g opacity={nomAlpha}>
          <circle cx={r.x} cy={r.y} r={8.5} fill="#ffffff" stroke={PAL.ink} strokeWidth={1.3} opacity={0.9} />
          <circle cx={r.x} cy={r.y} r={4.5} fill={PAL.ink} />
        </g>
      )}
    </g>
  );
}

export function CapabilityChartFigure({ beat }: { beat: number }) {
  const fieldAlpha = useTween(beat >= 1 ? 1 : 0, beat, 380);
  const nomAlpha = useTween(beat >= 2 ? 1 : 0, beat, 380);
  const r = pq(W01_F, W01_RATED.q, W01_RATED.p);

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Diagrama P–Q con los límites del inducido y del inductor"
    >
      {/* Cabecera */}
      <rect x={24} y={14} width={432} height={26} rx={13} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={240} y={31} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.ink}>
        {hsub(beat === 0
          ? "Límite del estátor (inducido): |S| ≤ Sₙ"
          : beat === 1
            ? "Límite del rotor (inductor): E₀ ≤ E₀ₘₐₓ desde Q = −U²/X_s"
            : "Punto nominal: ambos círculos se cortan en Sₙ con cos φₙ = 0,85")}
      </text>

      <W01BaseCurves
        showField={beat >= 1}
        showNominal={beat >= 2}
        fieldAlpha={fieldAlpha}
        nomAlpha={nomAlpha}
      />

      {beat >= 2 && nomAlpha > 0.02 && (
        <g opacity={nomAlpha}>
          <line x1={r.x + 8} y1={r.y - 6} x2={342} y2={118} stroke={PAL.ink} strokeWidth={1.1} strokeDasharray="3 2" />
          <rect x={342} y={100} width={118} height={36} rx={8} fill="#ffffff" stroke={PAL.cardBorder} strokeWidth={1.1} />
          <text x={401} y={115} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={PAL.ink}>
            Punto nominal
          </text>
          <text x={401} y={129} textAnchor="middle" fontSize={9.5} fontWeight={600} fill={PAL.muted} style={{ fontVariantNumeric: "tabular-nums" }}>
            P = 0,85; Q = 0,53
          </text>
        </g>
      )}

      {/* Tarjeta leyenda lateral */}
      <rect x={356} y={154} width={104} height={82} rx={9} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <line x1={366} y1={174} x2={384} y2={174} stroke={PAL.primary} strokeWidth={2.7} strokeLinecap="round" />
      <text x={390} y={178} fontSize={10.5} fontWeight={700} fill={PAL.primary}>
        Estátor
      </text>
      <text x={366} y={193} fontSize={9.5} fill={PAL.muted}>
        |S| ≤ 1 p.u.
      </text>
      <line x1={366} y1={212} x2={384} y2={212} stroke={PAL.alert} strokeWidth={2.7} strokeLinecap="round" opacity={beat >= 1 ? 1 : 0.35} />
      <text x={390} y={216} fontSize={10.5} fontWeight={700} fill={PAL.alert} opacity={beat >= 1 ? 1 : 0.35}>
        Rotor
      </text>
      <text x={366} y={230} fontSize={9.5} fill={PAL.muted} opacity={beat >= 1 ? 1 : 0.35}>
        {hsub("E₀ ≤ 1,925")}
      </text>
    </svg>
  );
}

export function CapabilityZonesFigure({ beat }: { beat: number }) {
  const stabAlpha = useTween(beat >= 1 ? 1 : 0, beat, 380);
  const r = pq(W01_F, W01_RATED.q, W01_RATED.p);
  const qStab = -1 / W41.xs; // -0,833 p.u.
  const xStab = pq(W01_F, qStab, 0).x;

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Zonas del diagrama de capacidad donde manda cada límite"
    >
      <rect x={24} y={14} width={432} height={26} rx={13} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={240} y={31} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.ink}>
        {beat === 0
          ? "Por encima del punto nominal manda el inductor; con mucha P, el inducido"
          : "En subexcitado (Q < 0) aparece el límite de estabilidad (δ → 90°)"}
      </text>

      <W01BaseCurves />

      {/* Rayo de separación nominal */}
      <line
        x1={W01_F.ox}
        y1={W01_F.oy}
        x2={r.x}
        y2={r.y}
        stroke={PAL.ink}
        strokeWidth={1.3}
        strokeDasharray="4 3"
      />
      <rect x={346} y={56} width={114} height={46} rx={8} fill={PAL.primaryTint} stroke="#1d5bbf44" strokeWidth={1} />
      <text x={403} y={74} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={PAL.primary}>
        {hsub("Mucha P (P > Pₙ)")}
      </text>
      <text x={403} y={90} textAnchor="middle" fontSize={10} fontWeight={600} fill={PAL.ink}>
        Manda el inducido
      </text>

      <rect x={346} y={114} width={114} height={46} rx={8} fill={PAL.alertTint} stroke="#c2410c44" strokeWidth={1} />
      <text x={403} y={132} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={PAL.alert}>
        {hsub("Mucha Q (Q > Qₙ)")}
      </text>
      <text x={403} y={148} textAnchor="middle" fontSize={10} fontWeight={600} fill={PAL.ink}>
        Manda el inductor
      </text>

      {/* Límite de estabilidad en subexcitación */}
      {beat >= 1 && stabAlpha > 0.02 && (
        <g opacity={stabAlpha}>
          <rect x={pq(W01_F, -0.95, 1.05).x} y={102} width={q(xStab - pq(W01_F, -0.95, 1.05).x)} height={q(W01_F.oy - 102)} fill={PAL.alertTint} opacity={0.85} />
          <line x1={xStab} y1={100} x2={xStab} y2={W01_F.oy} stroke={PAL.flux} strokeWidth={2.2} strokeDasharray="5 3" />
          <rect x={16} y={54} width={138} height={44} rx={8} fill={PAL.fluxTint} stroke="#b4530955" strokeWidth={1} />
          <text x={85} y={71} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={PAL.flux}>
            Estabilidad (δ = 90°)
          </text>
          <text x={85} y={89} textAnchor="middle" fontSize={10} fontWeight={600} fill={PAL.muted}>
            {hsub("Q = −U²/X_s ≈ −0,83")}
          </text>
        </g>
      )}
    </svg>
  );
}

export function MaxReactiveChallengeFigure({
  qVal,
  e,
  over,
  solved,
  onChangeQ,
}: {
  qVal: number;
  e: number;
  over: boolean;
  solved: boolean;
  onChangeQ: (nextQ: number) => void;
}) {
  const pt = pq(W01_F, qVal, W41.p);
  const sApp = Math.hypot(W41.p, qVal);
  const qf = fieldQ(W41.p);
  const qa = armatureQ(W41.p);
  const statusColor = over ? PAL.alert : solved ? PAL.nominal : PAL.secondary;
  const statusBg = over ? PAL.alertTint : solved ? PAL.nominalTint : PAL.secondaryTint;

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Reto: punto de trabajo en el diagrama de capacidad"
    >
      <W01BaseCurves />

      {/* Recta de potencia activa P = 0,6 */}
      <line
        x1={pq(W01_F, -0.9, W41.p).x}
        x2={pq(W01_F, 1.05, W41.p).x}
        y1={pt.y}
        y2={pt.y}
        stroke={PAL.nominal}
        strokeWidth={1.8}
        strokeDasharray="5 4"
      />
      <rect x={58} y={q(pt.y - 24)} width={60} height={18} rx={5} fill="#ffffff" stroke="#167a3f44" strokeWidth={1} />
      <text x={88} y={q(pt.y - 11)} fontSize={10.5} fontWeight={700} fill={PAL.nominal} textAnchor="middle">
        P = 0,6
      </text>

      {/* Marcas de los dos límites sobre P = 0,6 */}
      <circle cx={pq(W01_F, qf, W41.p).x} cy={pt.y} r={3.5} fill={PAL.alert} />
      <circle cx={pq(W01_F, qa, W41.p).x} cy={pt.y} r={3.5} fill={PAL.primary} />

      {/* Tarjeta de telemetría */}
      <rect x={346} y={14} width={120} height={114} rx={10} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <rect x={354} y={22} width={104} height={22} rx={11} fill={statusBg} stroke={statusColor} strokeOpacity={0.45} strokeWidth={1} />
      <text x={406} y={37} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={statusColor}>
        {over ? "Sobrecarga" : solved ? "Óptimo" : "Con margen"}
      </text>
      <g fontSize={11} fontWeight={600} fill={PAL.ink} style={{ fontVariantNumeric: "tabular-nums" }}>
        <text x={356} y={62}>{`Q = ${es(qVal)}`}</text>
        <text x={356} y={80} fill={e > w41Emax + 1e-9 ? PAL.alert : PAL.ink}>
          {hsub(`E₀ = ${es(e, 3)}`)}
        </text>
        <text x={356} y={96} fontSize={9.5} fill={PAL.muted}>
          {`máx. ${es(w41Emax, 3)}`}
        </text>
        <text x={356} y={116} fill={sApp > 1 + 1e-9 ? PAL.alert : PAL.ink}>
          {`S = ${es(sApp, 3)} p.u.`}
        </text>
      </g>

      <DraggablePoint
        x={pt.x}
        y={pt.y}
        label={`punto de trabajo, Q = ${es(qVal)}`}
        color={over ? C.derivative : solved ? C.tangent : C.point}
        step={W41.step * W01_F.s}
        onMove={(mx) => {
          const qv = Math.round(Math.round(Math.max(W41.min, Math.min(W41.max, (mx - W01_F.ox) / W01_F.s)) / W41.step) * W41.step * 100) / 100 || 0;
          onChangeQ(qv);
        }}
      />
    </svg>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// W02 · Potencia y factor de potencia nominales
// ═══════════════════════════════════════════════════════════════════════════

export function NameplateLimitsFigure({ beat }: { beat: number }) {
  const fp08Alpha = useTween(beat >= 1 ? 1 : 0, beat, 380);

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Límites del inducido y del inductor para dos factores de potencia nominales"
    >
      <rect x={24} y={14} width={432} height={26} rx={13} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={240} y={31} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.ink}>
        {hsub(beat === 0
          ? "Sₙ fija el círculo del inducido; cos φₙ = 0,90 fija el del rotor"
          : "Bajar a fp = 0,80 amplía la reactiva disponible, pero pide mayor rotor")}
      </text>

      <PQAxes f={W01_F} qMin={-0.9} qMax={1.1} pMax={1.1} />
      <Limits f={W01_F} x={1.2} eMax={w42Rated(0.9)} />

      {beat >= 1 && fp08Alpha > 0.02 && (
        <g opacity={fp08Alpha}>
          <path
            d={pqArc(W01_F, -1 / 1.2, w42Rated(0.8) / 1.2, 1.05)}
            fill="none"
            stroke={PAL.secondary}
            strokeWidth={2.5}
            strokeDasharray="6 4"
            strokeLinecap="round"
          />
          <rect x={pq(W01_F, 0.56, 0.22).x + 6} y={pq(W01_F, 0.56, 0.22).y - 10} width={88} height={20} rx={6} fill="#ffffff" stroke="#7e3fa044" strokeWidth={1} />
          <text x={pq(W01_F, 0.56, 0.22).x + 50} y={pq(W01_F, 0.56, 0.22).y + 4} fontSize={10.5} fontWeight={700} fill={PAL.secondary} textAnchor="middle">
            fp 0,80: +Q
          </text>
        </g>
      )}

      {/* Tarjetas comparativas */}
      <rect x={356} y={54} width={108} height={54} rx={8} fill={PAL.alertTint} stroke="#c2410c44" strokeWidth={1} />
      <text x={410} y={72} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={PAL.alert}>
        fp nominal 0,90
      </text>
      <text x={410} y={90} textAnchor="middle" fontSize={10} fontWeight={600} fill={PAL.ink} style={{ fontVariantNumeric: "tabular-nums" }}>
        {hsub(`E₀ₘₐₓ = ${es(w42Rated(0.9), 2)}`)}
      </text>

      {beat >= 1 && fp08Alpha > 0.02 && (
        <g opacity={fp08Alpha}>
          <rect x={356} y={118} width={108} height={64} rx={8} fill={PAL.secondaryTint} stroke="#7e3fa044" strokeWidth={1} />
          <text x={410} y={136} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={PAL.secondary}>
            fp nominal 0,80
          </text>
          <text x={410} y={154} textAnchor="middle" fontSize={10} fontWeight={600} fill={PAL.ink} style={{ fontVariantNumeric: "tabular-nums" }}>
            {hsub(`E₀ₘₐₓ = ${es(w42Rated(0.8), 2)}`)}
          </text>
          <text x={410} y={170} textAnchor="middle" fontSize={9.5} fill={PAL.muted}>
            rotor más grande
          </text>
        </g>
      )}
    </svg>
  );
}

export function AvrBlockFigure({ beat }: { beat: number }) {
  const loopAlpha = useTween(beat >= 1 ? 1 : 0, beat, 380);

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Lazo del regulador automático de tensión"
    >
      <rect x={36} y={16} width={408} height={26} rx={13} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={240} y={33} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.ink}>
        {hsub(beat === 0
          ? "El AVR mide la tensión en bornes U_b y la compara con la consigna"
          : "Al subir I_exc crece E₀ y el generador cede más reactiva hasta su tope")}
      </text>

      {/* Bloque Generador */}
      <rect x={44} y={98} width={132} height={74} rx={10} fill="#ffffff" stroke={PAL.ink} strokeWidth={1.8} />
      <text x={110} y={128} textAnchor="middle" fontSize={13} fontWeight={700} fill={PAL.ink}>
        Generador
      </text>
      <text x={110} y={148} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={PAL.muted}>
        {hsub("E₀ interno → U_b")}
      </text>
      <Terminal cx={176} cy={135} color={PAL.primary} />

      {/* Bloque Regulador AVR */}
      <rect x={294} y={98} width={142} height={74} rx={10} fill={PAL.secondaryTint} stroke={PAL.secondary} strokeWidth={1.8} />
      <text x={365} y={128} textAnchor="middle" fontSize={13} fontWeight={700} fill={PAL.secondary}>
        Regulador AVR
      </text>
      <text x={365} y={148} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={PAL.ink}>
        {hsub("compara U_b con U_ref")}
      </text>
      <Terminal cx={294} cy={135} color={PAL.secondary} />

      {/* Consigna U_ref */}
      <VecArrow x1={365} y1={56} x2={365} y2={95} color={PAL.secondary} width={1.8} head={7} />
      <text x={374} y={76} fontSize={10.5} fontWeight={700} fill={PAL.secondary}>
        {hsub("U_ref")}
      </text>

      {/* Señal medida U_b */}
      <VecArrow x1={180} y1={135} x2={290} y2={135} color={PAL.primary} width={2.2} head={7} />
      <rect x={196} y={108} width={78} height={20} rx={6} fill={PAL.primaryTint} stroke="#1d5bbf44" strokeWidth={1} />
      <text x={235} y={122} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={PAL.primary}>
        {hsub("mide U_b")}
      </text>

      {/* Lazo de actuación I_exc */}
      {beat >= 1 && loopAlpha > 0.02 && (
        <g opacity={loopAlpha}>
          <path d="M365,172 V222 H110" fill="none" stroke={PAL.alert} strokeWidth={2.3} strokeLinejoin="round" />
          <VecArrow x1={110} y1={222} x2={110} y2={175} color={PAL.alert} width={2.3} head={7.5} />
          <rect x={156} y={208} width={166} height={26} rx={8} fill={PAL.alertTint} stroke="#c2410c55" strokeWidth={1} />
          <text x={239} y={225} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={PAL.alert}>
            {hsub("I_exc al rotor → mueve E₀ y Q")}
          </text>
        </g>
      )}

      {/* Nota inferior */}
      <rect x={44} y={262} width={392} height={36} rx={10} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={240} y={284} textAnchor="middle" fontSize={11} fontWeight={600} fill={PAL.ink}>
        {hsub("Regulador de velocidad (turbina) → P   |   Regulador AVR (rotor) → U_b y Q")}
      </text>
    </svg>
  );
}

const W02_F: PQFrame = { ox: 146, oy: 266, s: 132 };

export function NameplateChoiceChallengeFigure({
  size,
  fp,
  ok,
  solved,
  eNeed,
  eRated,
  onCycleSize,
  onCycleFp,
}: {
  size: number;
  fp: number;
  ok: boolean;
  solved: boolean;
  eNeed: number;
  eRated: number;
  onCycleSize: () => void;
  onCycleFp: () => void;
}) {
  const need = pq(W02_F, W42.q / size, W42.p / size);
  const sNeed = Math.hypot(W42.p, W42.q);
  const sOk = size >= sNeed - 1e-6;
  const eOk = eRated >= eNeed - 1e-6;
  const dotColor = ok ? PAL.nominal : PAL.alert;

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Reto: límites de la máquina elegida y punto pedido"
    >
      {/* Cabecera explicativa sobre el diagrama */}
      <text x={146} y={24} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.ink}>
        El punto pedido debe quedar dentro de ambos arcos
      </text>
      <rect x={24} y={36} width={116} height={20} rx={6} fill={PAL.primaryTint} stroke="#1d5bbf44" strokeWidth={1} />
      <text x={82} y={50} textAnchor="middle" fontSize={10} fontWeight={700} fill={PAL.primary}>
        {hsub("Estátor: S ≤ Sₙ")}
      </text>
      <rect x={150} y={36} width={132} height={20} rx={6} fill={PAL.alertTint} stroke="#c2410c44" strokeWidth={1} />
      <text x={216} y={50} textAnchor="middle" fontSize={10} fontWeight={700} fill={PAL.alert}>
        {hsub("Rotor: E₀ ≤ E₀ₘₐₓ")}
      </text>

      <PQAxes f={W02_F} qMin={-0.95} qMax={1.05} pMax={1.1} />
      <Limits f={W02_F} x={W42.xs} eMax={w42Rated(fp)} />

      {/* Punto pedido en base de la máquina (preciso para ver si cae dentro o fuera) */}
      <line x1={need.x - 4} y1={need.y + 4} x2={q(need.x - 24)} y2={q(need.y + 20)} stroke={dotColor} strokeWidth={1} strokeOpacity={0.6} />
      <circle cx={need.x} cy={need.y} r={6.5} fill="none" stroke={dotColor} strokeWidth={1.1} strokeOpacity={0.55} />
      <circle cx={need.x} cy={need.y} r={3.6} fill={dotColor} stroke="#ffffff" strokeWidth={1.4} />
      <rect x={q(need.x - 118)} y={q(need.y + 18)} width={108} height={20} rx={6} fill="#ffffff" stroke={dotColor} strokeOpacity={0.5} strokeWidth={1} />
      <text x={q(need.x - 64)} y={q(need.y + 32)} fontSize={10} fontWeight={700} fill={dotColor} textAnchor="middle">
        80 MW + 45 Mvar
      </text>

      {/* Selectores interactivos */}
      <text x={385} y={20} textAnchor="middle" fontSize={9.5} fontWeight={600} fill={PAL.muted}>
        Pulsa para cambiar la placa
      </text>
      <Toggle
        x={304}
        y={28}
        w={162}
        label={`S nominal: ${size} MVA ↻`}
        on
        color={C.curve}
        onPress={onCycleSize}
      />
      <Toggle
        x={304}
        y={64}
        w={162}
        label={`fp nominal: ${es(fp, 2)} ↻`}
        on
        color={C.derivative}
        onPress={onCycleFp}
      />

      {/* Tarjeta de telemetría con comprobación de los dos límites */}
      <rect x={304} y={106} width={162} height={158} rx={10} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <rect
        x={314}
        y={114}
        width={142}
        height={22}
        rx={11}
        fill={solved ? PAL.nominalTint : ok ? PAL.primaryTint : PAL.alertTint}
        stroke={solved ? PAL.nominal : ok ? PAL.primary : PAL.alert}
        strokeOpacity={0.45}
        strokeWidth={1}
      />
      <text
        x={385}
        y={129}
        textAnchor="middle"
        fontSize={10.5}
        fontWeight={700}
        fill={solved ? PAL.nominal : ok ? PAL.primary : PAL.alert}
      >
        {solved ? "Placa óptima" : ok ? "Cubre el punto" : "Insuficiente"}
      </text>

      <text x={316} y={154} fontSize={9.5} fontWeight={700} fill={PAL.primary}>
        {hsub("1. Estátor (S ≤ Sₙ)")}
      </text>
      <text
        x={316}
        y={170}
        fontSize={10.5}
        fontWeight={700}
        fill={sOk ? PAL.nominal : PAL.alert}
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        {`${sOk ? "✓" : "✗"} ${es(sNeed, 1)} / ${size} MVA`}
      </text>

      <line x1={316} y1={184} x2={454} y2={184} stroke={PAL.cardBorder} strokeWidth={1} />

      <text x={316} y={202} fontSize={9.5} fontWeight={700} fill={PAL.alert}>
        {hsub("2. Rotor (E₀ ≤ E₀ₘₐₓ)")}
      </text>
      <text
        x={316}
        y={218}
        fontSize={10.5}
        fontWeight={700}
        fill={eOk ? PAL.nominal : PAL.alert}
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        {`${eOk ? "✓" : "✗"} ${es(eNeed, 2)} / ${es(eRated, 2)} p.u.`}
      </text>

      <text x={385} y={248} textAnchor="middle" fontSize={9.5} fill={PAL.muted}>
        {ok ? "Prueba si cabe una menor" : "Sube S o baja el fp nominal"}
      </text>
    </svg>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// W03 · Perder una línea y redes débiles
// ═══════════════════════════════════════════════════════════════════════════

const dx = (d: number) => q(50 + (d / 180) * 380);
const py = (p: number) => q(270 - (p / 1.6) * 230);
const sinePath = (pmax: number) =>
  Array.from({ length: 61 }, (_, k) => `${k ? "L" : "M"}${dx(k * 3)},${py(pmax * Math.sin((k * 3 * Math.PI) / 180))}`).join(" ");

function PDeltaAxes() {
  return (
    <g>
      <g stroke="#e2e8f0" strokeWidth={0.8}>
        {[0.4, 0.8, 1.2].map((pv) => (
          <line key={`p-${pv}`} x1={50} x2={430} y1={py(pv)} y2={py(pv)} />
        ))}
        {[45, 90, 135].map((d) => (
          <line key={`d-${d}`} x1={dx(d)} x2={dx(d)} y1={34} y2={270} />
        ))}
      </g>
      <line x1={50} x2={436} y1={270} y2={270} stroke={PAL.ink} strokeWidth={1.3} />
      <line x1={50} x2={50} y1={270} y2={30} stroke={PAL.ink} strokeWidth={1.3} />
      <polygon points="442,270 434,266.5 434,273.5" fill={PAL.ink} />
      <polygon points="50,24 46.5,32 53.5,32" fill={PAL.ink} />
      {[0.4, 0.8, 1.2].map((pv) => (
        <text key={`tp-${pv}`} x={44} y={py(pv) + 3.5} textAnchor="end" fontSize={10} fill={PAL.muted} style={{ fontVariantNumeric: "tabular-nums" }}>
          {es(pv, 1)}
        </text>
      ))}
      {[0, 45, 90, 135, 180].map((d) => (
        <text key={`td-${d}`} x={dx(d)} y={286} textAnchor="middle" fontSize={10} fill={PAL.muted}>
          {`${d}°`}
        </text>
      ))}
      <text x={448} y={274} fontSize={12} fontWeight={700} fill={PAL.ink}>
        δ
      </text>
      <text x={58} y={36} fontSize={11.5} fontWeight={700} fill={PAL.ink}>
        P (p.u.)
      </text>
    </g>
  );
}

export function TwoLinesCurveFigure({ beat }: { beat: number }) {
  const oneAlpha = useTween(beat >= 1 ? 1 : 0, beat, 380);
  const p2 = w43Pmax(2);
  const p1 = w43Pmax(1);
  const pDemo = 0.9;
  const dDemo2 = (Math.asin(pDemo / p2) * 180) / Math.PI;
  const dDemo1 = (Math.asin(pDemo / p1) * 180) / Math.PI;

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Curvas potencia–ángulo con dos líneas y con una"
    >
      <PDeltaAxes />

      {/* Curva 2 líneas */}
      <path d={sinePath(p2)} fill="none" stroke={PAL.primary} strokeWidth={2.9} strokeLinecap="round" />
      <rect x={q(dx(90) - 66)} y={q(py(p2) - 26)} width={132} height={20} rx={6} fill="#ffffff" stroke="#1d5bbf44" strokeWidth={1} />
      <text x={dx(90)} y={q(py(p2) - 12)} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={PAL.primary} style={{ fontVariantNumeric: "tabular-nums" }}>
        {hsub(`2 líneas · Pₘₐₓ = ${es(p2, 2)}`)}
      </text>

      {beat >= 1 && oneAlpha > 0.02 && (
        <g opacity={oneAlpha}>
          <path d={sinePath(p1)} fill="none" stroke={PAL.alert} strokeWidth={2.8} strokeLinecap="round" />
          <rect x={324} y={64} width={136} height={42} rx={8} fill={PAL.alertTint} stroke="#c2410c44" strokeWidth={1} />
          <text x={392} y={81} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={PAL.alert}>
            1 línea (falta)
          </text>
          <text x={392} y={97} textAnchor="middle" fontSize={10} fontWeight={600} fill={PAL.ink} style={{ fontVariantNumeric: "tabular-nums" }}>
            {hsub(`P′ₘₐₓ = ${es(p1, 2)} (baja)`)}
          </text>

          {/* Salto de δ a igual potencia */}
          <line x1={50} x2={dx(dDemo1) + 14} y1={py(pDemo)} y2={py(pDemo)} stroke={PAL.nominal} strokeWidth={1.6} strokeDasharray="4 3" />
          <circle cx={dx(dDemo2)} cy={py(pDemo)} r={4.5} fill={PAL.primary} />
          <circle cx={dx(dDemo1)} cy={py(pDemo)} r={4.5} fill={PAL.alert} />
          <VecArrow x1={dx(dDemo2) + 5} y1={py(pDemo)} x2={dx(dDemo1) - 5} y2={py(pDemo)} color={PAL.ink} width={1.8} head={6} />
          <text x={q((dx(dDemo2) + dx(dDemo1)) / 2)} y={q(py(pDemo) + 16)} textAnchor="middle" fontSize={10} fontWeight={700} fill={PAL.ink}>
            {hsub("δ₂ → δ₁")}
          </text>
        </g>
      )}
    </svg>
  );
}

export function WeakGridDiagramFigure({ beat }: { beat: number }) {
  const weakAlpha = useTween(beat >= 1 ? 1 : 0, beat, 380);

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Generador conectado a una red aislada o débil"
    >
      <rect x={28} y={16} width={424} height={26} rx={13} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={240} y={33} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.ink}>
        {beat === 0
          ? "Red aislada: el generador impone frecuencia y tensión a su carga"
          : "Red débil: X de red alta → la corriente I altera U en el punto de conexión"}
      </text>

      {/* Generador */}
      <circle cx={78} cy={146} r={32} fill="#ffffff" stroke={PAL.ink} strokeWidth={2} />
      <text x={78} y={151} textAnchor="middle" fontSize={15} fontWeight={700} fill={PAL.ink}>
        G
      </text>
      <text x={78} y={194} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={PAL.muted}>
        Generador
      </text>

      {/* Línea hasta punto de conexión */}
      <line x1={110} y1={146} x2={208} y2={146} stroke={PAL.ink} strokeWidth={2.2} />
      <VecArrow x1={134} y1={132} x2={176} y2={132} color={PAL.nominal} width={1.8} head={6.5} />
      <text x={155} y={124} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.nominal}>
        I
      </text>

      {/* Punto de conexión */}
      <Terminal cx={210} cy={146} color={PAL.flux} />
      <rect x={152} y={76} width={116} height={24} rx={7} fill={PAL.fluxTint} stroke="#b4530955" strokeWidth={1} />
      <text x={210} y={92} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={PAL.flux}>
        punto de conexión
      </text>
      <line x1={210} y1={100} x2={210} y2={140} stroke={PAL.flux} strokeWidth={1.2} strokeDasharray="3 2" />

      {/* Tramo derecho */}
      {beat === 0 ? (
        <line x1={214} y1={146} x2={344} y2={146} stroke={PAL.ink} strokeWidth={2.2} />
      ) : (
        <g opacity={weakAlpha}>
          <line x1={214} y1={146} x2={256} y2={146} stroke={PAL.primary} strokeWidth={2.2} />
          <IecInductor cx={278} cy={146} color={PAL.primary} length={44} />
          <line x1={300} y1={146} x2={344} y2={146} stroke={PAL.primary} strokeWidth={2.2} />
          <rect x={238} y={172} width={80} height={22} rx={6} fill={PAL.primaryTint} stroke="#1d5bbf44" strokeWidth={1} />
          <text x={278} y={187} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={PAL.primary}>
            X de la red
          </text>
        </g>
      )}

      {/* Destino: carga aislada / red débil */}
      <rect
        x={344}
        y={106}
        width={108}
        height={80}
        rx={10}
        fill={beat >= 1 ? PAL.alertTint : PAL.secondaryTint}
        stroke={beat >= 1 ? PAL.alert : PAL.secondary}
        strokeWidth={1.6}
      />
      <text x={398} y={144} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={beat >= 1 ? PAL.alert : PAL.secondary}>
        {beat >= 1 ? "Red débil" : "Carga aislada"}
      </text>
      <text x={398} y={164} textAnchor="middle" fontSize={10} fontWeight={600} fill={PAL.muted}>
        {hsub(beat >= 1 ? "S_cc baja" : "f y U propias")}
      </text>

      {/* Tarjeta inferior */}
      <rect x={36} y={248} width={408} height={42} rx={10} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={240} y={273} textAnchor="middle" fontSize={11} fontWeight={600} fill={PAL.ink}>
        {hsub(beat === 0
          ? "Sin red infinita: el regulador de velocidad fija f y la excitación fija U"
          : "X_red = U² / S_cc → suele limitar la potencia por variación de tensión ΔU")}
      </text>
    </svg>
  );
}

export function SafePowerChallengeFigure({
  p,
  d2,
  d1,
  solved,
  onChangeP,
}: {
  p: number;
  d2: number | null;
  d1: number | null;
  solved: boolean;
  onChangeP: (nextP: number) => void;
}) {
  const p2 = w43Pmax(2);
  const p1 = w43Pmax(1);
  const lineColor = d1 === null ? PAL.alert : solved ? PAL.nominal : PAL.primary;
  const dragging = useRef(false);
  const yP = py(p);

  const snapP = (raw: number) =>
    Math.round(Math.round(Math.max(W43.min, Math.min(W43.max, raw)) / W43.step) * W43.step * 100) / 100;

  const moveFromPointer = (e: PointerEvent<SVGGElement>) => {
    const svg = e.currentTarget.ownerSVGElement;
    const ctm = svg?.getScreenCTM();
    if (!ctm) return;
    const my = (e.clientY - ctm.f) / ctm.d;
    onChangeP(snapP(((270 - my) / 230) * 1.6));
  };

  const onKeyDown = (e: KeyboardEvent<SVGGElement>) => {
    if (e.key === "ArrowUp" || e.key === "ArrowRight") {
      e.preventDefault();
      e.stopPropagation();
      onChangeP(snapP(p + W43.step));
    } else if (e.key === "ArrowDown" || e.key === "ArrowLeft") {
      e.preventDefault();
      e.stopPropagation();
      onChangeP(snapP(p - W43.step));
    }
  };

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Reto: potencia de la turbina frente a las curvas P–δ"
    >
      <PDeltaAxes />

      {/* Tope teórico con una línea */}
      <line x1={50} x2={310} y1={py(p1)} y2={py(p1)} stroke={PAL.alert} strokeWidth={1.1} strokeDasharray="3 3" opacity={0.7} />

      <path d={sinePath(p2)} fill="none" stroke={PAL.primary} strokeWidth={2.7} strokeLinecap="round" />
      <path d={sinePath(p1)} fill="none" stroke={PAL.alert} strokeWidth={2.7} strokeLinecap="round" />
      <text x={dx(58)} y={py(p2 * Math.sin((58 * Math.PI) / 180)) - 8} fontSize={10.5} fontWeight={700} fill={PAL.primary} textAnchor="end">
        2 líneas
      </text>
      <text x={dx(134) - 6} y={py(p1 * Math.sin((134 * Math.PI) / 180)) + 16} fontSize={10.5} fontWeight={700} fill={PAL.alert} textAnchor="end">
        1 línea
      </text>

      {/* Recta arrastrable de la turbina (se arrastra toda la línea arriba/abajo) */}
      <g
        role="button"
        tabIndex={0}
        aria-label={`turbina, P = ${es(p)}`}
        data-notebook-interactive
        style={{ cursor: "ns-resize", touchAction: "none" }}
        onPointerDown={(e) => {
          e.stopPropagation();
          e.currentTarget.setPointerCapture(e.pointerId);
          dragging.current = true;
          moveFromPointer(e);
        }}
        onPointerMove={(e) => {
          if (!dragging.current) return;
          e.stopPropagation();
          moveFromPointer(e);
        }}
        onPointerUp={(e) => {
          dragging.current = false;
          if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
        }}
        onKeyDown={onKeyDown}
      >
        <rect x={50} y={q(yP - 12)} width={404} height={24} fill="transparent" />
        <line x1={50} x2={430} y1={yP} y2={yP} stroke={lineColor} strokeWidth={2.3} strokeDasharray="6 4" />
        {/* Tirador vertical discreto en el extremo derecho */}
        <rect x={432} y={q(yP - 11)} width={18} height={22} rx={6} fill="#ffffff" stroke={lineColor} strokeWidth={1.3} />
        <path
          d={`M438,${q(yP - 3)} L441,${q(yP - 7)} L444,${q(yP - 3)} M438,${q(yP + 3)} L441,${q(yP + 7)} L444,${q(yP + 3)}`}
          fill="none"
          stroke={lineColor}
          strokeWidth={1.4}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {d2 !== null && <circle cx={dx(d2)} cy={yP} r={5.5} fill={PAL.primary} stroke="#ffffff" strokeWidth={1.5} pointerEvents="none" />}
      {d1 !== null && <circle cx={dx(d1)} cy={yP} r={5.5} fill={PAL.alert} stroke="#ffffff" strokeWidth={1.5} pointerEvents="none" />}

      {/* Tarjeta de telemetría */}
      <rect x={282} y={12} width={186} height={80} rx={10} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <rect
        x={288}
        y={19}
        width={174}
        height={20}
        rx={10}
        fill={d1 === null ? PAL.alertTint : solved ? PAL.nominalTint : PAL.primaryTint}
        stroke={lineColor}
        strokeOpacity={0.45}
        strokeWidth={1}
      />
      <text x={375} y={33} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={lineColor} style={{ fontVariantNumeric: "tabular-nums" }}>
        {`Turbina P = ${es(p)}: ${d1 === null ? "inestable" : solved ? "límite seguro" : "aguanta"}`}
      </text>
      <g fontSize={10.5} fontWeight={600} fill={PAL.ink} style={{ fontVariantNumeric: "tabular-nums" }}>
        <text x={294} y={58} fill={PAL.primary}>
          {hsub(`2 líneas: ${d2 === null ? "sin sincronismo" : `δ₂ = ${es(d2, 1)}°`}`)}
        </text>
        <text x={294} y={76} fill={PAL.alert}>
          {hsub(`1 línea: ${d1 === null ? "pierde el paso" : `δ₁ = ${es(d1, 1)}°`}`)}
        </text>
      </g>
    </svg>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// W04 · Generador de inducción de jaula (SCIG)
// ═══════════════════════════════════════════════════════════════════════════

const TH = thevenin();
function signedTorque(n: number) {
  const s = (MOTOR.n1 - n) / MOTOR.n1;
  if (Math.abs(s) < 1e-6) return 0;
  const r2s = MOTOR.r2 / s;
  return (3 * TH.u ** 2 * r2s) / (((2 * Math.PI * MOTOR.n1) / 60) * ((TH.r + r2s) ** 2 + (TH.x + MOTOR.x2) ** 2));
}
const MREF = signedTorque(1440);
const WIDE: Graph = { x0: 44, x1: 444, y0: 162, y1: 48, nMin: 1000, nMax: 2000, mMax: 3 };
export const W04_G: Graph = { x0: 60, x1: 430, y0: 230, y1: 50, nMin: W44.min, nMax: W44.max, mMax: 3.2 };

export function ScigMotorGenCurveFigure({ beat }: { beat: number }) {
  const linAlpha = useTween(beat >= 1 ? 1 : 0, beat, 380);
  const nxSync = gx(WIDE, 1500);
  const genPath = Array.from({ length: 61 }, (_, k) => {
    const n = 1500.5 + (499.5 * k) / 60;
    const m = signedTorque(n) / MREF;
    return `${k ? "L" : "M"}${gx(WIDE, n)},${gy(WIDE, m)}`;
  }).join(" ");

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Curva par–velocidad del motor y del generador de inducción"
    >
      {/* Sombreados motor / generador */}
      <rect x={WIDE.x0} y={WIDE.y1} width={q(nxSync - WIDE.x0)} height={q(WIDE.y0 - WIDE.y1)} fill={PAL.primaryTint} opacity={0.45} />
      <rect x={nxSync} y={WIDE.y1} width={q(WIDE.x1 - nxSync)} height={q(WIDE.y0 - WIDE.y1)} fill="#ffffff" opacity={0.2} />
      <rect x={nxSync} y={WIDE.y0} width={q(WIDE.x1 - nxSync)} height={q(WIDE.y0 - WIDE.y1)} fill={PAL.nominalTint} opacity={0.45} />

      {/* Rejilla */}
      <g stroke="#e2e8f0" strokeWidth={0.8}>
        {[-2, -1, 1, 2].map((m) => (
          <line key={m} x1={WIDE.x0} x2={WIDE.x1} y1={gy(WIDE, m)} y2={gy(WIDE, m)} />
        ))}
      </g>

      {/* Ejes */}
      <line x1={WIDE.x0} x2={WIDE.x1 + 8} y1={WIDE.y0} y2={WIDE.y0} stroke={PAL.ink} strokeWidth={1.3} />
      <polygon points={`${WIDE.x1 + 12},${WIDE.y0} ${WIDE.x1 + 4},${WIDE.y0 - 3.5} ${WIDE.x1 + 4},${WIDE.y0 + 3.5}`} fill={PAL.ink} />
      <line x1={nxSync} x2={nxSync} y1={34} y2={290} stroke={PAL.ink} strokeWidth={1.2} strokeDasharray="4 4" />
      <text x={nxSync} y={306} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.ink}>
        {hsub("n₁ = 1 500 r/min")}
      </text>
      <text x={WIDE.x1 + 8} y={WIDE.y0 - 8} textAnchor="end" fontSize={11} fontWeight={600} fill={PAL.ink}>
        n (r/min)
      </text>
      <text x={nxSync + 8} y={40} fontSize={11} fontWeight={700} fill={PAL.ink}>
        {hsub("M / Mₙ")}
      </text>

      {/* Curvas */}
      <path d={curvePath(WIDE, (n) => signedTorque(n) / MREF, 1000, 1499.5, 60)} fill="none" stroke={PAL.primary} strokeWidth={2.9} strokeLinecap="round" />
      <path d={genPath} fill="none" stroke={PAL.nominal} strokeWidth={2.9} strokeLinecap="round" />

      {/* Badges de zona */}
      <rect x={60} y={50} width={118} height={24} rx={7} fill="#ffffff" stroke="#1d5bbf44" strokeWidth={1} />
      <text x={119} y={66} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={PAL.primary}>
        Motor (s &gt; 0, M &gt; 0)
      </text>

      <rect x={294} y={184} width={144} height={24} rx={7} fill="#ffffff" stroke="#167a3f44" strokeWidth={1} />
      <text x={366} y={200} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={PAL.nominal}>
        Generador (s &lt; 0, M &lt; 0)
      </text>

      {/* Recuadro de zona lineal */}
      {beat >= 1 && linAlpha > 0.02 && (
        <g opacity={linAlpha}>
          <rect
            x={gx(WIDE, 1430)}
            y={gy(WIDE, 1.3)}
            width={q(gx(WIDE, 1570) - gx(WIDE, 1430))}
            height={q(gy(WIDE, -1.3) - gy(WIDE, 1.3))}
            rx={6}
            fill={PAL.fluxTint}
            fillOpacity={0.35}
            stroke={PAL.flux}
            strokeWidth={1.6}
            strokeDasharray="4 3"
          />
          <rect x={286} y={96} width={144} height={36} rx={8} fill={PAL.fluxTint} stroke="#b4530955" strokeWidth={1} />
          <text x={358} y={112} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={PAL.flux}>
            Zona de trabajo lineal
          </text>
          <text x={358} y={126} textAnchor="middle" fontSize={9.5} fontWeight={600} fill={PAL.ink}>
            |s| ≤ 3 % → P ∝ −s
          </text>
        </g>
      )}
    </svg>
  );
}

export function ScigReactiveFlowFigure({ beat }: { beat: number }) {
  const capAlpha = useTween(beat >= 1 ? 1 : 0, beat, 380);

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Flujos de potencia activa y reactiva del generador de inducción"
    >
      <rect x={28} y={16} width={424} height={26} rx={13} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={240} y={33} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.ink}>
        {beat === 0
          ? "El SCIG entrega P activa, pero siempre absorbe Q para magnetizarse"
          : "La batería de condensadores suministra Q en bornes y descarga la red"}
      </text>

      {/* Máquina SCIG */}
      <circle cx={96} cy={146} r={38} fill="#ffffff" stroke={PAL.ink} strokeWidth={2} />
      <text x={96} y={144} textAnchor="middle" fontSize={14} fontWeight={700} fill={PAL.ink}>
        SCIG
      </text>
      <text x={96} y={160} textAnchor="middle" fontSize={10} fontWeight={600} fill={PAL.muted}>
        jaula
      </text>
      <Terminal cx={134} cy={124} color={PAL.nominal} />
      <Terminal cx={134} cy={168} color={PAL.alert} />

      {/* Red */}
      <rect x={346} y={96} width={104} height={100} rx={10} fill={PAL.secondaryTint} stroke={PAL.secondary} strokeWidth={1.8} />
      <text x={398} y={144} textAnchor="middle" fontSize={14} fontWeight={700} fill={PAL.secondary}>
        Red
      </text>
      <text x={398} y={162} textAnchor="middle" fontSize={10} fontWeight={600} fill={PAL.muted}>
        50 Hz; U fija
      </text>

      {/* Flujo P (hacia red) */}
      <VecArrow x1={142} y1={124} x2={342} y2={124} color={PAL.nominal} width={3} head={8.5} />
      <rect x={182} y={92} width={118} height={22} rx={7} fill={PAL.nominalTint} stroke="#167a3f44" strokeWidth={1} />
      <text x={241} y={107} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={PAL.nominal}>
        P activa → red
      </text>

      {/* Flujo Q (desde red hacia SCIG) */}
      <VecArrow x1={342} y1={168} x2={142} y2={168} color={PAL.alert} width={3} head={8.5} />
      <rect x={256} y={178} width={82} height={22} rx={7} fill={PAL.alertTint} stroke="#c2410c44" strokeWidth={1} />
      <text x={297} y={193} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={PAL.alert}>
        Q magnetiz.
      </text>

      {/* Condensadores en bornes */}
      {beat >= 1 && capAlpha > 0.02 && (
        <g opacity={capAlpha}>
          <circle cx={216} cy={168} r={3.5} fill={PAL.primary} />
          <line x1={216} y1={168} x2={216} y2={228} stroke={PAL.primary} strokeWidth={2.2} />
          <line x1={198} y1={228} x2={234} y2={228} stroke={PAL.primary} strokeWidth={2.6} strokeLinecap="round" />
          <line x1={198} y1={238} x2={234} y2={238} stroke={PAL.primary} strokeWidth={2.6} strokeLinecap="round" />
          <line x1={216} y1={238} x2={216} y2={258} stroke={PAL.primary} strokeWidth={2} />
          <line x1={202} y1={258} x2={230} y2={258} stroke={PAL.ink} strokeWidth={1.6} />

          <VecArrow x1={202} y1={222} x2={202} y2={182} color={PAL.primary} width={2} head={7} />
          <rect x={248} y={218} width={166} height={38} rx={8} fill={PAL.primaryTint} stroke="#1d5bbf44" strokeWidth={1} />
          <text x={331} y={234} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={PAL.primary}>
            Batería de condensadores
          </text>
          <text x={331} y={249} textAnchor="middle" fontSize={10} fontWeight={600} fill={PAL.ink}>
            {hsub("Q_C = P·tan φ en bornes")}
          </text>
        </g>
      )}
    </svg>
  );
}

export function ScigPowerChallengeFigure({
  n,
  p,
  solved,
  onChangeN,
}: {
  n: number;
  p: number;
  solved: boolean;
  onChangeN: (nextN: number) => void;
}) {
  const slipPct = ((W44.n1 - n) / W44.n1) * 100;
  const ptColor = p < 0 ? PAL.alert : solved ? PAL.nominal : PAL.flux;

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Reto: potencia del generador de inducción frente a la velocidad"
    >
      <Axes g={W04_G} yLabel="P (MW)" />

      {/* Zona objetivo 1 MW */}
      <line x1={W04_G.x0} x2={W04_G.x1} y1={gy(W04_G, 1)} y2={gy(W04_G, 1)} stroke={PAL.nominal} strokeWidth={1.2} strokeDasharray="5 4" />
      <text x={W04_G.x1 - 4} y={gy(W04_G, 1) - 6} fontSize={10} fontWeight={700} fill={PAL.nominal} textAnchor="end">
        Objetivo: 1 MW
      </text>

      {/* Sincronismo */}
      <line x1={gx(W04_G, 1500)} x2={gx(W04_G, 1500)} y1={W04_G.y1 - 8} y2={W04_G.y0 + 38} stroke={PAL.ink} strokeDasharray="4 4" strokeWidth={1.2} />
      <text x={gx(W04_G, 1500)} y={W04_G.y0 + 54} fontSize={11} fontWeight={700} fill={PAL.ink} textAnchor="middle">
        {hsub("n₁ = 1 500")}
      </text>
      <line x1={gx(W04_G, 1530)} x2={gx(W04_G, 1530)} y1={W04_G.y0 - 4} y2={W04_G.y0 + 4} stroke={PAL.muted} />
      <text x={gx(W04_G, 1530)} y={W04_G.y0 + 18} fontSize={10.5} fill={PAL.muted} textAnchor="middle">
        1 530
      </text>

      {/* Recta lineal generador / motor */}
      <line x1={gx(W04_G, 1500)} x2={gx(W04_G, W44.max)} y1={gy(W04_G, 0)} y2={gy(W04_G, scigPower(W44.max))} stroke={PAL.nominal} strokeWidth={3} strokeLinecap="round" />
      <line x1={gx(W04_G, W44.min)} x2={gx(W04_G, 1500)} y1={gy(W04_G, scigPower(W44.min))} y2={gy(W04_G, 0)} stroke={PAL.primary} strokeWidth={2.6} opacity={0.6} strokeLinecap="round" />
      <text x={64} y={252} fontSize={10.5} fontWeight={700} fill={PAL.primary}>
        motor
      </text>

      {[1, 2, 3].map((v) => (
        <g key={v}>
          <line x1={W04_G.x0 - 4} x2={W04_G.x0 + 4} y1={gy(W04_G, v)} y2={gy(W04_G, v)} stroke={PAL.muted} />
          <text x={W04_G.x0 - 8} y={gy(W04_G, v) + 4} fontSize={10.5} fill={PAL.muted} textAnchor="end">
            {hsub(v)}
          </text>
        </g>
      ))}

      {/* Punto nominal 2 MW */}
      <circle cx={gx(W04_G, 1530)} cy={gy(W04_G, 2)} r={4} fill={PAL.ink} />
      <text x={gx(W04_G, 1530) - 8} y={gy(W04_G, 2) - 8} fontSize={10} fontWeight={600} fill={PAL.muted} textAnchor="end">
        2 MW nom.
      </text>

      {/* Tarjeta de telemetría */}
      <rect x={116} y={14} width={184} height={66} rx={10} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <rect
        x={124}
        y={21}
        width={168}
        height={20}
        rx={10}
        fill={p < 0 ? PAL.alertTint : solved ? PAL.nominalTint : PAL.fluxTint}
        stroke={ptColor}
        strokeOpacity={0.45}
        strokeWidth={1}
      />
      <text x={208} y={35} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={ptColor} style={{ fontVariantNumeric: "tabular-nums" }}>
        {`${p >= 0 ? "Entrega" : "Consume"} ${plainRelation(Math.abs(p), 2)} MW`}
      </text>
      <text x={208} y={56} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={PAL.ink} style={{ fontVariantNumeric: "tabular-nums" }}>
        {`n = ${es(n, 0)} r/min`}
      </text>
      <text x={208} y={71} textAnchor="middle" fontSize={10} fill={PAL.muted} style={{ fontVariantNumeric: "tabular-nums" }}>
        {`s = ${es(slipPct, 2)} %`}
      </text>

      <DraggablePoint
        x={gx(W04_G, n)}
        y={gy(W04_G, p)}
        label={`velocidad de la turbina: ${es(n, 0)} r/min`}
        color={solved ? C.tangent : C.secant}
        step={(W44.step / (W04_G.nMax - W04_G.nMin)) * (W04_G.x1 - W04_G.x0)}
        onMove={(mx) => {
          const nv = Math.round(Math.max(W44.min, Math.min(W44.max, gn(W04_G, mx))) / W44.step) * W44.step;
          onChangeN(nv);
        }}
      />
    </svg>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// W05 · Generador doblemente alimentado (DFIG)
// ═══════════════════════════════════════════════════════════════════════════

export const W05_G: Graph = { x0: 50, x1: 430, y0: 200, y1: 40, nMin: W45.min, nMax: W45.max, mMax: 20 };
const f2 = (n: number) => Math.abs(dfigSlip(n)) * W45.f;

function DfigBaseDiagram({ rotorOut }: { rotorOut: boolean | null }) {
  const y = 114;
  return (
    <g>
      {/* Generador DFIG */}
      <circle cx={88} cy={y} r={36} fill="#ffffff" stroke={PAL.ink} strokeWidth={2} />
      <circle cx={88} cy={y} r={20} fill={PAL.fluxTint} stroke={PAL.flux} strokeWidth={1.4} strokeDasharray="3 2" />
      <text x={88} y={y + 4} textAnchor="middle" fontSize={13} fontWeight={700} fill={PAL.ink}>
        DFIG
      </text>
      <Terminal cx={124} cy={y - 18} color={PAL.primary} />
      <Terminal cx={88} cy={y + 36} color={PAL.flux} />

      {/* Red */}
      <rect x={364} y={y - 52} width={88} height={104} rx={10} fill={PAL.secondaryTint} stroke={PAL.secondary} strokeWidth={1.8} />
      <text x={408} y={y - 4} textAnchor="middle" fontSize={14} fontWeight={700} fill={PAL.secondary}>
        Red
      </text>
      <text x={408} y={y + 15} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={PAL.muted}>
        50 Hz
      </text>

      {/* Rama estátor directa */}
      <VecArrow x1={128} y1={y - 18} x2={360} y2={y - 18} color={PAL.primary} width={2.6} head={8} />
      <rect x={182} y={y - 46} width={128} height={22} rx={7} fill={PAL.primaryTint} stroke="#1d5bbf44" strokeWidth={1} />
      <text x={246} y={y - 31} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={PAL.primary}>
        {hsub("estátor directo (P_s)")}
      </text>

      {/* Rama rotor con convertidor */}
      <path d={`M88,${y + 39} V${y + 82} H182`} fill="none" stroke={PAL.flux} strokeWidth={2.2} strokeLinejoin="round" />
      <rect x={182} y={y + 62} width={118} height={40} rx={8} fill={PAL.fluxTint} stroke={PAL.flux} strokeWidth={1.6} />
      <text x={241} y={y + 80} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PAL.flux}>
        Convertidor
      </text>
      <text x={241} y={y + 95} textAnchor="middle" fontSize={9.5} fontWeight={600} fill={PAL.muted}>
        {hsub("f₂ = |s|·f  (anillos)")}
      </text>

      <path d={`M300,${y + 82} H332 V${y + 20} H360`} fill="none" stroke={rotorOut === false ? PAL.alert : PAL.nominal} strokeWidth={2.2} strokeLinejoin="round" />
      {rotorOut === true && <VecArrow x1={332} y1={y + 20} x2={362} y2={y + 20} color={PAL.nominal} width={2.4} head={7.5} />}
      {rotorOut === false && <VecArrow x1={362} y1={y + 20} x2={330} y2={y + 20} color={PAL.alert} width={2.4} head={7.5} />}
      <text x={135} y={y + 74} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={PAL.flux}>
        {hsub("rotor (P_r)")}
      </text>
    </g>
  );
}

export function DfigSchemeFigure({ beat }: { beat: number }) {
  const convAlpha = useTween(beat >= 1 ? 1 : 0, beat, 380);

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Esquema del generador doblemente alimentado"
    >
      <rect x={16} y={14} width={448} height={26} rx={13} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={240} y={31} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={PAL.ink}>
        {hsub(beat === 0
          ? "Estátor directo a 50 Hz; el rotor recibe corriente a frecuencia f₂ = |s|·f"
          : "Rango ±30 % de velocidad con un convertidor de fracción reducida")}
      </text>

      <DfigBaseDiagram rotorOut={beat >= 1 ? true : null} />

      <rect x={24} y={248} width={432} height={46} rx={10} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      {beat === 0 ? (
        <text x={240} y={276} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={PAL.ink}>
          El campo rotórico compensa el giro mecánico → el estátor sigue a 50 Hz
        </text>
      ) : (
        <g opacity={convAlpha}>
          <text x={240} y={268} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.nominal}>
            {hsub("Velocidad variable (n₁ ± 30 %) → aprovecha mejor cada viento")}
          </text>
          <text x={240} y={284} textAnchor="middle" fontSize={10} fontWeight={600} fill={PAL.muted}>
            {hsub("El convertidor solo maneja |P_r| = |s|·P_s (≈ 25–30 % de la potencia)")}
          </text>
        </g>
      )}
    </svg>
  );
}

export function DfigRotorFlowFigure({ beat }: { beat: number }) {
  const isSub = beat >= 1;

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Sentido de la potencia del rotor según la velocidad"
    >
      <rect
        x={16}
        y={14}
        width={448}
        height={26}
        rx={13}
        fill={isSub ? PAL.alertTint : PAL.nominalTint}
        stroke={isSub ? PAL.alert : PAL.nominal}
        strokeOpacity={0.45}
        strokeWidth={1}
      />
      <text x={240} y={31} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={isSub ? PAL.alert : PAL.nominal}>
        {hsub(isSub
          ? "Subsíncrono (n < n₁, s > 0): la red mete potencia en el rotor"
          : "Supersíncrono (n > n₁, s < 0): el rotor también entrega potencia a la red")}
      </text>

      <DfigBaseDiagram rotorOut={!isSub} />

      <rect x={38} y={244} width={404} height={54} rx={10} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={240} y={266} textAnchor="middle" fontSize={11} fontWeight={700} fill={isSub ? PAL.alert : PAL.nominal}>
        {hsub(isSub ? "P_r = −s·P_s < 0  →  P_total = (1 − s)·P_s < P_s" : "P_r = −s·P_s > 0  →  P_total = (1 − s)·P_s > P_s")}
      </text>
      <text x={240} y={284} textAnchor="middle" fontSize={10} fontWeight={600} fill={PAL.muted}>
        {hsub("Tensión del convertidor: U_r ≈ |s|·U_r0 (proporcional al deslizamiento)")}
      </text>
    </svg>
  );
}

export function DfigFreqChallengeFigure({
  n,
  s,
  rotorFrac,
  solved,
  onChangeN,
}: {
  n: number;
  s: number;
  rotorFrac: number;
  solved: boolean;
  onChangeN: (nextN: number) => void;
}) {
  const f2Val = f2(n);
  const sub = n < 1500;
  const statusColor = solved ? PAL.nominal : sub ? PAL.alert : PAL.flux;

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Reto: frecuencia del rotor frente a la velocidad"
    >
      {/* Regiones subsíncrono / supersíncrono */}
      <rect x={W05_G.x0} y={W05_G.y1} width={q(gx(W05_G, 1500) - W05_G.x0)} height={q(W05_G.y0 - W05_G.y1)} fill={PAL.alertTint} opacity={0.45} />
      <rect x={gx(W05_G, 1500)} y={W05_G.y1} width={q(W05_G.x1 - gx(W05_G, 1500))} height={q(W05_G.y0 - W05_G.y1)} fill={PAL.nominalTint} opacity={0.45} />

      <Axes g={W05_G} yLabel="f₂ (Hz)" />

      {/* Ticks eje Y */}
      {[5, 10, 15].map((hz) => (
        <text key={hz} x={W05_G.x0 - 8} y={gy(W05_G, hz) + 4} textAnchor="end" fontSize={10} fill={PAL.muted}>
          {hsub(hz)}
        </text>
      ))}

      {/* Línea objetivo 10 Hz */}
      <line x1={W05_G.x0} x2={W05_G.x1} y1={gy(W05_G, 10)} y2={gy(W05_G, 10)} stroke={PAL.ink} strokeWidth={1.2} strokeDasharray="5 4" />
      <rect x={199} y={gy(W05_G, 10) - 22} width={82} height={18} rx={5} fill="#ffffff" stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={240} y={gy(W05_G, 10) - 9} fontSize={10} fontWeight={700} fill={PAL.ink} textAnchor="middle">
        Meta: 10 Hz
      </text>

      {/* Curva V */}
      <polyline
        points={`${gx(W05_G, W45.min)},${gy(W05_G, f2(W45.min))} ${gx(W05_G, 1500)},${gy(W05_G, 0)} ${gx(W05_G, W45.max)},${gy(W05_G, f2(W45.max))}`}
        fill="none"
        stroke={PAL.flux}
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {[1000, 1500, 2000].map((nv) => (
        <text key={nv} x={gx(W05_G, nv)} y={W05_G.y0 + 18} fontSize={10.5} fill={PAL.muted} textAnchor="middle">
          {es(nv, 0)}
        </text>
      ))}

      <text x={gx(W05_G, 1250)} y={247} fontSize={10.5} fontWeight={700} fill={PAL.alert} textAnchor="middle">
        rotor toma potencia (s &gt; 0)
      </text>
      <text x={314} y={247} fontSize={10.5} fontWeight={700} fill={PAL.nominal} textAnchor="middle">
        rotor da potencia (s &lt; 0)
      </text>

      {/* Tarjeta inferior */}
      <rect x={44} y={256} width={392} height={50} rx={10} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={240} y={276} textAnchor="middle" fontSize={11} fontWeight={700} fill={statusColor} style={{ fontVariantNumeric: "tabular-nums" }}>
        {hsub(`n = ${es(n, 0)} r/min;  s = ${es(s, 3)};  f₂ = ${es(f2Val, 1)} Hz`)}
      </text>
      <text x={240} y={295} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={PAL.ink} style={{ fontVariantNumeric: "tabular-nums" }}>
        {hsub(`Por el rotor pasa ${es(rotorFrac * 100, 0)} % de P_s (${rotorFrac > 0 ? "entrega a red" : rotorFrac < 0 ? "absorbe de red" : "en sincronismo"})`)}
      </text>

      <DraggablePoint
        x={gx(W05_G, n)}
        y={gy(W05_G, f2Val)}
        label={`velocidad de la turbina: ${es(n, 0)} r/min`}
        color={solved ? C.tangent : C.secant}
        step={(W45.step / (W05_G.nMax - W05_G.nMin)) * (W05_G.x1 - W05_G.x0)}
        onMove={(mx) => {
          const nv = Math.round(Math.max(W45.min, Math.min(W45.max, gn(W05_G, mx))) / W45.step) * W45.step;
          onChangeN(nv);
        }}
      />
    </svg>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// W06 · Turbina eólica
// ═══════════════════════════════════════════════════════════════════════════

const lx = (l: number) => q(50 + (l / 16) * 380);
const cy = (c: number) => q(270 - (c / 0.6) * 220);
const xToN = (x: number) => (((x - 50) / 380) * 16 * W46.v * 60) / (2 * Math.PI * W46.r);
const CP_CURVE = Array.from({ length: 71 }, (_, k) => {
  const l = 2 + (14 * k) / 70;
  return `${k ? "L" : "M"}${lx(l)},${cy(cp(l))}`;
}).join(" ");

export function WindPowerCubicFigure({ beat }: { beat: number }) {
  const idPrefix = useSvgPrefix();
  const extAlpha = useTween(beat >= 1 ? 1 : 0, beat, 380);
  const gradId = `${idPrefix}-wind-area`;

  const windPts = Array.from({ length: 41 }, (_, k) => ({
    x: q(50 + k * 9.5),
    yWind: q(270 - (k / 40) ** 3 * 215),
    yBetz: q(270 - (k / 40) ** 3 * 215 * 0.593),
    yTurb: q(270 - (k / 40) ** 3 * 215 * 0.45),
  }));
  const windPath = windPts.map((pt, k) => `${k ? "L" : "M"}${pt.x},${pt.yWind}`).join(" ");
  const betzPath = windPts.map((pt, k) => `${k ? "L" : "M"}${pt.x},${pt.yBetz}`).join(" ");
  const turbPath = windPts.map((pt, k) => `${k ? "L" : "M"}${pt.x},${pt.yTurb}`).join(" ");
  const turbArea = `${turbPath} L${windPts[windPts.length - 1]!.x},270 L50,270 Z`;

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Potencia del viento frente a su velocidad"
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={PAL.nominal} stopOpacity={0.22} />
          <stop offset="100%" stopColor={PAL.nominal} stopOpacity={0.03} />
        </linearGradient>
      </defs>

      <rect x={28} y={14} width={424} height={26} rx={13} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={240} y={31} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.ink}>
        {hsub(beat === 0
          ? "La potencia del aire crece con el cubo de la velocidad (P ∝ v³)"
          : "La turbina extrae hasta Cp ≈ 0,45–0,50 (límite de Betz: 0,593)")}
      </text>

      {/* Rejilla */}
      <g stroke="#e2e8f0" strokeWidth={0.8}>
        {[110, 165, 220].map((yv) => (
          <line key={yv} x1={50} x2={430} y1={yv} y2={yv} />
        ))}
        {[145, 240, 335, 430].map((xv) => (
          <line key={xv} x1={xv} x2={xv} y1={52} y2={270} />
        ))}
      </g>

      {/* Ejes */}
      <line x1={50} x2={438} y1={270} y2={270} stroke={PAL.ink} strokeWidth={1.3} />
      <line x1={50} x2={50} y1={270} y2={48} stroke={PAL.ink} strokeWidth={1.3} />
      <polygon points="444,270 436,266.5 436,273.5" fill={PAL.ink} />
      <polygon points="50,42 46.5,50 53.5,50" fill={PAL.ink} />
      <text x={440} y={292} fontSize={11.5} fontWeight={700} fill={PAL.ink} textAnchor="end">
        velocidad v
      </text>
      <text x={58} y={56} fontSize={11.5} fontWeight={700} fill={PAL.ink}>
        P
      </text>

      {/* Curva cúbica del viento */}
      <path d={windPath} fill="none" stroke={PAL.primary} strokeWidth={3} strokeLinecap="round" />
      <rect x={68} y={64} width={162} height={22} rx={6} fill="#ffffff" stroke="#1d5bbf44" strokeWidth={1} />
      <text x={149} y={79} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={PAL.primary}>
        {hsub("Viento total (½ ρ A v³)")}
      </text>

      {/* Marca 2v -> 8P */}
      <circle cx={windPts[20]!.x} cy={windPts[20]!.yWind} r={4} fill={PAL.primary} />
      <circle cx={windPts[40]!.x} cy={windPts[40]!.yWind} r={4} fill={PAL.primary} />
      <text x={windPts[20]!.x} y={windPts[20]!.yWind - 10} textAnchor="middle" fontSize={10} fontWeight={600} fill={PAL.muted}>
        v → P
      </text>
      <text x={418} y={58} textAnchor="end" fontSize={10} fontWeight={700} fill={PAL.primary}>
        2v → 8P
      </text>

      {beat >= 1 && extAlpha > 0.02 && (
        <g opacity={extAlpha}>
          <path d={turbArea} fill={`url(#${gradId})`} />
          <path d={betzPath} fill="none" stroke={PAL.alert} strokeWidth={2} strokeDasharray="5 4" />
          <path d={turbPath} fill="none" stroke={PAL.nominal} strokeWidth={3} strokeLinecap="round" />
          <rect x={68} y={92} width={162} height={22} rx={6} fill="#ffffff" stroke="#c2410c44" strokeWidth={1} />
          <text x={149} y={107} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={PAL.alert}>
            Límite Betz (0,593)
          </text>
          <rect x={68} y={120} width={162} height={22} rx={6} fill="#ffffff" stroke="#167a3f44" strokeWidth={1} />
          <text x={149} y={135} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={PAL.nominal}>
            Saca la turbina (Cp ≈ 0,45)
          </text>
        </g>
      )}
    </svg>
  );
}

function CpChartAxes() {
  return (
    <g>
      <g stroke="#e2e8f0" strokeWidth={0.8}>
        {[0.2, 0.4, 0.6].map((c) => (
          <line key={`c-${c}`} x1={50} x2={430} y1={cy(c)} y2={cy(c)} />
        ))}
        {[4, 8, 12, 16].map((l) => (
          <line key={`l-${l}`} x1={lx(l)} x2={lx(l)} y1={48} y2={270} />
        ))}
      </g>
      <line x1={50} x2={438} y1={270} y2={270} stroke={PAL.ink} strokeWidth={1.3} />
      <line x1={50} x2={50} y1={270} y2={42} stroke={PAL.ink} strokeWidth={1.3} />
      <polygon points="444,270 436,266.5 436,273.5" fill={PAL.ink} />
      <polygon points="50,36 46.5,44 53.5,44" fill={PAL.ink} />
      {[0.2, 0.4, 0.6].map((c) => (
        <text key={`tc-${c}`} x={44} y={cy(c) + 3.5} textAnchor="end" fontSize={10} fill={PAL.muted}>
          {es(c, 1)}
        </text>
      ))}
      {[4, 8, 12, 16].map((l) => (
        <text key={`tl-${l}`} x={lx(l)} y={286} fontSize={10.5} fill={PAL.muted} textAnchor="middle">
          {hsub(l)}
        </text>
      ))}
      <text x={454} y={286} fontSize={11.5} fontWeight={700} fill={PAL.ink} textAnchor="end">
        λ
      </text>
      <text x={58} y={48} fontSize={11.5} fontWeight={700} fill={PAL.ink}>
        Cp
      </text>

      {/* Límite de Betz */}
      <line x1={50} x2={430} y1={cy(0.593)} y2={cy(0.593)} stroke={PAL.alert} strokeWidth={1.6} strokeDasharray="5 4" />
      <rect x={306} y={cy(0.593) - 22} width={124} height={18} rx={5} fill="#ffffff" stroke="#c2410c44" strokeWidth={1} />
      <text x={368} y={cy(0.593) - 9} fontSize={10} fontWeight={700} fill={PAL.alert} textAnchor="middle">
        Límite de Betz: 0,593
      </text>

      <path d={CP_CURVE} fill="none" stroke={PAL.primary} strokeWidth={3} strokeLinecap="round" />
    </g>
  );
}

export function CpLambdaFigure({ beat }: { beat: number }) {
  const gearAlpha = useTween(beat >= 1 ? 1 : 0, beat, 380);
  const optX = lx(8.1);
  const optY = cy(cp(8.1));

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Coeficiente de potencia frente a la velocidad específica"
    >
      <CpChartAxes />

      <line x1={optX} y1={optY} x2={optX} y2={270} stroke={PAL.nominal} strokeWidth={1.5} strokeDasharray="4 3" />
      <circle cx={optX} cy={optY} r={8.5} fill={PAL.nominalTint} stroke={PAL.nominal} strokeWidth={1.4} />
      <circle cx={optX} cy={optY} r={4.5} fill={PAL.nominal} />

      <rect x={q(optX - 58)} y={q(optY + 68)} width={116} height={32} rx={8} fill="#ffffff" stroke="#167a3f44" strokeWidth={1} />
      <text x={optX} y={q(optY + 82)} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={PAL.nominal}>
        Óptimo (λ ≈ 8,1)
      </text>
      <text x={optX} y={q(optY + 95)} textAnchor="middle" fontSize={9.5} fontWeight={600} fill={PAL.muted}>
        Cp ≈ 0,480
      </text>

      {beat >= 1 && gearAlpha > 0.02 && (
        <g opacity={gearAlpha}>
          <rect x={286} y={64} width={174} height={46} rx={8} fill={PAL.secondaryTint} stroke="#7e3fa044" strokeWidth={1} />
          <text x={373} y={82} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={PAL.secondary}>
            {hsub("Multiplicadora i = n_gen / n_pala")}
          </text>
          <text x={373} y={99} textAnchor="middle" fontSize={9.5} fontWeight={600} fill={PAL.ink}>
            {hsub("n_palas sube con v (DFIG)")}
          </text>
        </g>
      )}
    </svg>
  );
}

export function CpOptimumChallengeFigure({
  n,
  l,
  c,
  powerMw,
  solved,
  onChangeN,
}: {
  n: number;
  l: number;
  c: number;
  powerMw: number;
  solved: boolean;
  onChangeN: (nextN: number) => void;
}) {
  const px = lx(l);
  const pyVal = cy(c);
  const cardColor = solved ? PAL.nominal : PAL.secondary;

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Reto: punto de trabajo sobre la curva Cp–λ"
    >
      <CpChartAxes />

      {/* Proyección al eje λ */}
      <line x1={px} y1={pyVal} x2={px} y2={270} stroke={cardColor} strokeWidth={1.3} strokeDasharray="4 3" />

      {/* Tarjeta de telemetría */}
      <rect x={300} y={60} width={172} height={66} rx={10} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <rect
        x={308}
        y={67}
        width={156}
        height={20}
        rx={10}
        fill={solved ? PAL.nominalTint : PAL.secondaryTint}
        stroke={cardColor}
        strokeOpacity={0.45}
        strokeWidth={1}
      />
      <text x={386} y={81} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={cardColor} style={{ fontVariantNumeric: "tabular-nums" }}>
        {`${es(n, 1)} r/min; P ≈ ${es(powerMw, 2)} MW`}
      </text>
      <text x={386} y={102} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={PAL.ink} style={{ fontVariantNumeric: "tabular-nums" }}>
        {`λ ≈ ${es(l, 2)};  Cp ≈ ${es(c, 3)}`}
      </text>
      <text x={386} y={118} textAnchor="middle" fontSize={9.5} fill={PAL.muted}>
        {solved ? "Máximo rendimiento alcanzado" : "Arrastra hasta la cima"}
      </text>

      <DraggablePoint
        x={px}
        y={pyVal}
        label={`velocidad de las palas: ${es(n, 1)} r/min`}
        color={solved ? C.tangent : C.point}
        step={(tsr(W46.step) / 16) * 380}
        onMove={(mx) => {
          const nv = Math.round(Math.max(W46.min, Math.min(W46.max, xToN(mx))) / W46.step) * W46.step;
          onChangeN(nv);
        }}
      />
    </svg>
  );
}
