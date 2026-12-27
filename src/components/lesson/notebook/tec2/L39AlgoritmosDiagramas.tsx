"use client";

import { useState } from "react";
import { Feedback } from "../derivadas-1bach/shared";
import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, CadBackdrop, TPAL, TecDefs, ToggleChip, useTecId } from "../tec1/dibujo-tec";
import { SvgButton } from "../tec1/robot";

/** Tecnología 2.º ESO · 06 Programación · 1. Algoritmos, diagramas de flujo y pseudocódigo. */

export const SHAPE_OPTS = ["Óvalo", "Paralelogramo", "Rectángulo", "Rombo"] as const;

export function checkFlowchartShapes(s0: number, s1: number, s2: number, s3: number) {
  if (s0 !== 0) return { ok: false, message: "«Inicio» marca el comienzo del algoritmo: debe ir en un óvalo." };
  if (s1 !== 1) return { ok: false, message: "«Leer nota» es una entrada de datos: corresponde a un paralelogramo." };
  if (s2 !== 2) return { ok: false, message: "«media ← suma / 2» es un cálculo interno (proceso): va en un rectángulo." };
  if (s3 !== 3) return { ok: false, message: "«¿nota ≥ 5?» bifurca en sí/no (decisión): corresponde a un rombo." };
  return { ok: true, message: "Conseguido: cada paso del algoritmo lleva su símbolo normalizado de diagrama de flujo." };
}

type State = { s0: number; s1: number; s2: number; s3: number; checked: boolean };
const INITIAL: State = { s0: 2, s1: 2, s2: 1, s3: 0, checked: false };
const inIdx = (v: unknown, max: number) => typeof v === "number" && Number.isInteger(v) && v >= 0 && v < max;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    s0: inIdx(s.s0, SHAPE_OPTS.length) ? (s.s0 as number) : INITIAL.s0,
    s1: inIdx(s.s1, SHAPE_OPTS.length) ? (s.s1 as number) : INITIAL.s1,
    s2: inIdx(s.s2, SHAPE_OPTS.length) ? (s.s2 as number) : INITIAL.s2,
    s3: inIdx(s.s3, SHAPE_OPTS.length) ? (s.s3 as number) : INITIAL.s3,
    checked: s.checked === true,
  };
};

function AlgorithmStructureScene() {
  const id = useTecId();
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Estructura de un algoritmo: entrada, proceso y salida">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Entrada → Proceso → Salida" />

      <rect x={24} y={56} width={126} height={106} rx={8} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={1.6} />
      <text x={87} y={88} textAnchor="middle" fontSize={12} fontWeight={700} fill={TPAL.blueprintDark}>
        ENTRADA
      </text>
      <text x={87} y={114} textAnchor="middle" fontSize={10} fill={TPAL.ink}>
        Datos iniciales
      </text>
      <text x={87} y={134} textAnchor="middle" fontSize={9.5} fill={TPAL.muted}>
        Ej: nota = 7
      </text>

      <line x1={154} y1={109} x2={174} y2={109} stroke={TPAL.ink} strokeWidth={2} />
      <polygon points="172,104 180,109 172,114" fill={TPAL.ink} />

      <rect x={182} y={56} width={116} height={106} rx={8} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={1.6} />
      <text x={240} y={88} textAnchor="middle" fontSize={12} fontWeight={700} fill={TPAL.ok}>
        PROCESO
      </text>
      <text x={240} y={114} textAnchor="middle" fontSize={10} fill={TPAL.ink}>
        Pasos y reglas
      </text>
      <text x={240} y={134} textAnchor="middle" fontSize={9.5} fill={TPAL.muted}>
        ¿nota ≥ 5?
      </text>

      <line x1={302} y1={109} x2={322} y2={109} stroke={TPAL.ink} strokeWidth={2} />
      <polygon points="320,104 328,109 320,114" fill={TPAL.ink} />

      <rect x={330} y={56} width={126} height={106} rx={8} fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={1.6} />
      <text x={393} y={88} textAnchor="middle" fontSize={12} fontWeight={700} fill={TPAL.warn}>
        SALIDA
      </text>
      <text x={393} y={114} textAnchor="middle" fontSize={10} fill={TPAL.ink}>
        Resultado
      </text>
      <text x={393} y={134} textAnchor="middle" fontSize={9.5} fill={TPAL.muted}>
        «Aprobado»
      </text>

      <Badge x={96} y={214} text="Preciso (sin dudas)" tone="blue" w={138} />
      <Badge x={240} y={214} text="Finito (acaba)" tone="ok" w={122} />
      <Badge x={384} y={214} text="Determinista" tone="warn" w={126} />
      <text x={240} y={266} textAnchor="middle" fontSize={10.5} fill={TPAL.muted}>
        Con los mismos datos de entrada devuelve siempre el mismo resultado
      </text>
    </svg>
  );
}

