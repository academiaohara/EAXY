"use client";

import { DraggablePoint } from "../primitives";
import { useTween } from "../tween";
import { plainRelation } from "../format";
import { Toggle, q } from "./dibujo";
import { PLine, Phasors, at, type Frame } from "./fasores";
import { L22, L23, L24, L25, l23Ey, l24Ey, l24Reactive, l24X, l25Ey, powers, terminal } from "./sincrona";
import { es } from "./transformador";
import { AcSource, GaugeBar, IecInductor, PAL, Terminal, VecArrow } from "./tema1-primitivas";

import { hsub } from "../svg-sub";
/** Ilustraciones técnicas de alta calidad para el Tema 2 (Generadores I). */

const rad = (deg: number) => (deg * Math.PI) / 180;
const pathOf = (pts: { x: number; y: number }[]) =>
  pts.map((p, k) => `${k ? "L" : "M"}${q(p.x)},${q(p.y)}`).join(" ");

/** Rotor de polos salientes con núcleo, bobinas polares y zapatas N/S alternas. */
function SalientRotor({
  cx,
  cy,
  r,
  poles,
  showLabels = false,
}: {
  cx: number;
  cy: number;
  r: number;
  poles: number;
  showLabels?: boolean;
}) {
  const hubR = q(r * 0.48);
  const w = q(Math.min(26, ((2 * Math.PI * r) / poles) * 0.56));
  const shoeW = q(Math.min(34, w * 1.32));
  const poleH = q(r - hubR);

  return (
    <g>
      <circle cx={cx} cy={cy} r={hubR} fill={PAL.steelMid} stroke={PAL.steelStroke} strokeWidth={1.3} />
      {Array.from({ length: poles }, (_, k) => {
        const a = (360 / poles) * k;
        const isNorth = k % 2 === 0;
        const fill = isNorth ? PAL.alertTint : PAL.primaryTint;
        const stroke = isNorth ? PAL.alert : PAL.primary;
        return (
          <g key={k} transform={`rotate(${q(a)} ${cx} ${cy})`}>
            <rect
              x={q(cx - w / 2)}
              y={q(cy - r + 7)}
              width={w}
              height={q(Math.max(6, poleH - 5))}
              rx={2}
              fill={fill}
              stroke={stroke}
              strokeWidth={1.2}
            />
            <rect
              x={q(cx - shoeW / 2)}
              y={q(cy - r)}
              width={shoeW}
              height={9}
              rx={3}
              fill={isNorth ? "#fed7aa" : "#bfdbfe"}
              stroke={stroke}
              strokeWidth={1.2}
            />
            {showLabels && poles <= 8 && (
              <text
                x={cx}
                y={q(cy - r + 21)}
                textAnchor="middle"
                fontSize={10}
                fontWeight={700}
                fill={stroke}
              >
                {isNorth ? "N" : "S"}
              </text>
            )}
          </g>
        );
      })}
      <circle cx={cx} cy={cy} r={q(Math.max(5, r * 0.11))} fill={PAL.steelStroke} />
      <circle cx={cx} cy={cy} r={q(Math.max(2.5, r * 0.05))} fill="#ffffff" />
    </g>
  );
}

/** Anillo de estátor laminado con dientes/ranuras interiores. */
function LaminatedStatorRing({
  cx,
  cy,
  rOut,
  rIn,
  slots = 36,
}: {
  cx: number;
  cy: number;
  rOut: number;
  rIn: number;
  slots?: number;
}) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={rOut} fill={PAL.steelLight} stroke={PAL.steelStroke} strokeWidth={1.5} />
      <circle cx={cx} cy={cy} r={rIn} fill="#ffffff" stroke={PAL.steelStroke} strokeWidth={1.4} />
      {Array.from({ length: slots }, (_, k) => {
        const a = rad((360 / slots) * k);
        return (
          <line
            key={k}
            x1={q(cx + (rIn + 2) * Math.cos(a))}
            y1={q(cy + (rIn + 2) * Math.sin(a))}
            x2={q(cx + (rOut - 2) * Math.cos(a))}
            y2={q(cy + (rOut - 2) * Math.sin(a))}
            stroke={PAL.steelMiter}
            strokeWidth={0.85}
            opacity={0.75}
          />
        );
      })}
    </g>
  );
}

/** Rotor cilíndrico de 2 polos con ranuras distribuidas de excitación. */
function CylindricalRotor({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  const slotW = q(Math.max(3.6, r * 0.12));
  const slotH = q(Math.max(6, r * 0.22));
  const shaftR = q(Math.max(4, r * 0.14));
  const bandMid = q((shaftR + (r - 1 - slotH)) / 2);
  const labelSize = q(Math.max(8.5, r * 0.25));

  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={PAL.steelMid} stroke={PAL.steelStroke} strokeWidth={1.4} />
      {Array.from({ length: 12 }, (_, k) => {
        const a = -60 + (k % 6) * 24 + (k < 6 ? 0 : 180);
        const isNorth = k < 6;
        return (
          <g key={k} transform={`rotate(${a} ${cx} ${cy})`}>
            <rect
              x={q(cx - slotW / 2)}
              y={q(cy - r + 1)}
              width={slotW}
              height={slotH}
              rx={1.5}
              fill={isNorth ? PAL.alert : PAL.primary}
            />
          </g>
        );
      })}
      <circle cx={cx} cy={cy} r={shaftR} fill={PAL.steelStroke} />
      <text
        x={cx}
        y={q(cy - bandMid)}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={labelSize}
        fontWeight={700}
        fill={PAL.alert}
      >
        N
      </text>
      <text
        x={cx}
        y={q(cy + bandMid)}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={labelSize}
        fontWeight={700}
        fill={PAL.primary}
      >
        S
      </text>
    </g>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// G01 · La máquina síncrona
// ═══════════════════════════════════════════════════════════════════════════

export function SyncRotorFigure({ beat }: { beat: number }) {
  const syncAlpha = useTween(beat >= 1 ? 1 : 0, beat, 360);
  const cx = 166;
  const cy = 158;

  const rArc = 114;
  const arcPt = (deg: number) => ({
    x: q(cx + rArc * Math.sin(rad(deg))),
    y: q(cy - rArc * Math.cos(rad(deg))),
  });
  const headLen = 8.5;
  const headHalf = 3.5;
  const dDeg = (headLen / rArc) * (180 / Math.PI);
  const aTip = 34;
  const aBase = aTip - dDeg;
  const aMid = (aTip + aBase) / 2;
  const arcStart = arcPt(-33);
  const arcEnd = arcPt(aTip - 0.72 * dDeg);
  const tipPt = arcPt(aTip);
  const basePt = arcPt(aBase);
  const nx = Math.sin(rad(aMid));
  const ny = -Math.cos(rad(aMid));
  const arcHead = `${tipPt.x},${tipPt.y} ${q(basePt.x + nx * headHalf)},${q(basePt.y + ny * headHalf)} ${q(basePt.x - nx * headHalf)},${q(basePt.y - ny * headHalf)}`;

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Estátor laminado con rotor síncrono de cuatro polos y relación con la velocidad de sincronismo"
    >
      <LaminatedStatorRing cx={cx} cy={cy} rOut={120} rIn={94} slots={36} />
      <circle cx={cx} cy={cy} r={88} fill="none" stroke={PAL.muted} strokeWidth={1} strokeDasharray="3 3" />
      <SalientRotor cx={cx} cy={cy} r={82} poles={4} showLabels />

      {/* Flecha curva de sentido de giro */}
      <path
        d={`M${arcStart.x},${arcStart.y} A${rArc},${rArc} 0 0 1 ${arcEnd.x},${arcEnd.y}`}
        fill="none"
        stroke={PAL.nominal}
        strokeWidth={2}
        strokeLinecap="round"
      />
      <polygon points={arcHead} fill={PAL.nominal} />
      <text x={cx} y={24} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PAL.nominal}>
        giro síncrono n
      </text>

      <text x={cx} y={298} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={PAL.steelStroke}>
        Estátor trifásico de chapa; Rotor CC (4 polos)
      </text>

      {/* Panel derecho de parámetros */}
      <rect x={304} y={36} width={162} height={240} rx={12} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={385} y={58} textAnchor="middle" fontSize={12} fontWeight={700} fill={PAL.ink}>
        Sincronismo
      </text>

      <rect x={316} y={70} width={138} height={48} rx={8} fill="#ffffff" stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={385} y={89} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={PAL.muted}>
        Excitación (rotor)
      </text>
      <text x={385} y={108} textAnchor="middle" fontSize={12} fontWeight={700} fill={PAL.primary}>
        {hsub("CC → Φ → induce E₀")}
      </text>

      <g opacity={0.28 + 0.72 * syncAlpha}>
        <rect
          x={316}
          y={130}
          width={138}
          height={72}
          rx={8}
          fill={beat >= 1 ? PAL.nominalTint : "#ffffff"}
          stroke={beat >= 1 ? PAL.nominal : PAL.cardBorder}
          strokeOpacity={beat >= 1 ? 0.45 : 1}
          strokeWidth={1}
        />
        <text x={385} y={150} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={PAL.muted}>
          50 Hz; 4 polos (p = 2)
        </text>
        <text
          x={385}
          y={174}
          textAnchor="middle"
          fontSize={16}
          fontWeight={700}
          fill={PAL.nominal}
          style={{ fontVariantNumeric: "tabular-nums" }}
        >
          1 500 r/min
        </text>
        <text x={385} y={193} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={PAL.ink}>
          n = 60·f / p
        </text>
      </g>

      <rect x={316} y={214} width={138} height={48} rx={8} fill={PAL.primaryTint} stroke="#1d5bbf44" strokeWidth={1} />
      <text x={385} y={234} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={PAL.primary}>
        Regulación desde rotor
      </text>
      <text x={385} y={252} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PAL.primaryDark}>
        {hsub("I_e ↑ ⇒ E₀ ↑")}
      </text>
    </svg>
  );
}

