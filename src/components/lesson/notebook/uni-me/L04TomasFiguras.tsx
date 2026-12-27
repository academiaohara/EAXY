"use client";

import { useTween } from "../tween";
import { plainRelation } from "../format";
import { q } from "./dibujo";
import { L4, es } from "./transformador";
import {
  HelicalCoilBack,
  HelicalCoilFront,
  LaminatedCore,
  PAL,
  Terminal,
  useSvgPrefix,
} from "./tema1-primitivas";

import { hsub } from "../svg-sub";
/** Ilustraciones técnicas para «Tomas de regulación» (me1-04). */

export const tapLabel = (t: number) => (t === 0 ? "0 %" : `${t > 0 ? "+" : "−"}${es(Math.abs(t), 1)} %`);

// ── 1. Hoja 1 · Principio de las tomas en el devanado de alta ─────────────

export function TapPrincipleFigure({ beat }: { beat: number }) {
  const idPrefix = useSvgPrefix();
  const activeAlpha = useTween(beat >= 1 ? 1 : 0, beat, 380);

  const core = { x: 158, y: 42, w: 186, h: 190, t: 30 };
  const pCoil = { cx: 173, y0: 58, y1: 216, turns: 11, width: 42 };
  const sCoil = { cx: 329, y0: 96, y1: 178, turns: 4, width: 42 };
  const taps = [-5, -2.5, 0, 2.5, 5];

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Transformador con tomas en el devanado de alta"
    >
      {/* Tomas en alta tensión */}
      {taps.map((t, k) => {
        const y = 92 + k * 27;
        const highlight = beat >= 1 && t === 5;
        return (
          <g key={t}>
            <line
              x1={92}
              y1={y}
              x2={152}
              y2={y}
              stroke={highlight ? PAL.primary : "#cbd5e1"}
              strokeWidth={highlight ? 2.6 : 1.2}
            />
            <rect
              x={26}
              y={y - 10}
              width={64}
              height={20}
              rx={6}
              fill={highlight ? PAL.primary : "#ffffff"}
              stroke={highlight ? PAL.primaryDark : "#cbd5e1"}
              strokeWidth={highlight ? 1.3 : 1}
            />
            <text
              x={58}
              y={y + 4}
              textAnchor="middle"
              fontSize={11}
              fontWeight={highlight ? 700 : 500}
              fill={highlight ? "#ffffff" : PAL.muted}
            >
              {hsub(tapLabel(t))}
            </text>
            <circle cx={102} cy={y} r={3.2} fill={highlight ? PAL.primary : "#ffffff"} stroke={highlight ? PAL.primaryDark : "#94a3b8"} strokeWidth={1.3} />
          </g>
        );
      })}

      {/* Espiras traseras y núcleo */}
      <HelicalCoilBack
        {...pCoil}
        darkColor={PAL.primaryDark}
        activeTurns={beat >= 1 ? 11 : 9}
      />
      <HelicalCoilBack {...sCoil} darkColor={PAL.secondaryDark} />
      <LaminatedCore {...core} idPrefix={idPrefix} />

      {/* Espiras frontales */}
      <HelicalCoilFront
        {...pCoil}
        color={PAL.primary}
        lightColor={PAL.primaryLight}
        darkColor={PAL.primaryDark}
        activeTurns={beat >= 1 ? 11 : 9}
        idPrefix={`${idPrefix}-p`}
      />
      <HelicalCoilFront
        {...sCoil}
        color={PAL.secondary}
        lightColor={PAL.secondaryLight}
        darkColor={PAL.secondaryDark}
        idPrefix={`${idPrefix}-s`}
      />

      {/* Salidas del secundario */}
      <g stroke={PAL.secondary} strokeWidth={2} fill="none">
        <line x1={350} y1={104} x2={416} y2={104} />
        <line x1={350} y1={170} x2={416} y2={170} />
      </g>
      <Terminal cx={418} cy={104} color={PAL.secondary} />
      <Terminal cx={418} cy={170} color={PAL.secondary} />
      <text x={436} y={142} textAnchor="middle" fontSize={13} fontWeight={700} fill={PAL.secondary}>
        {hsub("U₂₀")}
      </text>

      <text x={173} y={254} textAnchor="middle" fontSize={12} fontWeight={700} fill={PAL.primary}>
        Alta (con tomas)
      </text>
      <text x={329} y={254} textAnchor="middle" fontSize={12} fontWeight={700} fill={PAL.secondary}>
        Baja
      </text>

      {activeAlpha > 0.02 && (
        <g opacity={activeAlpha}>
          <rect x={64} y={274} width={352} height={28} rx={14} fill={PAL.primaryTint} stroke="#1d5bbf44" strokeWidth={1} />
          <text x={240} y={292} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={PAL.primary}>
            {hsub("Toma +5 %: más espiras en alta ⇒ menos V/espira ⇒ baja U₂₀")}
          </text>
        </g>
      )}
    </svg>
  );
}

// ── 2. Hoja 3 · Reto interactivo: conmutador de tomas ─────────────────────

