"use client";

import { DraggablePoint } from "../primitives";
import { useTween } from "../tween";
import { plainRelation } from "../format";
import { q } from "./dibujo";
import { es, t100EpsR, t100EpsX, voltageDrop, zeroDropAngle } from "./transformador";
import {
  ClosedFluxLoops,
  HelicalCoilBack,
  HelicalCoilFront,
  LaminatedCore,
  PAL,
  VecArrow,
  useSvgPrefix,
} from "./tema1-primitivas";

import { hsub } from "../svg-sub";
/** Ilustraciones técnicas para «Caída de tensión y efecto Ferranti» (me1-03). */

export const KAPP_OX = 60;
export const KAPP_OY = 170;
export const KAPP_U2 = 280;
export const KAPP_ZOOM = 5;
export const KAPP_L = 120;
const rad = (d: number) => (d * Math.PI) / 180;

function KappGeometry({
  phi,
  c = 1,
  stage = 3,
  currentLen = 110,
  currentLabelGap = 16,
}: {
  phi: number;
  c?: number;
  stage?: number;
  currentLen?: number;
  currentLabelGap?: number;
}) {
  const p = rad(phi);
  const ax = KAPP_OX + KAPP_U2;
  const r = KAPP_U2 * KAPP_ZOOM * c * (t100EpsR / 100);
  const x = KAPP_U2 * KAPP_ZOOM * c * (t100EpsX / 100);
  const bx = ax + r * Math.cos(p);
  const by = KAPP_OY + r * Math.sin(p);
  const ex = bx + x * Math.sin(p);
  const ey = by - x * Math.cos(p);
  const rmx = (ax + bx) / 2;
  const rmy = (KAPP_OY + by) / 2;
  const xmx = (bx + ex) / 2;
  const xmy = (by + ey) / 2;

  const ix = KAPP_OX + currentLen * Math.cos(p);
  const iy = KAPP_OY + currentLen * Math.sin(p);
  const yBracket = q(Math.max(KAPP_OY + 24, by + 24));

  // Sector angular φ
  const arcR = 46;
  const arcEnd = { x: q(KAPP_OX + arcR * Math.cos(p)), y: q(KAPP_OY + arcR * Math.sin(p)) };
  const sweep = phi >= 0 ? 1 : 0;

  return (
    <g>
      <line x1={30} y1={KAPP_OY} x2={462} y2={KAPP_OY} stroke="#cbd5e1" strokeDasharray="3 4" />

      {/* Sector φ: debajo del fasor U′₂ para no taparlo */}
      {stage >= 1 && Math.abs(phi) >= 3 && (
        <path
          d={`M${KAPP_OX},${KAPP_OY} L${KAPP_OX + arcR},${KAPP_OY} A${arcR},${arcR} 0 0 ${sweep} ${arcEnd.x},${arcEnd.y} Z`}
          fill={phi >= 0 ? PAL.fluxTint : PAL.primaryTint}
          stroke={PAL.flux}
          strokeOpacity={0.55}
          strokeWidth={1}
        />
      )}

      {/* Fasor U′₂ */}
      <VecArrow x1={KAPP_OX} y1={KAPP_OY} x2={ax} y2={KAPP_OY} color={PAL.secondary} width={2.8} head={9} />
      <text
        x={q(KAPP_OX + 196)}
        y={KAPP_OY + 18}
        textAnchor="middle"
        fontSize={13}
        fontWeight={700}
        fill={PAL.secondary}
        paintOrder="stroke"
        stroke="#ffffff"
        strokeWidth={4}
        strokeLinejoin="round"
      >
        {hsub("U′₂")}
      </text>

      {/* Corriente I y arco φ */}
      {stage >= 1 && (
        <g>
          <VecArrow x1={KAPP_OX} y1={KAPP_OY} x2={ix} y2={iy} color={PAL.flux} width={2.3} head={8} />
          <text
            x={q(KAPP_OX + (currentLen + currentLabelGap) * Math.cos(p))}
            y={q(KAPP_OY + (currentLen + currentLabelGap) * Math.sin(p) + 4)}
            textAnchor="middle"
            fontSize={13}
            fontWeight={700}
            fill={PAL.flux}
            paintOrder="stroke"
            stroke="#ffffff"
            strokeWidth={4}
            strokeLinejoin="round"
          >
            I
          </text>
          {Math.abs(phi) >= 8 && (
            <text
              x={q(KAPP_OX + (arcR + 16) * Math.cos(p * 0.55))}
              y={q(KAPP_OY + (arcR + 16) * Math.sin(p * 0.55) + 4)}
              textAnchor="middle"
              fontSize={11}
              fontWeight={700}
              fill={PAL.flux}
              paintOrder="stroke"
              stroke="#ffffff"
              strokeWidth={4}
              strokeLinejoin="round"
            >
              φ
            </text>
          )}
        </g>
      )}

      {/* Triángulo de Kapp: Rcc·I y jXcc·I */}
      {stage >= 2 && (
        <g>
          <polygon
            points={`${ax},${KAPP_OY} ${q(bx)},${q(by)} ${q(ex)},${q(ey)}`}
            fill={PAL.primaryTint}
            opacity={0.7}
          />
          <VecArrow x1={ax} y1={KAPP_OY} x2={bx} y2={by} color={PAL.primary} width={2.1} head={7} />
          <VecArrow x1={bx} y1={by} x2={ex} y2={ey} color={PAL.primary} width={2.1} head={7} />
          <text
            x={q(rmx - Math.sin(p) * 16)}
            y={q(rmy + Math.cos(p) * 16 + 4)}
            textAnchor="middle"
            fontSize={10.5}
            fontWeight={700}
            fill={PAL.primary}
            paintOrder="stroke"
            stroke="#ffffff"
            strokeWidth={4}
            strokeLinejoin="round"
          >
            Rcc·I
          </text>
          <text
            x={phi >= 0 ? q(Math.min(444, Math.max(ex + 8, xmx + Math.cos(p) * 26))) : q(Math.min(452, xmx + Math.cos(p) * 24))}
            y={phi >= 0 ? q(xmy + 4) : q(xmy + Math.sin(p) * 24 + 4)}
            textAnchor={phi >= 0 ? "start" : "middle"}
            fontSize={10.5}
            fontWeight={700}
            fill={PAL.primary}
            paintOrder="stroke"
            stroke="#ffffff"
            strokeWidth={4}
            strokeLinejoin="round"
          >
            jXcc·I
          </text>
        </g>
      )}

      {/* Resultante U₁ y proyección de caída ΔU */}
      {stage >= 3 && (
        <g>
          <VecArrow x1={KAPP_OX} y1={KAPP_OY} x2={ex} y2={ey} color={PAL.ink} width={2} head={8} dashed />
          <text
            x={q(Math.min(458, ex + 8))}
            y={q(ey <= KAPP_OY ? ey - 10 : ey + 18)}
            fontSize={13}
            fontWeight={700}
            fill={PAL.ink}
            paintOrder="stroke"
            stroke="#ffffff"
            strokeWidth={4}
            strokeLinejoin="round"
          >
            {hsub("U₁")}
          </text>
          <line x1={q(ex)} y1={q(ey)} x2={q(ex)} y2={yBracket} stroke={PAL.nominal} strokeWidth={1.3} strokeDasharray="4 3" />
          {Math.abs(ex - ax) > 4 && (
            <g>
              <line x1={ax} y1={KAPP_OY} x2={ax} y2={yBracket} stroke={PAL.nominal} strokeOpacity={0.55} strokeWidth={1.1} strokeDasharray="3 3" />
              <line x1={ax} y1={yBracket} x2={q(ex)} y2={yBracket} stroke={PAL.nominal} strokeWidth={2.2} />
              <line x1={ax} y1={yBracket - 4} x2={ax} y2={yBracket + 4} stroke={PAL.nominal} strokeWidth={1.6} />
              <line x1={q(ex)} y1={yBracket - 4} x2={q(ex)} y2={yBracket + 4} stroke={PAL.nominal} strokeWidth={1.6} />
            </g>
          )}
        </g>
      )}
    </g>
  );
}

