"use client";

import { useState, type KeyboardEvent } from "react";
import { DraggablePoint } from "../primitives";
import { useTween } from "../tween";
import { plainRelation } from "../format";
import { Toggle, q } from "./dibujo";
import { Connection } from "./L06Trifasico";
import {
  Axes,
  Stator,
  curvePath,
  gn,
  gx,
  gy,
  type Graph,
} from "./motor";
import {
  GaugeBar,
  IecInductor,
  IecResistor,
  PAL,
  Terminal,
  VecArrow,
  useSvgPrefix,
} from "./tema1-primitivas";
import {
  M31,
  M32,
  M33,
  M34,
  fanTorque,
  linearTorque,
  m31N1,
  torque,
  type Conn,
} from "./asincrona";
import { es } from "./transformador";

import { hsub } from "../svg-sub";
/** Ilustraciones técnicas para el Tema 3 (Motores I) de Máquinas Eléctricas. */

// ── M01 · Campo giratorio y deslizamiento ────────────────────────────────

export function RotatingFieldFigure({ beat }: { beat: number }) {
  const fieldDeg = useTween(-120 * beat, beat, 420);
  const phases = [
    { name: "U", color: PAL.primary, active: beat === 0 },
    { name: "V", color: PAL.nominal, active: beat === 1 },
    { name: "W", color: PAL.alert, active: beat === 2 },
  ];
  const captions = [
    "t = 0; máxima corriente en U",
    "t = T/3; máxima en V (avanza 120°)",
    "t = 2T/3; máxima en W (completa la vuelta)",
  ];

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Estátor con tres bobinas y el campo giratorio"
    >
      <Stator cx={240} cy={136} r={82} field={fieldDeg} />

      {/* Insignia superior derecha de velocidad síncrona */}
      <rect x={348} y={14} width={118} height={26} rx={13} fill={PAL.secondaryTint} stroke="#7e3fa044" strokeWidth={1} />
      <text x={407} y={31} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.secondary}>
        {hsub("n₁ = 60·f / p")}
      </text>

      {/* Tarjeta inferior de fase activa */}
      <rect x={22} y={260} width={436} height={46} rx={10} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      {phases.map((p, idx) => {
        const px = 42 + idx * 32;
        return (
          <g key={p.name}>
            <circle
              cx={px}
              cy={283}
              r={11}
              fill={p.active ? p.color : "#ffffff"}
              stroke={p.color}
              strokeWidth={p.active ? 2 : 1.2}
              opacity={p.active ? 1 : 0.45}
            />
            <text
              x={px}
              y={283}
              textAnchor="middle"
              dominantBaseline="central"
              fontSize={11}
              fontWeight={700}
              fill={p.active ? "#ffffff" : p.color}
            >
              {hsub(p.name)}
            </text>
          </g>
        );
      })}
      <text x={144} y={287} fontSize={11.5} fontWeight={600} fill={PAL.ink}>
        {captions[beat] ?? captions[0]}
      </text>
    </svg>
  );
}

export function RotorSlipFigure({ beat }: { beat: number }) {
  const rotorDeg = useTween(beat >= 1 ? -4 : 12, beat, 420);
  const detailAlpha = useTween(beat >= 1 ? 1 : 0, beat, 380);

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="El campo y el rotor giran a velocidades distintas"
    >
      <Stator cx={148} cy={158} r={84} field={24} rotor={rotorDeg} />

      {/* Tarjeta superior derecha: campo vs rotor */}
      <rect x={286} y={22} width={180} height={98} rx={10} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={300} y={44} fontSize={11.5} fontWeight={700} fill={PAL.ink}>
        Velocidades
      </text>
      <circle cx={306} cy={66} r={5} fill={PAL.secondary} />
      <text x={318} y={70} fontSize={11.5} fontWeight={600} fill={PAL.secondary}>
        {hsub("Campo del estátor: n₁")}
      </text>
      <circle cx={306} cy={90} r={5} fill={PAL.flux} />
      <text x={318} y={94} fontSize={11.5} fontWeight={600} fill={PAL.flux}>
        {hsub(beat >= 1 ? "Rotor (atrás): n < n₁" : "Rotor de jaula: n")}
      </text>
      <text x={300} y={111} fontSize={10.5} fill={PAL.muted}>
        {hsub(beat >= 1 ? "Corta el flujo a n₁ − n" : "Necesita diferencia de giro")}
      </text>

      {/* Tarjeta media: deslizamiento */}
      <rect x={286} y={132} width={180} height={82} rx={10} fill={PAL.secondaryTint} stroke="#7e3fa044" strokeWidth={1} />
      <text x={376} y={154} textAnchor="middle" fontSize={12} fontWeight={700} fill={PAL.secondary}>
        {hsub("s = (n₁ − n) / n₁")}
      </text>
      <text x={376} y={176} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PAL.ink}>
        {hsub("f₂ = s · f")}
      </text>
      <text x={376} y={198} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={PAL.muted}>
        Marcha normal: s ≈ 1–6 %
      </text>

      {/* Tarjeta inferior: arranque (Paso 2) */}
      <g opacity={0.25 + 0.75 * detailAlpha}>
        <rect x={286} y={226} width={180} height={70} rx={10} fill={PAL.fluxTint} stroke="#b4530944" strokeWidth={1} />
        <text x={376} y={248} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PAL.flux}>
          Arranque (n = 0)
        </text>
        <text x={376} y={268} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PAL.ink}>
          {hsub("s = 1; f₂ = f")}
        </text>
        <text x={376} y={285} textAnchor="middle" fontSize={10} fill={PAL.muted}>
          {hsub("si n = n₁ → s = 0, sin par")}
        </text>
      </g>
    </svg>
  );
}

export function TwoWaysFieldFigure({ beat }: { beat: number }) {
  const rightAlpha = useTween(beat >= 1 ? 1 : 0, beat, 380);

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Estátor trifásico con campo giratorio y un imán que se hace girar"
    >
      {/* Tarjeta izquierda: bobinas fijas */}
      <rect x={14} y={14} width={218} height={292} rx={12} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={123} y={36} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={PAL.primary}>
        1; Bobinas fijas (estátor)
      </text>
      <Stator cx={123} cy={142} r={54} field={60} />
      <rect x={28} y={248} width={190} height={44} rx={8} fill="#ffffff" stroke="#1d5bbf33" strokeWidth={1} />
      <text x={123} y={267} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.primary}>
        Corrientes trifásicas a 120°
      </text>
      <text x={123} y={283} textAnchor="middle" fontSize={10.5} fill={PAL.muted}>
        El campo gira sin partes móviles
      </text>

      {/* Tarjeta derecha: imán movido mecánicamente */}
      <g opacity={0.28 + 0.72 * rightAlpha}>
        <rect x={248} y={14} width={218} height={292} rx={12} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
        <text x={357} y={36} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={PAL.secondary}>
          2; Imán giratorio (síncrona)
        </text>

        <circle cx={357} cy={142} r={58} fill="#ffffff" stroke={PAL.cardBorder} strokeWidth={1.5} strokeDasharray="5 4" />
        <g transform="rotate(-28 357 142)">
          <rect x={305} y={127} width={52} height={30} rx={4} fill={PAL.alert} opacity={0.86} />
          <rect x={357} y={127} width={52} height={30} rx={4} fill={PAL.primary} opacity={0.86} />
          <text x={331} y={147} textAnchor="middle" fontSize={13} fill="#ffffff" fontWeight={700}>
            S
          </text>
          <text x={383} y={147} textAnchor="middle" fontSize={13} fill="#ffffff" fontWeight={700}>
            N
          </text>
        </g>
        <circle cx={357} cy={142} r={7} fill="#ffffff" stroke={PAL.ink} strokeWidth={2} />

        {/* Arco de giro */}
        <path d="M396,86 A68,68 0 0 1 424,158" fill="none" stroke={PAL.secondary} strokeWidth={2.2} strokeLinecap="round" />
        <polygon points="424,162 418,150 430,152" fill={PAL.secondary} />
        <text x={425} y={96} fontSize={11} fontWeight={700} fill={PAL.secondary}>
          {hsub("n = n₁")}
        </text>

        <rect x={262} y={248} width={190} height={44} rx={8} fill="#ffffff" stroke="#7e3fa033" strokeWidth={1} />
        <text x={357} y={267} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.secondary}>
          Imán o rotor c. c. de turbina
        </text>
        <text x={357} y={283} textAnchor="middle" fontSize={10.5} fill={PAL.muted}>
          En inducción el rotor se induce
        </text>
      </g>
    </svg>
  );
}

const MMF_X0 = 56;
const MMF_W = 392;
const MMF_Y0 = 142;

const steppedMmfPath = (k: number) =>
  Array.from({ length: 12 }, (_, i) => i)
    .flatMap((i) => {
      const level = Math.round(Math.sin(((i + 0.5) / 12) * 2 * Math.PI) * 3) / 3;
      const y = q(MMF_Y0 - 54 * k * level);
      return [
        [q(MMF_X0 + (i / 12) * MMF_W), y],
        [q(MMF_X0 + ((i + 1) / 12) * MMF_W), y],
      ];
    })
    .map(([x, y], i) => `${i ? "L" : "M"}${x},${y}`)
    .join(" ");

const idealSinePath = (k: number) =>
  Array.from({ length: 61 }, (_, i) => i / 60)
    .map((t, i) => {
      const x = q(MMF_X0 + t * MMF_W);
      const y = q(MMF_Y0 - 56 * k * Math.sin(t * 2 * Math.PI));
      return `${i ? "L" : "M"}${x},${y}`;
    })
    .join(" ");

