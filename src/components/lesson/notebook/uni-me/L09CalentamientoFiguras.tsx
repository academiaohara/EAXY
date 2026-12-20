"use client";

import { DraggablePoint } from "../primitives";
import { useTween } from "../tween";
import { q } from "./dibujo";
import { HEAT, es, hottest, tempRise } from "./transformador";
import { PAL, VecArrow } from "./tema1-primitivas";

/** Ilustraciones técnicas para «Calentamiento y condiciones de servicio» (me1-09). */

const CLASSES: [string, number][] = [
  ["A", 105],
  ["E", 120],
  ["B", 130],
  ["F", 155],
  ["H", 180],
];

const TY0 = 266;
const TK = 1.28; // px por °C

function ThermalColumn({
  x,
  ambient,
  rise,
  limit = HEAT.classLimit,
}: {
  x: number;
  ambient: number;
  rise: number;
  limit?: number;
}) {
  const total = ambient + rise + HEAT.hotSpot;
  const over = total > limit + 1e-9;
  const hAmb = q(ambient * TK);
  const hRise = q(rise * TK);
  const hHot = q(HEAT.hotSpot * TK);
  const yAmb = q(TY0 - hAmb);
  const yRise = q(TY0 - (ambient + rise) * TK);
  const yTot = q(TY0 - total * TK);
  const yLim = q(TY0 - limit * TK);
  // Rótulo del punto caliente y de la clase: el de la clase va al otro lado de la línea para no pisarse.
  const yHotLabel = q(yTot + hHot / 2 + 3);
  const yLimLabel = yHotLabel <= yLim ? yLim + 13 : yLim - 5;

  return (
    <g>
      {/* Bloque ambiente */}
      <rect x={x} y={yAmb} width={64} height={hAmb} fill="#cbd5e1" rx={2} />
      {/* Bloque calentamiento medio */}
      <rect x={x} y={yRise} width={64} height={hRise} fill={over ? "#fb923c" : "#f59e0b"} />
      {/* Bloque punto caliente */}
      <rect x={x} y={yTot} width={64} height={hHot} fill={over ? PAL.alert : PAL.flux} rx={2} />

      {/* Línea límite de la clase B */}
      <line x1={x - 16} y1={yLim} x2={x + 80} y2={yLim} stroke={PAL.nominal} strokeWidth={2} strokeDasharray="6 4" />
      <text x={x + 86} y={yLimLabel} fontSize={11} fontWeight={700} fill={PAL.nominal}>
        {`Clase B (${limit} °C)`}
      </text>

      {/* Etiquetas laterales limpias */}
      <text x={x + 86} y={q(yAmb + hAmb / 2 + 4)} fontSize={10.5} fontWeight={600} fill={PAL.muted}>
        {`ambiente: ${ambient} °C`}
      </text>
      <text x={x + 86} y={q(yRise + hRise / 2 + 4)} fontSize={10.5} fontWeight={600} fill={PAL.flux}>
        {`Δθ medio: ${es(rise, 1)} K`}
      </text>
      <text x={x + 86} y={yHotLabel} fontSize={10} fontWeight={600} fill={over ? PAL.alert : PAL.ink}>
        {`+ punto cal. ${HEAT.hotSpot} K`}
      </text>

      {/* Lectura superior total */}
      <text
        x={x + 32}
        y={yTot - 8}
        textAnchor="middle"
        fontSize={13}
        fontWeight={700}
        fill={over ? PAL.alert : PAL.nominal}
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        {`${es(total, 1)} °C`}
      </text>
    </g>
  );
}

// ── 1. Hoja 1 · Clases térmicas y balance de temperatura ─────────────────