export function TapChangerChallengeFigure({
  tap,
  u0,
  u,
  solved,
  onPick,
}: {
  tap: number;
  u0: number;
  u: number;
  solved: boolean;
  onPick: (t: number) => void;
}) {
  const cx = 132;
  const cy = 166;
  const R = 60;
  const angle = (t: number) => ((-90 + t * 12) * Math.PI) / 180;
  const inBand = u >= 396 && u <= 404;
  const barX = 252;
  const barW = 204;
  const clampedU = Math.max(380, Math.min(425, u));
  const markerX = q(barX + ((clampedU - 380) / 45) * barW);

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Reto: conmutador de tomas y tensión en la carga"
    >
      {/* Dial del conmutador de tomas */}
      <circle cx={cx} cy={cy} r={R + 24} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1.3} />
      <circle cx={cx} cy={cy} r={R + 18} fill="#ffffff" stroke="#cbd5e1" strokeWidth={1} />

      {L4.taps.map((t) => {
        const a = angle(t);
        const x = q(cx + R * Math.cos(a));
        const y = q(cy + R * Math.sin(a));
        const lx = q(cx + (R + 36) * Math.cos(a));
        const ly = q(cy + (R + 36) * Math.sin(a) + 4);
        const on = t === tap;
        const press = () => onPick(t);
        return (
          <g
            key={t}
            role="button"
            tabIndex={0}
            aria-label={`toma ${tapLabel(t)}`}
            aria-pressed={on}
            data-notebook-interactive="true"
            style={{ cursor: "pointer" }}
            onClick={press}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                press();
              }
            }}
          >
            <circle cx={x} cy={y} r={16} fill="transparent" />
            <circle
              cx={x}
              cy={y}
              r={7.5}
              fill={on ? PAL.secondary : "#ffffff"}
              stroke={on ? PAL.secondaryDark : "#94a3b8"}
              strokeWidth={1.6}
            />
            <text
              x={lx}
              y={ly}
              textAnchor="middle"
              fontSize={11.5}
              fontWeight={on ? 700 : 500}
              fill={on ? PAL.secondary : PAL.muted}
            >
              {hsub(tapLabel(t))}
            </text>
          </g>
        );
      })}

      {/* Maneta central del selector */}
      <line
        x1={cx}
        y1={cy}
        x2={q(cx + (R - 12) * Math.cos(angle(tap)))}
        y2={q(cy + (R - 12) * Math.sin(angle(tap)))}
        stroke={PAL.secondary}
        strokeWidth={5.5}
        strokeLinecap="round"
      />
      <circle cx={cx} cy={cy} r={10} fill={PAL.secondary} stroke="#ffffff" strokeWidth={2} />
      <text x={cx} y={286} textAnchor="middle" fontSize={12} fontWeight={700} fill={PAL.secondary}>
        Conmutador de tomas
      </text>

      {/* Panel derecho de telemetría */}
      <rect x={242} y={36} width={224} height={248} rx={12} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />

      <rect x={256} y={50} width={92} height={24} rx={12} fill={PAL.primaryTint} stroke="#1d5bbf44" strokeWidth={1} />
      <text x={302} y={66} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.primary}>
        Red 21 kV
      </text>
      <rect x={356} y={50} width={96} height={24} rx={12} fill={PAL.secondaryTint} stroke="#7e3fa044" strokeWidth={1} />
      <text x={404} y={66} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.secondary}>
        {`Toma ${tapLabel(tap)}`}
      </text>

      <text x={256} y={102} fontSize={12} fontWeight={600} fill={PAL.muted}>
        {hsub("En vacío (U₂₀)")}
      </text>
      <text x={452} y={102} textAnchor="end" fontSize={13} fontWeight={700} fill={PAL.ink} style={{ fontVariantNumeric: "tabular-nums" }}>
        {`${plainRelation(u0, 1)} V`}
      </text>

      <text x={256} y={128} fontSize={12} fontWeight={600} fill={PAL.muted}>
        Caída en carga
      </text>
      <text x={452} y={128} textAnchor="end" fontSize={12.5} fontWeight={600} fill={PAL.alert}>
        −3,0 %
      </text>

      <rect
        x={254}
        y={144}
        width={200}
        height={42}
        rx={9}
        fill={inBand || solved ? PAL.nominalTint : "#ffffff"}
        stroke={inBand || solved ? PAL.nominal : "#cbd5e1"}
        strokeWidth={1.2}
      />
      <text x={264} y={169} fontSize={11.5} fontWeight={600} fill={PAL.muted}>
        En carga
      </text>
      <text
        x={444}
        y={170}
        textAnchor="end"
        fontSize={15}
        fontWeight={700}
        fill={inBand || solved ? PAL.nominal : PAL.primary}
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        {hsub(`U₂ ${plainRelation(u, 1)} V`)}
      </text>

      {/* Banda objetivo 400 V ± 1 % */}
      <text x={354} y={208} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={PAL.nominal}>
        Objetivo: 396–404 V
      </text>
      <rect x={barX} y={218} width={barW} height={18} rx={9} fill={PAL.track} stroke="#cbd5e1" strokeWidth={0.9} />
      <rect
        x={q(barX + ((396 - 380) / 45) * barW)}
        y={218}
        width={q((8 / 45) * barW)}
        height={18}
        fill={PAL.nominal}
        opacity={0.35}
      />
      <line x1={markerX} y1={212} x2={markerX} y2={242} stroke={inBand ? PAL.nominal : PAL.primary} strokeWidth={3.2} strokeLinecap="round" />
      <text x={barX} y={258} fontSize={10.5} fill={PAL.muted}>
        380 V
      </text>
      <text x={barX + barW} y={258} textAnchor="end" fontSize={10.5} fill={PAL.muted}>
        425 V
      </text>
    </svg>
  );
}
