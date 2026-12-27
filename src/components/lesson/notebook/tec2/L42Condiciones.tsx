"use client";

import { useState } from "react";
import { Feedback } from "../derivadas-1bach/shared";
import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, CadBackdrop, TPAL, TecDefs, ToggleChip, useTecId } from "../tec1/dibujo-tec";
import { SvgButton } from "../tec1/robot";

/** Tecnología 2.º ESO · 06 Programación · 4. Estructuras condicionales. */

export const HEAT_CONDS = ["temp > 18", "temp < 18"] as const;
export const FAN_CONDS = ["temp > 26 y ventana_abierta", "temp > 26 y no ventana_abierta"] as const;

export function checkThermostat(heatIdx: number, fanIdx: number, oneBranch: boolean) {
  if (heatIdx !== 1) return { ok: false, message: "La calefacción debe encenderse cuando hace frío: «temp < 18»." };
  if (fanIdx !== 1) return { ok: false, message: "El aire/ventilación solo debe encenderse si «temp > 26 y no ventana_abierta»." };
  if (!oneBranch) return { ok: false, message: "En un «si … si no» solo se ejecuta una rama cada vez (1 mensaje), nunca ambas." };
  return { ok: true, message: "Conseguido: calefacción con temp < 18, ventilación con temp > 26 y ventana cerrada, y ejecución exclusiva." };
}

type State = { heatIdx: number; fanIdx: number; oneBranch: boolean; checked: boolean };
const INITIAL: State = { heatIdx: 0, fanIdx: 0, oneBranch: false, checked: false };
const inIdx = (v: unknown, max: number) => typeof v === "number" && Number.isInteger(v) && v >= 0 && v < max;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    heatIdx: inIdx(s.heatIdx, HEAT_CONDS.length) ? (s.heatIdx as number) : INITIAL.heatIdx,
    fanIdx: inIdx(s.fanIdx, FAN_CONDS.length) ? (s.fanIdx as number) : INITIAL.fanIdx,
    oneBranch: s.oneBranch === true,
    checked: s.checked === true,
  };
};

function IfElseTreeScene() {
  const id = useTecId();
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Diagrama de una estructura condicional si entonces si no">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Estructura si … si no" />

      <rect x={24} y={50} width={432} height={226} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.3} />
      <polygon points="240,68 320,112 240,156 160,112" fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={1.8} />
      <text x={240} y={116} textAnchor="middle" fontSize={12} fontWeight={700} fill={TPAL.ink}>
        ¿nota ≥ 5?
      </text>

      {/* Rama Sí */}
      <polyline points="160,112 108,112 108,176" fill="none" stroke={TPAL.ok} strokeWidth={2} />
      <text x={128} y={104} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.ok}>
        SÍ
      </text>
      <rect x={44} y={178} width={128} height={44} rx={6} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={1.6} />
      <text x={108} y={204} textAnchor="middle" fontSize={11} fontWeight={700} fill={TPAL.ok}>
        «Aprobado»
      </text>

      {/* Rama No */}
      <polyline points="320,112 372,112 372,176" fill="none" stroke={TPAL.warn} strokeWidth={2} />
      <text x={352} y={104} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.warn}>
        NO
      </text>
      <rect x={308} y={178} width={128} height={44} rx={6} fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={1.6} />
      <text x={372} y={204} textAnchor="middle" fontSize={11} fontWeight={700} fill={TPAL.warn}>
        «Suspenso»
      </text>

      <text x={240} y={254} textAnchor="middle" fontSize={10.5} fill={TPAL.muted}>
        Solo se ejecuta una de las dos ramas: nunca ambas a la vez
      </text>
    </svg>
  );
}

