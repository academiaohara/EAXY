"use client";

import { useState } from "react";
import { Feedback } from "../derivadas-1bach/shared";
import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, CadBackdrop, TPAL, TecDefs, ToggleChip, useTecId } from "../tec1/dibujo-tec";
import { SvgButton } from "../tec1/robot";

/** Tecnología 2.º ESO · 04 Estructuras y mecanismos · 7. Transformación del movimiento. */

export const MECHS = ["biela-manivela", "piñón-cremallera", "tornillo-tuerca"] as const;
export const PITCHES = [1, 2, 3] as const;
export const TURNS = [5, 10, 15] as const;
export const screwAdvance = (pitchIdx: number, turnIdx: number) => PITCHES[pitchIdx] * TURNS[turnIdx];

export function checkJack(mechIdx: number, pitchIdx: number, turnIdx: number) {
  const adv = screwAdvance(pitchIdx, turnIdx);
  if (mechIdx === 0) return { ok: false, message: "La biela-manivela produce un vaivén, no una subida continua." };
  if (mechIdx === 1) return { ok: false, message: "El piñón-cremallera avanza mucho por vuelta y no multiplica tanto la fuerza como un tornillo." };
  if (adv !== 30) return { ok: false, message: `Avanza ${adv} mm (${PITCHES[pitchIdx]} × ${TURNS[turnIdx]}) y el encargo pide exactamente 30 mm.` };
  return { ok: true, message: `Conseguido: tornillo-tuerca de paso ${PITCHES[pitchIdx]} mm × ${TURNS[turnIdx]} vueltas = 30 mm.` };
}

type State = { mechIdx: number; pitchIdx: number; turnIdx: number; checked: boolean };
const INITIAL: State = { mechIdx: 0, pitchIdx: 0, turnIdx: 0, checked: false };
const inIdx = (v: unknown, max: number) => typeof v === "number" && Number.isInteger(v) && v >= 0 && v < max;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    mechIdx: inIdx(s.mechIdx, MECHS.length) ? (s.mechIdx as number) : INITIAL.mechIdx,
    pitchIdx: inIdx(s.pitchIdx, PITCHES.length) ? (s.pitchIdx as number) : INITIAL.pitchIdx,
    turnIdx: inIdx(s.turnIdx, TURNS.length) ? (s.turnIdx as number) : INITIAL.turnIdx,
    checked: s.checked === true,
  };
};

function MotionTypesScene() {
  const id = useTecId();
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Transformación de giro en movimiento lineal continuo o alternativo">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Continuo vs alternativo" />
      {[
        { title: "Piñón-cremallera", type: "continuo", tone: "blue" as const, y: 48 },
        { title: "Tornillo-tuerca", type: "continuo", tone: "ok" as const, y: 112 },
        { title: "Biela-manivela", type: "alternativo", tone: "warn" as const, y: 176 },
        { title: "Leva y seguidor", type: "alternativo", tone: "accent" as const, y: 240 },
      ].map((m) => (
        <g key={m.title}>
          <rect x={28} y={m.y} width={424} height={50} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.3} />
          <text x={48} y={m.y + 30} fontSize={12} fontWeight={700} fill={TPAL.ink}>
            {m.title}
          </text>
          <Badge x={368} y={m.y + 25} text={m.type} tone={m.tone} w={118} />
        </g>
      ))}
    </svg>
  );
}

