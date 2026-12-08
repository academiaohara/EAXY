"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { Atom } from "../fq2/atomo";

/** Física y Química 3.º ESO · 02 El átomo y el sistema periódico · 3. Isótopos y masa atómica media. */

/** Reto: repartir las abundancias del boro (¹⁰B y ¹¹B) para que la masa media sea 10,8 u. */
export const TARGET_MASS = 10.8;

type State = { a: number; checked: boolean };
const INITIAL: State = { a: 60, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.a === "number" && Number.isInteger(s.a / 5) && s.a >= 0 && s.a <= 100;
  return { a: ok ? (s.a as number) : 60, checked: s.checked === true };
};

/** Masa atómica media (u) de dos isótopos de masas m1 y m2 con abundancia a1 % del primero. */
export const meanMass = (m1: number, m2: number, a1: number) => (m1 * a1 + m2 * (100 - a1)) / 100;

export function checkBoron(a: number) {
  const m = meanMass(10, 11, a);
  if (m === TARGET_MASS) return { ok: true, message: "Conseguido: (10 · 20 + 11 · 80) / 100 = 10,8 u. La media queda cerca del boro-11, el más abundante." };
  return { ok: false, message: `Con ${a} % de boro-10, la masa media es (10 · ${a} + 11 · ${100 - a}) / 100 = ${num(m)} u; tiene que ser 10,8 u. ${m > TARGET_MASS ? "Hace falta más boro-10." : "Sobra boro-10."}` };
}

/**
 * Balanza de isótopos: recta de masas de lo a hi, con una barra en cada extremo
 * proporcional a su abundancia y el apoyo en la masa media.
 */
function Lever({ lo, hi, a, y, target, color = C.curve }: { lo: number; hi: number; a: number; y: number; target?: number; color?: string }) {
  const X = (m: number) => 90 + ((m - lo) / (hi - lo)) * 300;
  const mean = meanMass(lo, hi, a);
  return (
    <g>
      <line x1={X(lo)} x2={X(hi)} y1={y} y2={y} stroke={C.ink} strokeWidth={3} />
      <rect x={X(lo) - 18} y={y - a * 1.2} width={36} height={a * 1.2} fill={`${C.derivative}55`} stroke={C.derivative} />
      <rect x={X(hi) - 18} y={y - (100 - a) * 1.2} width={36} height={(100 - a) * 1.2} fill={`${C.curve}55`} stroke={C.curve} />
      <text x={X(lo)} y={y + 22} textAnchor="middle" fontSize={13} fill={C.derivative}>
        {`${lo} u · ${a} %`}
      </text>
      <text x={X(hi)} y={y + 22} textAnchor="middle" fontSize={13} fill={C.curve}>
        {`${hi} u · ${100 - a} %`}
      </text>
      {target !== undefined && <line x1={X(target)} x2={X(target)} y1={y - 10} y2={y + 34} stroke={C.secant} strokeDasharray="4 4" />}
      {target !== undefined && (
        <text x={X(target)} y={y + 48} textAnchor="middle" fontSize={12} fill={C.secant}>
          {`tabla: ${num(target)} u`}
        </text>
      )}
      <path d={`M${X(mean)},${y + 2} l-10,16 h20 z`} fill={color} />
      <text x={X(mean)} y={y - 8} textAnchor="middle" fontSize={13} fill={color}>
        {`media ${num(mean)} u`}
      </text>
    </g>
  );
}

const BX = (a: number) => 60 + a * 3.6;

