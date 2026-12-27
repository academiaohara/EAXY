"use client";

import { useState } from "react";
import { Feedback } from "../derivadas-1bach/shared";
import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, CadBackdrop, TPAL, TecDefs, ToggleChip, useTecId } from "../tec1/dibujo-tec";
import { SvgButton } from "../tec1/robot";

/** Tecnología 2.º ESO · 08 Tecnología sostenible · 1. Ciclo de vida y su impacto. */

export const LIFE_YEARS = [2, 4, 6] as const;
export const annualCo2 = (yearsIdx: number) => 60 / LIFE_YEARS[yearsIdx];

export function checkLifecyclePlan(yearsIdx: number, repairFirst: boolean, cleanPoint: boolean) {
  const co2 = annualCo2(yearsIdx);
  if (co2 > 15) {
    return { ok: false, message: `Usándolo solo ${LIFE_YEARS[yearsIdx]} años salen ${co2} kg CO₂/año (> 15): alarga su vida útil al menos a 4 años.` };
  }
  if (!repairFirst) {
    return { ok: false, message: "Como el mayor impacto del móvil está en su fabricación, reparar y alargar su vida reduce mucho más que cambiarlo." };
  }
  if (!cleanPoint) {
    return { ok: false, message: "Al final de su vida útil, el aparato debe ir al punto limpio para recuperar materiales y evitar contaminación." };
  }
  return { ok: true, message: `Conseguido: vida útil de ${LIFE_YEARS[yearsIdx]} años (${co2} kg CO₂/año), reparación prioritaria y punto limpio.` };
}

type State = { yearsIdx: number; repairFirst: boolean; cleanPoint: boolean; checked: boolean };
const INITIAL: State = { yearsIdx: 0, repairFirst: false, cleanPoint: false, checked: false };
const inIdx = (v: unknown, max: number) => typeof v === "number" && Number.isInteger(v) && v >= 0 && v < max;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    yearsIdx: inIdx(s.yearsIdx, LIFE_YEARS.length) ? (s.yearsIdx as number) : INITIAL.yearsIdx,
    repairFirst: s.repairFirst === true,
    cleanPoint: s.cleanPoint === true,
    checked: s.checked === true,
  };
};

