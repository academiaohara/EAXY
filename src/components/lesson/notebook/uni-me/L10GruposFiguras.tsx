"use client";

import { useTween } from "../tween";
import { q } from "./dibujo";
import {
  GaugeBar,
  HelicalCoilBack,
  HelicalCoilFront,
  LaminatedCore,
  PAL,
  Terminal,
  VecArrow,
  useSvgPrefix,
} from "./tema1-primitivas";

import { hsub } from "../svg-sub";
/** Ilustraciones técnicas para «Grupos de conexión y otros transformadores» (me1-10). */

const rad = (deg: number) => (deg * Math.PI) / 180;
const clock = (cx: number, cy: number, r: number, hour: number) => ({
  x: q(cx + r * Math.sin(rad(hour * 30))),
  y: q(cy - r * Math.cos(rad(hour * 30))),
});
const tip = (x: number, y: number, deg: number, l: number) => ({
  x: q(x + l * Math.cos(rad(deg))),
  y: q(y - l * Math.sin(rad(deg))),
});

// ── 1. Hoja 1 · Reloj de índice horario ──────────────────────────────────

export function ClockIndexFigure({ beat }: { beat: number }) {
  const dy11Alpha = useTween(beat >= 1 ? 1 : 0, beat, 360);
  const dy5Alpha = useTween(beat >= 2 ? 1 : 0, beat, 360);

  const cx = 172;
  const cy = 160;
  const R = 114;
  const high = clock(cx, cy, 86, 0);
  const p11 = clock(cx, cy, 58, 11);
  const p5 = clock(cx, cy, 58, 5);

  const rArc = R + 12;
  const a0 = 104;
  const a1 = 136;
  const arcStart = tip(cx, cy, a0, rArc);
  const arcEnd = tip(cx, cy, a1 - 2.5, rArc);
  const arcTip = tip(cx, cy, a1, rArc);
  const tx = -Math.sin(rad(a1));
  const ty = -Math.cos(rad(a1));
  const nx = Math.cos(rad(a1));
  const ny = -Math.sin(rad(a1));
  const headLen = 8;
  const headHalf = 3.4;
  const bx = arcTip.x - tx * headLen;
  const by = arcTip.y - ty * headLen;
  const arcHead = `${arcTip.x},${arcTip.y} ${q(bx + nx * headHalf)},${q(by + ny * headHalf)} ${q(bx - nx * headHalf)},${q(by - ny * headHalf)}`;
  const arcLabel = tip(cx, cy, 118, rArc + 14);

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Reloj con la tensión de alta en las 12 y la de baja en las 11 o en las 5"
    >
      {/* Esfera del reloj */}
      <circle cx={cx} cy={cy} r={R} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1.6} />
      <circle cx={cx} cy={cy} r={R - 18} fill="#ffffff" stroke="#e2e8f0" strokeWidth={1} />
      {Array.from({ length: 12 }, (_, k) => {
        const h = k === 0 ? 12 : k;
        const p = clock(cx, cy, R - 10, h);
        const tick0 = clock(cx, cy, R - 20, h);
        const tick1 = clock(cx, cy, R - 25, h);
        return (
          <g key={h}>
            <line x1={tick0.x} y1={tick0.y} x2={tick1.x} y2={tick1.y} stroke="#cbd5e1" strokeWidth={1.1} />
            <text x={p.x} y={p.y + 4} textAnchor="middle" fontSize={11.5} fontWeight={h === 12 ? 700 : 500} fill={h === 12 ? PAL.primary : PAL.muted}>
              {hsub(h)}
            </text>
          </g>
        );
      })}

      {/* Sector 30° para Dy11 */}
      {dy11Alpha > 0.02 && (
        <g opacity={dy11Alpha}>
          <path
            d={`M${cx},${cy} L${cx},${cy - 54} A54,54 0 0 0 ${clock(cx, cy, 54, 11).x},${clock(cx, cy, 54, 11).y} Z`}
            fill={PAL.secondaryTint}
            stroke={PAL.secondary}
            strokeOpacity={0.45}
            strokeWidth={1}
          />
          <VecArrow x1={cx} y1={cy} x2={p11.x} y2={p11.y} color={PAL.secondary} width={2.8} head={8} />
          <text x={q(p11.x - 18)} y={q(p11.y - 6)} textAnchor="end" fontSize={11.5} fontWeight={700} fill={PAL.secondary}>
            Dy11
          </text>
        </g>
      )}

      {/* Sector y aguja para Dy5 */}
      {dy5Alpha > 0.02 && (
        <g opacity={dy5Alpha}>
          <VecArrow x1={cx} y1={cy} x2={p5.x} y2={p5.y} color={PAL.flux} width={2.8} head={8} />
          <text x={q(p5.x + 16)} y={q(p5.y + 12)} fontSize={11.5} fontWeight={700} fill={PAL.flux}>
            Dy5
          </text>
        </g>
      )}

      {/* Aguja de alta en las 12 */}
      <VecArrow x1={cx} y1={cy} x2={high.x} y2={high.y} color={PAL.primary} width={3.2} head={9} />
      <circle cx={cx} cy={cy} r={4.5} fill={PAL.ink} />
      <text x={cx + 12} y={cy - 68} fontSize={11.5} fontWeight={700} fill={PAL.primary}>
        Alta (12)
      </text>

      {/* Sentido de giro antihorario */}
      <path d={`M${arcStart.x},${arcStart.y} A${rArc},${rArc} 0 0 0 ${arcEnd.x},${arcEnd.y}`} fill="none" stroke={PAL.muted} strokeWidth={1.6} strokeLinecap="round" />
      <polygon points={arcHead} fill={PAL.muted} />
      <text x={arcLabel.x} y={arcLabel.y} textAnchor="end" fontSize={10.5} fontWeight={600} fill={PAL.muted}>
        giro ω
      </text>

      {/* Tarjetas de lectura a la derecha */}
      <rect x={306} y={48} width={158} height={58} rx={10} fill={PAL.primaryTint} stroke="#1d5bbf44" strokeWidth={1} />
      <text x={385} y={72} textAnchor="middle" fontSize={12} fontWeight={700} fill={PAL.primary}>
        1 hora = 30°
      </text>
      <text x={385} y={91} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={PAL.muted}>
        Yy0: alta y baja en fase
      </text>

      <rect x={306} y={124} width={158} height={62} rx={10} fill={PAL.secondaryTint} stroke="#7e3fa044" strokeWidth={1} opacity={0.3 + 0.7 * dy11Alpha} />
      <text x={385} y={149} textAnchor="middle" fontSize={12} fontWeight={700} fill={PAL.secondary}>
        Dy11 · las 11
      </text>
      <text x={385} y={168} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={PAL.muted}>
        baja adelanta 30°
      </text>

      <rect x={306} y={204} width={158} height={62} rx={10} fill={PAL.fluxTint} stroke="#b4530944" strokeWidth={1} opacity={0.3 + 0.7 * dy5Alpha} />
      <text x={385} y={229} textAnchor="middle" fontSize={12} fontWeight={700} fill={PAL.flux}>
        Dy5 · las 5
      </text>
      <text x={385} y={248} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={PAL.muted}>
        baja retrasa 150°
      </text>
    </svg>
  );
}

