"use client";

import { useState } from "react";
import { Feedback } from "../derivadas-1bach/shared";
import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, CadBackdrop, TPAL, TecDefs, ToggleChip, q, useTecId } from "../tec1/dibujo-tec";
import { SvgButton } from "../tec1/robot";

/** Tecnología 2.º ESO · 03 Materiales y fabricación · 3. Madera, tableros y despiece. */

export const BOARD_MM = { w: 2440, h: 1220 };
export const BOARDS = ["aglomerado", "MDF", "contrachapado marino"] as const;
export const ORIENTATIONS = [
  { label: "400×300", pw: 400, ph: 300 },
  { label: "300×400", pw: 300, ph: 400 },
] as const;

export const cutPieces = (orientIdx: number, kerfMm: number) => {
  const { pw, ph } = ORIENTATIONS[orientIdx];
  const cols = Math.floor((BOARD_MM.w + kerfMm) / (pw + kerfMm));
  const rows = Math.floor((BOARD_MM.h + kerfMm) / (ph + kerfMm));
  return { cols, rows, total: cols * rows };
};

export function checkWoodCut(boardIdx: number, orientIdx: number, kerf: boolean) {
  const res = cutPieces(orientIdx, kerf ? 3 : 0);
  if (boardIdx !== 2) {
    return { ok: false, message: `${BOARDS[boardIdx]} se hincha con la humedad del baño; elige contrachapado marino.` };
  }
  if (!kerf) {
    return { ok: false, message: "Falta descontar el ancho real de corte de la sierra (3 mm)." };
  }
  if (res.total < 24) {
    return { ok: false, message: `En esta orientación solo salen ${res.total} piezas; gira las piezas a 400×300 para sacar 24.` };
  }
  return { ok: true, message: `Conseguido: contrachapado marino, corte de 3 mm y ${res.cols} × ${res.rows} = ${res.total} piezas.` };
}

type State = { boardIdx: number; orientIdx: number; kerf: boolean; checked: boolean };
const INITIAL: State = { boardIdx: 0, orientIdx: 1, kerf: false, checked: false };
const inIdx = (v: unknown, max: number) => typeof v === "number" && Number.isInteger(v) && v >= 0 && v < max;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    boardIdx: inIdx(s.boardIdx, BOARDS.length) ? (s.boardIdx as number) : INITIAL.boardIdx,
    orientIdx: inIdx(s.orientIdx, ORIENTATIONS.length) ? (s.orientIdx as number) : INITIAL.orientIdx,
    kerf: s.kerf === true,
    checked: s.checked === true,
  };
};

function MoistureScene({ beat }: { beat: number }) {
  const id = useTecId();
  const [wet, setWet] = useState(false);

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Comportamiento de tableros de madera ante la humedad">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Tableros derivados · humedad" />

      {[
        { name: "Contrachapado marino", desc: "láminas cruzadas · estable", h: 36, color: TPAL.ok },
        { name: "MDF", desc: "fibras prensadas · liso para pintar", h: wet ? 46 : 36, color: TPAL.blueprint },
        { name: "Aglomerado normal", desc: "virutas con cola · barato", h: wet ? 54 : 36, color: TPAL.warn },
      ].map((b, k) => {
        const y = 52 + k * 74;
        return (
          <g key={b.name}>
            <rect x={28} y={y} width={424} height={60} rx={8} fill="#ffffff" stroke={b.color} strokeWidth={1.3} />
            <rect x={44} y={q(y + 30 - b.h / 2)} width={96} height={b.h} rx={3} fill={`${b.color}30`} stroke={b.color} strokeWidth={1.6} />
            <text x={156} y={y + 26} fontSize={11.5} fontWeight={700} fill={b.color}>
              {b.name}
            </text>
            <text x={156} y={y + 44} fontSize={10} fill={TPAL.muted}>
              {wet && k === 2 ? "¡se hincha y deshace!" : wet && k === 1 ? "se abomba si no se sella" : b.desc}
            </text>
          </g>
        );
      })}

      {beat >= 1 && (
        <ToggleChip
          x={140}
          y={276}
          w={200}
          h={26}
          label={wet ? "Secar tableros" : "Exponer a humedad"}
          active={wet}
          color={TPAL.blueprint}
          ariaLabel="Exponer a humedad"
          onClick={() => setWet((v) => !v)}
        />
      )}
    </svg>
  );
}