export function DistributedMmfFigure({ beat }: { beat: number }) {
  const scaledAlpha = useTween(beat >= 1 ? 1 : 0, beat, 400);
  const [visible, setVisible] = useState({ rect: true, dist: true, sine: true, scaled: true });
  const toggle = (k: keyof typeof visible) => setVisible((v) => ({ ...v, [k]: !v[k] }));
  const onKey = (k: keyof typeof visible) => (e: KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggle(k);
    }
  };

  const legendItems: {
    key: "rect" | "dist" | "sine";
    x: number;
    w: number;
    label: string;
    color: string;
    strokeWidth: number;
    dash?: string;
  }[] = [
    { key: "rect", x: 30, w: 164, label: "1 bobina (rectangular)", color: PAL.muted, strokeWidth: 2, dash: "5 3" },
    { key: "dist", x: 198, w: 146, label: "Devanado repartido", color: PAL.primary, strokeWidth: 2.7 },
    { key: "sine", x: 348, w: 104, label: "Senoide ideal", color: PAL.nominal, strokeWidth: 2, dash: "3 3" },
  ];

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Fuerza magnetomotriz de una bobina y de un devanado distribuido"
    >
      {/* Rejilla de fondo */}
      <g stroke="#e2e8f0" strokeWidth={0.8}>
        {[-80, -40, 40, 80].map((dy) => (
          <line key={dy} x1={MMF_X0} y1={MMF_Y0 + dy} x2={MMF_X0 + MMF_W} y2={MMF_Y0 + dy} />
        ))}
        {[0.5, 1].map((f) => (
          <line key={f} x1={q(MMF_X0 + f * MMF_W)} y1={42} x2={q(MMF_X0 + f * MMF_W)} y2={236} />
        ))}
      </g>

      {/* Ejes */}
      <line x1={MMF_X0} y1={MMF_Y0} x2={MMF_X0 + MMF_W + 10} y2={MMF_Y0} stroke={PAL.ink} strokeWidth={1.2} />
      <line x1={MMF_X0} y1={236} x2={MMF_X0} y2={38} stroke={PAL.ink} strokeWidth={1.2} />
      <text x={MMF_X0 + 8} y={44} fontSize={11.5} fontWeight={700} fill={PAL.ink}>
        Fmm
      </text>
      <text x={MMF_X0 + MMF_W + 6} y={MMF_Y0 - 8} textAnchor="end" fontSize={10.5} fontWeight={600} fill={PAL.muted}>
        2π (espacio)
      </text>

      {/* Bobina concentrada (rectangular) */}
      {visible.rect && (
        <path
          d={`M${MMF_X0},${MMF_Y0} L${MMF_X0},${MMF_Y0 - 54} L${q(MMF_X0 + MMF_W / 2)},${MMF_Y0 - 54} L${q(MMF_X0 + MMF_W / 2)},${MMF_Y0 + 54} L${MMF_X0 + MMF_W},${MMF_Y0 + 54} L${MMF_X0 + MMF_W},${MMF_Y0}`}
          fill="none"
          stroke={PAL.muted}
          strokeWidth={1.8}
          strokeDasharray="6 4"
        />
      )}

      {/* Devanado repartido y senoide fundamental */}
      {visible.dist && <path d={steppedMmfPath(1)} fill="none" stroke={PAL.primary} strokeWidth={2.7} />}
      {visible.sine && <path d={idealSinePath(1)} fill="none" stroke={PAL.nominal} strokeWidth={1.7} strokeDasharray="3 3" />}

      {/* Con más corriente (Paso 2) */}
      {scaledAlpha > 0.02 && (
        <g opacity={scaledAlpha}>
          {visible.scaled && <path d={steppedMmfPath(1.42)} fill="none" stroke={PAL.secondary} strokeWidth={2.4} />}
          <g
            role="button"
            tabIndex={0}
            aria-pressed={visible.scaled}
            aria-label="Mostrar u ocultar curva escalada +42 % I"
            data-notebook-interactive
            style={{ cursor: "pointer" }}
            opacity={visible.scaled ? 1 : 0.45}
            onClick={() => toggle("scaled")}
            onKeyDown={onKey("scaled")}
          >
            <rect x={286} y={32} width={174} height={24} rx={12} fill={PAL.secondaryTint} stroke="#7e3fa044" strokeWidth={1} />
            <text
              x={373}
              y={48}
              textAnchor="middle"
              fontSize={11}
              fontWeight={700}
              fill={PAL.secondary}
              textDecoration={visible.scaled ? undefined : "line-through"}
            >
              +42 % I → misma proporción
            </text>
          </g>
        </g>
      )}

      {/* Leyenda inferior interactiva */}
      <rect x={22} y={254} width={436} height={54} rx={10} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      {legendItems.map((item) => {
        const active = visible[item.key];
        return (
          <g
            key={item.key}
            role="button"
            tabIndex={0}
            aria-pressed={active}
            aria-label={`Mostrar u ocultar ${item.label}`}
            data-notebook-interactive
            style={{ cursor: "pointer" }}
            opacity={active ? 1 : 0.42}
            onClick={() => toggle(item.key)}
            onKeyDown={onKey(item.key)}
          >
            <rect
              x={item.x}
              y={261}
              width={item.w}
              height={22}
              rx={6}
              fill={active ? "#ffffff" : "transparent"}
              stroke={active ? PAL.cardBorder : "transparent"}
              strokeWidth={1}
            />
            <line
              x1={item.x + 8}
              y1={272}
              x2={item.x + 26}
              y2={272}
              stroke={item.color}
              strokeWidth={item.strokeWidth}
              strokeDasharray={item.dash}
            />
            <text
              x={item.x + 32}
              y={276}
              fontSize={10.5}
              fontWeight={600}
              fill={item.color}
              textDecoration={active ? undefined : "line-through"}
            >
              {item.label}
            </text>
          </g>
        );
      })}
      <text x={240} y={298} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={beat >= 1 ? PAL.secondary : PAL.ink}>
        {beat >= 1
          ? "La corriente solo escala la amplitud: los armónicos dependen del diseño del devanado"
          : "Repartir en ranuras y acortar el paso reduce los armónicos 5.º y 7.º"}
      </text>
    </svg>
  );
}

const AX = { x0: 50, x1: 430, y: 270 };
const m1ToX = (n: number) => q(AX.x0 + ((n - M31.min) / (M31.max - M31.min)) * (AX.x1 - AX.x0));
const m1ToN = (x: number) => {
  const raw = M31.min + ((x - AX.x0) / (AX.x1 - AX.x0)) * (M31.max - M31.min);
  return Math.round(Math.max(M31.min, Math.min(M31.max, raw)) / M31.step) * M31.step;
};

export function SlipChallengeFigure({
  n,
  s,
  f2,
  solved,
  onChangeN,
}: {
  n: number;
  s: number;
  f2: number;
  solved: boolean;
  onChangeN: (nextN: number) => void;
}) {
  const statusColor = solved ? PAL.nominal : PAL.flux;

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Reto: velocidad del rotor de un motor de 4 polos"
    >
      <Stator cx={148} cy={112} r={62} field={0} rotor={-300 * s} />

      {/* Tarjetas de lectura en vivo */}
      <rect x={274} y={20} width={190} height={182} rx={10} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={369} y={40} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PAL.muted}>
        {hsub("4 polos; 50 Hz; n₁ = 1 500 r/min")}
      </text>

      <rect x={288} y={52} width={162} height={38} rx={8} fill="#ffffff" stroke={PAL.cardBorder} strokeWidth={1} />
      <text
        x={369}
        y={75}
        textAnchor="middle"
        fontSize={12.5}
        fontWeight={700}
        fill={PAL.ink}
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        {`n = ${es(n, 0)} r/min`}
      </text>

      <rect x={288} y={98} width={162} height={38} rx={8} fill={PAL.secondaryTint} stroke="#7e3fa044" strokeWidth={1} />
      <text
        x={369}
        y={121}
        textAnchor="middle"
        fontSize={12.5}
        fontWeight={700}
        fill={PAL.secondary}
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        {`s ${plainRelation(s * 100, 1)} %`}
      </text>

      <rect
        x={288}
        y={144}
        width={162}
        height={44}
        rx={8}
        fill={solved ? PAL.nominalTint : PAL.fluxTint}
        stroke={statusColor}
        strokeOpacity={0.45}
        strokeWidth={1}
      />
      <text
        x={369}
        y={164}
        textAnchor="middle"
        fontSize={13}
        fontWeight={700}
        fill={statusColor}
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        {hsub(`f₂ ${plainRelation(f2, 2)} Hz`)}
      </text>
      <text x={369} y={180} textAnchor="middle" fontSize={10} fontWeight={600} fill={PAL.muted}>
        objetivo: 2,00 Hz
      </text>

      {/* Eje arrastrable */}
      <rect x={AX.x0} y={AX.y - 4} width={AX.x1 - AX.x0} height={8} rx={4} fill={PAL.track} stroke="#cbd5e1" strokeWidth={0.9} />
      {[1300, 1350, 1400, 1450, 1500].map((tick) => {
        const tx = m1ToX(tick);
        const isSync = tick === m31N1;
        return (
          <g key={tick}>
            <line x1={tx} x2={tx} y1={AX.y - 7} y2={AX.y + 7} stroke={isSync ? PAL.secondary : PAL.muted} strokeWidth={isSync ? 1.8 : 1.2} />
            <text x={tx} y={AX.y + 24} textAnchor="middle" fontSize={11} fontWeight={isSync ? 700 : 500} fill={isSync ? PAL.secondary : PAL.muted}>
              {hsub(isSync ? "n₁ = 1 500" : es(tick, 0))}
            </text>
          </g>
        );
      })}

      <DraggablePoint
        x={m1ToX(n)}
        y={AX.y}
        label={`velocidad del rotor: ${es(n, 0)} r/min`}
        color={statusColor}
        step={(M31.step / (M31.max - M31.min)) * (AX.x1 - AX.x0)}
        onMove={(mx) => onChangeN(m1ToN(mx))}
      />
    </svg>
  );
}

