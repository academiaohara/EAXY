"use client";

import type { KeyboardEvent } from "react";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { hsub } from "../svg-sub";
import { Badge, CadBackdrop, DimLine, ForceArrow, TPAL, TecDefs, q, useLiveClock, useTecId } from "./dibujo-tec";
import { SvgButton } from "./robot";

/** Tecnología 1.º ESO · 10 Comunicación y difusión de ideas · 3. Modelado 3D: de un croquis a un sólido. */

/** Reto: prisma de base cuadrada que pese 432 g y quepa en una caja de 5 × 5 × 12 cm. Solo sale en aluminio, con 4 cm de lado y 10 cm de alto. */
export const MATERIALS = [
  { name: "PLA", density: 1.24 },
  { name: "aluminio", density: 2.7 },
  { name: "acero", density: 7.85 },
] as const;
export const TARGET = 432;
export const volume = (side: number, height: number) => side * side * height;
export const mass = (side: number, height: number, material: number) => Math.round(volume(side, height) * MATERIALS[material].density * 100) / 100;

type State = { side: number; height: number; material: number; checked: boolean };
const INITIAL: State = { side: 3, height: 6, material: 0, checked: false };
const inRange = (v: unknown, lo: number, hi: number) => typeof v === "number" && Number.isInteger(v) && v >= lo && v <= hi;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    side: inRange(s.side, 1, 5) ? (s.side as number) : INITIAL.side,
    height: inRange(s.height, 1, 12) ? (s.height as number) : INITIAL.height,
    material: inRange(s.material, 0, 2) ? (s.material as number) : INITIAL.material,
    checked: s.checked === true,
  };
};

export function checkPiece(side: number, height: number, material: number) {
  const v = volume(side, height);
  const m = mass(side, height, material);
  const d = num(MATERIALS[material].density);
  if (m === TARGET) return { ok: true, message: `Conseguido: V = ${side} · ${side} · ${height} = ${v} cm³ y m = ${v} · ${d} = ${TARGET} g de aluminio.` };
  const side_ = m < TARGET ? "le faltan" : "le sobran";
  return { ok: false, message: `m = ${v} cm³ · ${d} g/cm³ = ${num(m)} g de ${MATERIALS[material].name}: ${side_} ${num(Math.abs(TARGET - m))} g.` };
}

