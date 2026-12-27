"use client";

import { useState } from "react";
import { Feedback } from "../derivadas-1bach/shared";
import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, CadBackdrop, TPAL, TecDefs, ToggleChip, useTecId } from "../tec1/dibujo-tec";
import { SvgButton } from "../tec1/robot";

/** Tecnología 2.º ESO · 06 Programación · 2. Variables y tipos de datos. */

export const VAR_NAMES = ["nota final", "si", "contador_total"] as const;
export const VAR_TYPES = ["Texto", "Entero", "Booleano"] as const;
export const STEP_ORDERS = [
  { label: "Primero ·2, luego +3", result: 13 },
  { label: "Primero +3, luego ·2", result: 16 },
] as const;

export function checkVarProgram(nameIdx: number, typeIdx: number, orderIdx: number) {
  if (nameIdx !== 2) {
    return {
      ok: false,
      message: nameIdx === 0 ? "Un nombre de variable no puede llevar espacios: usa guion bajo." : "«si» es una palabra reservada del lenguaje: elige otro nombre.",
    };
  }
  if (typeIdx !== 1) {
    return { ok: false, message: "Para sumar y multiplicar sin error de tipo necesitas un Entero, no Texto ni Booleano." };
  }
  if (orderIdx !== 1) {
    return { ok: false, message: "Partiendo de 5, hacer primero ·2 y luego +3 da 13 (necesitas 16). Invierte el orden." };
  }
  return { ok: true, message: "Conseguido: contador_total (Entero) pasa de 5 → 8 → 16 sin errores." };
}

type State = { nameIdx: number; typeIdx: number; orderIdx: number; checked: boolean };
const INITIAL: State = { nameIdx: 0, typeIdx: 0, orderIdx: 0, checked: false };
const inIdx = (v: unknown, max: number) => typeof v === "number" && Number.isInteger(v) && v >= 0 && v < max;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    nameIdx: inIdx(s.nameIdx, VAR_NAMES.length) ? (s.nameIdx as number) : INITIAL.nameIdx,
    typeIdx: inIdx(s.typeIdx, VAR_TYPES.length) ? (s.typeIdx as number) : INITIAL.typeIdx,
    orderIdx: inIdx(s.orderIdx, STEP_ORDERS.length) ? (s.orderIdx as number) : INITIAL.orderIdx,
    checked: s.checked === true,
  };
};

