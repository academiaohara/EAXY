"use client";

import { useTween } from "../tween";
import { PAL, TransformerSymbol } from "./tema1-primitivas";

import { hsub } from "../svg-sub";
/** Ilustraciones técnicas para «Valores por unidad» (me1-08). */

function OneLineDiagram({ zones = false }: { zones?: boolean }) {
  const y = 136;
  return (
    <g>
      {zones && (
        <g>
          <rect x={16} y={48} width={116} height={154} rx={8} fill={PAL.primaryTint} stroke="#1d5bbf33" strokeWidth={0.9} />
          <rect x={136} y={48} width={186} height={154} rx={8} fill={PAL.fluxTint} stroke="#b4530933" strokeWidth={0.9} />
          <rect x={326} y={48} width={138} height={154} rx={8} fill={PAL.secondaryTint} stroke="#7e3fa033" strokeWidth={0.9} />

          <text x={74} y={192} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PAL.primary}>
            {hsub("U_b = 66 kV")}
          </text>
          <text x={229} y={192} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PAL.flux}>
            {hsub("U_b = 20 kV")}
          </text>
          <text x={395} y={192} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PAL.secondary}>
            {hsub("U_b = 6 kV")}
          </text>
        </g>
      )}

      {/* Generador / Red */}
      <circle cx={48} cy={y} r={16} fill="#ffffff" stroke={PAL.ink} strokeWidth={1.8} />
      <path d={`M37,${y} q5.5,-9 11,0 t11,0`} fill="none" stroke={PAL.ink} strokeWidth={1.6} />
      <text x={48} y={y - 24} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PAL.ink}>
        Red
      </text>

      {/* Conexión hasta T1 */}
      <line x1={64} y1={y} x2={114} y2={y} stroke={PAL.ink} strokeWidth={1.9} />
      <TransformerSymbol cx={130} cy={y} r={13} vertical={false} />
      <text x={130} y={y - 24} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PAL.ink}>
        T1
      </text>

      {/* Línea media */}
      <line x1={146} y1={y} x2={292} y2={y} stroke={PAL.ink} strokeWidth={1.9} />
      <text x={219} y={y - 12} textAnchor="middle" fontSize={11} fontWeight={600} fill={PAL.muted}>
        línea
      </text>

      {/* Bifurcación T2 || T3 */}
      <g stroke={PAL.ink} strokeWidth={1.8} fill="none">
        <polyline points={`292,${y - 34} 292,${y + 34}`} />
        <line x1={292} y1={y - 34} x2={310} y2={y - 34} />
        <line x1={292} y1={y + 34} x2={310} y2={y + 34} />
        <line x1={342} y1={y - 34} x2={370} y2={y - 34} />
        <line x1={342} y1={y + 34} x2={370} y2={y + 34} />
      </g>
      <TransformerSymbol cx={326} cy={y - 34} r={11} vertical={false} />
      <TransformerSymbol cx={326} cy={y + 34} r={11} vertical={false} />
      <text x={326} y={y - 52} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={PAL.ink}>
        T2
      </text>
      <text x={326} y={y + 60} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={PAL.ink}>
        T3
      </text>

      {/* Barras de 6 kV */}
      <line x1={370} y1={y - 52} x2={370} y2={y + 52} stroke={PAL.ink} strokeWidth={5} strokeLinecap="round" />
      <text x={414} y={y - 4} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.ink}>
        Barras
      </text>
      <text x={414} y={y + 12} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.secondary}>
        6 kV
      </text>
    </g>
  );
}

// ── 1. Hoja 1 · Tres zonas de tensión con una potencia base común ────────

export function PerUnitZonesFigure({ beat }: { beat: number }) {
  const zonesAlpha = useTween(beat >= 1 ? 1 : 0, beat, 360);
  const eqAlpha = useTween(beat >= 2 ? 1 : 0, beat, 380);

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Esquema unifilar con tres zonas de tensión base"
    >
      <rect x={148} y={14} width={184} height={24} rx={12} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={240} y={30} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.ink}>
        {hsub("Potencia base común S_b")}
      </text>

      <OneLineDiagram zones={zonesAlpha > 0.1} />

      {/* En Paso 3: el esquema en p.u. sin transformadores */}
      {eqAlpha > 0.02 && (
        <g opacity={eqAlpha}>
          <rect x={16} y={220} width={448} height={82} rx={10} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
          <text x={240} y={240} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.nominal}>
            {hsub("En p.u. desaparecen las relaciones rₜ: queda una simple red de reactancias")}
          </text>
          <g transform="translate(0, 6)">
            <line x1={40} y1={265} x2={436} y2={265} stroke={PAL.ink} strokeWidth={1.6} />
            {[
              { x: 96, w: 68, label: "x_red" },
              { x: 188, w: 68, label: "x_T1" },
              { x: 280, w: 68, label: "z_L" },
              { x: 376, w: 76, label: "x_T2 ∥ x_T3" },
            ].map((b) => (
              <g key={b.label}>
                <rect x={b.x - b.w / 2} y={253} width={b.w} height={24} rx={6} fill="#ffffff" stroke={PAL.primary} strokeWidth={1.4} />
                <text x={b.x} y={268} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={PAL.primary}>
                  {hsub(b.label)}
                </text>
              </g>
            ))}
          </g>
        </g>
      )}
    </svg>
  );
}

// ── 2. Hoja 2 · Conversión de cada elemento a la base común ──────────────

export function BaseChangeFigure({ beat }: { beat: number }) {
  const linesAlpha = useTween(beat >= 1 ? 1 : 0, beat, 380);

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Esquema unifilar del ejemplo"
    >
      <OneLineDiagram zones />

      {/* Tres tarjetas de conversión abajo */}
      <g>
        <rect x={16} y={220} width={140} height={82} rx={10} fill={PAL.primaryTint} stroke="#1d5bbf44" strokeWidth={1} opacity={0.35 + 0.65 * linesAlpha} />
        <text x={86} y={242} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PAL.primary}>
          {hsub("Red (S_cc)")}
        </text>
        <text x={86} y={264} textAnchor="middle" fontSize={11} fontWeight={600} fill={PAL.ink}>
          {hsub("x_red = S_b / S_cc")}
        </text>
        <text x={86} y={284} textAnchor="middle" fontSize={10} fill={PAL.muted}>
          zona 66 kV
        </text>

        <rect x={170} y={220} width={140} height={82} rx={10} fill={PAL.fluxTint} stroke="#b4530944" strokeWidth={1} />
        <text x={240} y={242} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PAL.flux}>
          {hsub("Trafo (ε_cc)")}
        </text>
        <text x={240} y={264} textAnchor="middle" fontSize={11} fontWeight={600} fill={PAL.ink}>
          {hsub("x_T = ε_cc · (S_b / S_n)")}
        </text>
        <text x={240} y={284} textAnchor="middle" fontSize={10} fill={PAL.muted}>
          cambio de base
        </text>

        <rect x={324} y={220} width={140} height={82} rx={10} fill={PAL.secondaryTint} stroke="#7e3fa044" strokeWidth={1} opacity={0.35 + 0.65 * linesAlpha} />
        <text x={394} y={242} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PAL.secondary}>
          Línea (Ω)
        </text>
        <text x={394} y={264} textAnchor="middle" fontSize={11} fontWeight={600} fill={PAL.ink}>
          {hsub("z_L = Z_L / Z_b")}
        </text>
        <text x={394} y={284} textAnchor="middle" fontSize={10} fill={PAL.muted}>
          {hsub("Z_b = U_b² / S_b")}
        </text>
      </g>
    </svg>
  );
}
