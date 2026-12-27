"use client";

import type { ReactNode } from "react";
import { DraggablePoint } from "../primitives";
import { useTween } from "../tween";
import { plainRelation } from "../format";
import { Toggle, q } from "./dibujo";
import {
  AcSource,
  GaugeBar,
  IecInductor,
  PAL,
  Terminal,
  VecArrow,
} from "./tema1-primitivas";
import { Axes, Stator, curvePath, gn, gx, gy, type Graph } from "./motor";
import { PLine, Phasors, at, type Frame } from "./fasores";
import {
  V51,
  V52,
  V53,
  V54,
  V55,
  V56,
  baseFreq,
  fanTorque,
  field,
  flux,
  uf,
  v51Speed,
  v51Volt,
  v52Current,
  v52Speed,
  v53Ey,
  v53I,
  v53Q,
  v54Fp,
  v54Q1,
  v54Qmax,
  v55Power,
  v55Torque,
  type Conn,
} from "./motores2";
import { es } from "./transformador";

import { hsub } from "../svg-sub";
/** Ilustraciones técnicas y retos manipulables para el Tema 5 (Motores II). */

// ═══════════════════════════════════════════════════════════════════════════
// V01 · Variador de frecuencia con U/f constante
// ═══════════════════════════════════════════════════════════════════════════

export const G_V01: Graph = { x0: 50, x1: 430, y0: 250, y1: 40, nMin: 0, nMax: 1600, mMax: 2 };
const G2_V01: Graph = { x0: 50, x1: 430, y0: 170, y1: 40, nMin: 0, nMax: 1600, mMax: 2 };
const SLIP_V01 = 75;

function VfdGridTicks({ g, ticks = [500, 1000, 1500] }: { g: Graph; ticks?: number[] }) {
  return (
    <>
      <g stroke="#e2e8f0" strokeWidth={0.8}>
        {ticks.map((n) => (
          <line key={`vg-${n}`} x1={gx(g, n)} x2={gx(g, n)} y1={g.y1} y2={g.y0} />
        ))}
      </g>
      {ticks.map((n) => (
        <text
          key={`vt-${n}`}
          x={gx(g, n)}
          y={g.y0 + 17}
          fontSize={10.5}
          fontWeight={600}
          fill={PAL.muted}
          textAnchor="middle"
          style={{ fontVariantNumeric: "tabular-nums" }}
        >
          {hsub(n)}
        </text>
      ))}
    </>
  );
}

function VfdTorqueLine({
  g,
  f,
  color,
  mTop = 2,
  mBottom = 0,
  width = 3,
}: {
  g: Graph;
  f: number;
  color: string;
  mTop?: number;
  mBottom?: number;
  width?: number;
}) {
  const n1 = field(f);
  return (
    <line
      x1={gx(g, n1 - mTop * SLIP_V01)}
      y1={gy(g, mTop)}
      x2={gx(g, n1 - mBottom * SLIP_V01)}
      y2={gy(g, mBottom)}
      stroke={color}
      strokeWidth={width}
      strokeLinecap="round"
    />
  );
}

export function VfFamilyFigure({ beat }: { beat: number }) {
  const parallelAlpha = useTween(beat >= 1 ? 1 : 0, beat, 380);
  const freqs = [
    { f: 20, color: PAL.flux, tint: PAL.fluxTint },
    { f: 35, color: PAL.secondary, tint: PAL.secondaryTint },
  ];

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Característica par–velocidad a varias frecuencias">
      <Axes g={G_V01} yLabel="M/Mn">
        <VfdGridTicks g={G_V01} />
        <VfdTorqueLine g={G_V01} f={50} color={PAL.primary} />
        <rect x={gx(G_V01, 1350) - 24} y={14} width={48} height={20} rx={6} fill={PAL.primaryTint} stroke={PAL.primary} strokeOpacity={0.45} strokeWidth={1} />
        <text x={gx(G_V01, 1350)} y={28} fontSize={11} fontWeight={700} fill={PAL.primary} textAnchor="middle">
          50 Hz
        </text>

        {parallelAlpha > 0.02 && (
          <g opacity={parallelAlpha}>
            <line x1={G_V01.x0} x2={G_V01.x1} y1={gy(G_V01, 1)} y2={gy(G_V01, 1)} stroke={PAL.nominal} strokeWidth={1.4} strokeDasharray="5 4" />
            <rect x={56} y={gy(G_V01, 1) - 24} width={60} height={20} rx={6} fill={PAL.nominalTint} stroke={PAL.nominal} strokeOpacity={0.45} strokeWidth={1} />
            <text x={86} y={gy(G_V01, 1) - 10} fontSize={10.5} fontWeight={700} fill={PAL.nominal} textAnchor="middle">
              {hsub("M = Mₙ")}
            </text>

            {freqs.map(({ f, color, tint }) => {
              const xTop = gx(G_V01, field(f) - 2 * SLIP_V01);
              const xOp = gx(G_V01, field(f) - SLIP_V01);
              return (
                <g key={f}>
                  <VfdTorqueLine g={G_V01} f={f} color={color} />
                  <rect x={xTop - 24} y={14} width={48} height={20} rx={6} fill={tint} stroke={color} strokeOpacity={0.45} strokeWidth={1} />
                  <text x={xTop} y={28} fontSize={11} fontWeight={700} fill={color} textAnchor="middle">
                    {`${f} Hz`}
                  </text>
                  <circle cx={xOp} cy={gy(G_V01, 1)} r={4.5} fill={PAL.nominal} stroke="#ffffff" strokeWidth={1.4} />
                </g>
              );
            })}
            <circle cx={gx(G_V01, 1425)} cy={gy(G_V01, 1)} r={4.5} fill={PAL.nominal} stroke="#ffffff" strokeWidth={1.4} />

            <rect x={52} y={282} width={286} height={24} rx={8} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
            <text x={195} y={298} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={PAL.ink}>
              {hsub("Rectas paralelas; mismo retraso Δn = 75 r/min en Mₙ")}
            </text>
          </g>
        )}
      </Axes>
    </svg>
  );
}

export function StartBrakeVfdFigure({ beat }: { beat: number }) {
  const brakeAlpha = useTween(beat >= 1 ? 1 : 0, beat, 380);
  const yBot = gy(G2_V01, -1.65);

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Arranque a baja frecuencia y frenado al bajar la frecuencia">
      {/* Zona sombreada de frenado regenerativo */}
      <rect x={G2_V01.x0} y={G2_V01.y0} width={G2_V01.x1 - G2_V01.x0} height={yBot - G2_V01.y0} fill={PAL.alertTint} opacity={0.42} />
      <g stroke="#e2e8f0" strokeWidth={0.8}>
        {[-0.5, -1, -1.5].map((m) => (
          <line key={m} x1={G2_V01.x0} x2={G2_V01.x1} y1={gy(G2_V01, m)} y2={gy(G2_V01, m)} />
        ))}
      </g>

      <Axes g={G2_V01} xLabel="" yLabel="M/Mn">
        <VfdGridTicks g={G2_V01} ticks={[500, 1000]} />
        <line x1={G2_V01.x0} x2={G2_V01.x0} y1={G2_V01.y0} y2={yBot} stroke={PAL.ink} strokeWidth={1.3} />
        <text x={464} y={G2_V01.y0 - 8} textAnchor="end" fontSize={11} fontWeight={600} fill={PAL.ink}>
          n (r/min)
        </text>
        <text x={G2_V01.x0 - 8} y={gy(G2_V01, -1) + 4} textAnchor="end" fontSize={10} fontWeight={600} fill={PAL.alert}>
          {hsub("−Mₙ")}
        </text>

        {/* Arranque a 3 Hz */}
        <VfdTorqueLine g={G2_V01} f={3} color={PAL.nominal} mTop={1.2} />
        <rect x={68} y={54} width={174} height={38} rx={8} fill={PAL.nominalTint} stroke={PAL.nominal} strokeOpacity={0.45} strokeWidth={1} />
        <text x={155} y={70} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.nominal}>
          Arranque a 3 Hz
        </text>
        <text x={155} y={85} textAnchor="middle" fontSize={10} fontWeight={600} fill={PAL.ink}>
          {hsub("Mₙ sin pico de corriente")}
        </text>

        {/* Frenado regenerativo 50 -> 45 Hz */}
        {brakeAlpha > 0.02 && (
          <g opacity={brakeAlpha}>
            <VfdTorqueLine g={G2_V01} f={50} color={PAL.primary} mTop={1.2} mBottom={0} />
            <VfdTorqueLine g={G2_V01} f={45} color={PAL.alert} mTop={1.2} mBottom={-1.5} />

            <rect x={392} y={54} width={54} height={20} rx={6} fill={PAL.primaryTint} stroke={PAL.primary} strokeOpacity={0.45} strokeWidth={1} />
            <text x={419} y={68} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={PAL.primary}>
              50 Hz
            </text>

            <rect x={306} y={54} width={54} height={20} rx={6} fill={PAL.alertTint} stroke={PAL.alert} strokeOpacity={0.45} strokeWidth={1} />
            <text x={333} y={68} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={PAL.alert}>
              45 Hz
            </text>

            <circle cx={gx(G2_V01, 1425)} cy={gy(G2_V01, 1)} r={5} fill={PAL.primary} stroke="#ffffff" strokeWidth={1.4} />
            <VecArrow x1={gx(G2_V01, 1425)} y1={gy(G2_V01, 1) + 7} x2={gx(G2_V01, 1425)} y2={gy(G2_V01, -1) - 8} color={PAL.alert} width={2} head={7} dashed />
            <circle cx={gx(G2_V01, 1425)} cy={gy(G2_V01, -1)} r={5.5} fill={PAL.alert} stroke="#ffffff" strokeWidth={1.4} />

            <rect x={64} y={208} width={238} height={44} rx={9} fill="#ffffff" stroke={PAL.alert} strokeOpacity={0.45} strokeWidth={1} />
            <text x={183} y={227} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.alert}>
              Frenado regenerativo (s &lt; 0)
            </text>
            <text x={183} y={243} textAnchor="middle" fontSize={10} fontWeight={600} fill={PAL.ink}>
              Baja 50 → 45 Hz: par negativo, frena
            </text>
          </g>
        )}
      </Axes>
    </svg>
  );
}

const bhVal = (h: number) => (h <= 1 ? h : 1 + (0.12 * Math.log(1 + (h - 1) * 3)) / Math.log(4));
const bhX = (h: number) => q(62 + (h / 3.3) * 388);
const bhY = (phi: number) => q(258 - (phi / 1.25) * 208);
const BH_CURVE = Array.from({ length: 73 }, (_, k) => (k / 72) * 3.2)
  .map((h, k) => `${k ? "L" : "M"}${bhX(h)},${bhY(bhVal(h))}`)
  .join(" ");

