"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";
import { Charge } from "./electrico";

/** Física 2.º Bachillerato · 2 Campo eléctrico · 2. Líneas de campo, flujo y teorema de Gauss. */

/** Reto: cuatro cargas a 1,2; 2,2; 3,2 y 4,2 cm de un centro, de +2q, −3q, +q y +3q. Una esfera de radio r centrada allí
 *  encierra las que están más cerca que r. Φ = Q_int / ε₀ es nulo si encierra las tres primeras (2 − 3 + 1 = 0): r = 3,5 o 4 cm. */
export const CHARGES = [
  { d: 1.2, q: 2, deg: -30 },
  { d: 2.2, q: -3, deg: 160 },
  { d: 3.2, q: 1, deg: 250 },
  { d: 4.2, q: 3, deg: 20 },
] as const;
export const R_MIN = 1.5;
export const R_MAX = 5;
export const R_STEP = 0.5;

type State = { r: number; checked: boolean };
const INITIAL: State = { r: R_MIN, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.r === "number" && s.r >= R_MIN && s.r <= R_MAX && Number.isInteger(s.r / R_STEP);
  return { r: ok ? (s.r as number) : R_MIN, checked: s.checked === true };
};

/** Carga encerrada por la esfera de radio r cm, en unidades de q. Φ = Q_int / ε₀. */
export const enclosed = (r: number) => CHARGES.filter((c) => c.d < r).reduce((sum, c) => sum + c.q, 0);

/** Carga en unidades de q con su signo: +2q, −q, 0. */
export const qText = (n: number) => (n === 0 ? "0" : `${n > 0 ? "+" : "−"}${Math.abs(n) === 1 ? "" : Math.abs(n)}q`);

export function checkFlux(r: number) {
  const q = enclosed(r);
  if (q === 0)
    return { ok: true, message: `Conseguido: con r = ${num(r)} cm la esfera encierra +2q, −3q y +q, que suman cero. El flujo es nulo aunque haya campo en la superficie: entran tantas líneas como salen. Entre 3,2 y 4,2 cm da igual el radio.` };
  return { ok: false, message: `Con r = ${num(r)} cm la carga encerrada es ${qText(q)}: el flujo vale ${qText(q)} / ε₀, no cero.` };
}

/** Dibujo del reto: centro en (200, 150), 1 cm = 26 px. */
const O = { x: 200, y: 150 };
const PX = 26;
const at = (d: number, deg: number) => ({ x: O.x + d * PX * Math.cos((deg * Math.PI) / 180), y: O.y + d * PX * Math.sin((deg * Math.PI) / 180) });