function LifecyclePhasesScene() {
  const id = useTecId();
  const phases = [
    { n: "1. Extracción", ex: "Minería, tala, petróleo" },
    { n: "2. Fabricación", ex: "Energía, agua y ensamblaje" },
    { n: "3. Transporte", ex: "Combustible y emisiones" },
    { n: "4. Uso", ex: "Electricidad y mantenimiento" },
    { n: "5. Fin de vida", ex: "Reutilizar, reciclar o vertedero" },
  ];

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Las cinco fases del análisis del ciclo de vida de un producto">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Fases del ciclo de vida (ACV)" />
      {phases.map((p, k) => {
        const y = 48 + k * 48;
        return (
          <g key={p.n}>
            <rect x={26} y={y} width={428} height={38} rx={7} fill="#ffffff" stroke={k === 4 ? TPAL.ok : TPAL.blueprint} strokeWidth={1.2} />
            <Badge x={96} y={y + 19} text={p.n} tone={k === 4 ? "ok" : "blue"} w={122} />
            <text x={174} y={y + 23} fontSize={10.5} fill={TPAL.ink}>
              {p.ex}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function PhoneImpactScene({ beat }: { beat: number }) {
  const id = useTecId();
  const [yrs, setYrs] = useState<2 | 4 | 6>(2);
  const perYear = 60 / yrs;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Impacto anual de CO2 de un móvil según los años de uso">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Alargar la vida · 60 kg CO2" />
      <Badge x={386} y={25} text={`${perYear} kg/año`} tone={perYear <= 15 ? "ok" : "warn"} w={124} />

      <rect x={26} y={50} width={428} height={184} rx={8} fill="#ffffff" stroke={perYear <= 15 ? TPAL.ok : TPAL.warn} strokeWidth={1.5} />
      <text x={240} y={88} textAnchor="middle" fontSize={13} fontWeight={700} fill={TPAL.ink}>
        {`60 kg CO₂ ÷ ${yrs} años = ${perYear} kg CO₂ por año`}
      </text>
      <rect x={80} y={118} width={320} height={26} rx={5} fill={TPAL.steelLight} />
      <rect x={80} y={118} width={(perYear / 30) * 320} height={26} rx={5} fill={perYear <= 15 ? TPAL.ok : TPAL.warn} />
      <text x={240} y={184} textAnchor="middle" fontSize={10.5} fill={TPAL.muted}>
        {yrs === 2 ? "Cambiar cada 2 años duplica el impacto anual de fabricación" : "Duplicar la duración reduce a la mitad la huella de cada año"}
      </text>

      {beat >= 1 && (
        <g>
          <ToggleChip x={28} y={254} w={132} h={28} label="2 años (30 kg)" active={yrs === 2} color={TPAL.warn} ariaLabel="Duración 2 años" onClick={() => setYrs(2)} />
          <ToggleChip x={174} y={254} w={132} h={28} label="4 años (15 kg)" active={yrs === 4} color={TPAL.ok} ariaLabel="Duración 4 años" onClick={() => setYrs(4)} />
          <ToggleChip x={320} y={254} w={132} h={28} label="6 años (10 kg)" active={yrs === 6} color={TPAL.ok} ariaLabel="Duración 6 años" onClick={() => setYrs(6)} />
        </g>
      )}
    </svg>
  );
}

function WhereToActScene() {
  const id = useTecId();
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Qué fase pesa más en un móvil frente a un frigorífico">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Dónde pesa más el impacto" />

      <rect x={24} y={54} width={210} height={218} rx={8} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.5} />
      <Badge x={129} y={80} text="Teléfono móvil" tone="blue" w={144} />
      <text x={129} y={128} textAnchor="middle" fontSize={12} fontWeight={700} fill={TPAL.warn}>
        Pesa la FABRICACIÓN
      </text>
      <text x={129} y={162} textAnchor="middle" fontSize={10.5} fill={TPAL.ink}>
        Acción clave:
      </text>
      <text x={129} y={186} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.ok}>
        Reparar y usar más años
      </text>

      <rect x={246} y={54} width={210} height={218} rx={8} fill="#ffffff" stroke={TPAL.ok} strokeWidth={1.5} />
      <Badge x={351} y={80} text="Frigorífico (10 años)" tone="ok" w={156} />
      <text x={351} y={128} textAnchor="middle" fontSize={12} fontWeight={700} fill={TPAL.warn}>
        Pesa el USO diario
      </text>
      <text x={351} y={162} textAnchor="middle" fontSize={10.5} fill={TPAL.ink}>
        Acción clave:
      </text>
      <text x={351} y={186} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.ok}>
        Elegir alta eficiencia (A)
      </text>
    </svg>
  );
}

function LifecycleChallengeScene({
  state,
  solved,
  onSet,
}: {
  state: State;
  solved: boolean;
  onSet: (patch: Partial<State>) => void;
}) {
  const id = useTecId();
  const yrs = LIFE_YEARS[state.yearsIdx];
  const co2 = annualCo2(state.yearsIdx);
  const ok1 = co2 <= 15;
  const ok2 = state.repairFirst;
  const ok3 = state.cleanPoint;
  const count = [ok1, ok2, ok3].filter(Boolean).length;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: reducir la huella anual de un móvil por debajo de 15 kg de CO2">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Plan ciclo de vida · móvil" />
      <Badge x={402} y={25} text={`${count}/3 metas`} tone={count === 3 ? "ok" : "warn"} w={106} />

      <rect x={24} y={48} width={432} height={164} rx={8} fill="#ffffff" stroke={solved ? TPAL.ok : TPAL.panelBorder} strokeWidth={solved ? 2 : 1.3} />
      <text x={42} y={84} fontSize={11} fontWeight={700} fill={ok1 ? TPAL.ok : TPAL.warn}>
        {`1. Duración: ${yrs} años → ${co2} kg CO₂/año ${ok1 ? "(≤ 15) ✓" : "(> 15) ✗"}`}
      </text>
      <text x={42} y={124} fontSize={11} fontWeight={700} fill={ok2 ? TPAL.ok : TPAL.warn}>
        {`2. Si falla la batería: ${state.repairFirst ? "Reparar y conservar ✓" : "Cambiar de móvil ✗"}`}
      </text>
      <text x={42} y={164} fontSize={11} fontWeight={700} fill={ok3 ? TPAL.ok : TPAL.warn}>
        {`3. Fin de vida: ${state.cleanPoint ? "Punto limpio (reciclaje) ✓" : "Basura común ✗"}`}
      </text>

      <SvgButton
        x={24}
        y={230}
        w={136}
        h={32}
        label={`vida: ${yrs} años`}
        aria={`Cambiar años de uso, actual ${yrs} años`}
        onPress={() => onSet({ yearsIdx: (state.yearsIdx + 1) % LIFE_YEARS.length })}
        color={ok1 ? TPAL.ok : TPAL.warn}
      />
      <SvgButton
        x={172}
        y={230}
        w={136}
        h={32}
        label={state.repairFirst ? "batería: reparar" : "batería: cambiar PC"}
        aria="Cambiar decisión ante batería gastada"
        onPress={() => onSet({ repairFirst: !state.repairFirst })}
        color={ok2 ? TPAL.ok : TPAL.warn}
      />
      <SvgButton
        x={320}
        y={230}
        w={136}
        h={32}
        label={state.cleanPoint ? "fin: punto limpio" : "fin: basura"}
        aria="Cambiar destino al final de la vida útil"
        onPress={() => onSet({ cleanPoint: !state.cleanPoint })}
        color={ok3 ? TPAL.ok : TPAL.warn}
      />

      <Badge x={240} y={290} text="Objetivo: ≤ 15 kg CO₂/año, reparar y llevar al punto limpio" tone="blue" w={364} />
    </svg>
  );
}