// ── M02 · Circuito equivalente y par ─────────────────────────────────────

export function InductionCircuitFigure({ beat }: { beat: number }) {
  const rotorAlpha = useTween(beat >= 1 ? 1 : 0, beat, 400);
  const busTop = 94;
  const busBot = 228;

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Circuito equivalente por fase del motor de inducción"
    >
      {/* Cabecera */}
      <rect x={28} y={14} width={424} height={26} rx={13} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={240} y={31} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PAL.ink}>
        {hsub("Circuito equivalente por fase (sin R_Fe)")}
      </text>

      {/* Zona estátor */}
      <rect x={68} y={56} width={128} height={58} rx={10} fill={PAL.primaryTint} stroke="#1d5bbf44" strokeWidth={1} />
      <text x={132} y={128} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={PAL.primary}>
        Estátor
      </text>

      {/* Zona magnetizante */}
      <rect x={204} y={114} width={82} height={96} rx={10} fill={PAL.secondaryTint} stroke="#7e3fa044" strokeWidth={1} />
      <text x={245} y={244} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={PAL.secondary}>
        Magnetización
      </text>

      {/* Hilos principales */}
      <g stroke={PAL.ink} strokeWidth={1.7} fill="none">
        <line x1={46} y1={busTop} x2={81} y2={busTop} />
        <line x1={115} y1={busTop} x2={138} y2={busTop} />
        <line x1={178} y1={busTop} x2={296} y2={busTop} />
        <line x1={46} y1={busBot} x2={296} y2={busBot} />
        <line x1={238} y1={busTop} x2={238} y2={141} stroke={PAL.secondary} />
        <line x1={238} y1={181} x2={238} y2={busBot} stroke={PAL.secondary} />
      </g>
      <circle cx={238} cy={busTop} r={3} fill={PAL.ink} />
      <circle cx={238} cy={busBot} r={3} fill={PAL.ink} />

      <Terminal cx={44} cy={busTop} color={PAL.primary} />
      <Terminal cx={44} cy={busBot} color={PAL.primary} />
      <VecArrow x1={28} y1={busBot - 16} x2={28} y2={busTop + 16} color={PAL.primary} width={1.6} head={6.5} />
      <text x={17} y={165} textAnchor="middle" fontSize={13} fontWeight={700} fill={PAL.primary}>
        U<tspan baselineShift="sub" fontSize="0.72em">f</tspan>
      </text>

      <IecResistor cx={98} cy={busTop} color={PAL.primary} />
      <text x={98} y={76} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PAL.primary}>
        R<tspan baselineShift="sub" fontSize="0.72em">1</tspan>
      </text>
      <IecInductor cx={158} cy={busTop} color={PAL.primary} />
      <text x={158} y={76} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PAL.primary}>
        X<tspan baselineShift="sub" fontSize="0.72em">1</tspan>
      </text>

      <IecInductor cx={238} cy={161} color={PAL.secondary} vertical />
      <text x={252} y={165} fontSize={11.5} fontWeight={700} fill={PAL.secondary}>
        X<tspan baselineShift="sub" fontSize="0.72em">μ</tspan>
      </text>
      <VecArrow x1={222} y1={122} x2={222} y2={148} color={PAL.secondary} width={1.5} head={6} />
      <text x={215} y={138} textAnchor="end" fontSize={10.5} fontWeight={700} fill={PAL.secondary}>
        I<tspan baselineShift="sub" fontSize="0.72em">μ</tspan>
      </text>

      {/* Bloque del rotor reducido (Paso 2) */}
      {rotorAlpha > 0.02 && (
        <g opacity={rotorAlpha}>
          <rect x={296} y={56} width={166} height={192} rx={10} fill={PAL.fluxTint} stroke="#b4530944" strokeWidth={1.1} />
          <text x={379} y={72} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={PAL.flux}>
            Rotor reducido
          </text>

          <g stroke={PAL.flux} strokeWidth={1.7} fill="none">
            <line x1={296} y1={busTop} x2={322} y2={busTop} />
            <line x1={362} y1={busTop} x2={414} y2={busTop} />
            <line x1={414} y1={busTop} x2={414} y2={144} />
            <line x1={414} y1={178} x2={414} y2={busBot} />
            <line x1={296} y1={busBot} x2={414} y2={busBot} />
          </g>

          <IecInductor cx={342} cy={busTop} color={PAL.flux} />
          <text x={342} y={84} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PAL.flux}>
            X′<tspan baselineShift="sub" fontSize="0.72em">2</tspan>
          </text>

          <IecResistor cx={414} cy={161} color={PAL.flux} vertical fill="#ffffff" />
          <text x={428} y={165} fontSize={11.5} fontWeight={700} fill={PAL.flux}>
            R′<tspan baselineShift="sub" fontSize="0.72em">2</tspan>/s
          </text>

          <VecArrow x1={296} y1={112} x2={326} y2={112} color={PAL.flux} width={1.5} head={6} />
          <text x={311} y={127} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={PAL.flux}>
            {hsub("I′₂")}
          </text>
        </g>
      )}

      {/* Pastilla inferior resumen */}
      <rect x={28} y={270} width={424} height={34} rx={10} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={240} y={291} textAnchor="middle" fontSize={11} fontWeight={600} fill={beat >= 1 ? PAL.flux : PAL.ink}>
        {hsub(beat >= 1
          ? "R′₂/s = R′₂ (cobre del rotor) + R′₂·(1−s)/s (carga mecánica)"
          : "La rama paralelo X_μ crea el flujo magnético giratorio")}
      </text>
    </svg>
  );
}

const M2_G: Graph = { x0: 54, x1: 434, y0: 266, y1: 42, nMin: 0, nMax: 1500, mMax: 220 };

export function TorqueSpeedCurveFigure({ beat }: { beat: number }) {
  const startAlpha = useTween(beat >= 1 ? 1 : 0, beat, 380);
  const workAlpha = useTween(beat >= 2 ? 1 : 0, beat, 400);
  const xPeak = gx(M2_G, 1240);
  const yPeak = gy(M2_G, torque(1240));
  const xStart = gx(M2_G, 0);
  const yStart = gy(M2_G, torque(0));

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Curva par–velocidad del motor"
    >
      {/* Zona estable de trabajo (Paso 3) */}
      {workAlpha > 0.02 && (
        <rect
          x={xPeak}
          y={M2_G.y1}
          width={M2_G.x1 - xPeak}
          height={M2_G.y0 - M2_G.y1}
          fill={PAL.nominalTint}
          opacity={0.75 * workAlpha}
        />
      )}

      <Axes g={M2_G} yLabel="M (N·m)">
        {[0, 500, 1000, 1500].map((tick) => (
          <text key={tick} x={gx(M2_G, tick)} y={M2_G.y0 + 18} textAnchor="middle" fontSize={10.5} fill={PAL.muted}>
            {es(tick, 0)}
          </text>
        ))}
        {[50, 100, 150, 200].map((mTick) => (
          <text key={mTick} x={M2_G.x0 - 8} y={gy(M2_G, mTick) + 4} textAnchor="end" fontSize={10.5} fill={PAL.muted}>
            {hsub(mTick)}
          </text>
        ))}
      </Axes>

      <path d={curvePath(M2_G, (n) => torque(n), 0, 1499.5, 100)} fill="none" stroke={PAL.primary} strokeWidth={3} strokeLinecap="round" />

      {/* Arranque (Paso 2) */}
      {startAlpha > 0.02 && (
        <g opacity={startAlpha}>
          <circle cx={xStart} cy={yStart} r={8} fill={PAL.fluxTint} stroke={PAL.flux} strokeWidth={1.3} />
          <circle cx={xStart} cy={yStart} r={4.2} fill={PAL.flux} />
          <rect x={xStart + 14} y={yStart - 34} width={144} height={36} rx={8} fill="#ffffff" stroke="#b4530944" strokeWidth={1} />
          <text x={xStart + 86} y={yStart - 18} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.flux}>
            Arranque (s = 1)
          </text>
          <text x={xStart + 86} y={yStart - 4} textAnchor="middle" fontSize={10} fontWeight={600} fill={PAL.muted}>
            {hsub("I_a ≈ 5–8·Iₙ; M_a moderado")}
          </text>
        </g>
      )}

      {/* Par máximo y zona estable (Paso 3) */}
      {workAlpha > 0.02 && (
        <g opacity={workAlpha}>
          <line x1={xPeak} y1={yPeak} x2={xPeak} y2={M2_G.y0} stroke={PAL.alert} strokeWidth={1.2} strokeDasharray="4 3" />
          <circle cx={xPeak} cy={yPeak} r={8} fill={PAL.alertTint} stroke={PAL.alert} strokeWidth={1.3} />
          <circle cx={xPeak} cy={yPeak} r={4.2} fill={PAL.alert} />
          <rect x={xPeak - 116} y={yPeak - 14} width={104} height={24} rx={8} fill="#ffffff" stroke="#c2410c44" strokeWidth={1} />
          <text x={xPeak - 64} y={yPeak + 2} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.alert}>
            Par máximo
          </text>

          <rect x={324} y={208} width={104} height={36} rx={8} fill="#ffffff" stroke="#167a3f44" strokeWidth={1} />
          <text x={376} y={224} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.nominal}>
            Zona estable
          </text>
          <text x={376} y={237} textAnchor="middle" fontSize={10} fontWeight={600} fill={PAL.muted}>
            {hsub("casi lineal hasta n₁")}
          </text>
        </g>
      )}
    </svg>
  );
}