export function TurboVsHydraulicFigure({ beat }: { beat: number }) {
  const hydroAlpha = useTween(beat >= 1 ? 1 : 0, beat, 380);

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Comparación entre rotor cilíndrico de dos polos y rotor hidráulico de dieciséis polos salientes"
    >
      {/* Tarjeta izquierda: Turboalternador */}
      <rect x={14} y={14} width={218} height={248} rx={12} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={123} y={36} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={PAL.ink}>
        Turboalternador (cilíndrico)
      </text>
      <LaminatedStatorRing cx={123} cy={124} rOut={72} rIn={58} slots={24} />
      <CylindricalRotor cx={123} cy={124} r={50} />
      <rect x={34} y={208} width={178} height={42} rx={8} fill={PAL.primaryTint} stroke="#1d5bbf44" strokeWidth={1} />
      <text
        x={123}
        y={226}
        textAnchor="middle"
        fontSize={12}
        fontWeight={700}
        fill={PAL.primary}
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        2 polos (p = 1); 3 000 r/min
      </text>
      <text x={123} y={242} textAnchor="middle" fontSize={10.5} fill={PAL.muted}>
        vapor o gas; rotor macizo estrecho
      </text>

      {/* Tarjeta derecha: Hidráulico */}
      <g opacity={0.22 + 0.78 * hydroAlpha}>
        <rect x={248} y={14} width={218} height={248} rx={12} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
        <text x={357} y={36} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={PAL.ink}>
          Hidráulico (polos salientes)
        </text>
        <LaminatedStatorRing cx={357} cy={124} rOut={72} rIn={60} slots={32} />
        <SalientRotor cx={357} cy={124} r={55} poles={16} />
        <rect x={268} y={208} width={178} height={42} rx={8} fill={PAL.secondaryTint} stroke="#7e3fa044" strokeWidth={1} />
        <text
          x={357}
          y={226}
          textAnchor="middle"
          fontSize={12}
          fontWeight={700}
          fill={PAL.secondary}
          style={{ fontVariantNumeric: "tabular-nums" }}
        >
          16 polos (p = 8); 375 r/min
        </text>
        <text x={357} y={242} textAnchor="middle" fontSize={10.5} fill={PAL.muted}>
          turbina de agua; rotor ancho y corto
        </text>
      </g>

      {/* Pastilla común inferior */}
      <rect x={14} y={272} width={452} height={34} rx={10} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={240} y={293} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={beat >= 1 ? PAL.secondary : PAL.ink}>
        {hsub(beat >= 1
          ? "Modelo eléctrico común por fase: fuente E₀ detrás de la reactancia síncrona X_s"
          : "A 50 Hz, turbinas rápidas exigen pocos polos y rotores cilíndricos")}
      </text>
    </svg>
  );
}

export function PolesChallengeFigure({
  pairs,
  n,
  solved,
  onChange,
}: {
  pairs: number;
  n: number;
  solved: boolean;
  onChange: (delta: number) => void;
}) {
  const cx = 158;
  const cy = 160;
  const poles = 2 * pairs;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: rotor de polos salientes">
      <LaminatedStatorRing cx={cx} cy={cy} rOut={124} rIn={100} slots={40} />
      <SalientRotor cx={cx} cy={cy} r={93} poles={poles} />

      <text x={cx} y={24} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PAL.muted}>
        Alternador síncrono; 50 Hz
      </text>
      <text x={cx} y={302} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={PAL.ink}>
        Turbina Kaplan acoplada al eje (300 r/min)
      </text>

      {/* Panel derecho de montaje y telemetría */}
      <rect x={302} y={20} width={164} height={280} rx={12} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={384} y={44} textAnchor="middle" fontSize={12} fontWeight={700} fill={PAL.ink}>
        Pares de polos (p)
      </text>

      <rect x={316} y={56} width={136} height={26} rx={7} fill={PAL.primaryTint} stroke="#1d5bbf44" strokeWidth={1} />
      <text x={384} y={73} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.primary}>
        Objetivo: 300 r/min
      </text>

      <Toggle x={324} y={96} w={120} label="− par" color={PAL.secondary} onPress={() => onChange(-1)} />
      <Toggle x={324} y={132} w={120} label="+ par" color={PAL.secondary} onPress={() => onChange(1)} />

      <rect
        x={316}
        y={176}
        width={136}
        height={108}
        rx={10}
        fill={solved ? PAL.nominalTint : "#ffffff"}
        stroke={solved ? PAL.nominal : PAL.cardBorder}
        strokeWidth={1.2}
      />
      <text
        x={384}
        y={202}
        textAnchor="middle"
        fontSize={13}
        fontWeight={700}
        fill={PAL.ink}
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        {`${pairs} ${pairs === 1 ? "par" : "pares"}`}
      </text>
      <text
        x={384}
        y={224}
        textAnchor="middle"
        fontSize={13}
        fontWeight={700}
        fill={PAL.secondary}
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        {`${poles} polos`}
      </text>
      <line x1={334} y1={238} x2={434} y2={238} stroke={PAL.cardBorder} strokeWidth={1} />
      <text
        x={384}
        y={264}
        textAnchor="middle"
        fontSize={14}
        fontWeight={700}
        fill={solved ? PAL.nominal : PAL.alert}
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        {`n = ${es(n, 1)} r/min`}
      </text>
    </svg>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// G02 · Circuito equivalente y diagrama fasorial
// ═══════════════════════════════════════════════════════════════════════════

export function SyncCircuitFigure({ beat }: { beat: number }) {
  const xAlpha = useTween(beat >= 1 ? 1 : 0, beat, 360);

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Circuito equivalente por fase del generador síncrono conectado a la red"
    >
      {/* Cabecera */}
      <rect x={36} y={14} width={408} height={28} rx={14} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={240} y={32} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PAL.ink}>
        {hsub(beat >= 1
          ? "Circuito equivalente por fase (R_s despreciable)"
          : "Tensión inducida E₀ por el campo del rotor en cada fase")}
      </text>

      {/* Conductores del circuito */}
      <g stroke={PAL.ink} strokeWidth={2} fill="none" strokeLinejoin="round">
        <polyline points="78,128 78,86 168,86" />
        <line x1={250} y1={86} x2={348} y2={86} />
        <polyline points="78,184 78,224 348,224" />
      </g>

      {/* Fuente E0 */}
      <AcSource cx={78} cy={156} r={26} color={PAL.ink} />
      <text x={40} y={160} textAnchor="end" fontSize={14} fontWeight={700} fill={PAL.ink}>
        E<tspan baselineShift="sub" fontSize="0.72em">0</tspan>
      </text>

      {/* Bloque de reactancia síncrona jXs */}
      <g opacity={0.22 + 0.78 * xAlpha}>
        <rect x={166} y={58} width={86} height={54} rx={10} fill={PAL.primaryTint} stroke="#1d5bbf44" strokeWidth={1.1} />
        <line x1={174} y1={86} x2={244} y2={86} stroke={PAL.primaryTint} strokeWidth={10} />
        <line x1={168} y1={86} x2={186} y2={86} stroke={PAL.primary} strokeWidth={2} />
        <line x1={232} y1={86} x2={250} y2={86} stroke={PAL.primary} strokeWidth={2} />
        <IecInductor cx={209} cy={86} color={PAL.primary} length={46} />
        <text x={209} y={73} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={PAL.primary}>
          jX<tspan baselineShift="sub" fontSize="0.72em">s</tspan>
        </text>
      </g>

      {/* Corriente I */}
      <VecArrow x1={276} y1={72} x2={316} y2={72} color={PAL.flux} width={1.9} head={7} />
      <text x={296} y={64} textAnchor="middle" fontSize={12} fontWeight={700} fill={PAL.flux}>
        I
      </text>

      {/* Bornes hacia la red */}
      <Terminal cx={350} cy={86} color={PAL.secondary} />
      <Terminal cx={350} cy={224} color={PAL.secondary} />

      <VecArrow x1={336} y1={208} x2={336} y2={102} color={PAL.secondary} width={1.7} head={7} />
      <text x={324} y={160} textAnchor="end" fontSize={13.5} fontWeight={700} fill={PAL.secondary}>
        U
      </text>

      {/* Bloque de red de potencia infinita */}
      <line x1={354} y1={86} x2={376} y2={86} stroke={PAL.secondary} strokeWidth={2} />
      <line x1={354} y1={224} x2={376} y2={224} stroke={PAL.secondary} strokeWidth={2} />
      <rect x={376} y={74} width={76} height={162} rx={12} fill={PAL.secondaryTint} stroke={PAL.secondary} strokeWidth={1.6} />
      <text x={414} y={145} textAnchor="middle" fontSize={13} fontWeight={700} fill={PAL.secondary}>
        Red
      </text>
      <text x={414} y={165} textAnchor="middle" fontSize={11} fontWeight={600} fill={PAL.secondaryDark}>
        U, f fijas
      </text>
      <text x={414} y={182} textAnchor="middle" fontSize={10} fill={PAL.muted}>
        {hsub("(S_cc → ∞)")}
      </text>

      {/* Tarjeta inferior de ecuación */}
      <rect x={36} y={256} width={408} height={44} rx={10} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={240} y={283} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={beat >= 1 ? PAL.primary : PAL.ink}>
        {hsub(beat >= 1 ? "E₀ = U + jX_s·I  (valores por fase o en p.u.)" : "Sin resistencia apreciable: la caída interna es puramente inductiva")}
      </text>
    </svg>
  );
}

const F_G02_DEMO: Frame = { ox: 60, oy: 204, s: 132 };

export function SyncPhasorFigure({ beat }: { beat: number }) {
  const iRe = L22.i * L22.cos;
  const iIm = -L22.i * Math.sqrt(1 - L22.cos ** 2);
  const o = at(F_G02_DEMO, 0, 0);
  const phiR = 40;
  const phiAngle = Math.atan2(iIm, iRe);
  const phiEnd = { x: q(o.x + phiR * Math.cos(phiAngle)), y: q(o.y - phiR * Math.sin(phiAngle)) };

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Construcción paso a paso del diagrama fasorial del generador síncrono"
    >
      {/* Rejilla de apoyo */}
      <g stroke="#eef2f7" strokeWidth={1}>
        {[0.5, 1, 1.5, 2].map((vx) => {
          const x = at(F_G02_DEMO, vx, 0).x;
          return <line key={`gx-${vx}`} x1={x} y1={28} x2={x} y2={288} />;
        })}
        {[-0.5, 0.5, 1].map((vy) => {
          const y = at(F_G02_DEMO, 0, vy).y;
          return <line key={`gy-${vy}`} x1={28} y1={y} x2={456} y2={y} />;
        })}
      </g>

      {/* Arco del desfase φ de la corriente respecto a U */}
      <path
        d={`M${o.x},${o.y} L${o.x + phiR},${o.y} A${phiR},${phiR} 0 0 1 ${phiEnd.x},${phiEnd.y} Z`}
        fill={PAL.fluxTint}
        stroke={PAL.flux}
        strokeOpacity={0.5}
        strokeWidth={1}
      />
      <text
        x={q(o.x + (phiR + 12) * Math.cos(phiAngle * 0.5))}
        y={q(o.y - (phiR + 12) * Math.sin(phiAngle * 0.5) + 4)}
        textAnchor="middle"
        fontSize={11.5}
        fontWeight={700}
        fill={PAL.flux}
      >
        φ
      </text>

      <Phasors
        f={F_G02_DEMO}
        e={{ ex: 1.6, ey: 0.8 }}
        current={{ re: iRe, im: iIm }}
        showJXI={beat >= 1}
        showE={beat >= 2}
        showDelta={beat >= 2}
      />

      {/* Leyenda superior derecha sin solapamiento */}
      <rect x={294} y={16} width={172} height={92} rx={10} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={306} y={36} fontSize={11} fontWeight={700} fill={PAL.secondary}>
        1. U referencia (0°)
      </text>
      <text x={306} y={54} fontSize={11} fontWeight={700} fill={PAL.flux}>
        2. I retrasada φ (ind.)
      </text>
      <text x={306} y={72} fontSize={11} fontWeight={700} fill={beat >= 1 ? PAL.primary : PAL.muted}>
        {hsub("3. jX_s·I (+90° de I)")}
      </text>
      <text x={306} y={90} fontSize={11} fontWeight={700} fill={beat >= 2 ? PAL.ink : PAL.muted}>
        {hsub("4. E₀ = U + jX_s·I (δ)")}
      </text>

      {/* Tarjeta inferior derecha */}
      <rect x={236} y={266} width={230} height={38} rx={10} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={351} y={289} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={beat >= 2 ? PAL.ink : PAL.muted}>
        {hsub(beat === 0
          ? "Corriente inductiva: retrasa respecto a U"
          : beat === 1
            ? "Caída jX_s·I perpendicular a la corriente I"
            : "δ = ángulo de carga entre E₀ y U")}
      </text>
    </svg>
  );
}

