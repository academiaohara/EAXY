"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";
import { plainRelation } from "../format";

/** Tecnología 1.º ESO · 05 Mecanismos básicos · 4. Ruedas, ejes y manivelas. */

/** Reto: torno de pozo con un cilindro de 8 cm de radio y un cubo de 50 kg; se puede girar con 10 kg como mucho.
 *  F · L = R · r → F = 50 · 8 ÷ L ≤ 10 → L ≥ 40 cm. La manivela más corta que sirve mide 40 cm. */
export const DRUM = 8;
export const BUCKET = 50;
export const MAX_F = 10;

type State = { arm: number; checked: boolean };
const INITIAL: State = { arm: 15, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.arm === "number" && s.arm >= 10 && s.arm <= 60 && s.arm % 5 === 0;
  return { arm: ok ? (s.arm as number) : 15, checked: s.checked === true };
};

export const crankForce = (arm: number) => (BUCKET * DRUM) / arm;

export function checkWinch(arm: number) {
  if (arm === 40) return { ok: true, message: "Conseguido: F = 50 · 8 ÷ 40 = 10 kg. Es la manivela más corta con la que puedes subir el cubo." };
  if (crankForce(arm) > MAX_F) return { ok: false, message: `Con ${arm} cm, F = 50 · 8 ÷ ${arm} ${plainRelation(crankForce(arm), 1)} kg, más de los 10 que puedes.` };
  return { ok: false, message: `Con ${arm} cm, F = 50 · 8 ÷ ${arm} ${plainRelation(crankForce(arm), 1)} kg: puedes, pero la manivela es más larga de lo necesario.` };
}

/** Dibujo del reto: torno visto de frente. */
const CX = 200;
const CY = 110;
const PX = 2.4;