const M2_CH_G: Graph = { x0: 50, x1: 430, y0: 270, y1: 40, nMin: 0, nMax: 1500, mMax: 220 };
const m2Snap = (n: number) => Math.round(Math.max(M32.min, Math.min(M32.max, n)) / M32.step) * M32.step;

export function FanOperatingChallengeFigure({
  n,
  m,
  load,
  current,
  solved,
  onChangeN,
}: {
  n: number;
  m: number;
  load: number;
  current: number;
  solved: boolean;
  onChangeN: (nextN: number) => void;
}) {
  const px = gx(M2_CH_G, n);
  const pyMotor = gy(M2_CH_G, m);
  const pyLoad = gy(M2_CH_G, load);

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Reto: curva del motor y curva del ventilador"
    >
      <Axes g={M2_CH_G} yLabel="M (N·m)">
        {[0, 500, 1000, 1500].map((tick) => (
          <text key={tick} x={gx(M2_CH_G, tick)} y={M2_CH_G.y0 + 18} textAnchor="middle" fontSize={10.5} fill={PAL.muted}>
            {es(tick, 0)}
          </text>
        ))}
        {[50, 100, 150, 200].map((mTick) => (
          <text key={mTick} x={M2_CH_G.x0 - 8} y={gy(M2_CH_G, mTick) + 4} textAnchor="end" fontSize={10.5} fill={PAL.muted}>
            {hsub(mTick)}
          </text>
        ))}
      </Axes>

      <path d={curvePath(M2_CH_G, (v) => torque(v), 0, 1499.5, 100)} fill="none" stroke={PAL.primary} strokeWidth={3} strokeLinecap="round" />
      <path d={curvePath(M2_CH_G, fanTorque, 0, 1500, 40)} fill="none" stroke={PAL.flux} strokeWidth={2.2} strokeDasharray="6 4" />

      {/* Etiquetas de las dos curvas */}
      <rect x={240} y={182} width={86} height={22} rx={6} fill="#ffffff" stroke="#b4530944" strokeWidth={1} />
      <text x={283} y={197} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={PAL.flux}>
        Ventilador
      </text>

      {/* Desajuste de par entre motor y ventilador */}
      <line
        x1={px}
        x2={px}
        y1={pyMotor}
        y2={pyLoad}
        stroke={solved ? PAL.nominal : PAL.alert}
        strokeWidth={2.2}
      />
      <circle cx={px} cy={pyLoad} r={4} fill={PAL.flux} />

      {/* Tarjeta superior izquierda de lectura en vivo */}
      <rect
        x={112}
        y={20}
        width={186}
        height={64}
        rx={9}
        fill={solved ? PAL.nominalTint : PAL.cardBg}
        stroke={solved ? PAL.nominal : PAL.cardBorder}
        strokeWidth={1}
      />
      <text
        x={124}
        y={39}
        fontSize={11.5}
        fontWeight={700}
        fill={solved ? PAL.nominal : PAL.ink}
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        {hsub(`n = ${es(n, 0)} r/min; I₁ ${plainRelation(current, 1)} A`)}
      </text>
      <text
        x={124}
        y={57}
        fontSize={11}
        fontWeight={600}
        fill={PAL.primary}
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        {`Motor: ${plainRelation(m, 1)} N·m`}
      </text>
      <text
        x={124}
        y={74}
        fontSize={11}
        fontWeight={600}
        fill={PAL.flux}
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        {`Carga: ${plainRelation(load, 1)} N·m`}
      </text>

      <DraggablePoint
        x={px}
        y={pyMotor}
        label={`punto de trabajo: ${es(n, 0)} r/min`}
        color={solved ? PAL.nominal : PAL.primary}
        step={(M32.step / (M2_CH_G.nMax - M2_CH_G.nMin)) * (M2_CH_G.x1 - M2_CH_G.x0)}
        onMove={(mx) => onChangeN(m2Snap(gn(M2_CH_G, mx)))}
      />
    </svg>
  );
}

// ── M03 · Balance de potencias y rendimiento ─────────────────────────────

export function PowerFlowFigure({ beat }: { beat: number }) {
  const s1Alpha = useTween(beat >= 1 ? 1 : 0, beat, 380);
  const s2Alpha = useTween(beat >= 2 ? 1 : 0, beat, 380);

  const stages = [
    { x: 20, y: 74, w: 78, h: 82, main: "P", sub: "1", note: "Red", color: PAL.ink, alpha: 1 },
    { x: 138, y: 80, w: 78, h: 70, main: "P", sub: "a", note: "Entrehierro", color: PAL.primary, alpha: 1 },
    { x: 256, y: 86, w: 78, h: 58, main: "P", sub: "mi", note: "Mec. int.", color: PAL.nominal, alpha: beat >= 1 ? s1Alpha : 0.2 },
    { x: 374, y: 92, w: 84, h: 46, main: "P", sub: "u", note: "Útil (eje)", color: PAL.nominal, alpha: beat >= 2 ? s2Alpha : 0.2 },
  ];

  const losses = [
    { x: 118, title: "P_Cu1 + P_Fe", sub: "estátor", alpha: 1 },
    { x: 236, title: "P_Cu2 = s·P_a", sub: "jaula", alpha: beat >= 1 ? s1Alpha : 0.18 },
    { x: 354, title: "P_mec", sub: "rozamiento", alpha: beat >= 2 ? s2Alpha : 0.18 },
  ];

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Flujo de potencia del motor de inducción"
    >
      {/* Cabecera */}
      <rect x={30} y={14} width={420} height={28} rx={14} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={240} y={32} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PAL.ink}>
        Cascada: red → estátor → entrehierro → rotor → eje
      </text>

      {/* Flechas horizontales entre etapas */}
      {[98, 216, 334].map((xStart, idx) => (
        <g key={xStart} opacity={idx === 0 ? 1 : idx === 1 ? (beat >= 1 ? s1Alpha : 0.25) : beat >= 2 ? s2Alpha : 0.25}>
          <VecArrow x1={xStart + 3} y1={115} x2={xStart + 37} y2={115} color={PAL.primary} width={2.2} head={7} />
        </g>
      ))}

      {/* Cajas de etapa */}
      {stages.map((st) => (
        <g key={st.sub} opacity={st.alpha}>
          <rect
            x={st.x}
            y={st.y}
            width={st.w}
            height={st.h}
            rx={8}
            fill={st.color === PAL.ink ? PAL.cardBg : st.color === PAL.primary ? PAL.primaryTint : PAL.nominalTint}
            stroke={st.color}
            strokeWidth={1.6}
          />
          <text x={q(st.x + st.w / 2)} y={114} textAnchor="middle" fontSize={14} fontWeight={700} fill={st.color}>
            {hsub(st.main)}
            <tspan baselineShift="sub" fontSize="0.72em">
              {hsub(st.sub)}
            </tspan>
          </text>
          <text x={q(st.x + st.w / 2)} y={st.y + st.h - 8} textAnchor="middle" fontSize={10} fontWeight={600} fill={PAL.muted}>
            {hsub(st.note)}
          </text>
        </g>
      ))}

      {/* Flechas rojas hacia abajo para las pérdidas */}
      {losses.map((ls) => (
        <g key={ls.title} opacity={ls.alpha}>
          <VecArrow x1={ls.x} y1={122} x2={ls.x} y2={204} color={PAL.alert} width={2.4} head={7.5} />
          <rect x={ls.x - 46} y={208} width={92} height={42} rx={8} fill={PAL.alertTint} stroke={PAL.alert} strokeOpacity={0.45} strokeWidth={1} />
          <text x={ls.x} y={226} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.alert}>
            {hsub(ls.title)}
          </text>
          <text x={ls.x} y={241} textAnchor="middle" fontSize={10} fontWeight={600} fill={PAL.muted}>
            {hsub(ls.sub)}
          </text>
        </g>
      ))}

      {/* Rendimiento total (Paso 3) */}
      <g opacity={0.2 + 0.8 * s2Alpha}>
        <rect x={110} y={272} width={260} height={32} rx={16} fill={PAL.nominalTint} stroke="#167a3f44" strokeWidth={1} />
        <text x={240} y={292} textAnchor="middle" fontSize={12} fontWeight={700} fill={PAL.nominal}>
          {hsub("Rendimiento global: η = P_u / P₁")}
        </text>
      </g>
    </svg>
  );
}

