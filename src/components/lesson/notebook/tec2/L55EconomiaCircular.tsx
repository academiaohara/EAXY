"use client";

import { useState } from "react";
import { Feedback } from "../derivadas-1bach/shared";
import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, CadBackdrop, TPAL, TecDefs, ToggleChip, useTecId } from "../tec1/dibujo-tec";
import { SvgButton } from "../tec1/robot";

/** Tecnología 2.º ESO · 08 Tecnología sostenible · 3. Fabricación, reciclaje y economía circular. */

export const RATE_OPTS = ["50 %", "75 %", "85 %"] as const;
export const TOP_3R_OPTS = ["Reciclar", "Reutilizar", "Reducir"] as const;

export function checkCircularPlan(topIdx: number, rateIdx: number, ecodesign: boolean) {
  if (topIdx !== 2) {
    return { ok: false, message: "La primera prioridad en la jerarquía de residuos es Reducir: el mejor residuo es el que no se genera." };
  }
  if (rateIdx !== 1) {
    return { ok: false, message: "15 kg bien gestionados de 20 kg totales equivalen a 15 / 20 = 0,75 = 75 %." };
  }
  if (!ecodesign) {
    return { ok: false, message: "La economía circular empieza en el ecodiseño: productos duraderos, reparables y fáciles de desmontar." };
  }
  return { ok: true, message: "Conseguido: prioridad Reducir, tasa del 75 % (15/20 kg) y ecodiseño circular." };
}

type State = { topIdx: number; rateIdx: number; ecodesign: boolean; checked: boolean };
const INITIAL: State = { topIdx: 0, rateIdx: 0, ecodesign: false, checked: false };
const inIdx = (v: unknown, max: number) => typeof v === "number" && Number.isInteger(v) && v >= 0 && v < max;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    topIdx: inIdx(s.topIdx, TOP_3R_OPTS.length) ? (s.topIdx as number) : INITIAL.topIdx,
    rateIdx: inIdx(s.rateIdx, RATE_OPTS.length) ? (s.rateIdx as number) : INITIAL.rateIdx,
    ecodesign: s.ecodesign === true,
    checked: s.checked === true,
  };
};

function LinearVsCircularScene() {
  const id = useTecId();
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Comparación entre economía lineal y economía circular">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Economía lineal frente a circular" />

      <rect x={24} y={54} width={432} height={96} rx={8} fill="#ffffff" stroke={TPAL.warn} strokeWidth={1.5} />
      <Badge x={92} y={84} text="LINEAL" tone="warn" w={98} />
      <text x={156} y={88} fontSize={11.5} fontWeight={700} fill={TPAL.ink}>
        Extraer → Fabricar → Usar → Tirar (vertedero)
      </text>
      <text x={156} y={118} fontSize={10} fill={TPAL.muted}>
        Agota materias primas y acumula residuos cada ciclo
      </text>

      <rect x={24} y={168} width={432} height={106} rx={8} fill="#ffffff" stroke={TPAL.ok} strokeWidth={1.5} />
      <Badge x={92} y={202} text="CIRCULAR" tone="ok" w={98} />
      <text x={156} y={206} fontSize={11.5} fontWeight={700} fill={TPAL.ok}>
        Ecodiseño → Usar → Reparar → Reutilizar → Reciclar
      </text>
      <text x={156} y={238} fontSize={10} fill={TPAL.muted}>
        Los materiales vuelven al ciclo productivo reduciendo residuos
      </text>
    </svg>
  );
}