function PlywoodLayersScene() {
  const id = useTecId();
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Capas de fibras cruzadas del contrachapado">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Contrachapado · fibras cruzadas" />

      {[0, 1, 2].map((k) => {
        const y = 78 + k * 48;
        const horiz = k % 2 === 0;
        return (
          <g key={k}>
            <rect x={108} y={y} width={264} height={34} rx={4} fill={horiz ? TPAL.woodLight : "#fed7aa"} stroke={TPAL.woodStroke} strokeWidth={1.5} />
            {horiz
              ? [10, 22].map((dy) => <line key={dy} x1={120} x2={360} y1={y + dy} y2={y + dy} stroke={TPAL.woodStroke} strokeOpacity={0.45} />)
              : [130, 175, 220, 265, 310, 350].map((lx) => <line key={lx} x1={lx} x2={lx} y1={y + 4} y2={y + 30} stroke={TPAL.woodStroke} strokeOpacity={0.45} />)}
            <Badge x={240} y={y + 17} text={horiz ? "capa longitudinal (0°)" : "capa transversal (90°)"} tone={horiz ? "blue" : "accent"} w={164} />
          </g>
        );
      })}

      <Badge x={240} y={264} text="Al cruzar las fibras cada capa frena la deformación" tone="ok" w={322} />
    </svg>
  );
}

function CuttingPlanInfoScene() {
  const id = useTecId();
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Regla de cálculo del despiece con ancho de corte de 3 mm">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Plan de corte · 2440 × 1220 mm" />

      <rect x={44} y={56} width={392} height={154} rx={6} fill={TPAL.woodLight} stroke={TPAL.woodStroke} strokeWidth={1.8} />
      <text x={240} y={120} textAnchor="middle" fontSize={13} fontWeight={700} fill={TPAL.woodStroke}>
        6 piezas × 403 mm = 2418 mm ≤ 2443 mm
      </text>
      <text x={240} y={148} textAnchor="middle" fontSize={13} fontWeight={700} fill={TPAL.woodStroke}>
        4 piezas × 303 mm = 1212 mm ≤ 1223 mm
      </text>
      <text x={240} y={178} textAnchor="middle" fontSize={10.5} fill={TPAL.ink}>
        (400 + 3 mm de sierra) · (300 + 3 mm de sierra)
      </text>

      <Badge x={240} y={256} text="Total: 6 × 4 = 24 piezas por tablero" tone="ok" w={280} />
    </svg>
  );
}

function WoodCutChallengeScene({
  state,
  solved,
  onSet,
}: {
  state: State;
  solved: boolean;
  onSet: (patch: Partial<State>) => void;
}) {
  const id = useTecId();
  const orient = ORIENTATIONS[state.orientIdx];
  const res = cutPieces(state.orientIdx, state.kerf ? 3 : 0);
  const bx = 56;
  const by = 48;
  const bw = 368;
  const bh = 168;
  const sx = bw / BOARD_MM.w;
  const sy = bh / BOARD_MM.h;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: optimizar despiece de tablero marino para baño">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Despiece · 2440 × 1220 mm" />

      <Badge x={316} y={25} text={`${res.total} piezas`} tone={res.total === 24 ? "ok" : "warn"} w={86} />
      <Badge x={414} y={25} text={state.kerf ? "sierra 3 mm" : "sin corte"} tone={state.kerf ? "ok" : "warn"} w={90} />

      {/* Tablero */}
      <rect x={bx} y={by} width={bw} height={bh} rx={4} fill="#f1f5f9" stroke={solved ? TPAL.ok : TPAL.steelStroke} strokeWidth={solved ? 2 : 1.5} />
      {Array.from({ length: res.total }, (_, i) => {
        const c = i % res.cols;
        const r = Math.floor(i / res.cols);
        const gap = state.kerf ? 3 : 0;
        const x = q(bx + c * (orient.pw + gap) * sx);
        const y = q(by + r * (orient.ph + gap) * sy);
        const w = q(orient.pw * sx - 1);
        const h = q(orient.ph * sy - 1);
        return (
          <rect
            key={i}
            x={x}
            y={y}
            width={Math.max(4, w)}
            height={Math.max(4, h)}
            rx={1.5}
            fill={state.boardIdx === 2 ? TPAL.okSoft : TPAL.warnSoft}
            stroke={state.boardIdx === 2 ? TPAL.ok : TPAL.warn}
            strokeWidth={1}
          />
        );
      })}

      {/* 3 botones */}
      <SvgButton
        x={24}
        y={236}
        w={156}
        h={30}
        label={state.boardIdx === 2 ? "contrach. marino" : BOARDS[state.boardIdx]}
        aria={`tablero: ${BOARDS[state.boardIdx]}`}
        onPress={() => onSet({ boardIdx: (state.boardIdx + 1) % BOARDS.length })}
        color={state.boardIdx === 2 ? TPAL.ok : TPAL.warn}
      />
      <SvgButton
        x={190}
        y={236}
        w={136}
        h={30}
        label={`pieza: ${orient.label}`}
        aria={`orientación: ${orient.label}`}
        onPress={() => onSet({ orientIdx: (state.orientIdx + 1) % ORIENTATIONS.length })}
        color={res.total === 24 ? TPAL.ok : TPAL.blueprint}
      />
      <SvgButton
        x={336}
        y={236}
        w={120}
        h={30}
        label={`corte: ${state.kerf ? "3 mm" : "0 mm"}`}
        aria={`corte: ${state.kerf ? "3 mm" : "0 mm"}`}
        onPress={() => onSet({ kerf: !state.kerf })}
        color={state.kerf ? TPAL.ok : TPAL.warn}
      />

      <Badge x={240} y={290} text="Objetivo: apto para humedad, corte 3 mm y 24 piezas" tone="blue" w={322} />
    </svg>
  );
}

