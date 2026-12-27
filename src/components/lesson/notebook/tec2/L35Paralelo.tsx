"use client";

import { useState } from "react";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { CurrentFlow, Dot, TechBattery, TechLamp } from "../tec1/circuitos";
import { Badge, CadBackdrop, TPAL, TecDefs, ToggleChip, useTecId } from "../tec1/dibujo-tec";
import { SvgButton } from "../tec1/robot";

/** Tecnología 2.º ESO · 05 Electricidad · 5. Circuitos en paralelo. */

export const PAR_V = 12;
export const PAR_OPTS = [4, 6, 8, 12] as const;
export const PAR_BREAKER = 4;

export const parallelMetrics = (r1Idx: number, r2Idx: number) => {
  const r1 = PAR_OPTS[r1Idx];
  const r2 = PAR_OPTS[r2Idx];
  const i1 = Math.round((PAR_V / r1) * 100) / 100;
  const i2 = Math.round((PAR_V / r2) * 100) / 100;
  const iTotal = Math.round((i1 + i2) * 100) / 100;
  const req = Math.round(((r1 * r2) / (r1 + r2)) * 100) / 100;
  const tripped = iTotal > PAR_BREAKER;
  return { r1, r2, i1, i2, iTotal, req, tripped };
};

export function checkParallelCircuit(r1Idx: number, r2Idx: number) {
  const { iTotal, tripped } = parallelMetrics(r1Idx, r2Idx);
  if (tripped) {
    return { ok: false, message: `I_total = ${num(iTotal)} A supera el límite de 4 A y salta el magnetotérmico: sube alguna resistencia.` };
  }
  if (iTotal !== 3) {
    return { ok: false, message: `Ahora circulan ${num(iTotal)} A en total: ajusta las dos ramas para lograr exactamente 3 A.` };
  }
  return { ok: true, message: "Conseguido: las dos ramas en paralelo entregan I_total = 3 A exactos sin disparar la protección." };
}

type State = { r1Idx: number; r2Idx: number; checked: boolean };
const INITIAL: State = { r1Idx: 0, r2Idx: 0, checked: false };
const inIdx = (v: unknown, max: number) => typeof v === "number" && Number.isInteger(v) && v >= 0 && v < max;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    r1Idx: inIdx(s.r1Idx, PAR_OPTS.length) ? (s.r1Idx as number) : INITIAL.r1Idx,
    r2Idx: inIdx(s.r2Idx, PAR_OPTS.length) ? (s.r2Idx as number) : INITIAL.r2Idx,
    checked: s.checked === true,
  };
};

function ParallelRulesScene() {
  const id = useTecId();
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reglas del circuito en paralelo: misma tensión, suma de intensidades y resistencia equivalente menor">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Circuito en paralelo · varias ramas" />

      <rect x={24} y={50} width={432} height={142} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.3} />
      {/* Lazo principal y dos ramas */}
      <CurrentFlow
        points={[
          [82, 104],
          [82, 74],
          [348, 74],
          [348, 168],
          [82, 168],
          [82, 136],
        ]}
        active
        phase={0.4}
      />
      <CurrentFlow points={[[226, 74], [226, 168]]} active phase={0.4} />
      <Dot x={226} y={74} />
      <Dot x={226} y={168} />
      <TechBattery x={82} y={120} label="12 V" />

      <rect x={218} y={102} width={16} height={38} rx={3} fill={TPAL.blueprintSoft} stroke={TPAL.blueprintDark} strokeWidth={1.6} />
      <text x={206} y={124} textAnchor="end" fontSize={10} fontWeight={700} fill={TPAL.blueprintDark}>
        R₁ = 6 Ω
      </text>
      <text x={206} y={138} textAnchor="end" fontSize={9.5} fill={TPAL.muted}>
        I₁ = 2 A
      </text>

      <rect x={340} y={102} width={16} height={38} rx={3} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={1.6} />
      <text x={364} y={124} fontSize={10} fontWeight={700} fill={TPAL.ok}>
        R₂ = 12 Ω
      </text>
      <text x={364} y={138} fontSize={9.5} fill={TPAL.muted}>
        I₂ = 1 A
      </text>

      <Badge x={96} y={224} text="V = V₁ = V₂" tone="warn" w={132} />
      <Badge x={240} y={224} text="I = I₁ + I₂" tone="blue" w={132} />
      <Badge x={384} y={224} text="R_eq < menor R" tone="ok" w={138} />
      <text x={240} y={270} textAnchor="middle" fontSize={10.5} fill={TPAL.muted}>
        Con 6 Ω ∥ 12 Ω sale R_eq = 4 Ω e I_total = 2 A + 1 A = 3 A
      </text>
    </svg>
  );
}

