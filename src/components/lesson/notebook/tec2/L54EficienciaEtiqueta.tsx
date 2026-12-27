"use client";

import { useState } from "react";
import { Feedback } from "../derivadas-1bach/shared";
import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, CadBackdrop, TPAL, TecDefs, ToggleChip, useTecId } from "../tec1/dibujo-tec";
import { SvgButton } from "../tec1/robot";

/** Tecnología 2.º ESO · 08 Tecnología sostenible · 2. Eficiencia y etiqueta energética. */

export const SAVE_KWH_OPTS = ["13,14 kWh", "74,46 kWh", "87,60 kWh"] as const;

export function checkEfficiencyPlan(classA: boolean, ledIsEfficiency: boolean, saveIdx: number) {
  if (!classA) return { ok: false, message: "Entre dos lavadoras del mismo tamaño, la de clase A consume menos energía que la D." };
  if (!ledIsEfficiency) {
    return { ok: false, message: "Cambiar a LED da la misma luz gastando menos: es eficiencia (apagar la luz sería ahorro)." };
  }
  if (saveIdx !== 1) {
    return { ok: false, message: "87,60 − 13,14 = 74,46 kWh ahorrados al año con una sola bombilla LED de 9 W." };
  }
  return { ok: true, message: "Conseguido: lavadora clase A, LED como eficiencia energética y 74,46 kWh ahorrados al año." };
}

type State = { classA: boolean; ledIsEfficiency: boolean; saveIdx: number; checked: boolean };
const INITIAL: State = { classA: false, ledIsEfficiency: false, saveIdx: 0, checked: false };
const inIdx = (v: unknown, max: number) => typeof v === "number" && Number.isInteger(v) && v >= 0 && v < max;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    classA: s.classA === true,
    ledIsEfficiency: s.ledIsEfficiency === true,
    saveIdx: inIdx(s.saveIdx, SAVE_KWH_OPTS.length) ? (s.saveIdx as number) : INITIAL.saveIdx,
    checked: s.checked === true,
  };
};

function SavingVsEfficiencyScene() {
  const id = useTecId();
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Diferencia entre ahorro energético y eficiencia energética">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Ahorro frente a eficiencia" />

      <rect x={24} y={54} width={210} height={218} rx={8} fill="#ffffff" stroke={TPAL.ok} strokeWidth={1.5} />
      <Badge x={129} y={80} text="Ahorro (usar menos)" tone="ok" w={156} />
      <text x={129} y={128} textAnchor="middle" fontSize={10.5} fill={TPAL.ink}>
        • Apagar luces al salir
      </text>
      <text x={129} y={158} textAnchor="middle" fontSize={10.5} fill={TPAL.ink}>
        • Desenchufar cargadores
      </text>
      <text x={129} y={188} textAnchor="middle" fontSize={10.5} fill={TPAL.ink}>
        • Bajar 1 °C la calefacción
      </text>
      <text x={129} y={232} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.ok}>
        Depende de nuestros hábitos
      </text>

      <rect x={246} y={54} width={210} height={218} rx={8} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.5} />
      <Badge x={351} y={80} text="Eficiencia (usar mejor)" tone="blue" w={162} />
      <text x={351} y={128} textAnchor="middle" fontSize={10.5} fill={TPAL.ink}>
        • Bombillas LED (9 W)
      </text>
      <text x={351} y={158} textAnchor="middle" fontSize={10.5} fill={TPAL.ink}>
        • Electrodoméstico clase A
      </text>
      <text x={351} y={188} textAnchor="middle" fontSize={10.5} fill={TPAL.ink}>
        • Ventanas bien aisladas
      </text>
      <text x={351} y={232} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.blueprintDark}>
        Mismo servicio, menos kWh
      </text>
    </svg>
  );
}

