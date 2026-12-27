"use client";

import { useState } from "react";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { CurrentFlow, TechBattery, TechLamp } from "../tec1/circuitos";
import { Badge, CadBackdrop, TPAL, TecDefs, ToggleChip, useTecId } from "../tec1/dibujo-tec";
import { SvgButton } from "../tec1/robot";

/** Tecnología 2.º ESO · 05 Electricidad · 4. Circuitos en serie. */

export const SERIES_V = 12;
export const SERIES_OPTS = [10, 20, 30, 40] as const;

export const seriesMetrics = (r1Idx: number, r2Idx: number) => {
  const r1 = SERIES_OPTS[r1Idx];
  const r2 = SERIES_OPTS[r2Idx];
  const req = r1 + r2;
  const i = Math.round((SERIES_V / req) * 100) / 100;
  const v1 = Math.round(((SERIES_V * r1) / req) * 10) / 10;
  const v2 = Math.round(((SERIES_V * r2) / req) * 10) / 10;
  return { r1, r2, req, i, v1, v2 };
};

export function checkSeriesCircuit(r1Idx: number, r2Idx: number) {
  const { req, i, v2 } = seriesMetrics(r1Idx, r2Idx);
  if (req !== 60) {
    return { ok: false, message: `Ahora R_eq = ${req} Ω (I = ${num(i)} A). Necesitas R_eq = 60 Ω para que I = 0,2 A.` };
  }
  if (v2 !== 6) {
    return { ok: false, message: `I = 0,2 A es correcta, pero V₂ = ${num(v2)} V (necesitas 6 V): iguala R₁ y R₂ en 30 Ω.` };
  }
  return { ok: true, message: "Conseguido: R₁ = 30 Ω y R₂ = 30 Ω dan R_eq = 60 Ω, I = 0,2 A y V₂ = 6 V." };
}

type State = { r1Idx: number; r2Idx: number; checked: boolean };
const INITIAL: State = { r1Idx: 0, r2Idx: 0, checked: false };
const inIdx = (v: unknown, max: number) => typeof v === "number" && Number.isInteger(v) && v >= 0 && v < max;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    r1Idx: inIdx(s.r1Idx, SERIES_OPTS.length) ? (s.r1Idx as number) : INITIAL.r1Idx,
    r2Idx: inIdx(s.r2Idx, SERIES_OPTS.length) ? (s.r2Idx as number) : INITIAL.r2Idx,
    checked: s.checked === true,
  };
};

function SeriesRulesScene() {
  const id = useTecId();
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reglas del circuito en serie: misma intensidad, suma de resistencias y suma de tensiones">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Circuito en serie · un camino" />

      <rect x={24} y={50} width={432} height={138} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.3} />
      <CurrentFlow
        points={[
          [82, 102],
          [82, 78],
          [396, 78],
          [396, 162],
          [82, 162],
          [82, 134],
        ]}
        active
        phase={0.4}
      />
      <TechBattery x={82} y={118} label="12 V" />
      <rect x={156} y={70} width={54} height={16} rx={3} fill={TPAL.blueprintSoft} stroke={TPAL.blueprintDark} strokeWidth={1.6} />
      <text x={183} y={102} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.ink}>
        R₁ = 20 Ω
      </text>
      <rect x={282} y={70} width={54} height={16} rx={3} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={1.6} />
      <text x={309} y={102} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.ink}>
        R₂ = 40 Ω
      </text>
      <text x={246} y={148} textAnchor="middle" fontSize={11} fontWeight={700} fill={TPAL.blueprintDark}>
        I = 12 / 60 = 0,2 A en todo el lazo
      </text>

      <Badge x={96} y={224} text="I = I₁ = I₂" tone="blue" w={132} />
      <Badge x={240} y={224} text="R_eq = R₁ + R₂" tone="ok" w={140} />
      <Badge x={384} y={224} text="V = V₁ + V₂" tone="warn" w={132} />
      <text x={240} y={270} textAnchor="middle" fontSize={10.5} fill={TPAL.muted}>
        La resistencia equivalente siempre es mayor que cualquiera de las individuales
      </text>
    </svg>
  );
}

