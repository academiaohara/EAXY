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

/** Tecnología 2.º ESO · 05 Electricidad · 2. Ley de Ohm. */

export const OHM_VOLTAGES = [6, 12, 24] as const;
export const OHM_RESISTORS = [3, 6, 12, 24] as const;

export const ohmCurrent = (vIdx: number, rIdx: number) => Math.round((OHM_VOLTAGES[vIdx] / OHM_RESISTORS[rIdx]) * 100) / 100;

export function checkOhmBench(vIdx: number, rIdx: number) {
  const v = OHM_VOLTAGES[vIdx];
  const r = OHM_RESISTORS[rIdx];
  const i = ohmCurrent(vIdx, rIdx);
  if (i > 2) return { ok: false, message: `Con ${v} V y ${r} Ω salen ${num(i)} A (> 2 A): sube la resistencia o baja la tensión.` };
  if (i < 2) return { ok: false, message: `Con ${v} V y ${r} Ω solo salen ${num(i)} A (< 2 A): sube la tensión o baja la resistencia.` };
  return { ok: true, message: `Conseguido: I = ${v} V / ${r} Ω = 2 A exactos.` };
}

type State = { vIdx: number; rIdx: number; checked: boolean };
const INITIAL: State = { vIdx: 0, rIdx: 3, checked: false };
const inIdx = (v: unknown, max: number) => typeof v === "number" && Number.isInteger(v) && v >= 0 && v < max;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    vIdx: inIdx(s.vIdx, OHM_VOLTAGES.length) ? (s.vIdx as number) : INITIAL.vIdx,
    rIdx: inIdx(s.rIdx, OHM_RESISTORS.length) ? (s.rIdx as number) : INITIAL.rIdx,
    checked: s.checked === true,
  };
};

function OhmTriangleScene() {
  const id = useTecId();
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Triángulo de la ley de Ohm y sus tres despejes">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Triángulo de la ley de Ohm" />

      {/* Triángulo izquierdo */}
      <rect x={24} y={52} width={212} height={224} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.3} />
      <polygon points="130,78 52,240 208,240" fill={TPAL.blueprintSoft} stroke={TPAL.blueprintDark} strokeWidth={2.2} strokeLinejoin="round" />
      <line x1={88} y1={164} x2={172} y2={164} stroke={TPAL.blueprintDark} strokeWidth={2} />
      <line x1={130} y1={164} x2={130} y2={240} stroke={TPAL.blueprintDark} strokeWidth={2} />
      <text x={130} y={142} textAnchor="middle" fontSize={26} fontWeight={700} fill={TPAL.warn}>
        V
      </text>
      <text x={96} y={216} textAnchor="middle" fontSize={24} fontWeight={700} fill={TPAL.blueprintDark}>
        I
      </text>
      <text x={164} y={216} textAnchor="middle" fontSize={24} fontWeight={700} fill={TPAL.ok}>
        R
      </text>

      {/* Despejes derecha */}
      <rect x={248} y={52} width={208} height={224} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.3} />
      <text x={352} y={80} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.muted}>
        TAPA LA QUE QUIERAS CALCULAR
      </text>
      <Badge x={352} y={120} text="I = V / R" tone="blue" w={152} />
      <Badge x={352} y={172} text="V = I · R" tone="warn" w={152} />
      <Badge x={352} y={224} text="R = V / I" tone="ok" w={152} />
    </svg>
  );
}

function OhmProportionalScene({ beat }: { beat: number }) {
  const id = useTecId();
  const [mode, setMode] = useState<0 | 1 | 2>(0);
  const cfg = [
    { label: "Base", v: 6, r: 6 },
    { label: "Doble V", v: 12, r: 6 },
    { label: "Doble R", v: 6, r: 12 },
  ][mode];
  const i = cfg.v / cfg.r;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Experimento interactivo de proporcionalidad en la ley de Ohm">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Proporcionalidad · I = V / R" />
      <Badge x={392} y={25} text={`I = ${num(i)} A`} tone={i >= 2 ? "warn" : i === 1 ? "blue" : "ok"} w={110} />

      <rect x={28} y={50} width={424} height={184} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.3} />
      <CurrentFlow
        points={[
          [110, 118],
          [110, 86],
          [350, 86],
          [350, 194],
          [110, 194],
          [110, 152],
        ]}
        active
        phase={0.5}
        width={1.8 + i * 0.9}
      />
      <TechBattery x={110} y={136} label={`${cfg.v} V`} />
      <TechLamp x={350} y={136} glow={Math.min(1, i / 2)} />
      <text x={378} y={140} fontSize={11.5} fontWeight={700} fill={TPAL.ink}>
        {`${cfg.r} Ω`}
      </text>
      <text x={230} y={138} textAnchor="middle" fontSize={13} fontWeight={700} fill={TPAL.blueprintDark}>
        {`I = ${cfg.v} / ${cfg.r} = ${num(i)} A`}
      </text>
      <text x={230} y={162} textAnchor="middle" fontSize={10} fill={TPAL.muted}>
        {mode === 0 ? "Referencia: 6 V y 6 Ω" : mode === 1 ? "Al duplicar V se duplica I" : "Al duplicar R la corriente cae a la mitad"}
      </text>

      {beat >= 1 && (
        <g>
          <ToggleChip x={36} y={254} w={128} h={28} label="Base (6 V, 6 Ω)" active={mode === 0} color={TPAL.blueprint} ariaLabel="Modo base" onClick={() => setMode(0)} />
          <ToggleChip x={176} y={254} w={128} h={28} label="Duplicar V" active={mode === 1} color={TPAL.warn} ariaLabel="Duplicar tensión" onClick={() => setMode(1)} />
          <ToggleChip x={316} y={254} w={128} h={28} label="Duplicar R" active={mode === 2} color={TPAL.ok} ariaLabel="Duplicar resistencia" onClick={() => setMode(2)} />
        </g>
      )}
    </svg>
  );
}

