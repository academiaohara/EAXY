"use client";

import { useState } from "react";
import { Feedback } from "../derivadas-1bach/shared";
import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, CadBackdrop, TPAL, TecDefs, ToggleChip, useTecId } from "../tec1/dibujo-tec";
import { SvgButton } from "../tec1/robot";

/** Tecnología 2.º ESO · 06 Programación · 6. Funciones y procedimientos. */

export const FAHR_INPUTS = [0, 50, 100] as const;
export const toFahrenheit = (c: number) => Math.round((c * 9) / 5 + 32);

export function checkFunctionBench(argIdx: number, paramRoleOk: boolean, reuseFunc: boolean) {
  const c = FAHR_INPUTS[argIdx];
  const f = toFahrenheit(c);
  if (f !== 212) {
    return { ok: false, message: `Con argumento ${c} °C la función devuelve ${f} °F: elige el argumento que devuelve 212 °F.` };
  }
  if (!paramRoleOk) {
    return { ok: false, message: "«celsius» en la definición es el parámetro; el valor concreto «100» en la llamada es el argumento." };
  }
  if (!reuseFunc) {
    return { ok: false, message: "Copiar y pegar la fórmula 10 veces dificulta corregir errores: define una función y llámala." };
  }
  return { ok: true, message: "Conseguido: a_fahrenheit(100) = 212, parámetro/argumento bien distinguidos y código reutilizable." };
}

type State = { argIdx: number; paramRoleOk: boolean; reuseFunc: boolean; checked: boolean };
const INITIAL: State = { argIdx: 0, paramRoleOk: false, reuseFunc: false, checked: false };
const inIdx = (v: unknown, max: number) => typeof v === "number" && Number.isInteger(v) && v >= 0 && v < max;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    argIdx: inIdx(s.argIdx, FAHR_INPUTS.length) ? (s.argIdx as number) : INITIAL.argIdx,
    paramRoleOk: s.paramRoleOk === true,
    reuseFunc: s.reuseFunc === true,
    checked: s.checked === true,
  };
};

function FunctionAnatomyScene() {
  const id = useTecId();
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Anatomía de una función: definición con parámetros, llamada con argumentos y valor devuelto">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Anatomía de una función" />

      <rect x={24} y={50} width={432} height={100} rx={8} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.5} />
      <text x={42} y={76} fontSize={10} fontWeight={700} fill={TPAL.muted}>
        DEFINICIÓN (UNA SOLA VEZ)
      </text>
      <text x={42} y={104} fontSize={12.5} fontWeight={700} fill={TPAL.blueprintDark}>
        función area_rectangulo(base, altura)
      </text>
      <text x={60} y={130} fontSize={11.5} fill={TPAL.ink}>
        devolver base · altura
      </text>

      <rect x={24} y={168} width={432} height={106} rx={8} fill="#ffffff" stroke={TPAL.ok} strokeWidth={1.5} />
      <text x={42} y={194} fontSize={10} fontWeight={700} fill={TPAL.muted}>
        LLAMADA (CUANTAS VECES QUIERAS)
      </text>
      <text x={42} y={222} fontSize={12.5} fontWeight={700} fill={TPAL.ok}>
        resultado ← area_rectangulo(8, 5)
      </text>
      <Badge x={118} y={252} text="Parámetros: base, altura" tone="blue" w={162} />
      <Badge x={282} y={252} text="Argumentos: 8, 5" tone="warn" w={132} />
      <Badge x={402} y={252} text="Devuelve: 40" tone="ok" w={98} />
    </svg>
  );
}