// ── 2. Hoja 2 · Estrella vs. Zigzag ──────────────────────────────────────

export function ZigzagPhasorFigure({ beat }: { beat: number }) {
  const phases = [90, -30, 210];
  const cx = 178;
  const cy = 166;
  const isZigzag = beat >= 1;

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Tensiones del zigzag: cada fase es la suma de dos mitades de columnas distintas"
    >
      <circle cx={cx} cy={cy} r={116} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1.2} />
      <circle cx={cx} cy={cy} r={66} fill="none" stroke="#e2e8f0" strokeDasharray="3 3" strokeWidth={1} />

      {phases.map((deg, k) => {
        const a = tip(cx, cy, deg, 66);
        const b = tip(a.x, a.y, phases[(k + 1) % 3]! + 180, 66);
        const res = tip(cx, cy, deg + 30, 66 * Math.sqrt(3));
        return (
          <g key={deg}>
            {!isZigzag ? (
              <VecArrow x1={cx} y1={cy} x2={tip(cx, cy, deg, 108).x} y2={tip(cx, cy, deg, 108).y} color={PAL.primary} width={2.8} head={8} />
            ) : (
              <g>
                <VecArrow x1={cx} y1={cy} x2={a.x} y2={a.y} color={PAL.primary} width={2.4} head={7} />
                <VecArrow x1={a.x} y1={a.y} x2={b.x} y2={b.y} color={PAL.secondary} width={2.4} head={7} />
                <line x1={cx} y1={cy} x2={res.x} y2={res.y} stroke={PAL.nominal} strokeWidth={2.2} strokeDasharray="5 4" />
              </g>
            )}
          </g>
        );
      })}
      <circle cx={cx} cy={cy} r={4} fill={PAL.ink} />

      {/* Leyenda a la derecha */}
      <rect x={312} y={48} width={152} height={224} rx={12} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={388} y={76} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={PAL.ink}>
        {isZigzag ? "Zigzag (Yzn)" : "Estrella (Yn)"}
      </text>

      {isZigzag ? (
        <g>
          <line x1={326} y1={108} x2={346} y2={108} stroke={PAL.primary} strokeWidth={2.6} />
          <text x={352} y={112} fontSize={10.5} fontWeight={600} fill={PAL.primary}>
            ½ fase col. A
          </text>
          <line x1={326} y1={134} x2={346} y2={134} stroke={PAL.secondary} strokeWidth={2.6} />
          <text x={352} y={138} fontSize={10.5} fontWeight={600} fill={PAL.secondary}>
            ½ fase col. B
          </text>
          <line x1={326} y1={160} x2={346} y2={160} stroke={PAL.nominal} strokeWidth={2.2} strokeDasharray="4 3" />
          <text x={352} y={164} fontSize={10.5} fontWeight={700} fill={PAL.nominal}>
            Tensión final
          </text>
          <rect x={324} y={190} width={128} height={62} rx={8} fill={PAL.primaryTint} stroke="#1d5bbf33" strokeWidth={1} />
          <text x={388} y={212} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.primary}>
            Suma a 120°:
          </text>
          <text x={388} y={230} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={PAL.ink}>
            soporta desequilibrio
          </text>
          <text x={388} y={244} textAnchor="middle" fontSize={10} fontWeight={600} fill={PAL.muted}>
            (+15 % más de cobre)
          </text>
        </g>
      ) : (
        <g>
          <text x={388} y={120} textAnchor="middle" fontSize={11} fontWeight={600} fill={PAL.primary}>
            Cada fase entera en
          </text>
          <text x={388} y={136} textAnchor="middle" fontSize={11} fontWeight={600} fill={PAL.primary}>
            una sola columna
          </text>
          <rect x={324} y={166} width={128} height={74} rx={8} fill="#ffffff" stroke={PAL.cardBorder} strokeWidth={1} />
          <text x={388} y={190} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={PAL.muted}>
            Dyn en distribución:
          </text>
          <text x={388} y={208} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={PAL.ink}>
            el triángulo D cierra
          </text>
          <text x={388} y={224} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={PAL.ink}>
            los 3.ᵒˢ armónicos
          </text>
        </g>
      )}
    </svg>
  );
}

