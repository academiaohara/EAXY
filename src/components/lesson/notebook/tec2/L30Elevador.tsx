"use client";

import { useState } from "react";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, CadBackdrop, TPAL, TecDefs, ToggleChip, useTecId } from "../tec1/dibujo-tec";
import { SvgButton } from "../tec1/robot";

/** Tecnología 2.º ESO · 04 Estructuras y mecanismos · 8. Calcular una máquina completa: el elevador. */

export const WINCH_LOAD_N = 200;
export const DRUM_RADII = [0.1, 0.2] as const;
export const REDUCERS = [5, 10, 20] as const;
export const EFFS = [0.5, 1] as const;

export const drumTorque = (radIdx: number) => Math.round(WINCH_LOAD_N * DRUM_RADII[radIdx] * 10) / 10;
export const motorTorque = (radIdx: number, redIdx: number, effIdx: number) =>
  Math.round((drumTorque(radIdx) / (REDUCERS[redIdx] * EFFS[effIdx])) * 10) / 10;

export function checkWinch(radIdx: number, redIdx: number, effIdx: number) {
  const m = motorTorque(radIdx, redIdx, effIdx);
  if (m > 2) {
    return {
      ok: false,
      message: `El motor necesita ${num(m)} N·m y solo da 2 N·m. Reduce el tambor, aumenta el reductor o mejora el rendimiento.`,
    };
  }
  return {
    ok: true,
    message: `Conseguido: M_tambor = ${num(drumTorque(radIdx))} N·m, reductor ${REDUCERS[redIdx]}:1, η = ${EFFS[effIdx] * 100} % → M_motor = ${num(m)} N·m (≤ 2 N·m).`,
  };
}

type State = { radIdx: number; redIdx: number; effIdx: number; checked: boolean };
const INITIAL: State = { radIdx: 1, redIdx: 0, effIdx: 0, checked: false };
const inIdx = (v: unknown, max: number) => typeof v === "number" && Number.isInteger(v) && v >= 0 && v < max;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    radIdx: inIdx(s.radIdx, DRUM_RADII.length) ? (s.radIdx as number) : INITIAL.radIdx,
    redIdx: inIdx(s.redIdx, REDUCERS.length) ? (s.redIdx as number) : INITIAL.redIdx,
    effIdx: inIdx(s.effIdx, EFFS.length) ? (s.effIdx as number) : INITIAL.effIdx,
    checked: s.checked === true,
  };
};

function WinchChainScene() {
  const id = useTecId();
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cadena de potencia de un elevador: motor, reductor y tambor">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Cadena del elevador" />
      {[
        { x: 32, lbl: "MOTOR", sub: "rápido · poco par", color: TPAL.blueprint },
        { x: 184, lbl: "REDUCTOR", sub: "baja rpm · sube par", color: TPAL.accent },
        { x: 336, lbl: "TAMBOR", sub: "M = P · r", color: TPAL.ok },
      ].map((b) => (
        <g key={b.lbl}>
          <rect x={b.x} y={108} width={112} height={84} rx={8} fill="#ffffff" stroke={b.color} strokeWidth={1.8} />
          <text x={b.x + 56} y={142} textAnchor="middle" fontSize={12} fontWeight={700} fill={b.color}>
            {b.lbl}
          </text>
          <text x={b.x + 56} y={168} textAnchor="middle" fontSize={9.5} fill={TPAL.muted}>
            {b.sub}
          </text>
        </g>
      ))}
      <Badge x={240} y={246} text="M_motor = (P · r) / (i · η)" tone="blue" w={228} />
    </svg>
  );
}

function WorkedWinchScene() {
  const id = useTecId();
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ejemplo resuelto de elevador de 200 N">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Ejemplo · P = 200 N, r = 0,1 m" />

      <rect x={32} y={58} width={416} height={192} rx={8} fill="#ffffff" stroke={TPAL.ok} strokeWidth={1.4} />
      <text x={240} y={104} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={TPAL.ink}>
        1. M_tambor = 200 · 0,1 = 20 N·m
      </text>
      <text x={240} y={146} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={TPAL.blueprintDark}>
        2. Con reductor 10:1 → M_motor = 20 / 10 = 2 N·m
      </text>
      <text x={240} y={188} textAnchor="middle" fontSize={11.5} fill={TPAL.muted}>
        Con pérdidas (η = 0,8), hace falta 2 / 0,8 = 2,5 N·m
      </text>
      <text x={240} y={224} textAnchor="middle" fontSize={10.5} fill={TPAL.ok}>
        n_tambor = 1500 / 30 = 50 rpm
      </text>
    </svg>
  );
}

