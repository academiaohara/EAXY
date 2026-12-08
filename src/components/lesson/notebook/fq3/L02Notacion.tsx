"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { pow10 } from "./ciencia";

/** Física y Química 3.º ESO · 01 El trabajo científico · 2. Notación científica y órdenes de magnitud. */

/** Reto: colocar en la escala de potencias de 10 un átomo (10⁻¹⁰ m) y el diámetro de la Tierra (≈ 1,27 · 10⁷ m). */
export const ATOM = -10;
export const EARTH = 7;

type State = { atom: number; earth: number; checked: boolean };
const INITIAL: State = { atom: -3, earth: 2, checked: false };
const inRange = (v: unknown): v is number => typeof v === "number" && Number.isInteger(v) && v >= -10 && v <= 10;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { atom: inRange(s.atom) ? s.atom : INITIAL.atom, earth: inRange(s.earth) ? s.earth : INITIAL.earth, checked: s.checked === true };
};

/** Mantisa y exponente de un número positivo en notación científica. */
export function scientific(value: number) {
  const exp = Math.floor(Math.log10(value) + 1e-12);
  return { mant: Math.round((value / 10 ** exp) * 1000) / 1000, exp };
}

export function checkScale(atom: number, earth: number) {
  if (atom === ATOM && earth === EARTH)
    return { ok: true, message: `Conseguido: el átomo está en ${pow10(-10)} m y la Tierra en ${pow10(7)} m. Entre los dos hay 17 órdenes de magnitud.` };
  const notes = [
    atom !== ATOM && `El átomo no está en ${pow10(atom)} m: cuenta cuántos lugares hay que mover la coma de 0,000 000 000 1 para que quede un 1 delante.`,
    earth !== EARTH && `La Tierra no está en ${pow10(earth)} m: en 12 700 000, cuenta las cifras que quedan detrás del 1.`,
  ].filter(Boolean);
  return { ok: false, message: notes.join(" ") };
}

/** Eje de potencias de 10, de 10⁻¹⁰ a 10¹⁰ m. */
const AX = (e: number) => 50 + (e + 10) * 19;
const AY = 165;