function CrankScene({ beat }: { beat: number }) {
  const id = useTecId();
  const [showStroke, setShowStroke] = useState(false);

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Mecanismo biela manivela y carrera del émbolo">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Biela-manivela · carrera = 2 · r" />

      <rect x={28} y={54} width={424} height={184} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} />
      <circle cx={140} cy={146} r={38} fill={TPAL.blueprintSoft} stroke={TPAL.blueprintDark} strokeWidth={1.8} />
      <line x1={140} y1={146} x2={178} y2={146} stroke={TPAL.warn} strokeWidth={4} strokeLinecap="round" />
      <line x1={178} y1={146} x2={316} y2={146} stroke={TPAL.steelStroke} strokeWidth={5} strokeLinecap="round" />
      <rect x={316} y={120} width={54} height={52} rx={5} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={2} />
      <text x={159} y={136} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={TPAL.warn}>
        r
      </text>

      {showStroke && (
        <g>
          <line x1={278} x2={354} y1={202} y2={202} stroke={TPAL.accent} strokeWidth={2.5} />
          <Badge x={316} y={222} text="carrera = 2 · r (p. ej. 2·25 = 50 mm)" tone="accent" w={236} />
        </g>
      )}

      {beat >= 1 && (
        <ToggleChip x={140} y={260} w={200} h={28} label="Ver carrera = 2 · r" active={showStroke} color={TPAL.accent} ariaLabel="Ver carrera" onClick={() => setShowStroke((v) => !v)} />
      )}
    </svg>
  );
}

function ScrewScene() {
  const id = useTecId();
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Avance de un mecanismo tornillo tuerca">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Tornillo-tuerca · avance" />

      <rect x={32} y={64} width={416} height={176} rx={8} fill="#ffffff" stroke={TPAL.ok} strokeWidth={1.4} />
      <text x={240} y={114} textAnchor="middle" fontSize={14} fontWeight={700} fill={TPAL.ok}>
        Avance = paso × vueltas
      </text>
      <text x={240} y={154} textAnchor="middle" fontSize={13} fill={TPAL.ink}>
        2 mm/vuelta × 15 vueltas = 30 mm
      </text>
      <text x={240} y={194} textAnchor="middle" fontSize={10.5} fill={TPAL.muted}>
        Un paso pequeño multiplica muchísimo la fuerza (gato de coche)
      </text>
    </svg>
  );
}

function JackChallengeScene({
  state,
  solved,
  onSet,
}: {
  state: State;
  solved: boolean;
  onSet: (patch: Partial<State>) => void;
}) {
  const id = useTecId();
  const adv = screwAdvance(state.pitchIdx, state.turnIdx);
  const ok = state.mechIdx === 2 && adv === 30;
  const liftPx = Math.min(80, Math.round(adv * 1.8));

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: configurar un gato de tornillo que suba exactamente 30 mm">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Gato · subida exacta 30 mm" />

      <Badge x={392} y={25} text={state.mechIdx === 2 ? `sube: ${adv} mm` : MECHS[state.mechIdx]} tone={ok ? "ok" : "warn"} w={120} />

      <rect x={28} y={48} width={424} height={164} rx={8} fill="#ffffff" stroke={solved ? TPAL.ok : TPAL.panelBorder} strokeWidth={solved ? 2 : 1.2} />
      <line x1={64} x2={416} y1={188} y2={188} stroke={TPAL.steelStroke} strokeWidth={2} />

      {/* Plataforma elevada */}
      <rect x={168} y={188 - liftPx - 20} width={144} height={20} rx={4} fill={ok ? TPAL.okSoft : TPAL.blueprintSoft} stroke={ok ? TPAL.ok : TPAL.blueprint} strokeWidth={1.8} />
      <text x={240} y={188 - liftPx - 6} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.ink}>
        {state.mechIdx === 2 ? `elevación: ${adv} mm` : "mecanismo no válido"}
      </text>
      {/* Eje/husillo */}
      <rect x={232} y={188 - liftPx} width={16} height={liftPx} fill={`url(#${id}-steel)`} stroke={TPAL.steelStroke} />
      {/* Meta 30 mm */}
      <line x1={120} x2={360} y1={188 - 54} y2={188 - 54} stroke={TPAL.ok} strokeDasharray="5 3" strokeWidth={1.5} />
      <text x={114} y={188 - 50} textAnchor="end" fontSize={9} fontWeight={700} fill={TPAL.ok}>
        30 mm
      </text>

      <SvgButton x={24} y={232} w={156} h={30} label={MECHS[state.mechIdx]} aria={`mecanismo: ${MECHS[state.mechIdx]}`} onPress={() => onSet({ mechIdx: (state.mechIdx + 1) % MECHS.length })} color={state.mechIdx === 2 ? TPAL.ok : TPAL.warn} />
      <SvgButton x={190} y={232} w={128} h={30} label={`paso: ${PITCHES[state.pitchIdx]} mm`} aria={`paso: ${PITCHES[state.pitchIdx]} mm`} onPress={() => onSet({ pitchIdx: (state.pitchIdx + 1) % PITCHES.length })} color={TPAL.blueprint} />
      <SvgButton x={328} y={232} w={128} h={30} label={`vueltas: ${TURNS[state.turnIdx]}`} aria={`vueltas: ${TURNS[state.turnIdx]}`} onPress={() => onSet({ turnIdx: (state.turnIdx + 1) % TURNS.length })} color={TPAL.accent} />

      <Badge x={240} y={288} text="Hay varias soluciones válidas (2×15 o 3×10)" tone="blue" w={310} />
    </svg>
  );
}

