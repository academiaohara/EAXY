"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { hsub } from "../svg-sub";
import { Feedback } from "../derivadas-1bach/shared";
import { Control } from "../fq4/laboratorio";
import { Arrow } from "../fq2/fuerzas";
import { AlcalinoAguaSketch, GloboHelioSketch, LingoteAluminioSketch, SalCristalSketch } from "./tema2-sketches";

/** Física y Química 1.º Bachillerato · 02 Sistema periódico · 3. Reactividad y estructura electrónica. */

/** Reto: formar el óxido de aluminio con iones Al³⁺ (grupo 13) y O²⁻ (grupo 16) → Al₂O₃. */
export const Q_AL = 3;
export const Q_O = -2;
export const MAX = 4;

type State = { al: number; o: number; checked: boolean };
const INITIAL: State = { al: 1, o: 1, checked: false };
const inRange = (v: unknown) => typeof v === "number" && Number.isInteger(v) && v >= 0 && v <= MAX;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return inRange(s.al) && inRange(s.o) ? { al: s.al as number, o: s.o as number, checked: s.checked === true } : INITIAL;
};

/** Carga típica del ion según el grupo (elementos representativos). */
export function ionCharge(group: number) {
  if (group <= 2) return group;
  if (group === 13) return 3;
  if (group >= 15 && group <= 17) return group - 18;
  return 0;
}
export const netCharge = (al: number, o: number) => al * Q_AL + o * Q_O;
const signed = (q: number) => (q > 0 ? `+${q}` : q < 0 ? `−${-q}` : "0");

const SUB: Record<string, string> = { "0": "₀", "1": "₁", "2": "₂", "3": "₃", "4": "₄", "5": "₅", "6": "₆", "7": "₇", "8": "₈", "9": "₉" };
const sub = (n: number) =>
  n <= 1
    ? ""
    : String(n)
        .split("")
        .map((c) => SUB[c])
        .join("");

export function checkAlumina(al: number, o: number) {
  if (al === 0 || o === 0) return { ok: false, message: "Un óxido de aluminio necesita los dos iones: Al³⁺ y O²⁻." };
  const q = netCharge(al, o);
  if (q !== 0) return { ok: false, message: `Carga total = ${al} · (+3) + ${o} · (−2) = ${signed(q)}. Un compuesto iónico es neutro.` };
  return {
    ok: true,
    message:
      "Conseguido: 2 · (+3) + 3 · (−2) = 0, Al₂O₃. El aluminio pierde sus 3 electrones de valencia y el oxígeno gana 2 para el octeto. Es un óxido anfótero: reacciona con ácidos y con bases.",
  };
}

/** Puntos de valencia alrededor de un símbolo, en las cuatro direcciones (de dos en dos). */
function Lewis({ x, y, sym, dots, color }: { x: number; y: number; sym: string; dots: number; color: string }) {
  const SPOTS = [
    [0, -24, -5],
    [30, 0, -5],
    [0, 24, -5],
    [-30, 0, -5],
    [0, -24, 5],
    [30, 0, 5],
    [0, 24, 5],
    [-30, 0, 5],
  ];
  return (
    <g>
      <text x={x} y={y + 8} textAnchor="middle" fontSize={24} fontWeight={700} fill={C.ink}>
        {hsub(sym)}
      </text>
      {SPOTS.slice(0, dots).map(([dx, dy, o], i) => (
        <circle key={i} cx={x + dx + (dy === 0 ? 0 : o)} cy={y + dy + (dx === 0 ? 0 : o)} r={3.5} fill={color} />
      ))}
    </g>
  );
}