export function LessFreqSaturationFigure({ beat }: { beat: number }) {
  const safeAlpha = useTween(beat >= 1 ? 1 : 0, beat, 360);
  const xKnee = bhX(1);
  const yKnee = bhY(1);
  const xSat = bhX(2.4);
  const ySat = bhY(bhVal(2.4));

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Curva de magnetización: con la misma tensión y menos frecuencia el punto pasa el codo"
    >
      {/* Bandas lineal y saturada */}
      <rect x={62} y={42} width={xKnee - 62} height={216} fill={PAL.nominalTint} opacity={0.45} />
      <rect x={xKnee} y={42} width={450 - xKnee} height={216} fill={PAL.alertTint} opacity={0.42} />

      <g stroke="#e2e8f0" strokeWidth={0.8}>
        <line x1={62} x2={450} y1={yKnee} y2={yKnee} />
        <line x1={xKnee} x2={xKnee} y1={42} y2={258} stroke={PAL.nominal} strokeDasharray="4 4" strokeWidth={1.2} />
      </g>

      {/* Ejes */}
      <line x1={62} y1={258} x2={454} y2={258} stroke={PAL.ink} strokeWidth={1.3} />
      <line x1={62} y1={258} x2={62} y2={38} stroke={PAL.ink} strokeWidth={1.3} />
      <polygon points="458,258 450,254.5 450,261.5" fill={PAL.ink} />
      <polygon points="62,34 58.5,42 65.5,42" fill={PAL.ink} />
      <text x={450} y={278} textAnchor="end" fontSize={11.5} fontWeight={600} fill={PAL.ink}>
        {hsub("corriente de vacío I₀")}
      </text>
      <text x={70} y={46} fontSize={11.5} fontWeight={700} fill={PAL.ink}>
        flujo Φ
      </text>

      <text x={120} y={248} textAnchor="middle" fontSize={10} fontWeight={700} fill={PAL.nominal}>
        zona lineal
      </text>
      <text x={262} y={248} textAnchor="middle" fontSize={10} fontWeight={700} fill={PAL.alert}>
        zona saturada
      </text>

      <path d={BH_CURVE} fill="none" stroke={PAL.primary} strokeWidth={3} strokeLinecap="round" />

      {/* Punto nominal en el codo */}
      <circle cx={xKnee} cy={yKnee} r={8} fill={PAL.nominalTint} stroke={PAL.nominal} strokeWidth={1.4} />
      <circle cx={xKnee} cy={yKnee} r={4.5} fill={PAL.nominal} />
      <rect x={68} y={96} width={86} height={22} rx={6} fill="#ffffff" stroke={PAL.nominal} strokeOpacity={0.5} strokeWidth={1} />
      <text x={111} y={111} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={PAL.nominal}>
        U/f nominal
      </text>

      {beat < 1 ? (
        <g>
          <line x1={xSat} y1={ySat} x2={xSat} y2={258} stroke={PAL.alert} strokeDasharray="3 3" strokeWidth={1.2} />
          <line x1={62} y1={ySat} x2={xSat} y2={ySat} stroke={PAL.alert} strokeDasharray="3 3" strokeWidth={1.2} />
          <circle cx={xSat} cy={ySat} r={8} fill={PAL.alertTint} stroke={PAL.alert} strokeWidth={1.5} />
          <circle cx={xSat} cy={ySat} r={4.5} fill={PAL.alert} />
          <rect x={228} y={118} width={212} height={46} rx={9} fill="#ffffff" stroke={PAL.alert} strokeOpacity={0.5} strokeWidth={1} />
          <text x={334} y={137} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.alert}>
            Misma U, menos f → Φ sube
          </text>
          <text x={334} y={154} textAnchor="middle" fontSize={10} fontWeight={600} fill={PAL.ink}>
            {hsub("I₀ se dispara y el núcleo se calienta")}
          </text>
        </g>
      ) : (
        <g opacity={safeAlpha}>
          <rect x={222} y={118} width={220} height={46} rx={9} fill={PAL.nominalTint} stroke={PAL.nominal} strokeOpacity={0.5} strokeWidth={1} />
          <text x={332} y={137} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.nominal}>
            U y f bajan juntas (U/f = cte)
          </text>
          <text x={332} y={154} textAnchor="middle" fontSize={10} fontWeight={600} fill={PAL.ink}>
            El punto se mantiene estable en el codo
          </text>
        </g>
      )}
    </svg>
  );
}

export function VfdSpeedChallengeFigure({
  f,
  solved,
  onChangeF,
}: {
  f: number;
  solved: boolean;
  onChangeF: (nextF: number) => void;
}) {
  const n = v51Speed(f);
  const u = v51Volt(f);
  const n1 = field(f);
  const snapF = (val: number) => Math.round(Math.max(V51.min, Math.min(V51.max, val)) / V51.step) * V51.step;
  const accent = solved ? PAL.nominal : PAL.primary;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: recta del motor y carga de par constante">
      {/* Cabecera de telemetría en vivo sin invadir la zona de curvas */}
      <rect
        x={110}
        y={8}
        width={356}
        height={28}
        rx={8}
        fill={solved ? PAL.nominalTint : PAL.cardBg}
        stroke={solved ? PAL.nominal : PAL.cardBorder}
        strokeWidth={1}
      />
      <text
        x={288}
        y={26}
        textAnchor="middle"
        fontSize={11}
        fontWeight={700}
        fill={solved ? PAL.nominal : PAL.ink}
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        {hsub(`f ${es(f, 1)} Hz;  U ${es(u, 0)} V;  n₁ ${es(n1, 0)} r/min;  n ${es(n, 0)} r/min`)}
      </text>

      <Axes g={G_V01} yLabel="M/Mn">
        <VfdGridTicks g={G_V01} />
        <line x1={G_V01.x0} x2={G_V01.x1} y1={gy(G_V01, V51.load)} y2={gy(G_V01, V51.load)} stroke={PAL.alert} strokeWidth={2.4} />
        <rect x={G_V01.x0 + 6} y={gy(G_V01, V51.load) - 24} width={96} height={20} rx={6} fill="#ffffff" stroke={PAL.alert} strokeOpacity={0.45} strokeWidth={1} />
        <text x={G_V01.x0 + 54} y={gy(G_V01, V51.load) - 10} fontSize={10.5} fontWeight={700} fill={PAL.alert} textAnchor="middle">
          {hsub("carga: 0,8·Mₙ")}
        </text>

        <line x1={gx(G_V01, V51.target)} x2={gx(G_V01, V51.target)} y1={G_V01.y0} y2={G_V01.y1} stroke={PAL.nominal} strokeDasharray="4 4" strokeWidth={1.4} />
        <text
          x={gx(G_V01, V51.target) + 6}
          y={G_V01.y1 + 13}
          fontSize={10.5}
          fontWeight={700}
          fill={PAL.nominal}
          textAnchor="start"
          style={{ fontVariantNumeric: "tabular-nums" }}
        >
          meta: 1 050 r/min
        </text>

        <VfdTorqueLine g={G_V01} f={f} color={accent} />
        <circle cx={gx(G_V01, n)} cy={gy(G_V01, V51.load)} r={6} fill={accent} stroke="#ffffff" strokeWidth={1.6} />

        <DraggablePoint
          x={gx(G_V01, n1)}
          y={G_V01.y0}
          label={`frecuencia del variador: ${es(f, 1)} Hz`}
          color={accent}
          step={((30 * V51.step) / (G_V01.nMax - G_V01.nMin)) * (G_V01.x1 - G_V01.x0)}
          onMove={(mx) => onChangeF(snapF(gn(G_V01, mx) / 30))}
        />
      </Axes>
    </svg>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// V02 · Estrella o triángulo detrás del variador y ventiladores
// ═══════════════════════════════════════════════════════════════════════════

export const G_V02: Graph = { x0: 50, x1: 430, y0: 260, y1: 60, nMin: 0, nMax: 3000, mMax: 1.6 };
const NAME_V02: Record<Conn, string> = { Y: "estrella", D: "triángulo" };
const outVoltV02 = (f: number, c: Conn) => Math.min(400, (c === "Y" ? 8 : 4.6) * f);

export function VfdStarDeltaRampFigure({ beat }: { beat: number }) {
  const deltaAlpha = useTween(beat >= 1 ? 1 : 0, beat, 380);
  const fx = (f: number) => q(58 + (f / 105) * 392);
  const uy = (u: number) => q(254 - (u / 450) * 204);
  const x50 = fx(50);
  const x87 = fx(87);
  const y400 = uy(400);

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tensión del variador frente a la frecuencia en estrella y en triángulo">
      {/* Zona de debilitamiento de campo */}
      <rect
        x={beat >= 1 ? x87 : x50}
        y={42}
        width={fx(105) - (beat >= 1 ? x87 : x50)}
        height={212}
        fill={PAL.alertTint}
        opacity={0.48}
      />
      <text
        x={beat >= 1 ? q((x87 + fx(105)) / 2) : q((x50 + fx(105)) / 2)}
        y={58}
        textAnchor="middle"
        fontSize={10}
        fontWeight={700}
        fill={PAL.alert}
      >
        Φ baja
      </text>

      {/* Rejilla */}
      <g stroke="#e2e8f0" strokeWidth={0.8}>
        <line x1={58} x2={fx(105)} y1={uy(230)} y2={uy(230)} />
        <line x1={58} x2={fx(105)} y1={y400} y2={y400} stroke={PAL.muted} strokeDasharray="4 4" strokeWidth={1.1} />
        <line x1={x50} x2={x50} y1={42} y2={254} />
        {beat >= 1 && <line x1={x87} x2={x87} y1={42} y2={254} />}
      </g>

      {/* Ejes */}
      <line x1={58} x2={fx(105) + 10} y1={254} y2={254} stroke={PAL.ink} strokeWidth={1.3} />
      <line x1={58} x2={58} y1={254} y2={38} stroke={PAL.ink} strokeWidth={1.3} />
      <polygon points={`${fx(105) + 14},254 ${fx(105) + 6},250.5 ${fx(105) + 6},257.5`} fill={PAL.ink} />
      <polygon points="58,34 54.5,42 61.5,42" fill={PAL.ink} />

      <text x={52} y={y400 + 4} textAnchor="end" fontSize={10.5} fontWeight={700} fill={PAL.ink}>
        400 V
      </text>
      <text x={52} y={uy(230) + 4} textAnchor="end" fontSize={10} fill={PAL.muted}>
        230 V
      </text>
      <text x={54} y={48} textAnchor="end" fontSize={11.5} fontWeight={700} fill={PAL.ink}>
        U
      </text>
      <text x={x50} y={271} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={PAL.primary}>
        50 Hz
      </text>
      <text x={x87} y={271} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={PAL.nominal}>
        87 Hz
      </text>
      <text x={fx(105) + 8} y={272} textAnchor="end" fontSize={11} fontWeight={600} fill={PAL.ink}>
        f
      </text>

      {/* Rampa en estrella */}
      <polyline points={`58,254 ${x50},${y400} ${fx(105)},${y400}`} fill="none" stroke={PAL.primary} strokeWidth={3} strokeLinejoin="round" />
      <circle cx={x50} cy={y400} r={4.5} fill={PAL.primary} stroke="#ffffff" strokeWidth={1.3} />
      <rect x={82} y={108} width={96} height={22} rx={6} fill={PAL.primaryTint} stroke={PAL.primary} strokeOpacity={0.45} strokeWidth={1} />
      <text x={130} y={123} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.primary}>
        Estrella (Y)
      </text>

      {/* Rampa en triángulo */}
      {deltaAlpha > 0.02 && (
        <g opacity={deltaAlpha}>
          <polyline
            points={`58,254 ${x87},${y400} ${fx(105)},${y400}`}
            fill="none"
            stroke={PAL.nominal}
            strokeWidth={3}
            strokeDasharray="7 4"
            strokeLinejoin="round"
          />
          <circle cx={x87} cy={y400} r={4.5} fill={PAL.nominal} stroke="#ffffff" strokeWidth={1.3} />
          <circle cx={x50} cy={uy(230)} r={4} fill={PAL.nominal} />
          <rect x={236} y={176} width={116} height={22} rx={6} fill={PAL.nominalTint} stroke={PAL.nominal} strokeOpacity={0.45} strokeWidth={1} />
          <text x={294} y={191} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.nominal}>
            Triángulo (Δ)
          </text>
        </g>
      )}

      {/* Tarjeta resumen inferior */}
      <rect x={58} y={284} width={394} height={26} rx={8} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={255} y={301} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={PAL.ink}>
        {hsub(beat >= 1
          ? "En Δ alcanza 400 V a 87 Hz: flujo nominal hasta 87 Hz y P = √3·Pₙ"
          : "En Y llega a 400 V a 50 Hz; por encima el flujo cae como 1/f")}
      </text>
    </svg>
  );
}