function Hierarchy3RScene({ beat }: { beat: number }) {
  const id = useTecId();
  const [lvl, setLvl] = useState<0 | 1 | 2>(0);
  const info = [
    { name: "1. Reducir (prioridad máxima)", ex: "Botella rellenable, evitar envases de un solo uso", tone: "ok" as const },
    { name: "2. Reutilizar", ex: "Reparar un aparato o dar segunda vida a un mueble", tone: "blue" as const },
    { name: "3. Reciclar", ex: "Separar vidrio, papel y envases para fabricar material nuevo", tone: "warn" as const },
  ][lvl];

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Jerarquía de las 3R: reducir, reutilizar y reciclar">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Jerarquía 3R de residuos" />
      <Badge x={392} y={25} text={`Nivel ${lvl + 1}`} tone={info.tone} w={98} />

      <rect x={26} y={50} width={428} height={184} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.3} />
      <text x={240} y={96} textAnchor="middle" fontSize={14} fontWeight={700} fill={TPAL.ink}>
        {info.name}
      </text>
      <Badge x={240} y={146} text={info.ex} tone={info.tone} w={374} />
      <text x={240} y={204} textAnchor="middle" fontSize={10} fill={TPAL.muted}>
        Orden de preferencia: primero evitar el residuo, luego alargar su vida, al final reciclar
      </text>

      {beat >= 1 && (
        <g>
          <ToggleChip x={28} y={254} w={132} h={28} label="1. Reducir" active={lvl === 0} color={TPAL.ok} ariaLabel="Ver Reducir" onClick={() => setLvl(0)} />
          <ToggleChip x={174} y={254} w={132} h={28} label="2. Reutilizar" active={lvl === 1} color={TPAL.blueprint} ariaLabel="Ver Reutilizar" onClick={() => setLvl(1)} />
          <ToggleChip x={320} y={254} w={132} h={28} label="3. Reciclar" active={lvl === 2} color={TPAL.warn} ariaLabel="Ver Reciclar" onClick={() => setLvl(2)} />
        </g>
      )}
    </svg>
  );
}

function EcodesignScene() {
  const id = useTecId();
  const rules = [
    "• Diseñar con tornillos en vez de pegamentos permanentes",
    "• Usar pocos tipos de material para facilitar el reciclaje",
    "• Aprovechar recortes y optimizar el despiece",
    "• Garantizar piezas de repuesto y fabricación local",
  ];

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Principios del ecodiseño industrial">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Principios del ecodiseño" />

      <rect x={26} y={52} width={428} height={224} rx={8} fill="#ffffff" stroke={TPAL.ok} strokeWidth={1.4} />
      {rules.map((r, k) => (
        <text key={r} x={46} y={96 + k * 42} fontSize={11.5} fontWeight={600} fill={TPAL.ink}>
          {r}
        </text>
      ))}
    </svg>
  );
}

function CircularChallengeScene({
  state,
  solved,
  onSet,
}: {
  state: State;
  solved: boolean;
  onSet: (patch: Partial<State>) => void;
}) {
  const id = useTecId();
  const ok1 = state.topIdx === 2;
  const ok2 = state.rateIdx === 1;
  const ok3 = state.ecodesign;
  const count = [ok1, ok2, ok3].filter(Boolean).length;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: configurar estrategia de economía circular y tasa de reciclaje">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Taller circular" />
      <Badge x={402} y={25} text={`${count}/3 correctas`} tone={count === 3 ? "ok" : "warn"} w={106} />

      <rect x={24} y={48} width={432} height={164} rx={8} fill="#ffffff" stroke={solved ? TPAL.ok : TPAL.panelBorder} strokeWidth={solved ? 2 : 1.3} />
      <text x={42} y={84} fontSize={11} fontWeight={700} fill={ok1 ? TPAL.ok : TPAL.warn}>
        {`1. Primera prioridad en 3R:  ${TOP_3R_OPTS[state.topIdx]} ${ok1 ? "✓" : "✗"}`}
      </text>
      <text x={42} y={124} fontSize={11} fontWeight={700} fill={ok2 ? TPAL.ok : TPAL.warn}>
        {`2. Tasa bien gestionada (15 de 20 kg):  ${RATE_OPTS[state.rateIdx]} ${ok2 ? "✓" : "✗"}`}
      </text>
      <text x={42} y={164} fontSize={11} fontWeight={700} fill={ok3 ? TPAL.ok : TPAL.warn}>
        {`3. Diseño circular:  ${state.ecodesign ? "Reparable y desmontable ✓" : "Pegado de usar y tirar ✗"}`}
      </text>

      <SvgButton
        x={24}
        y={230}
        w={136}
        h={32}
        label={`1.ª R: ${TOP_3R_OPTS[state.topIdx]}`}
        aria={`Cambiar primera prioridad 3R, actual ${TOP_3R_OPTS[state.topIdx]}`}
        onPress={() => onSet({ topIdx: (state.topIdx + 1) % TOP_3R_OPTS.length })}
        color={ok1 ? TPAL.ok : TPAL.blueprint}
      />
      <SvgButton
        x={172}
        y={230}
        w={136}
        h={32}
        label={`tasa: ${RATE_OPTS[state.rateIdx]}`}
        aria={`Cambiar porcentaje bien gestionado, actual ${RATE_OPTS[state.rateIdx]}`}
        onPress={() => onSet({ rateIdx: (state.rateIdx + 1) % RATE_OPTS.length })}
        color={ok2 ? TPAL.ok : TPAL.blueprint}
      />
      <SvgButton
        x={320}
        y={230}
        w={136}
        h={32}
        label={state.ecodesign ? "diseño: circular" : "diseño: lineal"}
        aria="Cambiar enfoque de diseño"
        onPress={() => onSet({ ecodesign: !state.ecodesign })}
        color={ok3 ? TPAL.ok : TPAL.warn}
      />

      <Badge x={240} y={290} text="Prioriza Reducir, calcula 15/20 = 75 % y aplica ecodiseño" tone="blue" w={364} />
    </svg>
  );
}

