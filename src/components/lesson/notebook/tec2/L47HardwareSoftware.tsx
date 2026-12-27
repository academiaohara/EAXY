"use client";

import { useState } from "react";
import { Feedback } from "../derivadas-1bach/shared";
import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, CadBackdrop, TPAL, TecDefs, ToggleChip, q, useTecId } from "../tec1/dibujo-tec";
import { SvgButton } from "../tec1/robot";

/** Tecnología 2.º ESO · 07 Digitalización · 1. Hardware, software y sistema operativo. */

export const RAM_MB_OPTS = [8000, 8192, 4096] as const;

export function checkSystemSpecs(mbIdx: number, ramVolatile: boolean, osIsSoftware: boolean) {
  if (RAM_MB_OPTS[mbIdx] !== 8192) {
    return { ok: false, message: "Con 1 GB = 1024 MB, 8 GB equivalen a 8 · 1024 = 8192 MB." };
  }
  if (!ramVolatile) {
    return { ok: false, message: "La RAM es rápida pero temporal (se vacía al apagar); el disco guarda los archivos." };
  }
  if (!osIsSoftware) {
    return { ok: false, message: "El sistema operativo (Windows, Linux, macOS...) es software: son programas, no piezas físicas." };
  }
  return { ok: true, message: "Conseguido: 8 GB = 8192 MB, RAM temporal frente a disco y sistema operativo como software." };
}

type State = { mbIdx: number; ramVolatile: boolean; osIsSoftware: boolean; checked: boolean };
const INITIAL: State = { mbIdx: 0, ramVolatile: false, osIsSoftware: false, checked: false };
const inIdx = (v: unknown, max: number) => typeof v === "number" && Number.isInteger(v) && v >= 0 && v < max;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    mbIdx: inIdx(s.mbIdx, RAM_MB_OPTS.length) ? (s.mbIdx as number) : INITIAL.mbIdx,
    ramVolatile: s.ramVolatile === true,
    osIsSoftware: s.osIsSoftware === true,
    checked: s.checked === true,
  };
};

