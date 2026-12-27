"use client";

import { useState } from "react";
import { Feedback } from "../derivadas-1bach/shared";
import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, CadBackdrop, TPAL, TecDefs, ToggleChip, useTecId } from "../tec1/dibujo-tec";
import { SvgButton } from "../tec1/robot";

/** Tecnología 2.º ESO · 03 Materiales y fabricación · 6. Técnicas de corte, unión y acabado. */

export function checkWorkshopPlan(prepOk: boolean, cutOk: boolean, jointOk: boolean, finishOk: boolean) {
  if (!prepOk) return { ok: false, message: "Nunca cortes sin marcar la línea y sujetar bien la pieza." };
  if (!cutOk) return { ok: false, message: "Las tijeras no cortan madera: elige serrucho o sierra de arco." };
  if (!jointOk) return { ok: false, message: "La cola crea una unión fija; para una estantería reparable usa tornillos." };
  if (!finishOk) return { ok: false, message: "Falta el acabado (lija y barniz) para proteger la madera y evitar astillas." };
  return { ok: true, message: "Conseguido: marcar y sujetar, serrucho, tornillos desmontables y acabado con lija y barniz." };
}

type State = { prepOk: boolean; cutOk: boolean; jointOk: boolean; finishOk: boolean; checked: boolean };
const INITIAL: State = { prepOk: false, cutOk: false, jointOk: false, finishOk: false, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    prepOk: s.prepOk === true,
    cutOk: s.cutOk === true,
    jointOk: s.jointOk === true,
    finishOk: s.finishOk === true,
    checked: s.checked === true,
  };
};