export default function L34Ruedas() {
  const [state, setState] = useNotebookState("tec1-34", INITIAL, validate);
  const result = state.checked ? checkWinch(state.arm) : null;
  const solved = result?.ok === true;
  const f = crankForce(state.arm);
  const tooMuch = f > MAX_F;
  const armPx = state.arm * PX;
  const drumPx = DRUM * PX;

  const pages: NotebookPage[] = [
    {
      title: "Rueda y eje",
      beats: 2,
      tutor: {
        say: ["Una rueda gira solidaria con su eje: los dos dan las mismas vueltas."],
        doubts: [{ id: "roce", label: "¿Para qué sirve la rueda en un carro?", message: "Cambia el arrastre de una caja por una rodadura: el rozamiento baja muchísimo." }],
      },
    },
    {
      title: "El torno: una palanca que gira",
      beats: 2,
      tutor: {
        say: ["La manivela es el brazo largo y el cilindro, el corto: igual que en una palanca."],
        doubts: [{ id: "vueltas", label: "¿Qué pierdo con una manivela larga?", message: "Recorrido: tu mano describe una circunferencia mayor por cada metro de cuerda que se enrolla." }],
      },
    },
    {
      title: "Elige la manivela",
      done: solved,
      tutor: {
        say: ["Alarga o acorta la manivela del torno."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "F · L = 50 · 8. ¿Qué L deja F en 10?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-34" title="Ruedas, ejes y manivelas" level="Tecnología · 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · rodar en vez de arrastrar">Rueda y eje</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Arrastrar una caja obliga a vencer el rozamiento con el suelo. Sobre ruedas, la carga rueda y el esfuerzo baja mucho.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La rueda va unida a un eje. Si el eje gira, la rueda gira con él: es el principio de la carretilla, el carro o el patinete.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Caja arrastrada y carro con ruedas">
                    <line x1={30} x2={450} y1={130} y2={130} stroke={C.ink} />
                    <rect x={80} y={80} width={70} height={50} fill={`${C.muted}88`} stroke={C.ink} />
                    <Arrow x1={150} y1={105} x2={230} y2={105} color={C.derivative} label="mucha fuerza" />
                    {beat >= 1 && <line x1={30} x2={450} y1={270} y2={270} stroke={C.ink} />}
                    {beat >= 1 && <rect x={80} y={200} width={70} height={45} fill={`${C.muted}88`} stroke={C.ink} />}
                    {beat >= 1 && <circle cx={95} cy={257} r={13} fill={`${C.curve}22`} stroke={C.curve} strokeWidth={2} />}
                    {beat >= 1 && <circle cx={135} cy={257} r={13} fill={`${C.curve}22`} stroke={C.curve} strokeWidth={2} />}
                    {beat >= 1 && <Arrow x1={150} y1={222} x2={200} y2={222} color={C.tangent} label="poca fuerza" />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · manivela larga, cilindro corto">El torno: una palanca que gira</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un torno es un cilindro con una manivela. La cuerda se enrolla en el cilindro de radio r; tú empujas la manivela de longitud L.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Funciona como una palanca que no deja de girar:</p>
                    <Formula tex="F \cdot L = R \cdot r" />
                    <Note tone="blue">Cuanto más larga la manivela, menos fuerza.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Torno con manivela y cilindro">
                    <circle cx={200} cy={120} r={24} fill={`${C.curve}33`} stroke={C.curve} strokeWidth={2} />
                    <line x1={176} x2={176} y1={120} y2={250} stroke={C.ink} />
                    <rect x={160} y={250} width={32} height={30} fill={`${C.muted}88`} stroke={C.ink} />
                    <text x={150} y={270} textAnchor="end" fontSize={12} fill={C.ink}>
                      R
                    </text>
                    <line x1={200} x2={200} y1={120} y2={96} stroke={C.curve} />
                    <text x={206} y={108} fontSize={12} fill={C.curve}>
                      r
                    </text>
                    {beat >= 1 && <line x1={200} x2={330} y1={120} y2={120} stroke={C.ink} strokeWidth={3} />}
                    {beat >= 1 && <circle cx={330} cy={120} r={5} fill={C.ink} />}
                    {beat >= 1 && (
                      <text x={265} y={112} textAnchor="middle" fontSize={12} fill={C.ink}>
                        L
                      </text>
                    )}
                    {beat >= 1 && <Arrow x1={330} y1={120} x2={330} y2={180} color={C.derivative} label="F" />}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Elige la manivela</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El cilindro del torno de un pozo tiene 8 cm de radio y el cubo lleno pesa 50 kg. Puedes empujar como mucho con 10 kg. Deja la manivela más corta con la que aún puedes subir el cubo.</p>
                <p className="nb-caption">Arrastra el punto de la escala.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: longitud de la manivela de un torno">
                  <circle cx={CX} cy={CY} r={drumPx} fill={`${C.curve}33`} stroke={C.curve} strokeWidth={2} />
                  <line x1={CX - drumPx} x2={CX - drumPx} y1={CY} y2={230} stroke={C.ink} />
                  <rect x={CX - drumPx - 22} y={230} width={44} height={36} fill={`${C.muted}88`} stroke={C.ink} />
                  <text x={CX - drumPx} y={252} textAnchor="middle" fontSize={11} fill={C.ink}>
                    50 kg
                  </text>
                  <line x1={CX} x2={CX + armPx} y1={CY} y2={CY} stroke={solved ? C.tangent : C.ink} strokeWidth={3} />
                  <circle cx={CX + armPx} cy={CY} r={5} fill={solved ? C.tangent : C.ink} />
                  <Arrow x1={CX + armPx} y1={CY} x2={CX + armPx} y2={CY + Math.min(110, f * 4)} color={tooMuch ? C.derivative : C.tangent} />
                  <text x={CX + armPx + 8} y={CY + 30} fontSize={12} fill={tooMuch ? C.derivative : C.tangent}>
                    {`F ${plainRelation(f, 1)} kg`}
                  </text>
                  <text x={CX + armPx / 2} y={CY - 10} textAnchor="middle" fontSize={11} fill={C.muted}>
                    {`${num(state.arm)} cm`}
                  </text>
                  <Scale x0={140} y={292} width={240} min={10} max={60} step={5} value={state.arm} label="manivela" unit="cm" color={C.point} onChange={(v) => setState((s) => (s.arm === v ? s : { arm: v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
