"use client";

import { useState } from "react";
import { Feedback } from "../derivadas-1bach/shared";
import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, CadBackdrop, TPAL, TecDefs, ToggleChip, useTecId } from "../tec1/dibujo-tec";
import { SvgButton } from "../tec1/robot";

/** Tecnología 2.º ESO · 06 Programación · 7. Pruebas y depuración. */

export const ERR_TYPES = ["Sintaxis", "Ejecución", "Lógico"] as const;
export const TEST_SETS = ["Solo un valor (7)", "Típicos y límites (0, 4, 5, 10)"] as const;

export function checkDebugBench(fixLeap: boolean, errIdx: number, testIdx: number) {
  if (!fixLeap) {
    return { ok: false, message: "Con «año % 4 = 0» el año 1900 sale bisiesto por error: añade la regla de múltiplos de 100 y 400." };
  }
  if (errIdx !== 2) {
    return { ok: false, message: "El programa se ejecuta sin romperse pero da un resultado incorrecto: es un error lógico." };
  }
  if (testIdx !== 1) {
    return { ok: false, message: "Probar un único valor oculta fallos en las fronteras: incluye siempre casos límite (0, 4, 5, 10)." };
  }
  return { ok: true, message: "Conseguido: regla bisiesta corregida (1900 no, 2000 sí), error lógico identificado y casos límite activos." };
}

type State = { fixLeap: boolean; errIdx: number; testIdx: number; checked: boolean };
const INITIAL: State = { fixLeap: false, errIdx: 0, testIdx: 0, checked: false };
const inIdx = (v: unknown, max: number) => typeof v === "number" && Number.isInteger(v) && v >= 0 && v < max;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    fixLeap: s.fixLeap === true,
    errIdx: inIdx(s.errIdx, ERR_TYPES.length) ? (s.errIdx as number) : INITIAL.errIdx,
    testIdx: inIdx(s.testIdx, TEST_SETS.length) ? (s.testIdx as number) : INITIAL.testIdx,
    checked: s.checked === true,
  };
};