function ParallelBranchFaultScene({ beat }: { beat: number }) {
  const id = useTecId();
  const [blown1, setBlown1] = useState(false);

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Independencia de ramas en paralelo cuando se funde una bombilla">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Ramas independientes en paralelo" />
      <Badge x={392} y={25} text={blown1 ? "L2 sigue encendida" : "L1 y L2 lucen"} tone="ok" w={132} />

      <rect x={26} y={50} width={428} height={184} rx={8} fill="#ffffff" stroke={TPAL.ok} strokeWidth={1.5} />
      <CurrentFlow
        points={[
          [94, 118],
          [94, 80],
          [356, 80],
          [356, 198],
          [94, 198],
          [94, 152],
        ]}
        active
        phase={0.5}
      />
      <CurrentFlow points={[[226, 80], [226, 198]]} active={!blown1} phase={0.5} />
      <Dot x={226} y={80} />
      <Dot x={226} y={198} />
      <TechBattery x={94} y={136} label="12 V" />
      <TechLamp x={226} y={136} glow={blown1 ? 0 : 0.85} blown={blown1} label="L1" />
      <TechLamp x={356} y={136} glow={0.85} label="L2" />

      {beat >= 1 && (
        <ToggleChip
          x={124}
          y={254}
          w={232}
          h={28}
          label={blown1 ? "Reparar bombilla L1" : "Fundir bombilla L1"}
          active={blown1}
          color={TPAL.warn}
          ariaLabel="Fundir o reparar bombilla L1 en paralelo"
          onClick={() => setBlown1((v) => !v)}
        />
      )}
    </svg>
  );
}

function OverloadStripScene() {
  const id = useTecId();
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Por qué conectar muchos aparatos en paralelo aumenta la intensidad total">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Sobrecarga en una regleta" />

      <rect x={28} y={54} width={424} height={218} rx={8} fill="#ffffff" stroke={TPAL.warn} strokeWidth={1.5} />
      <text x={240} y={86} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={TPAL.ink}>
        Cada aparato añadido en paralelo abre otro camino para la corriente
      </text>
      <Badge x={116} y={138} text="Estufa: 8 A" tone="blue" w={122} />
      <Badge x={240} y={138} text="Tostador: 5 A" tone="blue" w={122} />
      <Badge x={364} y={138} text="Plancha: 7 A" tone="blue" w={122} />
      <text x={240} y={190} textAnchor="middle" fontSize={14} fontWeight={700} fill={TPAL.warn}>
        I_total = 8 + 5 + 7 = 20 A (&gt; 16 A del enchufe)
      </text>
      <text x={240} y={232} textAnchor="middle" fontSize={10.5} fill={TPAL.muted}>
        Más ramas en paralelo → baja R_eq → sube I_total → peligro de sobrecalentamiento
      </text>
    </svg>
  );
}

function ParallelChallengeScene({
  state,
  solved,
  onSet,
}: {
  state: State;
  solved: boolean;
  onSet: (patch: Partial<State>) => void;
}) {
  const id = useTecId();
  const { r1, r2, i1, i2, iTotal, req, tripped } = parallelMetrics(state.r1Idx, state.r2Idx);
  const ok = !tripped && iTotal === 3;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: ajustar dos ramas en paralelo a 12 V para entregar 3 A exactos sin superar 4 A">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Paralelo 12 V · meta 3 A" />
      <Badge x={312} y={25} text={tripped ? "PIA: SALTA" : "PIA: 4 A OK"} tone={tripped ? "warn" : "ok"} w={92} />
      <Badge x={414} y={25} text={`I = ${num(iTotal)} A`} tone={ok ? "ok" : "warn"} w={92} />

      <rect x={24} y={48} width={262} height={170} rx={8} fill="#ffffff" stroke={solved ? TPAL.ok : tripped ? TPAL.warn : TPAL.panelBorder} strokeWidth={solved || tripped ? 2 : 1.3} />
      <CurrentFlow
        points={[
          [82, 114],
          [82, 78],
          [256, 78],
          [256, 192],
          [82, 192],
          [82, 148],
        ]}
        active={!tripped}
        short={tripped}
        phase={0.5}
      />
      <CurrentFlow points={[[174, 78], [174, 192]]} active={!tripped} short={tripped} phase={0.5} />
      <Dot x={174} y={78} />
      <Dot x={174} y={192} />
      <TechBattery x={82} y={132} label="12 V" />

      <rect x={166} y={114} width={16} height={36} rx={3} fill={TPAL.blueprintSoft} stroke={TPAL.blueprintDark} strokeWidth={1.6} />
      <text x={156} y={130} textAnchor="end" fontSize={10} fontWeight={700} fill={TPAL.ink}>
        {`${r1} Ω`}
      </text>
      <text x={156} y={145} textAnchor="end" fontSize={9.5} fill={TPAL.blueprintDark}>
        {`${num(i1)} A`}
      </text>

      <rect x={248} y={114} width={16} height={36} rx={3} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={1.6} />
      <text x={238} y={130} textAnchor="end" fontSize={10} fontWeight={700} fill={TPAL.ink}>
        {`${r2} Ω`}
      </text>
      <text x={238} y={145} textAnchor="end" fontSize={9.5} fill={TPAL.ok}>
        {`${num(i2)} A`}
      </text>

      {/* Panel numérico */}
      <rect x={298} y={48} width={158} height={170} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.3} />
      <text x={312} y={74} fontSize={9.5} fontWeight={700} fill={TPAL.muted}>
        CORRIENTES
      </text>
      <text x={312} y={102} fontSize={11} fill={TPAL.ink}>
        {`I₁ = 12/${r1} = ${num(i1)} A`}
      </text>
      <text x={312} y={126} fontSize={11} fill={TPAL.ink}>
        {`I₂ = 12/${r2} = ${num(i2)} A`}
      </text>
      <text x={312} y={156} fontSize={13} fontWeight={700} fill={ok ? TPAL.ok : TPAL.warn}>
        {`I = ${num(iTotal)} A`}
      </text>
      <text x={312} y={182} fontSize={10} fill={TPAL.muted}>
        {`R_eq = ${num(req)} Ω`}
      </text>
      <text x={312} y={202} fontSize={9.5} fill={TPAL.muted}>
        meta: 3 A (máx. 4 A)
      </text>

      <SvgButton
        x={28}
        y={234}
        w={202}
        h={30}
        label={`rama 1: ${r1} Ω`}
        aria={`Cambiar resistencia rama 1, actual ${r1} ohmios`}
        onPress={() => onSet({ r1Idx: (state.r1Idx + 1) % PAR_OPTS.length })}
        color={TPAL.blueprint}
      />
      <SvgButton
        x={250}
        y={234}
        w={202}
        h={30}
        label={`rama 2: ${r2} Ω`}
        aria={`Cambiar resistencia rama 2, actual ${r2} ohmios`}
        onPress={() => onSet({ r2Idx: (state.r2Idx + 1) % PAR_OPTS.length })}
        color={ok ? TPAL.ok : TPAL.warn}
      />

      <Badge x={240} y={290} text="Valen varias parejas: 6 Ω ∥ 12 Ω o 8 Ω ∥ 8 Ω" tone="blue" w={322} />
    </svg>
  );
}