function FanMotorLine({ f, c, color }: { f: number; c: Conn; color: string }) {
  const phi = flux(f, c);
  const n1 = field(f);
  const nTop = Math.max(0, n1 - (G_V02.mMax * SLIP_V01) / (phi * phi));
  return <line x1={gx(G_V02, nTop)} y1={gy(G_V02, uf(nTop, f, phi))} x2={gx(G_V02, n1)} y2={G_V02.y0} stroke={color} strokeWidth={3} strokeLinecap="round" />;
}

export function FanQuadraticFigure({ beat }: { beat: number }) {
  const linesAlpha = useTween(beat >= 1 ? 1 : 0, beat, 380);
  const fanArea = `${curvePath(G_V02, fanTorque, 0, 2900)} L${gx(G_V02, 2900)},${G_V02.y0} L${gx(G_V02, 0)},${G_V02.y0} Z`;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Parábola de un ventilador y rectas del motor">
      <rect x={110} y={10} width={356} height={26} rx={8} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={288} y={27} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={PAL.ink}>
        {hsub(beat >= 1
          ? "Al bajar de 60 a 40 Hz, el par cae con n² y la potencia con n³"
          : "Carga cuadrática: M ∝ n² (arranque muy suave a baja velocidad)")}
      </text>

      <Axes g={G_V02} yLabel="M/Mn">
        <VfdGridTicks g={G_V02} ticks={[1000, 2000, 3000]} />
        <path d={fanArea} fill={PAL.alertTint} opacity={0.45} />
        <path d={curvePath(G_V02, fanTorque, 0, 2900)} fill="none" stroke={PAL.alert} strokeWidth={2.8} />
        <rect x={346} y={76} width={104} height={22} rx={6} fill="#ffffff" stroke={PAL.alert} strokeOpacity={0.45} strokeWidth={1} />
        <text x={398} y={91} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={PAL.alert}>
          {hsub("ventilador M ∝ n²")}
        </text>

        {linesAlpha > 0.02 && (
          <g opacity={linesAlpha}>
            {[
              { f: 40, color: PAL.nominal, tint: PAL.nominalTint },
              { f: 60, color: PAL.primary, tint: PAL.primaryTint },
            ].map(({ f, color, tint }) => {
              const nOp = v52Speed(f, "D");
              const mOp = fanTorque(nOp);
              return (
                <g key={f}>
                  <FanMotorLine f={f} c="D" color={color} />
                  <circle cx={gx(G_V02, nOp)} cy={gy(G_V02, mOp)} r={5.5} fill={color} stroke="#ffffff" strokeWidth={1.5} />
                  <rect x={gx(G_V02, field(f)) - 74} y={64} width={48} height={20} rx={6} fill={tint} stroke={color} strokeOpacity={0.45} strokeWidth={1} />
                  <text x={gx(G_V02, field(f)) - 50} y={78} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={color}>
                    {`${f} Hz`}
                  </text>
                </g>
              );
            })}
          </g>
        )}
      </Axes>
    </svg>
  );
}

export function VfdFanChallengeFigure({
  conn,
  f,
  solved,
  onToggleConn,
  onChangeF,
}: {
  conn: Conn;
  f: number;
  solved: boolean;
  onToggleConn: () => void;
  onChangeF: (nextF: number) => void;
}) {
  const n = v52Speed(f, conn);
  const phi = flux(f, conn);
  const cur = v52Current(f, conn);
  const weakened = f > baseFreq(conn);
  const snapF = (val: number) => Math.round(Math.max(V52.min, Math.min(V52.max, val)) / V52.step) * V52.step;
  const accent = solved ? PAL.nominal : weakened ? PAL.alert : PAL.primary;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: motor con variador y ventilador">
      <Toggle x={54} y={10} w={168} label={`conexión: ${NAME_V02[conn]}`} on color={PAL.secondary} onPress={onToggleConn} />

      {/* Telemetría en vivo arriba a la derecha */}
      <rect
        x={230}
        y={8}
        width={238}
        height={32}
        rx={8}
        fill={solved ? PAL.nominalTint : weakened ? PAL.alertTint : PAL.cardBg}
        stroke={solved ? PAL.nominal : weakened ? PAL.alert : PAL.cardBorder}
        strokeWidth={1}
      />
      <text
        x={349}
        y={28}
        textAnchor="middle"
        fontSize={10.5}
        fontWeight={700}
        fill={solved ? PAL.nominal : weakened ? PAL.alert : PAL.ink}
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        {hsub(`U ${es(outVoltV02(f, conn), 0)} V; Φ ${es(phi * 100, 0)} %; n ${es(n, 0)}; I ${es(cur, 2)}·Iₙ`)}
      </text>

      <Axes g={G_V02} yLabel="M/Mn">
        <VfdGridTicks g={G_V02} ticks={[1000, 2000, 3000]} />
        <path d={curvePath(G_V02, fanTorque, 0, 2900)} fill="none" stroke={PAL.alert} strokeWidth={2.5} />
        <line x1={gx(G_V02, V52.target)} x2={gx(G_V02, V52.target)} y1={G_V02.y0} y2={G_V02.y1} stroke={PAL.nominal} strokeDasharray="4 4" strokeWidth={1.4} />
        <text x={gx(G_V02, V52.target)} y={G_V02.y1 - 6} fontSize={10.5} fontWeight={700} fill={PAL.nominal} textAnchor="middle" style={{ fontVariantNumeric: "tabular-nums" }}>
          meta: 2 325 r/min
        </text>

        {weakened && (
          <g>
            <rect x={62} y={76} width={132} height={24} rx={7} fill={PAL.alertTint} stroke={PAL.alert} strokeOpacity={0.5} strokeWidth={1} />
            <text x={128} y={92} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={PAL.alert}>
              flujo debilitado
            </text>
          </g>
        )}

        <FanMotorLine f={f} c={conn} color={accent} />
        <circle cx={gx(G_V02, n)} cy={gy(G_V02, fanTorque(n))} r={5.5} fill={accent} stroke="#ffffff" strokeWidth={1.5} />

        <DraggablePoint
          x={gx(G_V02, field(f))}
          y={G_V02.y0}
          label={`frecuencia del variador: ${es(f, 0)} Hz`}
          color={accent}
          step={((30 * V52.step) / (G_V02.nMax - G_V02.nMin)) * (G_V02.x1 - G_V02.x0)}
          onMove={(mx) => onChangeF(snapF(gn(G_V02, mx) / 30))}
        />
      </Axes>
    </svg>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// V03 · Motor síncrono en la red y curvas en V
// ═══════════════════════════════════════════════════════════════════════════

export const F_V03: Frame = { ox: 60, oy: 100, s: 150 };

export function SyncMotorV03PhasorFigure({ beat }: { beat: number }) {
  const jxiAlpha = useTween(beat >= 1 ? 1 : 0, beat, 360);
  const cur = { re: V53.p, im: v53Q(1.2) };

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Diagrama fasorial del motor síncrono">
      <PLine f={F_V03} ey={v53Ey} label="P absorbida (fija la altura)" />
      <Phasors
        f={F_V03}
        e={{ ex: 1.2, ey: v53Ey }}
        current={beat >= 1 ? cur : undefined}
        showJXI={beat >= 1}
        showDelta
      />

      <g opacity={beat >= 1 ? jxiAlpha : 1}>
        <rect x={24} y={262} width={432} height={42} rx={10} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
        <text x={240} y={280} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.ink}>
          {hsub(beat >= 1
            ? "δ < 0 (E₀ retrasa respecto a U); límite de estabilidad en δ = −90°"
            : "La potencia absorbida P fija la profundidad de E₀ por debajo del eje U")}
        </text>
        <text x={240} y={296} textAnchor="middle" fontSize={10} fontWeight={600} fill={PAL.muted}>
          {hsub(beat >= 1
            ? "jX·I cierra el triángulo U = E₀ + jX·I (corriente adelantada si sobreexcitado)"
            : "Al pedir más par en el eje, δ se hace más negativo")}
        </text>
      </g>
    </svg>
  );
}

const vxV03 = (e: number) => q(60 + ((e - 0.5) / 1.5) * 380);
const vyV03 = (i: number) => q(270 - i * 220);

function vCurvePath(p: number) {
  const ey = p * V53.xs;
  const pts: string[] = [];
  for (let k = 0; k <= 64; k += 1) {
    const e = 0.5 + (1.5 * k) / 64;
    if (e < ey) continue;
    const ex = Math.sqrt(e * e - ey * ey);
    pts.push(`${pts.length ? "L" : "M"}${vxV03(e)},${vyV03(Math.hypot(ex - 1, ey) / V53.xs)}`);
  }
  return pts.join(" ");
}