function SeriesFaultScene({ beat }: { beat: number }) {
  const id = useTecId();
  const [blown, setBlown] = useState(false);

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Efecto de una bombilla fundida en un circuito en serie">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Avería en serie · circuito abierto" />
      <Badge x={392} y={25} text={blown ? "I = 0 A (abierto)" : "Ambas lucen"} tone={blown ? "warn" : "ok"} w={122} />

      <rect x={26} y={50} width={428} height={184} rx={8} fill="#ffffff" stroke={blown ? TPAL.warn : TPAL.ok} strokeWidth={1.5} />
      <CurrentFlow
        points={[
          [94, 118],
          [94, 88],
          [386, 88],
          [386, 194],
          [94, 194],
          [94, 152],
        ]}
        active={!blown}
        phase={0.5}
      />
      <TechBattery x={94} y={136} label="9 V" />
      <TechLamp x={200} y={88} glow={blown ? 0 : 0.65} blown={blown} label="L1" />
      <TechLamp x={316} y={88} glow={blown ? 0 : 0.65} label="L2" />
      <text x={256} y={176} textAnchor="middle" fontSize={11} fontWeight={700} fill={blown ? TPAL.warn : TPAL.ok}>
        {blown ? "Al fundirse L1 se corta el único camino: L2 también se apaga" : "La misma corriente atraviesa L1 y L2 una tras otra"}
      </text>

      {beat >= 1 && (
        <ToggleChip
          x={130}
          y={254}
          w={220}
          h={28}
          label={blown ? "Cambiar L1 por una sana" : "Fundir bombilla L1"}
          active={blown}
          color={TPAL.warn}
          ariaLabel="Fundir o reparar bombilla L1"
          onClick={() => setBlown((v) => !v)}
        />
      )}
    </svg>
  );
}

function VoltageDividerScene() {
  const id = useTecId();
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reparto de tensión proporcional a cada resistencia en serie">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Reparto de tensión en serie" />

      <rect x={28} y={54} width={424} height={218} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.3} />
      <text x={240} y={84} textAnchor="middle" fontSize={12} fontWeight={700} fill={TPAL.ink}>
        Pila de 12 V con R₁ = 20 Ω y R₂ = 40 Ω (I = 0,2 A)
      </text>
      {/* Barra de reparto de 12 V */}
      <rect x={56} y={114} width={122} height={46} rx={5} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={1.8} />
      <text x={117} y={135} textAnchor="middle" fontSize={11} fontWeight={700} fill={TPAL.blueprintDark}>
        V₁ = 0,2 · 20
      </text>
      <text x={117} y={152} textAnchor="middle" fontSize={11} fontWeight={700} fill={TPAL.blueprintDark}>
        = 4 V
      </text>
      <rect x={182} y={114} width={242} height={46} rx={5} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={1.8} />
      <text x={303} y={135} textAnchor="middle" fontSize={11} fontWeight={700} fill={TPAL.ok}>
        V₂ = 0,2 · 40
      </text>
      <text x={303} y={152} textAnchor="middle" fontSize={11} fontWeight={700} fill={TPAL.ok}>
        = 8 V
      </text>
      <Badge x={240} y={202} text="V₁ + V₂ = 4 V + 8 V = 12 V" tone="blue" w={228} />
      <text x={240} y={244} textAnchor="middle" fontSize={10} fill={TPAL.muted}>
        La resistencia mayor se queda con la mayor parte de la tensión
      </text>
    </svg>
  );
}

function SeriesChallengeScene({
  state,
  solved,
  onSet,
}: {
  state: State;
  solved: boolean;
  onSet: (patch: Partial<State>) => void;
}) {
  const id = useTecId();
  const { r1, r2, req, i, v1, v2 } = seriesMetrics(state.r1Idx, state.r2Idx);
  const iOk = req === 60;
  const v2Ok = v2 === 6;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: elegir R1 y R2 en serie para conseguir I igual a 0,2 A y V2 igual a 6 V">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Serie 12 V · meta 0,2 A y 6 V" />
      <Badge x={312} y={25} text={`I = ${num(i)} A`} tone={iOk ? "ok" : "warn"} w={86} />
      <Badge x={412} y={25} text={`V₂ = ${num(v2)} V`} tone={v2Ok ? "ok" : "warn"} w={92} />

      <rect x={24} y={48} width={264} height={170} rx={8} fill="#ffffff" stroke={solved ? TPAL.ok : TPAL.panelBorder} strokeWidth={solved ? 2 : 1.3} />
      <CurrentFlow
        points={[
          [72, 114],
          [72, 86],
          [262, 86],
          [262, 188],
          [72, 188],
          [72, 148],
        ]}
        active
        phase={0.5}
      />
      <TechBattery x={72} y={132} label="12 V" />
      <rect x={112} y={78} width={48} height={16} rx={3} fill={TPAL.blueprintSoft} stroke={TPAL.blueprintDark} strokeWidth={1.6} />
      <text x={136} y={110} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.ink}>
        {`R₁ = ${r1} Ω`}
      </text>
      <text x={136} y={128} textAnchor="middle" fontSize={9.5} fill={TPAL.blueprintDark}>
        {`V₁ = ${num(v1)} V`}
      </text>
      <rect x={190} y={78} width={48} height={16} rx={3} fill={v2Ok ? TPAL.okSoft : TPAL.warnSoft} stroke={v2Ok ? TPAL.ok : TPAL.warn} strokeWidth={1.6} />
      <text x={214} y={110} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.ink}>
        {`R₂ = ${r2} Ω`}
      </text>
      <text x={214} y={128} textAnchor="middle" fontSize={9.5} fill={v2Ok ? TPAL.ok : TPAL.warn}>
        {`V₂ = ${num(v2)} V`}
      </text>

      {/* Panel resumen */}
      <rect x={300} y={48} width={156} height={170} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.3} />
      <text x={314} y={74} fontSize={9.5} fontWeight={700} fill={TPAL.muted}>
        CÁLCULO SERIE
      </text>
      <text x={314} y={104} fontSize={11} fill={TPAL.ink}>
        {`R_eq = ${r1} + ${r2} = ${req} Ω`}
      </text>
      <text x={314} y={132} fontSize={11.5} fontWeight={700} fill={iOk ? TPAL.ok : TPAL.warn}>
        {`I = 12 / ${req} = ${num(i)} A`}
      </text>
      <text x={314} y={160} fontSize={11.5} fontWeight={700} fill={v2Ok ? TPAL.ok : TPAL.warn}>
        {`V₂ = ${num(v2)} V`}
      </text>
      <text x={314} y={196} fontSize={9.5} fill={TPAL.muted}>
        meta: I = 0,2 A · V₂ = 6 V
      </text>

      <SvgButton
        x={28}
        y={234}
        w={202}
        h={30}
        label={`cambiar R₁: ${r1} Ω`}
        aria={`Cambiar R1, actual ${r1} ohmios`}
        onPress={() => onSet({ r1Idx: (state.r1Idx + 1) % SERIES_OPTS.length })}
        color={TPAL.blueprint}
      />
      <SvgButton
        x={250}
        y={234}
        w={202}
        h={30}
        label={`cambiar R₂: ${r2} Ω`}
        aria={`Cambiar R2, actual ${r2} ohmios`}
        onPress={() => onSet({ r2Idx: (state.r2Idx + 1) % SERIES_OPTS.length })}
        color={v2Ok ? TPAL.ok : TPAL.warn}
      />

      <Badge x={240} y={290} text="Objetivo: R_eq = 60 Ω y reparto simétrico (6 V + 6 V)" tone="blue" w={354} />
    </svg>
  );
}