function PhasesScene() {
  const id = useTecId();
  const steps = [
    { name: "1. Marcar y sujetar", desc: "lápiz, escuadra y sargento", color: TPAL.blueprint },
    { name: "2. Corte y conformado", desc: "serrar, limar, taladrar", color: TPAL.copperMid },
    { name: "3. Unión", desc: "tornillos, cola, remaches", color: TPAL.accent },
    { name: "4. Acabado", desc: "lijar, pintar, barnizar", color: TPAL.ok },
  ] as const;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cuatro pasos en orden de fabricación en el taller">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Orden de trabajo en el taller" />
      {steps.map((s, k) => {
        const y = 48 + k * 62;
        return (
          <g key={s.name}>
            <rect x={28} y={y} width={424} height={50} rx={8} fill="#ffffff" stroke={s.color} strokeWidth={1.3} />
            <Badge x={118} y={y + 25} text={s.name} tone={k === 0 ? "blue" : k === 1 ? "warn" : k === 2 ? "accent" : "ok"} w={152} />
            <text x={212} y={y + 29} fontSize={11} fill={TPAL.ink}>
              {s.desc}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function JointsScene({ beat }: { beat: number }) {
  const id = useTecId();
  const [repair, setRepair] = useState(false);

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Uniones desmontables frente a uniones fijas">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Uniones fijas vs desmontables" />

      <rect x={28} y={54} width={202} height={192} rx={8} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={1.4} />
      <Badge x={129} y={76} text="DESMONTABLE" tone="ok" w={118} />
      <rect x={68} y={118} width={repair ? 48 : 60} height={42} rx={4} fill={TPAL.woodLight} stroke={TPAL.woodStroke} strokeWidth={1.4} />
      <rect x={repair ? 142 : 128} y={118} width={repair ? 48 : 60} height={42} rx={4} fill={TPAL.woodLight} stroke={TPAL.woodStroke} strokeWidth={1.4} />
      <text x={129} y={192} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.ok}>
        {repair ? "se separa sin daño ✓" : "tornillos · tuercas · bridas"}
      </text>
      <text x={129} y={214} textAnchor="middle" fontSize={9.5} fill={TPAL.muted}>
        fácil de reparar
      </text>

      <rect x={250} y={54} width={202} height={192} rx={8} fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={1.4} />
      <Badge x={351} y={76} text="FIJA" tone="warn" w={86} />
      <rect x={290} y={118} width={60} height={42} rx={4} fill={TPAL.woodLight} stroke={TPAL.woodStroke} strokeWidth={1.4} />
      <rect x={350} y={118} width={60} height={42} rx={4} fill={TPAL.woodLight} stroke={TPAL.woodStroke} strokeWidth={1.4} />
      {repair && <line x1={350} x2={350} y1={108} y2={170} stroke={TPAL.warn} strokeWidth={3} strokeDasharray="4 2" />}
      <text x={351} y={192} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.warn}>
        {repair ? "se rompe al separar ✗" : "cola · remache · soldadura"}
      </text>
      <text x={351} y={214} textAnchor="middle" fontSize={9.5} fill={TPAL.muted}>
        unión permanente
      </text>

      {beat >= 1 && (
        <ToggleChip
          x={134}
          y={266}
          w={212}
          h={26}
          label="Desmontar para reparar"
          active={repair}
          color={TPAL.blueprint}
          ariaLabel="Desmontar para reparar"
          onClick={() => setRepair((v) => !v)}
        />
      )}
    </svg>
  );
}

function ToolsTableScene() {
  const id = useTecId();
  const rows = [
    { phase: "Corte", tools: "serrucho · sierra de arco · cúter", tone: "blue" as const },
    { phase: "Unión", tools: "tornillos · cola blanca · remaches", tone: "accent" as const },
    { phase: "Acabado", tools: "lija · lima · barniz · pintura", tone: "ok" as const },
  ];
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Herramientas habituales de corte, unión y acabado">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Herramientas por fase" />
      {rows.map((r, k) => {
        const y = 62 + k * 74;
        return (
          <g key={r.phase}>
            <rect x={28} y={y} width={424} height={58} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.3} />
            <Badge x={98} y={y + 29} text={r.phase} tone={r.tone} w={106} />
            <text x={172} y={y + 33} fontSize={11.5} fill={TPAL.ink}>
              {r.tools}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function WorkshopChallengeScene({
  state,
  solved,
  onSet,
}: {
  state: State;
  solved: boolean;
  onSet: (patch: Partial<State>) => void;
}) {
  const id = useTecId();
  const steps = [
    { label: "1. Preparar", val: state.prepOk, text: state.prepOk ? "marcar y sujetar" : "cortar directo" },
    { label: "2. Cortar", val: state.cutOk, text: state.cutOk ? "serrucho" : "tijeras" },
    { label: "3. Unir", val: state.jointOk, text: state.jointOk ? "tornillos" : "cola fija" },
    { label: "4. Acabar", val: state.finishOk, text: state.finishOk ? "lija y barniz" : "ninguno" },
  ];
  const okCount = steps.filter((s) => s.val).length;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: elegir el proceso correcto para fabricar una estantería reparable">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Hoja de proceso · estantería" />

      <Badge x={392} y={25} text={`${okCount} / 4 pasos ok`} tone={solved ? "ok" : okCount === 4 ? "blue" : "warn"} w={116} />

      {/* Línea visual de proceso */}
      <rect x={28} y={48} width={424} height={158} rx={8} fill="#ffffff" stroke={solved ? TPAL.ok : TPAL.panelBorder} strokeWidth={solved ? 2 : 1.2} />
      {steps.map((s, k) => {
        const x = 44 + k * 100;
        return (
          <g key={s.label}>
            <rect x={x} y={84} width={88} height={82} rx={8} fill={s.val ? TPAL.okSoft : TPAL.warnSoft} stroke={s.val ? TPAL.ok : TPAL.warn} strokeWidth={1.5} />
            <text x={x + 44} y={108} textAnchor="middle" fontSize={9.5} fontWeight={700} fill={s.val ? TPAL.ok : TPAL.warn}>
              {s.label}
            </text>
            <text x={x + 44} y={134} textAnchor="middle" fontSize={9.5} fontWeight={600} fill={TPAL.ink}>
              {s.text}
            </text>
            <text x={x + 44} y={154} textAnchor="middle" fontSize={11} fontWeight={700} fill={s.val ? TPAL.ok : TPAL.warn}>
              {s.val ? "✓" : "✗"}
            </text>
          </g>
        );
      })}
      <text x={240} y={190} textAnchor="middle" fontSize={10} fill={TPAL.muted}>
        6 uniones × 4 tornillos = 24 tornillos desmontables
      </text>

      {/* 4 botones 2×2 */}
      <SvgButton x={28} y={228} w={204} h={30} label={`inicio: ${state.prepOk ? "marcar y sujetar" : "cortar directo"}`} aria={`inicio: ${state.prepOk ? "marcar y sujetar" : "cortar directo"}`} onPress={() => onSet({ prepOk: !state.prepOk })} color={state.prepOk ? TPAL.ok : TPAL.warn} />
      <SvgButton x={248} y={228} w={204} h={30} label={`corte: ${state.cutOk ? "serrucho" : "tijeras"}`} aria={`corte: ${state.cutOk ? "serrucho" : "tijeras"}`} onPress={() => onSet({ cutOk: !state.cutOk })} color={state.cutOk ? TPAL.ok : TPAL.warn} />
      <SvgButton x={28} y={268} w={204} h={30} label={`unión: ${state.jointOk ? "tornillos" : "cola fija"}`} aria={`unión: ${state.jointOk ? "tornillos" : "cola fija"}`} onPress={() => onSet({ jointOk: !state.jointOk })} color={state.jointOk ? TPAL.ok : TPAL.warn} />
      <SvgButton x={248} y={268} w={204} h={30} label={`acabado: ${state.finishOk ? "lija y barniz" : "ninguno"}`} aria={`acabado: ${state.finishOk ? "lija y barniz" : "ninguno"}`} onPress={() => onSet({ finishOk: !state.finishOk })} color={state.finishOk ? TPAL.ok : TPAL.warn} />
    </svg>
  );
}

export default function L19CorteUnionAcabado() {
  const [state, setState] = useNotebookState("tec2-19", INITIAL, validate);
  const result = state.checked ? checkWorkshopPlan(state.prepOk, state.cutOk, state.jointOk, state.finishOk) : null;
  const solved = result?.ok === true;
  const set = (patch: Partial<State>) => setState((s) => ({ ...s, ...patch, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Tres fases de la fabricación",
      beats: 1,
      tutor: {
        say: ["El orden en taller evita errores: marcar y sujetar, cortar, unir y acabar."],
        doubts: [{ id: "sujetar", label: "¿Por qué sujetar siempre?", message: "Con sargentos o tornillo de banco la pieza no se mueve y el corte es limpio y seguro." }],
      },
    },
    {
      title: "Uniones fijas y desmontables",
      beats: 2,
      tutor: {
        say: ["Usa uniones desmontables (tornillos) cuando el objeto deba poder repararse o sustituir piezas."],
        doubts: [{ id: "remache", label: "¿Un remache es fijo?", message: "Sí: para quitarlo hay que taladrarlo y destruirlo." }],
      },
    },
    {
      title: "Herramientas por fase",
      beats: 1,
      tutor: {
        say: ["Cada herramienta se elige según el material y la fase de trabajo."],
        doubts: [{ id: "lija", label: "¿Antes o después de barnizar?", message: "Primero lijar en la dirección de la veta y después aplicar barniz o pintura." }],
      },
    },
    {
      title: "Planifica la estantería reparable",
      done: solved,
      tutor: {
        say: ["Elige el procedimiento, herramienta, unión desmontable y acabado adecuados."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Marcar y sujetar, serrucho, tornillos y lija con barniz." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec2-19" title="Técnicas de corte, unión y acabado" level="Tecnología; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; orden de taller">Tres fases de la fabricación</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Marcar, sujetar, cortar, unir y acabar: seguir el orden correcto garantiza precisión y seguridad.</p>
                </div>
                <div>
                  <PhasesScene />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; reparar o fijar">Uniones fijas y desmontables</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Los tornillos permiten desmontar y reparar. La cola, los remaches y la soldadura son uniones fijas.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Pulsa «Desmontar para reparar» para comparar ambas opciones.</p>
                  </Reveal>
                </div>
                <div>
                  <JointsScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; qué usar">Herramientas por fase</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Usar cada herramienta solo para su material y fase evita accidentes y mejora el acabado.</p>
                  <Note tone="blue">Lija siempre siguiendo la veta antes de barnizar.</Note>
                </div>
                <div>
                  <ToolsTableScene />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Planifica la estantería reparable</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Configura la hoja de proceso para fabricar una estantería de madera segura, duradera y fácil de desmontar para repararla.</p>
                <p className="nb-caption">Pulsa los cuatro botones de la hoja de proceso.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <WorkshopChallengeScene state={state} solved={solved} onSet={set} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
