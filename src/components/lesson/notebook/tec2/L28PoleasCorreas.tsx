"use client";

import { useState } from "react";
import { Feedback } from "../derivadas-1bach/shared";
import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, CadBackdrop, TPAL, TecDefs, ToggleChip, useTecId } from "../tec1/dibujo-tec";
import { SvgButton } from "../tec1/robot";

/** Tecnología 2.º ESO · 04 Estructuras y mecanismos · 6. Poleas con correa y ruedas de fricción. */

export const MOTOR_RPM = 1500;
export const D1_MM = 40;
export const D2_OPTIONS = [40, 80, 100, 120] as const;
export const drivenRpm = (d2Idx: number) => Math.round((MOTOR_RPM * D1_MM) / D2_OPTIONS[d2Idx]);

export function checkBeltDrive(d2Idx: number, toothed: boolean, openBelt: boolean) {
  const rpm = drivenRpm(d2Idx);
  if (rpm !== 600) {
    return { ok: false, message: `Con d₂ = ${D2_OPTIONS[d2Idx]} mm la salida gira a ${rpm} rpm y el objetivo son 600 rpm.` };
  }
  if (!toothed) {
    return { ok: false, message: "Con carga elevada una correa plana patina: cambia a correa dentada para no perder la relación." };
  }
  if (!openBelt) {
    return { ok: false, message: "La correa cruzada invierte el sentido de giro: usa correa abierta para mantener el mismo sentido." };
  }
  return { ok: true, message: "Conseguido: polea conducida de 100 mm (600 rpm), correa dentada sin deslizamiento y montaje abierto." };
}

type State = { d2Idx: number; toothed: boolean; openBelt: boolean; checked: boolean };
const INITIAL: State = { d2Idx: 0, toothed: false, openBelt: false, checked: false };
const inIdx = (v: unknown, max: number) => typeof v === "number" && Number.isInteger(v) && v >= 0 && v < max;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    d2Idx: inIdx(s.d2Idx, D2_OPTIONS.length) ? (s.d2Idx as number) : INITIAL.d2Idx,
    toothed: s.toothed === true,
    openBelt: s.openBelt === true,
    checked: s.checked === true,
  };
};

function BeltDirectionScene({ beat }: { beat: number }) {
  const id = useTecId();
  const [crossed, setCrossed] = useState(false);

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Correa abierta frente a correa cruzada">
      <TecDefs id={id} />
      <CadBackdrop id={id} title={crossed ? "Correa cruzada · invierte giro" : "Correa abierta · mismo giro"} />

      <rect x={28} y={54} width={424} height={184} rx={8} fill="#ffffff" stroke={crossed ? TPAL.warn : TPAL.ok} strokeWidth={1.5} />

      <circle cx={140} cy={146} r={34} fill={TPAL.blueprintSoft} stroke={TPAL.blueprintDark} strokeWidth={2} />
      <text x={140} y={150} textAnchor="middle" fontSize={12} fontWeight={700} fill={TPAL.blueprintDark}>
        ↻
      </text>

      <circle cx={340} cy={146} r={44} fill={crossed ? TPAL.warnSoft : TPAL.okSoft} stroke={crossed ? TPAL.warn : TPAL.ok} strokeWidth={2} />
      <text x={340} y={150} textAnchor="middle" fontSize={12} fontWeight={700} fill={crossed ? TPAL.warn : TPAL.ok}>
        {crossed ? "↺" : "↻"}
      </text>

      {crossed ? (
        <g stroke={TPAL.ink} strokeWidth={2.4}>
          <line x1={140} y1={112} x2={340} y2={190} />
          <line x1={140} y1={180} x2={340} y2={102} />
        </g>
      ) : (
        <g stroke={TPAL.ink} strokeWidth={2.4}>
          <line x1={140} y1={112} x2={340} y2={102} />
          <line x1={140} y1={180} x2={340} y2={190} />
        </g>
      )}

      <Badge x={240} y={214} text={crossed ? "sentidos contrarios" : "mismo sentido de giro"} tone={crossed ? "warn" : "ok"} w={184} />

      {beat >= 1 && (
        <ToggleChip x={146} y={260} w={188} h={28} label="Cruzar correa" active={crossed} color={TPAL.warn} ariaLabel="Cruzar correa" onClick={() => setCrossed((v) => !v)} />
      )}
    </svg>
  );
}

