"use client";

import { useState } from "react";
import { Feedback } from "../derivadas-1bach/shared";
import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, CadBackdrop, TPAL, TecDefs, ToggleChip, useTecId } from "../tec1/dibujo-tec";
import { SvgButton } from "../tec1/robot";

/** Tecnología 2.º ESO · 06 Programación · 3. Operadores aritméticos, de comparación y lógicos. */

export const MOD_OPTS = [3, 5, 6] as const;
export const LOGIC_OPTS = ["(a < 5) y (b < 5)", "(a > 5) y (b < 5)", "no (a > b)"] as const;

export function checkOperatorsBench(modIdx: number, logicIdx: number, assignArrow: boolean) {
  if (MOD_OPTS[modIdx] !== 5) {
    return { ok: false, message: `29 = 4 · 6 + 5: el resto 29 % 6 es 5, no ${MOD_OPTS[modIdx]}.` };
  }
  if (logicIdx !== 1) {
    return { ok: false, message: "Con a = 8 y b = 3, solo «(a > 5) y (b < 5)» es verdadera porque se cumplen ambas partes." };
  }
  if (!assignArrow) {
    return { ok: false, message: "En pseudocódigo «←» asigna un valor a la variable y «=» compara dos valores." };
  }
  return { ok: true, message: "Conseguido: 29 % 6 = 5, «(a > 5) y (b < 5)» es verdadera y «←» asigna." };
}

type State = { modIdx: number; logicIdx: number; assignArrow: boolean; checked: boolean };
const INITIAL: State = { modIdx: 0, logicIdx: 0, assignArrow: false, checked: false };
const inIdx = (v: unknown, max: number) => typeof v === "number" && Number.isInteger(v) && v >= 0 && v < max;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    modIdx: inIdx(s.modIdx, MOD_OPTS.length) ? (s.modIdx as number) : INITIAL.modIdx,
    logicIdx: inIdx(s.logicIdx, LOGIC_OPTS.length) ? (s.logicIdx as number) : INITIAL.logicIdx,
    assignArrow: s.assignArrow === true,
    checked: s.checked === true,
  };
};

function OperatorFamiliesScene() {
  const id = useTecId();
  const fams = [
    { name: "Aritméticos", ops: "+   −   ·   /   %", res: "Devuelven un número", tone: "blue" as const },
    { name: "Comparación", ops: ">   <   =   ≠   ≥", res: "Devuelven verdadero / falso", tone: "ok" as const },
    { name: "Lógicos", ops: "y     o     no", res: "Combinan condiciones", tone: "warn" as const },
  ];

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Las tres familias de operadores: aritméticos, de comparación y lógicos">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Tres familias de operadores" />

      {fams.map((f, k) => {
        const y = 52 + k * 82;
        return (
          <g key={f.name}>
            <rect x={26} y={y} width={428} height={66} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.3} />
            <Badge x={92} y={y + 33} text={f.name} tone={f.tone} w={108} />
            <text x={164} y={y + 27} fontSize={12.5} fontWeight={700} fill={TPAL.ink}>
              {f.ops}
            </text>
            <text x={164} y={y + 49} fontSize={10} fill={TPAL.muted}>
              {f.res}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function PriorityScene({ beat }: { beat: number }) {
  const id = useTecId();
  const [parens, setParens] = useState(false);

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Prioridad de operadores con y sin paréntesis">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Prioridad de operadores" />
      <Badge x={392} y={25} text={parens ? "Resultado = 20" : "Resultado = 14"} tone={parens ? "warn" : "ok"} w={122} />

      <rect x={28} y={52} width={424} height={182} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.3} />
      <text x={240} y={108} textAnchor="middle" fontSize={22} fontWeight={700} fill={TPAL.ink}>
        {parens ? "(2 + 3) · 4" : "2 + 3 · 4"}
      </text>
      <Badge x={240} y={158} text={parens ? "Primero paréntesis: 5 · 4 = 20" : "Primero producto: 2 + 12 = 14"} tone={parens ? "warn" : "ok"} w={252} />
      <text x={240} y={208} textAnchor="middle" fontSize={10.5} fill={TPAL.muted}>
        Orden: 1.º paréntesis → 2.º multiplicación y división → 3.º suma y resta
      </text>

      {beat >= 1 && (
        <ToggleChip
          x={124}
          y={254}
          w={232}
          h={28}
          label={parens ? "Quitar paréntesis" : "Añadir paréntesis (2 + 3)"}
          active={parens}
          color={TPAL.warn}
          ariaLabel="Alternar paréntesis en la expresión"
          onClick={() => setParens((v) => !v)}
        />
      )}
    </svg>
  );
}

function ModuloUsesScene() {
  const id = useTecId();
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Usos prácticos del operador resto módulo">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="El operador resto (%)" />

      <rect x={28} y={52} width={424} height={224} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.3} />
      <Badge x={138} y={96} text="17 % 5 = 2" tone="blue" w={156} />
      <text x={232} y={100} fontSize={11} fill={TPAL.ink}>
        17 = 3 · 5 + 2 (sobran 2)
      </text>

      <Badge x={138} y={158} text="n % 2 = 0" tone="ok" w={156} />
      <text x={232} y={162} fontSize={11} fill={TPAL.ink}>
        Comprueba si n es par
      </text>

      <Badge x={138} y={220} text="n % 10" tone="warn" w={156} />
      <text x={232} y={224} fontSize={11} fill={TPAL.ink}>
        Saca la última cifra de n
      </text>
    </svg>
  );
}

