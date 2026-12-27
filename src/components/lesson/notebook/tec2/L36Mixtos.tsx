"use client";

import { useState } from "react";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { CurrentFlow, Dot, TechBattery } from "../tec1/circuitos";
import { Badge, CadBackdrop, TPAL, TecDefs, ToggleChip, useTecId } from "../tec1/dibujo-tec";
import { SvgButton } from "../tec1/robot";

/** Tecnología 2.º ESO · 05 Electricidad · 6. Circuitos mixtos. */

export const MIX_V = 14;
export const MIX_R1_OPTS = [2, 4, 5] as const;
export const MIX_RP_OPTS = [4, 6, 12] as const;

export const mixedMetrics = (r1Idx: number, r2Idx: number, r3Idx: number) => {
  const r1 = MIX_R1_OPTS[r1Idx];
  const r2 = MIX_RP_OPTS[r2Idx];
  const r3 = MIX_RP_OPTS[r3Idx];
  const rPar = Math.round(((r2 * r3) / (r2 + r3)) * 100) / 100;
  const req = Math.round((r1 + rPar) * 100) / 100;
  const iTotal = Math.round((MIX_V / req) * 100) / 100;
  return { r1, r2, r3, rPar, req, iTotal };
};

export function checkMixedCircuit(r1Idx: number, r2Idx: number, r3Idx: number) {
  const { rPar, req, iTotal } = mixedMetrics(r1Idx, r2Idx, r3Idx);
  if (req !== 7) {
    return { ok: false, message: `Ahora R_par = ${num(rPar)} Ω y R_eq = ${num(req)} Ω (I = ${num(iTotal)} A): busca R_eq = 7 Ω.` };
  }
  return { ok: true, message: `Conseguido: R_eq = 7 Ω y con 14 V circula exactamente I_total = 2 A.` };
}

type State = { r1Idx: number; r2Idx: number; r3Idx: number; checked: boolean };
const INITIAL: State = { r1Idx: 0, r2Idx: 2, r3Idx: 2, checked: false };
const inIdx = (v: unknown, max: number) => typeof v === "number" && Number.isInteger(v) && v >= 0 && v < max;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    r1Idx: inIdx(s.r1Idx, MIX_R1_OPTS.length) ? (s.r1Idx as number) : INITIAL.r1Idx,
    r2Idx: inIdx(s.r2Idx, MIX_RP_OPTS.length) ? (s.r2Idx as number) : INITIAL.r2Idx,
    r3Idx: inIdx(s.r3Idx, MIX_RP_OPTS.length) ? (s.r3Idx as number) : INITIAL.r3Idx,
    checked: s.checked === true,
  };
};

function MixedAnatomyScene() {
  const id = useTecId();
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Anatomía de un circuito mixto con un tramo en serie y un bloque en paralelo">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Circuito mixto · serie + paralelo" />

      <rect x={24} y={50} width={432} height={224} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.3} />
      {/* Zona destacada paralelo */}
      <rect x={236} y={76} width={174} height={140} rx={8} fill={TPAL.okSoft} stroke={TPAL.ok} strokeDasharray="5 4" strokeWidth={1.4} />
      <text x={323} y={96} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.ok}>
        BLOQUE PARALELO (R₂ ∥ R₃)
      </text>

      <CurrentFlow
        points={[
          [78, 130],
          [78, 108],
          [382, 108],
          [382, 198],
          [78, 198],
          [78, 162],
        ]}
        active
        phase={0.4}
      />
      <CurrentFlow points={[[270, 108], [270, 198]]} active phase={0.4} />
      <Dot x={270} y={108} />
      <Dot x={270} y={198} />
      <TechBattery x={78} y={146} label="14 V" />

      <rect x={136} y={100} width={52} height={16} rx={3} fill={TPAL.blueprintSoft} stroke={TPAL.blueprintDark} strokeWidth={1.6} />
      <text x={162} y={90} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TPAL.blueprintDark}>
        R₁ (serie)
      </text>

      <rect x={262} y={136} width={16} height={36} rx={3} fill="#ffffff" stroke={TPAL.ok} strokeWidth={1.6} />
      <text x={252} y={158} textAnchor="end" fontSize={10} fontWeight={700} fill={TPAL.ink}>
        R₂
      </text>
      <rect x={374} y={136} width={16} height={36} rx={3} fill="#ffffff" stroke={TPAL.ok} strokeWidth={1.6} />
      <text x={364} y={158} textAnchor="end" fontSize={10} fontWeight={700} fill={TPAL.ink}>
        R₃
      </text>

      <text x={240} y={250} textAnchor="middle" fontSize={10.5} fill={TPAL.muted}>
        Regla de oro: reduce primero el bloque más interno (aquí R₂ ∥ R₃) y luego suma en serie
      </text>
    </svg>
  );
}