const F_G02: Frame = { ox: 50, oy: 220, s: 140 };
const STEP_G02 = 0.02;
const snapG02 = (v: number, lo: number, hi: number) => Math.round(Math.max(lo, Math.min(hi, v)) / STEP_G02) * STEP_G02;
const r2 = (v: number) => Math.round(v * 100) / 100;

export function DrawE0ChallengeFigure({
  ex,
  ey,
  solved,
  onChange,
}: {
  ex: number;
  ey: number;
  solved: boolean;
  onChange: (ex: number, ey: number) => void;
}) {
  const tip = at(F_G02, ex, ey);
  const u = at(F_G02, 1, 0);
  const { e, delta } = powers(ex, ey, L22.xs);
  const iRe = L22.i * L22.cos;
  const iIm = -L22.i * Math.sqrt(1 - L22.cos ** 2);

  const dx = ex - 1;
  const dy = ey;
  const dropLen = Math.hypot(dx, dy);
  const iAngle = Math.atan2(iIm, iRe);
  const iUx = Math.cos(iAngle);
  const iUy = -Math.sin(iAngle);
  const pUx = -Math.sin(iAngle);
  const pUy = -Math.cos(iAngle);
  const rawAngleDeg = dropLen > 1e-6 ? ((Math.atan2(dy, dx) - iAngle) * 180) / Math.PI : 0;
  const dropAngleDeg = ((rawAngleDeg % 360) + 360) % 360;
  const isPerp = dropLen > 0.15 && Math.abs(dropAngleDeg - 90) <= 1.5;
  const sq = 9;
  const perpPts = `${q(u.x + sq * iUx)},${q(u.y + sq * iUy)} ${q(u.x + sq * (iUx + pUx))},${q(u.y + sq * (iUy + pUy))} ${q(u.x + sq * pUx)},${q(u.y + sq * pUy)}`;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: diagrama fasorial con E₀ arrastrable">
      {/* Rejilla cartesiana en p.u. */}
      <g stroke="#eef2f7" strokeWidth={1}>
        {[0.5, 1, 1.5, 2].map((vx) => {
          const x = at(F_G02, vx, 0).x;
          return <line key={`gx-${vx}`} x1={x} y1={26} x2={x} y2={252} />;
        })}
        {[0.4, 0.8, 1.2].map((vy) => {
          const y = at(F_G02, 0, vy).y;
          return <line key={`gy-${vy}`} x1={46} y1={y} x2={446} y2={y} />;
        })}
      </g>
      <g fontSize={9.5} fill={PAL.muted} style={{ fontVariantNumeric: "tabular-nums" }}>
        {[0.5, 1, 1.5, 2].map((vx) => (
          <text key={`lx-${vx}`} x={at(F_G02, vx, 0).x} y={20} textAnchor="middle">
            {es(vx, vx % 1 === 0 ? 0 : 1)}
          </text>
        ))}
        {[0.4, 0.8, 1.2].map((vy) => (
          <text key={`ly-${vy}`} x={42} y={at(F_G02, 0, vy).y + 3} textAnchor="end">
            {es(vy, 1)}
          </text>
        ))}
      </g>

      {/* Dirección de I trasladada a la punta de U y marca de 90° */}
      <line
        x1={u.x}
        y1={u.y}
        x2={q(u.x + 28 * iUx)}
        y2={q(u.y + 28 * iUy)}
        stroke={PAL.flux}
        strokeWidth={1.3}
        strokeDasharray="3 3"
        strokeOpacity={0.55}
      />
      {isPerp && <polyline points={perpPts} fill="none" stroke={PAL.nominal} strokeWidth={1.4} />}

      <Phasors f={F_G02} e={{ ex, ey }} current={{ re: iRe, im: iIm }} showDelta />

      {/* Tarjeta de telemetría abajo a la derecha */}
      <rect
        x={216}
        y={244}
        width={250}
        height={68}
        rx={10}
        fill={solved ? PAL.nominalTint : PAL.cardBg}
        stroke={solved ? PAL.nominal : PAL.cardBorder}
        strokeWidth={1.1}
      />
      <line
        x1={341}
        y1={254}
        x2={341}
        y2={302}
        stroke={solved ? PAL.nominal : PAL.cardBorder}
        strokeOpacity={solved ? 0.35 : 1}
        strokeWidth={1}
      />

      {/* Columna izquierda: módulo de la caída y coordenadas */}
      <text x={278.5} y={259} textAnchor="middle" fontSize={9.5} fontWeight={600} fill={PAL.muted}>
        {hsub("Caída jX_s·I")}
      </text>
      <text
        x={278.5}
        y={279}
        textAnchor="middle"
        fontSize={13}
        fontWeight={700}
        fill={solved ? PAL.nominal : PAL.ink}
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        {`${plainRelation(dropLen, 2)} p.u.`}
      </text>
      <text
        x={278.5}
        y={299}
        textAnchor="middle"
        fontSize={9.5}
        fontWeight={600}
        fill={PAL.muted}
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        {`Punta (${es(ex, 2)} ; ${es(ey, 2)})`}
      </text>

      {/* Columna derecha: ángulo sobre I y fasor E₀ */}
      <text x={403.5} y={259} textAnchor="middle" fontSize={9.5} fontWeight={600} fill={PAL.muted}>
        Ángulo sobre I
      </text>
      <text
        x={403.5}
        y={279}
        textAnchor="middle"
        fontSize={13}
        fontWeight={700}
        fill={solved || isPerp ? PAL.nominal : PAL.ink}
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        {dropLen > 1e-6 ? `${plainRelation(dropAngleDeg, 1)}°` : "—"}
      </text>
      <text
        x={403.5}
        y={299}
        textAnchor="middle"
        fontSize={9.5}
        fontWeight={600}
        fill={PAL.muted}
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        {hsub(`E₀  ${plainRelation(e, 2)} ; δ ${plainRelation(delta, 1)}°`)}
      </text>

      <DraggablePoint
        x={tip.x}
        y={tip.y}
        label={`punta de E0: ${es(ex)} ; ${es(ey)}`}
        color={solved ? PAL.nominal : PAL.ink}
        step={STEP_G02 * F_G02.s}
        onMove={(mx, my) => {
          const nextEx = r2(snapG02((mx - F_G02.ox) / F_G02.s, 0.4, 2.4));
          const nextEy = r2(snapG02((F_G02.oy - my) / F_G02.s, 0, 1.2));
          onChange(nextEx, nextEy);
        }}
      />
    </svg>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// G03 · Potencia activa y reactiva
// ═══════════════════════════════════════════════════════════════════════════

const F_G03: Frame = { ox: 44, oy: 214, s: 112 };

export function PowerComponentsFigure({ beat }: { beat: number }) {
  const f: Frame = { ox: 46, oy: 226, s: 120 };
  const pAlpha = useTween(beat >= 1 ? 1 : 0, beat, 360);
  const qAlpha = useTween(beat >= 2 ? 1 : 0, beat, 360);

  const o = at(f, 0, 0);
  const uTip = at(f, 1, 0);
  const eTip = at(f, 1.6, 1.0);
  const eProj = at(f, 1.6, 0);

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="La altura de E₀ es proporcional a la potencia activa P y su avance a la reactiva Q"
    >
      <g stroke="#eef2f7" strokeWidth={1}>
        {[0.5, 1, 1.5, 2].map((vx) => {
          const x = at(f, vx, 0).x;
          return <line key={`gx-${vx}`} x1={x} y1={24} x2={x} y2={252} />;
        })}
        {[0.5, 1, 1.5].map((vy) => {
          const y = at(f, 0, vy).y;
          return <line key={`gy-${vy}`} x1={24} y1={y} x2={270} y2={y} />;
        })}
      </g>

      <Phasors f={f} e={{ ex: 1.6, ey: 1.0 }} showDelta />

      {/* Proyección vertical proporcional a P */}
      {pAlpha > 0.02 && (
        <g opacity={pAlpha}>
          <line x1={eProj.x} y1={o.y} x2={eTip.x} y2={eTip.y} stroke={PAL.nominal} strokeWidth={3} />
          <rect x={eProj.x - 7} y={o.y - 7} width={7} height={7} fill="none" stroke={PAL.nominal} strokeWidth={1.1} />
          <text x={eProj.x + 8} y={q((o.y + eTip.y) / 2 + 4)} fontSize={12.5} fontWeight={700} fill={PAL.nominal}>
            ∝ P
          </text>

          <rect x={282} y={42} width={182} height={74} rx={10} fill={PAL.nominalTint} stroke="#167a3f44" strokeWidth={1.1} />
          <text x={373} y={64} textAnchor="middle" fontSize={12} fontWeight={700} fill={PAL.nominal}>
            {hsub("Altura = E₀·sen δ ∝ P")}
          </text>
          <text x={373} y={84} textAnchor="middle" fontSize={11} fill={PAL.ink}>
            {hsub("P = (E₀·U / X_s)·sen δ")}
          </text>
          <text x={373} y={102} textAnchor="middle" fontSize={10.5} fill={PAL.muted}>
            La fija la turbina
          </text>
        </g>
      )}

      {/* Proyección horizontal por delante de U proporcional a Q */}
      {qAlpha > 0.02 && (
        <g opacity={qAlpha}>
          <line x1={uTip.x} y1={o.y + 32} x2={eProj.x} y2={o.y + 32} stroke={PAL.flux} strokeWidth={3} />
          <line x1={uTip.x} y1={o.y + 26} x2={uTip.x} y2={o.y + 38} stroke={PAL.flux} strokeWidth={1.6} />
          <line x1={eProj.x} y1={o.y + 26} x2={eProj.x} y2={o.y + 38} stroke={PAL.flux} strokeWidth={1.6} />
          <text x={q((uTip.x + eProj.x) / 2)} y={o.y + 54} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={PAL.flux}>
            ∝ Q
          </text>

          <rect x={282} y={132} width={182} height={78} rx={10} fill={PAL.fluxTint} stroke="#f59e0b55" strokeWidth={1.1} />
          <text x={373} y={154} textAnchor="middle" fontSize={12} fontWeight={700} fill={PAL.flux}>
            {hsub("Avance = E₀·cos δ − U ∝ Q")}
          </text>
          <text x={373} y={174} textAnchor="middle" fontSize={11} fill={PAL.ink}>
            {hsub("Q = (E₀·U·cos δ − U²) / X_s")}
          </text>
          <text x={373} y={194} textAnchor="middle" fontSize={10.5} fill={PAL.muted}>
            {hsub("E₀·cos δ > U ⇒ cede Q")}
          </text>
        </g>
      )}
    </svg>
  );
}