export default function L34Serie() {
  const [state, setState] = useNotebookState("tec2-34", INITIAL, validate);
  const result = state.checked ? checkSeriesCircuit(state.r1Idx, state.r2Idx) : null;
  const solved = result?.ok === true;
  const set = (patch: Partial<State>) => setState((s) => ({ ...s, ...patch, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Reglas del circuito en serie",
      beats: 1,
      tutor: {
        say: ["En serie solo hay un camino: la intensidad es igual en todos los componentes y las resistencias se suman."],
        doubts: [{ id: "req", label: "¿Cómo se suma R_eq?", message: "R_eq = R₁ + R₂ + ... siempre crece al añadir elementos." }],
      },
    },
    {
      title: "Qué ocurre si falla un receptor",
      beats: 2,
      tutor: {
        say: ["Si un componente se abre o se funde, el circuito queda interrumpido y se apagan todos."],
        doubts: [{ id: "casa", label: "¿Por eso las luces de casa no van en serie?", message: "Exacto: en casa van en paralelo para poder encender cada habitación por separado." }],
      },
    },
    {
      title: "Reparto de tensión",
      beats: 1,
      tutor: {
        say: ["La tensión de la pila se reparte entre las resistencias en proporción a su valor."],
        doubts: [{ id: "iguales", label: "¿Y si R₁ = R₂?", message: "Cada una recibe exactamente la mitad de la tensión total." }],
      },
    },
    {
      title: "Ajusta el divisor serie",
      done: solved,
      tutor: {
        say: ["Elige R₁ y R₂ para que circulen 0,2 A y en R₂ caigan 6 V."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Para 0,2 A con 12 V necesitas R_eq = 60 Ω; para 6 V en R₂ pon R₁ = 30 Ω y R₂ = 30 Ω." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec2-34" title="Circuitos en serie" level="Tecnología; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; un solo camino">Reglas del circuito en serie</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Cuando los receptores van uno detrás de otro, la corriente no tiene otro camino: I es idéntica en todo el lazo.</p>
                  <Note tone="blue">R_eq = R₁ + R₂ y V = V₁ + V₂.</Note>
                </div>
                <div>
                  <SeriesRulesScene />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; punto débil del serie">Qué ocurre si falla un receptor</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En serie, todos los receptores dependen entre sí para cerrar el circuito.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Pulsa «Fundir bombilla L1» y comprueba qué le ocurre inmediatamente a L2.</p>
                  </Reveal>
                </div>
                <div>
                  <SeriesFaultScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; divisor de tensión">Reparto de tensión</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>La suma de las caídas de tensión en cada componente iguala siempre la tensión de la pila.</p>
                </div>
                <div>
                  <VoltageDividerScene />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Ajusta el divisor serie</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Con una pila de 12 V, ajusta R₁ y R₂ en el esquema para lograr I = 0,2 A y una caída V₂ = 6 V.</p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <SeriesChallengeScene state={state} solved={solved} onSet={set} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