export default function L53CicloVida() {
  const [state, setState] = useNotebookState("tec2-53", INITIAL, validate);
  const result = state.checked ? checkLifecyclePlan(state.yearsIdx, state.repairFirst, state.cleanPoint) : null;
  const solved = result?.ok === true;
  const set = (patch: Partial<State>) => setState((s) => ({ ...s, ...patch, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Fases del ciclo de vida",
      beats: 1,
      tutor: {
        say: ["El análisis del ciclo de vida (ACV) estudia el impacto desde la extracción de materias primas hasta el fin de vida."],
        doubts: [{ id: "acv", label: "¿Por qué analizar todas las fases?", message: "Para saber en cuál se concentra el mayor impacto y actuar donde más cuenta." }],
      },
    },
    {
      title: "Impacto por año de uso",
      beats: 2,
      tutor: {
        say: ["Dividir el impacto de fabricación entre más años de uso reduce drásticamente la huella anual."],
        doubts: [{ id: "cuatro", label: "¿Cuánto son 60 kg en 4 años?", message: "60 / 4 = 15 kg de CO₂ al año." }],
      },
    },
    {
      title: "Dónde conviene actuar",
      beats: 1,
      tutor: {
        say: ["En un móvil pesa sobre todo fabricarlo; en un frigorífico que funciona 24 h al día pesa su consumo eléctrico."],
        doubts: [{ id: "frigo", label: "¿Qué mirar al comprar un frigorífico?", message: "Su etiqueta energética (consumo anual en kWh)." }],
      },
    },
    {
      title: "Reduce la huella del móvil",
      done: solved,
      tutor: {
        say: ["Ajusta los años de uso para no superar 15 kg CO₂/año, apuesta por reparar y gestiona bien el residuo final."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Elige 4 o 6 años, reparar la batería y llevar el aparato viejo al punto limpio." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec2-53" title="Ciclo de vida de un producto" level="Tecnología; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; del origen al residuo">Fases del ciclo de vida</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Todo producto recorre cinco etapas que consumen energía, agua y materiales.</p>
                  <Note tone="blue">El ACV permite comparar opciones con datos, no por intuición.</Note>
                </div>
                <div>
                  <LifecyclePhasesScene />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; alargar la vida">Impacto por año de uso</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Con una huella de fabricación de 60 kg de CO₂, usar un móvil más años reparte ese coste ambiental.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Cambia entre 2, 4 y 6 años para ver cómo baja el impacto anual.</p>
                  </Reveal>
                </div>
                <div>
                  <PhoneImpactScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; prioridades">Dónde conviene actuar</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Cada tipo de producto tiene una fase dominante donde las decisiones tienen mayor efecto.</p>
                </div>
                <div>
                  <WhereToActScene />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reduce la huella del móvil</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Configura el plan de uso, reparación y fin de vida para mantener la huella anual en ≤ 15 kg de CO₂.</p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <LifecycleChallengeScene state={state} solved={solved} onSet={set} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