function TradeoffScene({ beat }: { beat: number }) {
  const id = useTecId();
  const [highRatio, setHighRatio] = useState(false);

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Compromiso entre par y velocidad al doblar el reductor">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Fuerza frente a velocidad" />

      <rect x={28} y={54} width={424} height={184} rx={8} fill="#ffffff" stroke={highRatio ? TPAL.ok : TPAL.blueprint} strokeWidth={1.5} />
      <text x={240} y={106} textAnchor="middle" fontSize={15} fontWeight={700} fill={TPAL.ink}>
        {highRatio ? "Reductor 20:1 (doblado)" : "Reductor 10:1"}
      </text>
      <Badge x={144} y={164} text={highRatio ? "M_motor = 1 N·m" : "M_motor = 2 N·m"} tone="ok" w={144} />
      <Badge x={336} y={164} text={highRatio ? "Velocidad: mitad" : "Velocidad: normal"} tone="warn" w={144} />

      {beat >= 1 && (
        <ToggleChip x={142} y={260} w={196} h={28} label="Doblar reductor" active={highRatio} color={TPAL.accent} ariaLabel="Doblar reductor" onClick={() => setHighRatio((v) => !v)} />
      )}
    </svg>
  );
}

function WinchChallengeScene({
  state,
  solved,
  onSet,
}: {
  state: State;
  solved: boolean;
  onSet: (patch: Partial<State>) => void;
}) {
  const id = useTecId();
  const mt = drumTorque(state.radIdx);
  const mm = motorTorque(state.radIdx, state.redIdx, state.effIdx);
  const ok = mm <= 2;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: diseñar un elevador de 200 N para un motor de máximo 2 N·m">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Elevador · motor máx. 2 N·m" />

      <Badge x={304} y={25} text={`tambor: ${num(mt)} N·m`} tone="blue" w={106} />
      <Badge x={418} y={25} text={`${num(mm)} N·m`} tone={ok ? "ok" : "warn"} w={86} />

      <rect x={28} y={48} width={424} height={164} rx={8} fill="#ffffff" stroke={solved ? TPAL.ok : TPAL.panelBorder} strokeWidth={solved ? 2 : 1.2} />

      {/* Diagrama bloques en vivo */}
      <rect x={48} y={96} width={104} height={68} rx={8} fill={ok ? TPAL.okSoft : TPAL.warnSoft} stroke={ok ? TPAL.ok : TPAL.warn} strokeWidth={1.8} />
      <text x={100} y={124} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={ok ? TPAL.ok : TPAL.warn}>
        MOTOR
      </text>
      <text x={100} y={144} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.ink}>
        {`${num(mm)} N·m`}
      </text>

      <rect x={188} y={96} width={104} height={68} rx={8} fill={TPAL.accentSoft} stroke={TPAL.accent} strokeWidth={1.8} />
      <text x={240} y={124} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.accent}>
        {`i = ${REDUCERS[state.redIdx]}:1`}
      </text>
      <text x={240} y={144} textAnchor="middle" fontSize={10} fill={TPAL.ink}>
        {`η = ${EFFS[state.effIdx] * 100} %`}
      </text>

      <rect x={328} y={96} width={104} height={68} rx={8} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={1.8} />
      <text x={380} y={124} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.blueprintDark}>
        {`r = ${num(DRUM_RADII[state.radIdx])} m`}
      </text>
      <text x={380} y={144} textAnchor="middle" fontSize={10} fill={TPAL.ink}>
        {`${num(mt)} N·m`}
      </text>

      <text x={240} y={194} textAnchor="middle" fontSize={10} fontWeight={700} fill={ok ? TPAL.ok : TPAL.warn}>
        {ok ? "El motor puede elevar los 200 N ✓" : "El motor se atasca: necesita ≤ 2 N·m ✗"}
      </text>

      <SvgButton x={24} y={232} w={136} h={30} label={`tambor: ${num(DRUM_RADII[state.radIdx])} m`} aria={`tambor: ${num(DRUM_RADII[state.radIdx])} m`} onPress={() => onSet({ radIdx: (state.radIdx + 1) % DRUM_RADII.length })} color={TPAL.blueprint} />
      <SvgButton x={172} y={232} w={136} h={30} label={`reductor: ${REDUCERS[state.redIdx]}:1`} aria={`reductor: ${REDUCERS[state.redIdx]}:1`} onPress={() => onSet({ redIdx: (state.redIdx + 1) % REDUCERS.length })} color={TPAL.accent} />
      <SvgButton x={320} y={232} w={136} h={30} label={`η: ${EFFS[state.effIdx] * 100} %`} aria={`rendimiento: ${EFFS[state.effIdx] * 100} %`} onPress={() => onSet({ effIdx: (state.effIdx + 1) % EFFS.length })} color={ok ? TPAL.ok : TPAL.warn} />

      <Badge x={240} y={288} text="Hay varias soluciones válidas (M_motor ≤ 2 N·m)" tone="blue" w={322} />
    </svg>
  );
}