function MixedReductionScene({ beat }: { beat: number }) {
  const id = useTecId();
  const [step, setStep] = useState<0 | 1 | 2>(0);

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reducción paso a paso de un circuito mixto">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Reducción paso a paso" />
      <Badge x={392} y={25} text={step === 0 ? "Original" : step === 1 ? "R₂∥R₃ = 3 Ω" : "R_eq = 7 Ω"} tone={step === 2 ? "ok" : "blue"} w={118} />

      <rect x={26} y={50} width={428} height={184} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.3} />

      {step === 0 && (
        <g>
          <text x={240} y={84} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={TPAL.ink}>
            Paso 1 · Circuito completo: 14 V con R₁ = 4 Ω y (6 Ω ∥ 6 Ω)
          </text>
          <Badge x={144} y={142} text="R₁ = 4 Ω (serie)" tone="blue" w={146} />
          <Badge x={330} y={142} text="R₂ = 6 Ω ∥ R₃ = 6 Ω" tone="ok" w={172} />
          <text x={240} y={204} textAnchor="middle" fontSize={10.5} fill={TPAL.muted}>
            No puedes sumar 4 + 6 + 6 directamente: R₂ y R₃ están en paralelo
          </text>
        </g>
      )}
      {step === 1 && (
        <g>
          <text x={240} y={84} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={TPAL.ok}>
            Paso 2 · Sustituimos R₂ ∥ R₃ por una única R_par
          </text>
          <Badge x={240} y={136} text="R_par = (6 · 6) / (6 + 6) = 3 Ω" tone="ok" w={252} />
          <text x={240} y={188} textAnchor="middle" fontSize={11.5} fill={TPAL.ink}>
            Ahora solo quedan en serie R₁ = 4 Ω y R_par = 3 Ω
          </text>
        </g>
      )}
      {step === 2 && (
        <g>
          <text x={240} y={84} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={TPAL.blueprintDark}>
            Paso 3 · Sumamos en serie y aplicamos Ohm
          </text>
          <Badge x={152} y={138} text="R_eq = 4 + 3 = 7 Ω" tone="ok" w={172} />
          <Badge x={338} y={138} text="I = 14 / 7 = 2 A" tone="blue" w={156} />
          <text x={240} y={196} textAnchor="middle" fontSize={10.5} fill={TPAL.muted}>
            Con I_total = 2 A ya podemos calcular tensiones y corrientes internas
          </text>
        </g>
      )}

      {beat >= 1 && (
        <g>
          <ToggleChip x={36} y={254} w={128} h={28} label="1. Original" active={step === 0} color={TPAL.blueprint} ariaLabel="Paso 1 original" onClick={() => setStep(0)} />
          <ToggleChip x={176} y={254} w={128} h={28} label="2. Paralelo" active={step === 1} color={TPAL.ok} ariaLabel="Paso 2 reducir paralelo" onClick={() => setStep(1)} />
          <ToggleChip x={316} y={254} w={128} h={28} label="3. Serie y Ohm" active={step === 2} color={TPAL.accent} ariaLabel="Paso 3 sumar serie y aplicar Ohm" onClick={() => setStep(2)} />
        </g>
      )}
    </svg>
  );
}

function MixedBacktrackScene() {
  const id = useTecId();
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cálculo hacia atrás de tensiones e intensidades en un circuito mixto">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Reparto tras calcular I_total" />

      <rect x={28} y={52} width={424} height={224} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.3} />
      <text x={240} y={84} textAnchor="middle" fontSize={12} fontWeight={700} fill={TPAL.ink}>
        Con I_total = 2 A en el circuito de 14 V:
      </text>
      <Badge x={240} y={124} text="En R₁ (4 Ω): V₁ = 2 · 4 = 8 V" tone="blue" w={280} />
      <Badge x={240} y={172} text="En el bloque paralelo: V_par = 14 − 8 = 6 V" tone="warn" w={316} />
      <Badge x={240} y={220} text="Ramas (6 Ω): I₂ = 6/6 = 1 A · I₃ = 1 A" tone="ok" w={316} />
      <text x={240} y={258} textAnchor="middle" fontSize={10} fill={TPAL.muted}>
        Comprobación: I₂ + I₃ = 1 + 1 = 2 A = I_total ✓
      </text>
    </svg>
  );
}