function ErrorTypesScene() {
  const id = useTecId();
  const list = [
    { name: "Sintaxis", ex: "Falta un paréntesis o palabra mal escrita", when: "No llega a arrancar", tone: "blue" as const },
    { name: "Ejecución", ex: "Dividir entre cero o variable inexistente", when: "Se rompe en marcha", tone: "warn" as const },
    { name: "Lógico", ex: "Resta 15 € en vez del 15 %", when: "Acaba pero mal", tone: "accent" as const },
  ];

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Los tres tipos de errores de programación: sintaxis, ejecución y lógico">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Tres tipos de errores (bugs)" />

      {list.map((e, k) => {
        const y = 52 + k * 82;
        return (
          <g key={e.name}>
            <rect x={26} y={y} width={428} height={66} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.3} />
            <Badge x={88} y={y + 33} text={e.name} tone={e.tone} w={98} />
            <text x={152} y={y + 27} fontSize={11.5} fontWeight={700} fill={TPAL.ink}>
              {e.ex}
            </text>
            <text x={152} y={y + 49} fontSize={10} fill={TPAL.muted}>
              {e.when}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function LeapEdgeCaseScene({ beat }: { beat: number }) {
  const id = useTecId();
  const [yrIdx, setYrIdx] = useState<0 | 1 | 2 | 3>(0);
  const years = [
    { y: 2024, buggy: true, real: true, note: "Múltiplo de 4: coincide" },
    { y: 2023, buggy: false, real: false, note: "No múltiplo de 4: coincide" },
    { y: 1900, buggy: true, real: false, note: "¡Caso límite! Múltiplo de 100 pero no de 400" },
    { y: 2000, buggy: true, real: true, note: "Múltiplo de 400: sí es bisiesto" },
  ][yrIdx];
  const mismatch = years.buggy !== years.real;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Detección interactiva de un caso límite en el cálculo de años bisiestos">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Casos límite · año bisiesto" />
      <Badge x={392} y={25} text={mismatch ? "¡Bug detectado!" : "Coincide"} tone={mismatch ? "warn" : "ok"} w={122} />

      <rect x={26} y={50} width={428} height={184} rx={8} fill="#ffffff" stroke={mismatch ? TPAL.warn : TPAL.ok} strokeWidth={1.5} />
      <text x={240} y={84} textAnchor="middle" fontSize={12} fontWeight={700} fill={TPAL.ink}>
        {`Regla incompleta: «es bisiesto si año % 4 = 0» · Año ${years.y}`}
      </text>
      <Badge x={144} y={136} text={`Programa: ${years.buggy ? "SÍ" : "NO"}`} tone={mismatch ? "warn" : "blue"} w={152} />
      <Badge x={336} y={136} text={`Realidad: ${years.real ? "SÍ" : "NO"}`} tone="ok" w={152} />
      <text x={240} y={196} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={mismatch ? TPAL.warn : TPAL.muted}>
        {years.note}
      </text>

      {beat >= 1 && (
        <g>
          <ToggleChip x={24} y={254} w={100} h={28} label="2024" active={yrIdx === 0} color={TPAL.blueprint} ariaLabel="Probar año 2024" onClick={() => setYrIdx(0)} />
          <ToggleChip x={132} y={254} w={100} h={28} label="2023" active={yrIdx === 1} color={TPAL.blueprint} ariaLabel="Probar año 2023" onClick={() => setYrIdx(1)} />
          <ToggleChip x={240} y={254} w={100} h={28} label="1900 (!)" active={yrIdx === 2} color={TPAL.warn} ariaLabel="Probar año 1900" onClick={() => setYrIdx(2)} />
          <ToggleChip x={348} y={254} w={108} h={28} label="2000" active={yrIdx === 3} color={TPAL.ok} ariaLabel="Probar año 2000" onClick={() => setYrIdx(3)} />
        </g>
      )}
    </svg>
  );
}

function DebugMethodScene() {
  const id = useTecId();
  const steps = [
    "1. Reproduce el fallo con un dato concreto",
    "2. Traza paso a paso y compara con lo esperado",
    "3. Aísla la función o bloque sospechoso",
    "4. Corrige un cambio cada vez y vuelve a probar todo",
  ];

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Método sistemático de depuración en cuatro pasos">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Método de depuración" />

      {steps.map((s, k) => {
        const y = 52 + k * 58;
        return (
          <g key={s}>
            <rect x={26} y={y} width={428} height={46} rx={8} fill="#ffffff" stroke={k === 3 ? TPAL.ok : TPAL.blueprint} strokeWidth={1.3} />
            <text x={46} y={y + 27} fontSize={11.5} fontWeight={700} fill={k === 3 ? TPAL.ok : TPAL.ink}>
              {s}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function DebugChallengeScene({
  state,
  solved,
  onSet,
}: {
  state: State;
  solved: boolean;
  onSet: (patch: Partial<State>) => void;
}) {
  const id = useTecId();
  const ok1 = state.fixLeap;
  const ok2 = state.errIdx === 2;
  const ok3 = state.testIdx === 1;
  const count = [ok1, ok2, ok3].filter(Boolean).length;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: corregir el error lógico de años bisiestos y elegir casos límite">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Taller de depuración" />
      <Badge x={402} y={25} text={`${count}/3 correctos`} tone={count === 3 ? "ok" : "warn"} w={106} />

      <rect x={24} y={48} width={432} height={164} rx={8} fill="#ffffff" stroke={solved ? TPAL.ok : TPAL.panelBorder} strokeWidth={solved ? 2 : 1.3} />
      <text x={42} y={84} fontSize={11} fontWeight={700} fill={ok1 ? TPAL.ok : TPAL.warn}>
        {`1. Bisiesto 1900: ${state.fixLeap ? "regla 4 / 100 / 400 → NO ✓" : "solo % 4 → SÍ (fallo) ✗"}`}
      </text>
      <text x={42} y={124} fontSize={11} fontWeight={700} fill={ok2 ? TPAL.ok : TPAL.warn}>
        {`2. Tipo de bug en 1900: ${ERR_TYPES[state.errIdx]} ${ok2 ? "✓" : "✗"}`}
      </text>
      <text x={42} y={164} fontSize={11} fontWeight={700} fill={ok3 ? TPAL.ok : TPAL.warn}>
        {`3. Pruebas de notas: ${TEST_SETS[state.testIdx]} ${ok3 ? "✓" : "✗"}`}
      </text>

      <SvgButton
        x={24}
        y={230}
        w={136}
        h={32}
        label={state.fixLeap ? "regla: 4/100/400" : "regla: solo % 4"}
        aria="Corregir regla de año bisiesto"
        onPress={() => onSet({ fixLeap: !state.fixLeap })}
        color={ok1 ? TPAL.ok : TPAL.warn}
      />
      <SvgButton
        x={172}
        y={230}
        w={136}
        h={32}
        label={`error: ${ERR_TYPES[state.errIdx]}`}
        aria={`Cambiar tipo de error, actual ${ERR_TYPES[state.errIdx]}`}
        onPress={() => onSet({ errIdx: (state.errIdx + 1) % ERR_TYPES.length })}
        color={ok2 ? TPAL.ok : TPAL.blueprint}
      />
      <SvgButton
        x={320}
        y={230}
        w={136}
        h={32}
        label={ok3 ? "casos: límites" : "casos: solo 7"}
        aria="Cambiar conjunto de pruebas"
        onPress={() => onSet({ testIdx: (state.testIdx + 1) % TEST_SETS.length })}
        color={ok3 ? TPAL.ok : TPAL.warn}
      />

      <Badge x={240} y={290} text="Corrige 1900, clasifica el bug y prueba valores límite" tone="blue" w={354} />
    </svg>
  );
}

export default function L45Depuracion() {
  const [state, setState] = useNotebookState("tec2-45", INITIAL, validate);
  const result = state.checked ? checkDebugBench(state.fixLeap, state.errIdx, state.testIdx) : null;
  const solved = result?.ok === true;
  const set = (patch: Partial<State>) => setState((s) => ({ ...s, ...patch, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Tipos de errores",
      beats: 1,
      tutor: {
        say: ["Hay errores de sintaxis (no arranca), de ejecución (se rompe en marcha) y lógicos (calcula mal sin avisar)."],
        doubts: [{ id: "dificil", label: "¿Cuál es el más difícil de encontrar?", message: "El lógico, porque el programa termina sin mostrar ningún mensaje de error." }],
      },
    },
    {
      title: "Cazar errores con casos límite",
      beats: 2,
      tutor: {
        say: ["Los bugs suelen esconderse en las fronteras: prueba siempre valores extremos y excepciones como el año 1900."],
        doubts: [{ id: "1900", label: "¿Por qué 1900 no fue bisiesto?", message: "Los múltiplos de 100 solo son bisiestos si también son múltiplos de 400 (como 2000)." }],
      },
    },
    {
      title: "Método para depurar",
      beats: 1,
      tutor: {
        say: ["Reproduce, traza, aísla y corrige un cambio cada vez volviendo a probar los casos anteriores."],
        doubts: [{ id: "regresion", label: "¿Por qué repetir pruebas que ya iban?", message: "Para asegurarte de que tu arreglo no ha roto otra parte." }],
      },
    },
    {
      title: "Depura la función bisiesta",
      done: solved,
      tutor: {
        say: ["Arregla la regla de años bisiestos, identifica el tipo de error y selecciona una batería con casos límite."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Regla 4/100/400, error Lógico y casos «0, 4, 5, 10»." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec2-45" title="Pruebas y depuración" level="Tecnología; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; los fallos son normales">Tipos de errores</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Depurar consiste en localizar y corregir los fallos (bugs) de un programa mediante pruebas ordenadas.</p>
                  <Note tone="blue">Un programa sin errores de sintaxis todavía puede tener errores lógicos.</Note>
                </div>
                <div>
                  <ErrorTypesScene />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; probar fronteras">Cazar errores con casos límite</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Una función que solo comprueba «año % 4 = 0» acierta casi siempre, pero falla en ciertos siglos.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Prueba los cuatro años y localiza en cuál aparece el error lógico.</p>
                  </Reveal>
                </div>
                <div>
                  <LeapEdgeCaseScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; disciplina">Método para depurar</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Cambiar líneas al azar suele crear nuevos errores; seguir un método ordenado ahorra mucho tiempo.</p>
                </div>
                <div>
                  <DebugMethodScene />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Depura la función bisiesta</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Corrige el fallo detectado en el año 1900, clasifica el tipo de error y elige la mejor batería de pruebas para una función de notas.</p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <DebugChallengeScene state={state} solved={solved} onSet={set} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