export default function L16MaderaDespiece() {
  const [state, setState] = useNotebookState("tec2-16", INITIAL, validate);
  const result = state.checked ? checkWoodCut(state.boardIdx, state.orientIdx, state.kerf) : null;
  const solved = result?.ok === true;
  const set = (patch: Partial<State>) => setState((s) => ({ ...s, ...patch, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Madera y tableros derivados",
      beats: 2,
      tutor: {
        say: ["El contrachapado aguanta bien; el aglomerado normal se deshace con la humedad."],
        doubts: [{ id: "mdf", label: "¿Para qué se usa el MDF?", message: "Tiene una cara muy lisa, ideal para pintar o fresar muebles de interior." }],
      },
    },
    {
      title: "Por qué el contrachapado es estable",
      beats: 1,
      tutor: {
        say: ["Cruzar la dirección de las fibras a 90° impide que el tablero se curve."],
        doubts: [{ id: "impar", label: "¿Por qué suele llevar capas impares?", message: "Para que las dos caras exteriores tengan la misma dirección y tiren igual." }],
      },
    },
    {
      title: "Plan de corte (despiece)",
      beats: 1,
      tutor: {
        say: ["Cuenta siempre los 3 mm de la hoja de sierra entre una pieza y la siguiente."],
        doubts: [{ id: "girar", label: "¿Por qué girar las piezas?", message: "Una orientación distinta puede aprovechar mejor el tablero y dar más piezas." }],
      },
    },
    {
      title: "Optimiza el tablero de baño",
      done: solved,
      tutor: {
        say: ["Elige un tablero apto para baño, añade el corte de 3 mm y gira las piezas para sacar 24."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Contrachapado marino, orientación 400×300 y corte de 3 mm." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec2-16" title="Madera, tableros y despiece" level="Tecnología; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; naturales y derivados">Madera y tableros derivados</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Los tableros derivados (contrachapado, MDF, aglomerado) aprovechan mejor el tronco y se comportan distinto ante la humedad.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Pulsa «Exponer a humedad» para ver qué ocurre con cada uno.</p>
                  </Reveal>
                </div>
                <div>
                  <MoistureScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; capas cruzadas">Por qué el contrachapado es estable</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Al encolar láminas finas alternando la dirección de la veta (0° y 90°), cada capa frena la dilatación de la vecina.</p>
                  <Note tone="blue">Por eso el contrachapado marino resiste muy bien en ambientes húmedos.</Note>
                </div>
                <div>
                  <PlywoodLayersScene />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; aprovechar material">Plan de corte (despiece)</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>El despiece organiza las piezas sobre el tablero para desperdiciar lo mínimo, descontando el ancho de sierra (kerf, unos 3 mm).</p>
                </div>
                <div>
                  <CuttingPlanInfoScene />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Optimiza el tablero de baño</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Corta piezas de 400 × 300 mm de un tablero de 2440 × 1220 mm para un mueble de baño, teniendo en cuenta la sierra (3 mm).</p>
                <p className="nb-caption">Elige el tablero adecuado, orienta las piezas y activa el descuento de corte.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <WoodCutChallengeScene state={state} solved={solved} onSet={set} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
