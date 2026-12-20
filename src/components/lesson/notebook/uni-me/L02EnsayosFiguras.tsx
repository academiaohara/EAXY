"use client";

import { DraggablePoint } from "../primitives";
import { useTween } from "../tween";
import { plainRelation } from "../format";
import { q } from "./dibujo";
import { es, t100In1 } from "./transformador";
import {
  AcSource,
  Ammeter,
  GaugeBar,
  HelicalCoilBack,
  HelicalCoilFront,
  IecInductor,
  IecResistor,
  LaminatedCore,
  PAL,
  Terminal,
  VecArrow,
  Voltmeter,
  Wattmeter,
  useSvgPrefix,
} from "./tema1-primitivas";

import { hsub } from "../svg-sub";
/** Ilustraciones técnicas para «Circuito equivalente y ensayos» (me1-02). */

export const SC_Y0 = 36;
export const SC_Y1 = 216;
export const SC_UMAX = 900;
export const SC_STEP = 15;
export const scUToY = (u: number) => SC_Y1 - (u / SC_UMAX) * (SC_Y1 - SC_Y0);

// ── 1. Hoja 1 · Circuito equivalente aproximado ──────────────────────────

export function EquivalentCircuitFigure({ beat }: { beat: number }) {
  const shuntAlpha = useTween(beat >= 1 ? 1 : 0, beat, 380);
  const seriesAlpha = useTween(beat >= 2 ? 1 : 0, beat, 380);

  const busTop = 88;
  const busBot = 228;

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Circuito equivalente aproximado del transformador reducido al primario"
    >
      {/* Barras principales de primario a secundario reducido */}
      <g stroke={PAL.ink} strokeWidth={1.8} fill="none">
        <line x1={62} y1={busTop} x2={402} y2={busTop} />
        <line x1={62} y1={busBot} x2={402} y2={busBot} />
      </g>
      <Terminal cx={60} cy={busTop} color={PAL.primary} />
      <Terminal cx={60} cy={busBot} color={PAL.primary} />
      <Terminal cx={404} cy={busTop} color={PAL.secondary} />
      <Terminal cx={404} cy={busBot} color={PAL.secondary} />

      {/* Tensiones de entrada y salida reducida */}
      <VecArrow x1={38} y1={busBot - 16} x2={38} y2={busTop + 16} color={PAL.primary} width={1.6} head={7} />
      <text x={24} y={163} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={PAL.primary}>
        U<tspan baselineShift="sub" fontSize="0.72em">1</tspan>
      </text>

      <VecArrow x1={426} y1={busBot - 16} x2={426} y2={busTop + 16} color={PAL.secondary} width={1.6} head={7} />
      <text x={450} y={154} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={PAL.secondary}>
        U′<tspan baselineShift="sub" fontSize="0.72em">2</tspan>
      </text>
      <text x={450} y={171} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={PAL.muted}>
        {hsub("(= rₜ·U₂)")}
      </text>

      {/* Corriente I₁ */}
      <VecArrow x1={68} y1={74} x2={96} y2={74} color={PAL.primary} width={1.6} head={6.5} />
      <text x={82} y={66} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PAL.primary}>
        {hsub("I₁")}
      </text>

      {/* Rama de vacío en paralelo (Paso 2) */}
      {shuntAlpha > 0.02 && (
        <g opacity={shuntAlpha}>
          <rect
            x={98}
            y={104}
            width={126}
            height={108}
            rx={10}
            fill={PAL.fluxTint}
            stroke="#f59e0b55"
            strokeWidth={1.1}
          />
          <text x={161} y={248} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.flux}>
            Rama de vacío (hierro)
          </text>

          <g stroke={PAL.flux} strokeWidth={1.7} fill="none">
            <line x1={130} y1={busTop} x2={130} y2={141} />
            <line x1={130} y1={175} x2={130} y2={busBot} />
            <line x1={190} y1={busTop} x2={190} y2={138} />
            <line x1={190} y1={178} x2={190} y2={busBot} />
          </g>
          <circle cx={130} cy={busTop} r={3} fill={PAL.ink} />
          <circle cx={130} cy={busBot} r={3} fill={PAL.ink} />
          <circle cx={190} cy={busTop} r={3} fill={PAL.ink} />
          <circle cx={190} cy={busBot} r={3} fill={PAL.ink} />

          <IecResistor cx={130} cy={158} color={PAL.flux} vertical />
          <text x={115} y={162} textAnchor="end" fontSize={11.5} fontWeight={700} fill={PAL.flux}>
            R<tspan baselineShift="sub" fontSize="0.72em">Fe</tspan>
          </text>
          <IecInductor cx={190} cy={158} color={PAL.flux} vertical />
          <text x={204} y={162} fontSize={11.5} fontWeight={700} fill={PAL.flux}>
            X<tspan baselineShift="sub" fontSize="0.72em">μ</tspan>
          </text>

          <VecArrow x1={116} y1={96} x2={116} y2={118} color={PAL.flux} width={1.5} head={6} />
          <text x={108} y={114} textAnchor="end" fontSize={11} fontWeight={700} fill={PAL.flux}>
            {hsub("I₀")}
          </text>
        </g>
      )}

      {/* Rama serie en el hilo superior (Paso 3) */}
      {seriesAlpha > 0.02 && (
        <g opacity={seriesAlpha}>
          <rect
            x={242}
            y={56}
            width={142}
            height={54}
            rx={10}
            fill={PAL.primaryTint}
            stroke="#1d5bbf44"
            strokeWidth={1.1}
          />
          <text x={313} y={46} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.primary}>
            Rama serie (cobre y dispersión)
          </text>
          <line x1={250} y1={busTop} x2={376} y2={busTop} stroke={PAL.primaryTint} strokeWidth={10} />
          <g stroke={PAL.primary} strokeWidth={1.8} fill="none">
            <line x1={242} y1={busTop} x2={263} y2={busTop} />
            <line x1={297} y1={busTop} x2={326} y2={busTop} />
            <line x1={366} y1={busTop} x2={384} y2={busTop} />
          </g>
          <IecResistor cx={280} cy={busTop} color={PAL.primary} />
          <text x={280} y={76} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PAL.primary}>
            R<tspan baselineShift="sub" fontSize="0.72em">cc</tspan>
          </text>
          <IecInductor cx={346} cy={busTop} color={PAL.primary} />
          <text x={346} y={76} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PAL.primary}>
            X<tspan baselineShift="sub" fontSize="0.72em">cc</tspan>
          </text>

          <VecArrow x1={374} y1={72} x2={398} y2={72} color={PAL.secondary} width={1.6} head={6.5} />
          <text x={386} y={64} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PAL.secondary}>
            {hsub("I′₂")}
          </text>
        </g>
      )}

      {/* Pastilla resumen inferior */}
      <rect x={80} y={278} width={320} height={26} rx={13} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={240} y={295} textAnchor="middle" fontSize={11} fontWeight={600} fill={PAL.ink}>
        {hsub(beat === 0
          ? "Transformador ideal reducido: unión directa (U′₂ = rₜ·U₂)"
          : beat === 1
            ? "Rama de vacío en paralelo: pérdidas del hierro y magnetización"
            : "Circuito aproximado: separa el ensayo de vacío del de cortocircuito")}
      </text>
    </svg>
  );
}