export function AirgapSplitFigure({ beat }: { beat: number }) {
  const eqAlpha = useTween(beat >= 1 ? 1 : 0, beat, 380);

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Reparto de la potencia del entrehierro"
    >
      {/* Tarjeta superior del reparto */}
      <rect x={20} y={22} width={440} height={170} rx={12} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={240} y={48} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={PAL.primary}>
        {hsub("Potencia que cruza el entrehierro: P_a = 100 %")}
      </text>

      {/* Barra partida */}
      <rect x={42} y={88} width={360} height={44} rx={7} fill={PAL.nominalTint} stroke={PAL.nominal} strokeWidth={1.6} />
      <text x={222} y={115} textAnchor="middle" fontSize={13} fontWeight={700} fill={PAL.nominal}>
        {hsub("P_mi = (1 − s) · P_a")}
      </text>

      <rect x={402} y={88} width={36} height={44} rx={5} fill={PAL.alertTint} stroke={PAL.alert} strokeWidth={1.6} />
      <text x={420} y={114} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PAL.alert}>
        {hsub("s·P_a")}
      </text>

      {/* Leyendas bajo la barra */}
      <circle cx={58} cy={162} r={5} fill={PAL.nominal} />
      <text x={70} y={166} fontSize={11} fontWeight={600} fill={PAL.nominal}>
        Pasa a potencia mecánica interna
      </text>
      <circle cx={292} cy={162} r={5} fill={PAL.alert} />
      <text x={304} y={166} fontSize={11} fontWeight={600} fill={PAL.alert}>
        {hsub("Se quema en la jaula (P_Cu2)")}
      </text>

      {/* Tarjeta inferior de equivalencia de par (Paso 2) */}
      <g opacity={0.24 + 0.76 * eqAlpha}>
        <rect x={20} y={208} width={440} height={88} rx={12} fill={PAL.secondaryTint} stroke="#7e3fa044" strokeWidth={1} />
        <text x={240} y={236} textAnchor="middle" fontSize={13} fontWeight={700} fill={PAL.secondary}>
          {hsub("M = P_a / ω₁ = P_mi / ω")}
        </text>
        <text x={240} y={260} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={PAL.ink}>
          A igual potencia de entrehierro, el par es idéntico desde el campo o desde el eje
        </text>
        <text x={240} y={280} textAnchor="middle" fontSize={11} fontWeight={600} fill={PAL.alert}>
          {hsub("Cada 1 % de s supone un 1 % de P_a perdido en calor en la jaula")}
        </text>
      </g>
    </svg>
  );
}

const M3_Z = { x0: 40, x1: 440, y: 190, h: 34 };
const m3Zx = (cut: number) => q(M3_Z.x1 - (cut / M33.max) * (M3_Z.x1 - M3_Z.x0));
const m3Snap = (v: number) => Math.round(Math.round(Math.max(M33.min, Math.min(M33.max, v)) / M33.step) * M33.step * 100) / 100;

export function AirgapSplitChallengeFigure({
  cut,
  pcu2,
  pu,
  solved,
  onChangeCut,
}: {
  cut: number;
  pcu2: number;
  pu: number;
  solved: boolean;
  onChangeCut: (nextCut: number) => void;
}) {
  const hx = m3Zx(cut);

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Reto: barra de la potencia del entrehierro con una lupa"
    >
      {/* Tarjetas superiores con P_u y P_Cu2 */}
      <rect x={24} y={14} width={206} height={42} rx={9} fill={PAL.nominalTint} stroke="#167a3f44" strokeWidth={1} />
      <text
        x={127}
        y={32}
        textAnchor="middle"
        fontSize={10.5}
        fontWeight={600}
        fill={PAL.muted}
      >
        Mecánica útil (al eje)
      </text>
      <text
        x={127}
        y={48}
        textAnchor="middle"
        fontSize={12.5}
        fontWeight={700}
        fill={PAL.nominal}
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        {hsub(`P_mi = ${es(pu, 0)} W (${es((1 - cut) * 100, 0)} %)`)}
      </text>

      <rect x={250} y={14} width={206} height={42} rx={9} fill={PAL.fluxTint} stroke="#b4530944" strokeWidth={1} />
      <text
        x={353}
        y={32}
        textAnchor="middle"
        fontSize={10.5}
        fontWeight={600}
        fill={PAL.muted}
      >
        Cobre de la jaula (calor)
      </text>
      <text
        x={353}
        y={48}
        textAnchor="middle"
        fontSize={12.5}
        fontWeight={700}
        fill={PAL.flux}
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        {hsub(`P_Cu2 = ${es(pcu2, 0)} W (${es(cut * 100, 0)} %)`)}
      </text>

      {/* Barra completa de 12 kW */}
      <text x={40} y={76} fontSize={11} fontWeight={700} fill={PAL.primary}>
        {hsub("Barra completa: P_a = 12 000 W (1 440 r/min, 4 polos)")}
      </text>
      <rect x={40} y={84} width={400} height={28} rx={5} fill={PAL.nominalTint} stroke={PAL.nominal} strokeWidth={1.3} />
      <rect x={q(440 - cut * 400)} y={84} width={q(cut * 400)} height={28} fill={PAL.fluxTint} stroke={PAL.flux} strokeWidth={1.3} />

      {/* Marco de lupa en el último 20 % */}
      <rect x={360} y={80} width={80} height={36} rx={3} fill="none" stroke={PAL.muted} strokeWidth={1.3} strokeDasharray="4 3" />
      <line x1={360} y1={116} x2={M3_Z.x0} y2={M3_Z.y} stroke={PAL.muted} strokeDasharray="4 3" />
      <line x1={440} y1={116} x2={M3_Z.x1} y2={M3_Z.y} stroke={PAL.muted} strokeDasharray="4 3" />

      {/* Lupa inferior */}
      <text x={M3_Z.x0} y={M3_Z.y - 10} fontSize={11.5} fontWeight={700} fill={PAL.nominal}>
        ← al eje
      </text>
      <text x={240} y={M3_Z.y - 10} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={PAL.muted}>
        {hsub("Lupa: último 20 % de P_a")}
      </text>
      <text x={M3_Z.x1} y={M3_Z.y - 10} fontSize={11.5} fontWeight={700} fill={PAL.flux} textAnchor="end">
        a la jaula →
      </text>

      <rect x={M3_Z.x0} y={M3_Z.y} width={M3_Z.x1 - M3_Z.x0} height={M3_Z.h} rx={5} fill={PAL.nominalTint} stroke={PAL.nominal} strokeWidth={1.5} />
      <rect x={hx} y={M3_Z.y} width={q(M3_Z.x1 - hx)} height={M3_Z.h} fill={PAL.fluxTint} stroke={PAL.flux} strokeWidth={1.5} />

      {Array.from({ length: 21 }, (_, k) => {
        const tx = m3Zx(k / 100);
        return <line key={k} x1={tx} x2={tx} y1={M3_Z.y + M3_Z.h} y2={M3_Z.y + M3_Z.h + (k % 5 === 0 ? 10 : 5)} stroke={PAL.muted} />;
      })}
      {[0, 5, 10, 15, 20].map((k) => (
        <text key={k} x={m3Zx(k / 100)} y={M3_Z.y + M3_Z.h + 24} textAnchor="middle" fontSize={11} fontWeight={600} fill={PAL.muted}>
          {`${k} %`}
        </text>
      ))}

      <DraggablePoint
        x={hx}
        y={M3_Z.y + M3_Z.h / 2}
        label={`frontera: ${es(cut * 100, 0)} % a la jaula`}
        color={solved ? PAL.nominal : PAL.flux}
        step={(M33.step / M33.max) * (M3_Z.x1 - M3_Z.x0)}
        onMove={(mx) => onChangeCut(m3Snap(((M3_Z.x1 - mx) / (M3_Z.x1 - M3_Z.x0)) * M33.max))}
      />
    </svg>
  );
}

// ── M04 · Característica lineal y cambio de tensión ──────────────────────

const M4_W: Graph = { x0: 54, x1: 434, y0: 268, y1: 42, nMin: 1000, nMax: 1500, mMax: 2.2 };
const M4_REF = torque(1440);

export function LinearRegionFigure({ beat }: { beat: number }) {
  const nomAlpha = useTween(beat >= 1 ? 1 : 0, beat, 380);
  const xStart = gx(M4_W, 1400);
  const xNom = gx(M4_W, 1440);
  const yNom = gy(M4_W, 1);

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Curva del motor y su recta cerca del sincronismo"
    >
      {/* Banda de validez lineal */}
      <rect x={xStart} y={M4_W.y1} width={M4_W.x1 - xStart} height={M4_W.y0 - M4_W.y1} fill={PAL.fluxTint} opacity={0.75} />

      <Axes g={M4_W} yLabel="M/Mn">
        {[1000, 1200, 1400, 1500].map((tick) => (
          <text key={tick} x={gx(M4_W, tick)} y={M4_W.y0 + 18} textAnchor="middle" fontSize={10.5} fill={PAL.muted}>
            {es(tick, 0)}
          </text>
        ))}
        {[0.5, 1, 1.5, 2].map((mTick) => (
          <text key={mTick} x={M4_W.x0 - 8} y={gy(M4_W, mTick) + 4} textAnchor="end" fontSize={10.5} fill={PAL.muted}>
            {es(mTick, 1)}
          </text>
        ))}
      </Axes>

      <path d={curvePath(M4_W, (n) => torque(n) / M4_REF, 1000, 1499.5)} fill="none" stroke={PAL.primary} strokeWidth={3} />
      <path d={curvePath(M4_W, (n) => (1500 - n) / 60, 1400, 1500, 4)} fill="none" stroke={PAL.flux} strokeWidth={2.4} strokeDasharray="6 4" />

      <rect x={256} y={44} width={116} height={24} rx={7} fill="#ffffff" stroke="#b4530944" strokeWidth={1} />
      <text x={314} y={60} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.flux}>
        Recta M ∝ s
      </text>

      {nomAlpha > 0.02 && (
        <g opacity={nomAlpha}>
          <line x1={M4_W.x0} y1={yNom} x2={xNom} y2={yNom} stroke={PAL.nominal} strokeWidth={1.2} strokeDasharray="4 3" />
          <line x1={xNom} y1={yNom} x2={xNom} y2={M4_W.y0} stroke={PAL.nominal} strokeWidth={1.2} strokeDasharray="4 3" />
          <circle cx={xNom} cy={yNom} r={8} fill={PAL.nominalTint} stroke={PAL.nominal} strokeWidth={1.3} />
          <circle cx={xNom} cy={yNom} r={4.2} fill={PAL.nominal} />
          <rect x={246} y={yNom - 34} width={120} height={24} rx={7} fill="#ffffff" stroke="#167a3f44" strokeWidth={1} />
          <text x={306} y={yNom - 18} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.nominal}>
            Punto nominal
          </text>
        </g>
      )}
    </svg>
  );
}