const UNITY_LOCUS = Array.from({ length: 41 }, (_, k) => {
  const i = (k / 40) * 0.85;
  const e0 = Math.hypot(1, i * V53.xs);
  return `${k ? "L" : "M"}${vxV03(e0)},${vyV03(i)}`;
}).join(" ");

export function VCurvesFigure({ beat }: { beat: number }) {
  const zonesAlpha = useTween(beat >= 1 ? 1 : 0, beat, 380);
  const xUnity = vxV03(1.1);

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Curvas en V del motor síncrono">
      {zonesAlpha > 0.02 && (
        <g opacity={zonesAlpha}>
          <rect x={60} y={44} width={xUnity - 60} height={226} fill={PAL.alertTint} opacity={0.45} />
          <rect x={xUnity} y={44} width={440 - xUnity} height={226} fill={PAL.nominalTint} opacity={0.42} />
          <rect x={68} y={4} width={148} height={36} rx={8} fill="#ffffff" stroke={PAL.alert} strokeOpacity={0.45} strokeWidth={1} />
          <text x={142} y={19} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={PAL.alert}>
            Subexcitado (Q &lt; 0)
          </text>
          <text x={142} y={34} textAnchor="middle" fontSize={9.5} fontWeight={600} fill={PAL.muted}>
            absorbe reactiva (inductivo)
          </text>

          <rect x={274} y={4} width={156} height={36} rx={8} fill="#ffffff" stroke={PAL.nominal} strokeOpacity={0.45} strokeWidth={1} />
          <text x={352} y={19} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={PAL.nominal}>
            Sobreexcitado (Q &gt; 0)
          </text>
          <text x={352} y={34} textAnchor="middle" fontSize={9.5} fontWeight={600} fill={PAL.muted}>
            cede reactiva (capacitivo)
          </text>
        </g>
      )}

      {/* Rejilla */}
      <g stroke="#e2e8f0" strokeWidth={0.8}>
        {[0.25, 0.5, 0.75].map((i) => (
          <line key={i} x1={60} x2={440} y1={vyV03(i)} y2={vyV03(i)} />
        ))}
        {[0.8, 1.0, 1.4, 1.8].map((e) => (
          <line key={e} x1={vxV03(e)} x2={vxV03(e)} y1={44} y2={270} />
        ))}
      </g>

      {/* Ejes */}
      <line x1={60} x2={446} y1={270} y2={270} stroke={PAL.ink} strokeWidth={1.3} />
      <line x1={60} x2={60} y1={270} y2={40} stroke={PAL.ink} strokeWidth={1.3} />
      <polygon points="450,270 442,266.5 442,273.5" fill={PAL.ink} />
      <polygon points="60,36 56.5,44 63.5,44" fill={PAL.ink} />
      <text x={445} y={305} fontSize={11.5} fontWeight={600} fill={PAL.ink} textAnchor="end">
        {hsub("excitación E₀ (p.u.)")}
      </text>
      <text x={54} y={50} fontSize={11.5} fontWeight={700} fill={PAL.ink} textAnchor="end">
        |I|
      </text>
      {[0.6, 1.0, 1.4, 1.8].map((e) => (
        <text key={e} x={vxV03(e)} y={286} fontSize={10} fill={PAL.muted} textAnchor="middle" style={{ fontVariantNumeric: "tabular-nums" }}>
          {es(e, 1)}
        </text>
      ))}

      {/* Lugar de fp = 1 */}
      <path d={UNITY_LOCUS} fill="none" stroke={PAL.muted} strokeWidth={1.5} strokeDasharray="5 4" />
      <text x={vxV03(1.36) + 4} y={vyV03(0.75)} fontSize={10} fontWeight={700} fill={PAL.muted}>
        cos φ = 1
      </text>

      {/* Curvas en V */}
      <path d={vCurvePath(0.3)} fill="none" stroke={PAL.primary} strokeWidth={3} strokeLinecap="round" />
      <path d={vCurvePath(0.6)} fill="none" stroke={PAL.secondary} strokeWidth={3} strokeLinecap="round" />
      <rect x={vxV03(1.06) - 30} y={vyV03(0.3) + 12} width={60} height={20} rx={6} fill={PAL.primaryTint} stroke={PAL.primary} strokeOpacity={0.45} strokeWidth={1} />
      <text x={vxV03(1.06)} y={vyV03(0.3) + 26} fontSize={10.5} fontWeight={700} fill={PAL.primary} textAnchor="middle">
        P = 0,3
      </text>
      <rect x={vxV03(1.24) - 30} y={vyV03(0.6) + 10} width={60} height={20} rx={6} fill={PAL.secondaryTint} stroke={PAL.secondary} strokeOpacity={0.45} strokeWidth={1} />
      <text x={vxV03(1.24)} y={vyV03(0.6) + 24} fontSize={10.5} fontWeight={700} fill={PAL.secondary} textAnchor="middle">
        P = 0,6
      </text>
    </svg>
  );
}

const START_V03 = (() => {
  const torque = Array.from({ length: 121 }, (_, k) => k / 120)
    .map((t, k) => `${k ? "L" : "M"}${q(50 + t * 395)},${q(84 - 32 * Math.sin(t * 14 * Math.PI))}`)
    .join(" ");
  const v = (t: number) => (t < 0.68 ? 0.94 * (1 - Math.exp(-t / 0.2)) : 0.94 + 0.06 * Math.min(1, (t - 0.68) / 0.08));
  const speed = Array.from({ length: 81 }, (_, k) => k / 80)
    .map((t, k) => `${k ? "L" : "M"}${q(50 + t * 395)},${q(286 - v(t) * 96)}`)
    .join(" ");
  return { torque, speed, excite: q(286 - v(0.68) * 96), pullX: q(50 + 0.68 * 395) };
})();

export function NoSelfStartFigure({ beat }: { beat: number }) {
  const runupAlpha = useTween(beat >= 1 ? 1 : 0, beat, 380);

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Par alterno de media nula con el rotor parado; arranque hasta cerca del sincronismo"
    >
      {/* Panel superior: par alterno con rotor parado */}
      <rect x={24} y={14} width={432} height={116} rx={10} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={38} y={34} fontSize={11} fontWeight={700} fill={PAL.alert}>
        Rotor parado y excitado: par medio M̄ = 0 (solo vibra)
      </text>
      <line x1={46} y1={84} x2={446} y2={84} stroke={PAL.muted} strokeWidth={1.1} />
      <path d={START_V03.torque} fill="none" stroke={PAL.alert} strokeWidth={2.4} />

      {/* Panel inferior: arranque con jaula amortiguadora */}
      <g opacity={beat >= 1 ? runupAlpha : 0.25}>
        <rect x={24} y={146} width={432} height={158} rx={10} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
        <text x={38} y={168} fontSize={11} fontWeight={700} fill={PAL.primary}>
          Arranque con jaula amortiguadora (campo en resistencia)
        </text>
        <line x1={50} y1={286} x2={446} y2={286} stroke={PAL.ink} strokeWidth={1.2} />
        <line x1={50} y1={286} x2={50} y2={182} stroke={PAL.ink} strokeWidth={1.2} />
        <line x1={50} y1={190} x2={446} y2={190} stroke={PAL.nominal} strokeDasharray="5 4" strokeWidth={1.3} />
        <text x={442} y={184} textAnchor="end" fontSize={10} fontWeight={700} fill={PAL.nominal}>
          {hsub("sincronismo n₁")}
        </text>
        <path d={START_V03.speed} fill="none" stroke={PAL.primary} strokeWidth={3} strokeLinecap="round" />

        <circle cx={START_V03.pullX} cy={START_V03.excite} r={8} fill={PAL.nominalTint} stroke={PAL.nominal} strokeWidth={1.4} />
        <circle cx={START_V03.pullX} cy={START_V03.excite} r={4.5} fill={PAL.nominal} />
        <rect x={START_V03.pullX - 96} y={START_V03.excite + 14} width={192} height={22} rx={6} fill={PAL.nominalTint} stroke={PAL.nominal} strokeOpacity={0.45} strokeWidth={1} />
        <text x={START_V03.pullX} y={START_V03.excite + 29} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={PAL.nominal}>
          Se excita → enganche síncrono
        </text>
      </g>
    </svg>
  );
}