export default function L08Gauss() {
  const [state, setState] = useNotebookState("fis2b-08", INITIAL, validate);
  const result = state.checked ? checkFlux(state.r) : null;
  const solved = result?.ok === true;
  const q = enclosed(state.r);

  const pages: NotebookPage[] = [
    {
      title: "Líneas de campo y flujo",
      beats: 3,
      tutor: {
        say: ["Las líneas de campo dibujan el campo: su dirección en cada punto y, por lo juntas que van, su intensidad."],
        doubts: [{ id: "cruzan", label: "¿Pueden cruzarse dos líneas?", message: "No: en cada punto el campo tiene una sola dirección. Si dos líneas se cruzaran, habría dos direcciones en el mismo punto." }],
      },
    },
    {
      title: "Teorema de Gauss",
      beats: 3,
      tutor: {
        say: ["El flujo a través de una superficie cerrada solo depende de la carga que hay dentro, no de su forma ni de su tamaño."],
        doubts: [{ id: "fuera", label: "¿Y las cargas de fuera?", message: "Sus líneas entran por un lado y salen por otro: aportan flujo nulo. Cambian el campo en la superficie, pero no el flujo total." }],
      },
    },
    {
      title: "Flujo nulo",
      done: solved,
      tutor: {
        say: ["Agranda o encoge la esfera hasta que el flujo eléctrico a través de ella sea cero."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Φ = Q interior / ε₀. Suma las cargas que quedan dentro de la esfera y busca un radio con suma cero." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fis2b-08" title="Líneas de campo, flujo y teorema de Gauss" level="Física; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; Φ = E·S·cos θ">Líneas de campo y flujo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Las líneas de campo salen de las cargas positivas y entran en las negativas. Donde van más juntas, el campo es más intenso.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El flujo cuenta cuántas líneas atraviesan una superficie. Para un campo uniforme y una superficie plana:</p>
                    <Formula tex="\Phi = \vec E \cdot \vec S = E\,S\cos\theta" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>θ es el ángulo entre el campo y la normal a la superficie. Si la superficie es paralela al campo, no la atraviesa ninguna línea: Φ = 0.</p>
                    <Note tone="blue">El flujo se mide en N·m²/C.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Líneas de campo de un dipolo y una superficie atravesada por un campo uniforme">
                    <Charge x={90} y={110} sign={1} />
                    <Charge x={250} y={110} sign={-1} />
                    {[-50, -25, 0, 25, 50].map((h) => (
                      <path key={h} d={`M104,${110 + h * 0.3} Q170,${110 + h * 1.6} 236,${110 + h * 0.3}`} fill="none" stroke={C.derivative} strokeWidth={1.5} />
                    ))}
                    {beat >= 1 && [196, 256, 286].map((y) => <Arrow key={y} x1={300} y1={y} x2={440} y2={y} color={C.derivative} width={1.5} />)}
                    {beat >= 1 && <line x1={370} y1={188} x2={370} y2={290} stroke={C.point} strokeWidth={4} />}
                    {beat >= 2 && <Arrow x1={370} y1={226} x2={420} y2={226} color={C.point} label="normal" labelSide="tip" width={2.5} />}
                    {beat >= 1 && <text x={370} y={306} textAnchor="middle" fontSize={11} fill={C.point}>superficie S</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; Φ = Q interior / ε₀">Teorema de Gauss</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El flujo del campo eléctrico a través de cualquier superficie cerrada es la carga encerrada dividida por ε₀.</p>
                    <Formula tex="\Phi = \oint \vec E \cdot d\vec S = \dfrac{Q_{int}}{\varepsilon_0}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Sirve para calcular campos con simetría. Fuera de una esfera cargada, el campo es el de una carga puntual en su centro.</p>
                    <Formula tex="E\cdot 4\pi r^2 = \dfrac{Q}{\varepsilon_0} \;\Rightarrow\; E = k\,\dfrac{Q}{r^2}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Dentro de un conductor en equilibrio el campo es nulo: toda la carga está en su superficie. Es el fundamento de la jaula de Faraday.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Esfera cargada y superficie gaussiana a su alrededor">
                    <circle cx={240} cy={160} r={50} fill={`${C.derivative}22`} stroke={C.derivative} strokeWidth={2} />
                    {Array.from({ length: 8 }, (_, k) => {
                      const t = (k * Math.PI) / 4;
                      return <text key={k} x={240 + 42 * Math.cos(t)} y={164 + 42 * Math.sin(t)} textAnchor="middle" fontSize={11} fill={C.derivative}>+</text>;
                    })}
                    {beat >= 1 && <circle cx={240} cy={160} r={110} fill="none" stroke={C.point} strokeWidth={2} strokeDasharray="6 5" />}
                    {beat >= 1 && Array.from({ length: 8 }, (_, k) => {
                      const t = (k * Math.PI) / 4;
                      return <Arrow key={k} x1={240 + 112 * Math.cos(t)} y1={160 + 112 * Math.sin(t)} x2={240 + 140 * Math.cos(t)} y2={160 + 140 * Math.sin(t)} color={C.derivative} width={2} />;
                    })}
                    {beat >= 2 && <text x={240} y={165} textAnchor="middle" fontSize={12} fill={C.ink}>E = 0</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Flujo nulo</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Hay cuatro cargas alrededor del centro: +2q, −3q, +q y +3q. Cambia el radio de la esfera centrada allí hasta que el flujo eléctrico a través de ella sea nulo.</p>
                <p className="nb-caption">Arrastra el punto de la escala de radio. Las cargas de dentro quedan resaltadas.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: radio de una superficie gaussiana con flujo nulo">
                  <circle cx={O.x} cy={O.y} r={state.r * PX} fill={`${solved ? C.tangent : C.point}14`} stroke={solved ? C.tangent : C.point} strokeWidth={2} strokeDasharray="6 5" />
                  <circle cx={O.x} cy={O.y} r={3} fill={C.muted} />
                  {CHARGES.map((c) => {
                    const p = at(c.d, c.deg);
                    const inside = c.d < state.r;
                    return (
                      <g key={c.d} opacity={inside ? 1 : 0.45}>
                        <Charge x={p.x} y={p.y} sign={c.q > 0 ? 1 : -1} r={12} label={qText(c.q)} />
                      </g>
                    );
                  })}
                  <text x={460} y={40} textAnchor="end" fontSize={13} fill={solved ? C.tangent : C.ink}>
                    {q === 0 ? "Φ = 0" : `Φ = ${qText(q)} / ε₀`}
                  </text>
                  <text x={460} y={60} textAnchor="end" fontSize={12} fill={C.muted}>
                    {`carga dentro: ${qText(q)}`}
                  </text>
                  <Scale x0={180} y={300} width={180} min={R_MIN} max={R_MAX} step={R_STEP} value={state.r} label="radio" unit="cm" color={C.point} onChange={(v) => setState((s) => { const n = Math.round(v / R_STEP) * R_STEP; return s.r === n ? s : { r: n, checked: false }; })} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