function ExtrusionScene({ beat }: { beat: number }) {
  const id = useTecId();
  const t = useLiveClock(beat === 1, 1.2);
  const depth = beat === 0 ? 0 : beat === 1 ? q(45 + 15 * (1 - Math.cos(t * 2))) : 92;
  const x0 = 138;
  const y0 = 262;
  const profile = "h120 v-38 h-80 v-98 h-40 z";
  const vertices: readonly [number, number][] = [
    [0, 0],
    [120, 0],
    [120, -38],
    [40, -38],
    [40, -136],
    [0, -136],
  ];

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Un perfil en L se extruye hasta convertirse en un sólido">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="CAD 3D · extrusión de croquis" />

      {depth > 0 && (
        <g>
          {/* Caras extruidas en modo sólido (beat 2) o malla transparente (beat 1) */}
          {beat === 2 && (
            <>
              {/* Cara superior del brazo vertical */}
              <polygon
                points={`${x0},${y0 - 136} ${q(x0 + depth)},${q(y0 - 136 - depth)} ${q(x0 + 40 + depth)},${q(y0 - 136 - depth)} ${x0 + 40},${y0 - 136}`}
                fill="#dbeafe"
                stroke={TPAL.blueprintDark}
                strokeWidth={1.3}
                strokeLinejoin="round"
              />
              {/* Cara superior del escalón inferior */}
              <polygon
                points={`${x0 + 40},${y0 - 38} ${q(x0 + 40 + depth)},${q(y0 - 38 - depth)} ${q(x0 + 120 + depth)},${q(y0 - 38 - depth)} ${x0 + 120},${y0 - 38}`}
                fill="#dbeafe"
                stroke={TPAL.blueprintDark}
                strokeWidth={1.3}
                strokeLinejoin="round"
              />
              {/* Cara lateral derecha vertical */}
              <polygon
                points={`${x0 + 40},${y0 - 38} ${x0 + 40},${y0 - 136} ${q(x0 + 40 + depth)},${q(y0 - 136 - depth)} ${q(x0 + 40 + depth)},${q(y0 - 38 - depth)}`}
                fill="#93c5fd"
                stroke={TPAL.blueprintDark}
                strokeWidth={1.3}
                strokeLinejoin="round"
              />
              {/* Cara lateral derecha inferior */}
              <polygon
                points={`${x0 + 120},${y0} ${x0 + 120},${y0 - 38} ${q(x0 + 120 + depth)},${q(y0 - 38 - depth)} ${q(x0 + 120 + depth)},${q(y0 - depth)}`}
                fill="#60a5fa"
                stroke={TPAL.blueprintDark}
                strokeWidth={1.3}
                strokeLinejoin="round"
              />
            </>
          )}

          {/* Perfil posterior y aristas */}
          <path
            d={`M${q(x0 + depth)},${q(y0 - depth)} ${profile}`}
            fill={beat === 1 ? `${TPAL.blueprint}18` : "none"}
            stroke={TPAL.blueprintDark}
            strokeWidth={1.2}
            strokeDasharray={beat === 2 ? "4 3" : undefined}
          />
          {vertices.map(([dx, dy]) => {
            const hidden = dx === 0 && dy === 0 && beat === 2;
            return (
              <line
                key={`${dx},${dy}`}
                x1={x0 + dx}
                y1={y0 + dy}
                x2={q(x0 + dx + depth)}
                y2={q(y0 + dy - depth)}
                stroke={TPAL.blueprintDark}
                strokeWidth={hidden ? 1.1 : 1.4}
                strokeDasharray={hidden ? "4 3" : undefined}
              />
            );
          })}
        </g>
      )}

      {/* Cara frontal del perfil en L */}
      <path
        d={`M${x0},${y0} ${profile}`}
        fill={beat === 2 ? `url(#${id}-blueprint)` : `${TPAL.blueprint}26`}
        stroke={TPAL.blueprint}
        strokeWidth={2}
        strokeLinejoin="round"
      />

      {beat === 0 && (
        <g>
          <DimLine x1={x0} y1={y0} x2={x0 + 120} y2={y0} label="30 mm" offset={20} color={TPAL.blueprint} />
          <DimLine x1={x0} y1={y0 - 136} x2={x0} y2={y0} label="35 mm" offset={30} color={TPAL.blueprint} />
          <Badge x={364} y={136} text="croquis 2D" tone="blue" w={84} />
        </g>
      )}

      {beat === 1 && (
        <g>
          <ForceArrow x1={290} y1={174} x2={364} y2={100} label="extrusión" color={TPAL.ok} width={2.4} />
          <Badge x={386} y={248} text="volumen barrido" tone="ok" w={118} />
        </g>
      )}

      {beat === 2 && <Badge x={378} y={248} text="sólido 3D" tone="blue" w={88} />}
    </svg>
  );
}