export function SyncMotorQChallengeFigure({
  ex,
  solved,
  onChangeEx,
}: {
  ex: number;
  solved: boolean;
  onChangeEx: (nextEx: number) => void;
}) {
  const snapEx = (v: number) => Math.round(Math.round(Math.max(V53.min, Math.min(V53.max, v)) / V53.step) * V53.step * 100) / 100;
  const f: Frame = { ox: 60, oy: 122, s: 122 };
  const tip = at(f, ex, v53Ey);
  const qv = v53Q(ex);
  const e = Math.hypot(ex, v53Ey);
  const delta = (Math.atan2(v53Ey, ex) * 180) / Math.PI;
  const iMod = v53I(ex);
  const statusColor = qv < -1e-9 ? PAL.alert : solved ? PAL.nominal : PAL.primary;
  const statusLabel = qv < -1e-9 ? "subexcitado (absorbe Q)" : qv > 1e-9 ? "sobreexcitado (cede Q)" : "fp = 1 (Q = 0)";

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: excitación del motor síncrono">
      {/* Cabecera compacta de telemetría */}
      <rect
        x={22}
        y={10}
        width={436}
        height={28}
        rx={8}
        fill={solved ? PAL.nominalTint : PAL.cardBg}
        stroke={solved ? PAL.nominal : PAL.cardBorder}
        strokeWidth={1}
      />
      <text
        x={240}
        y={28}
        textAnchor="middle"
        fontSize={10.5}
        fontWeight={700}
        fill={solved ? PAL.nominal : PAL.ink}
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        {hsub(`E₀ ${plainRelation(e, 3)};  δ ${plainRelation(delta, 1)}°;  |I| ${plainRelation(iMod, 3)};  ${statusLabel}`)}
      </text>

      <PLine f={f} ey={v53Ey} label="P = 0,6 absorbida" />
      <Phasors f={f} e={{ ex, ey: v53Ey }} current={{ re: V53.p, im: qv }} showDelta />

      {/* Barra de reactiva cedida frente a la meta Q = 0,30 */}
      <rect x={20} y={258} width={440} height={46} rx={10} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <GaugeBar
        x={120}
        y={274}
        w={205}
        value={Math.max(0, qv)}
        max={0.7}
        nominalAt={V53.q}
        color={statusColor}
        label="Reactiva Q"
        text={qv < -1e-9 ? `abs. ${es(-qv, 2)}` : `${es(qv, 2)} / 0,30`}
      />

      <DraggablePoint
        x={tip.x}
        y={tip.y}
        label={`excitación, E0 en x = ${es(ex)}`}
        color={solved ? PAL.nominal : PAL.ink}
        step={V53.step * f.s}
        onMove={(mx) => onChangeEx(snapEx((mx - f.ox) / f.s))}
      />
    </svg>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// V04 · Corregir el factor de potencia con un motor síncrono
// ═══════════════════════════════════════════════════════════════════════════

export const O_V04 = { x: 50, y: 290 } as const;
export const S_V04 = 0.36;
const ptV04 = (p: number, qv: number) => ({ x: q(O_V04.x + p * S_V04), y: q(O_V04.y - qv * S_V04) });

export function InductiveTriangleFigure({ beat }: { beat: number }) {
  const compAlpha = useTween(beat >= 1 ? 1 : 0, beat, 380);
  const o = { x: 56, y: 266 };
  const px = 286;
  const qTop = 76;
  const qRed = 178;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Triángulo de potencias de la instalación">
      <g stroke="#e2e8f0" strokeWidth={0.8}>
        {[110, 162, 214].map((y) => (
          <line key={y} x1={o.x} x2={340} y1={y} y2={y} />
        ))}
        {[130, 210, 290].map((x) => (
          <line key={x} x1={x} x2={x} y1={56} y2={o.y} />
        ))}
      </g>

      {/* Arco de ángulo φ inicial */}
      <path
        d={`M${o.x + 56},${o.y} A56,56 0 0 0 ${q(o.x + 56 * Math.cos(Math.atan2(o.y - qTop, px - o.x)))},${q(o.y - 56 * Math.sin(Math.atan2(o.y - qTop, px - o.x)))}`}
        fill="none"
        stroke={PAL.alert}
        strokeWidth={1.6}
      />
      <text x={124} y={228} fontSize={11.5} fontWeight={700} fill={PAL.alert}>
        φ
      </text>

      <VecArrow x1={o.x} y1={o.y} x2={px} y2={o.y} color={PAL.primary} width={2.8} head={8.5} />
      <text x={(o.x + px) / 2} y={o.y + 18} textAnchor="middle" fontSize={12} fontWeight={700} fill={PAL.primary}>
        P (potencia activa)
      </text>

      <VecArrow x1={px} y1={o.y} x2={px} y2={qTop} color={PAL.alert} width={2.6} head={8.5} />
      <text x={px + 10} y={226} fontSize={12} fontWeight={700} fill={PAL.alert}>
        Q
      </text>

      <VecArrow x1={o.x} y1={o.y} x2={px} y2={qTop} color={PAL.ink} width={2.6} head={8.5} />
      <text x={(o.x + px) / 2 - 14} y={(o.y + qTop) / 2 - 8} textAnchor="end" fontSize={12} fontWeight={700} fill={PAL.ink}>
        S
      </text>

      {compAlpha > 0.02 && (
        <g opacity={compAlpha}>
          <VecArrow x1={px + 16} y1={qTop} x2={px + 16} y2={qRed} color={PAL.nominal} width={2.4} head={8} dashed />
          <text x={px + 24} y={(qTop + qRed) / 2 + 4} fontSize={11} fontWeight={700} fill={PAL.nominal}>
            Q cedida
          </text>
          <VecArrow x1={o.x} y1={o.y} x2={px} y2={qRed} color={PAL.nominal} width={2.4} head={8} />
          <text x={(o.x + px) / 2 + 16} y={(o.y + qRed) / 2 + 16} fontSize={11.5} fontWeight={700} fill={PAL.nominal}>
            S′ menor
          </text>
        </g>
      )}

      <rect x={36} y={14} width={408} height={32} rx={9} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={240} y={34} textAnchor="middle" fontSize={11} fontWeight={600} fill={PAL.ink}>
        {beat >= 1
          ? "Compensar reduce Q, achica el ángulo φ y baja la corriente total I"
          : "La reactiva inductiva Q aumenta S sin producir trabajo útil"}
      </text>
    </svg>
  );
}

export function CompensatorTriangleFigure({ beat }: { beat: number }) {
  const qMotor = beat >= 1 ? v54Qmax : 100;
  const aPt = ptV04(V54.p1, v54Q1);
  const bPt = ptV04(V54.p1 + V54.p2, v54Q1 - qMotor);

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="La reactiva del motor síncrono resta a la de la instalación">
      <g stroke="#e2e8f0" strokeWidth={0.8}>
        {[200, 400, 600].map((p) => (
          <line key={p} x1={ptV04(p, 0).x} x2={ptV04(p, 0).x} y1={40} y2={O_V04.y} />
        ))}
        {[200, 400].map((qv) => (
          <line key={qv} x1={O_V04.x} x2={440} y1={ptV04(0, qv).y} y2={ptV04(0, qv).y} />
        ))}
      </g>
      <line x1={O_V04.x} x2={440} y1={O_V04.y} y2={O_V04.y} stroke={PAL.ink} strokeWidth={1.2} />
      <line x1={O_V04.x} x2={O_V04.x} y1={O_V04.y} y2={36} stroke={PAL.ink} strokeWidth={1.2} />

      <VecArrow x1={O_V04.x} y1={O_V04.y} x2={aPt.x} y2={aPt.y} color={PAL.muted} width={2.4} head={8} />
      <text x={aPt.x - 10} y={aPt.y - 10} textAnchor="end" fontSize={11} fontWeight={700} fill={PAL.muted}>
        instalación
      </text>

      <VecArrow x1={aPt.x} y1={aPt.y} x2={bPt.x} y2={bPt.y} color={PAL.nominal} width={2.6} head={8} />
      <text x={bPt.x + 10} y={q((aPt.y + bPt.y) / 2)} fontSize={11} fontWeight={700} fill={PAL.nominal}>
        motor síncrono
      </text>

      <VecArrow x1={O_V04.x} y1={O_V04.y} x2={bPt.x} y2={bPt.y} color={PAL.ink} width={2.8} head={8.5} />
      <text x={q((O_V04.x + bPt.x) / 2 + 12)} y={q((O_V04.y + bPt.y) / 2 + 18)} fontSize={11.5} fontWeight={700} fill={PAL.ink}>
        S total
      </text>

      <rect x={24} y={14} width={218} height={50} rx={9} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={133} y={33} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.ink} style={{ fontVariantNumeric: "tabular-nums" }}>
        {hsub(`Qₘ cedida = ${es(qMotor, 0)} kvar`)}
      </text>
      <text x={133} y={50} textAnchor="middle" fontSize={10} fontWeight={600} fill={PAL.nominal} style={{ fontVariantNumeric: "tabular-nums" }}>
        {hsub(`fp total: ${plainRelation(v54Fp(qMotor), 3)} ${beat >= 1 ? "(límite térmico Sₙ)" : "(aún hay margen)"}`)}
      </text>
    </svg>
  );
}