// ── 1. Hoja 1 · El triángulo de Kapp ─────────────────────────────────────

export function KappTriangleFigure({ beat }: { beat: number }) {
  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Diagrama de Kapp con carga inductiva"
    >
      <KappGeometry phi={37} stage={beat + 1} />

      {beat >= 2 && (
        <g>
          <rect x={286} y={222} width={158} height={24} rx={7} fill={PAL.nominalTint} stroke={PAL.nominal} strokeOpacity={0.4} strokeWidth={1} />
          <text x={365} y={238} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.nominal}>
            ΔU ≈ proyección en el eje
          </text>
        </g>
      )}

      <rect x={88} y={280} width={304} height={24} rx={12} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={240} y={296} textAnchor="middle" fontSize={11} fontWeight={600} fill={PAL.muted}>
        Triángulo ampliado × 5 para apreciar Rcc·I y Xcc·I
      </text>
    </svg>
  );
}

// ── 2. Hoja 2 · Curva Δu(φ) y efecto Ferranti ────────────────────────────

export function FerrantiCurveFigure({ beat }: { beat: number }) {
  const ferrantiAlpha = useTween(beat >= 1 ? 1 : 0, beat, 400);
  const ox = 252;
  const oy = 166;
  const px = (phi: number) => q(ox + phi * 2.05);
  const py = (du: number) => q(oy - du * 21);
  const phiZero = zeroDropAngle();
  const xZero = px(phiZero);

  const curveD = Array.from({ length: 91 }, (_, k) => {
    const phi = -90 + k * 2;
    return `${k ? "L" : "M"}${px(phi)},${py(voltageDrop(1, phi))}`;
  }).join(" ");

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Caída de tensión según el ángulo de la carga"
    >
      {/* Bandas izquierda/derecha */}
      <rect x={54} y={36} width={q(ox - 54)} height={238} fill={PAL.secondaryTint} opacity={0.45} />
      <rect x={ox} y={36} width={q(448 - ox)} height={238} fill={PAL.primaryTint} opacity={0.45} />

      {/* Zona Ferranti (Δu < 0) en Paso 2 */}
      {ferrantiAlpha > 0.02 && (
        <g opacity={ferrantiAlpha}>
          <rect x={54} y={oy} width={q(xZero - 54)} height={108} fill={PAL.alertTint} stroke="#c2410c44" strokeWidth={0.9} />
          <text x={92} y={192} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PAL.alert}>
            Δu &lt; 0
          </text>
          <line x1={274} y1={234} x2={196} y2={234} stroke={PAL.alert} strokeWidth={1.3} strokeDasharray="4 3" />
          <circle cx={196} cy={234} r={3.5} fill={PAL.alert} />
          <rect x={274} y={212} width={166} height={44} rx={8} fill="#ffffff" stroke="#c2410c55" strokeWidth={1} />
          <text x={357} y={230} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.alert}>
            Efecto Ferranti
          </text>
          <text x={357} y={246} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={PAL.muted}>
            {hsub("En carga: U₂ > U₂₀")}
          </text>
        </g>
      )}

      {/* Rejilla y marcas */}
      <g stroke="#e2e8f0" strokeWidth={0.8}>
        <line x1={54} y1={py(2)} x2={448} y2={py(2)} />
        <line x1={54} y1={py(4)} x2={448} y2={py(4)} />
        <line x1={54} y1={py(-2)} x2={448} y2={py(-2)} />
        <line x1={54} y1={py(-4)} x2={448} y2={py(-4)} />
      </g>
      <g fontSize={9.5} fill={PAL.muted} textAnchor="end">
        <text x={48} y={q(py(4) + 3.5)}>+4 %</text>
        <text x={48} y={q(py(2) + 3.5)}>+2 %</text>
        <text x={48} y={q(py(-2) + 3.5)}>−2 %</text>
        <text x={48} y={q(py(-4) + 3.5)}>−4 %</text>
      </g>
      <g fontSize={10} fill={PAL.muted} textAnchor="middle">
        <text x={px(-90)} y={290}>−90°</text>
        <text x={ox} y={290}>0°</text>
        <text x={px(90)} y={290}>+90°</text>
      </g>

      {/* Ejes */}
      <line x1={54} y1={oy} x2={452} y2={oy} stroke={PAL.ink} strokeWidth={1.2} />
      <line x1={ox} y1={276} x2={ox} y2={32} stroke={PAL.ink} strokeWidth={1.2} />
      <polygon points="456,166 448,162.5 448,169.5" fill={PAL.ink} />
      <polygon points="252,28 248.5,36 255.5,36" fill={PAL.ink} />

      <text x={260} y={40} fontSize={11.5} fontWeight={700} fill={PAL.ink}>
        Δu (%)
      </text>
      <text x={448} y={156} textAnchor="end" fontSize={11.5} fontWeight={700} fill={PAL.ink}>
        φ
      </text>
      <text x={150} y={50} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.secondary}>
        Carga capacitiva (φ &lt; 0)
      </text>
      <text x={352} y={50} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.primary}>
        Carga inductiva (φ &gt; 0)
      </text>

      <path d={curveD} fill="none" stroke={PAL.primary} strokeWidth={3} strokeLinecap="round" />

      {/* Punto de cruce Δu = 0 */}
      {ferrantiAlpha > 0.02 && (
        <g opacity={ferrantiAlpha}>
          <circle cx={xZero} cy={oy} r={5} fill={PAL.nominal} stroke="#ffffff" strokeWidth={1.5} />
          <text x={q(xZero - 8)} y={oy - 12} textAnchor="end" fontSize={10.5} fontWeight={700} fill={PAL.nominal}>
            {`Δu = 0 (φ ≈ ${es(phiZero, 1)}°)`}
          </text>
        </g>
      )}
    </svg>
  );
}