function OperatorsChallengeScene({
  state,
  solved,
  onSet,
}: {
  state: State;
  solved: boolean;
  onSet: (patch: Partial<State>) => void;
}) {
  const id = useTecId();
  const ok1 = MOD_OPTS[state.modIdx] === 5;
  const ok2 = state.logicIdx === 1;
  const ok3 = state.assignArrow;
  const count = [ok1, ok2, ok3].filter(Boolean).length;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: evaluar resto, expresión lógica con a igual a 8 y b igual a 3 y símbolo de asignación">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Evaluador · a = 8, b = 3" />
      <Badge x={402} y={25} text={`${count}/3 pilotos`} tone={count === 3 ? "ok" : "warn"} w={106} />

      <rect x={24} y={48} width={432} height={164} rx={8} fill="#ffffff" stroke={solved ? TPAL.ok : TPAL.panelBorder} strokeWidth={solved ? 2 : 1.3} />
      <text x={42} y={84} fontSize={11.5} fontWeight={700} fill={ok1 ? TPAL.ok : TPAL.warn}>
        {`1. Resto 29 % 6  =  ${MOD_OPTS[state.modIdx]} ${ok1 ? "✓" : "✗"}`}
      </text>
      <text x={42} y={124} fontSize={11.5} fontWeight={700} fill={ok2 ? TPAL.ok : TPAL.warn}>
        {`2. Verdadera:  ${LOGIC_OPTS[state.logicIdx]} ${ok2 ? "✓" : "✗"}`}
      </text>
      <text x={42} y={164} fontSize={11.5} fontWeight={700} fill={ok3 ? TPAL.ok : TPAL.warn}>
        {`3. Asignar 5 a x:  ${state.assignArrow ? "x ← 5 ✓" : "x = 5 (compara) ✗"}`}
      </text>

      <SvgButton
        x={24}
        y={230}
        w={136}
        h={32}
        label={`29 % 6 = ${MOD_OPTS[state.modIdx]}`}
        aria={`Cambiar resultado de 29 módulo 6, actual ${MOD_OPTS[state.modIdx]}`}
        onPress={() => onSet({ modIdx: (state.modIdx + 1) % MOD_OPTS.length })}
        color={ok1 ? TPAL.ok : TPAL.blueprint}
      />
      <SvgButton
        x={172}
        y={230}
        w={136}
        h={32}
        label={`lógica: #${state.logicIdx + 1}`}
        aria={`Cambiar expresión lógica, actual ${LOGIC_OPTS[state.logicIdx]}`}
        onPress={() => onSet({ logicIdx: (state.logicIdx + 1) % LOGIC_OPTS.length })}
        color={ok2 ? TPAL.ok : TPAL.blueprint}
      />
      <SvgButton
        x={320}
        y={230}
        w={136}
        h={32}
        label={state.assignArrow ? "asignar: x ← 5" : "asignar: x = 5"}
        aria="Cambiar entre asignación con flecha y comparación con igual"
        onPress={() => onSet({ assignArrow: !state.assignArrow })}
        color={ok3 ? TPAL.ok : TPAL.warn}
      />

      <Badge x={240} y={290} text="Enciende los 3 pilotos en verde con a = 8 y b = 3" tone="blue" w={336} />
    </svg>
  );
}