export function PowerFactorChallengeFigure({
  qVal,
  solved,
  over,
  onChangeQ,
}: {
  qVal: number;
  solved: boolean;
  over: boolean;
  onChangeQ: (nextQ: number) => void;
}) {
  const snapQ = (v: number) => Math.round(Math.max(V54.min, Math.min(V54.max, v)) / V54.step) * V54.step;
  const aPt = ptV04(V54.p1, v54Q1);
  const end = ptV04(V54.p1 + V54.p2, v54Q1 - qVal);
  const sMotor = Math.hypot(V54.p2, qVal);
  const fp = v54Fp(qVal);
  const motorColor = over ? PAL.alert : solved ? PAL.nominal : PAL.secondary;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: triángulo de potencias con el motor síncrono">
      <g stroke="#e2e8f0" strokeWidth={0.8}>
        {[200, 400, 600, 750].map((p) => (
          <line key={p} x1={ptV04(p, 0).x} x2={ptV04(p, 0).x} y1={24} y2={O_V04.y} />
        ))}
        {[200, 400].map((qv) => (
          <line key={qv} x1={O_V04.x} x2={445} y1={ptV04(0, qv).y} y2={ptV04(0, qv).y} />
        ))}
      </g>
      <line x1={O_V04.x} x2={450} y1={O_V04.y} y2={O_V04.y} stroke={PAL.ink} strokeWidth={1.2} />
      <line x1={O_V04.x} x2={O_V04.x} y1={O_V04.y} y2={24} stroke={PAL.ink} strokeWidth={1.2} />
      <text x={448} y={O_V04.y + 16} textAnchor="end" fontSize={10.5} fontWeight={600} fill={PAL.muted}>
        P (kW)
      </text>

      {/* Tarjeta de telemetría arriba a la izquierda (libre del vector O->A) */}
      <rect
        x={14}
        y={12}
        width={214}
        height={64}
        rx={9}
        fill={over ? PAL.alertTint : solved ? PAL.nominalTint : PAL.cardBg}
        stroke={over ? PAL.alert : solved ? PAL.nominal : PAL.cardBorder}
        strokeWidth={1}
      />
      <text
        x={24}
        y={31}
        fontSize={10.5}
        fontWeight={700}
        fill={over ? PAL.alert : solved ? PAL.nominal : PAL.ink}
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        {`Motor: ${qVal >= 0 ? "cede" : "abs."} ${es(Math.abs(qVal), 0)} kvar`}
      </text>
      <text
        x={24}
        y={48}
        fontSize={10.5}
        fontWeight={700}
        fill={over ? PAL.alert : PAL.ink}
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        {hsub(`Sₘ ${es(sMotor, 0)} / 250 kVA${over ? "; ¡SOBRECARGA!" : ""}`)}
      </text>
      <text
        x={24}
        y={65}
        fontSize={10.5}
        fontWeight={700}
        fill={solved ? PAL.nominal : PAL.primary}
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        {`cos φ total = ${plainRelation(fp, 3)}`}
      </text>

      {/* Instalación y guía del límite del motor */}
      <VecArrow x1={O_V04.x} y1={O_V04.y} x2={aPt.x} y2={aPt.y} color={PAL.muted} width={2.3} head={8} />
      <text x={aPt.x - 10} y={aPt.y - 8} fontSize={11} fontWeight={700} fill={PAL.muted} textAnchor="end">
        instalación
      </text>

      <line x1={end.x} x2={end.x} y1={ptV04(0, v54Q1 + V54.max).y} y2={ptV04(0, v54Q1 - V54.max).y} stroke={PAL.muted} strokeDasharray="3 4" />
      {[v54Qmax, -v54Qmax].map((m) => (
        <line
          key={m}
          x1={end.x - 9}
          x2={end.x + 9}
          y1={ptV04(0, v54Q1 - m).y}
          y2={ptV04(0, v54Q1 - m).y}
          stroke={PAL.alert}
          strokeWidth={2.4}
        />
      ))}
      <text x={end.x + 12} y={ptV04(0, v54Q1 - v54Qmax).y + 4} fontSize={10.5} fontWeight={700} fill={PAL.alert}>
        límite 250 kVA
      </text>

      <VecArrow x1={aPt.x} y1={aPt.y} x2={end.x} y2={end.y} color={motorColor} width={2.6} head={8} />
      <VecArrow x1={O_V04.x} y1={O_V04.y} x2={end.x} y2={end.y} color={PAL.ink} width={2.8} head={8.5} />
      <text x={q((O_V04.x + end.x) / 2 + 14)} y={q((O_V04.y + end.y) / 2 + 16)} fontSize={11.5} fontWeight={700} fill={PAL.ink}>
        total
      </text>

      <DraggablePoint
        x={end.x}
        y={end.y}
        label={`reactiva del motor: ${es(qVal, 0)} kvar`}
        color={solved ? PAL.nominal : over ? PAL.alert : PAL.secondary}
        step={V54.step * S_V04}
        onMove={(_, my) => onChangeQ(snapQ(v54Q1 - (O_V04.y - my) / S_V04))}
      />
    </svg>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// V05 · Grupo motor de inducción con variador → generador síncrono en la red
// ═══════════════════════════════════════════════════════════════════════════

export const G_V05: Graph = { x0: 50, x1: 430, y0: 250, y1: 50, nMin: 880, nMax: 1220, mMax: 2 };

export function MgSetSchemeFigure({ beat }: { beat: number }) {
  const flowAlpha = useTween(beat >= 1 ? 1 : 0, beat, 360);

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Esquema del grupo motor–generador">
      {/* Bus de retorno de red */}
      <path d="M420,176 V236 H60 V158" fill="none" stroke={PAL.secondary} strokeWidth={2} strokeDasharray="5 4" />
      <text x={240} y={254} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={PAL.secondary}>
        La red aporta solo las pérdidas (circulación en anillo)
      </text>

      {/* Variador */}
      <rect x={18} y={108} width={84} height={48} rx={9} fill={PAL.primaryTint} stroke={PAL.primary} strokeWidth={1.6} />
      <text x={60} y={129} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PAL.primary}>
        Variador
      </text>
      <text x={60} y={145} textAnchor="middle" fontSize={10} fontWeight={600} fill={PAL.muted}>
        fija f → par
      </text>

      {/* Flecha variador -> motor */}
      <VecArrow x1={102} y1={132} x2={134} y2={132} color={PAL.primary} width={2.4} head={7} />

      {/* Motor de inducción */}
      <circle cx={170} cy={132} r={34} fill="#ffffff" stroke={PAL.primary} strokeWidth={2.2} />
      <text x={170} y={128} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PAL.ink}>
        Motor
      </text>
      <text x={170} y={143} textAnchor="middle" fontSize={10} fontWeight={600} fill={PAL.muted}>
        4 polos
      </text>

      {/* Eje mecánico común */}
      <rect x={204} y={127} width={72} height={10} rx={3} fill={PAL.steelMid} stroke={PAL.steelStroke} strokeWidth={1.1} />
      <rect x={208} y={84} width={64} height={24} rx={7} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={240} y={100} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={PAL.ink}>
        1 000 r/min
      </text>

      {/* Generador síncrono */}
      <circle cx={310} cy={132} r={34} fill="#ffffff" stroke={PAL.nominal} strokeWidth={2.2} />
      <text x={310} y={128} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PAL.ink}>
        Generador
      </text>
      <text x={310} y={143} textAnchor="middle" fontSize={10} fontWeight={600} fill={PAL.muted}>
        6 polos
      </text>

      {/* Flecha generador -> red */}
      <VecArrow x1={344} y1={132} x2={378} y2={132} color={beat >= 1 ? PAL.nominal : PAL.secondary} width={2.6} head={7.5} />

      {/* Red */}
      <rect x={380} y={90} width={82} height={84} rx={10} fill={PAL.secondaryTint} stroke={PAL.secondary} strokeWidth={1.6} />
      <text x={421} y={128} textAnchor="middle" fontSize={13} fontWeight={700} fill={PAL.secondary}>
        Red
      </text>
      <text x={421} y={146} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={PAL.muted}>
        50 Hz fijos
      </text>

      {/* Control desacoplado P y Q (Paso 2) */}
      {beat >= 1 && (
        <g opacity={flowAlpha}>
          <rect x={32} y={24} width={416} height={40} rx={10} fill={PAL.nominalTint} stroke={PAL.nominal} strokeOpacity={0.45} strokeWidth={1} />
          <text x={240} y={42} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.nominal}>
            P hacia la red ← par del motor (variador)
          </text>
          <text x={240} y={57} textAnchor="middle" fontSize={10} fontWeight={600} fill={PAL.ink}>
            Q hacia la red ← excitación del generador (eje clavado a 1 000 r/min)
          </text>
        </g>
      )}
    </svg>
  );
}

export function MgSetTorqueFigure({ beat }: { beat: number }) {
  const moreAlpha = useTween(beat >= 1 ? 1 : 0, beat, 380);
  const freqs = beat >= 1 ? [34, 35, 36] : [34];

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Recta del motor y velocidad fija del grupo">
      <Axes g={G_V05} yLabel="M/Mn">
        <VfdGridTicks g={G_V05} ticks={[900, 1000, 1100, 1200]} />

        {/* Velocidad fija del grupo */}
        <line x1={gx(G_V05, V55.nGrid)} x2={gx(G_V05, V55.nGrid)} y1={G_V05.y0} y2={G_V05.y1} stroke={PAL.secondary} strokeWidth={2.5} />
        <rect x={gx(G_V05, V55.nGrid) - 56} y={8} width={112} height={22} rx={7} fill={PAL.secondaryTint} stroke={PAL.secondary} strokeOpacity={0.45} strokeWidth={1} />
        <text x={gx(G_V05, V55.nGrid)} y={23} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={PAL.secondary}>
          1 000 r/min (red)
        </text>

        {freqs.map((f) => {
          const isExtra = f > 34;
          const color = f === 34 ? PAL.primary : f === 35 ? PAL.flux : PAL.nominal;
          const xTop = gx(G_V05, field(f) - 2 * V55.slip);
          const xBot = gx(G_V05, field(f));
          const m = v55Torque(f);
          return (
            <g key={f} opacity={isExtra ? moreAlpha : 1}>
              <line x1={xTop} y1={gy(G_V05, 2)} x2={xBot} y2={G_V05.y0} stroke={color} strokeWidth={3} strokeLinecap="round" />
              <circle cx={gx(G_V05, V55.nGrid)} cy={gy(G_V05, m)} r={5.5} fill={color} stroke="#ffffff" strokeWidth={1.5} />
              <text x={xTop} y={46} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={color}>
                {`${f} Hz`}
              </text>
            </g>
          );
        })}

        {beat >= 1 && (
          <g opacity={moreAlpha}>
            <rect x={54} y={282} width={296} height={24} rx={8} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
            <text x={202} y={298} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={PAL.ink}>
              {hsub("Subir f adelanta n₁ sobre 1 000 r/min y sube el par")}
            </text>
          </g>
        )}
      </Axes>
    </svg>
  );
}

export function MgSetChallengeFigure({
  f,
  solved,
  onChangeF,
}: {
  f: number;
  solved: boolean;
  onChangeF: (nextF: number) => void;
}) {
  const snapF = (val: number) => Math.round(Math.max(V55.min, Math.min(V55.max, val)) / V55.step) * V55.step;
  const m = v55Torque(f);
  const n1 = field(f);
  const pOut = v55Power(f);
  const top = Math.max(G_V05.nMin, n1 - G_V05.mMax * V55.slip);
  const bottom = Math.min(G_V05.nMax, n1);
  const accent = m < 0 ? PAL.alert : solved ? PAL.nominal : PAL.primary;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: frecuencia del variador del grupo">
      <rect
        x={110}
        y={8}
        width={356}
        height={28}
        rx={8}
        fill={m < 0 ? PAL.alertTint : solved ? PAL.nominalTint : PAL.cardBg}
        stroke={m < 0 ? PAL.alert : solved ? PAL.nominal : PAL.cardBorder}
        strokeWidth={1}
      />
      <text
        x={288}
        y={26}
        textAnchor="middle"
        fontSize={10.5}
        fontWeight={700}
        fill={m < 0 ? PAL.alert : solved ? PAL.nominal : PAL.ink}
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        {hsub(`f ${es(f, 1)} Hz;  n₁ ${es(n1, 0)} r/min;  M ${plainRelation(m, 2)}·Mₙ;  P ${plainRelation(pOut, 1)} kW`)}
      </text>

      <Axes g={G_V05} yLabel="M/Mn">
        <VfdGridTicks g={G_V05} ticks={[900, 1000, 1100, 1200]} />

        <line x1={gx(G_V05, V55.nGrid)} x2={gx(G_V05, V55.nGrid)} y1={G_V05.y0} y2={G_V05.y1} stroke={PAL.secondary} strokeWidth={2.4} />
        <text x={gx(G_V05, V55.nGrid) + 6} y={G_V05.y1 + 10} fontSize={11} fontWeight={700} fill={PAL.secondary}>
          1 000 r/min (red)
        </text>

        <line x1={G_V05.x0} x2={G_V05.x1} y1={gy(G_V05, V55.target)} y2={gy(G_V05, V55.target)} stroke={PAL.nominal} strokeDasharray="4 4" strokeWidth={1.4} />
        <rect x={G_V05.x0 + 6} y={gy(G_V05, V55.target) - 22} width={58} height={18} rx={5} fill={PAL.nominalTint} stroke={PAL.nominal} strokeOpacity={0.45} strokeWidth={1} />
        <text x={G_V05.x0 + 35} y={gy(G_V05, V55.target) - 9} fontSize={10} fontWeight={700} fill={PAL.nominal} textAnchor="middle">
          {hsub("0,5·Mₙ")}
        </text>

        {top < bottom && (
          <line
            x1={gx(G_V05, top)}
            y1={gy(G_V05, (n1 - top) / V55.slip)}
            x2={gx(G_V05, bottom)}
            y2={gy(G_V05, (n1 - bottom) / V55.slip)}
            stroke={accent}
            strokeWidth={3}
            strokeLinecap="round"
          />
        )}
        {m >= 0 && m <= G_V05.mMax && (
          <circle cx={gx(G_V05, V55.nGrid)} cy={gy(G_V05, m)} r={5.5} fill={accent} stroke="#ffffff" strokeWidth={1.5} />
        )}
        {m < 0 && (
          <g>
            <rect x={54} y={282} width={250} height={24} rx={8} fill={PAL.alertTint} stroke={PAL.alert} strokeOpacity={0.5} strokeWidth={1} />
            <text x={179} y={298} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={PAL.alert}>
              campo &lt; 1 000 r/min: frena y toma potencia
            </text>
          </g>
        )}

        <DraggablePoint
          x={gx(G_V05, n1)}
          y={G_V05.y0}
          label={`frecuencia del variador: ${es(f, 1)} Hz`}
          color={accent}
          step={((30 * V55.step) / (G_V05.nMax - G_V05.nMin)) * (G_V05.x1 - G_V05.x0)}
          onMove={(mx) => onChangeF(snapF(gn(G_V05, mx) / 30))}
        />
      </Axes>
    </svg>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// V06 · Control vectorial (ejes d–q y MTPA)
// ═══════════════════════════════════════════════════════════════════════════

export function DqAxesRotorFigure({ beat }: { beat: number }) {
  const vecAlpha = useTween(beat >= 1 ? 1 : 0, beat, 360);
  const cx = 155;
  const cy = 160;
  const vx = cx + 52;
  const vy = cy - 66;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ejes d y q sobre el rotor">
      <Stator cx={cx} cy={cy} r={92} rotor={0} />

      {/* Ejes giratorios d y q */}
      <VecArrow x1={cx} y1={cy} x2={cx + 92} y2={cy} color={PAL.primary} width={2.6} head={8} />
      <text x={cx + 88} y={cy + 16} fontSize={12.5} fontWeight={700} fill={PAL.primary}>
        d
      </text>

      <VecArrow x1={cx} y1={cy} x2={cx} y2={cy - 92} color={PAL.nominal} width={2.6} head={8} />
      <text x={cx - 18} y={cy - 72} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={PAL.nominal}>
        q
      </text>

      {/* Proyecciones de I = Id + jIq */}
      {beat >= 1 && (
        <g opacity={vecAlpha}>
          <line x1={vx} y1={vy} x2={vx} y2={cy} stroke={PAL.muted} strokeDasharray="3 3" strokeWidth={1.3} />
          <line x1={cx} y1={vy} x2={vx} y2={vy} stroke={PAL.muted} strokeDasharray="3 3" strokeWidth={1.3} />
          <VecArrow x1={cx} y1={cy} x2={vx} y2={vy} color={PAL.flux} width={2.8} head={8.5} />
          <text x={vx + 8} y={vy - 4} fontSize={12.5} fontWeight={700} fill={PAL.flux}>
            I
          </text>
          <text x={q((cx + vx) / 2)} y={cy + 16} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.primary}>
            {hsub("I_d")}
          </text>
          <text x={cx - 8} y={q((cy + vy) / 2 + 4)} textAnchor="end" fontSize={11} fontWeight={700} fill={PAL.nominal}>
            {hsub("I_q")}
          </text>
        </g>
      )}

      {/* Tarjetas explicativas a la derecha */}
      <rect x={302} y={48} width={164} height={224} rx={12} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={384} y={76} textAnchor="middle" fontSize={12} fontWeight={700} fill={PAL.ink}>
        Sistema d–q del rotor
      </text>

      <rect x={316} y={96} width={136} height={46} rx={8} fill={PAL.primaryTint} stroke={PAL.primary} strokeOpacity={0.35} strokeWidth={1} />
      <text x={384} y={115} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.primary}>
        Eje d → flujo
      </text>
      <text x={384} y={132} textAnchor="middle" fontSize={10} fontWeight={600} fill={PAL.muted}>
        alineado con el imán/flujo
      </text>

      <rect x={316} y={154} width={136} height={46} rx={8} fill={PAL.nominalTint} stroke={PAL.nominal} strokeOpacity={0.35} strokeWidth={1} />
      <text x={384} y={173} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.nominal}>
        Eje q → par
      </text>
      <text x={384} y={190} textAnchor="middle" fontSize={10} fontWeight={600} fill={PAL.muted}>
        en cuadratura (90°)
      </text>

      <rect x={316} y={214} width={136} height={42} rx={8} fill={beat >= 1 ? PAL.fluxTint : "#ffffff"} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={384} y={233} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={beat >= 1 ? PAL.flux : PAL.muted}>
        {hsub(beat >= 1 ? "I = I_d + j·I_q" : "Giran solidarios")}
      </text>
      <text x={384} y={248} textAnchor="middle" fontSize={9.5} fontWeight={600} fill={PAL.muted}>
        {beat >= 1 ? "control en continua" : "corrientes constantes"}
      </text>
    </svg>
  );
}