// ── 3. Hoja 3 · Flujo común y flujo de dispersión ────────────────────────

export function LeakageFluxFigure({ beat }: { beat: number }) {
  const idPrefix = useSvgPrefix();
  const detailAlpha = useTween(beat >= 1 ? 1 : 0, beat, 380);
  const core = { x: 132, y: 42, w: 216, h: 186, t: 30 };

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Flujo común por el núcleo y flujo de dispersión alrededor de cada devanado"
    >
      <HelicalCoilBack cx={147} y0={74} y1={196} turns={8} width={44} darkColor={PAL.primaryDark} />
      <HelicalCoilBack cx={333} y0={92} y1={178} turns={5} width={44} darkColor={PAL.secondaryDark} />

      <LaminatedCore {...core} idPrefix={idPrefix} />
      <ClosedFluxLoops {...core} color={PAL.fluxBright} />

      <g pointerEvents="none">
        <rect x={196} y={116} width={88} height={36} rx={9} fill={PAL.fluxTint} stroke="#f59e0b80" strokeWidth={1.1} />
        <text x={240} y={138} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PAL.flux}>
          Flujo común
        </text>
      </g>

      {/* Lazos de flujo de dispersión por el aire */}
      <g fill="none" stroke={PAL.alert} strokeWidth={1.8} strokeDasharray="5 4">
        <ellipse cx={147} cy={135} rx={44} ry={80} />
        <ellipse cx={333} cy={135} rx={42} ry={64} />
      </g>
      <rect x={34} y={118} width={64} height={36} rx={8} fill={PAL.alertTint} stroke={PAL.alert} strokeOpacity={0.45} strokeWidth={1} />
      <text x={66} y={134} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={PAL.alert}>
        dispersión
      </text>
      <text x={66} y={147} textAnchor="middle" fontSize={10} fontWeight={600} fill={PAL.alert}>
        (aire)
      </text>
      <line x1={98} y1={136} x2={106} y2={136} stroke={PAL.alert} strokeWidth={1.2} />

      <HelicalCoilFront
        cx={147}
        y0={74}
        y1={196}
        turns={8}
        width={44}
        color={PAL.primary}
        lightColor={PAL.primaryLight}
        darkColor={PAL.primaryDark}
        idPrefix={`${idPrefix}-p`}
      />
      <HelicalCoilFront
        cx={333}
        y0={92}
        y1={178}
        turns={5}
        width={44}
        color={PAL.secondary}
        lightColor={PAL.secondaryLight}
        darkColor={PAL.secondaryDark}
        idPrefix={`${idPrefix}-s`}
      />

      {detailAlpha > 0.02 && (
        <g opacity={detailAlpha}>
          <rect x={44} y={248} width={392} height={54} rx={10} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
          <text x={96} y={271} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={PAL.primary}>
            {hsub("X₁ + X′₂ = Xcc")}
          </text>
          <text x={294} y={270} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={PAL.ink}>
            Más dispersión ⇒ más caída en carga
          </text>
          <text x={294} y={288} textAnchor="middle" fontSize={11} fontWeight={600} fill={PAL.nominal}>
            …pero limita y frena la corriente de cortocircuito Icc
          </text>
        </g>
      )}
    </svg>
  );
}