export default function L55EconomiaCircular() {
  const [state, setState] = useNotebookState("tec2-55", INITIAL, validate);
  const result = state.checked ? checkCircularPlan(state.topIdx, state.rateIdx, state.ecodesign) : null;
  const solved = result?.ok === true;
  const set = (patch: Partial<State>) => setState((s) => ({ ...s, ...patch, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Economía lineal y circular",
      beats: 1,
      tutor: {
        say: ["La economía circular cierra el ciclo: diseña productos duraderos para que sus materiales vuelvan a usarse."],
        doubts: [{ id: "rec", label: "¿Basta con reciclar al final?", message: "No: empieza en el diseño para reducir material y facilitar reparaciones." }],
      },
    },
    {
      title: "Jerarquía de residuos (3R)",
      beats: 2,
      tutor: {
        say: ["Reducir está por encima de reutilizar, y reutilizar por encima de reciclar."],
        doubts: [{ id: "ej", label: "¿Reparar qué R es?", message: "Reutilizar, porque alarga la vida del objeto sin fundirlo ni triturarlo." }],
      },
    },
    {
      title: "Fabricar con ecodiseño",
      beats: 1,
      tutor: {
        say: ["Uniones desmontables, pocos materiales distintos y repuestos disponibles multiplican la vida útil."],
        doubts: [{ id: "mono", label: "¿Por qué conviene usar pocos materiales?", message: "Porque separar plásticos pegados o mezclados encarece o impide el reciclaje." }],
      },
    },
    {
      title: "Cierra el círculo en el taller",
      done: solved,
      tutor: {
        say: ["Configura la prioridad 3R, la tasa de 15 kg de 20 kg y el diseño circular."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Reducir, 15 / 20 = 75 % y diseño reparable/desmontable." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec2-55" title="Reciclaje y economía circular" level="Tecnología; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; cerrar el ciclo">Economía lineal y circular</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Pasar del modelo de usar y tirar a la economía circular reduce residuos y dependencia de materias primas.</p>
                  <Note tone="blue">El residuo más fácil de gestionar es el que no se produce.</Note>
                </div>
                <div>
                  <LinearVsCircularScene />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; orden de prioridad">Jerarquía de residuos (3R)</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>No todas las acciones ambientales tienen el mismo impacto: conviene seguir la jerarquía 3R.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Pulsa los tres niveles para revisar ejemplos de cada uno.</p>
                  </Reveal>
                </div>
                <div>
                  <Hierarchy3RScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; pensar desde el plano">Fabricar con ecodiseño</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Gran parte del impacto ambiental de un producto queda decidido en la mesa de diseño.</p>
                </div>
                <div>
                  <EcodesignScene />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Cierra el círculo en el taller</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Configura las tres decisiones de gestión de residuos y ecodiseño para un proyecto sostenible.</p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <CircularChallengeScene state={state} solved={solved} onSet={set} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
