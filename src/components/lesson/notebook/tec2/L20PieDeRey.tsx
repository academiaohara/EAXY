"use client";

import { useState, type KeyboardEvent } from "react";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, CadBackdrop, TPAL, TecDefs, ToggleChip, q, useTecId } from "../tec1/dibujo-tec";
import { SvgButton } from "../tec1/robot";

/** Tecnología 2.º ESO · 03 Materiales y fabricación · 7. Medición y marcado: el pie de rey. */

export const TARGET_MM = 23.4;
export const caliperReading = (whole: number, tenth: number) => Math.round((whole + tenth * 0.1) * 10) / 10;

export function checkCaliper(whole: number, tenth: number, perpendicular: boolean) {
  const val = caliperReading(whole, tenth);
  if (!perpendicular) {
    return { ok: false, message: "Estás leyendo en ángulo (error de paralaje). Coloca la vista perpendicular a la escala." };
  }
  if (val !== TARGET_MM) {
    return { ok: false, message: `Ahora marca ${num(val)} mm (${whole} enteros + ${tenth} décimas); la pieza mide 23,4 mm.` };
  }
  return { ok: true, message: "Conseguido: vista perpendicular, 23 mm en la regla y división 4 del nonio = 23,4 mm." };
}

type State = { whole: number; tenth: number; perpendicular: boolean; checked: boolean };
const INITIAL: State = { whole: 20, tenth: 0, perpendicular: false, checked: false };
const inRange = (v: unknown, lo: number, hi: number) => typeof v === "number" && Number.isInteger(v) && v >= lo && v <= hi;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    whole: inRange(s.whole, 20, 26) ? (s.whole as number) : INITIAL.whole,
    tenth: inRange(s.tenth, 0, 9) ? (s.tenth as number) : INITIAL.tenth,
    perpendicular: s.perpendicular === true,
    checked: s.checked === true,
  };
};

function InstrumentsScene() {
  const id = useTecId();
  const rows = [
    { name: "Regla / flexómetro", prec: "1 mm", use: "longitudes y distancias" },
    { name: "Escuadra y cartabón", prec: "90° / 45° / 30° / 60°", use: "comprobar y trazar ángulos" },
    { name: "Pie de rey (calibre)", prec: "0,1 mm", use: "diámetros, interiores y fondos" },
    { name: "Punta trazar / granete", prec: "marcado", use: "trazar sobre metal" },
  ] as const;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Instrumentos de medida y trazado en el taller">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Instrumentos de medida y trazado" />
      {rows.map((r, k) => {
        const y = 48 + k * 62;
        return (
          <g key={r.name}>
            <rect x={26} y={y} width={428} height={50} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.3} />
            <text x={42} y={y + 22} fontSize={11.5} fontWeight={700} fill={TPAL.blueprintDark}>
              {r.name}
            </text>
            <text x={42} y={y + 38} fontSize={9.5} fill={TPAL.muted}>
              {r.use}
            </text>
            <Badge x={378} y={y + 25} text={r.prec} tone={k === 2 ? "ok" : "blue"} w={122} />
          </g>
        );
      })}
    </svg>
  );
}

function ParallaxScene({ beat }: { beat: number }) {
  const id = useTecId();
  const [sideView, setSideView] = useState(false);

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Error de paralaje al leer una escala de lado">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Lectura perpendicular vs paralaje" />

      <rect x={36} y={54} width={408} height={192} rx={8} fill="#ffffff" stroke={sideView ? TPAL.warn : TPAL.ok} strokeWidth={1.5} />

      {/* Escala */}
      <line x1={84} x2={396} y1={188} y2={188} stroke={TPAL.ink} strokeWidth={2} />
      {[0, 1, 2, 3, 4, 5].map((k) => {
        const x = 110 + k * 52;
        return <line key={k} x1={x} x2={x} y1={174} y2={188} stroke={TPAL.ink} strokeWidth={1.6} />;
      })}
      {/* Índice real en k=2 */}
      <line x1={214} x2={214} y1={146} y2={174} stroke={TPAL.ok} strokeWidth={3} />
      {/* Línea visual */}
      <circle cx={sideView ? 316 : 214} cy={92} r={10} fill={sideView ? TPAL.warn : TPAL.ok} />
      <line x1={sideView ? 316 : 214} y1={102} x2={sideView ? 176 : 214} y2={188} stroke={sideView ? TPAL.warn : TPAL.ok} strokeWidth={1.8} strokeDasharray="5 3" />

      <Badge x={240} y={222} text={sideView ? "¡Error de paralaje! parece marcar menos" : "Vista perpendicular: lectura exacta ✓"} tone={sideView ? "warn" : "ok"} w={296} />

      {beat >= 1 && (
        <ToggleChip
          x={140}
          y={266}
          w={200}
          h={26}
          label={sideView ? "Mirar perpendicular" : "Ver error de paralaje"}
          active={sideView}
          color={TPAL.warn}
          ariaLabel="Ver error de paralaje"
          onClick={() => setSideView((v) => !v)}
        />
      )}
    </svg>
  );
}