export const O_V06 = { x: 240, y: 270 } as const;
export const S_V06 = 180;
const dqV06 = (d: number, qv: number) => ({ x: q(O_V06.x + d * S_V06), y: q(O_V06.y - qv * S_V06) });
const CIRCLE_V06 = Array.from({ length: 61 }, (_, k) => {
  const a = (Math.PI * k) / 60;
  const p = dqV06(Math.cos(a), Math.sin(a));
  return `${k ? "L" : "M"}${p.x},${p.y}`;
}).join(" ");

function DqPlane({ children }: { children?: ReactNode }) {
  return (
    <g>
      <g stroke="#e2e8f0" strokeWidth={0.8}>
        {[0.5, 1.0].map((v) => (
          <line key={`hq-${v}`} x1={52} x2={428} y1={dqV06(0, v).y} y2={dqV06(0, v).y} />
        ))}
        {[-0.5, 0.5].map((v) => (
          <line key={`vd-${v}`} x1={dqV06(v, 0).x} x2={dqV06(v, 0).x} y1={42} y2={O_V06.y} />
        ))}
      </g>
      <line x1={40} x2={446} y1={O_V06.y} y2={O_V06.y} stroke={PAL.ink} strokeWidth={1.3} />
      <line x1={O_V06.x} x2={O_V06.x} y1={O_V06.y} y2={30} stroke={PAL.ink} strokeWidth={1.3} />
      <polygon points="450,270 442,266.5 442,273.5" fill={PAL.ink} />
      <polygon points="240,26 236.5,34 243.5,34" fill={PAL.ink} />

      <text x={445} y={O_V06.y + 18} fontSize={11.5} fontWeight={600} fill={PAL.ink} textAnchor="end">
        {hsub("I_d (flujo)")}
      </text>
      <text x={O_V06.x + 8} y={38} fontSize={11.5} fontWeight={700} fill={PAL.ink}>
        {hsub("I_q (par)")}
      </text>
      <path d={CIRCLE_V06} fill="none" stroke={PAL.muted} strokeWidth={1.4} strokeDasharray="5 4" />
      <text x={86} y={165} fontSize={10.5} fontWeight={600} fill={PAL.muted} textAnchor="end">
        I nominal = 1
      </text>
      {children}
    </g>
  );
}

export function DqPlaneTorqueFigure({ beat }: { beat: number }) {
  const idVal = useTween(beat >= 1 ? 0 : 0.5, beat, 420);
  const tip = dqV06(idVal, 0.8);
  const iMag = Math.hypot(idVal, 0.8);

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Plano d–q con rectas de par constante">
      <DqPlane>
        {[0.4, 0.8].map((m) => (
          <g key={m}>
            <line x1={dqV06(-1, m).x} x2={dqV06(1, m).x} y1={dqV06(0, m).y} y2={dqV06(0, m).y} stroke={PAL.nominal} strokeDasharray="6 4" strokeWidth={1.5} />
            <text x={dqV06(1, m).x + 6} y={dqV06(0, m).y + 4} fontSize={10.5} fontWeight={700} fill={PAL.nominal} textAnchor="start">
              {`M = ${es(m, 1)}`}
            </text>
          </g>
        ))}

        <line x1={tip.x} y1={tip.y} x2={tip.x} y2={O_V06.y} stroke={PAL.muted} strokeDasharray="3 3" strokeWidth={1.1} />
        <VecArrow x1={O_V06.x} y1={O_V06.y} x2={tip.x} y2={tip.y} color={beat >= 1 ? PAL.nominal : PAL.flux} width={2.8} head={8.5} />
        <text x={tip.x + 8} y={tip.y - 6} fontSize={12} fontWeight={700} fill={beat >= 1 ? PAL.nominal : PAL.flux}>
          I
        </text>

        <rect
          x={14}
          y={14}
          width={158}
          height={64}
          rx={9}
          fill={beat >= 1 ? PAL.nominalTint : PAL.fluxTint}
          stroke={beat >= 1 ? PAL.nominal : PAL.flux}
          strokeOpacity={0.5}
          strokeWidth={1}
        />
        <text x={24} y={33} fontSize={10.5} fontWeight={700} fill={beat >= 1 ? PAL.nominal : PAL.flux} style={{ fontVariantNumeric: "tabular-nums" }}>
          {hsub(beat >= 1 ? "I_d = 0 (MTPA)" : `I_d = ${es(idVal, 2)} (no da par)`)}
        </text>
        <text x={24} y={50} fontSize={10.5} fontWeight={700} fill={PAL.ink} style={{ fontVariantNumeric: "tabular-nums" }}>
          {hsub(`I_q = 0,80;  |I| = ${es(iMag, 2)}`)}
        </text>
        <text x={24} y={66} fontSize={9.5} fontWeight={600} fill={PAL.muted}>
          {beat >= 1 ? "Mínima corriente para M = 0,8" : "Sobrecarga innecesaria"}
        </text>
      </DqPlane>
    </svg>
  );
}