function LedSavingsScene({ beat }: { beat: number }) {
  const id = useTecId();
  const [led, setLed] = useState(false);

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Comparación de consumo anual entre bombilla incandescente de 60 W y LED de 9 W">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Consumo anual · 4 h/día" />
      <Badge x={386} y={25} text={led ? "13,14 kWh/año" : "87,60 kWh/año"} tone={led ? "ok" : "warn"} w={132} />

      <rect x={26} y={50} width={428} height={184} rx={8} fill="#ffffff" stroke={led ? TPAL.ok : TPAL.warn} strokeWidth={1.5} />
      <text x={240} y={86} textAnchor="middle" fontSize={13} fontWeight={700} fill={TPAL.ink}>
        {led ? "Bombilla LED 9 W (4 h × 365 días)" : "Bombilla incandescente 60 W (4 h × 365 días)"}
      </text>
      <Badge
        x={240}
        y={136}
        text={led ? "E = 0,009 · 1460 = 13,14 kWh/año" : "E = 0,060 · 1460 = 87,60 kWh/año"}
        tone={led ? "ok" : "warn"}
        w={292}
      />
      <text x={240} y={196} textAnchor="middle" fontSize={11} fontWeight={700} fill={TPAL.blueprintDark}>
        Ahorro anual al cambiar a LED: 87,60 − 13,14 = 74,46 kWh
      </text>

      {beat >= 1 && (
        <ToggleChip
          x={116}
          y={254}
          w={248}
          h={28}
          label={led ? "Ver incandescente 60 W" : "Cambiar a LED 9 W"}
          active={led}
          color={TPAL.ok}
          ariaLabel="Cambiar entre bombilla de 60 W y LED de 9 W"
          onClick={() => setLed((v) => !v)}
        />
      )}
    </svg>
  );
}

function EuLabelScene() {
  const id = useTecId();
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Qué información contiene la etiqueta energética europea">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Etiqueta energética europea" />

      <rect x={26} y={52} width={428} height={224} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.3} />
      <Badge x={118} y={96} text="Escala A → G" tone="ok" w={140} />
      <text x={204} y={100} fontSize={11} fill={TPAL.ink}>
        A es la más eficiente; G la que más gasta
      </text>
      <Badge x={118} y={156} text="kWh / año" tone="blue" w={140} />
      <text x={204} y={160} fontSize={11} fill={TPAL.ink}>
        Consumo estimado en uso normal
      </text>
      <Badge x={118} y={216} text="Ruido y capacidad" tone="warn" w={140} />
      <text x={204} y={220} fontSize={11} fill={TPAL.ink}>
        Decibelios (dB), litros o kilos de carga
      </text>
    </svg>
  );
}

function EfficiencyChallengeScene({
  state,
  solved,
  onSet,
}: {
  state: State;
  solved: boolean;
  onSet: (patch: Partial<State>) => void;
}) {
  const id = useTecId();
  const ok3 = state.saveIdx === 1;
  const count = [state.classA, state.ledIsEfficiency, ok3].filter(Boolean).length;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: elegir aparato clase A, clasificar LED como eficiencia y calcular ahorro anual">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Renovación eficiente" />
      <Badge x={402} y={25} text={`${count}/3 correctas`} tone={count === 3 ? "ok" : "warn"} w={106} />

      <rect x={24} y={48} width={432} height={164} rx={8} fill="#ffffff" stroke={solved ? TPAL.ok : TPAL.panelBorder} strokeWidth={solved ? 2 : 1.3} />
      <text x={42} y={84} fontSize={11} fontWeight={700} fill={state.classA ? TPAL.ok : TPAL.warn}>
        {`1. Lavadora más eficiente: ${state.classA ? "Clase A ✓" : "Clase D ✗"}`}
      </text>
      <text x={42} y={124} fontSize={11} fontWeight={700} fill={state.ledIsEfficiency ? TPAL.ok : TPAL.warn}>
        {`2. Cambiar a LED es: ${state.ledIsEfficiency ? "Eficiencia (consumir mejor) ✓" : "Solo ahorro (apagar) ✗"}`}
      </text>
      <text x={42} y={164} fontSize={11} fontWeight={700} fill={ok3 ? TPAL.ok : TPAL.warn}>
        {`3. Ahorro anual 60 W → LED 9 W: ${SAVE_KWH_OPTS[state.saveIdx]} ${ok3 ? "✓" : "✗"}`}
      </text>

      <SvgButton
        x={24}
        y={230}
        w={136}
        h={32}
        label={state.classA ? "lavadora: A" : "lavadora: D"}
        aria="Cambiar clase energética de la lavadora"
        onPress={() => onSet({ classA: !state.classA })}
        color={state.classA ? TPAL.ok : TPAL.warn}
      />
      <SvgButton
        x={172}
        y={230}
        w={136}
        h={32}
        label={state.ledIsEfficiency ? "LED: eficiencia" : "LED: ahorro"}
        aria="Cambiar clasificación de LED"
        onPress={() => onSet({ ledIsEfficiency: !state.ledIsEfficiency })}
        color={state.ledIsEfficiency ? TPAL.ok : TPAL.warn}
      />
      <SvgButton
        x={320}
        y={230}
        w={136}
        h={32}
        label={`ahorro: ${SAVE_KWH_OPTS[state.saveIdx]}`}
        aria={`Cambiar ahorro anual, actual ${SAVE_KWH_OPTS[state.saveIdx]}`}
        onPress={() => onSet({ saveIdx: (state.saveIdx + 1) % SAVE_KWH_OPTS.length })}
        color={ok3 ? TPAL.ok : TPAL.blueprint}
      />

      <Badge x={240} y={290} text="87,60 − 13,14 = 74,46 kWh ahorrados por bombilla al año" tone="blue" w={364} />
    </svg>
  );
}