// ── 3. Hoja 3 · Banco en V (triángulo abierto) ───────────────────────────

export function OpenDeltaFigure({ beat }: { beat: number }) {
  const capAlpha = useTween(beat >= 1 ? 1 : 0, beat, 380);
  const A = { x: 148, y: 58 };
  const B = { x: 46, y: 234 };
  const C = { x: 250, y: 234 };

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Triángulo con dos lados con transformador y el tercero abierto"
    >
      {/* Dos transformadores activos */}
      {[
        { p1: A, p2: B },
        { p1: A, p2: C },
      ].map(({ p1, p2 }, k) => {
        const mx = q((p1.x + p2.x) / 2);
        const my = q((p1.y + p2.y) / 2);
        return (
          <g key={k}>
            <line x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} stroke={PAL.primary} strokeWidth={3} />
            <circle cx={mx} cy={my} r={18} fill="#ffffff" stroke={PAL.primary} strokeWidth={2.2} />
            <text x={mx} y={my + 5} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={PAL.primary}>
              {hsub("S₁")}
            </text>
          </g>
        );
      })}

      {/* Lado abierto */}
      <line x1={B.x} y1={B.y} x2={C.x} y2={C.y} stroke={PAL.alert} strokeWidth={2.2} strokeDasharray="7 5" />
      <text x={148} y={258} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.alert}>
        lado abierto (sin trafo)
      </text>

      {/* Vértices A, B, C */}
      {[
        { p: A, label: "A", dx: 0, dy: -12 },
        { p: B, label: "B", dx: -14, dy: 4 },
        { p: C, label: "C", dx: 14, dy: 4 },
      ].map(({ p, label, dx, dy }) => (
        <g key={label}>
          <circle cx={p.x} cy={p.y} r={5} fill={PAL.ink} />
          <text x={p.x + dx} y={p.y + dy} textAnchor="middle" fontSize={12} fontWeight={700} fill={PAL.ink}>
            {hsub(label)}
          </text>
        </g>
      ))}
      <text x={148} y={194} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={PAL.muted}>
        La 3.ª tensión sigue equilibrada
      </text>

      {/* Comparación de potencia a la derecha (Paso 2) */}
      <g opacity={0.28 + 0.72 * capAlpha}>
        <rect x={282} y={36} width={184} height={248} rx={12} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
        <text x={374} y={62} textAnchor="middle" fontSize={12} fontWeight={700} fill={PAL.ink}>
          Capacidad del banco
        </text>
        <text x={374} y={82} textAnchor="middle" fontSize={11} fontWeight={600} fill={PAL.muted}>
          {hsub("Cada unidad lleva ahora I_L")}
        </text>

        <text x={296} y={118} fontSize={11} fontWeight={700} fill={PAL.primary}>
          {hsub("3 trafos (Δ): 3·S₁ (100 %)")}
        </text>
        <GaugeBar x={296} y={128} w={132} value={1} max={1} color={PAL.primary} label="" text="" />

        <text x={296} y={176} fontSize={11} fontWeight={700} fill={PAL.nominal}>
          {hsub("2 trafos (V): √3·S₁ (57,7 %)")}
        </text>
        <GaugeBar x={296} y={186} w={132} value={0.577} max={1} color={PAL.nominal} label="" text="" />

        <rect x={296} y={224} width={156} height={44} rx={8} fill={PAL.nominalTint} stroke="#167a3f44" strokeWidth={1} />
        <text x={374} y={243} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.nominal}>
          {hsub("S_V = √3 · S₁")}
        </text>
        <text x={374} y={259} textAnchor="middle" fontSize={10} fontWeight={600} fill={PAL.muted}>
          (86,6 % de los 2 instalados)
        </text>
      </g>
    </svg>
  );
}