function OperationsScene({ beat }: { beat: number }) {
  const id = useTecId();

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Operaciones de modelado 3D">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Operaciones 3D · añadir y quitar" />

      {/* 1. Extrusión */}
      <g>
        <rect x={28} y={38} width={202} height={118} rx={8} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.3} />
        <Badge x={78} y={54} text="EXTRUSIÓN" tone="blue" w={84} />
        <text x={174} y={58} textAnchor="middle" fontSize={10} fill={TPAL.muted}>
          + material
        </text>
        <polygon points="82,126 146,126 164,114 100,114" fill="none" stroke={TPAL.muted} strokeDasharray="3 2" strokeWidth={1.1} />
        <polygon points="82,92 146,92 164,80 100,80" fill="#dbeafe" stroke={TPAL.blueprint} strokeWidth={1.3} />
        <polygon points="146,126 164,114 164,80 146,92" fill="#93c5fd" stroke={TPAL.blueprint} strokeWidth={1.3} />
        <rect x={82} y={92} width={64} height={34} fill={`url(#${id}-blueprint)`} stroke={TPAL.blueprint} strokeWidth={1.4} />
        <ForceArrow x1={182} y1={128} x2={182} y2={82} color={TPAL.ok} width={2} />
        <text x={129} y={145} textAnchor="middle" fontSize={10.5} fill={TPAL.ink}>
          da altura a un perfil
        </text>
      </g>

      {/* 2. Revolución */}
      <g>
        <rect x={250} y={38} width={202} height={118} rx={8} fill="#ffffff" stroke={TPAL.accent} strokeWidth={1.3} />
        <Badge x={304} y={54} text="REVOLUCIÓN" tone="accent" w={90} />
        <text x={402} y={58} textAnchor="middle" fontSize={10} fill={TPAL.muted}>
          + giro
        </text>
        {/* Eje de revolución */}
        <line x1={351} x2={351} y1={72} y2={132} stroke={TPAL.warn} strokeWidth={1.2} strokeDasharray="5 3 1 3" />
        {/* Cilindro/pieza de revolución */}
        <ellipse cx={351} cy={124} rx={36} ry={9} fill="#ede9fe" stroke={TPAL.accent} strokeWidth={1.3} />
        <path d="M315,84 v40 a36,9 0 0 0 72,0 v-40" fill={`${TPAL.accent}20`} stroke={TPAL.accent} strokeWidth={1.3} />
        <ellipse cx={351} cy={84} rx={36} ry={9} fill="#f5ecfa" stroke={TPAL.accent} strokeWidth={1.3} />
        <path d="M326,104 a26,7 0 0 0 50,0" fill="none" stroke={TPAL.warn} strokeWidth={1.6} />
        <polygon points="376,104 369,101 371,108" fill={TPAL.warn} />
        <text x={351} y={145} textAnchor="middle" fontSize={10.5} fill={TPAL.ink}>
          gira un perfil sobre un eje
        </text>
      </g>

      {beat >= 1 && (
        <>
          {/* 3. Corte y agujero */}
          <g>
            <rect x={28} y={172} width={202} height={124} rx={8} fill="#ffffff" stroke={TPAL.warn} strokeWidth={1.3} />
            <Badge x={92} y={188} text="CORTE Y AGUJERO" tone="warn" w={112} />
            <polygon points="78,242 152,242 172,226 98,226" fill={TPAL.steelLight} stroke={TPAL.steelStroke} strokeWidth={1.3} />
            <polygon points="152,242 172,226 172,256 152,272" fill={TPAL.steelDark} stroke={TPAL.steelStroke} strokeWidth={1.3} />
            <rect x={78} y={242} width={74} height={30} fill={`url(#${id}-steel)`} stroke={TPAL.steelStroke} strokeWidth={1.3} />
            <ellipse cx={124} cy={234} rx={13} ry={5} fill="#ffffff" stroke={TPAL.warn} strokeWidth={1.6} />
            <ForceArrow x1={124} y1={206} x2={124} y2={232} color={TPAL.warn} width={2} />
            <text x={129} y={287} textAnchor="middle" fontSize={10.5} fill={TPAL.ink}>
              quitan material
            </text>
          </g>

          {/* 4. Chaflán y redondeo */}
          <g>
            <rect x={250} y={172} width={202} height={124} rx={8} fill="#ffffff" stroke={TPAL.ok} strokeWidth={1.3} />
            <Badge x={324} y={188} text="CHAFLÁN Y REDONDEO" tone="ok" w={132} />
            {/* Izquierda: chaflán */}
            <path d="M276,266 v-44 h28 l18,18 v26 z" fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={1.6} />
            <path d="M304,222 h18 v18" fill="none" stroke={TPAL.muted} strokeDasharray="3 2" strokeWidth={1} />
            <text x={299} y={278} textAnchor="middle" fontSize={9.5} fill={TPAL.muted}>
              chaflán
            </text>
            {/* Derecha: redondeo */}
            <path d="M366,266 v-44 h26 a20,20 0 0 1 20,20 v24 z" fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={1.6} />
            <path d="M392,222 h20 v20" fill="none" stroke={TPAL.muted} strokeDasharray="3 2" strokeWidth={1} />
            <text x={389} y={278} textAnchor="middle" fontSize={9.5} fill={TPAL.muted}>
              redondeo
            </text>
            <text x={351} y={289} textAnchor="middle" fontSize={9.5} fill={TPAL.ink}>
              suavizan aristas vivas
            </text>
          </g>
        </>
      )}
    </svg>
  );
}

