"use client";

import { useTween } from "../tween";
import { plainRelation } from "../format";
import { Toggle, q } from "./dibujo";
import { T630, windingCurrent, windingVoltage, type Conn } from "./transformador";
import { IecResistor, PAL, Terminal, VecArrow } from "./tema1-primitivas";

import { hsub } from "../svg-sub";
/** Ilustraciones técnicas para «Trifásicos: conexiones y cortocircuito» (me1-06). */

function Winding({ x1, y1, x2, y2, color }: { x1: number; y1: number; x2: number; y2: number; color: string }) {
  const mx = q((x1 + x2) / 2);
  const my = q((y1 + y2) / 2);
  const a = q((Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI);
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={1.8} />
      <rect
        x={q(mx - 18)}
        y={q(my - 6.5)}
        width={36}
        height={13}
        rx={4}
        fill="#ffffff"
        stroke={color}
        strokeWidth={2}
        transform={`rotate(${a} ${mx} ${my})`}
      />
    </g>
  );
}

/** Estrella o triángulo centrado en (cx, cy), con los bornes de línea arriba y laterales. */
export function Connection({
  cx,
  cy,
  kind,
  color,
  neutral = false,
}: {
  cx: number;
  cy: number;
  kind: Conn;
  color: string;
  neutral?: boolean;
}) {
  const R = 50;
  const pts = [-90, 30, 150].map(
    (d) => [q(cx + R * Math.cos((d * Math.PI) / 180)), q(cy + R * Math.sin((d * Math.PI) / 180))] as const,
  );
  return (
    <g>
      {kind === "Y"
        ? pts.map(([x, y], k) => <Winding key={k} x1={cx} y1={cy} x2={x} y2={y} color={color} />)
        : pts.map(([x, y], k) => {
            const [x2, y2] = pts[(k + 1) % 3]!;
            return <Winding key={k} x1={x} y1={y} x2={x2} y2={y2} color={color} />;
          })}
      {pts.map(([x, y], k) => (
        <circle key={k} cx={x} cy={y} r={4.2} fill="#ffffff" stroke={color} strokeWidth={2} />
      ))}
      {kind === "Y" && neutral && (
        <g>
          <circle cx={cx} cy={cy} r={4} fill={PAL.ink} />
          <line x1={cx} y1={cy} x2={cx} y2={cy + 62} stroke={PAL.ink} strokeWidth={1.5} strokeDasharray="4 3" />
          <text x={cx + 8} y={cy + 58} fontSize={11.5} fontWeight={700} fill={PAL.ink}>
            N
          </text>
        </g>
      )}
    </g>
  );
}

// ── 1. Hoja 1 · Estrella vs. Triángulo ───────────────────────────────────

export function StarDeltaFigure({ beat }: { beat: number }) {
  const deltaAlpha = useTween(beat >= 1 ? 1 : 0, beat, 380);

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Conexión en estrella y conexión en triángulo"
    >
      {/* Tarjeta izquierda: Estrella */}
      <rect x={14} y={14} width={218} height={292} rx={12} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={123} y={38} textAnchor="middle" fontSize={13} fontWeight={700} fill={PAL.primary}>
        Estrella (Y, y)
      </text>
      <Connection cx={123} cy={138} kind="Y" color={PAL.primary} neutral />
      <text x={123} y={76} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={PAL.muted}>
        L1
      </text>
      <text x={180} y={170} fontSize={10.5} fontWeight={600} fill={PAL.muted}>
        L2
      </text>
      <text x={66} y={170} textAnchor="end" fontSize={10.5} fontWeight={600} fill={PAL.muted}>
        L3
      </text>
      <rect x={30} y={230} width={186} height={62} rx={8} fill="#ffffff" stroke="#1d5bbf33" strokeWidth={1} />
      <text x={123} y={252} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PAL.primary}>
        {hsub("U_bob = U_L / √3")}
      </text>
      <text x={123} y={270} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PAL.ink}>
        {hsub("I_bob = I_L")}
      </text>
      <text x={123} y={285} textAnchor="middle" fontSize={10} fontWeight={600} fill={PAL.nominal}>
        tiene neutro accesible
      </text>

      {/* Tarjeta derecha: Triángulo (Paso 2) */}
      <g opacity={0.28 + 0.72 * deltaAlpha}>
        <rect x={248} y={14} width={218} height={292} rx={12} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
        <text x={357} y={38} textAnchor="middle" fontSize={13} fontWeight={700} fill={PAL.secondary}>
          Triángulo (D, d)
        </text>
        <Connection cx={357} cy={146} kind="D" color={PAL.secondary} />
        <text x={357} y={84} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={PAL.muted}>
          L1
        </text>
        <text x={414} y={178} fontSize={10.5} fontWeight={600} fill={PAL.muted}>
          L2
        </text>
        <text x={300} y={178} textAnchor="end" fontSize={10.5} fontWeight={600} fill={PAL.muted}>
          L3
        </text>
        <rect x={264} y={230} width={186} height={62} rx={8} fill="#ffffff" stroke="#7e3fa033" strokeWidth={1} />
        <text x={357} y={252} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PAL.secondary}>
          {hsub("U_bob = U_L")}
        </text>
        <text x={357} y={270} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PAL.ink}>
          {hsub("I_bob = I_L / √3")}
        </text>
        <text x={357} y={285} textAnchor="middle" fontSize={10} fontWeight={600} fill={PAL.muted}>
          sin hilo neutro
        </text>
      </g>
    </svg>
  );
}