function DataTypesScene() {
  const id = useTecId();
  const types = [
    { name: "Entero", ex: "7, −3, 120", tone: "blue" as const },
    { name: "Decimal", ex: "2,5 · 3,14", tone: "warn" as const },
    { name: "Texto", ex: "«hola», «7»", tone: "ok" as const },
    { name: "Booleano", ex: "verdadero / falso", tone: "accent" as const },
  ];

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Los cuatro tipos básicos de datos en programación">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Cuatro tipos de datos" />

      {types.map((t, k) => {
        const y = 52 + k * 60;
        return (
          <g key={t.name}>
            <rect x={26} y={y} width={428} height={48} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.3} />
            <Badge x={96} y={y + 24} text={t.name} tone={t.tone} w={112} />
            <text x={174} y={y + 28} fontSize={11.5} fontWeight={600} fill={TPAL.ink}>
              {`Ejemplos: ${t.ex}`}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function TypeCompareScene({ beat }: { beat: number }) {
  const id = useTecId();
  const [mode, setMode] = useState<0 | 1 | 2>(0);
  const cases = [
    { expr: "7 + 7", res: "14 (Entero)", note: "Dos números se suman aritméticamente", tone: "ok" as const },
    { expr: "«7» + «7»", res: "«77» (Texto)", note: "Dos textos se pegan uno detrás de otro", tone: "blue" as const },
    { expr: "5 + «hola»", res: "Error de tipo", note: "No se mezclan número y texto sin convertir", tone: "warn" as const },
  ][mode];

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Diferencia entre operar con enteros, textos o tipos incompatibles">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="El tipo cambia la operación" />
      <Badge x={388} y={25} text={cases.res} tone={cases.tone} w={128} />

      <rect x={28} y={52} width={424} height={182} rx={8} fill="#ffffff" stroke={cases.tone === "warn" ? TPAL.warn : TPAL.blueprint} strokeWidth={1.5} />
      <text x={240} y={108} textAnchor="middle" fontSize={22} fontWeight={700} fill={TPAL.ink}>
        {cases.expr}
      </text>
      <Badge x={240} y={160} text={`Resultado: ${cases.res}`} tone={cases.tone} w={236} />
      <text x={240} y={208} textAnchor="middle" fontSize={10.5} fill={TPAL.muted}>
        {cases.note}
      </text>

      {beat >= 1 && (
        <g>
          <ToggleChip x={28} y={254} w={132} h={28} label="7 + 7" active={mode === 0} color={TPAL.ok} ariaLabel="Probar 7 más 7" onClick={() => setMode(0)} />
          <ToggleChip x={174} y={254} w={132} h={28} label="«7» + «7»" active={mode === 1} color={TPAL.blueprint} ariaLabel="Probar texto 7 más texto 7" onClick={() => setMode(1)} />
          <ToggleChip x={320} y={254} w={132} h={28} label="5 + «hola»" active={mode === 2} color={TPAL.warn} ariaLabel="Probar 5 más hola" onClick={() => setMode(2)} />
        </g>
      )}
    </svg>
  );
}

function NamingRulesScene() {
  const id = useTecId();
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reglas para nombrar variables correctamente">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Buenos nombres de variable" />

      <rect x={24} y={54} width={210} height={218} rx={8} fill="#ffffff" stroke={TPAL.ok} strokeWidth={1.5} />
      <Badge x={129} y={80} text="Válidos y claros ✓" tone="ok" w={152} />
      <text x={129} y={128} textAnchor="middle" fontSize={12} fontWeight={700} fill={TPAL.ok}>
        edad
      </text>
      <text x={129} y={160} textAnchor="middle" fontSize={12} fontWeight={700} fill={TPAL.ok}>
        precio_total
      </text>
      <text x={129} y={192} textAnchor="middle" fontSize={12} fontWeight={700} fill={TPAL.ok}>
        nota_final
      </text>
      <text x={129} y={236} textAnchor="middle" fontSize={9.5} fill={TPAL.muted}>
        Descriptivos y con guion bajo
      </text>

      <rect x={246} y={54} width={210} height={218} rx={8} fill="#ffffff" stroke={TPAL.warn} strokeWidth={1.5} />
      <Badge x={351} y={80} text="Incorrectos ✗" tone="warn" w={152} />
      <text x={351} y={128} textAnchor="middle" fontSize={12} fontWeight={700} fill={TPAL.warn}>
        nota final (espacio)
      </text>
      <text x={351} y={160} textAnchor="middle" fontSize={12} fontWeight={700} fill={TPAL.warn}>
        si / mientras (reservada)
      </text>
      <text x={351} y={192} textAnchor="middle" fontSize={12} fontWeight={700} fill={TPAL.warn}>
        2puntos (empieza en cifra)
      </text>
      <text x={351} y={236} textAnchor="middle" fontSize={9.5} fill={TPAL.muted}>
        Provocan error de sintaxis
      </text>
    </svg>
  );
}

function VariableChallengeScene({
  state,
  solved,
  onSet,
}: {
  state: State;
  solved: boolean;
  onSet: (patch: Partial<State>) => void;
}) {
  const id = useTecId();
  const name = VAR_NAMES[state.nameIdx];
  const type = VAR_TYPES[state.typeIdx];
  const ord = STEP_ORDERS[state.orderIdx];
  const nameOk = state.nameIdx === 2;
  const typeOk = state.typeIdx === 1;
  const ordOk = state.orderIdx === 1;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: configurar nombre, tipo y orden de asignaciones para llegar a 16">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Caja de variable · meta 16" />
      <Badge x={398} y={25} text={typeOk ? `Salida: ${ord.result}` : "Error de tipo"} tone={nameOk && typeOk && ordOk ? "ok" : "warn"} w={118} />

      <rect x={24} y={48} width={432} height={164} rx={8} fill="#ffffff" stroke={solved ? TPAL.ok : TPAL.panelBorder} strokeWidth={solved ? 2 : 1.3} />
      <text x={42} y={76} fontSize={11} fontWeight={700} fill={nameOk ? TPAL.ok : TPAL.warn}>
        {`Nombre: ${name} ${nameOk ? "✓" : "✗"}`}
      </text>
      <text x={42} y={104} fontSize={11} fontWeight={700} fill={typeOk ? TPAL.ok : TPAL.warn}>
        {`Tipo de dato: ${type} ${typeOk ? "✓" : "✗"}`}
      </text>
      <text x={42} y={134} fontSize={11} fill={TPAL.ink}>
        {`Inicio: 5  →  ${ord.label}`}
      </text>
      <text x={42} y={168} fontSize={14} fontWeight={700} fill={typeOk && ordOk ? TPAL.ok : TPAL.warn}>
        {typeOk ? `Valor final: ${ord.result} (meta: 16)` : "No se puede multiplicar un dato que no es numérico"}
      </text>

      <SvgButton
        x={24}
        y={230}
        w={136}
        h={32}
        label={`nombre: ${name}`}
        aria={`Cambiar nombre de variable, actual ${name}`}
        onPress={() => onSet({ nameIdx: (state.nameIdx + 1) % VAR_NAMES.length })}
        color={nameOk ? TPAL.ok : TPAL.warn}
      />
      <SvgButton
        x={172}
        y={230}
        w={136}
        h={32}
        label={`tipo: ${type}`}
        aria={`Cambiar tipo de dato, actual ${type}`}
        onPress={() => onSet({ typeIdx: (state.typeIdx + 1) % VAR_TYPES.length })}
        color={typeOk ? TPAL.ok : TPAL.warn}
      />
      <SvgButton
        x={320}
        y={230}
        w={136}
        h={32}
        label={ordOk ? "orden: +3, ·2" : "orden: ·2, +3"}
        aria={`Cambiar orden de operaciones, actual ${ord.label}`}
        onPress={() => onSet({ orderIdx: (state.orderIdx + 1) % STEP_ORDERS.length })}
        color={ordOk ? TPAL.ok : TPAL.blueprint}
      />

      <Badge x={240} y={290} text="Objetivo: nombre válido, tipo Entero y valor final 16" tone="blue" w={354} />
    </svg>
  );
}

export default function L40VariablesTipos() {
  const [state, setState] = useNotebookState("tec2-40", INITIAL, validate);
  const result = state.checked ? checkVarProgram(state.nameIdx, state.typeIdx, state.orderIdx) : null;
  const solved = result?.ok === true;
  const set = (patch: Partial<State>) => setState((s) => ({ ...s, ...patch, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Variables y tipos de datos",
      beats: 1,
      tutor: {
        say: ["Una variable es una caja con nombre en la memoria; su tipo (entero, decimal, texto o booleano) define qué se puede hacer con ella."],
        doubts: [{ id: "bool", label: "¿Para qué sirve un booleano?", message: "Guarda condiciones que solo pueden ser verdadero o falso." }],
      },
    },
    {
      title: "Números frente a textos",
      beats: 2,
      tutor: {
        say: ["El número 7 y el texto «7» no son iguales: sumar números calcula, sumar textos los concatena."],
        doubts: [{ id: "conv", label: "¿Cómo sumo un texto «5» con un 3?", message: "Primero hay que convertir el texto «5» al número entero 5." }],
      },
    },
    {
      title: "Nombrar bien las variables",
      beats: 1,
      tutor: {
        say: ["Usa nombres claros, sin espacios ni palabras reservadas, para que cualquiera entienda tu programa."],
        doubts: [{ id: "guion", label: "¿Por qué se usa guion bajo?", message: "Porque los espacios separan palabras en el código; el guion bajo mantiene un único identificador." }],
      },
    },
    {
      title: "Configura la variable hasta 16",
      done: solved,
      tutor: {
        say: ["Elige un nombre válido, tipo Entero y el orden de asignaciones desde 5 para acabar en 16."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "contador_total, tipo Entero y orden +3 luego ·2: (5 + 3) · 2 = 16." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec2-40" title="Variables y tipos de datos" level="Tecnología; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; cajas en memoria">Variables y tipos de datos</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Cada dato que maneja un programa se guarda en una variable con un nombre y un tipo concreto.</p>
                  <Note tone="blue">Lo que va entre comillas es siempre texto, aunque contenga dígitos.</Note>
                </div>
                <div>
                  <DataTypesScene />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; cuidado con el tipo">Números frente a textos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El símbolo «+» se comporta distinto según el tipo de dato que recibe.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Pulsa los tres casos y comprueba cuándo suma, cuándo une textos y cuándo da error.</p>
                  </Reveal>
                </div>
                <div>
                  <TypeCompareScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; código legible">Nombrar bien las variables</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Un buen nombre explica qué guarda la variable sin necesidad de comentarios largos.</p>
                </div>
                <div>
                  <NamingRulesScene />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Configura la variable hasta 16</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Partiendo del valor inicial 5, elige un nombre válido, el tipo de dato adecuado y el orden de operaciones para acabar exactamente en 16.</p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <VariableChallengeScene state={state} solved={solved} onSet={set} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