export default function L07Reactividad() {
  const [state, setState] = useNotebookState("fq1b-07", INITIAL, validate);
  const result = state.checked ? checkAlumina(state.al, state.o) : null;
  const solved = result?.ok === true;
  const set = (key: "al" | "o") => (v: number) => setState((s) => (s[key] === v ? s : { ...s, [key]: v, checked: false }));
  const q = netCharge(state.al, state.o);
  const tilt = q === 0 ? 0 : q > 0 ? -12 : 12;
  const formula = state.al > 0 && state.o > 0 ? `Al${sub(state.al)}O${sub(state.o)}` : "faltan iones";

  const pages: NotebookPage[] = [
    {
      title: "El octeto y la carga de los iones",
      beats: 2,
      tutor: {
        say: ["Los elementos reaccionan para quedarse con la configuración de un gas noble: ocho electrones en la capa externa."],
        doubts: [
          { id: "h", label: "¿El hidrógeno también busca ocho?", message: "No: el H, el Li y el Be se quedan como el helio, con 2 electrones." },
        ],
      },
    },
    {
      title: "Reactividad en los grupos",
      beats: 2,
      tutor: {
        say: ["En un grupo, la reactividad cambia con lo fácil que es perder o ganar electrones."],
        doubts: [
          {
            id: "desplaza",
            label: "¿Por qué el cloro desplaza al bromo?",
            message: "El cloro es más electronegativo y oxidante: Cl₂ + 2 NaBr → 2 NaCl + Br₂. El bromo no puede desplazar al cloro.",
          },
        ],
      },
    },
    {
      title: "Forma el óxido de aluminio",
      done: solved,
      tutor: {
        say: ["El aluminio está en el grupo 13 y el oxígeno en el 16. Junta iones hasta que el compuesto sea neutro, con los menos posibles."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Al³⁺ y O²⁻: busca el número más pequeño que sea múltiplo de 3 y de 2." }],
      },
    },
  ];

  return (
    <Notebook
      lessonId="fq1b-07"
      title="Reactividad y estructura electrónica"
      level="Física y Química; 1.º Bachillerato"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; regla del octeto">El octeto y la carga de los iones</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Los gases nobles (ns² np⁶) tienen la capa de valencia llena y casi no reaccionan. Los demás buscan esa configuración.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Los metales pierden electrones y forman cationes; los no metales los ganan y forman aniones.</p>
                    <Note tone="blue">Grupo 1: +1 · 2: +2 · 13: +3 · 15: −3 · 16: −2 · 17: −1.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Sodio y cloro alcanzan el octeto">
                    <rect x={18} y={14} width={444} height={292} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                    <rect x={32} y={26} width={236} height={22} rx={11} fill="#fffef7" stroke="#d9d0be" />
                    <text x={150} y={41} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.ink}>
                      Regla del octeto: hacia gas noble
                    </text>
                    <GloboHelioSketch x={426} y={48} w={42} opacity={0.9} />

                    <rect x={40} y={66} width={152} height={172} rx={10} fill="#fffef7" stroke={beat >= 1 ? C.curve : "#d9d0be"} strokeWidth={1.4} />
                    <Lewis x={116} y={136} sym={beat >= 1 ? "Na⁺" : "Na"} dots={beat >= 1 ? 0 : 1} color={C.curve} />
                    <text x={116} y={208} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.muted}>
                      {hsub(beat >= 1 ? "configuración del Ne" : "grupo 1 · 3s¹")}
                    </text>

                    <rect
                      x={256}
                      y={66}
                      width={152}
                      height={172}
                      rx={10}
                      fill="#fffef7"
                      stroke={beat >= 1 ? C.derivative : "#d9d0be"}
                      strokeWidth={1.4}
                    />
                    <Lewis x={332} y={136} sym={beat >= 1 ? "Cl⁻" : "Cl"} dots={beat >= 1 ? 8 : 7} color={C.derivative} />
                    <text x={332} y={208} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.muted}>
                      {hsub(beat >= 1 ? "configuración del Ar" : "grupo 17 · 3s² 3p⁵")}
                    </text>

                    {beat >= 1 && (
                      <g>
                        <Arrow x1={196} y1={136} x2={252} y2={136} color={C.curve} />
                        <rect x={182} y={96} width={84} height={22} rx={10} fill="#fffef7" stroke={C.curve} />
                        <text x={224} y={111} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.curve}>
                          {hsub("cede 1 e⁻")}
                        </text>
                        <SalCristalSketch x={426} y={256} w={46} />
                        <rect x={120} y={258} width={220} height={28} rx={10} fill="#fffef7" stroke="#d9d0be" />
                        <text x={230} y={276} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                          Cristal iónico de NaCl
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
              <PageHeading eyebrow="Explicar; alcalinos y halógenos">Reactividad en los grupos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Los alcalinos reaccionan con el agua con más violencia cuanto más abajo: la energía de ionización baja y pierden el electrón
                      antes.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Los halógenos van al revés: son menos reactivos hacia abajo, porque baja su electronegatividad. Uno desplaza al de debajo:</p>
                    <Formula tex="\mathrm{Cl_2 + 2\,NaBr \to 2\,NaCl + Br_2}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reactividad de alcalinos y halógenos al bajar en el grupo">
                    <rect x={16} y={14} width={216} height={292} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                    <rect x={34} y={24} width={180} height={22} rx={11} fill="#fffef7" stroke="#d9d0be" />
                    <text x={124} y={39} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.ink}>
                      Alcalinos (grupo 1)
                    </text>
                    {["Li", "Na", "K", "Rb"].map((s, i) => (
                      <g key={s}>
                        <rect
                          x={46}
                          y={58 + i * 48}
                          width={44}
                          height={38}
                          rx={6}
                          fill={`${C.curve}${["22", "44", "77", "aa"][i]}`}
                          stroke={C.curve}
                        />
                        <text x={68} y={82 + i * 48} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.ink}>
                          {s}
                        </text>
                      </g>
                    ))}
                    <Arrow x1={116} y1={66} x2={116} y2={236} color={C.curve} />
                    <AlcalinoAguaSketch x={174} y={150} w={60} />
                    <rect x={30} y={262} width={188} height={26} rx={10} fill="#fffef7" stroke={C.curve} />
                    <text x={124} y={279} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.curve}>
                      más reactivo ↓ (pierde e⁻)
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={248} y={14} width={216} height={292} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                        <rect x={266} y={24} width={180} height={22} rx={11} fill="#fffef7" stroke="#d9d0be" />
                        <text x={356} y={39} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.ink}>
                          Halógenos (grupo 17)
                        </text>
                        {["F", "Cl", "Br", "I"].map((s, i) => (
                          <g key={s}>
                            <rect
                              x={278}
                              y={58 + i * 48}
                              width={44}
                              height={38}
                              rx={6}
                              fill={`${C.derivative}${["aa", "77", "44", "22"][i]}`}
                              stroke={C.derivative}
                            />
                            <text x={300} y={82 + i * 48} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.ink}>
                              {s}
                            </text>
                          </g>
                        ))}
                        <Arrow x1={348} y1={236} x2={348} y2={66} color={C.derivative} />
                        <rect x={366} y={120} width={84} height={54} rx={8} fill="#fffef7" stroke={C.derivative} />
                        <text x={408} y={142} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={C.ink}>
                          {hsub("Cl₂ desplaza")}
                        </text>
                        <text x={408} y={158} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={C.derivative}>
                          {hsub("al Br⁻ y al I⁻")}
                        </text>
                        <rect x={262} y={262} width={188} height={26} rx={10} fill="#fffef7" stroke={C.derivative} />
                        <text x={356} y={279} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.derivative}>
                          más reactivo ↑ (capta e⁻)
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Forma el óxido de aluminio</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  El aluminio (grupo 13) y el oxígeno (grupo 16) forman un óxido iónico. Junta los iones necesarios para que sea neutro, con los
                  mínimos posibles.
                </p>
                <p className="nb-caption">Añade iones hasta equilibrar las cargas. Para retirar uno, pulsa sobre él.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: iones de aluminio y de oxígeno">
                  <rect x={12} y={10} width={302} height={152} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.3} />
                  <LingoteAluminioSketch x={286} y={38} w={42} opacity={0.85} />
                  {Array.from({ length: state.al }, (_, i) => (
                    <Control key={i} label={`Retirar aluminio ${i + 1}`} act={() => set("al")(state.al - 1)}>
                      <circle cx={46 + i * 64} cy={52} r={19} fill={`${C.curve}33`} stroke={solved ? C.tangent : C.curve} strokeWidth={1.8} />
                      <text x={46 + i * 64} y={57} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.ink}>
                        {hsub("Al³⁺")}
                      </text>
                    </Control>
                  ))}
                  {Array.from({ length: state.o }, (_, i) => (
                    <Control key={i} label={`Retirar oxígeno ${i + 1}`} act={() => set("o")(state.o - 1)}>
                      <circle
                        cx={46 + i * 64}
                        cy={120}
                        r={27}
                        fill={`${C.derivative}33`}
                        stroke={solved ? C.tangent : C.derivative}
                        strokeWidth={1.8}
                      />
                      <text x={46 + i * 64} y={125} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.ink}>
                        {hsub("O²⁻")}
                      </text>
                    </Control>
                  ))}

                  <rect x={322} y={10} width={146} height={152} rx={12} fill="#faf6ec" stroke={solved ? C.tangent : "#d9d0be"} strokeWidth={1.5} />
                  <rect x={334} y={20} width={122} height={24} rx={8} fill="#fffef7" stroke="#d9d0be" />
                  <text x={395} y={36} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={solved ? C.tangent : C.ink}>
                    {hsub(formula)}
                  </text>

                  <g transform={`rotate(${tilt} 395 94)`}>
                    <line x1={345} y1={94} x2={445} y2={94} stroke={C.ink} strokeWidth={2.5} strokeLinecap="round" />
                    <text x={352} y={84} textAnchor="middle" fontSize={11} fontWeight={700} fill={C.curve}>
                      {`+${state.al * Q_AL}`}
                    </text>
                    <text x={438} y={84} textAnchor="middle" fontSize={11} fontWeight={700} fill={C.derivative}>
                      {`−${state.o * Math.abs(Q_O)}`}
                    </text>
                  </g>
                  <polygon points="395,96 385,118 405,118" fill={q === 0 && state.al > 0 && state.o > 0 ? C.tangent : C.muted} />
                  <rect
                    x={334}
                    y={128}
                    width={122}
                    height={22}
                    rx={8}
                    fill={q === 0 && state.al > 0 && state.o > 0 ? `${C.tangent}1c` : "#fffef7"}
                    stroke={q === 0 && state.al > 0 && state.o > 0 ? C.tangent : "#d9d0be"}
                  />
                  <text
                    x={395}
                    y={143}
                    textAnchor="middle"
                    fontSize={11}
                    fontWeight={700}
                    fill={q === 0 && state.al > 0 && state.o > 0 ? C.tangent : C.ink}
                  >
                    {q === 0 && state.al > 0 && state.o > 0 ? "neutro ✓" : `carga: ${signed(q)}`}
                  </text>

                  <rect
                    x={12}
                    y={172}
                    width={456}
                    height={36}
                    rx={10}
                    fill="#fffef7"
                    stroke={q === 0 && state.al > 0 && state.o > 0 ? C.tangent : "#d9d0be"}
                    strokeWidth={1.4}
                  />
                  <text
                    x={240}
                    y={195}
                    textAnchor="middle"
                    fontSize={14.5}
                    fontWeight={600}
                    fill={q === 0 && state.al > 0 && state.o > 0 ? C.tangent : C.ink}
                  >
                    {`carga total: ${state.al} · (+3) + ${state.o} · (−2) = ${signed(q)}`}
                  </text>

                  <Control label="Añadir aluminio" act={() => set("al")(state.al + 1)} disabled={state.al >= MAX}>
                    <rect x={28} y={245} width={200} height={42} rx={12} fill={C.curve + "14"} stroke={C.curve} />
                    <text x={128} y={271} textAnchor="middle" fill={C.curve} fontSize={14} fontWeight={650}>
                      Añadir aluminio
                    </text>
                  </Control>
                  <Control label="Añadir oxígeno" act={() => set("o")(state.o + 1)} disabled={state.o >= MAX}>
                    <rect x={252} y={245} width={200} height={42} rx={12} fill={C.derivative + "14"} stroke={C.derivative} />
                    <text x={352} y={271} textAnchor="middle" fill={C.derivative} fontSize={14} fontWeight={650}>
                      Añadir oxígeno
                    </text>
                  </Control>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
