"use client";

import { useState } from "react";
import { Feedback } from "../derivadas-1bach/shared";
import { alPulsarPuesto, analizarTren, explicarTren, type Puestos } from "../interactivos/TrenEngranajes";
import { TrenEngranajes } from "../interactivos/TrenEngranajes";
import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, CadBackdrop, TPAL, TecDefs, ToggleChip, useLiveClock, useTecId } from "../tec1/dibujo-tec";

/** Tecnología 2.º ESO · 04 Estructuras y mecanismos · 5. Engranajes: relación de transmisión, par y potencia. */

export const GEAR_SUMA = 50;
export const GEAR_N0 = 1200;
export const GEAR_META = -300;
export const GEAR_BANDEJA = [10, 20, 25, 30, 40] as const;

export function gearOutput(z1: number, z2: number) {
  const i = z2 / z1;
  return { i, n2: GEAR_N0 / i, m2: 2 * i };
}

export function checkGearReducer(z: Puestos) {
  return explicarTren(z, 1, GEAR_SUMA, GEAR_N0, GEAR_META);
}

type State = { z: Puestos; sel: number | null; checked: boolean };
const INITIAL: State = { z: [25, 25], sel: null, checked: false };
const FIJO = [false, false] as const;
const isGear = (v: unknown) => v === null || (typeof v === "number" && (GEAR_BANDEJA as readonly number[]).includes(v));
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const okZ = Array.isArray(s.z) && s.z.length === 2 && s.z.every(isGear);
  return {
    z: okZ ? ([s.z![0], s.z![1]] as Puestos) : INITIAL.z,
    sel: typeof s.sel === "number" && (GEAR_BANDEJA as readonly number[]).includes(s.sel) ? s.sel : null,
    checked: s.checked === true,
  };
};

function RatioFormulaScene() {
  const id = useTecId();
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Relación de transmisión en engranajes">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Relación: i = n₁ / n₂ = z₂ / z₁" />

      <rect x={32} y={56} width={416} height={192} rx={8} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.4} />
      <text x={240} y={102} textAnchor="middle" fontSize={14} fontWeight={700} fill={TPAL.blueprintDark}>
        Piñón z₁ = 10 → Rueda z₂ = 40
      </text>
      <text x={240} y={142} textAnchor="middle" fontSize={15} fontWeight={700} fill={TPAL.ok}>
        i = 40 / 10 = 4 (reductor)
      </text>
      <text x={240} y={178} textAnchor="middle" fontSize={12} fill={TPAL.ink}>
        n₂ = 1200 / 4 = 300 rpm · M₂ = 2 · 4 = 8 N·m
      </text>
      <text x={240} y={214} textAnchor="middle" fontSize={10} fill={TPAL.muted}>
        Ejes fijos: z₁ + z₂ debe coincidir con la distancia entre ejes
      </text>
    </svg>
  );
}

function ReducerMultiplierScene({ beat }: { beat: number }) {
  const id = useTecId();
  const [mult, setMult] = useState(false);

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Comparación entre reductor y multiplicador de velocidad">
      <TecDefs id={id} />
      <CadBackdrop id={id} title={mult ? "Multiplicador (i < 1)" : "Reductor (i > 1)"} />

      <rect x={28} y={54} width={424} height={184} rx={8} fill="#ffffff" stroke={mult ? TPAL.accent : TPAL.ok} strokeWidth={1.5} />
      <circle cx={148} cy={146} r={mult ? 44 : 22} fill={TPAL.blueprintSoft} stroke={TPAL.blueprintDark} strokeWidth={2} />
      <text x={148} y={150} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.blueprintDark}>
        {mult ? "z₁ = 40" : "z₁ = 10"}
      </text>

      <circle cx={324} cy={146} r={mult ? 22 : 44} fill={mult ? TPAL.accentSoft : TPAL.okSoft} stroke={mult ? TPAL.accent : TPAL.ok} strokeWidth={2} />
      <text x={324} y={150} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={mult ? TPAL.accent : TPAL.ok}>
        {mult ? "z₂ = 10" : "z₂ = 40"}
      </text>

      <Badge x={240} y={214} text={mult ? "más rápido · menos par (i = 0,25)" : "más lento · más par (i = 4)"} tone={mult ? "accent" : "ok"} w={236} />

      {beat >= 1 && (
        <ToggleChip x={134} y={260} w={212} h={28} label="Invertir piñón y rueda" active={mult} color={TPAL.accent} ariaLabel="Invertir piñón y rueda" onClick={() => setMult((v) => !v)} />
      )}
    </svg>
  );
}