function VernierGuideScene() {
  const id = useTecId();
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cómo se lee un pie de rey con apreciación 0,1 mm">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Nonio · apreciación 0,1 mm" />

      <rect x={28} y={58} width={424} height={192} rx={8} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.4} />
      <Badge x={126} y={84} text="PASO 1 · ENTEROS" tone="blue" w={138} />
      <text x={212} y={88} fontSize={11} fill={TPAL.ink}>
        marca a la izq. del 0 del nonio → 23 mm
      </text>

      <Badge x={126} y={134} text="PASO 2 · DÉCIMAS" tone="ok" w={138} />
      <text x={212} y={138} fontSize={11} fill={TPAL.ink}>
        raya del nonio que coincide → 4
      </text>

      <rect x={68} y={172} width={344} height={48} rx={8} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={1.6} />
      <text x={240} y={202} textAnchor="middle" fontSize={16} fontWeight={700} fill={TPAL.ok}>
        23 + 0,4 = 23,4 mm
      </text>
      <text x={240} y={280} textAnchor="middle" fontSize={10} fill={TPAL.muted}>
        Apreciación = 1 mm / 10 divisiones = 0,1 mm
      </text>
    </svg>
  );
}

function CaliperChallengeScene({
  state,
  solved,
  onSet,
}: {
  state: State;
  solved: boolean;
  onSet: (patch: Partial<State>) => void;
}) {
  const id = useTecId();
  const reading = caliperReading(state.whole, state.tenth);
  // Escala principal fija: 20..28 mm -> 40 px por mm en zoom
  const startX = 72;
  const pxMm = 38;
  const zeroX = q(startX + (state.whole - 20 + state.tenth * 0.1) * pxMm);

  const stepperCard = (
    x: number,
    title: string,
    val: number,
    display: string,
    aria: string,
    min: number,
    max: number,
    stepLabel: string,
    color: string,
    apply: (next: number) => void,
  ) => {
    const cx = x + 104;
    const onKey = (e: KeyboardEvent<SVGGElement>) => {
      if (e.key === "ArrowRight" || e.key === "ArrowUp") {
        e.preventDefault();
        e.stopPropagation();
        apply(Math.min(max, val + 1));
      } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
        e.preventDefault();
        e.stopPropagation();
        apply(Math.max(min, val - 1));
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
        <rect x={x} y={248} width={208} height={48} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.2} />
        <text x={cx} y={262} textAnchor="middle" fontSize={9} fontWeight={700} fill={TPAL.muted}>
          {title}
        </text>
        <g
          role="button"
          tabIndex={val > min ? 0 : -1}
          aria-label={`Reducir ${title.toLowerCase()} ${stepLabel}`}
          aria-disabled={val <= min}
          data-notebook-interactive="true"
          style={{ cursor: val > min ? "pointer" : "default", opacity: val > min ? 1 : 0.45 }}
          onClick={(e) => {
            e.stopPropagation();
            if (val > min) apply(val - 1);
          }}
          onKeyDown={(e) => {
            if ((e.key === "Enter" || e.key === " ") && val > min) {
              e.preventDefault();
              e.stopPropagation();
              apply(val - 1);
            }
          }}
        >
          <rect x={x + 8} y={269} width={58} height={20} rx={5} fill="#ffffff" stroke={color} strokeWidth={1.3} />
          <text x={x + 37} y={283} textAnchor="middle" fontSize={10} fontWeight={700} fill={color} pointerEvents="none">
            {`− ${stepLabel}`}
          </text>
        </g>
        <g role="button" tabIndex={0} aria-label={aria} data-notebook-interactive="true" style={{ cursor: "ew-resize" }} onKeyDown={onKey}>
          <rect x={x + 72} y={269} width={64} height={20} rx={5} fill={`${color}18`} stroke={color} strokeWidth={1.1} />
          <text x={cx} y={283} textAnchor="middle" fontSize={11} fontWeight={700} fill={TPAL.ink} pointerEvents="none">
            {display}
          </text>
        </g>
        <g
          role="button"
          tabIndex={val < max ? 0 : -1}
          aria-label={`Aumentar ${title.toLowerCase()} ${stepLabel}`}
          aria-disabled={val >= max}
          data-notebook-interactive="true"
          style={{ cursor: val < max ? "pointer" : "default", opacity: val < max ? 1 : 0.45 }}
          onClick={(e) => {
            e.stopPropagation();
            if (val < max) apply(val + 1);
          }}
          onKeyDown={(e) => {
            if ((e.key === "Enter" || e.key === " ") && val < max) {
              e.preventDefault();
              e.stopPropagation();
              apply(val + 1);
            }
          }}
        >
          <rect x={x + 142} y={269} width={58} height={20} rx={5} fill="#ffffff" stroke={color} strokeWidth={1.3} />
          <text x={x + 171} y={283} textAnchor="middle" fontSize={10} fontWeight={700} fill={color} pointerEvents="none">
            {`+ ${stepLabel}`}
          </text>
        </g>
      </g>
    );
  };

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: ajustar el pie de rey a 23,4 mm sin paralaje">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Pie de rey · objetivo 23,4 mm" />

      <Badge x={312} y={25} text={`${num(reading)} mm`} tone={reading === TARGET_MM ? "ok" : "blue"} w={86} />
      <Badge x={412} y={25} text={state.perpendicular ? "recta ✓" : "ladeada ✗"} tone={state.perpendicular ? "ok" : "warn"} w={90} />

      {/* Cuerpo ampliado del calibre */}
      <rect x={24} y={50} width={432} height={142} rx={8} fill="#ffffff" stroke={solved ? TPAL.ok : TPAL.panelBorder} strokeWidth={solved ? 2 : 1.2} />
      {/* Regla fija */}
      <rect x={40} y={76} width={400} height={36} rx={3} fill={`url(#${id}-steel)`} stroke={TPAL.steelStroke} strokeWidth={1.3} />
      {Array.from({ length: 10 }, (_, k) => {
        const mx = q(startX + k * pxMm);
        return (
          <g key={k}>
            <line x1={mx} x2={mx} y1={96} y2={112} stroke={TPAL.ink} strokeWidth={1.5} />
            <text x={mx} y={92} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.ink}>
              {20 + k}
            </text>
          </g>
        );
      })}

      {/* Nonio móvil (0..9 décimas) */}
      <g>
        <rect x={zeroX - 8} y={114} width={156} height={32} rx={3} fill={reading === TARGET_MM ? TPAL.okSoft : TPAL.blueprintSoft} stroke={reading === TARGET_MM ? TPAL.ok : TPAL.blueprint} strokeWidth={1.5} />
        <line x1={zeroX} x2={zeroX} y1={114} y2={132} stroke={TPAL.warn} strokeWidth={2.2} />
        <text x={zeroX} y={142} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={TPAL.warn}>
          0
        </text>
        <text x={zeroX + 68} y={134} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={TPAL.blueprintDark}>
          {`nonio: ${state.tenth} déc.`}
        </text>
      </g>

      {/* Pieza objetivo de 23,4 mm */}
      <line x1={q(startX + 3.4 * pxMm)} x2={q(startX + 3.4 * pxMm)} y1={154} y2={176} stroke={TPAL.ok} strokeWidth={2} strokeDasharray="3 2" />
      <text x={q(startX + 3.4 * pxMm)} y={185} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={TPAL.ok}>
        23,4 mm
      </text>

      <SvgButton
        x={124}
        y={204}
        w={232}
        h={28}
        label={`vista: ${state.perpendicular ? "perpendicular ✓" : "de lado (paralaje)"}`}
        aria={`vista: ${state.perpendicular ? "perpendicular" : "de lado"}`}
        onPress={() => onSet({ perpendicular: !state.perpendicular })}
        color={state.perpendicular ? TPAL.ok : TPAL.warn}
      />

      {stepperCard(24, "ENTEROS (mm)", state.whole, `${state.whole} mm`, `enteros: ${state.whole} mm`, 20, 26, "1", TPAL.blueprint, (whole) => whole !== state.whole && onSet({ whole }))}
      {stepperCard(248, "DÉCIMAS (nonio)", state.tenth, `0,${state.tenth}`, `décimas: ${state.tenth}`, 0, 9, "0,1", TPAL.accent, (tenth) => tenth !== state.tenth && onSet({ tenth }))}
    </svg>
  );
}