// ── 2. Hoja 2 · Cortocircuito en bornes vs. corriente nominal ────────────

export function ShortCircuitBarFigure({ beat }: { beat: number }) {
  const ccAlpha = useTween(beat >= 1 ? 1 : 0, beat, 400);
  const yBase = 266;
  const hNom = 12;
  const hCc = 200;

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Corriente de cortocircuito frente a la nominal"
    >
      {/* Mini-esquema izquierdo: solo limita Zcc */}
      <rect x={16} y={42} width={154} height={224} rx={12} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={93} y={66} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PAL.ink}>
        {hsub("Solo limita Z_cc")}
      </text>
      <g stroke={PAL.ink} strokeWidth={1.7} fill="none">
        <line x1={38} y1={110} x2={132} y2={110} />
        <line x1={38} y1={174} x2={132} y2={174} />
        <polyline points="132,110 150,110 150,174 132,174" stroke={PAL.alert} strokeWidth={2.5} />
      </g>
      <Terminal cx={38} cy={110} color={PAL.primary} />
      <Terminal cx={38} cy={174} color={PAL.primary} />
      <text x={38} y={146} textAnchor="middle" fontSize={12} fontWeight={700} fill={PAL.primary}>
        {hsub("Uₙ")}
      </text>
      <IecResistor cx={86} cy={110} color={PAL.primary} length={34} thickness={12} />
      <text x={86} y={96} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.primary}>
        {hsub("Z_cc")}
      </text>
      <VecArrow x1={54} y1={124} x2={114} y2={124} color={PAL.alert} width={1.8} head={6.5} />
      <text x={84} y={140} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.alert}>
        {hsub("I_cc")}
      </text>
      <text x={93} y={208} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={PAL.muted}>
        {hsub("Con ε_cc = 6 %:")}
      </text>
      <text x={93} y={226} textAnchor="middle" fontSize={12} fontWeight={700} fill={PAL.alert}>
        {hsub("I_cc = Iₙ / 0,06")}
      </text>
      <text x={93} y={244} textAnchor="middle" fontSize={11} fontWeight={600} fill={PAL.alert}>
        {hsub("≈ 16,7 veces Iₙ")}
      </text>

      {/* Comparación de barras a la derecha */}
      <g stroke="#e2e8f0" strokeWidth={0.8}>
        {[5, 10, 15].map((m) => (
          <line key={m} x1={206} y1={q(yBase - m * 12)} x2={458} y2={q(yBase - m * 12)} />
        ))}
      </g>
      <line x1={206} y1={yBase} x2={458} y2={yBase} stroke={PAL.ink} strokeWidth={1.3} />

      {/* Barra nominal */}
      <rect x={242} y={yBase - hNom} width={64} height={hNom} rx={3} fill={PAL.primary} />
      <text x={274} y={yBase - hNom - 8} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PAL.primary}>
        {hsub("1 · Iₙ")}
      </text>
      <text x={274} y={yBase + 20} textAnchor="middle" fontSize={12} fontWeight={700} fill={PAL.primary}>
        Nominal
      </text>

      {/* Barra cortocircuito (Paso 2) */}
      {ccAlpha > 0.02 && (
        <g opacity={ccAlpha}>
          <rect x={356} y={yBase - hCc} width={64} height={hCc} rx={6} fill={PAL.alert} opacity={0.88} />
          <rect x={344} y={32} width={88} height={24} rx={12} fill={PAL.alertTint} stroke={PAL.alert} strokeOpacity={0.45} strokeWidth={1} />
          <text x={388} y={48} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PAL.alert}>
            {hsub("× 16,7 Iₙ")}
          </text>
          <text x={388} y={yBase + 20} textAnchor="middle" fontSize={12} fontWeight={700} fill={PAL.alert}>
            Cortocircuito
          </text>
        </g>
      )}
    </svg>
  );
}

