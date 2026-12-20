"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { Pieza } from "./instrumentos";
import { Atom } from "../fq2/atomo";
import { BalanzaIsotopos, MaderaDatacion } from "./materiales";
import { hsub } from "../svg-sub";

/** Física y Química 3.º ESO · 02 El átomo y el sistema periódico · 3. Isótopos y masa atómica media. */

/** Reto: repartir las abundancias del boro (¹⁰B y ¹¹B) para que la masa media sea 10,8 u. */
export const TARGET_MASS = 10.8;

const sample = (a: number) => Array.from({length: 20}, (_, i) => i < a / 5);
type State = { light: boolean[]; checked: boolean };
const INITIAL: State = { light: sample(60), checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State> & { a?: number };
  if (Array.isArray(s.light) && s.light.length === 20 && s.light.every(v => typeof v === "boolean"))
    return { light: s.light, checked: s.checked === true };
  // Las versiones anteriores guardaban solo el porcentaje de boro-10.
  if (typeof s.a === "number" && Number.isInteger(s.a / 5) && s.a >= 0 && s.a <= 100)
    return { light: sample(s.a), checked: s.checked === true };
  return INITIAL;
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
  const mx = X(mean);
  const pillX = Math.max(145, Math.min(335, mx));
  const h1 = a * 0.95;
  const h2 = (100 - a) * 0.95;
  return (
    <g pointerEvents="none">
      {/* Regla graduada del brazo */}
      {[0, 0.25, 0.5, 0.75, 1].map((t) => {
        const tx = 90 + t * 300;
        return <line key={t} x1={tx} x2={tx} y1={y - 4} y2={y + 4} stroke={C.muted} strokeWidth={1.3} />;
      })}
      <line x1={X(lo)} x2={X(hi)} y1={y} y2={y} stroke={C.ink} strokeWidth={3} strokeLinecap="round" />

      {/* Platillos y columnas de abundancia */}
      <rect x={X(lo) - 22} y={y - 4} width={44} height={4} rx={2} fill={C.ink} />
      <rect x={X(hi) - 22} y={y - 4} width={44} height={4} rx={2} fill={C.ink} />
      {h1 > 0 && <rect x={X(lo) - 18} y={y - 4 - h1} width={36} height={h1} rx={4} fill={`${C.derivative}44`} stroke={C.derivative} strokeWidth={1.5} />}
      {h2 > 0 && <rect x={X(hi) - 18} y={y - 4 - h2} width={36} height={h2} rx={4} fill={`${C.curve}44`} stroke={C.curve} strokeWidth={1.5} />}

      <text x={X(lo)} y={y - 10 - h1} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={C.derivative}>
        {`${a} %`}
      </text>
      <text x={X(hi)} y={y - 10 - h2} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={C.curve}>
        {`${100 - a} %`}
      </text>

      <text x={X(lo)} y={y + 18} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.derivative}>
        {`${lo} u`}
      </text>
      <text x={X(hi)} y={y + 18} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.curve}>
        {`${hi} u`}
      </text>

      {/* Marcador de tabla */}
      {target !== undefined && (
        <g>
          <line x1={X(target)} x2={X(target)} y1={y - 14} y2={y + 62} stroke={C.secant} strokeDasharray="4 4" strokeWidth={1.5} />
          <rect x={X(target) - 52} y={y + 64} width={104} height={24} rx={12} fill={`${C.secant}1a`} stroke={C.secant} strokeOpacity={0.5} />
          <text x={X(target)} y={y + 80} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.secant}>
            {`tabla: ${num(target)} u`}
          </text>
        </g>
      )}

      {/* Fulcro de la media */}
      <path d={`M${mx},${y + 2} l-11,18 h22 z`} fill={color} />
      <rect x={pillX - 52} y={y + 24} width={104} height={26} rx={13} fill={`${color}18`} stroke={color} strokeOpacity={0.55} />
      <text x={pillX} y={y + 41} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={color}>
        {`media ${num(mean)} u`}
      </text>
    </g>
  );
}