function FabricationScene({ beat }: { beat: number }) {
  const id = useTecId();
  const t = useLiveClock(true, 1.2);
  const scan1 = q(334 + 34 * (1 - Math.cos(t * 2)));
  const scan2 = q(334 + 34 * (1 - Math.cos(t * 2 + 2)));
  const scan3 = q(334 + 34 * (1 - Math.cos(t * 2 + 4)));

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Impresora 3D, corte láser y fresadora CNC">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Fabricación digital · máquinas CNC" />

      {/* 1. Impresora 3D */}
      <g>
        <rect x={28} y={36} width={424} height={68} rx={8} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.3} />
        <Badge x={92} y={56} text="IMPRESORA 3D" tone="blue" w={106} />
        <text x={40} y={82} fontSize={11} fill={TPAL.ink}>
          deposita plástico capa a capa · formas complejas
        </text>
        {/* Mini impresora animada */}
        <line x1={322} x2={418} y1={52} y2={52} stroke={TPAL.steelStroke} strokeWidth={2} />
        <rect x={q(scan1 - 7)} y={46} width={14} height={14} rx={2} fill={TPAL.blueprint} />
        <polygon points={`${q(scan1 - 3)},60 ${q(scan1 + 3)},60 ${scan1},67`} fill={TPAL.warn} />
        <rect x={338} y={70} width={60} height={6} rx={1.5} fill="#93c5fd" />
        <rect x={338} y={77} width={60} height={6} rx={1.5} fill="#60a5fa" />
        <rect x={338} y={84} width={60} height={6} rx={1.5} fill={TPAL.blueprint} />
        <line x1={326} x2={414} y1={92} y2={92} stroke={TPAL.steelStroke} strokeWidth={2} />
      </g>

      {/* 2. Corte láser */}
      <g>
        <rect x={28} y={114} width={424} height={68} rx={8} fill="#ffffff" stroke={TPAL.warn} strokeWidth={1.3} />
        <Badge x={92} y={134} text="CORTE LÁSER" tone="warn" w={106} />
        <text x={40} y={160} fontSize={11} fill={TPAL.ink}>
          corta o graba láminas planas según plano 2D
        </text>
        {/* Cabezal láser animado */}
        <rect x={q(scan2 - 8)} y={124} width={16} height={14} rx={2} fill={TPAL.steelStroke} />
        <line x1={scan2} x2={scan2} y1={138} y2={166} stroke={TPAL.warn} strokeWidth={2} />
        <circle cx={scan2} cy={166} r={3.5} fill="#fb923c" />
        <rect x={330} y={166} width={82} height={8} rx={1.5} fill={`url(#${id}-wood)`} stroke={TPAL.woodStroke} strokeWidth={1} />
      </g>

      {/* 3. Fresadora CNC */}
      <g>
        <rect x={28} y={192} width={424} height={68} rx={8} fill="#ffffff" stroke={TPAL.accent} strokeWidth={1.3} />
        <Badge x={92} y={212} text="FRESADORA CNC" tone="accent" w={106} />
        <text x={40} y={238} fontSize={11} fill={TPAL.ink}>
          talla un bloque retirando viruta
        </text>
        {/* Husillo animado */}
        <rect x={q(scan3 - 9)} y={202} width={18} height={16} rx={2} fill={TPAL.accent} />
        <rect x={q(scan3 - 2)} y={218} width={4} height={18} fill={TPAL.steelStroke} />
        <path d="M332,250 v-18 h24 v8 h24 v-8 h28 v18 z" fill={`url(#${id}-steel)`} stroke={TPAL.steelStroke} strokeWidth={1.2} />
      </g>

      {beat >= 1 && (
        <g>
          <rect x={28} y={270} width={424} height={32} rx={7} fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={1.4} />
          <Badge x={88} y={286} text="SEGURIDAD" tone="warn" w={86} />
          <text x={286} y={290} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={TPAL.warn}>
            gafas · pelo recogido · supervisión
          </text>
        </g>
      )}
    </svg>
  );
}