function FunctionCallScene({ beat }: { beat: number }) {
  const id = useTecId();
  const [preset, setPreset] = useState<0 | 1 | 2>(0);
  const calls = [
    { b: 8, h: 5 },
    { b: 12, h: 4 },
    { b: 6, h: 6 },
  ][preset];
  const area = calls.b * calls.h;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Explorador interactivo de llamadas a la función área del rectángulo">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Llamar con distintos argumentos" />
      <Badge x={392} y={25} text={`Devuelve: ${area}`} tone="ok" w={116} />

      <rect x={26} y={50} width={428} height={184} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.3} />
      <Badge x={112} y={142} text={`(${calls.b}, ${calls.h})`} tone="warn" w={106} />
      <line x1={168} y1={142} x2={194} y2={142} stroke={TPAL.ink} strokeWidth={2} />
      <polygon points="192,137 200,142 192,147" fill={TPAL.ink} />

      <rect x={202} y={102} width={116} height={80} rx={8} fill={TPAL.blueprintSoft} stroke={TPAL.blueprintDark} strokeWidth={1.8} />
      <text x={260} y={136} textAnchor="middle" fontSize={11} fontWeight={700} fill={TPAL.blueprintDark}>
        area(b, h)
      </text>
      <text x={260} y={158} textAnchor="middle" fontSize={10.5} fill={TPAL.ink}>
        b · h
      </text>

      <line x1={322} y1={142} x2={348} y2={142} stroke={TPAL.ink} strokeWidth={2} />
      <polygon points="346,137 354,142 346,147" fill={TPAL.ink} />
      <Badge x={398} y={142} text={`${area}`} tone="ok" w={76} />

      <text x={240} y={214} textAnchor="middle" fontSize={10.5} fill={TPAL.muted}>
        La misma función se reutiliza cambiando solo los argumentos de la llamada
      </text>

      {beat >= 1 && (
        <g>
          <ToggleChip x={28} y={254} w={132} h={28} label="area(8, 5)" active={preset === 0} color={TPAL.blueprint} ariaLabel="Llamar area 8 y 5" onClick={() => setPreset(0)} />
          <ToggleChip x={174} y={254} w={132} h={28} label="area(12, 4)" active={preset === 1} color={TPAL.ok} ariaLabel="Llamar area 12 y 4" onClick={() => setPreset(1)} />
          <ToggleChip x={320} y={254} w={132} h={28} label="area(6, 6)" active={preset === 2} color={TPAL.accent} ariaLabel="Llamar area 6 y 6" onClick={() => setPreset(2)} />
        </g>
      )}
    </svg>
  );
}

