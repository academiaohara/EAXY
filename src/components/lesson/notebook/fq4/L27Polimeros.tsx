"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Rail } from "../fq2/atomo";

/** Física y Química 4.º ESO · 06 Química del carbono · 5. Polímeros y biomoléculas. */

/** Reto: un trozo de cadena de polietileno de 280 u. Cada eslabón −CH₂−CH₂− pesa 28 u: 10 eslabones. */
export const MONOMER_U = 28;
export const TARGET_U = 280;
export const MAX_LINKS = 12;

type State = { n: number; checked: boolean };
const INITIAL: State = { n: 3, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.n === "number" && Number.isInteger(s.n) && s.n >= 0 && s.n <= MAX_LINKS;
  return { n: ok ? (s.n as number) : 3, checked: s.checked === true };
};

export const chainMass = (n: number) => n * MONOMER_U;

export function checkChain(n: number) {
  const m = chainMass(n);
  if (m === TARGET_U) return { ok: true, message: "Conseguido: 10 eslabones de etileno · 28 u = 280 u. El grado de polimerización es 10." };
  return { ok: false, message: `${n} eslabones pesan ${n} · 28 = ${m} u. La cadena tiene que pesar 280 u.` };
}

/** Cadena de eslabones (bolas unidas) en dos filas. */
function Links({ n, color, y0 = 90 }: { n: number; color: string; y0?: number }) {
  const per = 6;
  const pos = (i: number) => {
    const row = Math.floor(i / per);
    const col = i % per;
    return { x: 90 + (row % 2 === 0 ? col : per - 1 - col) * 60, y: y0 + row * 60 };
  };
  return (
    <g>
      {Array.from({ length: Math.max(0, n - 1) }, (_, i) => (
        <line key={`l${i}`} x1={pos(i).x} y1={pos(i).y} x2={pos(i + 1).x} y2={pos(i + 1).y} stroke={C.ink} strokeWidth={2} />
      ))}
      {Array.from({ length: n }, (_, i) => (
        <g key={i}>
          <rect x={pos(i).x - 20} y={pos(i).y - 12} width={40} height={24} rx={12} fill={`${color}44`} stroke={color} />
          <text x={pos(i).x} y={pos(i).y + 4} textAnchor="middle" fontSize={10} fill={C.ink}>
            C₂H₄
          </text>
        </g>
      ))}
    </g>
  );
}

export default function L27Polimeros() {
  const [state, setState] = useNotebookState("fq4-27", INITIAL, validate);
  const result = state.checked ? checkChain(state.n) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Monómeros y polímeros",
      beats: 2,
      tutor: {
        say: ["Un polímero es una molécula gigante formada por la repetición de una unidad pequeña, el monómero."],
        doubts: [{ id: "plasticos", label: "¿Todos los plásticos son polímeros?", message: "Sí: polietileno, PVC, poliestireno, PET… Cambia el monómero y con él las propiedades." }],
      },
    },
    {
      title: "Biomoléculas",
      beats: 3,
      tutor: {
        say: ["Los seres vivos también están hechos de polímeros naturales."],
        doubts: [{ id: "adn", label: "¿El ADN también?", message: "Sí: es un polímero de nucleótidos. Su secuencia guarda la información genética." }],
      },
    },
    {
      title: "Alarga la cadena de polietileno",
      done: solved,
      tutor: {
        say: ["Añade eslabones de etileno hasta que el trozo de cadena pese 280 u."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Cada eslabón C₂H₄ pesa 2 · 12 + 4 · 1 = 28 u." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq4-27" title="Polímeros y biomoléculas" level="Física y Química · 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · eslabones que se repiten">Monómeros y polímeros</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En la polimerización del etileno se abre el doble enlace y los monómeros se enganchan uno tras otro.</p>
                    <Formula tex="n\ \text{CH}_2{=}\text{CH}_2 \rightarrow (\text{−CH}_2\text{−CH}_2\text{−})_n" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>n, el <strong>grado de polimerización</strong>, puede ser de miles. La masa de la cadena es n · masa del monómero.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Monómeros de etileno que se unen en cadena">
                    <Links n={beat >= 1 ? 9 : 3} color={C.curve} y0={110} />
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · polímeros naturales">Biomoléculas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Glúcidos</strong>: el almidón y la celulosa son cadenas de glucosa.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Proteínas</strong>: cadenas de aminoácidos. Hay 20 tipos distintos.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p><strong>Ácidos nucleicos</strong>: ADN y ARN, cadenas de nucleótidos.</p>
                    <Note tone="blue">Los lípidos no forman cadenas largas: no son polímeros.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Polímeros naturales y sus monómeros">
                    {[
                      ["almidón", "glucosa"],
                      ["proteína", "aminoácidos"],
                      ["ADN", "nucleótidos"],
                    ].map(([p, m], i) => (
                      <g key={p} opacity={beat >= i ? 1 : 0.15}>
                        {Array.from({ length: 6 }, (_, k) => (
                          <circle key={k} cx={70 + k * 26} cy={90 + i * 70} r={10} fill={`${[C.curve, C.derivative, C.secant][i]}55`} stroke={[C.curve, C.derivative, C.secant][i]} />
                        ))}
                        <text x={250} y={95 + i * 70} fontSize={15} fill={C.ink}>
                          {`${p} ← ${m}`}
                        </text>
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Alarga la cadena de polietileno</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un trozo de cadena de polietileno pesa 280 u. ¿Cuántos eslabones de etileno (C₂H₄) tiene? (C = 12 u, H = 1 u)</p>
                <p className="nb-caption">Arrastra el punto del carril para añadir o quitar eslabones.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: eslabones de una cadena de polietileno de 280 u">
                  <Links n={state.n} color={solved ? C.tangent : C.curve} y0={60} />
                  <Rail x0={120} y={280} width={240} value={state.n} max={MAX_LINKS} label="eslabones" color={solved ? C.tangent : C.curve} onChange={(n) => setState((s) => (s.n === n ? s : { n, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