/** Prisma de base cuadrada en perspectiva caballera sombreada según el material elegido. */
function ShadedPrism({
  id,
  x,
  y,
  side,
  height,
  k,
  material,
  dashed = false,
  solved = false,
}: {
  id: string;
  x: number;
  y: number;
  side: number;
  height: number;
  k: number;
  material: number;
  dashed?: boolean;
  solved?: boolean;
}) {
  const w = q(side * k);
  const h = q(height * k);
  const d = q((side * k) / 2 / Math.SQRT2);
  const dash = dashed ? "5 4" : undefined;

  const palette = [
    { front: `url(#${id}-blueprint)`, top: "#eff6ff", side: "#93c5fd", stroke: TPAL.blueprint },
    { front: `url(#${id}-steel)`, top: TPAL.steelLight, side: TPAL.steelDark, stroke: TPAL.steelStroke },
    { front: `url(#${id}-steel-dark)`, top: TPAL.steelMid, side: "#334155", stroke: TPAL.ink },
  ][material];

  const stroke = dashed ? TPAL.muted : solved ? TPAL.ok : palette.stroke;

  return (
    <g>
      {!dashed && (
        <ellipse cx={q(x + w / 2 + d * 0.4)} cy={q(y + 4)} rx={q(w * 0.65)} ry={6} fill="#0f172a" fillOpacity={0.12} />
      )}
      <path
        d={`M${x},${q(y - h)} l${d},${-d} h${w} l${-d},${d} z`}
        fill={dashed ? "none" : palette.top}
        stroke={stroke}
        strokeDasharray={dash}
        strokeWidth={1.6}
        strokeLinejoin="round"
      />
      <path
        d={`M${q(x + w)},${y} v${-h} l${d},${-d} v${h} z`}
        fill={dashed ? "none" : palette.side}
        stroke={stroke}
        strokeDasharray={dash}
        strokeWidth={1.6}
        strokeLinejoin="round"
      />
      <rect
        x={x}
        y={q(y - h)}
        width={w}
        height={h}
        fill={dashed ? "none" : palette.front}
        stroke={stroke}
        strokeDasharray={dash}
        strokeWidth={1.6}
        strokeLinejoin="round"
      />
    </g>
  );
}