export function ConstantPFigure({ beat }: { beat: number }) {
  const f: Frame = { ox: 46, oy: 230, s: 120 };
  const ex = useTween(beat >= 1 ? 1.9 : 1.15, beat, 420);
  const ghostTip = at(f, 1.15, 1.0);
  const o = at(f, 0, 0);

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Con potencia activa constante, la punta de E₀ se mueve por una recta horizontal"
    >
      <PLine f={f} ey={1.0} label="P constante (turbina fija)" />

      {/* Referencia de posición inicial cuando ya avanzó */}
      {beat >= 1 && (
        <g opacity={0.45}>
          <line x1={o.x} y1={o.y} x2={ghostTip.x} y2={ghostTip.y} stroke={PAL.muted} strokeWidth={1.6} strokeDasharray="4 4" />
          <circle cx={ghostTip.x} cy={ghostTip.y} r={3.5} fill={PAL.muted} />
        </g>
      )}

      <Phasors f={f} e={{ ex, ey: 1.0 }} showDelta />

      {/* Tarjetas inferiores */}
      <rect x={20} y={258} width={212} height={46} rx={10} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={126} y={278} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PAL.ink}>
        {hsub("E₀·sen δ = constante")}
      </text>
      <text x={126} y={295} textAnchor="middle" fontSize={10.5} fill={PAL.muted}>
        Sin tocar la turbina, la altura no cambia
      </text>

      <rect
        x={244}
        y={258}
        width={216}
        height={46}
        rx={10}
        fill={beat >= 1 ? PAL.fluxTint : PAL.primaryTint}
        stroke={beat >= 1 ? PAL.flux : PAL.primary}
        strokeOpacity={0.45}
        strokeWidth={1}
      />
      <text x={352} y={278} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={beat >= 1 ? PAL.flux : PAL.primary}>
        {beat >= 1 ? "Más excitación → δ baja y cede Q" : "Poca excitación → δ alto, Q pequeño"}
      </text>
      <text x={352} y={295} textAnchor="middle" fontSize={10.5} fill={PAL.ink}>
        {beat >= 1 ? "Régimen sobreexcitado" : "Al bajar por debajo de U, absorbe Q"}
      </text>
    </svg>
  );
}

export function AvrLoopFigure({ beat }: { beat: number }) {
  const barAlpha = useTween(beat >= 1 ? 1 : 0, beat, 380);

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Lazo cerrado del regulador automático de tensión y comparación de corriente de excitación"
    >
      {/* Cabecera */}
      <rect x={20} y={14} width={440} height={26} rx={13} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={240} y={31} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PAL.ink}>
        Lazo de control del regulador de tensión (AVR)
      </text>

      {/* Sumador de referencia */}
      <circle cx={66} cy={92} r={14} fill="#ffffff" stroke={PAL.ink} strokeWidth={1.8} />
      <text x={66} y={96} textAnchor="middle" fontSize={12} fontWeight={700} fill={PAL.ink}>
        ±
      </text>
      <text x={28} y={76} fontSize={10.5} fontWeight={700} fill={PAL.nominal}>
        {hsub("U_ref")}
      </text>
      <VecArrow x1={20} y1={92} x2={52} y2={92} color={PAL.nominal} width={1.8} head={6.5} />

      {/* Bloques directos */}
      <VecArrow x1={80} y1={92} x2={114} y2={92} color={PAL.ink} width={1.8} head={6.5} />
      <rect x={114} y={64} width={104} height={56} rx={10} fill={PAL.primaryTint} stroke={PAL.primary} strokeWidth={1.5} />
      <text x={166} y={88} textAnchor="middle" fontSize={12} fontWeight={700} fill={PAL.primary}>
        Regulador
      </text>
      <text x={166} y={105} textAnchor="middle" fontSize={10.5} fill={PAL.primaryDark}>
        amplifica error
      </text>

      <VecArrow x1={218} y1={92} x2={248} y2={92} color={PAL.ink} width={1.8} head={6.5} />
      <rect x={248} y={64} width={96} height={56} rx={10} fill={PAL.secondaryTint} stroke={PAL.secondary} strokeWidth={1.5} />
      <text x={296} y={88} textAnchor="middle" fontSize={12} fontWeight={700} fill={PAL.secondary}>
        Excitación
      </text>
      <text x={296} y={105} textAnchor="middle" fontSize={10.5} fill={PAL.secondaryDark}>
        {hsub("I_e en el rotor")}
      </text>

      <VecArrow x1={344} y1={92} x2={372} y2={92} color={PAL.ink} width={1.8} head={6.5} />
      <rect x={372} y={64} width={88} height={56} rx={10} fill={PAL.fluxTint} stroke={PAL.flux} strokeWidth={1.5} />
      <text x={416} y={88} textAnchor="middle" fontSize={12} fontWeight={700} fill={PAL.flux}>
        Estátor
      </text>
      <text x={416} y={105} textAnchor="middle" fontSize={10.5} fill={PAL.ink}>
        {hsub("E₀ → U_b, Q")}
      </text>

      {/* Realimentación inferior */}
      <polyline
        points="416,120 416,164 66,164 66,106"
        fill="none"
        stroke={PAL.muted}
        strokeWidth={1.8}
        strokeDasharray="5 4"
      />
      <polygon points="66,106 62.5,113 69.5,113" fill={PAL.muted} />
      <rect x={166} y={150} width={150} height={26} rx={8} fill="#ffffff" stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={241} y={167} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={PAL.ink}>
        {hsub("medida de tensión U_b")}
      </text>

      {/* Panel inferior: calentamiento y límites */}
      <g opacity={0.2 + 0.8 * barAlpha}>
        <rect x={20} y={196} width={440} height={106} rx={12} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
        <text x={34} y={217} fontSize={11.5} fontWeight={700} fill={PAL.ink}>
          Corriente de excitación y límite de cada zona de trabajo:
        </text>
        <GaugeBar
          x={146}
          y={234}
          w={168}
          value={0.94}
          max={1}
          color={PAL.alert}
          label="Sobreexcitado"
          text="I_e alta (calienta rotor)"
        />
        <GaugeBar
          x={146}
          y={266}
          w={168}
          value={0.24}
          max={1}
          color={PAL.flux}
          label="Subexcitado"
          text="I_e baja (cerca límite δ)"
        />
      </g>
    </svg>
  );
}

const snapG03 = (v: number) => Math.round(Math.round(Math.max(L23.min, Math.min(L23.max, v)) / L23.step) * L23.step * 100) / 100;

export function UnityPfChallengeFigure({
  ex,
  solved,
  onChangeEx,
}: {
  ex: number;
  solved: boolean;
  onChangeEx: (nextEx: number) => void;
}) {
  const now = powers(ex, l23Ey, L23.xs);
  const tip = at(F_G03, ex, l23Ey);
  const ux = at(F_G03, 1, 0).x;
  const qColor = Math.abs(now.q) < 1e-6 ? PAL.nominal : now.q > 0 ? PAL.flux : PAL.alert;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: excitación del generador con potencia constante">
      {/* Línea vertical de cos φ = 1 (Ex = U = 1) */}
      <line x1={ux} y1={46} x2={ux} y2={F_G03.oy} stroke={PAL.nominal} strokeWidth={1.3} strokeDasharray="4 4" opacity={0.75} />
      <rect x={ux - 50} y={16} width={100} height={24} rx={8} fill={PAL.nominalTint} stroke="#167a3f44" strokeWidth={1} />
      <text x={ux} y={32} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.nominal}>
        cos φ = 1 (Q = 0)
      </text>

      <PLine f={F_G03} ey={l23Ey} label="P = 0,8" />
      <Phasors f={F_G03} e={{ ex, ey: l23Ey }} showDelta />

      {/* Tarjeta superior derecha de E0 y delta */}
      <rect
        x={272}
        y={14}
        width={194}
        height={52}
        rx={10}
        fill={solved ? PAL.nominalTint : PAL.cardBg}
        stroke={solved ? PAL.nominal : PAL.cardBorder}
        strokeWidth={1.1}
      />
      <text
        x={369}
        y={35}
        textAnchor="middle"
        fontSize={12.5}
        fontWeight={700}
        fill={solved ? PAL.nominal : PAL.ink}
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        {hsub(`E₀  ${plainRelation(now.e, 3)}; δ ${plainRelation(now.delta, 1)}°`)}
      </text>
      <text
        x={369}
        y={54}
        textAnchor="middle"
        fontSize={10.5}
        fontWeight={600}
        fill={PAL.muted}
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        {hsub(`E_x = ${es(ex, 2)} p.u.`)}
      </text>

      {/* Tarjeta de telemetría Q debajo del diagrama, sin tapar los fasores */}
      <rect x={20} y={248} width={446} height={60} rx={10} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={243} y={267} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={qColor}>
        {Math.abs(now.q) < 1e-6
          ? "Sin intercambio de reactiva (factor de potencia 1)"
          : now.q > 0
            ? "Sobreexcitado: el generador cede Q a la red"
            : "Subexcitado: el generador absorbe Q de la red"}
      </text>
      <GaugeBar
        x={142}
        y={280}
        w={210}
        value={Math.abs(now.q)}
        max={0.96}
        color={qColor}
        label={now.q >= 0 ? "Q cedida" : "Q absor."}
        text={`${es(Math.abs(now.q), 3)}`}
      />

      <DraggablePoint
        x={tip.x}
        y={tip.y}
        label={`excitación, E0 en x = ${es(ex)}`}
        color={solved ? PAL.nominal : PAL.ink}
        step={L23.step * F_G03.s}
        onMove={(mx) => {
          const nextEx = snapG03((mx - F_G03.ox) / F_G03.s);
          onChangeEx(nextEx);
        }}
      />
    </svg>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// G04 · Generador conectado a través de un transformador y una línea
// ═══════════════════════════════════════════════════════════════════════════

const F_G04: Frame = { ox: 40, oy: 260, s: 150 };
const K_G04 = L24.xe / l24X;
const bornesG04 = (ex: number, ey: number) => ({ ex: 1 + K_G04 * (ex - 1), ey: K_G04 * ey });