// ── 4. Hoja 5 · Reto interactivo: anular la caída a plena carga ───────────

export function ZeroDropChallengeFigure({
  phi,
  du,
  u2,
  solved,
  onChangePhi,
}: {
  phi: number;
  du: number;
  u2: number;
  solved: boolean;
  onChangePhi: (nextPhi: number) => void;
}) {
  const tipX = q(KAPP_OX + KAPP_L * Math.cos(rad(phi)));
  const tipY = q(KAPP_OY + KAPP_L * Math.sin(rad(phi)));
  const statusColor = solved ? PAL.nominal : du < 0 ? PAL.alert : PAL.primary;

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Reto: diagrama de Kapp con la corriente arrastrable"
    >
      {/* Arco guía semicircular de −90° a +90° */}
      <path
        d={`M${KAPP_OX},${KAPP_OY - KAPP_L} A${KAPP_L},${KAPP_L} 0 0 1 ${KAPP_OX},${KAPP_OY + KAPP_L}`}
        fill="none"
        stroke="#cbd5e1"
        strokeWidth={1.3}
        strokeDasharray="4 4"
      />
      <text x={KAPP_OX + 6} y={KAPP_OY - KAPP_L - 10} fontSize={10} fontWeight={600} fill={PAL.secondary}>
        −90° capacitiva
      </text>
      <text x={KAPP_OX + 6} y={KAPP_OY + KAPP_L + 16} fontSize={10} fontWeight={600} fill={PAL.primary}>
        +90° inductiva
      </text>

      <KappGeometry phi={phi} stage={3} currentLen={KAPP_L} currentLabelGap={22} />

      {/* Tarjeta superior derecha con φ */}
      <rect x={276} y={12} width={188} height={28} rx={8} fill={PAL.fluxTint} stroke={PAL.flux} strokeOpacity={0.35} strokeWidth={1} />
      <text x={370} y={30} textAnchor="middle" fontSize={12} fontWeight={700} fill={PAL.flux} style={{ fontVariantNumeric: "tabular-nums" }}>
        {`φ = ${es(phi, 0)}° · ${phi > 0 ? "inductiva" : phi < 0 ? "capacitiva" : "resistiva"}`}
      </text>

      {/* Tarjeta de telemetría inferior derecha */}
      <rect
        x={196}
        y={262}
        width={266}
        height={42}
        rx={10}
        fill={solved ? PAL.nominalTint : du < 0 ? PAL.alertTint : PAL.cardBg}
        stroke={statusColor}
        strokeOpacity={0.45}
        strokeWidth={1}
      />
      <text
        x={329}
        y={287}
        textAnchor="middle"
        fontSize={13.5}
        fontWeight={700}
        fill={statusColor}
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        {hsub(`Δu ${plainRelation(du, 2)} %   ·   U₂ ${plainRelation(u2, 1)} V`)}
      </text>

      <DraggablePoint
        x={tipX}
        y={tipY}
        label={`punta de la corriente: φ = ${phi}°`}
        color={PAL.flux}
        step={(KAPP_L * Math.PI) / 180}
        onMove={(mx, my) => {
          const raw = (Math.atan2(my - KAPP_OY, Math.max(0, mx - KAPP_OX)) * 180) / Math.PI;
          const nextPhi = Math.max(-90, Math.min(90, Math.round(raw)));
          onChangePhi(nextPhi);
        }}
      />
    </svg>
  );
}