function PieceChallengeScene({
  state,
  solved,
  onSet,
}: {
  state: State;
  solved: boolean;
  onSet: (patch: Partial<State>) => void;
}) {
  const id = useTecId();
  const v = volume(state.side, state.height);
  const m = mass(state.side, state.height, state.material);
  const ratio = Math.min(1.4, m / TARGET);
  const barW = q(Math.min(180, (ratio / 1.4) * 180));
  const targetX = q(246 + (1 / 1.4) * 180);
  const dimCard = (
    x: number,
    title: string,
    value: number,
    ariaLabel: string,
    min: number,
    max: number,
    color: string,
    apply: (next: number) => void,
  ) => {
    const cx = x + 104;
    const onKey = (e: KeyboardEvent<SVGGElement>) => {
      if (e.key === "ArrowRight" || e.key === "ArrowUp") {
        e.preventDefault();
        e.stopPropagation();
        apply(Math.min(max, value + 1));
      } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
        e.preventDefault();
        e.stopPropagation();
        apply(Math.max(min, value - 1));
      } else if (e.key === "Home") {
        e.preventDefault();
        e.stopPropagation();
        apply(min);
      } else if (e.key === "End") {
        e.preventDefault();
        e.stopPropagation();
        apply(max);
      }
    };
    return (
      <g key={title}>
        <rect x={x} y={254} width={208} height={46} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.2} />
        <text x={cx} y={268} textAnchor="middle" fontSize={9} fontWeight={700} fill={TPAL.muted}>
          {title}
        </text>
        <g
          role="button"
          tabIndex={value > min ? 0 : -1}
          aria-label={`Reducir ${title.toLowerCase()} 1 cm`}
          aria-disabled={value <= min}
          data-notebook-interactive="true"
          style={{ cursor: value > min ? "pointer" : "default", opacity: value > min ? 1 : 0.45 }}
          onClick={(e) => {
            e.stopPropagation();
            if (value > min) apply(value - 1);
          }}
          onKeyDown={(e) => {
            if ((e.key === "Enter" || e.key === " ") && value > min) {
              e.preventDefault();
              e.stopPropagation();
              apply(value - 1);
            }
          }}
        >
          <rect x={x + 8} y={274} width={58} height={20} rx={5} fill="#ffffff" stroke={color} strokeWidth={1.3} />
          <text x={x + 37} y={288} textAnchor="middle" fontSize={10} fontWeight={700} fill={color} pointerEvents="none">
            − 1 cm
          </text>
        </g>

        <g
          role="button"
          tabIndex={0}
          aria-label={ariaLabel}
          data-notebook-interactive="true"
          style={{ cursor: "ew-resize" }}
          onKeyDown={onKey}
        >
          <rect x={x + 72} y={274} width={64} height={20} rx={5} fill={`${color}18`} stroke={color} strokeWidth={1.1} />
          <text x={cx} y={288} textAnchor="middle" fontSize={11} fontWeight={700} fill={TPAL.ink} pointerEvents="none">
            {`${value} cm`}
          </text>
        </g>

        <g
          role="button"
          tabIndex={value < max ? 0 : -1}
          aria-label={`Aumentar ${title.toLowerCase()} 1 cm`}
          aria-disabled={value >= max}
          data-notebook-interactive="true"
          style={{ cursor: value < max ? "pointer" : "default", opacity: value < max ? 1 : 0.45 }}
          onClick={(e) => {
            e.stopPropagation();
            if (value < max) apply(value + 1);
          }}
          onKeyDown={(e) => {
            if ((e.key === "Enter" || e.key === " ") && value < max) {
              e.preventDefault();
              e.stopPropagation();
              apply(value + 1);
            }
          }}
        >
          <rect x={x + 142} y={274} width={58} height={20} rx={5} fill="#ffffff" stroke={color} strokeWidth={1.3} />
          <text x={x + 171} y={288} textAnchor="middle" fontSize={10} fontWeight={700} fill={color} pointerEvents="none">
            + 1 cm
          </text>
        </g>
      </g>
    );
  };

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: lado, altura y material de un prisma">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="CAD 3D · volumen y masa" />

      {/* Caja envolvente 5 × 5 × 12 cm + prisma actual */}
      <ShadedPrism id={id} x={92} y={218} side={5} height={12} k={13} material={state.material} dashed />
      <ShadedPrism id={id} x={92} y={218} side={state.side} height={state.height} k={13} material={state.material} solved={solved} />

      <DimLine x1={92} y1={218} x2={92 + state.side * 13} y2={218} label={`${state.side} cm`} offset={18} color={TPAL.blueprint} />
      <DimLine x1={92} y1={218 - state.height * 13} x2={92} y2={218} label={`${state.height} cm`} offset={30} color={TPAL.ok} />

      {/* Panel de telemetría a la derecha */}
      <rect x={236} y={36} width={216} height={186} rx={8} fill="#ffffff" stroke={solved ? TPAL.ok : TPAL.panelBorder} strokeWidth={1.3} />
      <text x={248} y={56} fontSize={10} fontWeight={700} fill={TPAL.muted}>
        PROPIEDADES FÍSICAS
      </text>
      <text x={248} y={80} fontSize={13} fill={TPAL.ink}>
        {hsub(`V = ${state.side} · ${state.side} · ${state.height} = ${v} cm³`)}
      </text>
      <text x={248} y={102} fontSize={13} fill={TPAL.ink}>
        {hsub(`ρ = ${num(MATERIALS[state.material].density)} g/cm³`)}
      </text>
      <text x={248} y={128} fontSize={15} fontWeight={700} fill={solved ? TPAL.ok : TPAL.blueprint}>
        {`m = ${num(m)} g`}
      </text>

      {/* Medidor de masa hacia 432 g */}
      <rect x={246} y={142} width={180} height={10} rx={5} fill="#e2e8f0" />
      <rect x={246} y={142} width={barW} height={10} rx={5} fill={m === TARGET ? TPAL.ok : m > TARGET ? TPAL.warn : TPAL.blueprint} />
      <line x1={targetX} x2={targetX} y1={138} y2={156} stroke={TPAL.ok} strokeWidth={2} />
      <text x={targetX} y={168} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={TPAL.ok}>
        {`${TARGET} g`}
      </text>

      <SvgButton
        x={248}
        y={180}
        w={192}
        h={28}
        label={`material: ${MATERIALS[state.material].name}`}
        aria={`material: ${MATERIALS[state.material].name}`}
        onPress={() => onSet({ material: (state.material + 1) % 3 })}
        color={TPAL.accent}
      />

      {dimCard(24, "LADO", state.side, `lado: ${state.side} cm`, 1, 5, TPAL.blueprint, (side) => side !== state.side && onSet({ side }))}
      {dimCard(248, "ALTURA", state.height, `altura: ${state.height} cm`, 1, 12, TPAL.ok, (height) => height !== state.height && onSet({ height }))}
    </svg>
  );
}