function FlowchartSymbolsScene({ beat }: { beat: number }) {
  const id = useTecId();
  const [sel, setSel] = useState<0 | 1 | 2 | 3>(0);
  const info = [
    { name: "Óvalo", desc: "Marca el inicio o el final del algoritmo.", ex: "Inicio / Fin" },
    { name: "Paralelogramo", desc: "Lee datos del usuario o muestra resultados.", ex: "Leer nota · Mostrar «OK»" },
    { name: "Rectángulo", desc: "Realiza cálculos o asignaciones internas.", ex: "suma ← suma + 1" },
    { name: "Rombo", desc: "Evalúa una condición y elige entre Sí o No.", ex: "¿nota ≥ 5?" },
  ][sel];

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Explorador interactivo de los cuatro símbolos del diagrama de flujo">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Símbolos del diagrama de flujo" />
      <Badge x={396} y={25} text={info.name} tone="blue" w={116} />

      <rect x={26} y={50} width={428} height={184} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.3} />
      {/* Forma destacada a la izquierda */}
      {sel === 0 && <rect x={68} y={114} width={114} height={46} rx={23} fill={TPAL.blueprintSoft} stroke={TPAL.blueprintDark} strokeWidth={2} />}
      {sel === 1 && <polygon points="78,114 186,114 170,160 62,160" fill={TPAL.blueprintSoft} stroke={TPAL.blueprintDark} strokeWidth={2} />}
      {sel === 2 && <rect x={68} y={114} width={114} height={46} rx={3} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={2} />}
      {sel === 3 && <polygon points="125,98 184,137 125,176 66,137" fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={2} />}
      <text x={125} y={141} textAnchor="middle" fontSize={11} fontWeight={700} fill={TPAL.ink}>
        {info.name}
      </text>

      {/* Explicación a la derecha */}
      <text x={212} y={112} fontSize={12.5} fontWeight={700} fill={TPAL.blueprintDark}>
        {info.name}
      </text>
      <text x={212} y={140} fontSize={10.5} fill={TPAL.ink}>
        {info.desc}
      </text>
      <text x={212} y={172} fontSize={10.5} fontWeight={700} fill={TPAL.ok}>
        {`Ejemplo: ${info.ex}`}
      </text>

      {beat >= 1 && (
        <g>
          <ToggleChip x={24} y={254} w={100} h={28} label="Óvalo" active={sel === 0} color={TPAL.blueprint} ariaLabel="Ver óvalo" onClick={() => setSel(0)} />
          <ToggleChip x={132} y={254} w={112} h={28} label="Entrada/Sal." active={sel === 1} color={TPAL.blueprint} ariaLabel="Ver paralelogramo" onClick={() => setSel(1)} />
          <ToggleChip x={252} y={254} w={100} h={28} label="Proceso" active={sel === 2} color={TPAL.ok} ariaLabel="Ver rectángulo" onClick={() => setSel(2)} />
          <ToggleChip x={360} y={254} w={96} h={28} label="Rombo" active={sel === 3} color={TPAL.warn} ariaLabel="Ver rombo" onClick={() => setSel(3)} />
        </g>
      )}
    </svg>
  );
}

