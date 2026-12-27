"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { hsub } from "../svg-sub";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";

/** Química 2.º Bachillerato · 8 Reacciones redox · 2. Ajuste por el método del ion-electrón. */

/** MnO₄⁻ + Fe²⁺ → Mn²⁺ + Fe³⁺ en medio ácido. Reto: 5 e⁻ en la semirreacción del permanganato y ×5 la del hierro. */
export const TARGET = { e: 5, fe: 5 };

type State = { e: number; fe: number; checked: boolean };
const INITIAL: State = { e: 1, fe: 1, checked: false };
const intIn = (x: unknown) => typeof x === "number" && Number.isInteger(x) && x >= 1 && x <= 8;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { e: intIn(s.e) ? (s.e as number) : 1, fe: intIn(s.fe) ? (s.fe as number) : 1, checked: s.checked === true };
};

/** Carga a la izquierda de MnO₄⁻ + 8 H⁺ + n e⁻; a la derecha (Mn²⁺ + 4 H₂O) es +2. */
export const leftCharge = (e: number) => -1 + 8 - e;
const sign = (n: number) => (n > 0 ? `+${n}` : n < 0 ? `−${-n}` : "0");

export function checkBalance(e: number, fe: number) {
  if (leftCharge(e) !== 2) return { ok: false, message: `Con ${e} e⁻, la carga a la izquierda es ${sign(leftCharge(e))} y a la derecha +2: la semirreacción del permanganato no está ajustada en carga.` };
  if (fe !== e) return { ok: false, message: `El MnO₄⁻ gana ${e} electrones, pero ${fe} Fe²⁺ solo ceden ${fe}. Los electrones ganados y perdidos deben ser los mismos.` };
  return { ok: true, message: "Conseguido: MnO₄⁻ + 8 H⁺ + 5 Fe²⁺ → Mn²⁺ + 5 Fe³⁺ + 4 H₂O. Los 5 electrones que gana el manganeso (de +7 a +2) son los que pierden los 5 hierros." };
}