function DiameterRatioScene() {
  const id = useTecId();
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Relación entre diámetro y velocidad en poleas">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="n₁ · d₁ = n₂ · d₂" />

      <rect x={32} y={62} width={416} height={176} rx={8} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.4} />
      <text x={240} y={108} textAnchor="middle" fontSize={14} fontWeight={700} fill={TPAL.blueprintDark}>
        n₂ = n₁ · d₁ / d₂
      </text>
      <text x={240} y={148} textAnchor="middle" fontSize={12} fill={TPAL.ink}>
        1500 · 40 / 100 = 600 rpm
      </text>
      <text x={240} y={188} textAnchor="middle" fontSize={10.5} fill={TPAL.muted}>
        La polea pequeña gira siempre más rápido
      </text>
    </svg>
  );
}

function BeltTypesScene() {
  const id = useTecId();
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tipos de correas y ruedas de fricción">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Correas y ruedas de fricción" />
      {[
        { title: "Correa plana", desc: "sencilla y barata, puede patinar", tone: "warn" as const, y: 52 },
        { title: "Correa dentada", desc: "engrana y no resbala con carga", tone: "ok" as const, y: 128 },
        { title: "Ruedas de fricción", desc: "contacto directo, invierten el giro", tone: "accent" as const, y: 204 },
      ].map((c) => (
        <g key={c.title}>
          <rect x={28} y={c.y} width={424} height={60} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.3} />
          <Badge x={112} y={c.y + 30} text={c.title} tone={c.tone} w={138} />
          <text x={200} y={c.y + 34} fontSize={10.5} fill={TPAL.ink}>
            {c.desc}
          </text>
        </g>
      ))}
    </svg>
  );
}

function BeltChallengeScene({
  state,
  solved,
  onSet,
}: {
  state: State;
  solved: boolean;
  onSet: (patch: Partial<State>) => void;
}) {
  const id = useTecId();
  const d2 = D2_OPTIONS[state.d2Idx];
  const rpm = drivenRpm(state.d2Idx);
  const r2 = 20 + state.d2Idx * 10;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: diseñar transmisión por correa a 600 rpm">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Correa · meta 600 rpm ↻" />

      <Badge x={312} y={25} text={`${rpm} rpm`} tone={rpm === 600 ? "ok" : "warn"} w={82} />
      <Badge x={412} y={25} text={state.toothed ? "dentada ✓" : "patina ✗"} tone={state.toothed ? "ok" : "warn"} w={90} />

      <rect x={28} y={48} width={424} height={164} rx={8} fill="#ffffff" stroke={solved ? TPAL.ok : TPAL.panelBorder} strokeWidth={solved ? 2 : 1.2} />

      {/* Polea motriz d1 = 40 mm */}
      <circle cx={128} cy={130} r={22} fill={TPAL.blueprintSoft} stroke={TPAL.blueprintDark} strokeWidth={2} />
      <text x={128} y={134} textAnchor="middle" fontSize={11} fontWeight={700} fill={TPAL.blueprintDark}>
        ↻
      </text>
      <text x={128} y={182} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={TPAL.ink}>
        d₁ = 40 mm (1500 rpm)
      </text>

      {/* Polea conducida d2 */}
      <circle cx={344} cy={130} r={r2} fill={rpm === 600 ? TPAL.okSoft : TPAL.accentSoft} stroke={rpm === 600 ? TPAL.ok : TPAL.accent} strokeWidth={2} />
      <text x={344} y={134} textAnchor="middle" fontSize={12} fontWeight={700} fill={state.openBelt ? TPAL.ok : TPAL.warn}>
        {state.openBelt ? "↻" : "↺"}
      </text>
      <text x={344} y={196} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={TPAL.ink}>
        {`d₂ = ${d2} mm (${rpm} rpm)`}
      </text>

      {/* Correa */}
      {state.openBelt ? (
        <g stroke={state.toothed ? TPAL.ok : TPAL.ink} strokeWidth={2.5} strokeDasharray={state.toothed ? "5 3" : undefined}>
          <line x1={128} y1={108} x2={344} y2={130 - r2} />
          <line x1={128} y1={152} x2={344} y2={130 + r2} />
        </g>
      ) : (
        <g stroke={state.toothed ? TPAL.ok : TPAL.warn} strokeWidth={2.5} strokeDasharray={state.toothed ? "5 3" : undefined}>
          <line x1={128} y1={108} x2={344} y2={130 + r2} />
          <line x1={128} y1={152} x2={344} y2={130 - r2} />
        </g>
      )}

      <SvgButton x={24} y={232} w={136} h={30} label={`polea d₂: ${d2} mm`} aria={`polea d2: ${d2} mm`} onPress={() => onSet({ d2Idx: (state.d2Idx + 1) % D2_OPTIONS.length })} color={rpm === 600 ? TPAL.ok : TPAL.blueprint} />
      <SvgButton x={172} y={232} w={136} h={30} label={`correa: ${state.toothed ? "dentada" : "plana"}`} aria={`correa: ${state.toothed ? "dentada" : "plana"}`} onPress={() => onSet({ toothed: !state.toothed })} color={state.toothed ? TPAL.ok : TPAL.warn} />
      <SvgButton x={320} y={232} w={136} h={30} label={`montaje: ${state.openBelt ? "abierta" : "cruzada"}`} aria={`montaje: ${state.openBelt ? "abierta" : "cruzada"}`} onPress={() => onSet({ openBelt: !state.openBelt })} color={state.openBelt ? TPAL.ok : TPAL.warn} />

      <Badge x={240} y={288} text="Objetivo: 600 rpm, sin patinar y mismo sentido" tone="blue" w={310} />
    </svg>
  );
}