function TraceTableScene() {
  const id = useTecId();
  const rows = [
    ["Inicio", "—", "0"],
    ["Vuelta 1", "1", "1"],
    ["Vuelta 2", "2", "3"],
    ["Vuelta 3", "3", "6"],
    ["Vuelta 4", "4", "10"],
    ["Vuelta 5", "5", "15"],
  ];

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tabla de traza manual para sumar los números del 1 al 5">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Traza manual · suma de 1 a 5" />

      <rect x={28} y={50} width={424} height={232} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.3} />
      <text x={240} y={74} textAnchor="middle" fontSize={11} fontWeight={700} fill={TPAL.blueprintDark}>
        suma ← 0 · para i de 1 a 5: suma ← suma + i
      </text>
      <rect x={54} y={88} width={372} height={24} rx={4} fill={TPAL.blueprintSoft} />
      <text x={122} y={104} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.blueprintDark}>
        Paso
      </text>
      <text x={244} y={104} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.blueprintDark}>
        i
      </text>
      <text x={358} y={104} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.blueprintDark}>
        suma
      </text>

      {rows.map((r, k) => {
        const y = 128 + k * 25;
        return (
          <g key={r[0]}>
            <line x1={54} y1={y - 14} x2={426} y2={y - 14} stroke={TPAL.panelBorder} strokeWidth={0.8} />
            <text x={122} y={y} textAnchor="middle" fontSize={10.5} fill={TPAL.ink}>
              {r[0]}
            </text>
            <text x={244} y={y} textAnchor="middle" fontSize={10.5} fill={TPAL.ink}>
              {r[1]}
            </text>
            <text x={358} y={y} textAnchor="middle" fontSize={10.5} fontWeight={k === 5 ? 700 : 400} fill={k === 5 ? TPAL.ok : TPAL.ink}>
              {r[2]}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function FlowchartChallengeScene({
  state,
  solved,
  onSet,
}: {
  state: State;
  solved: boolean;
  onSet: (patch: Partial<State>) => void;
}) {
  const id = useTecId();
  const ok0 = state.s0 === 0;
  const ok1 = state.s1 === 1;
  const ok2 = state.s2 === 2;
  const ok3 = state.s3 === 3;
  const count = [ok0, ok1, ok2, ok3].filter(Boolean).length;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: asignar la figura de diagrama de flujo correcta a cada paso">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Asigna cada símbolo" />
      <Badge x={402} y={25} text={`${count}/4 correctos`} tone={count === 4 ? "ok" : "warn"} w={106} />

      <rect x={24} y={48} width={432} height={140} rx={8} fill="#ffffff" stroke={solved ? TPAL.ok : TPAL.panelBorder} strokeWidth={solved ? 2 : 1.3} />
      <text x={42} y={76} fontSize={11} fontWeight={700} fill={ok0 ? TPAL.ok : TPAL.ink}>
        {`1. Inicio / Fin  →  ${SHAPE_OPTS[state.s0]}`}
      </text>
      <text x={42} y={106} fontSize={11} fontWeight={700} fill={ok1 ? TPAL.ok : TPAL.ink}>
        {`2. Leer nota  →  ${SHAPE_OPTS[state.s1]}`}
      </text>
      <text x={42} y={136} fontSize={11} fontWeight={700} fill={ok2 ? TPAL.ok : TPAL.ink}>
        {`3. media ← suma / 2  →  ${SHAPE_OPTS[state.s2]}`}
      </text>
      <text x={42} y={166} fontSize={11} fontWeight={700} fill={ok3 ? TPAL.ok : TPAL.ink}>
        {`4. ¿nota ≥ 5?  →  ${SHAPE_OPTS[state.s3]}`}
      </text>

      <SvgButton
        x={28}
        y={204}
        w={202}
        h={32}
        label={`1. Inicio: ${SHAPE_OPTS[state.s0]}`}
        aria={`Cambiar figura de Inicio, actual ${SHAPE_OPTS[state.s0]}`}
        onPress={() => onSet({ s0: (state.s0 + 1) % SHAPE_OPTS.length })}
        color={ok0 ? TPAL.ok : TPAL.blueprint}
      />
      <SvgButton
        x={250}
        y={204}
        w={202}
        h={32}
        label={`2. Leer: ${SHAPE_OPTS[state.s1]}`}
        aria={`Cambiar figura de Leer nota, actual ${SHAPE_OPTS[state.s1]}`}
        onPress={() => onSet({ s1: (state.s1 + 1) % SHAPE_OPTS.length })}
        color={ok1 ? TPAL.ok : TPAL.blueprint}
      />
      <SvgButton
        x={28}
        y={248}
        w={202}
        h={32}
        label={`3. Cálculo: ${SHAPE_OPTS[state.s2]}`}
        aria={`Cambiar figura de cálculo, actual ${SHAPE_OPTS[state.s2]}`}
        onPress={() => onSet({ s2: (state.s2 + 1) % SHAPE_OPTS.length })}
        color={ok2 ? TPAL.ok : TPAL.blueprint}
      />
      <SvgButton
        x={250}
        y={248}
        w={202}
        h={32}
        label={`4. ¿nota ≥ 5?: ${SHAPE_OPTS[state.s3]}`}
        aria={`Cambiar figura de decisión, actual ${SHAPE_OPTS[state.s3]}`}
        onPress={() => onSet({ s3: (state.s3 + 1) % SHAPE_OPTS.length })}
        color={ok3 ? TPAL.ok : TPAL.blueprint}
      />
    </svg>
  );
}

export default function L39AlgoritmosDiagramas() {
  const [state, setState] = useNotebookState("tec2-39", INITIAL, validate);
  const result = state.checked ? checkFlowchartShapes(state.s0, state.s1, state.s2, state.s3) : null;
  const solved = result?.ok === true;
  const set = (patch: Partial<State>) => setState((s) => ({ ...s, ...patch, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Qué es un algoritmo",
      beats: 1,
      tutor: {
        say: ["Un algoritmo es una secuencia finita y precisa de pasos: recibe entradas, procesa y entrega salidas."],
        doubts: [{ id: "finito", label: "¿Por qué debe ser finito?", message: "Si nunca terminase, no llegaría a resolver el problema." }],
      },
    },
    {
      title: "Símbolos del diagrama de flujo",
      beats: 2,
      tutor: {
        say: ["Cada figura representa un tipo de paso: óvalo, paralelogramo, rectángulo o rombo."],
        doubts: [{ id: "rombo", label: "¿Cuántas salidas tiene un rombo?", message: "Dos: el camino del Sí (verdadero) y el camino del No (falso)." }],
      },
    },
    {
      title: "Traza en papel",
      beats: 1,
      tutor: {
        say: ["Hacer una traza consiste en anotar el valor de cada variable paso a paso como si fueras el ordenador."],
        doubts: [{ id: "util", label: "¿Para qué sirve la traza?", message: "Para comprobar que el algoritmo funciona antes de escribirlo en un lenguaje." }],
      },
    },
    {
      title: "Construye el diagrama de flujo",
      done: solved,
      tutor: {
        say: ["Elige el símbolo normalizado adecuado para cada una de las cuatro instrucciones."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Inicio = óvalo, Leer = paralelogramo, cálculo = rectángulo y pregunta = rombo." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec2-39" title="Algoritmos y diagramas de flujo" level="Tecnología; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; paso a paso">Qué es un algoritmo</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Antes de programar en un ordenador diseñamos el algoritmo en lenguaje natural, pseudocódigo o diagrama de flujo.</p>
                  <Note tone="blue">Todo algoritmo tiene entradas, proceso y salida.</Note>
                </div>
                <div>
                  <AlgorithmStructureScene />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; cuatro formas clave">Símbolos del diagrama de flujo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En un diagrama de flujo, la forma de cada caja indica qué tipo de operación realiza.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Pulsa los cuatro botones para inspeccionar cada símbolo y un ejemplo concreto.</p>
                  </Reveal>
                </div>
                <div>
                  <FlowchartSymbolsScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; seguir la ejecución">Traza en papel</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Al sumar los enteros del 1 al 5, la variable <strong>suma</strong> acumula 1, 3, 6, 10 y termina en 15.</p>
                </div>
                <div>
                  <TraceTableScene />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Construye el diagrama de flujo</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Asigna a cada instrucción del algoritmo de evaluación su figura normalizada en el diagrama de flujo.</p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <FlowchartChallengeScene state={state} solved={solved} onSet={set} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