// ── 2. Hoja 2 · Montaje de los dos ensayos ───────────────────────────────

export function TestsSetupFigure({ beat }: { beat: number }) {
  const isSc = beat >= 1;
  const busTop = 94;
  const busBot = 226;

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Montajes de los ensayos de vacío y de cortocircuito"
    >
      {/* Cabecera de estado del ensayo */}
      <rect
        x={44}
        y={14}
        width={392}
        height={26}
        rx={13}
        fill={isSc ? PAL.alertTint : PAL.fluxTint}
        stroke={isSc ? PAL.alert : PAL.flux}
        strokeOpacity={0.4}
        strokeWidth={1}
      />
      <text x={240} y={31} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={isSc ? PAL.alert : PAL.flux}>
        {hsub(isSc
          ? "Ensayo de cortocircuito; tensión baja U_cc (circula I₁ₙ)"
          : "Ensayo de vacío; tensión nominal U₁ₙ (secundario abierto)")}
      </text>

      {/* Fuente y aparatos de medida a la izquierda */}
      <g stroke={PAL.ink} strokeWidth={1.7} fill="none">
        <polyline points={`38,145 38,${busTop} 150,${busTop}`} />
        <polyline points={`38,175 38,${busBot} 150,${busBot}`} />
        <line x1={128} y1={busTop} x2={128} y2={busBot} />
      </g>
      <AcSource cx={38} cy={160} r={14} color={isSc ? PAL.alert : PAL.primary} />
      <Ammeter cx={66} cy={busTop} r={12} color={PAL.primary} />
      <Wattmeter cx={100} cy={busTop} r={12} color={PAL.flux} />
      <Voltmeter cx={128} cy={160} r={12} color={PAL.secondary} />

      {/* Bus principal del circuito equivalente */}
      <g stroke={PAL.ink} strokeWidth={1.7} fill="none">
        <line x1={150} y1={busTop} x2={252} y2={busTop} />
        <line x1={150} y1={busBot} x2={394} y2={busBot} />
      </g>

      {/* Rama paralelo (hierro) */}
      <g opacity={isSc ? 0.25 : 1}>
        <rect
          x={152}
          y={112}
          width={98}
          height={98}
          rx={8}
          fill={isSc ? "none" : PAL.fluxTint}
          stroke={isSc ? "#cbd5e1" : "#f59e0b66"}
          strokeWidth={1}
          strokeDasharray={isSc ? "3 3" : undefined}
        />
        <g stroke={PAL.flux} strokeWidth={1.6} fill="none">
          <line x1={178} y1={busTop} x2={178} y2={144} />
          <line x1={178} y1={176} x2={178} y2={busBot} />
          <line x1={226} y1={busTop} x2={226} y2={141} />
          <line x1={226} y1={179} x2={226} y2={busBot} />
        </g>
        <IecResistor cx={178} cy={160} color={PAL.flux} vertical length={30} thickness={11} />
        <IecInductor cx={226} cy={160} color={PAL.flux} vertical length={36} />
        <text x={165} y={164} textAnchor="end" fontSize={10.5} fontWeight={700} fill={PAL.flux}>
          R<tspan baselineShift="sub" fontSize="0.72em">Fe</tspan>
        </text>
        <text x={238} y={164} fontSize={10.5} fontWeight={700} fill={PAL.flux}>
          X<tspan baselineShift="sub" fontSize="0.72em">μ</tspan>
        </text>
      </g>
      {isSc && (
        <text x={202} y={244} textAnchor="middle" fontSize={10} fontWeight={600} fill={PAL.muted}>
          {hsub("Φ pequeño (P_Fe ≈ 0)")}
        </text>
      )}

      {/* Rama serie (cobre y dispersión) */}
      <g opacity={isSc ? 1 : 0.25}>
        <rect
          x={258}
          y={66}
          width={126}
          height={52}
          rx={8}
          fill={isSc ? PAL.primaryTint : "none"}
          stroke={isSc ? "#1d5bbf55" : "#cbd5e1"}
          strokeWidth={1}
          strokeDasharray={isSc ? undefined : "3 3"}
        />
        <g stroke={PAL.primary} strokeWidth={1.7} fill="none">
          <line x1={252} y1={busTop} x2={274} y2={busTop} />
          <line x1={304} y1={busTop} x2={328} y2={busTop} />
          <line x1={366} y1={busTop} x2={394} y2={busTop} />
        </g>
        <IecResistor cx={289} cy={busTop} color={PAL.primary} length={30} thickness={11} />
        <IecInductor cx={347} cy={busTop} color={PAL.primary} length={36} />
        <text x={289} y={81} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={PAL.primary}>
          R<tspan baselineShift="sub" fontSize="0.72em">cc</tspan>
        </text>
        <text x={347} y={81} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={PAL.primary}>
          X<tspan baselineShift="sub" fontSize="0.72em">cc</tspan>
        </text>
      </g>

      {/* Salida: abierta en vacío, puenteada en corto */}
      <Terminal cx={396} cy={busTop} color={isSc ? PAL.alert : PAL.muted} />
      <Terminal cx={396} cy={busBot} color={isSc ? PAL.alert : PAL.muted} />
      {isSc ? (
        <g>
          <polyline
            points={`396,${busTop} 430,${busTop} 430,${busBot} 396,${busBot}`}
            fill="none"
            stroke={PAL.alert}
            strokeWidth={2.8}
            strokeLinejoin="round"
          />
          <rect x={408} y={146} width={38} height={24} rx={6} fill={PAL.alertTint} stroke={PAL.alert} strokeWidth={1} />
          <text x={427} y={162} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.alert}>
            cc
          </text>
        </g>
      ) : (
        <g>
          <text x={432} y={154} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.muted}>
            abierto
          </text>
          <text x={432} y={170} textAnchor="middle" fontSize={11} fontWeight={600} fill={PAL.muted}>
            {hsub("I′₂ = 0")}
          </text>
        </g>
      )}

      {/* Tarjeta resumen inferior */}
      <rect x={44} y={268} width={392} height={34} rx={10} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={240} y={289} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={isSc ? PAL.alert : PAL.flux}>
        {hsub(isSc
          ? "El vatímetro mide P_cc ≈ P_Cu (cobre a corriente nominal)"
          : "El vatímetro mide P₀ ≈ P_Fe (pérdidas en el hierro)")}
      </text>
    </svg>
  );
}