function LayersScene() {
  const id = useTecId();
  const layers = [
    { name: "Aplicaciones", desc: "Navegador, editor de texto, juegos (Software)", tone: "ok" as const },
    { name: "Sistema operativo", desc: "Reparte CPU, RAM, archivos y periféricos (Software)", tone: "blue" as const },
    { name: "Hardware", desc: "CPU, RAM, disco, pantalla, teclado (Físico)", tone: "warn" as const },
  ];

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Las tres capas de un equipo informático: aplicaciones, sistema operativo y hardware">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Capas de un ordenador" />
      {layers.map((l, k) => {
        const y = 54 + k * 80;
        return (
          <g key={l.name}>
            <rect x={26} y={y} width={428} height={64} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.3} />
            <Badge x={102} y={y + 32} text={l.name} tone={l.tone} w={132} />
            <text x={182} y={y + 36} fontSize={10.5} fill={TPAL.ink}>
              {l.desc}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function RamMonitorScene({ beat }: { beat: number }) {
  const id = useTecId();
  const [tabs, setTabs] = useState<4 | 12 | 24>(4);
  const used = 1800 + tabs * 250; // SO + pestañas
  const total = 8192;
  const pct = Math.min(1, used / total);
  const barW = q(pct * 360);
  const warn = pct > 0.85;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Monitor interactivo de uso de memoria RAM según pestañas abiertas">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Monitor RAM · 8 GB (8192 MB)" />
      <Badge x={388} y={25} text={`${used} MB usados`} tone={warn ? "warn" : "ok"} w={128} />

      <rect x={26} y={50} width={428} height={184} rx={8} fill="#ffffff" stroke={warn ? TPAL.warn : TPAL.blueprint} strokeWidth={1.5} />
      <text x={240} y={84} textAnchor="middle" fontSize={12} fontWeight={700} fill={TPAL.ink}>
        {`SO (1800 MB) + ${tabs} pestañas × 250 MB = ${used} MB`}
      </text>
      <rect x={60} y={114} width={360} height={28} rx={5} fill={TPAL.steelLight} />
      <rect x={60} y={114} width={barW} height={28} rx={5} fill={warn ? TPAL.warn : TPAL.ok} />
      <text x={240} y={176} textAnchor="middle" fontSize={11} fontWeight={700} fill={warn ? TPAL.warn : TPAL.ok}>
        {warn ? "RAM casi llena: el equipo se vuelve lento" : "Espacio libre suficiente para trabajar fluido"}
      </text>
      <text x={240} y={208} textAnchor="middle" fontSize={10} fill={TPAL.muted}>
        Cada pestaña consume ~250 MB mientras está abierta en memoria RAM
      </text>

      {beat >= 1 && (
        <g>
          <ToggleChip x={28} y={254} w={132} h={28} label="4 pestañas" active={tabs === 4} color={TPAL.ok} ariaLabel="Abrir 4 pestañas" onClick={() => setTabs(4)} />
          <ToggleChip x={174} y={254} w={132} h={28} label="12 pestañas" active={tabs === 12} color={TPAL.blueprint} ariaLabel="Abrir 12 pestañas" onClick={() => setTabs(12)} />
          <ToggleChip x={320} y={254} w={132} h={28} label="24 pestañas" active={tabs === 24} color={TPAL.warn} ariaLabel="Abrir 24 pestañas" onClick={() => setTabs(24)} />
        </g>
      )}
    </svg>
  );
}

function RamVsDiskScene() {
  const id = useTecId();
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Comparación entre memoria RAM y disco de almacenamiento">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="RAM frente a almacenamiento" />

      <rect x={24} y={54} width={210} height={218} rx={8} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.5} />
      <Badge x={129} y={80} text="Memoria RAM" tone="blue" w={144} />
      <text x={129} y={128} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={TPAL.ink}>
        Muy rápida y temporal
      </text>
      <text x={129} y={162} textAnchor="middle" fontSize={10.5} fill={TPAL.muted}>
        Guarda lo que usas ahora
      </text>
      <text x={129} y={194} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.warn}>
        Se vacía al apagar
      </text>

      <rect x={246} y={54} width={210} height={218} rx={8} fill="#ffffff" stroke={TPAL.ok} strokeWidth={1.5} />
      <Badge x={351} y={80} text="Disco (SSD / HDD)" tone="ok" w={156} />
      <text x={351} y={128} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={TPAL.ink}>
        Más lento y permanente
      </text>
      <text x={351} y={162} textAnchor="middle" fontSize={10.5} fill={TPAL.muted}>
        Guarda archivos y programas
      </text>
      <text x={351} y={194} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.ok}>
        Conserva datos sin luz
      </text>
    </svg>
  );
}

function HardwareChallengeScene({
  state,
  solved,
  onSet,
}: {
  state: State;
  solved: boolean;
  onSet: (patch: Partial<State>) => void;
}) {
  const id = useTecId();
  const ok1 = RAM_MB_OPTS[state.mbIdx] === 8192;
  const ok2 = state.ramVolatile;
  const ok3 = state.osIsSoftware;
  const count = [ok1, ok2, ok3].filter(Boolean).length;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: comprobar especificaciones de RAM y clasificación hardware-software">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Ficha técnica del equipo" />
      <Badge x={402} y={25} text={`${count}/3 correctas`} tone={count === 3 ? "ok" : "warn"} w={106} />

      <rect x={24} y={48} width={432} height={164} rx={8} fill="#ffffff" stroke={solved ? TPAL.ok : TPAL.panelBorder} strokeWidth={solved ? 2 : 1.3} />
      <text x={42} y={84} fontSize={11} fontWeight={700} fill={ok1 ? TPAL.ok : TPAL.warn}>
        {`1. 8 GB de RAM en MB (×1024):  ${RAM_MB_OPTS[state.mbIdx]} MB ${ok1 ? "✓" : "✗"}`}
      </text>
      <text x={42} y={124} fontSize={11} fontWeight={700} fill={ok2 ? TPAL.ok : TPAL.warn}>
        {`2. Al apagar el PC, la RAM:  ${state.ramVolatile ? "se vacía (temporal) ✓" : "guarda todo siempre ✗"}`}
      </text>
      <text x={42} y={164} fontSize={11} fontWeight={700} fill={ok3 ? TPAL.ok : TPAL.warn}>
        {`3. El sistema operativo es:  ${state.osIsSoftware ? "Software ✓" : "Hardware ✗"}`}
      </text>

      <SvgButton
        x={24}
        y={230}
        w={136}
        h={32}
        label={`8 GB: ${RAM_MB_OPTS[state.mbIdx]} MB`}
        aria={`Cambiar equivalencia en MB, actual ${RAM_MB_OPTS[state.mbIdx]}`}
        onPress={() => onSet({ mbIdx: (state.mbIdx + 1) % RAM_MB_OPTS.length })}
        color={ok1 ? TPAL.ok : TPAL.blueprint}
      />
      <SvgButton
        x={172}
        y={230}
        w={136}
        h={32}
        label={state.ramVolatile ? "RAM: temporal" : "RAM: permanente"}
        aria="Cambiar comportamiento de la memoria RAM"
        onPress={() => onSet({ ramVolatile: !state.ramVolatile })}
        color={ok2 ? TPAL.ok : TPAL.warn}
      />
      <SvgButton
        x={320}
        y={230}
        w={136}
        h={32}
        label={state.osIsSoftware ? "SO: software" : "SO: hardware"}
        aria="Cambiar clasificación del sistema operativo"
        onPress={() => onSet({ osIsSoftware: !state.osIsSoftware })}
        color={ok3 ? TPAL.ok : TPAL.warn}
      />

      <Badge x={240} y={290} text="Recuerda: 1 GB = 1024 MB y la RAM es memoria volátil" tone="blue" w={354} />
    </svg>
  );
}