export default function L35IonElectron() {
  const [state, setState] = useNotebookState("qui2b-35", INITIAL, validate);
  const result = state.checked ? checkBalance(state.e, state.fe) : null;
  const solved = result?.ok === true;
  const color = solved ? C.tangent : C.point;
  const lc = leftCharge(state.e);

  const pages: NotebookPage[] = [
    {
      title: "Dos semirreacciones",
      beats: 3,
      tutor: {
        say: ["El método del ion-electrón separa la oxidación y la reducción, ajusta cada una y luego las suma."],
        doubts: [{ id: "por-que", label: "¿Por qué no ajustar a ojo?", message: "En las redox complejas aparecen H⁺, OH⁻ y H₂O que no se ven en la ecuación inicial. Ajustando electrones y cargas se encuentran solos." }],
      },
    },
    {
      title: "Los pasos del ajuste",
      beats: 3,
      tutor: {
        say: ["Primero átomos, luego oxígenos con agua, hidrógenos con H⁺ y, al final, cargas con electrones."],
        doubts: [{ id: "basico", label: "¿Y en medio básico?", message: "Se ajusta igual que en ácido y después se suman tantos OH⁻ a cada lado como H⁺ haya: los H⁺ y OH⁻ forman agua." }],
      },
    },
    {
      title: "Permanganato y hierro",
      done: solved,
      tutor: {
        say: ["Ajusta los electrones de la semirreacción del permanganato y multiplica la del hierro para que se igualen."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "A la derecha la carga es +2 (solo el Mn²⁺). A la izquierda: −1 del MnO₄⁻, +8 de los H⁺ y −1 por cada electrón." }],
      },
    },
  ];

  return (
    <Notebook lessonId="qui2b-35" title="Ajuste ion-electrón" level="Química; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explorar; separar en dos">Dos semirreacciones</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Cu + Ag⁺ → Cu²⁺ + Ag parece ajustada en átomos, pero no en cargas: +1 frente a +2.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Se separa en oxidación y reducción, cada una con sus electrones.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Se multiplica la de la plata por 2 para igualar electrones y se suman: Cu + 2 Ag⁺ → Cu²⁺ + 2 Ag.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Semirreacciones del cobre y la plata">
                    <text x={240} y={60} textAnchor="middle" fontSize={16} fill={C.ink}>{hsub("Cu + Ag⁺ → Cu²⁺ + Ag")}</text>
                    {beat >= 1 && (
                      <g>
                        <text x={240} y={130} textAnchor="middle" fontSize={15} fill={C.curve}>{hsub("Cu → Cu²⁺ + 2 e⁻")}</text>
                        <text x={240} y={170} textAnchor="middle" fontSize={15} fill={C.secant}>{hsub(beat >= 2 ? "2 × (Ag⁺ + e⁻ → Ag)" : "Ag⁺ + e⁻ → Ag")}</text>
                      </g>
                    )}
                    {beat >= 2 && (
                      <g>
                        <line x1={110} y1={190} x2={370} y2={190} stroke={C.muted} />
                        <text x={240} y={224} textAnchor="middle" fontSize={16} fill={C.tangent}>{hsub("Cu + 2 Ag⁺ → Cu²⁺ + 2 Ag")}</text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Demostrar; medio ácido">Los pasos del ajuste</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>1. Átomos distintos de O e H. 2. Oxígenos, con H₂O. 3. Hidrógenos, con H⁺.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>4. Cargas, con electrones en el lado de mayor carga.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">5. Se iguala el número de electrones y se suman las dos semirreacciones.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Pasos del ajuste de la reducción del permanganato">
                    {[
                      "MnO₄⁻ → Mn²⁺",
                      "MnO₄⁻ → Mn²⁺ + 4 H₂O",
                      "MnO₄⁻ + 8 H⁺ → Mn²⁺ + 4 H₂O",
                      "MnO₄⁻ + 8 H⁺ + 5 e⁻ → Mn²⁺ + 4 H₂O",
                    ].map((t, i) =>
                      i <= beat + 1 ? (
                        <text key={t} x={40} y={70 + i * 50} fontSize={15} fill={i === Math.min(beat + 1, 3) ? C.point : C.muted}>{hsub(t)}</text>
                      ) : null,
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Permanganato y hierro</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El permanganato oxida el Fe²⁺ a Fe³⁺ en medio ácido. Ajusta los electrones de su semirreacción y cuántas veces hay que tomar la del hierro.</p>
                <p className="nb-caption">Arrastra los puntos de las dos escalas.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: ajuste de la reacción del permanganato con hierro">
                  <text x={20} y={44} fontSize={14} fill={C.ink}>{hsub(`MnO₄⁻ + 8 H⁺ + ${state.e} e⁻ → Mn²⁺ + 4 H₂O`)}</text>
                  <text x={40} y={70} fontSize={12} fill={lc === 2 ? C.tangent : C.curve}>{`carga: ${sign(lc)}`}</text>
                  <text x={300} y={70} fontSize={12} fill={lc === 2 ? C.tangent : C.curve}>carga: +2</text>
                  <text x={20} y={112} fontSize={14} fill={C.ink}>{hsub(`${state.fe} × (Fe²⁺ → Fe³⁺ + e⁻)`)}</text>
                  <line x1={60} y1={210} x2={420} y2={210} stroke={C.muted} />
                  {Array.from({ length: state.e }, (_, i) => (
                    <circle key={`g${i}`} cx={110} cy={196 - i * 14} r={6} fill={`${C.secant}88`} stroke={C.secant} />
                  ))}
                  {Array.from({ length: state.fe }, (_, i) => (
                    <circle key={`l${i}`} cx={330} cy={196 - i * 14} r={6} fill={`${C.curve}88`} stroke={C.curve} />
                  ))}
                  <text x={110} y={228} textAnchor="middle" fontSize={11} fill={C.ink}>{`e⁻ ganados: ${state.e}`}</text>
                  <text x={330} y={228} textAnchor="middle" fontSize={11} fill={C.ink}>{`e⁻ cedidos: ${state.fe}`}</text>
                  <text x={220} y={160} textAnchor="middle" fontSize={16} fill={state.e === state.fe ? color : C.muted}>{state.e === state.fe ? "=" : "≠"}</text>
                  <Scale x0={180} y={262} width={160} min={1} max={8} step={1} value={state.e} label="e⁻ del MnO₄⁻" unit="" color={C.secant} onChange={(v) => setState((s) => (s.e === v ? s : { ...s, e: v, checked: false }))} />
                  <Scale x0={180} y={300} width={160} min={1} max={8} step={1} value={state.fe} label="× hierro" unit="" color={C.curve} onChange={(v) => setState((s) => (s.fe === v ? s : { ...s, fe: v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