// ── 4. Hoja 4 · Autotransformador ────────────────────────────────────────

export function AutotransformerFigure({ beat }: { beat: number }) {
  const idPrefix = useSvgPrefix();
  const safetyAlpha = useTween(beat >= 1 ? 1 : 0, beat, 380);

  const core = { x: 158, y: 40, w: 122, h: 204, t: 26, dx: 6, dy: -5 };
  const coil = { cx: 171, y0: 56, y1: 228, turns: 12, width: 40 };

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Autotransformador: un devanado con toma intermedia que comparte la corriente"
    >
      <HelicalCoilBack {...coil} darkColor={PAL.primaryDark} />
      <LaminatedCore {...core} idPrefix={idPrefix} showLaminations={false} />
      <HelicalCoilFront
        {...coil}
        color={PAL.primary}
        lightColor={PAL.primaryLight}
        darkColor={PAL.primaryDark}
        idPrefix={`${idPrefix}-auto`}
      />

      {/* Lado primario U₁ (izquierda) */}
      <g stroke={PAL.primary} strokeWidth={2} fill="none">
        <line x1={62} y1={62} x2={151} y2={62} />
        <line x1={62} y1={222} x2={151} y2={222} />
      </g>
      <Terminal cx={60} cy={62} color={PAL.primary} />
      <Terminal cx={60} cy={222} color={PAL.ink} />
      <VecArrow x1={40} y1={210} x2={40} y2={74} color={PAL.primary} width={1.6} head={7} />
      <text x={24} y={147} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={PAL.primary}>
        {hsub("U₁")}
      </text>
      <VecArrow x1={82} y1={52} x2={114} y2={52} color={PAL.primary} width={1.6} head={6.5} />
      <text x={98} y={44} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.primary}>
        {hsub("I₁")}
      </text>

      {/* Toma intermedia y lado secundario U₂ (derecha) */}
      <g stroke={PAL.secondary} strokeWidth={2} fill="none">
        <line x1={191} y1={142} x2={326} y2={142} />
        <line x1={191} y1={222} x2={326} y2={222} stroke={PAL.ink} />
      </g>
      <circle cx={191} cy={142} r={4} fill={PAL.secondary} />
      <Terminal cx={328} cy={142} color={PAL.secondary} />
      <Terminal cx={328} cy={222} color={PAL.ink} />
      <VecArrow x1={348} y1={212} x2={348} y2={152} color={PAL.secondary} width={1.6} head={7} />
      <text x={366} y={187} fontSize={13.5} fontWeight={700} fill={PAL.secondary}>
        {hsub("U₂")}
      </text>
      <VecArrow x1={288} y1={132} x2={320} y2={132} color={PAL.secondary} width={1.6} head={6.5} />
      <text x={304} y={124} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.secondary}>
        {hsub("I₂")}
      </text>

      {/* Llave del tramo común: a la izquierda de la bobina, en el hueco libre entre los cables del primario,
          para que el texto no caiga sobre el núcleo. */}
      <path
        d="M 146 145 h -5 v 74 h 5"
        fill="none"
        stroke={PAL.flux}
        strokeWidth={1.6}
        strokeDasharray="3 3"
      />
      <text x={135} y={178} textAnchor="end" fontSize={10.5} fontWeight={700} fill={PAL.flux}>
        tramo común
      </text>
      <text x={135} y={192} textAnchor="end" fontSize={10.5} fontWeight={700} fill={PAL.flux}>
        {hsub("lleva I₂ − I₁")}
      </text>

      {/* Aviso de falta de aislamiento (Paso 2) */}
      {safetyAlpha > 0.02 && (
        <g opacity={safetyAlpha}>
          <rect x={294} y={36} width={172} height={58} rx={10} fill={PAL.alertTint} stroke={PAL.alert} strokeOpacity={0.45} strokeWidth={1} />
          <text x={380} y={59} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PAL.alert}>
            Sin aislamiento galvánico
          </text>
          <text x={380} y={77} textAnchor="middle" fontSize={10} fontWeight={600} fill={PAL.muted}>
            alta y baja comparten el hilo
          </text>
        </g>
      )}

      <rect x={44} y={266} width={392} height={32} rx={10} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={240} y={286} textAnchor="middle" fontSize={11} fontWeight={600} fill={PAL.ink}>
        Parte de la potencia pasa directa: menos tamaño y pérdidas
      </text>
    </svg>
  );
}