export default function L20PieDeRey() {
  const [state, setState] = useNotebookState("tec2-20", INITIAL, validate);
  const result = state.checked ? checkCaliper(state.whole, state.tenth, state.perpendicular) : null;
  const solved = result?.ok === true;
  const set = (patch: Partial<State>) => setState((s) => ({ ...s, ...patch, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Instrumentos de medida y trazado",
      beats: 1,
      tutor: {
        say: ["La regla sirve para longitudes grandes; el pie de rey baja hasta la décima de milímetro."],
        doubts: [{ id: "radio", label: "¿Cómo saco el radio de un tubo?", message: "Mides el diámetro exterior con el pie de rey y divides entre 2." }],
      },
    },
    {
      title: "El error de paralaje",
      beats: 2,
      tutor: {
        say: ["Mira siempre perpendicular a la escala para que la marca coincida con su posición real."],
        doubts: [{ id: "apretar", label: "¿Hay que apretar mucho?", message: "No: apoya las mordazas con suavidad para no deformar la pieza ni el calibre." }],
      },
    },
    {
      title: "Leer el nonio",
      beats: 1,
      tutor: {
        say: ["Primero lees los milímetros enteros antes del 0 del nonio y luego la división que coincide."],
        doubts: [{ id: "aprec", label: "¿Qué es la apreciación?", message: "La medida más pequeña que distingue el instrumento: 1 mm / 10 = 0,1 mm." }],
      },
    },
    {
      title: "Mide 23,4 mm con el pie de rey",
      done: solved,
      tutor: {
        say: ["Ajusta enteros a 23, décimas a 4 y coloca la vista perpendicular."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "23 mm enteros, 4 décimas en el nonio y vista perpendicular." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec2-20" title="Medición y marcado: el pie de rey" level="Tecnología; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; herramientas de precisión">Instrumentos de medida y trazado</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Elegimos el instrumento según el tamaño y la precisión que necesitamos: regla, escuadra o pie de rey (0,1 mm).</p>
                </div>
                <div>
                  <InstrumentsScene />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; leer con exactitud">El error de paralaje</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si miras la escala de lado, la raya parece desplazada respecto al índice real.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Pulsa «Ver error de paralaje» para comprobar cómo cambia la lectura aparente.</p>
                  </Reveal>
                </div>
                <div>
                  <ParallaxScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; enteros + décimas">Leer el nonio</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>El nonio de 10 divisiones divide cada milímetro en décimas: primero miras la parte entera y después la raya alineada.</p>
                  <Note tone="blue">Anota siempre las unidades al registrar la medida.</Note>
                </div>
                <div>
                  <VernierGuideScene />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Mide 23,4 mm con el pie de rey</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Coloca el nonio en exactamente 23,4 mm y asegúrate de mirar perpendicular a la escala para evitar el paralaje.</p>
                <p className="nb-caption">Ajusta enteros y décimas con − / + o con las flechas del teclado.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <CaliperChallengeScene state={state} solved={solved} onSet={set} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