export function ThermalClassesFigure({ beat }: { beat: number }) {
  const colAlpha = useTween(beat >= 1 ? 1 : 0, beat, 380);

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Clases térmicas y temperatura de un transformador de clase B a plena carga"
    >
      {/* Tarjeta izquierda: Clases térmicas */}
      <rect x={12} y={18} width={174} height={272} rx={12} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={99} y={42} textAnchor="middle" fontSize={12} fontWeight={700} fill={PAL.ink}>
        Clases térmicas
      </text>
      {CLASSES.map(([name, t], k) => {
        const isB = name === "B";
        const bw = q((t / 180) * 142);
        return (
          <g key={name}>
            <rect
              x={28}
              y={62 + k * 42}
              width={142}
              height={26}
              rx={6}
              fill={PAL.track}
            />
            <rect
              x={28}
              y={62 + k * 42}
              width={bw}
              height={26}
              rx={6}
              fill={isB ? PAL.nominal : "#94a3b8"}
              opacity={isB ? 0.35 : 0.25}
            />
            <text x={36} y={79 + k * 42} fontSize={11.5} fontWeight={isB ? 700 : 600} fill={isB ? PAL.nominal : PAL.ink}>
              {`Clase ${name} · ${t} °C`}
            </text>
          </g>
        );
      })}

      {/* Tarjeta derecha: Columna térmica a plena carga (Paso 2) */}
      <g opacity={0.22 + 0.78 * colAlpha}>
        <rect x={198} y={18} width={270} height={272} rx={12} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
        <text x={333} y={42} textAnchor="middle" fontSize={12} fontWeight={700} fill={PAL.ink}>
          Plena carga nominal (c = 1)
        </text>
        <ThermalColumn x={222} ambient={40} rise={tempRise(1)} />
      </g>
    </svg>
  );
}

// ── 2. Hoja 2 · Curva exponencial de calentamiento y sobrecarga ──────────

export function OverloadThermalCurveFigure({ beat }: { beat: number }) {
  const overAlpha = useTween(beat >= 1 ? 1 : 0, beat, 400);
  const x0 = 60;
  const x1 = 448;
  const y0 = 264;
  const nomPath = Array.from({ length: 81 }, (_, k) => `${k ? "L" : "M"}${q(x0 + k * 4.8)},${q(y0 - 150 * (1 - Math.exp(-k / 18)))}`).join(" ");
  const overPath = Array.from({ length: 81 }, (_, k) => `${k ? "L" : "M"}${q(x0 + k * 4.8)},${q(y0 - 236 * (1 - Math.exp(-k / 18)))}`).join(" ");
  const xCross = q(x0 + 4.8 * 14.3);

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Calentamiento de la máquina tras una sobrecarga"
    >
      {/* Banda de peligro por encima del límite */}
      <rect x={x0} y={36} width={x1 - x0} height={46} fill={PAL.alertTint} opacity={0.85} />
      <line x1={x0} y1={82} x2={x1} y2={82} stroke={PAL.nominal} strokeWidth={1.8} strokeDasharray="6 4" />
      <text x={x1 - 4} y={74} textAnchor="end" fontSize={11.5} fontWeight={700} fill={PAL.nominal}>
        Límite de la clase térmica
      </text>

      {/* Ejes */}
      <line x1={x0} y1={y0} x2={x1 + 6} y2={y0} stroke={PAL.ink} strokeWidth={1.3} />
      <line x1={x0} y1={y0} x2={x0} y2={34} stroke={PAL.ink} strokeWidth={1.3} />
      <polygon points={`${x1 + 10},${y0} ${x1 + 2},${y0 - 3.5} ${x1 + 2},${y0 + 3.5}`} fill={PAL.ink} />
      <polygon points={`${x0},30 ${x0 - 3.5},38 ${x0 + 3.5},38`} fill={PAL.ink} />

      <text x={x1} y={y0 + 22} textAnchor="end" fontSize={11.5} fontWeight={600} fill={PAL.ink}>
        tiempo
      </text>
      <text x={x0 + 8} y={46} fontSize={11.5} fontWeight={700} fill={PAL.ink}>
        temperatura
      </text>

      {/* Curva de carga nominal */}
      <path d={nomPath} fill="none" stroke={PAL.primary} strokeWidth={3} strokeLinecap="round" />
      <rect x={312} y={122} width={118} height={22} rx={6} fill="#ffffff" stroke="#1d5bbf44" strokeWidth={1} />
      <text x={371} y={137} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.primary}>
        Carga nominal
      </text>

      {/* Curva de sobrecarga (Paso 2) */}
      {overAlpha > 0.02 && (
        <g opacity={overAlpha}>
          <path d={overPath} fill="none" stroke={PAL.alert} strokeWidth={2.6} strokeDasharray="7 4" />
          <line x1={xCross} y1={82} x2={xCross} y2={y0} stroke={PAL.alert} strokeWidth={1.3} strokeDasharray="3 3" />
          <circle cx={xCross} cy={82} r={5} fill={PAL.alert} stroke="#ffffff" strokeWidth={1.4} />
          <rect x={xCross + 8} y={208} width={156} height={36} rx={8} fill="#ffffff" stroke="#c2410c44" strokeWidth={1} />
          <text x={xCross + 86} y={224} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={PAL.alert}>
            Sobrecarga corta:
          </text>
          <text x={xCross + 86} y={238} textAnchor="middle" fontSize={10} fontWeight={600} fill={PAL.muted}>
            admisible hasta este tiempo
          </text>
        </g>
      )}
    </svg>
  );
}