export default function L07Isotopos() {
  const [state, setState] = useNotebookState("fq3-07", INITIAL, validate);
  const a = 5 * state.light.filter(Boolean).length;
  const result = state.checked ? checkBoron(a) : null;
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
    <Notebook lessonId="fq3-07" title="Isótopos y masa atómica media" level="Física y Química; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; mismos protones, otros neutrones">Mismo elemento, distinta masa</PageHeading>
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
                    <g pointerEvents="none">
                      <rect x={16} y={16} width={206} height={194} rx={11} fill="#fffef7" stroke={C.curve} strokeOpacity={0.4} strokeWidth={1.3} />
                      <text x={119} y={40} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.curve}>
                        {hsub("³⁵₁₇Cl · cloro-35")}
                      </text>
                      <Atom cx={119} cy={116} protons={17} neutrons={18} electrons={0} scale={1.35} />
                      <text x={119} y={196} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.ink}>
                        17 p + 18 n
                      </text>

                      <rect x={258} y={16} width={206} height={194} rx={11} fill="#fffef7" stroke={C.derivative} strokeOpacity={0.4} strokeWidth={1.3} />
                      <text x={361} y={40} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.derivative}>
                        {hsub("³⁷₁₇Cl · cloro-37")}
                      </text>
                      <Atom cx={361} cy={116} protons={17} neutrons={20} electrons={0} scale={1.35} />
                      <text x={361} y={196} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.ink}>
                        17 p + 20 n
                      </text>

                      <rect x={186} y={96} width={108} height={36} rx={18} fill="#fffef7" stroke={C.tangent} strokeWidth={1.4} />
                      <text x={240} y={113} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.tangent}>
                        mismo Z = 17
                      </text>
                      <text x={240} y={126} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.muted}>
                        +2 neutrones
                      </text>
                    </g>

                    {beat >= 1 && (
                      <g pointerEvents="none">
                        <rect x={16} y={224} width={448} height={78} rx={10} fill={`${C.secant}10`} stroke={C.secant} strokeOpacity={0.4} strokeWidth={1.3} />
                        <MaderaDatacion x={64} y={263} w={50} />
                        <text x={108} y={256} fontSize={14} fontWeight={700} fill={C.secant}>
                          {hsub("¹⁴C · datación de madera")}
                        </text>
                        <text x={108} y={278} fontSize={12.5} fill={C.ink}>
                          Tras la muerte del árbol, la cantidad de carbono-14 disminuye.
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
              <PageHeading eyebrow="Explicar; media ponderada">Masa atómica media</PageHeading>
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
                    <g pointerEvents="none">
                      <rect x={20} y={18} width={440} height={60} rx={10} fill="#fffef7" stroke="#264e822e" strokeWidth={1.3} />
                      <BalanzaIsotopos x={58} y={48} w={54} h={40} opacity={0.9} />
                      <text x={268} y={53} textAnchor="middle" fontSize={13.5} fontWeight={600} fill={beat >= 1 ? C.tangent : C.curve}>
                        {hsub(beat >= 1 ? "75 % de ³⁵Cl → el apoyo se acerca a 35 u (35,5 u)" : "50 % y 50 % → equilibrio justo en el centro (36 u)")}
                      </text>
                    </g>
                    <Lever lo={35} hi={37} a={beat >= 1 ? 75 : 50} y={214} color={beat >= 1 ? C.tangent : C.curve} />
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reparte el boro</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El boro natural tiene dos isótopos: boro-10 (10 u) y boro-11 (11 u). Su masa atómica en la tabla es 10,8 u. ¿Qué porcentaje hay de cada uno?</p>
                <p className="nb-caption">Cada ficha representa un 5 % de la muestra. Púlsala para intercambiar un átomo de boro-10 por uno de boro-11 o al revés. Busca que el apoyo coincida con la marca de la tabla.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: abundancias del boro para una masa media de 10,8 u">
                  {state.light.map((light, i) => {
                    const color = light ? C.derivative : C.curve;
                    return (
                      <g key={i} transform={`translate(${42 + i % 10 * 44} ${27 + Math.floor(i / 10) * 44})`}>
                        <Pieza label={`Ficha ${i+1}, boro-${light ? 10 : 11}`} onPress={() =>
                          setState(s => ({ light: s.light.map((v, j) => i === j ? !v : v), checked: false }))}>
                          <rect x={-20} y={-20} width={40} height={40} rx={10} fill={light ? "#fff0df" : "#e2f2ff"} stroke={color} />
                          <text x={-2} y={-2} textAnchor="end" fill={color} fontSize={12} fontWeight={700}>{light ? 10 : 11}</text>
                          <text x={5} y={9} textAnchor="middle" fill={color} fontSize={20} fontWeight={700}>B</text>
                        </Pieza>
                      </g>
                    );
                  })}
                  <text x={240} y={135} textAnchor="middle" fontSize={14} fill={C.derivative}>{a / 5} de boro-10</text>
                  <text x={240} y={158} textAnchor="middle" fontSize={14} fill={C.curve}>{20 - a / 5} de boro-11</text>
                  <Lever lo={10} hi={11} a={a} y={222} target={TARGET_MASS} color={solved ? C.tangent : C.ink} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