const M4_G: Graph = { x0: 54, x1: 434, y0: 268, y1: 42, nMin: 1350, nMax: 1500, mMax: 2 };

export function VoltageDropLinesFigure({ beat }: { beat: number }) {
  const loadAlpha = useTween(beat >= 1 ? 1 : 0, beat, 380);
  const yLoad = gy(M4_G, 1);
  const xN1 = gx(M4_G, 1452);
  const xN2 = gx(M4_G, 1425);

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Rectas del motor con dos tensiones"
    >
      <Axes g={M4_G} yLabel="M/Mn">
        {[1350, 1400, 1450, 1500].map((tick) => (
          <text key={tick} x={gx(M4_G, tick)} y={M4_G.y0 + 18} textAnchor="middle" fontSize={10.5} fill={PAL.muted}>
            {es(tick, 0)}
          </text>
        ))}
        {[0.5, 1, 1.5].map((mTick) => (
          <text key={mTick} x={M4_G.x0 - 8} y={gy(M4_G, mTick) + 4} textAnchor="end" fontSize={10.5} fill={PAL.muted}>
            {es(mTick, 1)}
          </text>
        ))}
      </Axes>

      <path d={curvePath(M4_G, (n) => linearTorque(n, 1), 1404, 1500, 4)} fill="none" stroke={PAL.primary} strokeWidth={3} />
      <rect x={238} y={44} width={78} height={22} rx={6} fill="#ffffff" stroke="#1d5bbf44" strokeWidth={1} />
      <text x={277} y={59} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.primary}>
        {hsub("U = 1·Uₙ")}
      </text>

      <path d={curvePath(M4_G, (n) => linearTorque(n, 0.8), 1350, 1500, 4)} fill="none" stroke={PAL.secondary} strokeWidth={3} />
      <rect x={80} y={44} width={128} height={22} rx={6} fill="#ffffff" stroke="#7e3fa044" strokeWidth={1} />
      <text x={144} y={59} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.secondary}>
        {hsub("U = 0,8·Uₙ (64 % par)")}
      </text>

      {loadAlpha > 0.02 && (
        <g opacity={loadAlpha}>
          <line x1={M4_G.x0} x2={M4_G.x1} y1={yLoad} y2={yLoad} stroke={PAL.flux} strokeWidth={2.1} strokeDasharray="6 4" />
          <rect x={294} y={yLoad - 28} width={136} height={22} rx={6} fill="#ffffff" stroke="#b4530944" strokeWidth={1} />
          <text x={362} y={yLoad - 13} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={PAL.flux}>
            Carga de par constante
          </text>

          <circle cx={xN1} cy={yLoad} r={4.5} fill={PAL.primary} />
          <circle cx={xN2} cy={yLoad} r={4.5} fill={PAL.secondary} />
          <VecArrow x1={xN1 - 6} y1={yLoad + 14} x2={xN2 + 6} y2={yLoad + 14} color={PAL.alert} width={1.8} head={6} />
          <rect x={q(xN2 - 70)} y={yLoad + 22} width={110} height={22} rx={6} fill="#ffffff" stroke="#c2410c44" strokeWidth={1} />
          <text x={q(xN2 - 15)} y={yLoad + 36} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={PAL.alert}>
            {hsub("s sube (× 1/U²)")}
          </text>
        </g>
      )}
    </svg>
  );
}

const M4_CH_G: Graph = { x0: 50, x1: 430, y0: 270, y1: 40, nMin: 1350, nMax: 1500, mMax: 2 };
const m4Snap = (n: number) => Math.round(Math.max(M34.min, Math.min(M34.max, n)) / M34.step) * M34.step;

export function LowVoltageChallengeFigure({
  n,
  m,
  solved,
  onChangeN,
}: {
  n: number;
  m: number;
  solved: boolean;
  onChangeN: (nextN: number) => void;
}) {
  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Reto: recta del motor con el 80 % de tensión y la carga"
    >
      <Axes g={M4_CH_G} yLabel="M/Mn">
        {[1350, 1400, 1450, 1500].map((tick) => (
          <text key={tick} x={gx(M4_CH_G, tick)} y={M4_CH_G.y0 + 18} textAnchor="middle" fontSize={10.5} fill={PAL.muted}>
            {es(tick, 0)}
          </text>
        ))}
        {[0.5, 1, 1.5].map((mTick) => (
          <text key={mTick} x={M4_CH_G.x0 - 8} y={gy(M4_CH_G, mTick) + 4} textAnchor="end" fontSize={10.5} fill={PAL.muted}>
            {es(mTick, 1)}
          </text>
        ))}
      </Axes>

      <path d={curvePath(M4_CH_G, (v) => linearTorque(v, 1), 1404, 1500, 4)} fill="none" stroke={PAL.primary} strokeWidth={2} opacity={0.45} />
      <text x={gx(M4_CH_G, 1412) + 8} y={gy(M4_CH_G, linearTorque(1412, 1))} fontSize={11} fontWeight={600} fill={PAL.primary} opacity={0.8}>
        {hsub("U = 1·Uₙ")}
      </text>

      <path d={curvePath(M4_CH_G, (v) => linearTorque(v, M34.k), 1350, 1500, 4)} fill="none" stroke={PAL.secondary} strokeWidth={3} />
      <text x={gx(M4_CH_G, 1364)} y={gy(M4_CH_G, linearTorque(1364, M34.k)) - 10} fontSize={11} fontWeight={700} fill={PAL.secondary}>
        {hsub("U = 0,8·Uₙ")}
      </text>

      <line x1={M4_CH_G.x0} x2={M4_CH_G.x1} y1={gy(M4_CH_G, 1)} y2={gy(M4_CH_G, 1)} stroke={PAL.flux} strokeWidth={2.2} strokeDasharray="6 4" />
      <text x={M4_CH_G.x1 - 4} y={gy(M4_CH_G, 1) - 8} fontSize={11} fontWeight={700} fill={PAL.flux} textAnchor="end">
        {hsub("carga constante (M = Mₙ)")}
      </text>

      {/* Tarjeta de lectura en vivo */}
      <rect
        x={64}
        y={196}
        width={170}
        height={50}
        rx={9}
        fill={solved ? PAL.nominalTint : PAL.cardBg}
        stroke={solved ? PAL.nominal : PAL.cardBorder}
        strokeWidth={1}
      />
      <text
        x={76}
        y={216}
        fontSize={12}
        fontWeight={700}
        fill={solved ? PAL.nominal : PAL.ink}
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        {`n = ${es(n, 0)} r/min`}
      </text>
      <text
        x={76}
        y={234}
        fontSize={11}
        fontWeight={600}
        fill={PAL.secondary}
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        {hsub(`Par: ${plainRelation(m * 100, 0)} % de Mₙ`)}
      </text>

      <DraggablePoint
        x={gx(M4_CH_G, n)}
        y={gy(M4_CH_G, m)}
        label={`punto de trabajo: ${es(n, 0)} r/min`}
        color={solved ? PAL.nominal : PAL.secondary}
        step={(M34.step / (M4_CH_G.nMax - M4_CH_G.nMin)) * (M4_CH_G.x1 - M4_CH_G.x0)}
        onMove={(mx) => onChangeN(m4Snap(gn(M4_CH_G, mx)))}
      />
    </svg>
  );
}

// ── M05 · Estrella, triángulo y arranque ─────────────────────────────────

export function NameplateStarDeltaFigure({ beat }: { beat: number }) {
  const deltaAlpha = useTween(beat >= 1 ? 1 : 0, beat, 380);

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Conexiones en estrella y en triángulo"
    >
      {/* Tarjeta izquierda: Estrella */}
      <rect x={14} y={14} width={218} height={292} rx={12} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={123} y={38} textAnchor="middle" fontSize={13} fontWeight={700} fill={PAL.primary}>
        Estrella (Y); Red 400 V
      </text>
      <Connection cx={123} cy={138} kind="Y" color={PAL.primary} neutral />
      <rect x={28} y={232} width={190} height={60} rx={8} fill="#ffffff" stroke="#1d5bbf33" strokeWidth={1} />
      <text x={123} y={253} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PAL.primary}>
        Bobina: 400/√3 ≈ 231 V
      </text>
      <text x={123} y={272} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={PAL.muted}>
        Para motor placa 230/400 V
      </text>

      {/* Tarjeta derecha: Triángulo (Paso 2) */}
      <g opacity={0.28 + 0.72 * deltaAlpha}>
        <rect x={248} y={14} width={218} height={292} rx={12} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
        <text x={357} y={38} textAnchor="middle" fontSize={13} fontWeight={700} fill={PAL.nominal}>
          Triángulo (Δ); Red 400 V
        </text>
        <Connection cx={357} cy={142} kind="D" color={PAL.nominal} />
        <rect x={262} y={232} width={190} height={60} rx={8} fill="#ffffff" stroke="#167a3f33" strokeWidth={1} />
        <text x={357} y={253} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PAL.nominal}>
          Bobina: 400 V (tensión de línea)
        </text>
        <text x={357} y={272} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={PAL.muted}>
          Para motor placa 400/690 V
        </text>
      </g>
    </svg>
  );
}