// ── 3. Hoja 4 · Reto interactivo: conectar Dyn ──────────────────────────

const fmt = (v: number, d = 1) => plainRelation(v, d);

export function DynChallengeFigure({
  hv,
  lv,
  i1,
  i2,
  onSetHv,
  onSetLv,
}: {
  hv: Conn;
  lv: Conn;
  i1: number;
  i2: number;
  onSetHv: (c: Conn) => void;
  onSetLv: (c: Conn) => void;
}) {
  const hvOk = hv === "D";
  const lvOk = lv === "Y";

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Reto: conexión de alta y de baja"
    >
      {/* Tarjeta Alta */}
      <rect x={14} y={14} width={218} height={292} rx={12} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={123} y={36} textAnchor="middle" fontSize={13} fontWeight={700} fill={PAL.primary}>
        Alta · 20 kV
      </text>
      <Toggle x={73} y={48} w={44} label="Y" on={hv === "Y"} color={PAL.primary} onPress={() => onSetHv("Y")} />
      <Toggle x={129} y={48} w={44} label="D" on={hv === "D"} color={PAL.primary} onPress={() => onSetHv("D")} />
      <Connection cx={123} cy={156} kind={hv} color={PAL.primary} />
      <rect
        x={28}
        y={242}
        width={190}
        height={50}
        rx={8}
        fill={hvOk ? PAL.nominalTint : PAL.alertTint}
        stroke={hvOk ? PAL.nominal : PAL.alert}
        strokeOpacity={0.4}
        strokeWidth={1}
      />
      <text x={123} y={262} textAnchor="middle" fontSize={12} fontWeight={700} fill={hvOk ? PAL.nominal : PAL.alert}>
        {`Bobina: ${fmt(windingVoltage(T630.u1, hv) / 1000, 2)} kV`}
      </text>
      <text x={123} y={280} textAnchor="middle" fontSize={11} fontWeight={600} fill={PAL.primary}>
        {`${fmt(windingCurrent(i1, hv))} A por bobina`}
      </text>

      {/* Tarjeta Baja */}
      <rect x={248} y={14} width={218} height={292} rx={12} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={357} y={36} textAnchor="middle" fontSize={13} fontWeight={700} fill={PAL.secondary}>
        Baja · 400 V
      </text>
      <Toggle x={307} y={48} w={44} label="y" on={lv === "Y"} color={PAL.secondary} onPress={() => onSetLv("Y")} />
      <Toggle x={363} y={48} w={44} label="d" on={lv === "D"} color={PAL.secondary} onPress={() => onSetLv("D")} />
      <Connection cx={357} cy={152} kind={lv} color={PAL.secondary} neutral />
      <rect
        x={262}
        y={242}
        width={190}
        height={50}
        rx={8}
        fill={lvOk ? PAL.nominalTint : PAL.alertTint}
        stroke={lvOk ? PAL.nominal : PAL.alert}
        strokeOpacity={0.4}
        strokeWidth={1}
      />
      <text x={357} y={262} textAnchor="middle" fontSize={12} fontWeight={700} fill={lvOk ? PAL.nominal : PAL.alert}>
        {lvOk ? "Con neutro: 230 V" : "Sin neutro (solo 400 V)"}
      </text>
      <text x={357} y={280} textAnchor="middle" fontSize={11} fontWeight={600} fill={PAL.secondary}>
        {`${fmt(windingCurrent(i2, lv), 0)} A por bobina`}
      </text>
    </svg>
  );
}