function MixedChallengeScene({
  state,
  solved,
  onSet,
}: {
  state: State;
  solved: boolean;
  onSet: (patch: Partial<State>) => void;
}) {
  const id = useTecId();
  const { r1, r2, r3, rPar, req, iTotal } = mixedMetrics(state.r1Idx, state.r2Idx, state.r3Idx);
  const ok = req === 7;

  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: configurar circuito mixto a 14 V para obtener R equivalente igual a 7 ohmios y 2 amperios">
      <TecDefs id={id} />
      <CadBackdrop id={id} title="Mixto 14 V · meta 7 Ω y 2 A" />
      <Badge x={312} y={25} text={`R_eq = ${num(req)} Ω`} tone={ok ? "ok" : "warn"} w={96} />
      <Badge x={416} y={25} text={`I = ${num(iTotal)} A`} tone={ok ? "ok" : "blue"} w={86} />

      <rect x={24} y={48} width={262} height={170} rx={8} fill="#ffffff" stroke={solved ? TPAL.ok : TPAL.panelBorder} strokeWidth={solved ? 2 : 1.3} />
      <CurrentFlow
        points={[
          [82, 114],
          [82, 80],
          [258, 80],
          [258, 192],
          [82, 192],
          [82, 148],
        ]}
        active
        phase={0.5}
      />
      <CurrentFlow points={[[194, 80], [194, 192]]} active phase={0.5} />
      <Dot x={194} y={80} />
      <Dot x={194} y={192} />
      <TechBattery x={82} y={132} label="14 V" />

      <rect x={112} y={72} width={48} height={16} rx={3} fill={TPAL.blueprintSoft} stroke={TPAL.blueprintDark} strokeWidth={1.6} />
      <text x={136} y={104} textAnchor="middle" fontSize={10} fontWeight={700} fill={TPAL.blueprintDark}>
        {`R₁=${r1} Ω`}
      </text>

      <rect x={186} y={118} width={16} height={36} rx={3} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={1.6} />
      <text x={176} y={140} textAnchor="end" fontSize={10} fontWeight={700} fill={TPAL.ok}>
        {`${r2} Ω`}
      </text>

      <rect x={250} y={118} width={16} height={36} rx={3} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={1.6} />
      <text x={240} y={140} textAnchor="end" fontSize={10} fontWeight={700} fill={TPAL.ok}>
        {`${r3} Ω`}
      </text>

      {/* Panel cálculo */}
      <rect x={298} y={48} width={158} height={170} rx={8} fill="#ffffff" stroke={TPAL.panelBorder} strokeWidth={1.3} />
      <text x={312} y={74} fontSize={9.5} fontWeight={700} fill={TPAL.muted}>
        REDUCCIÓN
      </text>
      <text x={312} y={102} fontSize={10.5} fill={TPAL.ink}>
        {`R₂∥R₃ = ${num(rPar)} Ω`}
      </text>
      <text x={312} y={128} fontSize={11.5} fontWeight={700} fill={ok ? TPAL.ok : TPAL.warn}>
        {`R_eq = ${r1} + ${num(rPar)} = ${num(req)} Ω`}
      </text>
      <text x={312} y={158} fontSize={13} fontWeight={700} fill={ok ? TPAL.ok : TPAL.blueprintDark}>
        {`I = ${num(iTotal)} A`}
      </text>
      <text x={312} y={196} fontSize={9.5} fill={TPAL.muted}>
        meta: R_eq = 7 Ω (I = 2 A)
      </text>

      <SvgButton
        x={24}
        y={234}
        w={136}
        h={30}
        label={`R₁ serie: ${r1} Ω`}
        aria={`Cambiar R1 serie, actual ${r1} ohmios`}
        onPress={() => onSet({ r1Idx: (state.r1Idx + 1) % MIX_R1_OPTS.length })}
        color={TPAL.blueprint}
      />
      <SvgButton
        x={172}
        y={234}
        w={136}
        h={30}
        label={`R₂ par: ${r2} Ω`}
        aria={`Cambiar R2 paralelo, actual ${r2} ohmios`}
        onPress={() => onSet({ r2Idx: (state.r2Idx + 1) % MIX_RP_OPTS.length })}
        color={TPAL.ok}
      />
      <SvgButton
        x={320}
        y={234}
        w={136}
        h={30}
        label={`R₃ par: ${r3} Ω`}
        aria={`Cambiar R3 paralelo, actual ${r3} ohmios`}
        onPress={() => onSet({ r3Idx: (state.r3Idx + 1) % MIX_RP_OPTS.length })}
        color={ok ? TPAL.ok : TPAL.warn}
      />

      <Badge x={240} y={290} text="Valen varias combinaciones: 4+(6||6), 4+(4||12) o 5+(4||4)" tone="blue" w={364} />
    </svg>
  );
}