export default function L54EficienciaEtiqueta() {
  const [state, setState] = useNotebookState("tec2-54", INITIAL, validate);
  const result = state.checked ? checkEfficiencyPlan(state.classA, state.ledIsEfficiency, state.saveIdx) : null;
  const solved = result?.ok === true;
  const set = (patch: Partial<State>) => setState((s) => ({ ...s, ...patch, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Ahorro frente a eficiencia",
      beats: 1,
      tutor: {
        say: ["Ahorrar es usar menos (apagar luces); eficiencia es conseguir el mismo resultado gastando menos energía."],
        doubts: [{ id: "ambos", label: "¿Conviene aplicar los dos?", message: "Sí: aparatos eficientes unidos a buenos hábitos multiplican el ahorro." }],
      },
    },
    {
      title: "El ahorro anual de pasar a LED",
      beats: 2,
      tutor: {
        say: ["Una bombilla LED de 9 W encendida 4 horas al día gasta solo 13,14 kWh al año frente a 87,60 kWh de una de 60 W."],
        doubts: [{ id: "calor", label: "¿Dónde va el resto en una bombilla de 60 W?", message: "Se desperdicia en forma de calor." }],
      },
    },
    {
      title: "Leer la etiqueta energética",
      beats: 1,
      tutor: {
        say: ["La etiqueta europea clasifica de A a G e informa del consumo anual en kWh y el nivel de ruido."],
        doubts: [{ id: "letra", label: "¿Cuál consume menos?", message: "La clase A es la más eficiente." }],
      },
    },
    {
      title: "Planifica la mejora energética",
      done: solved,
      tutor: {
        say: ["Elige la clase más eficiente, clasifica el cambio a LED y selecciona el ahorro anual en kWh."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Clase A, eficiencia energética y 74,46 kWh ahorrados al año." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec2-54" title="Eficiencia y etiqueta energética" level="Tecnología; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; consumir menos y mejor">Ahorro frente a eficiencia</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Reducir la factura y las emisiones combina cambiar hábitos (ahorro) con mejorar equipos (eficiencia).</p>
                  <Note tone="blue">Ahorro = hábitos · Eficiencia = tecnología que aprovecha mejor la energía.</Note>
                </div>
                <div>
                  <SavingVsEfficiencyScene />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; cuentas anuales">El ahorro anual de pasar a LED</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Multiplicando la potencia en kW por las 1460 horas del año comparamos ambas bombillas.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Pulsa el botón para cambiar de incandescente a LED y ver el ahorro anual.</p>
                  </Reveal>
                </div>
                <div>
                  <LedSavingsScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; comprar con criterio">Leer la etiqueta energética</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>La etiqueta europea permite comparar dos aparatos equivalentes antes de comprar.</p>
                </div>
                <div>
                  <EuLabelScene />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Planifica la mejora energética</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Configura las tres decisiones del plan de eficiencia doméstica.</p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <EfficiencyChallengeScene state={state} solved={solved} onSet={set} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