export default function L68Cad3d() {
  const [state, setState] = useNotebookState("tec1-68", INITIAL, validate);
  const result = state.checked ? checkPiece(state.side, state.height, state.material) : null;
  const solved = result?.ok === true;
  const set = (patch: Partial<State>) => setState((s) => ({ ...s, ...patch, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Del croquis al sólido",
      beats: 3,
      tutor: {
        say: ["Casi todo modelo 3D empieza por un dibujo plano acotado: el croquis."],
        doubts: [{ id: "vistas", label: "¿Y los planos de la pieza?", message: "Salen solos: el programa saca las vistas y los planos 2D a partir del modelo." }],
      },
    },
    {
      title: "Operaciones de modelado",
      beats: 2,
      tutor: {
        say: ["Unas operaciones añaden material y otras lo quitan."],
        doubts: [{ id: "revolucion", label: "¿Qué es una revolución?", message: "Girar un perfil alrededor de un eje. Así se modela un vaso o una rueda." }],
      },
    },
    {
      title: "Fabricación digital",
      beats: 2,
      tutor: {
        say: ["El mismo archivo del modelo sirve para que una máquina fabrique la pieza."],
        doubts: [{ id: "cual", label: "¿Qué máquina elijo?", message: "Impresora 3D para formas complejas, láser para piezas planas de lámina y fresadora para tallar un bloque." }],
      },
    },
    {
      title: "Una pieza de 432 g",
      done: solved,
      tutor: {
        say: ["Masa = volumen × densidad. El volumen de un prisma es el área del perfil por la altura."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Prueba primero qué material puede dar 432 g justos con medidas enteras. Luego ajusta lado y altura." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-68" title="Modelado 3D: de un croquis a un sólido" level="Tecnología; 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; croquis, extrusión y sólido">Del croquis al sólido</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El modelado 3D crea un objeto virtual con largo, ancho y alto. Se empieza con un croquis 2D acotado, aquí un perfil en L.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La extrusión le da altura: el perfil se desplaza en línea recta y barre un volumen.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>El resultado es un sólido que se puede ver desde cualquier lado, simular y fabricar.</p>
                  </Reveal>
                </div>
                <div>
                  <ExtrusionScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; añadir y quitar material">Operaciones de modelado</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Para añadir material: extrusión, que da altura a un perfil, y revolución, que gira un perfil alrededor de un eje.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Para quitarlo o retocar: corte y agujero eliminan material; chaflán y redondeo suavizan las aristas vivas.</p>
                  </Reveal>
                </div>
                <div>
                  <OperationsScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; del archivo a la máquina">Fabricación digital</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Impresora 3D: deposita plástico fundido capa a capa. Corte láser: corta o graba láminas siguiendo un dibujo 2D. Fresadora CNC: talla la pieza en un bloque.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Ninguna se usa sin supervisión: gafas de protección, pelo recogido y la zona despejada.</p>
                    <Note tone="blue">El modelo también da la masa de la pieza antes de fabricarla: volumen × densidad.</Note>
                  </Reveal>
                </div>
                <div>
                  <FabricationScene beat={beat} />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Una pieza de 432 g</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Diseña un prisma de base cuadrada que pese exactamente 432 g y quepa en una caja de 5 × 5 × 12 cm. Las medidas van en centímetros enteros.</p>
                <p className="nb-caption">Ajusta el lado y la altura con − / + y cambia el material. La caja aparece en discontinuo.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <PieceChallengeScene state={state} solved={solved} onSet={set} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