export default function L28PoleasCorreas() {
  const [state, setState] = useNotebookState("tec2-28", INITIAL, validate);
  const result = state.checked ? checkBeltDrive(state.d2Idx, state.toothed, state.openBelt) : null;
  const solved = result?.ok === true;
  const set = (patch: Partial<State>) => setState((s) => ({ ...s, ...patch, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Correa abierta y cruzada",
      beats: 2,
      tutor: {
        say: ["La correa abierta conserva el sentido de giro; la cruzada lo invierte."],
        doubts: [{ id: "desl", label: "¿Qué ocurre con las ruedas de fricción?", message: "Se tocan directamente, giran en sentidos opuestos y pueden patinar con mucha carga." }],
      },
    },
    {
      title: "Relación entre diámetros",
      beats: 1,
      tutor: {
        say: ["n₁ · d₁ = n₂ · d₂: la polea más pequeña gira más rápido."],
        doubts: [{ id: "ej", label: "Despejar d₂", message: "d₂ = n₁ · d₁ / n₂." }],
      },
    },
    {
      title: "Correas planas y dentadas",
      beats: 1,
      tutor: {
        say: ["Si la carga es alta, una correa dentada engrana con la polea y no patina."],
        doubts: [{ id: "engr", label: "¿En qué se parece a los engranajes?", message: "Mantiene la relación de giro exacta sin resbalar." }],
      },
    },
    {
      title: "Diseña la transmisión a 600 rpm",
      done: solved,
      tutor: {
        say: ["Calcula el diámetro d₂ para bajar de 1500 rpm (d₁=40 mm) a 600 rpm sin patinar y con el mismo sentido."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "d₂ = 1500 · 40 / 600 = 100 mm, correa dentada y montaje abierto." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec2-28" title="Poleas con correa y ruedas de fricción" level="Tecnología; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; sentido de giro">Correa abierta y cruzada</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Las correas transmiten el giro entre ejes alejados.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Pulsa «Cruzar correa» para ver cómo se invierte el sentido de la polea conducida.</p>
                  </Reveal>
                </div>
                <div>
                  <BeltDirectionScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; n₁ · d₁ = n₂ · d₂">Relación entre diámetros</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>La velocidad de giro es inversamente proporcional al diámetro de cada polea.</p>
                  <Note tone="blue">Una polea doble de grande gira a la mitad de velocidad.</Note>
                </div>
                <div>
                  <DiameterRatioScene />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; evitar el deslizamiento">Correas planas y dentadas</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Cuando hace falta precisión o mucha fuerza se usa correa dentada para evitar que patine.</p>
                </div>
                <div>
                  <BeltTypesScene />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Diseña la transmisión a 600 rpm</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El motor gira a 1500 rpm con polea de 40 mm. Mueve el eje conducido a 600 rpm en el mismo sentido y sin que patine.</p>
                <p className="nb-caption">Ajusta el diámetro, el tipo de correa y el montaje.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <BeltChallengeScene state={state} solved={solved} onSet={set} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