export function LinePhasorFigure({ beat }: { beat: number }) {
  const ubAlpha = useTween(beat >= 1 ? 1 : 0, beat, 380);
  const f: Frame = { ox: 44, oy: 252, s: 144 };
  const eEx = 1.4;
  const eEy = l24Ey;
  const o = at(f, 0, 0);
  const uTip = at(f, 1, 0);
  const b = bornesG04(eEx, eEy);
  const bp = at(f, b.ex, b.ey);
  const eTip = at(f, eEx, eEy);

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Diagrama fasorial con tensión de red, tensión en bornes U_b y E₀"
    >
      <Phasors f={f} e={{ ex: eEx, ey: eEy }} showJXI={beat === 0} showDelta />

      {ubAlpha > 0.02 && (
        <g opacity={ubAlpha}>
          {/* Tramo jX_ext·I y tramo jX_s·I sobre el segmento total */}
          <VecArrow x1={uTip.x} y1={uTip.y} x2={bp.x} y2={bp.y} color={PAL.flux} width={2.4} head={7} dashed />
          <VecArrow x1={bp.x} y1={bp.y} x2={eTip.x} y2={eTip.y} color={PAL.primary} width={2.2} head={7} dashed />
          <VecArrow x1={o.x} y1={o.y} x2={bp.x} y2={bp.y} color={PAL.flux} width={2} head={7.5} />
          <text
            x={q(o.x + (bp.x - o.x) * 0.68)}
            y={q(o.y + (bp.y - o.y) * 0.68 - 9)}
            textAnchor="middle"
            fontSize={13}
            fontWeight={700}
            fill={PAL.flux}
          >
            {hsub("U_b")}
          </text>
          <text x={q((bp.x + eTip.x) / 2 + 12)} y={q((bp.y + eTip.y) / 2 + 4)} fontSize={11.5} fontWeight={700} fill={PAL.primary}>
            {hsub("jX_s·I")}
          </text>
          <text x={q((uTip.x + bp.x) / 2 + 12)} y={q((uTip.y + bp.y) / 2 + 6)} fontSize={11.5} fontWeight={700} fill={PAL.flux}>
            {hsub("jX_ext·I")}
          </text>
        </g>
      )}

      {/* Tarjeta explicativa derecha */}
      <rect x={286} y={32} width={180} height={154} rx={12} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={376} y={56} textAnchor="middle" fontSize={12} fontWeight={700} fill={PAL.ink}>
        Reactancias en serie
      </text>
      <text x={376} y={80} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PAL.primary}>
        {hsub("X = X_s + X_ext")}
      </text>
      <line x1={304} y1={94} x2={448} y2={94} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={376} y={116} textAnchor="middle" fontSize={11} fontWeight={600} fill={beat >= 1 ? PAL.flux : PAL.muted}>
        {hsub("U_b = U_red + jX_ext·I")}
      </text>
      <text x={376} y={136} textAnchor="middle" fontSize={10.5} fill={PAL.muted}>
        {hsub("está a X_ext / X desde U_red")}
      </text>
      <text x={376} y={162} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={PAL.secondary}>
        {hsub("U_red = 1,00 p.u. fija")}
      </text>
    </svg>
  );
}

export function LineReactiveFlowFigure({ beat }: { beat: number }) {
  const lossAlpha = useTween(beat >= 1 ? 1 : 0, beat, 380);

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Flujo de potencia reactiva desde los bornes del generador hasta la red a través de X_ext"
    >
      {/* Potencia activa P arriba (constante) */}
      <rect x={70} y={16} width={340} height={28} rx={14} fill={PAL.nominalTint} stroke="#167a3f44" strokeWidth={1} />
      <text x={240} y={34} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PAL.nominal}>
        Activa P = 0,800 p.u. (llega íntegra si R ≈ 0)
      </text>

      {/* Bloque Generador */}
      <rect x={18} y={80} width={120} height={116} rx={12} fill={PAL.cardBg} stroke={PAL.ink} strokeWidth={1.6} />
      <text x={78} y={108} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={PAL.ink}>
        Generador
      </text>
      <text x={78} y={128} textAnchor="middle" fontSize={10.5} fill={PAL.muted}>
        {hsub("bornes U_b")}
      </text>
      <rect x={28} y={144} width={100} height={38} rx={8} fill={PAL.fluxTint} stroke="#f59e0b55" strokeWidth={1} />
      <text
        x={78}
        y={168}
        textAnchor="middle"
        fontSize={12}
        fontWeight={700}
        fill={PAL.flux}
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        {hsub("Q_b ≈ 0,466")}
      </text>

      {/* Enlace a reactancia exterior */}
      <VecArrow x1={138} y1={138} x2={176} y2={138} color={PAL.flux} width={2.4} head={7} />
      <rect x={176} y={96} width={128} height={84} rx={12} fill={PAL.primaryTint} stroke={PAL.primary} strokeWidth={1.4} />
      <IecInductor cx={240} cy={138} color={PAL.primary} length={50} />
      <text x={240} y={118} textAnchor="middle" fontSize={12} fontWeight={700} fill={PAL.primary}>
        {hsub("X_ext = 0,25")}
      </text>
      <text x={240} y={168} textAnchor="middle" fontSize={10} fill={PAL.primaryDark}>
        trafo + línea
      </text>

      {/* Consumo reactivo en línea (Paso 2) */}
      <g opacity={0.18 + 0.82 * lossAlpha}>
        <VecArrow x1={240} y1={180} x2={240} y2={218} color={PAL.alert} width={2.1} head={7} />
        <rect x={156} y={220} width={168} height={34} rx={8} fill={PAL.alertTint} stroke="#c2410c44" strokeWidth={1} />
        <text
          x={240}
          y={241}
          textAnchor="middle"
          fontSize={11.5}
          fontWeight={700}
          fill={PAL.alert}
          style={{ fontVariantNumeric: "tabular-nums" }}
        >
          {hsub("X_ext·I² ≈ 0,079 p.u.")}
        </text>
      </g>

      {/* Enlace a red */}
      <VecArrow x1={304} y1={138} x2={342} y2={138} color={PAL.secondary} width={2.2} head={7} />
      <rect x={342} y={80} width={120} height={116} rx={12} fill={PAL.secondaryTint} stroke={PAL.secondary} strokeWidth={1.6} />
      <text x={402} y={108} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={PAL.secondary}>
        Red
      </text>
      <text x={402} y={128} textAnchor="middle" fontSize={10.5} fill={PAL.secondaryDark}>
        {hsub("U_red = 1,00 p.u.")}
      </text>
      <rect
        x={352}
        y={144}
        width={100}
        height={38}
        rx={8}
        fill={beat >= 1 ? "#ffffff" : PAL.cardBg}
        stroke={PAL.secondary}
        strokeOpacity={0.45}
        strokeWidth={1}
      />
      <text
        x={402}
        y={168}
        textAnchor="middle"
        fontSize={12}
        fontWeight={700}
        fill={beat >= 1 ? PAL.secondary : PAL.muted}
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        {hsub(beat >= 1 ? "Q_red ≈ 0,387" : "Q_red < Q_b")}
      </text>

      {/* Tarjeta inferior */}
      <rect x={20} y={268} width={440} height={36} rx={10} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={240} y={291} textAnchor="middle" fontSize={12} fontWeight={700} fill={PAL.ink}>
        {hsub(beat >= 1 ? "Balance: Q_b = Q_red + X_ext·I²  ⇒  U_b > U_red al ceder Q" : "Las reactancias serie consumen potencia reactiva al pasar la corriente")}
      </text>
    </svg>
  );
}

const snapG04 = (v: number) => Math.round(Math.round(Math.max(L24.min, Math.min(L24.max, v)) / L24.step) * L24.step * 100) / 100;