function OhmCurveScene() {
  const id = useTecId();
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Curva característica intensidad frente a tensión para dos resistencias">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Curva I-V de un conductor óhmico" />

      <rect x={28} y={50} width={424} height={232} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.3} />
      {/* Ejes */}
      <line x1={74} y1={244} x2={416} y2={244} stroke={TPAL.ink} strokeWidth={1.6} />
      <line x1={74} y1={244} x2={74} y2={76} stroke={TPAL.ink} strokeWidth={1.6} />
      <text x={422} y={248} fontSize={11} fontWeight={700} fill={TPAL.ink}>
        V (V)
      </text>
      <text x={74} y={68} textAnchor="middle" fontSize={11} fontWeight={700} fill={TPAL.ink}>
        I (A)
      </text>

      {/* Recta R = 6 Ω (pendiente mayor) */}
      <line x1={74} y1={244} x2={314} y2={92} stroke={TPAL.blueprint} strokeWidth={2.6} strokeLinecap="round" />
      <text x={320} y={96} fontSize={11} fontWeight={700} fill={TPAL.blueprintDark}>
        R = 6 Ω (más corriente)
      </text>

      {/* Recta R = 12 Ω (pendiente menor) */}
      <line x1={74} y1={244} x2={380} y2={148} stroke={TPAL.ok} strokeWidth={2.6} strokeLinecap="round" />
      <text x={384} y={144} textAnchor="end" fontSize={11} fontWeight={700} fill={TPAL.ok}>
        R = 12 Ω
      </text>

      <text x={240} y={270} textAnchor="middle" fontSize={10} fill={TPAL.muted}>
        En una resistencia constante la gráfica I-V es una recta que pasa por (0, 0)
      </text>
    </svg>
  );
}