export default function L29TransformacionMovimiento() {
  const [state, setState] = useNotebookState("tec2-29", INITIAL, validate);
  const result = state.checked ? checkJack(state.mechIdx, state.pitchIdx, state.turnIdx) : null;
  const solved = result?.ok === true;
  const set = (patch: Partial<State>) => setState((s) => ({ ...s, ...patch, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Continuo y alternativo",
      beats: 1,
      tutor: {
        say: ["Piñón-cremallera y tornillo-tuerca avanzan siempre en un sentido; biela-manivela y leva van y vienen."],
        doubts: [{ id: "cig", label: "¿Qué es un cigüeñal?", message: "Un conjunto de varias manivelas en un mismo eje." }],
      },
    },
    {
      title: "Biela-manivela",
      beats: 2,
      tutor: {
        say: ["La carrera total del émbolo es siempre el doble del radio de la manivela (2·r)."],
        doubts: [{ id: "uso", label: "¿Dónde se usa?", message: "En motores de combustión, bombas de agua y sierras de calar." }],
      },
    },
    {
      title: "Tornillo-tuerca",
      beats: 1,
      tutor: {
        say: ["Cada vuelta completa avanza exactamente un paso de rosca."],
        doubts: [{ id: "fuerza", label: "¿Por qué da tanta fuerza?", message: "Porque el recorrido por vuelta es muy pequeño y multiplica la fuerza." }],
      },
    },
    {
      title: "Configura el gato de coche",
      done: solved,
      tutor: {
        say: ["Elige el mecanismo adecuado y ajusta paso y vueltas para subir exactamente 30 mm."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Tornillo-tuerca con paso 2 mm y 15 vueltas, o paso 3 mm y 10 vueltas." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec2-29" title="Transformación del movimiento" level="Tecnología; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; de giro a lineal">Continuo y alternativo</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Los mecanismos de transformación convierten el giro en movimiento rectilíneo continuo o de vaivén.</p>
                </div>
                <div>
                  <MotionTypesScene />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; movimiento alternativo">Biela-manivela</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Mientras la manivela gira continuamente, el émbolo realiza un vaivén rectilíneo.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Pulsa «Ver carrera = 2 · r» para ver el desplazamiento total.</p>
                  </Reveal>
                </div>
                <div>
                  <CrankScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; paso × vueltas">Tornillo-tuerca</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>En un tornillo-tuerca, el avance total es el producto del paso de rosca por el número de vueltas.</p>
                  <Note tone="blue">Por eso los gatos de coche levantan grandes pesos con poco esfuerzo.</Note>
                </div>
                <div>
                  <ScrewScene />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Configura el gato de coche</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Configura el mecanismo para levantar el coche exactamente 30 mm de forma continua y con gran fuerza.</p>
                <p className="nb-caption">Hay varias soluciones válidas.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <JackChallengeScene state={state} solved={solved} onSet={set} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