function WhyFunctionsScene() {
  const id = useTecId();
  const perks = [
    { title: "Sin código repetido", desc: "Escribes la fórmula una vez y la llamas diez veces." },
    { title: "Fácil de corregir", desc: "Si hay un fallo, lo arreglas en un solo sitio." },
    { title: "Pruebas aisladas", desc: "Puedes probar cada función por separado." },
  ];

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ventajas de dividir un programa en funciones">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Ventajas de usar funciones" />

      {perks.map((p, k) => {
        const y = 56 + k * 78;
        return (
          <g key={p.title}>
            <rect x={26} y={y} width={428} height={62} rx={8} fill="#ffffff" stroke={TPAL.ok} strokeWidth={1.3} />
            <text x={46} y={y + 26} fontSize={12} fontWeight={700} fill={TPAL.ok}>
              {`${k + 1}. ${p.title}`}
            </text>
            <text x={46} y={y + 47} fontSize={10.5} fill={TPAL.muted}>
              {p.desc}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function FunctionChallengeScene({
  state,
  solved,
  onSet,
}: {
  state: State;
  solved: boolean;
  onSet: (patch: Partial<State>) => void;
}) {
  const id = useTecId();
  const c = FAHR_INPUTS[state.argIdx];
  const f = toFahrenheit(c);
  const ok1 = f === 212;
  const ok2 = state.paramRoleOk;
  const ok3 = state.reuseFunc;
  const count = [ok1, ok2, ok3].filter(Boolean).length;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: llamar a a_fahrenheit para obtener 212 y configurar buenas prácticas">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Función a_fahrenheit(celsius)" />
      <Badge x={402} y={25} text={`${count}/3 correctos`} tone={count === 3 ? "ok" : "warn"} w={106} />

      <rect x={24} y={48} width={432} height={164} rx={8} fill="#ffffff" stroke={solved ? TPAL.ok : TPAL.panelBorder} strokeWidth={solved ? 2 : 1.3} />
      <text x={42} y={76} fontSize={10.5} fill={TPAL.muted}>
        devolver celsius · 9 / 5 + 32
      </text>
      <text x={42} y={108} fontSize={11.5} fontWeight={700} fill={ok1 ? TPAL.ok : TPAL.warn}>
        {`1. Llamada: a_fahrenheit(${c}) → devuelve ${f} °F ${ok1 ? "✓" : "(meta: 212)"}`}
      </text>
      <text x={42} y={142} fontSize={11} fontWeight={700} fill={ok2 ? TPAL.ok : TPAL.warn}>
        {`2. En la definición, «celsius» es: ${state.paramRoleOk ? "Parámetro ✓" : "Argumento ✗"}`}
      </text>
      <text x={42} y={176} fontSize={11} fontWeight={700} fill={ok3 ? TPAL.ok : TPAL.warn}>
        {`3. Calcular 10 áreas: ${state.reuseFunc ? "1 función + 10 llamadas ✓" : "Copiar y pegar 10 veces ✗"}`}
      </text>

      <SvgButton
        x={24}
        y={230}
        w={136}
        h={32}
        label={`arg: ${c} °C`}
        aria={`Cambiar argumento celsius, actual ${c}`}
        onPress={() => onSet({ argIdx: (state.argIdx + 1) % FAHR_INPUTS.length })}
        color={ok1 ? TPAL.ok : TPAL.blueprint}
      />
      <SvgButton
        x={172}
        y={230}
        w={136}
        h={32}
        label={state.paramRoleOk ? "rol: parámetro" : "rol: argumento"}
        aria="Cambiar rol de celsius en la definición"
        onPress={() => onSet({ paramRoleOk: !state.paramRoleOk })}
        color={ok2 ? TPAL.ok : TPAL.warn}
      />
      <SvgButton
        x={320}
        y={230}
        w={136}
        h={32}
        label={state.reuseFunc ? "uso: reutilizar" : "uso: copiar"}
        aria="Cambiar estrategia de reutilización de código"
        onPress={() => onSet({ reuseFunc: !state.reuseFunc })}
        color={ok3 ? TPAL.ok : TPAL.warn}
      />

      <Badge x={240} y={290} text="Objetivo: devuelve 212 °F, distingue parámetro y reutiliza" tone="blue" w={364} />
    </svg>
  );
}

export default function L44Funciones() {
  const [state, setState] = useNotebookState("tec2-44", INITIAL, validate);
  const result = state.checked ? checkFunctionBench(state.argIdx, state.paramRoleOk, state.reuseFunc) : null;
  const solved = result?.ok === true;
  const set = (patch: Partial<State>) => setState((s) => ({ ...s, ...patch, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Trocear un programa en funciones",
      beats: 1,
      tutor: {
        say: ["Una función agrupa instrucciones bajo un nombre, recibe parámetros y devuelve un resultado."],
        doubts: [{ id: "proc", label: "¿Qué diferencia hay con un procedimiento?", message: "Un procedimiento ejecuta acciones (como dibujar), pero no devuelve un valor." }],
      },
    },
    {
      title: "Probar distintos argumentos",
      beats: 2,
      tutor: {
        say: ["La misma función sirve para muchos datos distintos pasando diferentes argumentos en cada llamada."],
        doubts: [{ id: "orden", label: "¿Importa el orden de los argumentos?", message: "Sí: el primer argumento entra en el primer parámetro y el segundo en el segundo." }],
      },
    },
    {
      title: "Por qué merece la pena",
      beats: 1,
      tutor: {
        say: ["Definir funciones evita código duplicado, mejora la lectura y facilita corregir fallos en un solo lugar."],
        doubts: [{ id: "bloques", label: "¿Existen en Scratch?", message: "Sí, se llaman «Mis bloques» o bloques personalizados." }],
      },
    },
    {
      title: "Configura la función conversora",
      done: solved,
      tutor: {
        say: ["Encuentra qué argumento devuelve 212 °F, identifica qué es «celsius» y elige reutilizar la función."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "100 · 9 / 5 + 32 = 212; «celsius» en la definición es parámetro; usa 1 función + 10 llamadas." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec2-44" title="Funciones y procedimientos" level="Tecnología; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; dividir para vencer">Trocear un programa en funciones</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>En lugar de escribir un bloque gigante, dividimos el programa en funciones pequeñas con nombre propio.</p>
                  <Note tone="blue">Parámetros = nombres en la definición · Argumentos = valores en la llamada.</Note>
                </div>
                <div>
                  <FunctionAnatomyScene />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; reutilización">Probar distintos argumentos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La función area(b, h) funciona como una máquina: entran dos números y sale el área.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Cambia los argumentos de la llamada y observa el valor devuelto al instante.</p>
                  </Reveal>
                </div>
                <div>
                  <FunctionCallScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; mantenimiento">Por qué merece la pena</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Un programa organizado en funciones se entiende mejor y se depura mucho más rápido.</p>
                </div>
                <div>
                  <WhyFunctionsScene />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Configura la función conversora</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Ajusta el argumento de a_fahrenheit(celsius) para obtener 212 °F y selecciona los conceptos correctos de diseño.</p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <FunctionChallengeScene state={state} solved={solved} onSet={set} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