export function StarDeltaStartBarsFigure({ beat }: { beat: number }) {
  const yAlpha = useTween(beat >= 1 ? 1 : 0, beat, 380);

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Corriente y par de arranque en estrella y en triángulo"
    >
      {/* Tarjeta superior: directo en triángulo */}
      <rect x={20} y={22} width={440} height={126} rx={12} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={40} y={48} fontSize={12.5} fontWeight={700} fill={PAL.ink}>
        Arranque directo en triángulo (Δ)
      </text>
      <GaugeBar x={144} y={68} w={224} value={1} max={1} color={PAL.alert} label="Corriente Δ" text="100 %" />
      <GaugeBar x={144} y={106} w={224} value={1} max={1} color={PAL.primary} label="Par Δ" text="100 %" />

      {/* Tarjeta inferior: en estrella (Paso 2) */}
      <g opacity={0.25 + 0.75 * yAlpha}>
        <rect x={20} y={168} width={440} height={126} rx={12} fill={PAL.nominalTint} stroke="#167a3f44" strokeWidth={1} />
        <text x={40} y={194} fontSize={12.5} fontWeight={700} fill={PAL.nominal}>
          Arranque en estrella (Y): tensión / √3 en cada bobina
        </text>
        <GaugeBar x={144} y={214} w={224} value={1 / 3} max={1} color={PAL.nominal} label="Corriente Y" text="33 % (1/3)" />
        <GaugeBar x={144} y={252} w={224} value={1 / 3} max={1} color={PAL.secondary} label="Par Y" text="33 % (1/3)" />
      </g>
    </svg>
  );
}

const CONN_NAME: Record<Conn, string> = { Y: "estrella", D: "triángulo" };

export function MotorConnChallengeFigure({
  start,
  run,
  startShare,
  runShare,
  onToggleStart,
  onToggleRun,
}: {
  start: Conn;
  run: Conn;
  startShare: number;
  runShare: number;
  onToggleStart: () => void;
  onToggleRun: () => void;
}) {
  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Reto: conexión de arranque y de marcha"
    >
      {/* Tarjeta arranque */}
      <rect x={14} y={12} width={218} height={198} rx={12} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={123} y={33} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={PAL.primary}>
        Arranque (400/690 V)
      </text>
      <Connection cx={123} cy={104} kind={start} color={PAL.primary} />
      <Toggle
        x={30}
        y={170}
        w={186}
        label={`arranque en ${CONN_NAME[start]}`}
        on
        color={PAL.primary}
        onPress={onToggleStart}
      />

      {/* Tarjeta marcha */}
      <rect x={248} y={12} width={218} height={198} rx={12} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={357} y={33} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={PAL.nominal}>
        Marcha (red 400 V)
      </text>
      <Connection cx={357} cy={104} kind={run} color={PAL.nominal} />
      <Toggle
        x={264}
        y={170}
        w={186}
        label={`marcha en ${CONN_NAME[run]}`}
        on
        color={PAL.nominal}
        onPress={onToggleRun}
      />

      {/* Telemetría inferior */}
      <rect x={14} y={220} width={452} height={88} rx={10} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <GaugeBar
        x={172}
        y={236}
        w={186}
        value={startShare}
        max={1}
        color={startShare < 1 ? PAL.nominal : PAL.alert}
        label="Corriente arranque"
        text={startShare < 1 ? "1/3 (suave)" : "directa (alta)"}
      />
      <GaugeBar
        x={172}
        y={272}
        w={186}
        value={runShare}
        max={1}
        color={runShare < 1 ? PAL.alert : PAL.nominal}
        label="Tensión por bobina"
        text={runShare < 1 ? "231 V (baja)" : "400 V (nom.)"}
      />
    </svg>
  );
}

// ── M06 · Construcción y placa del motor de inducción ────────────────────

export function CageVsWoundRotorFigure({ beat }: { beat: number }) {
  const woundAlpha = useTween(beat >= 1 ? 1 : 0, beat, 380);
  const idPrefix = useSvgPrefix();
  const cylGrad = `${idPrefix}-rotor-cyl`;

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Rotor de jaula con barras y anillos; rotor bobinado con anillos rozantes"
    >
      <defs>
        <linearGradient id={cylGrad} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={PAL.steelLight} />
          <stop offset="50%" stopColor={PAL.steelMid} />
          <stop offset="100%" stopColor={PAL.steelDark} />
        </linearGradient>
      </defs>

      {/* Tarjeta izquierda: jaula de ardilla */}
      <rect x={14} y={14} width={206} height={292} rx={12} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={117} y={38} textAnchor="middle" fontSize={13} fontWeight={700} fill={PAL.flux}>
        Jaula de ardilla
      </text>

      {/* Eje y núcleo de jaula */}
      <line x1={28} y1={134} x2={206} y2={134} stroke={PAL.steelStroke} strokeWidth={8} strokeLinecap="round" />
      <rect x={54} y={80} width={126} height={108} rx={8} fill={`url(#${cylGrad})`} stroke={PAL.steelStroke} strokeWidth={1.3} />
      {[0, 1, 2, 3, 4].map((k) => (
        <line
          key={k}
          x1={54}
          y1={94 + k * 20}
          x2={180}
          y2={98 + k * 20}
          stroke={PAL.flux}
          strokeWidth={4.5}
          strokeLinecap="round"
        />
      ))}
      <rect x={44} y={74} width={12} height={120} rx={4} fill={PAL.flux} stroke={PAL.ink} strokeWidth={0.8} />
      <rect x={178} y={74} width={12} height={120} rx={4} fill={PAL.flux} stroke={PAL.ink} strokeWidth={0.8} />

      <rect x={28} y={232} width={178} height={58} rx={8} fill="#ffffff" stroke="#b4530933" strokeWidth={1} />
      <text x={117} y={253} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.flux}>
        Barras en cortocircuito
      </text>
      <text x={117} y={272} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={PAL.muted}>
        Robusto y sin escobillas
      </text>

      {/* Tarjeta derecha: rotor bobinado */}
      <g opacity={0.25 + 0.75 * woundAlpha}>
        <rect x={232} y={14} width={234} height={292} rx={12} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
        <text x={349} y={38} textAnchor="middle" fontSize={13} fontWeight={700} fill={PAL.secondary}>
          Rotor bobinado (anillos)
        </text>

        {/* Eje y núcleo bobinado */}
        <line x1={244} y1={146} x2={450} y2={146} stroke={PAL.steelStroke} strokeWidth={7} strokeLinecap="round" />
        <rect x={252} y={96} width={92} height={100} rx={8} fill={`url(#${cylGrad})`} stroke={PAL.steelStroke} strokeWidth={1.3} />
        {[0, 1, 2].map((k) => (
          <line key={k} x1={264} y1={116 + k * 28} x2={332} y2={116 + k * 28} stroke={PAL.secondary} strokeWidth={3} strokeLinecap="round" />
        ))}

        {/* Tres anillos rozantes + escobillas + resistencias externas */}
        {[0, 1, 2].map((k) => {
          const rx = 372 + k * 26;
          return (
            <g key={k}>
              <rect x={rx - 5} y={124} width={10} height={44} rx={2.5} fill={PAL.secondary} />
              <rect x={rx - 4} y={108} width={8} height={14} rx={1.5} fill={PAL.ink} />
              <line x1={rx} y1={108} x2={rx} y2={92} stroke={PAL.alert} strokeWidth={1.6} />
              <IecResistor cx={rx} cy={76} color={PAL.alert} vertical length={26} thickness={10} />
              <line x1={rx} y1={63} x2={rx} y2={52} stroke={PAL.alert} strokeWidth={1.6} />
            </g>
          );
        })}
        <line x1={372} y1={52} x2={424} y2={52} stroke={PAL.alert} strokeWidth={1.8} />

        <rect x={246} y={232} width={206} height={58} rx={8} fill="#ffffff" stroke="#7e3fa033" strokeWidth={1} />
        <text x={349} y={253} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.alert}>
          Resistencias exteriores en arranque
        </text>
        <text x={349} y={272} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={PAL.muted}>
          {hsub("Más par de arranque; menor I_a")}
        </text>
      </g>
    </svg>
  );
}

export function LowSlipEfficiencyFigure({ beat }: { beat: number }) {
  const zeroAlpha = useTween(beat >= 1 ? 1 : 0, beat, 380);
  const barX = 44;
  const barW = 392;

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Reparto de la potencia del entrehierro con deslizamiento pequeño y grande"
    >
      {/* Comparación s = 3 % vs s = 20 % */}
      <rect x={20} y={18} width={440} height={198} rx={12} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />

      <text x={barX} y={46} fontSize={12} fontWeight={700} fill={PAL.ink}>
        Deslizamiento nominal s = 3 %
      </text>
      <text x={barX + barW} y={46} textAnchor="end" fontSize={11.5} fontWeight={700} fill={PAL.nominal}>
        η &lt; 97 % (3 % calor)
      </text>
      <rect x={barX} y={56} width={q(barW * 0.97)} height={30} rx={5} fill={PAL.nominalTint} stroke={PAL.nominal} strokeWidth={1.4} />
      <rect x={q(barX + barW * 0.97)} y={56} width={q(barW * 0.03)} height={30} rx={3} fill={PAL.alertTint} stroke={PAL.alert} strokeWidth={1.4} />

      <text x={barX} y={118} fontSize={12} fontWeight={700} fill={PAL.ink}>
        Deslizamiento alto s = 20 %
      </text>
      <text x={barX + barW} y={118} textAnchor="end" fontSize={11.5} fontWeight={700} fill={PAL.alert}>
        20 % perdido en la jaula
      </text>
      <rect x={barX} y={128} width={q(barW * 0.8)} height={30} rx={5} fill={PAL.nominalTint} stroke={PAL.nominal} strokeWidth={1.4} />
      <rect x={q(barX + barW * 0.8)} y={128} width={q(barW * 0.2)} height={30} rx={4} fill={PAL.alertTint} stroke={PAL.alert} strokeWidth={1.4} />

      <circle cx={56} cy={190} r={5} fill={PAL.nominal} />
      <text x={68} y={194} fontSize={11} fontWeight={600} fill={PAL.nominal}>
        {hsub("Potencia mecánica (1 − s)·P_a")}
      </text>
      <circle cx={268} cy={190} r={5} fill={PAL.alert} />
      <text x={280} y={194} fontSize={11} fontWeight={600} fill={PAL.alert}>
        {hsub("Calor en jaula s·P_a")}
      </text>

      {/* Tarjeta inferior s = 0 (Paso 2) */}
      <g opacity={0.25 + 0.75 * zeroAlpha}>
        <rect x={20} y={230} width={440} height={70} rx={12} fill={PAL.secondaryTint} stroke="#7e3fa044" strokeWidth={1} />
        <text x={240} y={258} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={PAL.secondary}>
          {hsub("En sincronismo (s = 0): sin corte de flujo → E₂ = 0 → I₂ = 0 → M = 0")}
        </text>
        <text x={240} y={280} textAnchor="middle" fontSize={11} fontWeight={600} fill={PAL.muted}>
          {hsub("Como motor, siempre gira ligeramente por debajo de n₁ (1–5 %)")}
        </text>
      </g>
    </svg>
  );
}