export function MtpaChallengeFigure({
  id,
  iq,
  solved,
  onChange,
}: {
  id: number;
  iq: number;
  solved: boolean;
  onChange: (nextId: number, nextIq: number) => void;
}) {
  const snapV = (v: number, a: number, b: number) => Math.round(Math.max(a, Math.min(b, v)) / V56.step) / 10;
  const tip = dqV06(id, iq);
  const iMod = Math.hypot(id, iq);
  const over = iMod > 1 + 1e-6;
  const accent = solved ? PAL.nominal : over ? PAL.alert : PAL.secondary;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: vector de corriente en el plano d–q">
      <DqPlane>
        <rect
          x={14}
          y={14}
          width={148}
          height={66}
          rx={9}
          fill={solved ? PAL.nominalTint : over ? PAL.alertTint : PAL.cardBg}
          stroke={solved ? PAL.nominal : over ? PAL.alert : PAL.cardBorder}
          strokeWidth={1}
        />
        <text x={24} y={33} fontSize={10.5} fontWeight={700} fill={PAL.ink} style={{ fontVariantNumeric: "tabular-nums" }}>
          {`Id ${es(id, 1)}; Iq ${es(iq, 1)}`}
        </text>
        <text x={24} y={50} fontSize={10.5} fontWeight={700} fill={Math.abs(iq - V56.target) < 1e-6 ? PAL.nominal : PAL.ink} style={{ fontVariantNumeric: "tabular-nums" }}>
          {`Par M = ${es(iq, 1)} (meta 0,8)`}
        </text>
        <text x={24} y={67} fontSize={10.5} fontWeight={700} fill={accent} style={{ fontVariantNumeric: "tabular-nums" }}>
          {`|I| = ${plainRelation(iMod, 2)} ${over ? "> 1!" : ""}`}
        </text>

        <line x1={dqV06(-1, V56.target).x} x2={dqV06(1, V56.target).x} y1={dqV06(0, V56.target).y} y2={dqV06(0, V56.target).y} stroke={PAL.nominal} strokeDasharray="6 4" strokeWidth={1.6} />
        <text x={dqV06(1, V56.target).x} y={dqV06(0, V56.target).y - 6} fontSize={10.5} fontWeight={700} fill={PAL.nominal} textAnchor="end">
          M = 0,8
        </text>

        {/* Proyecciones ortogonales */}
        <line x1={tip.x} y1={tip.y} x2={tip.x} y2={O_V06.y} stroke={PAL.muted} strokeDasharray="3 3" strokeWidth={1} />
        <line x1={O_V06.x} y1={tip.y} x2={tip.x} y2={tip.y} stroke={PAL.muted} strokeDasharray="3 3" strokeWidth={1} />

        <VecArrow x1={O_V06.x} y1={O_V06.y} x2={tip.x} y2={tip.y} color={accent} width={2.8} head={8.5} />

        <DraggablePoint
          x={tip.x}
          y={tip.y}
          label={`vector de corriente: Id ${es(id, 1)}, Iq ${es(iq, 1)}`}
          color={accent}
          step={V56.step * S_V06}
          onMove={(mx, my) => onChange(snapV((mx - O_V06.x) / S_V06, V56.dMin, V56.dMax), snapV((O_V06.y - my) / S_V06, V56.qMin, V56.qMax))}
        />
      </DqPlane>
    </svg>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// V07 · Otros motores: motor universal y Dahlander
// ═══════════════════════════════════════════════════════════════════════════

const UNIVERSAL_CURVE = Array.from({ length: 61 }, (_, k) => k / 60)
  .map((t, k) => `${k ? "L" : "M"}${q(264 + t * 184)},${q(256 - 148 / (1 + 5.8 * t))}`)
  .join(" ");

export function UniversalMotorFigure({ beat }: { beat: number }) {
  const curveAlpha = useTween(beat >= 1 ? 1 : 0, beat, 380);

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Inductor en serie con el inducido de colector; curva par–velocidad">
      {/* Esquema serie CA/CC a la izquierda */}
      <rect x={14} y={24} width={218} height={248} rx={12} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={123} y={46} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PAL.ink}>
        Conexión serie (CA o CC)
      </text>

      <g stroke={PAL.ink} strokeWidth={1.8} fill="none" strokeLinejoin="round">
        <polyline points="48,136 48,78 96,78" />
        <polyline points="136,78 182,78 182,126" />
        <polyline points="182,190 182,228 48,228 48,166" />
      </g>

      <AcSource cx={48} cy={151} r={15} color={PAL.primary} />
      <text x={66} y={182} textAnchor="start" fontSize={10} fontWeight={700} fill={PAL.primary}>
        CA / CC
      </text>

      <IecInductor cx={116} cy={78} color={PAL.primary} length={40} />
      <text x={116} y={64} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={PAL.primary}>
        inductor serie
      </text>
      <VecArrow x1={62} y1={68} x2={88} y2={68} color={PAL.flux} width={1.8} head={6} />
      <text x={75} y={60} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={PAL.flux}>
        I
      </text>

      {/* Inducido con colector y escobillas */}
      <circle cx={182} cy={158} r={24} fill={PAL.secondaryTint} stroke={PAL.secondary} strokeWidth={2.2} />
      <circle cx={182} cy={158} r={10} fill="#ffffff" stroke={PAL.secondary} strokeWidth={1.3} />
      <rect x={176} y={126} width={12} height={8} rx={1.5} fill={PAL.ink} />
      <rect x={176} y={182} width={12} height={8} rx={1.5} fill={PAL.ink} />
      <Terminal cx={182} cy={126} color={PAL.secondary} />
      <Terminal cx={182} cy={190} color={PAL.secondary} />
      <text x={148} y={162} textAnchor="end" fontSize={10.5} fontWeight={700} fill={PAL.secondary}>
        inducido
      </text>

      <text x={123} y={254} textAnchor="middle" fontSize={10} fontWeight={600} fill={PAL.muted}>
        {hsub("M ∝ Φ·I ∝ I² ≥ 0 siempre")}
      </text>

      {/* Curva par–velocidad a la derecha */}
      <g opacity={beat >= 1 ? curveAlpha : 0.25}>
        <rect x={244} y={24} width={222} height={248} rx={12} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
        <text x={355} y={46} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PAL.ink}>
          Característica M(n)
        </text>
        <g stroke="#e2e8f0" strokeWidth={0.8}>
          {[140, 180, 220].map((y) => (
            <line key={y} x1={264} x2={448} y1={y} y2={y} />
          ))}
        </g>
        <line x1={264} y1={256} x2={450} y2={256} stroke={PAL.ink} strokeWidth={1.3} />
        <line x1={264} y1={256} x2={264} y2={76} stroke={PAL.ink} strokeWidth={1.3} />
        <polygon points="454,256 446,252.5 446,259.5" fill={PAL.ink} />
        <polygon points="264,72 260.5,80 267.5,80" fill={PAL.ink} />
        <text x={450} y={268} textAnchor="end" fontSize={10} fontWeight={600} fill={PAL.muted}>
          velocidad n
        </text>
        <text x={270} y={84} fontSize={10.5} fontWeight={700} fill={PAL.ink}>
          par M
        </text>

        <path d={UNIVERSAL_CURVE} fill="none" stroke={PAL.alert} strokeWidth={3} strokeLinecap="round" />
        <circle cx={264} cy={108} r={4.5} fill={PAL.alert} />
        <rect x={294} y={86} width={154} height={36} rx={7} fill={PAL.alertTint} stroke={PAL.alert} strokeOpacity={0.45} strokeWidth={1} />
        <text x={371} y={101} textAnchor="middle" fontSize={10} fontWeight={700} fill={PAL.alert}>
          Arranque muy fuerte
        </text>
        <text x={371} y={115} textAnchor="middle" fontSize={9.5} fontWeight={600} fill={PAL.ink}>
          cae rápido con la carga
        </text>
      </g>

      <rect x={24} y={282} width={432} height={26} rx={8} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={240} y={299} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={PAL.ink}>
        {beat >= 1
          ? "Pequeñas potencias (taladros, batidoras); desgaste y chispas en escobillas"
          : "Al invertir la tensión alterna cambian inductor e inducido a la vez"}
      </text>
    </svg>
  );
}

export function DahlanderPolesFigure({ beat }: { beat: number }) {
  const fastAlpha = useTween(beat >= 1 ? 1 : 0, beat, 360);
  const fast = beat >= 1;
  const poles = fast ? ["N", "S"] : ["N", "S", "N", "S"];
  const cx = 148;
  const cy = 208;
  const R = 68;

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Las dos mitades de una fase crean cuatro polos o dos según el sentido de la corriente"
    >
      {/* Mitades de devanado arriba */}
      <rect x={22} y={18} width={436} height={86} rx={11} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={240} y={37} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.ink}>
        Cada fase tiene dos mitades con toma media
      </text>

      <line x1={62} x2={198} y1={68} y2={68} stroke={PAL.primary} strokeWidth={1.8} />
      <IecInductor cx={130} cy={68} color={PAL.primary} length={52} />
      <VecArrow x1={74} y1={54} x2={106} y2={54} color={PAL.primary} width={2} head={6.5} />
      <text x={130} y={92} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={PAL.primary}>
        mitad 1
      </text>

      <Terminal cx={240} cy={68} color={PAL.ink} />

      <line x1={282} x2={418} y1={68} y2={68} stroke={fast ? PAL.alert : PAL.primary} strokeWidth={1.8} />
      <IecInductor cx={350} cy={68} color={fast ? PAL.alert : PAL.primary} length={52} />
      {fast ? (
        <VecArrow x1={406} y1={54} x2={374} y2={54} color={PAL.alert} width={2} head={6.5} />
      ) : (
        <VecArrow x1={374} y1={54} x2={406} y2={54} color={PAL.primary} width={2} head={6.5} />
      )}
      <text x={350} y={92} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={fast ? PAL.alert : PAL.primary}>
        {fast ? "mitad 2 (invertida)" : "mitad 2 (mismo sentido)"}
      </text>

      {/* Corona polar magnética abajo izquierda */}
      <circle cx={cx} cy={cy} r={R + 14} fill={PAL.steelMid} stroke={PAL.steelStroke} strokeWidth={1.4} />
      <circle cx={cx} cy={cy} r={R - 14} fill="#ffffff" stroke={PAL.steelStroke} strokeWidth={1.1} />
      {poles.map((p, k) => {
        const ang = (k * 2 * Math.PI) / poles.length - Math.PI / 2;
        const px = q(cx + R * Math.cos(ang));
        const py = q(cy + R * Math.sin(ang));
        const col = p === "N" ? PAL.primary : PAL.alert;
        return (
          <g key={`${poles.length}-${k}`} opacity={fast ? 0.25 + 0.75 * fastAlpha : 1}>
            <circle cx={px} cy={py} r={16} fill={col} stroke="#ffffff" strokeWidth={1.5} />
            <text x={px} y={py + 5} textAnchor="middle" fontSize={13} fontWeight={700} fill="#ffffff">
              {hsub(p)}
            </text>
          </g>
        );
      })}
      <text x={cx} y={cy + 4} textAnchor="middle" fontSize={12} fontWeight={700} fill={PAL.ink} style={{ fontVariantNumeric: "tabular-nums" }}>
        {fast ? "2 polos" : "4 polos"}
      </text>

      {/* Tarjeta comparativa derecha */}
      <rect x={254} y={124} width={204} height={164} rx={12} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={356} y={150} textAnchor="middle" fontSize={12} fontWeight={700} fill={PAL.ink}>
        Relación de velocidades 1:2
      </text>

      <rect
        x={268}
        y={166}
        width={176}
        height={48}
        rx={8}
        fill={!fast ? PAL.primaryTint : "#ffffff"}
        stroke={!fast ? PAL.primary : PAL.cardBorder}
        strokeWidth={!fast ? 1.5 : 1}
      />
      <text x={356} y={186} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.primary} style={{ fontVariantNumeric: "tabular-nums" }}>
        Lenta (Δ): 4 polos
      </text>
      <text x={356} y={203} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={PAL.muted} style={{ fontVariantNumeric: "tabular-nums" }}>
        1 500 r/min a 50 Hz
      </text>

      <rect
        x={268}
        y={224}
        width={176}
        height={48}
        rx={8}
        fill={fast ? PAL.nominalTint : "#ffffff"}
        stroke={fast ? PAL.nominal : PAL.cardBorder}
        strokeWidth={fast ? 1.5 : 1}
      />
      <text x={356} y={244} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.nominal} style={{ fontVariantNumeric: "tabular-nums" }}>
        Rápida (YY): 2 polos
      </text>
      <text x={356} y={261} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={PAL.muted} style={{ fontVariantNumeric: "tabular-nums" }}>
        3 000 r/min a 50 Hz
      </text>
    </svg>
  );
}