function WeatherBranchScene({ beat }: { beat: number }) {
  const id = useTecId();
  const [hot, setHot] = useState(true);
  const [rain, setRain] = useState(false);
  const action = rain ? "Coger paraguas" : hot ? "Ir a la piscina" : "Ponerse chaqueta";

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Simulador interactivo de condiciones combinadas de clima">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Condiciones combinadas" />
      <Badge x={388} y={25} text={action} tone={rain ? "warn" : hot ? "ok" : "blue"} w={132} />

      <rect x={26} y={50} width={428} height={184} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.3} />
      <text x={44} y={84} fontSize={11.5} fontWeight={700} fill={TPAL.ink}>
        {`Variables:  temp > 25 = ${hot ? "verdadero" : "falso"}  ·  lluvia = ${rain ? "verdadero" : "falso"}`}
      </text>

      <rect x={44} y={104} width={392} height={32} rx={6} fill={rain ? TPAL.warnSoft : "#f8fafc"} stroke={rain ? TPAL.warn : TPAL.panelBorder} />
      <text x={58} y={124} fontSize={10.5} fontWeight={rain ? 700 : 400} fill={rain ? TPAL.warn : TPAL.muted}>
        si lluvia → Coger paraguas
      </text>

      <rect x={44} y={144} width={392} height={32} rx={6} fill={!rain && hot ? TPAL.okSoft : "#f8fafc"} stroke={!rain && hot ? TPAL.ok : TPAL.panelBorder} />
      <text x={58} y={164} fontSize={10.5} fontWeight={!rain && hot ? 700 : 400} fill={!rain && hot ? TPAL.ok : TPAL.muted}>
        si no, si temp &gt; 25 y no lluvia → Ir a la piscina
      </text>

      <rect x={44} y={184} width={392} height={32} rx={6} fill={!rain && !hot ? TPAL.blueprintSoft : "#f8fafc"} stroke={!rain && !hot ? TPAL.blueprint : TPAL.panelBorder} />
      <text x={58} y={204} fontSize={10.5} fontWeight={!rain && !hot ? 700 : 400} fill={!rain && !hot ? TPAL.blueprintDark : TPAL.muted}>
        si no → Ponerse chaqueta
      </text>

      {beat >= 1 && (
        <g>
          <ToggleChip x={54} y={254} w={172} h={28} label={hot ? "temp > 25: SÍ" : "temp > 25: NO"} active={hot} color={TPAL.ok} ariaLabel="Alternar calor" onClick={() => setHot((v) => !v)} />
          <ToggleChip x={254} y={254} w={172} h={28} label={rain ? "lluvia: SÍ" : "lluvia: NO"} active={rain} color={TPAL.warn} ariaLabel="Alternar lluvia" onClick={() => setRain((v) => !v)} />
        </g>
      )}
    </svg>
  );
}

function ChainedGradesScene() {
  const id = useTecId();
  const rows = [
    { cond: "nota < 5", res: "Suspenso", tone: "warn" as const },
    { cond: "nota < 7", res: "Aprobado", tone: "blue" as const },
    { cond: "nota < 9", res: "Notable", tone: "ok" as const },
    { cond: "si no", res: "Sobresaliente", tone: "accent" as const },
  ];

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Condicionales encadenados para clasificar notas de 0 a 10">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Condicionales encadenados" />

      {rows.map((r, k) => {
        const y = 52 + k * 58;
        return (
          <g key={r.res}>
            <rect x={28} y={y} width={424} height={46} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.3} />
            <text x={52} y={y + 27} fontSize={11.5} fontWeight={700} fill={TPAL.ink}>
              {k === 0 ? `si ${r.cond}` : k === 3 ? "si no" : `si no, si ${r.cond}`}
            </text>
            <Badge x={356} y={y + 23} text={r.res} tone={r.tone} w={132} />
          </g>
        );
      })}
    </svg>
  );
}