export function NoLoadCurrentAirgapFigure({ beat }: { beat: number }) {
  const gapAlpha = useTween(beat >= 1 ? 1 : 0, beat, 380);

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Corriente de vacío de un transformador y de un motor, en porcentaje de la nominal"
    >
      <rect x={16} y={20} width={448} height={280} rx={12} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={240} y={48} textAnchor="middle" fontSize={13} fontWeight={700} fill={PAL.ink}>
        {hsub("Corriente de vacío I₀ respecto a la nominal Iₙ")}
      </text>

      <GaugeBar x={156} y={76} w={194} value={0.03} max={0.5} color={PAL.primary} label="Transformador" text="2–4 % (hierro)" />
      <GaugeBar x={156} y={122} w={194} value={0.33} max={0.5} color={PAL.alert} label="Motor normal" text="~ 33 % (2× aire)" />

      {/* Más entrehierro (Paso 2) */}
      <g opacity={0.22 + 0.78 * gapAlpha}>
        <GaugeBar x={156} y={176} w={194} value={0.43} max={0.5} color={PAL.secondary} label="Más entrehierro" text="40–45 %" />
        <rect x={38} y={218} width={404} height={64} rx={10} fill="#ffffff" stroke="#7e3fa044" strokeWidth={1} />
        <text x={240} y={243} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PAL.secondary}>
          {hsub("Más entrehierro → más corriente magnetizante I_μ")}
        </text>
        <text x={240} y={265} textAnchor="middle" fontSize={11} fontWeight={600} fill={PAL.muted}>
          Sube la corriente de vacío y empeora el factor de potencia cos φ
        </text>
      </g>
    </svg>
  );
}

export function MotorSideProfile({
  x,
  base,
  w,
  h,
  label,
  color,
  showHeight = true,
}: {
  x: number;
  base: number;
  w: number;
  h: number;
  label: string;
  color: string;
  showHeight?: boolean;
}) {
  const shaft = q(base - h / 2 - 8);
  const topY = q(base - h - 8);
  const finCount = Math.max(4, Math.floor((h - 16) / 14));

  return (
    <g>
      {/* Patas de anclaje */}
      <rect x={x + 12} y={base - 9} width={22} height={9} rx={2} fill={PAL.steelStroke} />
      <rect x={x + w - 34} y={base - 9} width={22} height={9} rx={2} fill={PAL.steelStroke} />
      <line x1={x - 6} y1={base} x2={x + w + 32} y2={base} stroke={PAL.cardBorder} strokeWidth={1.5} />

      {/* Carcasa principal con aletas horizontales */}
      <rect x={x} y={topY} width={w} height={h} rx={10} fill={PAL.steelLight} stroke={color} strokeWidth={2.2} />
      {Array.from({ length: finCount }, (_, k) => {
        const fy = q(topY + 10 + k * 14);
        return <line key={k} x1={x + 8} y1={fy} x2={x + w - 8} y2={fy} stroke={color} strokeWidth={1.1} opacity={0.45} />;
      })}

      {/* Caja de bornes superior */}
      <rect x={q(x + w * 0.36)} y={topY - 12} width={30} height={12} rx={3} fill={PAL.steelMid} stroke={color} strokeWidth={1.4} />

      {/* Eje saliente */}
      <rect x={x + w} y={shaft - 5.5} width={28} height={11} rx={2} fill={PAL.steelStroke} />

      {showHeight && (
        <g>
          <line x1={x - 14} y1={base} x2={x - 14} y2={shaft} stroke={PAL.muted} strokeWidth={1.3} />
          <line x1={x - 20} y1={shaft} x2={x - 4} y2={shaft} stroke={PAL.muted} strokeWidth={1.2} />
          <line x1={x - 20} y1={base} x2={x - 4} y2={base} stroke={PAL.muted} strokeWidth={1.2} />
          <text x={x - 22} y={q((base + shaft) / 2 + 4)} textAnchor="end" fontSize={12} fontWeight={700} fill={PAL.ink}>
            H
          </text>
        </g>
      )}

      <text x={q(x + w / 2)} y={base + 22} textAnchor="middle" fontSize={12} fontWeight={700} fill={color}>
        {hsub(label)}
      </text>
    </g>
  );
}

export function CoolingIpFigure({ beat }: { beat: number }) {
  const failAlpha = useTween(beat >= 1 ? 1 : 0, beat, 380);

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Motor autoventilado: el ventilador del eje sopla sobre las aletas"
    >
      {/* Insignias superiores IC411 e IP55 */}
      <rect x={24} y={16} width={166} height={26} rx={13} fill={PAL.primaryTint} stroke="#1d5bbf44" strokeWidth={1} />
      <text x={107} y={33} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.primary}>
        Autoventilado (IC411)
      </text>

      <rect x={310} y={16} width={146} height={26} rx={13} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={383} y={33} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.ink}>
        IP55: polvo + chorros
      </text>

      {/* Caperuza del ventilador + carcasa */}
      <MotorSideProfile x={160} base={212} w={200} h={116} label="Carcasa cerrada con aletas" color={PAL.primary} showHeight={false} />
      <rect x={116} y={96} width={44} height={100} rx={8} fill={PAL.cardBg} stroke={PAL.ink} strokeWidth={1.6} />
      <text x={138} y={234} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.ink}>
        Ventilador
      </text>

      {beat < 1 ? (
        <g>
          {[0, 1, 2].map((k) => (
            <VecArrow key={k} x1={164} y1={110 + k * 34} x2={350} y2={110 + k * 34} color={PAL.nominal} width={2.1} head={7} dashed />
          ))}
          <rect x={80} y={258} width={320} height={36} rx={10} fill={PAL.nominalTint} stroke="#167a3f44" strokeWidth={1} />
          <text x={240} y={280} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={PAL.nominal}>
            El aire del eje disipa el calor por las aletas
          </text>
        </g>
      ) : (
        <g opacity={failAlpha}>
          <path d="M124,108 L152,184 M152,108 L124,184" stroke={PAL.alert} strokeWidth={3.2} strokeLinecap="round" />
          <rect x={30} y={254} width={420} height={46} rx={10} fill={PAL.alertTint} stroke="#c2410c44" strokeWidth={1} />
          <GaugeBar
            x={146}
            y={270}
            w={164}
            value={1}
            max={1}
            color={PAL.alert}
            label="Temperatura"
            text="Supera clase térmica"
          />
        </g>
      )}
    </svg>
  );
}

export function FrameSizeFigure({ beat }: { beat: number }) {
  const sixAlpha = useTween(beat >= 1 ? 1 : 0, beat, 380);

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Dos motores de la misma potencia: el de más polos es más grande"
    >
      <MotorSideProfile
        x={58}
        base={218}
        w={124}
        h={beat >= 1 ? 88 : 108}
        label={beat >= 1 ? "2 polos (3 000 r/min)" : "Altura de eje H (mm)"}
        color={PAL.primary}
      />

      {beat >= 1 ? (
        <g opacity={sixAlpha}>
          <MotorSideProfile x={264} base={218} w={162} h={138} label="6 polos (1 000 r/min)" color={PAL.secondary} />
          <rect x={28} y={260} width={424} height={42} rx={10} fill={PAL.secondaryTint} stroke="#7e3fa044" strokeWidth={1} />
          <text x={240} y={278} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PAL.secondary}>
            Misma potencia P: 6 polos → 1/3 de velocidad → 3 × par M
          </text>
          <text x={240} y={294} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={PAL.muted}>
            El tamaño constructivo lo manda el par (M = P / ω)
          </text>
        </g>
      ) : (
        <g>
          <rect x={228} y={84} width={226} height={112} rx={12} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
          <text x={341} y={114} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={PAL.primary}>
            Carcasa normalizada IEC
          </text>
          <text x={341} y={138} textAnchor="middle" fontSize={11} fontWeight={600} fill={PAL.ink}>
            H = 63, 71, 80, 90, 100… 315 mm
          </text>
          <text x={341} y={162} textAnchor="middle" fontSize={10.5} fill={PAL.muted}>
            Permite intercambiar motores
          </text>
          <text x={341} y={178} textAnchor="middle" fontSize={10.5} fill={PAL.muted}>
            sin modificar la bancada
          </text>
        </g>
      )}
    </svg>
  );
}