export default function L02Notacion() {
  const [state, setState] = useNotebookState("fq3-02", INITIAL, validate);
  const result = state.checked ? checkScale(state.atom, state.earth) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Números muy grandes y muy pequeños",
      beats: 2,
      tutor: {
        say: ["La notación científica escribe un número como a · 10ⁿ, con a entre 1 y 10."],
        doubts: [{ id: "orden", label: "¿Qué es el orden de magnitud?", message: "La potencia de 10 del número. Cada unidad más en el exponente es un número diez veces mayor." }],
      },
    },
    {
      title: "Operar con potencias de 10",
      beats: 3,
      tutor: {
        say: ["Para multiplicar se suman los exponentes; para dividir, se restan."],
        doubts: [{ id: "por-que", label: "¿Por qué se suman?", message: "10⁴ · 10³ son cuatro dieces por tres dieces: siete dieces en total, 10⁷." }],
      },
    },
    {
      title: "Del átomo a la Tierra",
      done: solved,
      tutor: {
        say: ["Coloca en la escala de tamaños un átomo y el diámetro de la Tierra, cada uno en su orden de magnitud."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Escribe los dos tamaños en notación científica. El exponente de 10 es su posición en la escala." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq3-02" title="Notación científica y órdenes de magnitud" level="Física y Química · 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · a · 10ⁿ">Números muy grandes y muy pequeños</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si el número es grande, n es positivo: la coma se mueve a la izquierda.</p>
                    <Formula tex="300\,000\,000 = 3 \cdot 10^{8}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si es pequeño, n es negativo: la coma se mueve a la derecha.</p>
                    <Formula tex="0{,}000\,004 = 4 \cdot 10^{-6}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="La coma se mueve tantos lugares como indica el exponente">
                    <text x={60} y={100} fontSize={28} fill={C.ink} fontFamily="monospace">
                      3 0 0 0 0 0 0 0 0
                    </text>
                    <path d="M354,110 C300,150 120,150 80,110" fill="none" stroke={C.curve} strokeWidth={2} />
                    <text x={220} y={160} textAnchor="middle" fontSize={14} fill={C.curve}>
                      8 lugares → 10⁸
                    </text>
                    {beat >= 1 && (
                      <g>
                        <text x={60} y={240} fontSize={28} fill={C.ink} fontFamily="monospace">
                          0,0 0 0 0 0 4
                        </text>
                        <path d="M96,250 C140,290 250,290 290,250" fill="none" stroke={C.derivative} strokeWidth={2} />
                        <text x={200} y={300} textAnchor="middle" fontSize={14} fill={C.derivative}>
                          6 lugares → 10⁻⁶
                        </text>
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
              <PageHeading eyebrow="Explicar · sumar y restar exponentes">Operar con potencias de 10</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="(3 \cdot 10^{4}) \cdot (2 \cdot 10^{3}) = 6 \cdot 10^{7}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="(8 \cdot 10^{6}) : (4 \cdot 10^{2}) = 2 \cdot 10^{4}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Si la mantisa pasa de 10, se ajusta:</p>
                    <Formula tex="12 \cdot 10^{5} = 1{,}2 \cdot 10^{6}" />
                    <Note tone="blue">La mantisa siempre queda entre 1 y 10.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Exponentes que se suman y se restan">
                    <text x={240} y={90} textAnchor="middle" fontSize={22} fill={C.curve}>
                      4 + 3 = 7
                    </text>
                    {beat >= 1 && (
                      <text x={240} y={170} textAnchor="middle" fontSize={22} fill={C.derivative}>
                        6 − 2 = 4
                      </text>
                    )}
                    {beat >= 2 && (
                      <text x={240} y={250} textAnchor="middle" fontSize={22} fill={C.tangent}>
                        12 → 1,2 y 5 → 6
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Del átomo a la Tierra</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un átomo mide unos 0,000 000 000 1 m. La Tierra tiene un diámetro de unos 12 700 000 m. Coloca cada uno en su orden de magnitud.</p>
                <p className="nb-caption">Arrastra los dos puntos a lo largo de la escala de potencias de 10. La persona (1 m) ya está colocada.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: escala de tamaños en potencias de 10">
                  <line x1={AX(-10)} x2={AX(10)} y1={AY} y2={AY} stroke={C.ink} strokeWidth={1.6} />
                  {Array.from({ length: 21 }, (_, i) => i - 10).map((e) => (
                    <g key={e}>
                      <line x1={AX(e)} x2={AX(e)} y1={AY - (e % 5 === 0 ? 7 : 4)} y2={AY + (e % 5 === 0 ? 7 : 4)} stroke={C.ink} />
                      {e % 5 === 0 && (
                        <text x={AX(e)} y={AY + 24} textAnchor="middle" fontSize={12} fill={C.muted}>
                          {`${pow10(e)} m`}
                        </text>
                      )}
                    </g>
                  ))}
                  <circle cx={AX(0)} cy={AY} r={5} fill={C.muted} />
                  <text x={AX(0)} y={AY - 14} textAnchor="middle" fontSize={12} fill={C.muted}>
                    persona
                  </text>
                  <line x1={AX(state.earth)} x2={AX(state.earth)} y1={AY} y2={95} stroke={C.curve} strokeDasharray="4 4" />
                  <text x={AX(state.earth)} y={70} textAnchor="middle" fontSize={13} fill={solved ? C.tangent : C.curve}>
                    {`Tierra · ${pow10(state.earth)} m`}
                  </text>
                  <line x1={AX(state.atom)} x2={AX(state.atom)} y1={AY} y2={240} stroke={C.derivative} strokeDasharray="4 4" />
                  <text x={AX(state.atom)} y={275} textAnchor="middle" fontSize={13} fill={solved ? C.tangent : C.derivative}>
                    {`átomo · ${pow10(state.atom)} m`}
                  </text>
                  <DraggablePoint
                    x={AX(state.earth)}
                    y={95}
                    label={`Tierra en ${pow10(state.earth)} m`}
                    color={C.curve}
                    step={19}
                    onMove={(mx) => {
                      const earth = Math.max(-10, Math.min(10, Math.round((mx - AX(-10)) / 19) - 10));
                      setState((s) => (s.earth === earth ? s : { ...s, earth, checked: false }));
                    }}
                  />
                  <DraggablePoint
                    x={AX(state.atom)}
                    y={240}
                    label={`Átomo en ${pow10(state.atom)} m`}
                    color={C.derivative}
                    step={19}
                    onMove={(mx) => {
                      const atom = Math.max(-10, Math.min(10, Math.round((mx - AX(-10)) / 19) - 10));
                      setState((s) => (s.atom === atom ? s : { ...s, atom, checked: false }));
                    }}
                  />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