// ── 3. Hoja 3 · Refrigeración ONAN y ONAF ────────────────────────────────

export function CoolingFigure({ beat }: { beat: number }) {
  const fanAlpha = useTween(beat >= 1 ? 1 : 0, beat, 380);

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Cuba con radiadores y ventiladores ONAN y ONAF"
    >
      {/* Cabecera */}
      <rect
        x={90}
        y={14}
        width={300}
        height={24}
        rx={12}
        fill={fanAlpha > 0.5 ? PAL.nominalTint : PAL.fluxTint}
        stroke={fanAlpha > 0.5 ? PAL.nominal : PAL.flux}
        strokeOpacity={0.4}
        strokeWidth={1}
      />
      <text x={240} y={30} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={fanAlpha > 0.5 ? PAL.nominal : PAL.flux}>
        {fanAlpha > 0.5 ? "ONAF · aceite natural + aire forzado" : "ONAN · aceite natural + aire natural"}
      </text>

      {/* Cuba con aceite */}
      <rect x={82} y={76} width={154} height={172} rx={10} fill={PAL.fluxTint} stroke={PAL.steelStroke} strokeWidth={1.8} />
      <rect x={122} y={108} width={74} height={108} rx={6} fill={PAL.steelMid} stroke={PAL.steelStroke} strokeWidth={1.2} />
      <text x={159} y={160} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.ink}>
        Núcleo y
      </text>
      <text x={159} y={175} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.ink}>
        devanados
      </text>
      <text x={159} y={96} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={PAL.flux}>
        aceite caliente ↑
      </text>

      {/* Tubos colectores y radiadores */}
      <g stroke={PAL.primary} strokeWidth={2.4}>
        <line x1={236} y1={104} x2={270} y2={104} />
        <line x1={236} y1={220} x2={270} y2={220} />
      </g>
      <VecArrow x1={240} y1={95} x2={266} y2={95} color={PAL.alert} width={1.6} head={6} />
      <VecArrow x1={266} y1={229} x2={240} y2={229} color={PAL.primary} width={1.6} head={6} />

      {[0, 1, 2, 3, 4, 5].map((k) => (
        <rect
          key={k}
          x={270 + k * 18}
          y={94}
          width={10}
          height={136}
          rx={4}
          fill="#ffffff"
          stroke={PAL.primary}
          strokeWidth={1.5}
        />
      ))}
      <text x={320} y={78} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={PAL.primary}>
        Radiadores
      </text>

      {/* Ventiladores ONAF (Paso 2) */}
      {fanAlpha > 0.02 && (
        <g opacity={fanAlpha}>
          {[0, 1].map((k) => {
            const fx = 294 + k * 52;
            const fy = 266;
            return (
              <g key={k}>
                <circle cx={fx} cy={fy} r={15} fill={PAL.nominalTint} stroke={PAL.nominal} strokeWidth={1.8} />
                <path d={`M${fx},${fy} l8,-8 M${fx},${fy} l-8,-8 M${fx},${fy} l0,11`} stroke={PAL.nominal} strokeWidth={2} strokeLinecap="round" />
                <VecArrow x1={fx} y1={246} x2={fx} y2={198} color={PAL.nominal} width={2} head={7} />
              </g>
            );
          })}
          <text x={386} y={270} fontSize={11.5} fontWeight={700} fill={PAL.nominal}>
            Ventiladores
          </text>
        </g>
      )}

      <rect x={80} y={286} width={320} height={24} rx={12} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <text x={240} y={302} textAnchor="middle" fontSize={11} fontWeight={600} fill={PAL.ink}>
        {fanAlpha > 0.5 ? "Evacua más calor ⇒ mayor potencia nominal en placa" : "Convección natural del aceite y del aire exterior"}
      </text>
    </svg>
  );
}