export default function L35Paralelo() {
  const [state, setState] = useNotebookState("tec2-35", INITIAL, validate);
  const result = state.checked ? checkParallelCircuit(state.r1Idx, state.r2Idx) : null;
  const solved = result?.ok === true;
  const set = (patch: Partial<State>) => setState((s) => ({ ...s, ...patch, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Reglas del circuito en paralelo",
      beats: 1,
      tutor: {
        say: ["En paralelo todas las ramas reciben la misma tensión y la corriente total es la suma de las corrientes de rama."],
        doubts: [{ id: "req", label: "¿Por qué baja R_eq?", message: "Porque abrir caminos extra facilita el paso global de la corriente." }],
      },
    },
    {
      title: "Independencia de las ramas",
      beats: 2,
      tutor: {
        say: ["Si se funde un receptor en una rama, las demás ramas siguen recibiendo toda la tensión sin apagarse."],
        doubts: [{ id: "brillo", label: "¿Cambia el brillo de L2?", message: "No: su tensión sigue siendo 12 V, así que su corriente no varía." }],
      },
    },
    {
      title: "Sobrecarga en regletas",
      beats: 1,
      tutor: {
        say: ["Cada aparato que enchufas en paralelo suma su intensidad a la corriente que atraviesa el cable común."],
        doubts: [{ id: "pia", label: "¿Qué evita el incendio?", message: "El interruptor magnetotérmico (PIA) corta el circuito antes de que el cable se queme." }],
      },
    },
    {
      title: "Equilibra las dos ramas a 3 A",
      done: solved,
      tutor: {
        say: ["Elige las resistencias de las dos ramas en paralelo para sumar 3 A sin disparar el PIA de 4 A."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Con 6 Ω y 12 Ω salen 2 A + 1 A = 3 A. Con 8 Ω y 8 Ω salen 1,5 A + 1,5 A = 3 A." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec2-35" title="Circuitos en paralelo" level="Tecnología; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; varios caminos">Reglas del circuito en paralelo</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Todos los enchufes y lámparas de una vivienda se conectan en paralelo para trabajar a la misma tensión.</p>
                  <Note tone="blue">V = V₁ = V₂ · I = I₁ + I₂.</Note>
                </div>
                <div>
                  <ParallelRulesScene />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; ventaja del paralelo">Independencia de las ramas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Cada rama tiene su propio camino entre los bornes de la pila.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Pulsa «Fundir bombilla L1» y comprueba que L2 mantiene intacto su brillo.</p>
                  </Reveal>
                </div>
                <div>
                  <ParallelBranchFaultScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; cuidado con el límite">Sobrecarga en regletas</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Al añadir receptores potentes en paralelo, la corriente total puede superar lo que admite el cableado.</p>
                </div>
                <div>
                  <OverloadStripScene />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Equilibra las dos ramas a 3 A</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Configura las dos ramas en paralelo sobre la pila de 12 V para entregar exactamente I_total = 3 A sin superar el PIA de 4 A.</p>
                <p className="nb-caption">Hay varias soluciones válidas.</p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <ParallelChallengeScene state={state} solved={solved} onSet={set} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