export default function L47HardwareSoftware() {
  const [state, setState] = useNotebookState("tec2-47", INITIAL, validate);
  const result = state.checked ? checkSystemSpecs(state.mbIdx, state.ramVolatile, state.osIsSoftware) : null;
  const solved = result?.ok === true;
  const set = (patch: Partial<State>) => setState((s) => ({ ...s, ...patch, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Hardware, software y sistema operativo",
      beats: 1,
      tutor: {
        say: ["El hardware son los componentes físicos, el sistema operativo gestiona los recursos y las aplicaciones realizan las tareas del usuario."],
        doubts: [{ id: "so", label: "¿Qué sistemas operativos existen?", message: "Windows, Linux, macOS, Android, iOS y ChromeOS." }],
      },
    },
    {
      title: "La RAM y la multitarea",
      beats: 2,
      tutor: {
        say: ["Cada programa o pestaña abierta ocupa memoria RAM; si se llena, el sistema se ralentiza."],
        doubts: [{ id: "pest", label: "¿Cuánto ocupan 12 pestañas de 250 MB?", message: "12 · 250 = 3000 MB (casi 3 GB)." }],
      },
    },
    {
      title: "RAM frente a disco",
      beats: 1,
      tutor: {
        say: ["La RAM es rápida pero se borra al apagar; el disco conserva tus archivos aunque desconectes la corriente."],
        doubts: [{ id: "ssd", label: "¿Qué es un SSD?", message: "Un disco de estado sólido, mucho más rápido que un disco duro mecánico." }],
      },
    },
    {
      title: "Valida la ficha del equipo",
      done: solved,
      tutor: {
        say: ["Convierte 8 GB a MB y confirma el papel de la RAM y del sistema operativo."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "8 · 1024 = 8192 MB, RAM temporal y SO es software." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec2-47" title="Hardware, software y sistema operativo" level="Tecnología; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; arquitectura por capas">Hardware, software y sistema operativo</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Hardware y software trabajan coordinados mediante el sistema operativo.</p>
                  <Note tone="blue">Hardware = se puede tocar · Software = programas e instrucciones.</Note>
                </div>
                <div>
                  <LayersScene />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; memoria de trabajo">La RAM y la multitarea</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Abrir muchas pestañas y programas a la vez va llenando la memoria RAM.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Cambia el número de pestañas abiertas y observa la barra de memoria.</p>
                  </Reveal>
                </div>
                <div>
                  <RamMonitorScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; temporal frente a permanente">RAM frente a disco</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>La RAM es la mesa de trabajo y el disco duro es el archivador donde guardas los documentos.</p>
                </div>
                <div>
                  <RamVsDiskScene />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Valida la ficha del equipo</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Configura los tres datos de la ficha técnica de un ordenador con 8 GB de RAM.</p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <HardwareChallengeScene state={state} solved={solved} onSet={set} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