// ── 4. Hoja 5 · Reto interactivo: verano a 50 °C ─────────────────────────

const X0 = 60;
const X1 = 420;
const cx = (c: number) => q(X0 + ((c - 0.5) / 0.8) * (X1 - X0));
const AMBIENT = 50;

export function SummerChallengeFigure({
  c,
  solved,
  onChangeC,
}: {
  c: number;
  solved: boolean;
  onChangeC: (nextC: number) => void;
}) {
  const hot = hottest(c, AMBIENT);
  const over = hot > HEAT.classLimit + 1e-9;
  const color = over ? PAL.alert : solved ? PAL.nominal : PAL.secondary;

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Reto: temperatura del punto caliente según la carga"
    >
      <rect x={24} y={14} width={432} height={248} rx={12} fill={PAL.cardBg} stroke={PAL.cardBorder} strokeWidth={1} />
      <rect x={36} y={24} width={128} height={24} rx={12} fill={PAL.alertTint} stroke={PAL.alert} strokeOpacity={0.35} strokeWidth={1} />
      <text x={100} y={40} textAnchor="middle" fontSize={11} fontWeight={700} fill={PAL.alert}>
        Caseta a 50 °C
      </text>

      <g transform="translate(0, -14)">
        <ThermalColumn x={68} ambient={AMBIENT} rise={tempRise(c)} />
      </g>

      {/* Deslizador de índice de carga */}
      <text x={36} y={282} fontSize={11.5} fontWeight={600} fill={PAL.muted}>
        Índice de carga c:
      </text>
      <text
        x={444}
        y={282}
        textAnchor="end"
        fontSize={13}
        fontWeight={700}
        fill={color}
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        {`${es(c, 2)} (${es(c * 100, 0)} %)`}
      </text>
      <line x1={X0} x2={X1} y1={300} y2={300} stroke="#cbd5e1" strokeWidth={4} strokeLinecap="round" />
      <line x1={X0} x2={cx(c)} y1={300} y2={300} stroke={color} strokeWidth={4} strokeLinecap="round" />

      <DraggablePoint
        x={cx(c)}
        y={300}
        label={`índice de carga: ${es(c, 2)}`}
        color={color}
        step={(X1 - X0) / 80}
        onMove={(mx) => {
          const nextC = Math.max(0.5, Math.min(1.3, Math.round(0.5 * 100 + ((mx - X0) / (X1 - X0)) * 80) / 100));
          onChangeC(nextC);
        }}
      />
    </svg>
  );
}
