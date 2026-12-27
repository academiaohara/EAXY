"use client";

import { useState } from "react";
import { Feedback } from "../derivadas-1bach/shared";
import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, CadBackdrop, TPAL, TecDefs, ToggleChip, useTecId } from "../tec1/dibujo-tec";
import { SvgButton } from "../tec1/robot";

/** Tecnología 2.º ESO · 06 Programación · 8. Mini proyecto: adivinar el número. */

export const FIRST_GUESS_OPTS = [1, 50, 100] as const;
export const MAX_TRIES_OPTS = [5, 7, 10] as const;

export function checkGuessProject(guessIdx: number, triesIdx: number, whileLoop: boolean, incCounter: boolean) {
  if (FIRST_GUESS_OPTS[guessIdx] !== 50) {
    return { ok: false, message: "El mejor primer intento entre 1 y 100 es 50, porque descarta siempre la mitad de las opciones." };
  }
  if (MAX_TRIES_OPTS[triesIdx] !== 7) {
    return { ok: false, message: "Como 2⁶ = 64 < 100 ≤ 128 = 2⁷, con la estrategia de las mitades bastan como máximo 7 intentos." };
  }
  if (!whileLoop) {
    return { ok: false, message: "No sabes cuántos intentos tardará el jugador: usa un bucle «mientras intento ≠ secreto»." };
  }
  if (!incCounter) {
    return { ok: false, message: "Añade «intentos ← intentos + 1» dentro del bucle para contar los intentos del jugador." };
  }
  return { ok: true, message: "Conseguido: primer intento 50, máximo 7 intentos (2⁷ = 128), bucle mientras y contador activo." };
}

type State = { guessIdx: number; triesIdx: number; whileLoop: boolean; incCounter: boolean; checked: boolean };
const INITIAL: State = { guessIdx: 0, triesIdx: 0, whileLoop: false, incCounter: false, checked: false };
const inIdx = (v: unknown, max: number) => typeof v === "number" && Number.isInteger(v) && v >= 0 && v < max;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    guessIdx: inIdx(s.guessIdx, FIRST_GUESS_OPTS.length) ? (s.guessIdx as number) : INITIAL.guessIdx,
    triesIdx: inIdx(s.triesIdx, MAX_TRIES_OPTS.length) ? (s.triesIdx as number) : INITIAL.triesIdx,
    whileLoop: s.whileLoop === true,
    incCounter: s.incCounter === true,
    checked: s.checked === true,
  };
};