function PowerConstantScene() {
  const id = useTecId();
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Conservación de la potencia en un reductor de engranajes">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Potencia = par × velocidad" />
      <rect x={32} y={64} width={416} height={176} rx={8} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.4} />
      <text x={240} y={114} textAnchor="middle" fontSize={14} fontWeight={700} fill={TPAL.blueprintDark}>
        Un reductor NO crea potencia
      </text>
      <text x={240} y={154} textAnchor="middle" fontSize={12.5} fill={TPAL.ink}>
        Si multiplica el par por 4 → divide las rpm entre 4
      </text>
      <text x={240} y={194} textAnchor="middle" fontSize={10.5} fill={TPAL.muted}>
        En la realidad, el rozamiento hace que la potencia de salida sea algo menor
      </text>
    </svg>
  );
}

function GearChallengeScene({
  state,
  onPick,
  onSlot,
}: {
  state: State;
  onPick: (zv: number | null) => void;
  onSlot: (i: number) => void;
}) {
  const id = useTecId();
  const t = useLiveClock(true, 1.0);
  const info = analizarTren(state.z, 1, GEAR_SUMA, GEAR_N0);
  const ok = info.salida === GEAR_META;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: montar engranajes para obtener 300 rpm en sentido contrario">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Tren · z₁ + z₂ = 50" />

      <TrenEngranajes
        z={state.z}
        fijo={FIJO}
        etapas={1}
        suma={GEAR_SUMA}
        n0={GEAR_N0}
        meta={GEAR_META}
        sel={state.sel}
        t={t}
        interactive
        onPick={onPick}
        onSlot={onSlot}
        bandeja={GEAR_BANDEJA}
      />

      {ok && <Badge x={72} y={54} text="i = 4 · 8 N·m" tone="ok" w={98} />}
    </svg>
  );
}

export default function L27EngranajesPar() {
  const [state, setState] = useNotebookState("tec2-27", INITIAL, validate);
  const result = state.checked ? checkGearReducer(state.z) : null;
  const solved = result?.ok === true;

  const onPick = (zv: number | null) => setState((s) => ({ ...s, sel: s.sel === zv ? null : zv }));
  const onSlot = (i: number) =>
    setState((s) => {
      const next = alPulsarPuesto(s.z, FIJO, s.sel, i);
      return { z: next.z, sel: next.sel, checked: false };
    });

  const pages: NotebookPage[] = [
    {
      title: "Relación de transmisión",
      beats: 1,
      tutor: {
        say: ["Dos ruedas engranadas invierten el sentido y cumplen n₁ · z₁ = n₂ · z₂."],
        doubts: [{ id: "suma", label: "¿Por qué z₁ + z₂ = 50?", message: "Con ejes fijos, la suma de dientes tiene que encajar con la distancia entre centros." }],
      },
    },
    {
      title: "Reductor y multiplicador",
      beats: 2,
      tutor: {
        say: ["Pequeño mueve grande = reductor (más par). Grande mueve pequeño = multiplicador (más rpm)."],
        doubts: [{ id: "par", label: "¿Cuánto sube el par?", message: "Sin pérdidas se multiplica por la relación i = z₂ / z₁." }],
      },
    },
    {
      title: "La potencia no aumenta",
      beats: 1,
      tutor: {
        say: ["Potencia = par × velocidad angular: nunca se crea energía de la nada."],
        doubts: [{ id: "perd", label: "¿Hay pérdidas?", message: "Sí: el rozamiento entre dientes disipa parte en calor." }],
      },
    },
    {
      title: "Monta un reductor 4:1",
      done: solved,
      tutor: {
        say: ["Elige dos ruedas de la bandeja que sumen 50 dientes y reduzcan 1200 rpm a 300 rpm en sentido contrario."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Pon 10 dientes en el eje del motor (A) y 40 dientes en la salida (B)." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec2-27" title="Engranajes: relación de transmisión, par y potencia" level="Tecnología; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; i = z₂ / z₁">Relación de transmisión</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>La relación de transmisión compara la velocidad de entrada con la de salida, y coincide con z₂ / z₁.</p>
                </div>
                <div>
                  <RatioFormulaScene />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; velocidad vs par">Reductor y multiplicador</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si i &gt; 1 es reductor (gana par). Si i &lt; 1 es multiplicador (gana velocidad).</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Pulsa «Invertir piñón y rueda» para ver el cambio.</p>
                  </Reveal>
                </div>
                <div>
                  <ReducerMultiplierScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; conservación">La potencia no aumenta</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Aunque un reductor multiplique el par, la velocidad baja en la misma proporción y la potencia nunca aumenta.</p>
                  <Note tone="blue">P = par × velocidad angular.</Note>
                </div>
                <div>
                  <PowerConstantScene />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Monta un reductor 4:1</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El motor gira a 1200 rpm con 2 N·m. Monta dos engranajes en los ejes (z₁ + z₂ = 50) para lograr 300 rpm y 8 N·m en la salida.</p>
                <p className="nb-caption">Pulsa una rueda de la bandeja y luego un puesto (o pulsa un puesto para quitarla).</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <GearChallengeScene state={state} onPick={onPick} onSlot={onSlot} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