function OhmChallengeScene({
  state,
  solved,
  onSet,
}: {
  state: State;
  solved: boolean;
  onSet: (patch: Partial<State>) => void;
}) {
  const id = useTecId();
  const v = OHM_VOLTAGES[state.vIdx];
  const r = OHM_RESISTORS[state.rIdx];
  const i = ohmCurrent(state.vIdx, state.rIdx);
  const ok = i === 2;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: ajustar tensión y resistencia para obtener exactamente 2 amperios">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Banco Ohm · objetivo 2 A" />
      <Badge x={312} y={25} text={`${v} V / ${r} Ω`} tone="blue" w={94} />
      <Badge x={414} y={25} text={`I = ${num(i)} A`} tone={ok ? "ok" : "warn"} w={92} />

      <rect x={24} y={48} width={262} height={170} rx={8} fill="#ffffff" stroke={solved ? TPAL.ok : TPAL.panelBorder} strokeWidth={solved ? 2 : 1.3} />
      <CurrentFlow
        points={[
          [86, 114],
          [86, 82],
          [238, 82],
          [238, 188],
          [86, 188],
          [86, 148],
        ]}
        active
        short={i > 2}
        phase={0.5}
        width={Math.min(4.2, 1.5 + i * 0.6)}
      />
      <TechBattery x={86} y={132} label={`${v} V`} />
      {/* Amperímetro arriba */}
      <circle cx={162} cy={82} r={14} fill="#ffffff" stroke={ok ? TPAL.ok : TPAL.blueprintDark} strokeWidth={1.9} />
      <text x={162} y={86.5} textAnchor="middle" fontSize={12} fontWeight={700} fill={ok ? TPAL.ok : TPAL.blueprintDark}>
        A
      </text>
      <TechLamp x={238} y={132} glow={Math.min(1, i / 2)} />
      <text x={212} y={136} textAnchor="end" fontSize={11.5} fontWeight={700} fill={TPAL.ink}>
        {`${r} Ω`}
      </text>

      {/* Panel numérico */}
      <rect x={298} y={48} width={158} height={170} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.3} />
      <text x={312} y={76} fontSize={9.5} fontWeight={700} fill={TPAL.muted}>
        AMPERÍMETRO
      </text>
      <text x={377} y={122} textAnchor="middle" fontSize={22} fontWeight={700} fill={ok ? TPAL.ok : TPAL.warn}>
        {`${num(i)} A`}
      </text>
      <text x={377} y={152} textAnchor="middle" fontSize={11} fill={TPAL.ink}>
        {`I = ${v} / ${r}`}
      </text>
      <text x={377} y={194} textAnchor="middle" fontSize={10} fill={TPAL.muted}>
        meta exacta: 2 A
      </text>

      <SvgButton
        x={28}
        y={234}
        w={202}
        h={30}
        label={`pila: ${v} V`}
        aria={`Cambiar pila, actual ${v} voltios`}
        onPress={() => onSet({ vIdx: (state.vIdx + 1) % OHM_VOLTAGES.length })}
        color={TPAL.blueprint}
      />
      <SvgButton
        x={250}
        y={234}
        w={202}
        h={30}
        label={`resistencia: ${r} Ω`}
        aria={`Cambiar resistencia, actual ${r} ohmios`}
        onPress={() => onSet({ rIdx: (state.rIdx + 1) % OHM_RESISTORS.length })}
        color={ok ? TPAL.ok : TPAL.warn}
      />

      <Badge x={240} y={290} text="Varias parejas válidas: 6 V/3 Ω, 12 V/6 Ω o 24 V/12 Ω" tone="blue" w={354} />
    </svg>
  );
}

export default function L32LeyOhm() {
  const [state, setState] = useNotebookState("tec2-32", INITIAL, validate);
  const result = state.checked ? checkOhmBench(state.vIdx, state.rIdx) : null;
  const solved = result?.ok === true;
  const set = (patch: Partial<State>) => setState((s) => ({ ...s, ...patch, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "La ley de Ohm",
      beats: 1,
      tutor: {
        say: ["La intensidad es directamente proporcional a la tensión e inversamente proporcional a la resistencia: I = V / R."],
        doubts: [{ id: "despeje", label: "¿Cómo despejo V?", message: "Multiplica intensidad por resistencia: V = I · R." }],
      },
    },
    {
      title: "Duplicar tensión o resistencia",
      beats: 2,
      tutor: {
        say: ["Subir V empuja más corriente; subir R la frena en la misma proporción."],
        doubts: [{ id: "ambas", label: "¿Y si duplico V y R a la vez?", message: "El cociente V / R no cambia, así que la intensidad se mantiene igual." }],
      },
    },
    {
      title: "Curva característica I-V",
      beats: 1,
      tutor: {
        say: ["Una resistencia fija dibuja una recta: cuanto menor es R, más empinada es la recta."],
        doubts: [{ id: "pend", label: "¿Qué indica la pendiente?", message: "La pendiente es 1/R: más pendiente significa menor resistencia." }],
      },
    },
    {
      title: "Ajusta el circuito a 2 A",
      done: solved,
      tutor: {
        say: ["Combina la pila y la resistencia para que el amperímetro marque exactamente 2 A."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Busca que V sea el doble de R: por ejemplo 12 V con 6 Ω o 24 V con 12 Ω." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec2-32" title="Ley de Ohm" level="Tecnología; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; fórmula fundamental">La ley de Ohm</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>La ley de Ohm relaciona las tres magnitudes básicas de cualquier tramo resistivo.</p>
                  <Note tone="blue">Asegúrate siempre de usar voltios (V), amperios (A) y ohmios (Ω).</Note>
                </div>
                <div>
                  <OhmTriangleScene />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; causa y efecto">Duplicar tensión o resistencia</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En el circuito base (6 V y 6 Ω) circula 1 A.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Prueba a duplicar la tensión o la resistencia y observa la intensidad y el brillo de la lámpara.</p>
                  </Reveal>
                </div>
                <div>
                  <OhmProportionalScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; representación gráfica">Curva característica I-V</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Si medimos la corriente al variar la tensión en una resistencia fija, los puntos forman una línea recta.</p>
                </div>
                <div>
                  <OhmCurveScene />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Ajusta el circuito a 2 A</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Cambia la pila y la resistencia en el banco de pruebas hasta conseguir exactamente I = 2 A.</p>
                <p className="nb-caption">Hay varias soluciones válidas.</p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <OhmChallengeScene state={state} solved={solved} onSet={set} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