function GameBlueprintScene() {
  const id = useTecId();
  const parts = [
    { role: "Variables", desc: "secreto (1..100), intento, intentos ← 0", tone: "blue" as const },
    { role: "Bucle", desc: "mientras intento ≠ secreto: pedir y contar", tone: "ok" as const },
    { role: "Condicional", desc: "si intento < secreto → «mayor», si no → «menor»", tone: "warn" as const },
  ];

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Arquitectura del juego adivina el número: variables, bucle y condicional">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Diseño · Adivina el número" />

      {parts.map((p, k) => {
        const y = 54 + k * 80;
        return (
          <g key={p.role}>
            <rect x={24} y={y} width={432} height={64} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.3} />
            <Badge x={88} y={y + 32} text={p.role} tone={p.tone} w={100} />
            <text x={152} y={y + 36} fontSize={11} fontWeight={600} fill={TPAL.ink}>
              {p.desc}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function BinarySearchScene({ beat }: { beat: number }) {
  const id = useTecId();
  const [step, setStep] = useState<0 | 1 | 2>(0);
  const info = [
    { range: "1 .. 100", guess: 50, hint: "Secreto = 63 → pista: «Mayor»", left: 100 },
    { range: "51 .. 100", guess: 75, hint: "Secreto = 63 → pista: «Menor»", left: 50 },
    { range: "51 .. 74", guess: 63, hint: "¡Acertado en solo 3 pasos!", left: 24 },
  ][step];

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Simulación paso a paso de la estrategia de las mitades">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Estrategia de las mitades" />
      <Badge x={392} y={25} text={`Quedan ≤ ${info.left}`} tone={step === 2 ? "ok" : "blue"} w={118} />

      <rect x={26} y={50} width={428} height={184} rx={8} fill="#ffffff" stroke={step === 2 ? TPAL.ok : TPAL.blueprint} strokeWidth={1.5} />
      <text x={240} y={84} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={TPAL.ink}>
        {`Intervalo activo: ${info.range}`}
      </text>
      {/* Barra de 1 a 100 */}
      <rect x={48} y={108} width={384} height={22} rx={4} fill={TPAL.steelLight} />
      <rect
        x={step === 0 ? 48 : 240}
        y={108}
        width={step === 0 ? 384 : step === 1 ? 192 : 92}
        height={22}
        rx={4}
        fill={step === 2 ? TPAL.ok : TPAL.blueprint}
      />
      <Badge x={240} y={162} text={`Intento: ${info.guess}`} tone={step === 2 ? "ok" : "warn"} w={144} />
      <text x={240} y={206} textAnchor="middle" fontSize={11} fontWeight={700} fill={step === 2 ? TPAL.ok : TPAL.blueprintDark}>
        {info.hint}
      </text>

      {beat >= 1 && (
        <g>
          <ToggleChip x={28} y={254} w={132} h={28} label="1. Probar 50" active={step === 0} color={TPAL.blueprint} ariaLabel="Paso 1 probar 50" onClick={() => setStep(0)} />
          <ToggleChip x={174} y={254} w={132} h={28} label="2. Probar 75" active={step === 1} color={TPAL.blueprint} ariaLabel="Paso 2 probar 75" onClick={() => setStep(1)} />
          <ToggleChip x={320} y={254} w={132} h={28} label="3. Probar 63 ✓" active={step === 2} color={TPAL.ok} ariaLabel="Paso 3 acertar 63" onClick={() => setStep(2)} />
        </g>
      )}
    </svg>
  );
}

function ProjectExtensionsScene() {
  const id = useTecId();
  const items = [
    "• Limitar a 7 intentos y avisar si se pierde",
    "• Elegir dificultad: 1–10, 1–100 o 1–1000",
    "• Calcular puntuación según los intentos usados",
    "• Separar en funciones: pedir_intento() y dar_pista()",
  ];

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Mejoras para ampliar el mini proyecto del juego">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Cómo ampliar el proyecto" />

      <rect x={26} y={52} width={428} height={224} rx={8} fill="#ffffff" stroke={TPAL.ok} strokeWidth={1.4} />
      {items.map((txt, k) => (
        <text key={txt} x={48} y={96 + k * 42} fontSize={11.5} fontWeight={600} fill={TPAL.ink}>
          {txt}
        </text>
      ))}
      <text x={240} y={256} textAnchor="middle" fontSize={10} fill={TPAL.muted}>
        Con 2⁷ = 128 garantizas acertar cualquier número de 1 a 100 en ≤ 7 intentos
      </text>
    </svg>
  );
}

function GuessChallengeScene({
  state,
  solved,
  onSet,
}: {
  state: State;
  solved: boolean;
  onSet: (patch: Partial<State>) => void;
}) {
  const id = useTecId();
  const ok1 = FIRST_GUESS_OPTS[state.guessIdx] === 50;
  const ok2 = MAX_TRIES_OPTS[state.triesIdx] === 7;
  const ok3 = state.whileLoop;
  const ok4 = state.incCounter;
  const count = [ok1, ok2, ok3, ok4].filter(Boolean).length;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: configurar la estrategia y el algoritmo del juego adivina el número">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Proyecto · Adivina el número" />
      <Badge x={402} y={25} text={`${count}/4 listas`} tone={count === 4 ? "ok" : "warn"} w={106} />

      <rect x={24} y={48} width={432} height={140} rx={8} fill="#ffffff" stroke={solved ? TPAL.ok : TPAL.panelBorder} strokeWidth={solved ? 2 : 1.3} />
      <text x={42} y={76} fontSize={11} fontWeight={700} fill={ok1 ? TPAL.ok : TPAL.warn}>
        {`1. Primer intento óptimo (1..100):  ${FIRST_GUESS_OPTS[state.guessIdx]} ${ok1 ? "✓" : "✗"}`}
      </text>
      <text x={42} y={106} fontSize={11} fontWeight={700} fill={ok2 ? TPAL.ok : TPAL.warn}>
        {`2. Máximo de intentos por mitades:  ${MAX_TRIES_OPTS[state.triesIdx]} ${ok2 ? "✓" : "✗"}`}
      </text>
      <text x={42} y={136} fontSize={11} fontWeight={700} fill={ok3 ? TPAL.ok : TPAL.warn}>
        {`3. Bucle principal:  ${state.whileLoop ? "mientras intento ≠ secreto ✓" : "para i de 1 a 3 ✗"}`}
      </text>
      <text x={42} y={166} fontSize={11} fontWeight={700} fill={ok4 ? TPAL.ok : TPAL.warn}>
        {`4. Contador de intentos:  ${state.incCounter ? "intentos ← intentos + 1 ✓" : "sin actualizar ✗"}`}
      </text>

      <SvgButton
        x={28}
        y={204}
        w={202}
        h={32}
        label={`1.er intento: ${FIRST_GUESS_OPTS[state.guessIdx]}`}
        aria={`Cambiar primer intento, actual ${FIRST_GUESS_OPTS[state.guessIdx]}`}
        onPress={() => onSet({ guessIdx: (state.guessIdx + 1) % FIRST_GUESS_OPTS.length })}
        color={ok1 ? TPAL.ok : TPAL.blueprint}
      />
      <SvgButton
        x={250}
        y={204}
        w={202}
        h={32}
        label={`máx. intentos: ${MAX_TRIES_OPTS[state.triesIdx]}`}
        aria={`Cambiar máximo de intentos, actual ${MAX_TRIES_OPTS[state.triesIdx]}`}
        onPress={() => onSet({ triesIdx: (state.triesIdx + 1) % MAX_TRIES_OPTS.length })}
        color={ok2 ? TPAL.ok : TPAL.blueprint}
      />
      <SvgButton
        x={28}
        y={248}
        w={202}
        h={32}
        label={state.whileLoop ? "bucle: mientras" : "bucle: para 1..3"}
        aria="Cambiar tipo de bucle del juego"
        onPress={() => onSet({ whileLoop: !state.whileLoop })}
        color={ok3 ? TPAL.ok : TPAL.warn}
      />
      <SvgButton
        x={250}
        y={248}
        w={202}
        h={32}
        label={state.incCounter ? "contador: +1" : "contador: fijo"}
        aria="Activar o desactivar incremento del contador"
        onPress={() => onSet({ incCounter: !state.incCounter })}
        color={ok4 ? TPAL.ok : TPAL.warn}
      />
    </svg>
  );
}

export default function L46AdivinaNumero() {
  const [state, setState] = useNotebookState("tec2-46", INITIAL, validate);
  const result = state.checked ? checkGuessProject(state.guessIdx, state.triesIdx, state.whileLoop, state.incCounter) : null;
  const solved = result?.ok === true;
  const set = (patch: Partial<State>) => setState((s) => ({ ...s, ...patch, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Planificar el juego",
      beats: 1,
      tutor: {
        say: ["El juego une todo lo aprendido en el tema: variables, bucle «mientras» y condicionales de pista."],
        doubts: [{ id: "aleat", label: "¿Cómo elige el número el ordenador?", message: "Con una función aleatoria como aleatorio(1, 100)." }],
      },
    },
    {
      title: "La estrategia de las mitades",
      beats: 2,
      tutor: {
        say: ["Probar siempre el punto medio elimina la mitad de los candidatos en cada turno."],
        doubts: [{ id: "siete", label: "¿Por qué bastan 7 intentos?", message: "Porque 2⁷ = 128 es mayor que 100: al dividir 7 veces por 2 queda un solo número." }],
      },
    },
    {
      title: "Ideas para ampliarlo",
      beats: 1,
      tutor: {
        say: ["Puedes añadir niveles, límite de intentos, puntuación y funciones separadas para cada tarea."],
        doubts: [{ id: "mil", label: "¿Cuántos intentos harían falta hasta 1000?", message: "Solo 10 intentos, porque 2¹⁰ = 1024." }],
      },
    },
    {
      title: "Completa el algoritmo del juego",
      done: solved,
      tutor: {
        say: ["Configura el mejor primer intento, el tope de intentos por mitades, el bucle y el contador."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Primer intento 50, máximo 7 intentos, bucle mientras y contador +1." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec2-46" title="Mini proyecto: adivina el número" level="Tecnología; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; unir las piezas">Planificar el juego</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Un juego sencillo ya combina variables, bucles y condicionales trabajando juntos.</p>
                  <Note tone="blue">Antes de abrir Scratch o Python, diseña siempre las variables y el bucle principal.</Note>
                </div>
                <div>
                  <GameBlueprintScene />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; búsqueda binaria">La estrategia de las mitades</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si el número secreto está entre 1 y 100, probar 50 parte el problema por la mitad al instante.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Avanza los tres pasos para ver cómo se acota el secreto 63 en solo 3 intentos.</p>
                  </Reveal>
                </div>
                <div>
                  <BinarySearchScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; siguiente nivel">Ideas para ampliarlo</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Una vez que funciona la versión básica, es muy fácil añadir niveles, límite de vidas y puntuación.</p>
                </div>
                <div>
                  <ProjectExtensionsScene />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Completa el algoritmo del juego</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Configura la estrategia óptima de búsqueda y la estructura de código del juego «Adivina el número» (1 a 100).</p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <GuessChallengeScene state={state} solved={solved} onSet={set} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