export default function L30Elevador() {
  const [state, setState] = useNotebookState("tec2-30", INITIAL, validate);
  const result = state.checked ? checkWinch(state.radIdx, state.redIdx, state.effIdx) : null;
  const solved = result?.ok === true;
  const set = (patch: Partial<State>) => setState((s) => ({ ...s, ...patch, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Motor, reductor y tambor",
      beats: 1,
      tutor: {
        say: ["El reductor adapta un motor rápido y de poco par a la fuerza que exige el tambor."],
        doubts: [{ id: "eta", label: "¿Qué es el rendimiento η?", message: "La parte de potencia que no se pierde en rozamientos (entre 0 y 1)." }],
      },
    },
    {
      title: "Ejemplo resuelto",
      beats: 1,
      tutor: {
        say: ["Primero calculas el par en el tambor (P·r) y después divides entre reductor y rendimiento."],
        doubts: [{ id: "rpm", label: "¿Cómo salen las rpm?", message: "Dividiendo las rpm del motor entre la relación i del reductor." }],
      },
    },
    {
      title: "Fuerza o velocidad",
      beats: 2,
      tutor: {
        say: ["Si un elevador no puede con la carga, sube la relación del reductor a cambio de velocidad."],
        doubts: [{ id: "tambor", label: "¿Ayuda achicar el tambor?", message: "Sí: un radio menor reduce el par necesario en el eje." }],
      },
    },
    {
      title: "Mueve 200 N con motor de 2 N·m",
      done: solved,
      tutor: {
        say: ["Ajusta tambor, reductor y rendimiento para que M_motor ≤ 2 N·m."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Prueba tambor de 0,1 m, reductor 10:1 y 100 % (2 N·m) o reductor 20:1 con 50 % (2 N·m)." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec2-30" title="Calcular una máquina completa: el elevador" level="Tecnología; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; sistema completo">Motor, reductor y tambor</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Un elevador combina motor, reductor y tambor para subir cargas pesadas con motores pequeños.</p>
                </div>
                <div>
                  <WinchChainScene />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; paso a paso">Ejemplo resuelto</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Multiplica peso por radio para el tambor y divide por el reductor y el rendimiento.</p>
                  <Note tone="blue">M_motor = (P · r) / (i · η).</Note>
                </div>
                <div>
                  <WorkedWinchScene />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; compromiso de diseño">Fuerza o velocidad</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Más reducción significa menos par pedido al motor, pero la carga sube más despacio.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Pulsa «Doblar reductor» para ver el cambio.</p>
                  </Reveal>
                </div>
                <div>
                  <TradeoffScene beat={beat} />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Mueve 200 N con motor de 2 N·m</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Configura este elevador de 200 N para que un motor que solo entrega 2 N·m pueda levantarlo.</p>
                <p className="nb-caption">Hay varias soluciones válidas.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <WinchChallengeScene state={state} solved={solved} onSet={set} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