export function TerminalVoltageChallengeFigure({
  ex,
  solved,
  onChangeEx,
}: {
  ex: number;
  solved: boolean;
  onChangeEx: (nextEx: number) => void;
}) {
  const tip = at(F_G04, ex, l24Ey);
  const b = bornesG04(ex, l24Ey);
  const bp = at(F_G04, b.ex, b.ey);
  const { ub } = terminal(ex);
  const { qNet, qTerm } = l24Reactive(ex);

  // Arco objetivo de radio 1,05 p.u.
  const R = L24.target * F_G04.s;
  const a0 = rad(-12);
  const a1 = rad(30);
  const arcPt = (a: number) => `${q(F_G04.ox + R * Math.cos(a))},${q(F_G04.oy - R * Math.sin(a))}`;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: excitación para una tensión en bornes">
      <PLine f={F_G04} ey={l24Ey} label="P = 0,8" />

      {/* Arco de 1,05 p.u. */}
      <path d={`M${arcPt(a0)} A${q(R)},${q(R)} 0 0 0 ${arcPt(a1)}`} fill="none" stroke={PAL.nominal} strokeDasharray="5 4" strokeWidth={1.8} />
      <text x={q(F_G04.ox + R * Math.cos(a0)) + 8} y={q(F_G04.oy - R * Math.sin(a0)) + 2} fontSize={11.5} fontWeight={700} fill={PAL.nominal}>
        1,05 p.u.
      </text>

      <Phasors f={F_G04} e={{ ex, ey: l24Ey }} />

      {/* Vector tensión en bornes U_b */}
      <VecArrow x1={F_G04.ox} y1={F_G04.oy} x2={bp.x} y2={bp.y} color={PAL.flux} width={2.1} head={7.5} dashed />
      <text
        x={q(F_G04.ox + (bp.x - F_G04.ox) * 0.58)}
        y={q(F_G04.oy + (bp.y - F_G04.oy) * 0.58 - 9)}
        textAnchor="middle"
        fontSize={12}
        fontWeight={700}
        fill={PAL.flux}
      >
        {hsub("U_b")}
      </text>

      {/* Tarjeta de telemetría derecha */}
      <rect
        x={288}
        y={154}
        width={178}
        height={146}
        rx={12}
        fill={solved ? PAL.nominalTint : PAL.cardBg}
        stroke={solved ? PAL.nominal : PAL.cardBorder}
        strokeWidth={1.2}
      />
      <text x={377} y={176} textAnchor="middle" fontSize={11} fontWeight={600} fill={PAL.muted}>
        Tensión en bornes
      </text>
      <text
        x={377}
        y={200}
        textAnchor="middle"
        fontSize={16}
        fontWeight={700}
        fill={solved ? PAL.nominal : PAL.flux}
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        {`${plainRelation(ub, 3)} p.u.`}
      </text>
      <line x1={304} y1={214} x2={450} y2={214} stroke={PAL.cardBorder} strokeWidth={1} />
      <text
        x={377}
        y={236}
        textAnchor="middle"
        fontSize={11.5}
        fontWeight={600}
        fill={PAL.ink}
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        {`Q bornes ${plainRelation(qTerm, 3)}`}
      </text>
      <text
        x={377}
        y={258}
        textAnchor="middle"
        fontSize={11.5}
        fontWeight={600}
        fill={PAL.secondary}
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        {`Q red ${plainRelation(qNet, 3)}`}
      </text>
      <text
        x={377}
        y={282}
        textAnchor="middle"
        fontSize={10.5}
        fill={PAL.alert}
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        {`ΔQ línea ${es(qTerm - qNet, 3)}`}
      </text>

      <DraggablePoint
        x={tip.x}
        y={tip.y}
        label={`excitación, E0 en x = ${es(ex)}`}
        color={solved ? PAL.nominal : PAL.ink}
        step={L24.step * F_G04.s}
        onMove={(mx) => {
          const nextEx = snapG04((mx - F_G04.ox) / F_G04.s);
          onChangeEx(nextEx);
        }}
      />
    </svg>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// G05 · De generador a motor y límite de estabilidad
// ═══════════════════════════════════════════════════════════════════════════

const pCurveX = (d: number) => q(240 + (d / 180) * 196);
const pCurveY = (p: number) => q(172 - p * 92);
const P_DELTA_CURVE = Array.from({ length: 73 }, (_, k) => {
  const d = -180 + k * 5;
  return `${k ? "L" : "M"}${pCurveX(d)},${pCurveY(Math.sin(rad(d)))}`;
}).join(" ");
const P_DELTA_STABLE = Array.from({ length: 19 }, (_, k) => {
  const d = k * 5;
  return `${k ? "L" : "M"}${pCurveX(d)},${pCurveY(Math.sin(rad(d)))}`;
}).join(" ");

export function PowerAngleCurveFigure({ beat }: { beat: number }) {
  const stableAlpha = useTween(beat >= 1 ? 1 : 0, beat, 360);
  const limitAlpha = useTween(beat >= 2 ? 1 : 0, beat, 360);
  const xZero = pCurveX(0);
  const xLim = pCurveX(90);

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Curva de potencia frente al ángulo de carga con zona estable de generador y límite en 90 grados"
    >
      {/* Bandas de régimen */}
      <rect x={44} y={30} width={q(xZero - 44)} height={238} fill="#f8fafc" />
      {stableAlpha > 0.02 && (
        <rect x={xZero} y={30} width={q(xLim - xZero)} height={238} fill={PAL.nominalTint} opacity={0.7 * stableAlpha} />
      )}
      {limitAlpha > 0.02 && (
        <rect x={xLim} y={30} width={q(436 - xLim)} height={238} fill={PAL.alertTint} opacity={0.85 * limitAlpha} />
      )}

      {/* Rejilla y ejes */}
      <line x1={40} x2={446} y1={172} y2={172} stroke={PAL.ink} strokeWidth={1.3} />
      <line x1={xZero} x2={xZero} y1={28} y2={272} stroke={PAL.ink} strokeWidth={1.3} />
      <line x1={xLim} x2={xLim} y1={40} y2={268} stroke={beat >= 2 ? PAL.alert : PAL.muted} strokeDasharray="4 4" strokeWidth={1.2} />
      <line x1={pCurveX(-90)} x2={pCurveX(-90)} y1={40} y2={268} stroke="#e2e8f0" strokeWidth={1} />

      <text x={450} y={168} fontSize={12} fontWeight={700} fill={PAL.ink} textAnchor="end">
        δ
      </text>
      <text x={xZero + 8} y={38} fontSize={12} fontWeight={700} fill={PAL.ink}>
        P
      </text>
      <text x={xLim} y={190} fontSize={11} fontWeight={700} fill={beat >= 2 ? PAL.alert : PAL.muted} textAnchor="middle">
        90°
      </text>
      <text x={pCurveX(-90)} y={164} fontSize={11} fontWeight={600} fill={PAL.muted} textAnchor="middle">
        −90°
      </text>

      {/* Etiquetas de banda */}
      <text x={140} y={46} fontSize={11} fontWeight={700} fill={PAL.muted} textAnchor="middle">
        Motor (δ &lt; 0)
      </text>
      <text x={291} y={46} fontSize={11} fontWeight={700} fill={beat >= 1 ? PAL.nominal : PAL.muted} textAnchor="middle">
        {beat >= 1 ? "Generador estable" : "Generador (δ > 0)"}
      </text>
      {limitAlpha > 0.02 && (
        <text x={390} y={46} fontSize={11} fontWeight={700} fill={PAL.alert} textAnchor="middle" opacity={limitAlpha}>
          Inestable
        </text>
      )}

      {/* Curva completa y tramo estable destacado */}
      <path d={P_DELTA_CURVE} fill="none" stroke={PAL.primary} strokeWidth={2.6} />
      {stableAlpha > 0.02 && (
        <path d={P_DELTA_STABLE} fill="none" stroke={PAL.nominal} strokeWidth={4.8} strokeLinecap="round" opacity={stableAlpha} />
      )}

      {/* Punto límite de estabilidad estática */}
      {limitAlpha > 0.02 && (
        <g opacity={limitAlpha}>
          <circle cx={xLim} cy={pCurveY(1)} r={8.5} fill={PAL.alertTint} stroke={PAL.alert} strokeWidth={1.3} />
          <circle cx={xLim} cy={pCurveY(1)} r={4.5} fill={PAL.alert} />
          <line x1={xLim + 8.5} y1={pCurveY(1) - 2} x2={364} y2={72} stroke={PAL.alert} strokeWidth={1.1} />
          <rect x={364} y={58} width={104} height={26} rx={8} fill="#ffffff" stroke={PAL.alert} strokeWidth={1} />
          <text x={416} y={75} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.alert}>
            {hsub("P_máx; límite 90°")}
          </text>
        </g>
      )}

      {/* Pastilla inferior */}
      <rect x={40} y={278} width={400} height={30} rx={10} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={240} y={297} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={beat >= 2 ? PAL.alert : PAL.ink}>
        {hsub(beat === 0
          ? "P = (E₀·U / X_s)·sen δ: la potencia varía con el seno del ángulo"
          : beat === 1
            ? "Entre 0° y 90°, más empuje en el eje da más potencia eléctrica"
            : "Pasados los 90°, el par eléctrico cae y el rotor pierde el sincronismo")}
      </text>
    </svg>
  );
}

export function SyncMotorPhasorFigure({ beat }: { beat: number }) {
  const f: Frame = { ox: 56, oy: 120, s: 132 };
  const ex = useTween(beat >= 1 ? 1.48 : 0.78, beat, 400);
  const ux = at(f, 1, 0).x;
  const pY = at(f, 0, -0.52).y;

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Diagrama fasorial de la máquina síncrona funcionando como motor"
    >
      {/* Línea vertical de U para mostrar E0 cos delta frente a U */}
      <line x1={ux} y1={52} x2={ux} y2={236} stroke={PAL.secondary} strokeWidth={1.2} strokeDasharray="4 4" opacity={0.65} />
      <text x={ux} y={44} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={PAL.secondary}>
        {hsub("E₀·cos δ = U (Q = 0)")}
      </text>
      {/* Recta de potencia activa absorbida constante */}
      <line x1={32} y1={pY} x2={274} y2={pY} stroke={PAL.nominal} strokeWidth={1.1} strokeDasharray="4 4" opacity={0.5} />

      <Phasors f={f} e={{ ex, ey: -0.52 }} showDelta />

      {/* Tarjeta derecha de régimen motor */}
      <rect x={286} y={30} width={180} height={144} rx={12} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={376} y={54} textAnchor="middle" fontSize={12} fontWeight={700} fill={PAL.ink}>
        Modo motor (δ &lt; 0)
      </text>
      <text x={376} y={76} textAnchor="middle" fontSize={11} fontWeight={600} fill={PAL.primary}>
        {hsub("E₀ va detrás de U")}
      </text>
      <text x={376} y={96} textAnchor="middle" fontSize={10.5} fill={PAL.muted}>
        P &lt; 0: absorbe activa
      </text>
      <line x1={302} y1={110} x2={450} y2={110} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={376} y={132} textAnchor="middle" fontSize={11} fontWeight={700} fill={beat >= 1 ? PAL.flux : PAL.alert}>
        {hsub(beat >= 1 ? "Sobreexcitado: E₀·cos δ > U" : "Subexcitado: E₀·cos δ < U")}
      </text>
      <text x={376} y={152} textAnchor="middle" fontSize={10.5} fill={beat >= 1 ? PAL.nominal : PAL.alert}>
        {beat >= 1 ? "Cede reactiva a la red" : "Absorbe reactiva de la red"}
      </text>

      {/* Pastilla inferior */}
      <rect x={24} y={266} width={432} height={36} rx={10} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={240} y={288} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={beat >= 1 ? PAL.flux : PAL.ink}>
        {hsub(beat >= 1
          ? "Al subir la excitación, E₀ pasa a la derecha de U y cede Q a la red"
          : "Con carga en el eje, E₀ baja de U (δ < 0); a la izquierda de U absorbe Q")}
      </text>
    </svg>
  );
}

const F_G05: Frame = { ox: 140, oy: 232, s: 118 };
const snapG05 = (v: number) => Math.round(Math.round(Math.max(L25.min, Math.min(L25.max, v)) / L25.step) * L25.step * 100) / 100 || 0;