export default function L07Isotopos() {
  const [state, setState] = useNotebookState("fq3-07", INITIAL, validate);
  const result = state.checked ? checkBoron(state.a) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Mismo elemento, distinta masa",
      beats: 2,
      tutor: {
        say: ["Los isótopos son átomos del mismo elemento (mismo Z) con distinto número de neutrones (distinto A)."],
        doubts: [{ id: "quimica", label: "¿Reaccionan distinto?", message: "Casi igual: la química depende de los electrones, y los isótopos tienen los mismos." }],
      },
    },
    {
      title: "Masa atómica media",
      beats: 2,
      tutor: {
        say: ["La masa atómica de la tabla es la media de los isótopos naturales, pesada por su abundancia."],
        doubts: [{ id: "u", label: "¿Qué es la u?", message: "La unidad de masa atómica: la doceava parte de la masa de un átomo de carbono-12." }],
      },
    },
    {
      title: "Reparte el boro",
      done: solved,
      tutor: {
        say: ["El boro natural es una mezcla de boro-10 y boro-11. Reparte las abundancias para que la masa media sea 10,8 u."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "10,8 está mucho más cerca de 11 que de 10: el boro-11 tiene que ser el más abundante." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq3-07" title="Isótopos y masa atómica media" level="Física y Química · 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · mismos protones, otros neutrones">Mismo elemento, distinta masa</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El cloro-35 y el cloro-37 tienen los dos 17 protones. El primero tiene 18 neutrones; el segundo, 20.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Algunos isótopos son radiactivos, como el carbono-14 o el uranio-235, y se usan en datación, medicina y energía nuclear.</p>
                    <Note tone="blue">En la naturaleza, cada elemento es una mezcla de isótopos en proporciones fijas.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Núcleos de cloro-35 y cloro-37">
                    <Atom cx={140} cy={150} protons={17} neutrons={18} electrons={0} scale={1.6} />
                    <text x={140} y={250} textAnchor="middle" fontSize={15} fill={C.ink}>
                      cloro-35 · 17 p + 18 n
                    </text>
                    <g>
                      <Atom cx={340} cy={150} protons={17} neutrons={20} electrons={0} scale={1.6} />
                      <text x={340} y={250} textAnchor="middle" fontSize={15} fill={C.ink}>
                        cloro-37 · 17 p + 20 n
                      </text>
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · media ponderada">Masa atómica media</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\bar{m} = \dfrac{m_1 \cdot \%_1 + m_2 \cdot \%_2}{100}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El cloro tiene un 75 % de cloro-35 y un 25 % de cloro-37:</p>
                    <Formula tex="\bar{m} = \dfrac{35 \cdot 75 + 37 \cdot 25}{100} = 35{,}5\ \text{u}" />
                    <Note tone="green">La media se acerca al isótopo más abundante, como el punto de apoyo de una balanza.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Balanza de los isótopos del cloro con el apoyo en la masa media">
                    <Lever lo={35} hi={37} a={beat >= 1 ? 75 : 50} y={220} />
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Reparte el boro</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El boro natural tiene dos isótopos: boro-10 (10 u) y boro-11 (11 u). Su masa atómica en la tabla es 10,8 u. ¿Qué porcentaje hay de cada uno?</p>
                <p className="nb-caption">Arrastra la separación de la barra del 100 %. El apoyo de la balanza marca la masa media.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: abundancias del boro para una masa media de 10,8 u">
                  <rect x={BX(0)} y={30} width={BX(state.a) - BX(0)} height={30} fill={`${C.derivative}55`} stroke={C.derivative} />
                  <rect x={BX(state.a)} y={30} width={BX(100) - BX(state.a)} height={30} fill={`${C.curve}55`} stroke={C.curve} />
                  <text x={BX(0)} y={22} fontSize={12} fill={C.derivative}>
                    boro-10
                  </text>
                  <text x={BX(100)} y={22} textAnchor="end" fontSize={12} fill={C.curve}>
                    boro-11
                  </text>
                  <Lever lo={10} hi={11} a={state.a} y={215} target={TARGET_MASS} color={solved ? C.tangent : C.ink} />
                  <DraggablePoint
                    x={BX(state.a)}
                    y={45}
                    label={`Boro-10: ${state.a} %`}
                    color={C.point}
                    step={18}
                    onMove={(mx) => {
                      const a = Math.max(0, Math.min(100, Math.round((mx - BX(0)) / 18) * 5));
                      setState((s) => (s.a === a ? s : { a, checked: false }));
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