function ThermostatChallengeScene({
  state,
  solved,
  onSet,
}: {
  state: State;
  solved: boolean;
  onSet: (patch: Partial<State>) => void;
}) {
  const id = useTecId();
  const ok1 = state.heatIdx === 1;
  const ok2 = state.fanIdx === 1;
  const ok3 = state.oneBranch;
  const count = [ok1, ok2, ok3].filter(Boolean).length;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: programar las reglas condicionales de un termostato inteligente">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Termostato condicional" />
      <Badge x={402} y={25} text={`${count}/3 reglas`} tone={count === 3 ? "ok" : "warn"} w={106} />

      <rect x={24} y={48} width={432} height={164} rx={8} fill="#ffffff" stroke={solved ? TPAL.ok : TPAL.panelBorder} strokeWidth={solved ? 2 : 1.3} />
      <text x={42} y={82} fontSize={11} fontWeight={700} fill={ok1 ? TPAL.ok : TPAL.warn}>
        {`1. Calefacción ON si:  ${HEAT_CONDS[state.heatIdx]} ${ok1 ? "✓" : "✗"}`}
      </text>
      <text x={42} y={122} fontSize={11} fontWeight={700} fill={ok2 ? TPAL.ok : TPAL.warn}>
        {`2. Ventilación ON si:  ${FAN_CONDS[state.fanIdx]} ${ok2 ? "✓" : "✗"}`}
      </text>
      <text x={42} y={162} fontSize={11} fontWeight={700} fill={ok3 ? TPAL.ok : TPAL.warn}>
        {`3. En «si … si no» salen:  ${state.oneBranch ? "1 rama (exclusiva) ✓" : "2 ramas a la vez ✗"}`}
      </text>

      <SvgButton
        x={24}
        y={230}
        w={136}
        h={32}
        label={`calor: ${HEAT_CONDS[state.heatIdx]}`}
        aria={`Cambiar condición de calefacción, actual ${HEAT_CONDS[state.heatIdx]}`}
        onPress={() => onSet({ heatIdx: (state.heatIdx + 1) % HEAT_CONDS.length })}
        color={ok1 ? TPAL.ok : TPAL.warn}
      />
      <SvgButton
        x={172}
        y={230}
        w={136}
        h={32}
        label={ok2 ? "aire: no ventana" : "aire: ventana sí"}
        aria="Cambiar condición de ventilación"
        onPress={() => onSet({ fanIdx: (state.fanIdx + 1) % FAN_CONDS.length })}
        color={ok2 ? TPAL.ok : TPAL.warn}
      />
      <SvgButton
        x={320}
        y={230}
        w={136}
        h={32}
        label={state.oneBranch ? "ramas: solo 1" : "ramas: las 2"}
        aria="Cambiar número de ramas ejecutadas en si-si no"
        onPress={() => onSet({ oneBranch: !state.oneBranch })}
        color={ok3 ? TPAL.ok : TPAL.blueprint}
      />

      <Badge x={240} y={290} text="Calienta bajo 18 °C, ventila > 26 °C con ventana cerrada" tone="blue" w={366} />
    </svg>
  );
}

export default function L42Condiciones() {
  const [state, setState] = useNotebookState("tec2-42", INITIAL, validate);
  const result = state.checked ? checkThermostat(state.heatIdx, state.fanIdx, state.oneBranch) : null;
  const solved = result?.ok === true;
  const set = (patch: Partial<State>) => setState((s) => ({ ...s, ...patch, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Decidir según una condición",
      beats: 1,
      tutor: {
        say: ["Un condicional evalúa una expresión booleana y ejecuta un bloque distinto si es verdadera o falsa."],
        doubts: [{ id: "dos", label: "¿Pueden ejecutarse ambas ramas?", message: "No: en un «si … si no» siempre se toma exactamente una rama." }],
      },
    },
    {
      title: "Condiciones combinadas",
      beats: 2,
      tutor: {
        say: ["Puedes combinar varias variables con «y», «o» y «no» para controlar decisiones más ricas."],
        doubts: [{ id: "orden", label: "¿Importa el orden de los «si no, si»?", message: "Sí: el programa entra en la primera condición verdadera que encuentra." }],
      },
    },
    {
      title: "Varias ramas encadenadas",
      beats: 1,
      tutor: {
        say: ["Cuando hay más de dos casos (como las calificaciones), encadenamos varios «si no, si»."],
        doubts: [{ id: "ult", label: "¿Para qué sirve el último «si no»?", message: "Captura el caso restante sin necesidad de repetir otra comparación." }],
      },
    },
    {
      title: "Programa el termostato",
      done: solved,
      tutor: {
        say: ["Configura las condiciones del termostato y confirma cuántas ramas ejecuta un «si … si no»."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Calefacción con temp < 18, ventilación con «no ventana_abierta» y solo 1 rama." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec2-42" title="Estructuras condicionales" level="Tecnología; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; bifurcar caminos">Decidir según una condición</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Las estructuras condicionales permiten que un programa reaccione de forma distinta según los datos de entrada.</p>
                  <Note tone="blue">Una condición siempre da verdadero o falso.</Note>
                </div>
                <div>
                  <IfElseTreeScene />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; y, o, no">Condiciones combinadas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Al combinar temperatura y lluvia decidimos qué acción ejecutar en cada momento.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Cambia los valores de temperatura y lluvia y observa qué rama se ilumina.</p>
                  </Reveal>
                </div>
                <div>
                  <WeatherBranchScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; más de dos casos">Varias ramas encadenadas</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Para clasificar una nota en cuatro tramos usamos condicionales encadenados en orden creciente.</p>
                </div>
                <div>
                  <ChainedGradesScene />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Programa el termostato</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Configura las reglas condicionales del termostato para calefacción, ventilación eficiente y comportamiento de «si … si no».</p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <ThermostatChallengeScene state={state} solved={solved} onSet={set} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