export function MinExcitationChallengeFigure({
  ex,
  solved,
  onChangeEx,
}: {
  ex: number;
  solved: boolean;
  onChangeEx: (nextEx: number) => void;
}) {
  const tip = at(F_G05, ex, l25Ey);
  const now = powers(ex, l25Ey, L25.xs);
  const lost = ex < -1e-9;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: excitación mínima del generador">
      {/* Zonas inestable (izquierda de F.ox) y estable (derecha de F.ox) */}
      <rect x={20} y={28} width={q(F_G05.ox - 20)} height={204} fill={PAL.alertTint} opacity={0.7} />
      <rect x={F_G05.ox} y={28} width={q(468 - F_G05.ox)} height={204} fill={PAL.nominalTint} opacity={0.35} />
      <text x={80} y={46} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={PAL.alert}>
        Pérdida de paso
      </text>
      <text x={80} y={60} textAnchor="middle" fontSize={10} fontWeight={600} fill={PAL.alert}>
        (δ &gt; 90°)
      </text>

      <line x1={F_G05.ox} x2={F_G05.ox} y1={24} y2={F_G05.oy} stroke={PAL.alert} strokeWidth={1.8} strokeDasharray="5 4" />
      <text x={F_G05.ox + 10} y={46} fontSize={11} fontWeight={700} fill={PAL.alert}>
        límite δ = 90°
      </text>

      <PLine f={F_G05} ey={l25Ey} label="P = 0,6" />
      <Phasors f={F_G05} e={{ ex, ey: l25Ey }} showDelta />

      {/* Tarjeta inferior de telemetría */}
      <rect
        x={20}
        y={264}
        width={444}
        height={44}
        rx={10}
        fill={lost ? PAL.alertTint : solved ? PAL.nominalTint : PAL.cardBg}
        stroke={lost ? PAL.alert : solved ? PAL.nominal : PAL.cardBorder}
        strokeWidth={1.2}
      />
      <text
        x={242}
        y={290}
        textAnchor="middle"
        fontSize={12.5}
        fontWeight={700}
        fill={lost ? PAL.alert : solved ? PAL.nominal : PAL.ink}
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        {hsub(`E₀  ${plainRelation(now.e, 3)} p.u.; δ ${plainRelation(now.delta, 1)}°; P_máx ${plainRelation(now.e / L25.xs, 2)} p.u.`)}
      </text>

      <DraggablePoint
        x={tip.x}
        y={tip.y}
        label={`excitación, E0 en x = ${es(ex)}`}
        color={lost ? PAL.alert : solved ? PAL.nominal : PAL.ink}
        step={L25.step * F_G05.s}
        onMove={(mx) => {
          const nextEx = snapG05((mx - F_G05.ox) / F_G05.s);
          onChangeEx(nextEx);
        }}
      />
    </svg>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// G06 · Construcción y ensayos de la síncrona
// ═══════════════════════════════════════════════════════════════════════════

export function LaminatedVsSolidFigure({ beat }: { beat: number }) {
  const rotorAlpha = useTween(beat >= 1 ? 1 : 0, beat, 360);

  if (beat < 2) {
    const cx = 154;
    const cy = 158;
    return (
      <svg
        className="nb-graph"
        viewBox="0 0 480 320"
        role="img"
        aria-label="Estátor de chapa laminada y rotor cilíndrico de acero macizo forjado"
      >
        <LaminatedStatorRing cx={cx} cy={cy} rOut={112} rIn={82} slots={40} />
        <g opacity={rotorAlpha}>
          <circle cx={cx} cy={cy} r={68} fill={PAL.steelDark} stroke={PAL.steelStroke} strokeWidth={1.5} />
          {Array.from({ length: 12 }, (_, k) => {
            const a = rad(k * 30 + 15);
            return (
              <rect
                key={k}
                x={q(cx + 56 * Math.cos(a) - 4)}
                y={q(cy + 56 * Math.sin(a) - 4)}
                width={8}
                height={8}
                rx={1.5}
                fill={PAL.secondary}
              />
            );
          })}
          <circle cx={cx} cy={cy} r={8} fill={PAL.steelStroke} />
        </g>

        {/* Tarjetas explicativas derechas */}
        <rect x={286} y={40} width={178} height={100} rx={12} fill={PAL.primaryTint} stroke="#1d5bbf44" strokeWidth={1.1} />
        <text x={375} y={66} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={PAL.primary}>
          Estátor: chapa laminada
        </text>
        <text x={375} y={88} textAnchor="middle" fontSize={11} fill={PAL.ink}>
          Ve flujo alterno al girar el rotor.
        </text>
        <text x={375} y={108} textAnchor="middle" fontSize={11} fill={PAL.primaryDark}>
          Frena corrientes de Foucault.
        </text>

        <g opacity={0.22 + 0.78 * rotorAlpha}>
          <rect x={286} y={158} width={178} height={110} rx={12} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1.1} />
          <text x={375} y={184} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={PAL.ink}>
            Rotor: acero macizo
          </text>
          <text x={375} y={206} textAnchor="middle" fontSize={11} fill={PAL.muted}>
            Gira con el campo: flujo CC.
          </text>
          <text x={375} y={226} textAnchor="middle" fontSize={11} fill={PAL.secondary}>
            Forjado de una pieza para
          </text>
          <text x={375} y={244} textAnchor="middle" fontSize={11} fill={PAL.secondary}>
            resistir 3 000 r/min.
          </text>
        </g>
      </svg>
    );
  }

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Comparación de tamaño entre un alternador hidráulico lento y un turboalternador rápido para la misma potencia"
    >
      <rect x={16} y={16} width={216} height={232} rx={12} fill={PAL.cardBg} stroke={PAL.primary} strokeWidth={1.4} />
      <text x={124} y={38} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={PAL.primary}>
        Hidráulico (misma P)
      </text>
      <circle cx={124} cy={128} r={74} fill={PAL.steelLight} stroke={PAL.primary} strokeWidth={2} />
      <SalientRotor cx={124} cy={128} r={62} poles={16} />
      <text x={124} y={224} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PAL.ink} style={{ fontVariantNumeric: "tabular-nums" }}>
        375 r/min → par M alto (× 8)
      </text>
      <text x={124} y={240} textAnchor="middle" fontSize={10.5} fill={PAL.muted}>
        {hsub("mayor volumen D²L")}
      </text>

      <rect x={248} y={16} width={216} height={232} rx={12} fill={PAL.cardBg} stroke={PAL.secondary} strokeWidth={1.4} />
      <text x={356} y={38} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={PAL.secondary}>
        Turboalternador (misma P)
      </text>
      <circle cx={356} cy={128} r={38} fill={PAL.steelLight} stroke={PAL.secondary} strokeWidth={2} />
      <CylindricalRotor cx={356} cy={128} r={28} />
      <text x={356} y={224} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PAL.ink} style={{ fontVariantNumeric: "tabular-nums" }}>
        3 000 r/min → par M menor
      </text>
      <text x={356} y={240} textAnchor="middle" fontSize={10.5} fill={PAL.muted}>
        compacto en diámetro
      </text>

      <rect x={16} y={262} width={448} height={40} rx={10} fill={PAL.primaryTint} stroke="#1d5bbf44" strokeWidth={1} />
      <text x={240} y={286} textAnchor="middle" fontSize={12} fontWeight={700} fill={PAL.primaryDark}>
        P = M · ω  ⇒  baja velocidad ω exige gran par M y rotor más voluminoso
      </text>
    </svg>
  );
}

const WAVE_BELL = pathOf(Array.from({ length: 61 }, (_, k) => k / 60).map((t) => ({ x: 42 + t * 238, y: 128 - 48 * Math.sin(t * Math.PI) })));
const WAVE_STAIRS = pathOf(
  Array.from({ length: 13 }, (_, k) => k).flatMap((k) => {
    const level = Math.round(Math.sin(((k + 0.5) / 12) * Math.PI) * 4) / 4;
    return [
      { x: 42 + (k / 12) * 238, y: 274 - 48 * level },
      { x: 42 + ((k + 1) / 12) * 238, y: 274 - 48 * level },
    ];
  }),
);
const WAVE_REF_SINE = pathOf(
  Array.from({ length: 61 }, (_, k) => k / 60).map((t) => ({ x: 42 + t * 238, y: 274 - 48 * Math.sin(t * Math.PI) })),
);

export function WaveformShapingFigure({ beat }: { beat: number }) {
  const distAlpha = useTween(beat >= 1 ? 1 : 0, beat, 360);

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Inducción senoidal mediante zapata perfilada en polos salientes y devanado distribuido en rotor cilíndrico"
    >
      {/* Panel superior: Polos salientes */}
      <rect x={16} y={14} width={448} height={138} rx={12} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <path d="M42,50 Q161,72 280,50 L280,32 L42,32 Z" fill={PAL.steelMid} stroke={PAL.steelStroke} strokeWidth={1.3} />
      <line x1={42} y1={128} x2={280} y2={128} stroke={PAL.muted} strokeWidth={1} />
      <path d={WAVE_BELL} fill="none" stroke={PAL.primary} strokeWidth={2.8} />
      <text x={300} y={48} fontSize={12} fontWeight={700} fill={PAL.primary}>
        Polos salientes
      </text>
      <text x={300} y={68} fontSize={11} fill={PAL.ink}>
        Zapata perfilada:
      </text>
      <text x={300} y={85} fontSize={10.5} fill={PAL.muted}>
        entrehierro estrecho en el centro
      </text>
      <text x={300} y={102} fontSize={10.5} fill={PAL.muted}>
        y más ancho hacia los bordes.
      </text>
      <text x={300} y={124} fontSize={11} fontWeight={700} fill={PAL.nominal}>
        → B(θ) casi senoidal
      </text>

      {/* Panel inferior: Rotor cilíndrico */}
      <g opacity={0.2 + 0.8 * distAlpha}>
        <rect x={16} y={166} width={448} height={138} rx={12} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
        <rect x={42} y={182} width={238} height={16} rx={3} fill={PAL.steelMid} stroke={PAL.steelStroke} strokeWidth={1.2} />
        {Array.from({ length: 10 }, (_, k) => (
          <rect key={k} x={q(52 + k * 23)} y={186} width={7} height={11} rx={1} fill={PAL.secondary} />
        ))}
        <line x1={42} y1={274} x2={280} y2={274} stroke={PAL.muted} strokeWidth={1} />
        <path d={WAVE_REF_SINE} fill="none" stroke={PAL.muted} strokeWidth={1.3} strokeDasharray="4 4" />
        <path d={WAVE_STAIRS} fill="none" stroke={PAL.secondary} strokeWidth={2.6} />
        <text x={300} y={200} fontSize={12} fontWeight={700} fill={PAL.secondary}>
          Rotor cilíndrico
        </text>
        <text x={300} y={220} fontSize={11} fill={PAL.ink}>
          Entrehierro uniforme:
        </text>
        <text x={300} y={237} fontSize={10.5} fill={PAL.muted}>
          devanado repartido en ranuras
        </text>
        <text x={300} y={254} fontSize={10.5} fill={PAL.muted}>
          y paso acortado en estátor.
        </text>
        <text x={300} y={276} fontSize={11} fontWeight={700} fill={PAL.secondary}>
          → onda escalonada suave
        </text>
      </g>
    </svg>
  );
}

const swingPath = (damp: number) =>
  pathOf(
    Array.from({ length: 121 }, (_, k) => k / 120).map((t) => ({
      x: 244 + t * 204,
      y: 162 - 58 * Math.exp(-damp * t) * Math.cos(t * 6 * Math.PI),
    })),
  );
const SWING_UNDAMPED = swingPath(0.35);
const SWING_DAMPED = swingPath(3.4);