// ── 3. Hoja 4 · Reto interactivo del ensayo de cortocircuito ─────────────

export function ShortCircuitChallengeFigure({
  u,
  i,
  over,
  solved,
  onChangeU,
}: {
  u: number;
  i: number;
  over: boolean;
  solved: boolean;
  onChangeU: (nextU: number) => void;
}) {
  const idPrefix = useSvgPrefix();
  const brushY = q(scUToY(u));
  const meterColor = over ? PAL.alert : solved ? PAL.nominal : PAL.primary;

  const core = { x: 288, y: 88, w: 96, h: 112, t: 18, dx: 5, dy: -4 };

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Reto: regulador, amperímetro, voltímetro y transformador en cortocircuito"
    >
      {/* Cabecera del regulador */}
      <text x={58} y={24} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PAL.ink}>
        Regulador
      </text>
      <text x={34} y={42} textAnchor="end" fontSize={9.5} fill={PAL.muted}>
        900 V
      </text>
      <text x={34} y={219} textAnchor="end" fontSize={9.5} fill={PAL.muted}>
        0 V
      </text>

      {/* Cuerpo del autotransformador regulador */}
      <rect x={40} y={SC_Y0} width={36} height={SC_Y1 - SC_Y0} rx={6} fill={PAL.cardBg} stroke={PAL.steelStroke} strokeWidth={1.3} />
      {Array.from({ length: 18 }, (_, k) => (
        <line
          key={k}
          x1={42}
          x2={74}
          y1={SC_Y0 + 6 + k * 10}
          y2={SC_Y0 + 6 + k * 10}
          stroke="#cbd5e1"
          strokeWidth={1}
        />
      ))}

      {/* Cableado del circuito de ensayo */}
      <g fill="none" strokeWidth={2} strokeLinejoin="round">
        <polyline points={`76,${brushY} 114,${brushY} 114,58 294,58 294,100`} stroke={PAL.primary} />
        <polyline points={`58,${SC_Y1} 58,238 294,238 294,188`} stroke={PAL.ink} />
        <line x1={232} y1={58} x2={232} y2={238} stroke={PAL.secondary} strokeWidth={1.6} />
      </g>
      <circle cx={232} cy={58} r={3} fill={PAL.secondary} />
      <circle cx={232} cy={238} r={3} fill={PAL.secondary} />

      {/* Aparatos de medida */}
      <Ammeter cx={166} cy={58} r={14} color={meterColor} />
      <Voltmeter cx={232} cy={142} r={14} color={PAL.secondary} />

      {/* Tarjetas de lectura en vivo */}
      <rect
        x={110}
        y={10}
        width={112}
        height={28}
        rx={8}
        fill={over ? PAL.alertTint : solved ? PAL.nominalTint : PAL.primaryTint}
        stroke={meterColor}
        strokeOpacity={0.45}
        strokeWidth={1}
      />
      <text
        x={166}
        y={29}
        textAnchor="middle"
        fontSize={12}
        fontWeight={700}
        fill={meterColor}
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        {`I ${plainRelation(i, 2)} A`}
      </text>

      <rect
        x={136}
        y={128}
        width={74}
        height={28}
        rx={8}
        fill={PAL.secondaryTint}
        stroke={PAL.secondary}
        strokeOpacity={0.4}
        strokeWidth={1}
      />
      <text
        x={173}
        y={147}
        textAnchor="middle"
        fontSize={12}
        fontWeight={700}
        fill={PAL.secondary}
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        {`${u} V`}
      </text>

      {/* Transformador con puente de cortocircuito */}
      <HelicalCoilBack cx={299} y0={100} y1={188} turns={6} width={28} darkColor={PAL.primaryDark} />
      <HelicalCoilBack cx={373} y0={108} y1={180} turns={4} width={28} darkColor={PAL.secondaryDark} />
      <LaminatedCore {...core} idPrefix={idPrefix} showLaminations={false} />
      <HelicalCoilFront
        cx={299}
        y0={100}
        y1={188}
        turns={6}
        width={28}
        color={PAL.primary}
        lightColor={PAL.primaryLight}
        darkColor={PAL.primaryDark}
        idPrefix={`${idPrefix}-p`}
      />
      <HelicalCoilFront
        cx={373}
        y0={108}
        y1={180}
        turns={4}
        width={28}
        color={PAL.secondary}
        lightColor={PAL.secondaryLight}
        darkColor={PAL.secondaryDark}
        idPrefix={`${idPrefix}-s`}
      />

      {/* Puente rojo cc en el secundario */}
      <polyline points="387,114 424,114 424,174 387,174" fill="none" stroke={PAL.alert} strokeWidth={2.8} strokeLinejoin="round" />
      <rect x={410} y={132} width={34} height={24} rx={6} fill={PAL.alertTint} stroke={PAL.alert} strokeWidth={1} />
      <text x={427} y={148} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.alert}>
        cc
      </text>
      <text x={304} y={72} textAnchor="start" fontSize={10.5} fontWeight={600} fill={PAL.muted}>
        100 kVA · 10 kV/400 V
      </text>

      {/* Telemetría de corriente frente a I₁ₙ = 10 A */}
      <rect x={16} y={256} width={448} height={48} rx={10} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <GaugeBar
        x={108}
        y={273}
        w={212}
        value={i}
        max={12}
        nominalAt={t100In1}
        color={meterColor}
        label="Corriente"
        text={over ? "Disparo (> 12 A)" : `${es(i, 2)} / 10 A`}
      />

      {/* Escobilla arrastrable */}
      <DraggablePoint
        x={58}
        y={brushY}
        label={`escobilla del regulador: ${u} V`}
        color={PAL.primary}
        step={((SC_Y1 - SC_Y0) / SC_UMAX) * SC_STEP}
        onMove={(_, y) => {
          const raw = ((SC_Y1 - y) / (SC_Y1 - SC_Y0)) * SC_UMAX;
          const nextU = Math.max(0, Math.min(SC_UMAX, Math.round(raw / SC_STEP) * SC_STEP));
          onChangeU(nextU);
        }}
      />
    </svg>
  );
}