export default function L36Mixtos() {
  const [state, setState] = useNotebookState("tec2-36", INITIAL, validate);
  const result = state.checked ? checkMixedCircuit(state.r1Idx, state.r2Idx, state.r3Idx) : null;
  const solved = result?.ok === true;
  const set = (patch: Partial<State>) => setState((s) => ({ ...s, ...patch, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Identificar serie y paralelo",
      beats: 1,
      tutor: {
        say: ["Un circuito mixto combina tramos en serie con bloques en paralelo. Primero localiza el bloque paralelo."],
        doubts: [{ id: "orden", label: "¿Qué reduzco primero?", message: "Siempre el bloque paralelo interno; luego sumas su equivalente con las resistencias en serie." }],
      },
    },
    {
      title: "Reducción paso a paso",
      beats: 2,
      tutor: {
        say: ["Cada paso sustituye un grupo por su resistencia equivalente hasta dejar una sola R_eq."],
        doubts: [{ id: "iguales", label: "¿Cuánto vale 6 Ω ∥ 6 Ω?", message: "Dos resistencias iguales en paralelo equivalen a la mitad: 3 Ω." }],
      },
    },
    {
      title: "Reparto de tensiones y corrientes",
      beats: 1,
      tutor: {
        say: ["Una vez conocida I_total, vuelve hacia atrás para hallar V₁, V_par y la corriente de cada rama."],
        doubts: [{ id: "comp", label: "¿Cómo sé si está bien?", message: "Las tensiones en serie deben sumar V_pila y las corrientes en paralelo deben sumar I_total." }],
      },
    },
    {
      title: "Ajusta el circuito mixto a 7 Ω",
      done: solved,
      tutor: {
        say: ["Elige R₁ en serie y R₂, R₃ en paralelo para lograr R_eq = 7 Ω e I_total = 2 A con 14 V."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Prueba R₁ = 4 Ω con 6 Ω ∥ 6 Ω (= 3 Ω), o R₁ = 5 Ω con 4 Ω ∥ 4 Ω (= 2 Ω)." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec2-36" title="Circuitos mixtos" level="Tecnología; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; descomponer el esquema">Identificar serie y paralelo</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Muchos circuitos reales combinan componentes en serie con ramas en paralelo.</p>
                  <Note tone="blue">R_eq = R₁ + (R₂ ∥ R₃).</Note>
                </div>
                <div>
                  <MixedAnatomyScene />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; método sistemático">Reducción paso a paso</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Vamos simplificando el esquema en etapas hasta aplicar la ley de Ohm al circuito equivalente.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Pulsa los pasos 1, 2 y 3 para seguir la transformación completa.</p>
                  </Reveal>
                </div>
                <div>
                  <MixedReductionScene beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; camino de vuelta">Reparto de tensiones y corrientes</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Con I_total podemos calcular cuánto cae en el tramo serie y cuánta corriente va por cada rama del paralelo.</p>
                </div>
                <div>
                  <MixedBacktrackScene />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Ajusta el circuito mixto a 7 Ω</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Configura R₁, R₂ y R₃ sobre la pila de 14 V para conseguir R_eq = 7 Ω y una corriente total de 2 A.</p>
                <p className="nb-caption">Hay varias soluciones válidas.</p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <MixedChallengeScene state={state} solved={solved} onSet={set} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