export default function L41Operadores() {
  const [state, setState] = useNotebookState("tec2-41", INITIAL, validate);
  const result = state.checked ? checkOperatorsBench(state.modIdx, state.logicIdx, state.assignArrow) : null;
  const solved = result?.ok === true;
  const set = (patch: Partial<State>) => setState((s) => ({ ...s, ...patch, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Tres familias de operadores",
      beats: 1,
      tutor: {
        say: ["Los operadores aritméticos calculan números, los de comparación dan verdadero/falso y los lógicos combinan condiciones."],
        doubts: [{ id: "y", label: "¿Cuándo es verdadero «A y B»?", message: "Solo cuando se cumplen A y B al mismo tiempo." }],
      },
    },
    {
      title: "Prioridad y paréntesis",
      beats: 2,
      tutor: {
        say: ["Igual que en Matemáticas, el producto se hace antes que la suma salvo que pongas paréntesis."],
        doubts: [{ id: "duda", label: "¿Conviene poner paréntesis si dudo?", message: "Sí: hacen el código más claro y evitan errores." }],
      },
    },
    {
      title: "El operador resto (%)",
      beats: 1,
      tutor: {
        say: ["El módulo (%) devuelve lo que sobra al dividir dos enteros. Es clave para saber si un número es par o múltiplo."],
        doubts: [{ id: "par", label: "¿Cómo sé si n es impar?", message: "Cuando n % 2 ≠ 0 (el resto es 1)." }],
      },
    },
    {
      title: "Enciende el evaluador",
      done: solved,
      tutor: {
        say: ["Ajusta el resto de 29 % 6, elige la expresión lógica verdadera para a = 8, b = 3 y marca la asignación correcta."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "29 % 6 = 5, «(a > 5) y (b < 5)» es verdadera y «x ← 5» asigna." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec2-41" title="Operadores aritméticos, de comparación y lógicos" level="Tecnología; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; herramientas de cálculo">Tres familias de operadores</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Para transformar datos y tomar decisiones combinamos operadores aritméticos, de comparación y lógicos.</p>
                  <Note tone="blue">No confundas asignar (←) con comparar (=).</Note>
                </div>
                <div>
                  <OperatorFamiliesScene />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; orden de evaluación">Prioridad y paréntesis</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El ordenador sigue siempre la jerarquía de operaciones.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Pulsa el botón para añadir paréntesis a 2 + 3 · 4 y comprobar cómo cambia el resultado.</p>
                  </Reveal>
                </div>
                <div>
                  <PriorityScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; resto entero">El operador resto (%)</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>El resto de una división entera aparece constantemente en juegos, relojes y comprobaciones de divisibilidad.</p>
                </div>
                <div>
                  <ModuloUsesScene />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Enciende el evaluador</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Con a = 8 y b = 3, configura las tres expresiones del banco hasta encender todos los pilotos en verde.</p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <OperatorsChallengeScene state={state} solved={solved} onSet={set} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