export function DamperWindingFigure({ beat }: { beat: number }) {
  const dampAlpha = useTween(beat >= 1 ? 1 : 0, beat, 380);

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Zapata con barras amortiguadoras y amortiguamiento de las oscilaciones pendulares del ángulo de carga"
    >
      {/* Tarjeta izquierda: zapata y jaula */}
      <rect x={16} y={18} width={196} height={284} rx={12} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={114} y={42} textAnchor="middle" fontSize={12} fontWeight={700} fill={PAL.ink}>
        Zapata amortiguadora
      </text>
      <path d="M36,112 Q114,80 192,112 L174,194 L54,194 Z" fill={PAL.steelMid} stroke={PAL.steelStroke} strokeWidth={1.4} />
      <path d="M44,114 Q114,86 184,114" fill="none" stroke={PAL.flux} strokeWidth={2.5} opacity={0.45 + 0.55 * dampAlpha} />
      {[0, 1, 2, 3, 4].map((k) => (
        <circle
          key={k}
          cx={62 + k * 26}
          cy={q(110 - 11 * Math.sin(((k + 0.5) / 5) * Math.PI))}
          r={6}
          fill={beat >= 1 ? PAL.fluxBright : "#ffffff"}
          stroke={PAL.flux}
          strokeWidth={1.6}
        />
      ))}
      <text x={114} y={222} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.flux}>
        barras de cobre en jaula
      </text>
      <rect x={30} y={238} width={168} height={48} rx={8} fill="#ffffff" stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={114} y={258} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={PAL.ink}>
        {beat >= 1 ? "Δω ≠ 0 → induce par freno" : "En sincronismo: I = 0"}
      </text>
      <text x={114} y={275} textAnchor="middle" fontSize={10} fill={PAL.muted}>
        {beat >= 1 ? "También arranca motores" : "No corta flujo en régimen"}
      </text>

      {/* Tarjeta derecha: oscilación delta(t) */}
      <rect x={224} y={18} width={240} height={284} rx={12} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={344} y={42} textAnchor="middle" fontSize={12} fontWeight={700} fill={PAL.ink}>
        Oscilación pendular δ(t)
      </text>

      <line x1={244} y1={162} x2={450} y2={162} stroke={PAL.muted} strokeWidth={1.2} strokeDasharray="4 3" />
      <line x1={244} y1={72} x2={244} y2={236} stroke={PAL.ink} strokeWidth={1.2} />
      <text x={252} y={82} fontSize={11} fontWeight={700} fill={PAL.ink}>
        δ
      </text>
      <text x={448} y={228} textAnchor="end" fontSize={11} fontWeight={600} fill={PAL.muted}>
        tiempo t
      </text>

      <path d={SWING_UNDAMPED} fill="none" stroke={PAL.muted} strokeWidth={2} strokeDasharray="5 4" />
      {dampAlpha > 0.02 && (
        <path d={SWING_DAMPED} fill="none" stroke={PAL.primary} strokeWidth={2.8} opacity={dampAlpha} />
      )}

      {/* Leyenda inferior derecha */}
      <line x1={246} y1={260} x2={274} y2={260} stroke={PAL.muted} strokeWidth={2} strokeDasharray="5 4" />
      <text x={282} y={264} fontSize={11} fill={PAL.muted}>
        sin amortiguador
      </text>
      <line x1={246} y1={282} x2={274} y2={282} stroke={PAL.primary} strokeWidth={2.8} opacity={0.3 + 0.7 * dampAlpha} />
      <text x={282} y={286} fontSize={11} fontWeight={700} fill={beat >= 1 ? PAL.primary : PAL.muted}>
        con devanado amortiguador
      </text>
    </svg>
  );
}

const VAC_CURVE = (i: number) => 1.35 * Math.tanh(i / 1.1);
const POTIER = { a: 0.55, b: 0.18 };
const REACT_CURVE = (i: number) => VAC_CURVE(i - POTIER.a) - POTIER.b;
const gx6 = (i: number) => q(62 + i * 144);
const gy6 = (v: number) => q(264 - v * 162);
const sample6 = (fn: (i: number) => number, from: number, to: number) =>
  pathOf(Array.from({ length: 61 }, (_, k) => from + ((to - from) * k) / 60).map((i) => ({ x: gx6(i), y: gy6(fn(i)) })));

export function OcScCurvesFigure({ beat }: { beat: number }) {
  const scAlpha = useTween(beat >= 1 ? 1 : 0, beat, 380);
  const ieTest = 1.0;

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Característica de vacío y característica de cortocircuito frente a la corriente de excitación"
    >
      {/* Rejilla */}
      <g stroke="#eef2f7" strokeWidth={1}>
        {[0.5, 1, 1.5, 2, 2.5].map((i) => (
          <line key={`gx-${i}`} x1={gx6(i)} y1={32} x2={gx6(i)} y2={264} />
        ))}
        {[0.5, 1.0, 1.35].map((v) => (
          <line key={`gy-${v}`} x1={62} y1={gy6(v)} x2={446} y2={gy6(v)} />
        ))}
      </g>

      {/* Ejes */}
      <line x1={62} y1={264} x2={450} y2={264} stroke={PAL.ink} strokeWidth={1.4} />
      <line x1={62} y1={264} x2={62} y2={28} stroke={PAL.ink} strokeWidth={1.4} />
      <text x={448} y={292} textAnchor="end" fontSize={11.5} fontWeight={600} fill={PAL.ink}>
        {hsub("corriente de excitación I_e")}
      </text>
      <text x={70} y={36} fontSize={11.5} fontWeight={700} fill={PAL.ink}>
        {hsub("E₀, I_cc (p.u.)")}
      </text>

      {/* Línea del entrehierro (pendiente inicial sin saturar) */}
      <line
        x1={gx6(0)}
        y1={gy6(0)}
        x2={gx6(1.3)}
        y2={gy6(1.3 * (1.35 / 1.1))}
        stroke={PAL.primary}
        strokeWidth={1.4}
        strokeDasharray="4 4"
        opacity={0.75}
      />
      <text x={gx6(1.22)} y={gy6(1.38)} fontSize={10.5} fontWeight={600} fill={PAL.primary} textAnchor="end">
        recta del entrehierro
      </text>

      {/* Curva de vacío */}
      <path d={sample6(VAC_CURVE, 0, 2.6)} fill="none" stroke={PAL.primary} strokeWidth={3} />
      <text x={gx6(1.75)} y={gy6(VAC_CURVE(1.75)) - 12} textAnchor="middle" fontSize={12} fontWeight={700} fill={PAL.primary}>
        {hsub("vacío: E₀(I_e)")}
      </text>

      {/* Recta de cortocircuito y cociente Xs */}
      {scAlpha > 0.02 && (
        <g opacity={scAlpha}>
          <line x1={gx6(ieTest)} y1={gy6(0)} x2={gx6(ieTest)} y2={gy6(VAC_CURVE(ieTest))} stroke={PAL.muted} strokeDasharray="3 3" strokeWidth={1.2} />
          <line x1={gx6(0)} y1={gy6(0)} x2={gx6(2.55)} y2={gy6(0.58 * 2.55)} stroke={PAL.secondary} strokeWidth={2.8} />
          <circle cx={gx6(ieTest)} cy={gy6(VAC_CURVE(ieTest))} r={4} fill={PAL.primary} />
          <circle cx={gx6(ieTest)} cy={gy6(0.58 * ieTest)} r={4} fill={PAL.secondary} />
          <text x={gx6(1.85) + 12} y={gy6(0.58 * 1.85) + 22} textAnchor="start" fontSize={12} fontWeight={700} fill={PAL.secondary}>
            {hsub("cortocircuito: I_cc(I_e)")}
          </text>

          <rect x={256} y={202} width={196} height={48} rx={10} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
          <text x={354} y={222} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PAL.ink}>
            {hsub("X_s = E₀(I_e) / I_cc(I_e)")}
          </text>
          <text x={354} y={240} textAnchor="middle" fontSize={10.5} fill={PAL.muted}>
            {hsub("I_cc no satura (flujo neto bajo)")}
          </text>
        </g>
      )}
    </svg>
  );
}

export function PotierTriangleFigure({ beat }: { beat: number }) {
  const potAlpha = useTween(beat >= 1 ? 1 : 0, beat, 380);
  const p = { i: 2.08, v: REACT_CURVE(2.08) };
  const pCorner = { i: p.i - POTIER.a, v: p.v };
  const pTop = { i: p.i - POTIER.a, v: p.v + POTIER.b };

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Característica de vacío, característica reactiva a corriente nominal y triángulo de Potier"
    >
      <g stroke="#eef2f7" strokeWidth={1}>
        {[0.5, 1, 1.5, 2, 2.5].map((i) => (
          <line key={`gx-${i}`} x1={gx6(i)} y1={32} x2={gx6(i)} y2={264} />
        ))}
        {[0.5, 1.0, 1.35].map((v) => (
          <line key={`gy-${v}`} x1={62} y1={gy6(v)} x2={446} y2={gy6(v)} />
        ))}
      </g>

      <line x1={62} y1={264} x2={450} y2={264} stroke={PAL.ink} strokeWidth={1.4} />
      <line x1={62} y1={264} x2={62} y2={28} stroke={PAL.ink} strokeWidth={1.4} />
      <text x={448} y={292} textAnchor="end" fontSize={11.5} fontWeight={600} fill={PAL.ink}>
        {hsub("corriente de excitación I_e")}
      </text>
      <text x={70} y={36} fontSize={11.5} fontWeight={700} fill={PAL.ink}>
        {hsub("tensión U, E₀ (p.u.)")}
      </text>

      {/* Curva de vacío */}
      <path d={sample6(VAC_CURVE, 0, 2.6)} fill="none" stroke={PAL.primary} strokeWidth={2.4} strokeDasharray="6 4" />
      <text x={gx6(0.68) - 8} y={gy6(VAC_CURVE(0.68)) - 8} textAnchor="end" fontSize={11.5} fontWeight={700} fill={PAL.primary}>
        vacío
      </text>

      {/* Característica reactiva */}
      <path d={sample6(REACT_CURVE, 0.72, 2.6)} fill="none" stroke={PAL.secondary} strokeWidth={3} />
      <text x={gx6(1.22)} y={gy6(REACT_CURVE(1.22)) + 16} fontSize={11.5} fontWeight={700} fill={PAL.secondary}>
        {hsub("reactiva (I_n ind.)")}
      </text>

      {/* Triángulo de Potier */}
      {potAlpha > 0.02 && (
        <g opacity={potAlpha}>
          <path
            d={pathOf([
              { x: gx6(p.i), y: gy6(p.v) },
              { x: gx6(pCorner.i), y: gy6(pCorner.v) },
              { x: gx6(pTop.i), y: gy6(pTop.v) },
              { x: gx6(p.i), y: gy6(p.v) },
            ])}
            fill={PAL.nominalTint}
            fillOpacity={0.85}
            stroke={PAL.nominal}
            strokeWidth={2}
          />
          <circle cx={gx6(p.i)} cy={gy6(p.v)} r={3.8} fill={PAL.secondary} />
          <circle cx={gx6(pTop.i)} cy={gy6(pTop.v)} r={3.8} fill={PAL.primary} />
          <text
            x={gx6(pCorner.i) - 6}
            y={q((gy6(pCorner.v) + gy6(pTop.v)) / 2 + 4)}
            textAnchor="end"
            fontSize={11.5}
            fontWeight={700}
            fill={PAL.nominal}
          >
            {hsub("X_σ·I")}
          </text>

          <rect x={238} y={196} width={224} height={56} rx={10} fill={PAL.cardBg} stroke={PAL.nominal} strokeOpacity={0.5} strokeWidth={1.1} />
          <text x={350} y={217} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PAL.nominal}>
            Triángulo de Potier
          </text>
          <text x={350} y={235} textAnchor="middle" fontSize={10.5} fill={PAL.ink}>
            {hsub("vertical: X_σ·I; horizontal: reacción inducido")}
          </text>
        </g>
      )}
    </svg>
  );
}
