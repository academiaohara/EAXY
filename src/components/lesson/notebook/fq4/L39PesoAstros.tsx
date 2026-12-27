"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Control } from "./laboratorio";
import { plainRelation } from "../format";

import { hsub } from "../svg-sub";
import { LunaCrateresSketch, PersonaSketch, TierraSketch } from "./tema9-sketches";
/** Física y Química 4.º ESO · 09 Fuerzas gravitatorias · 2. Peso en los cuerpos celestes. */

/** Reto (g Tierra = 10 m/s²): construir un planeta donde una persona de 60 kg pese la mitad que en la Tierra. g = 10 · M / R² → M = 2, R = 2. */
export const G_EARTH = 10;
export const PERSON = 60;
export const MAX = 4;

type State = { m: number; r: number; checked: boolean };
const INITIAL: State = { m: 1, r: 1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = (v: unknown) => typeof v === "number" && Number.isInteger(v) && v >= 1 && v <= MAX;
  return ok(s.m) && ok(s.r) ? { m: s.m as number, r: s.r as number, checked: s.checked === true } : INITIAL;
};

/** Gravedad en la superficie de un planeta con M y R en múltiplos de los de la Tierra. */
export const surfaceG = (m: number, r: number) => (G_EARTH * m) / (r * r);
export const weightOn = (m: number, r: number, mass = PERSON) => mass * surfaceG(m, r);

export function checkPlanet(m: number, r: number) {
  const w = weightOn(m, r);
  if (w === 300)
    return {
      ok: true,
      message: "Conseguido: g = 10 · 2 / 2² = 5 m/s², y P = 60 · 5 = 300 N, la mitad que en la Tierra. La masa de la persona sigue siendo 60 kg.",
    };
  return {
    ok: false,
    message: `Con masa ×${m} y radio ×${r}: g = 10 · ${m} / ${r}² ${plainRelation(surfaceG(m, r))} m/s² y P ${plainRelation(w)} N. Tiene que pesar 300 N.`,
  };
}

export default function L39PesoAstros() {
  const [state, setState] = useNotebookState("fq4-39", INITIAL, validate);
  const result = state.checked ? checkPlanet(state.m, state.r) : null;
  const solved = result?.ok === true;
  const radius = state.r * 22;

  const pages: NotebookPage[] = [
    {
      title: "El peso es una fuerza gravitatoria",
      beats: 2,
      tutor: {
        say: ["Tu peso es la atracción gravitatoria del astro en el que estás. La masa no cambia; el peso, sí."],
        doubts: [
          {
            id: "bascula",
            label: "¿La báscula mide masa o peso?",
            message: "Mide la fuerza con que la empujas, es decir, tu peso, y la convierte a kilos suponiendo g de la Tierra.",
          },
        ],
      },
    },
    {
      title: "Otros astros",
      beats: 2,
      tutor: {
        say: ["La gravedad en la superficie depende de la masa del astro y de su radio."],
        doubts: [
          {
            id: "escape",
            label: "¿Qué es la velocidad de escape?",
            message: "La mínima para alejarse sin volver: √(2 G M / R). En la Tierra, unos 11,2 km/s.",
          },
        ],
      },
    },
    {
      title: "Diseña un planeta",
      done: solved,
      tutor: {
        say: ["Construye un planeta en el que una persona de 60 kg pese la mitad que en la Tierra."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "g = 10 · M / R² (en múltiplos de la Tierra). Busca M / R² = 1/2." }],
      },
    },
  ];

  return (
    <Notebook
      lessonId="fq4-39"
      title="Peso en los cuerpos celestes"
      level="Física y Química; 4.º ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; P = m g">El peso es una fuerza gravitatoria</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="m\,g = G\,\dfrac{M\,m}{R^2} \;\Rightarrow\; g = G\,\dfrac{M}{R^2}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con la masa y el radio de la Tierra sale g ≈ 9,8 m/s².</p>
                    <Note tone="blue">g no depende de tu masa: todos caemos igual.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Persona sobre la Tierra">
                    <g pointerEvents="none">
                      <rect x={22} y={16} width={436} height={284} rx={16} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                      <path d="M56,294 A240,240 0 0 1 424,294 Z" fill={`${C.curve}2c`} stroke={C.curve} strokeWidth={2} />
                      <TierraSketch x={93} y={114} w={58} opacity={0.9} />
                      <PersonaSketch x={240} y={187} w={48} />
                      <line x1={276} y1={164} x2={276} y2={208} stroke={C.derivative} strokeWidth={2.4} strokeLinecap="round" />
                      <path
                        d="M271,200 l5,8 l5,-8"
                        fill="none"
                        stroke={C.derivative}
                        strokeWidth={2.4}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <text x={286} y={190} fontSize={12} fontWeight={700} fill={C.derivative}>
                        P = m·g
                      </text>
                      {beat >= 1 && (
                        <>
                          <rect
                            x={144}
                            y={56}
                            width={192}
                            height={28}
                            rx={14}
                            fill="#fffef7"
                            stroke={C.curve}
                            strokeOpacity={0.5}
                            strokeWidth={1.2}
                          />
                          <text x={240} y={74} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.ink}>
                            {hsub("g ≈ 9,8 m/s² (hacia el centro)")}
                          </text>
                        </>
                      )}
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; Luna, Marte, Júpiter">Otros astros</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En la Luna, g ≈ 1,6 m/s²: pesarías unas seis veces menos.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En Marte, g ≈ 3,7 m/s²; en Júpiter, g ≈ 24,8 m/s².</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Gravedad en distintos astros">
                    <g pointerEvents="none">
                      <rect x={20} y={16} width={440} height={286} rx={16} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                      <rect x={38} y={32} width={404} height={254} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.2} />
                      <text x={54} y={52} fontSize={11.5} fontWeight={600} fill={C.muted}>
                        {hsub("g en superficie (m/s²)")}
                      </text>
                      {[5, 10, 15, 20, 25].map((g) => (
                        <line key={g} x1={54} x2={424} y1={260 - g * 8} y2={260 - g * 8} stroke="#efe9da" strokeDasharray="3 3" />
                      ))}
                      <line x1={54} x2={424} y1={260} y2={260} stroke={C.ink} strokeWidth={1.5} />
                      <LunaCrateresSketch x={105} y={196} w={42} opacity={0.85} />
                      {[
                        { n: "Luna", g: 1.6, color: C.muted },
                        { n: "Marte", g: 3.7, color: C.derivative },
                        { n: "Tierra", g: 9.8, color: C.curve },
                        { n: "Júpiter", g: 24.8, color: C.tangent },
                      ].map((a, i) => {
                        const x = 80 + i * 90;
                        const hBar = Number((a.g * 8).toFixed(2));
                        return (
                          <g key={a.n} opacity={beat >= 1 || i === 0 || i === 2 ? 1 : 0.16}>
                            <rect x={x} y={260 - hBar} width={50} height={hBar} rx={6} fill={`${a.color}48`} stroke={a.color} strokeWidth={1.6} />
                            <text x={x + 25} y={278} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                              {a.n}
                            </text>
                            <text x={x + 25} y={252 - hBar} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={a.color}>
                              {String(a.g).replace(".", ",")}
                            </text>
                          </g>
                        );
                      })}
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Diseña un planeta</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  En la Tierra, una persona de 60 kg pesa 600 N (g = 10 m/s²). Ajusta la masa y el radio de un planeta, en múltiplos de los de la
                  Tierra, para que allí pese la mitad.
                </p>
                <p className="nb-caption">
                  Elige la masa del planeta en la bandeja inferior. Arrastra el punto naranja de la superficie para modificar el radio. La persona
                  conserva sus 60 kg.
                </p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: planeta donde se pesa la mitad">
                  <rect x="14" y="6" width="452" height="228" rx="18" fill="#ecf4f8" stroke="#bfd3de" />
                  <g pointerEvents="none">
                    <g transform={`translate(170 134) scale(${radius / 80})`}>
                      <circle r="80" fill="#78b7db" stroke="#25557a" strokeWidth="2" />
                      <path
                        d="M-78 -9 Q-66 -46 -40 -56L-12 -54L-19 -34L-6 -15L-41 -8L-26 16L-30 47L-50 47L-61 16Z M16 -64L48 -52L69 -29L47 -8L25 -16L3 -37Z M26 9L55 7L58 29L38 53L8 40Z"
                        fill="#6ba784"
                      />
                      <path d="M0 -80 A80 80 0 0 1 0 80 Q100 0 0 -80" fill="#20567a" opacity=".23" />
                      <circle r="79" fill="none" stroke="#295577" strokeWidth="2" />
                    </g>
                    <g transform={`translate(170 ${134 - radius})`} stroke={C.ink} strokeWidth="3" strokeLinecap="round" fill="none">
                      <circle cy="-24" r="5" fill="#ffd7a3" strokeWidth="1.5" />
                      <path d="M0 -18v9L-5 0M0 -9L5 0M-8 -10L0 -16L8 -10" />
                    </g>
                    <path d={`M170 134h${radius}`} stroke="white" strokeWidth="2" strokeDasharray="4 2" />
                    <circle cx="170" cy="134" r="3" fill="white" />
                    <rect x="288" y="34" width="156" height="174" rx="16" stroke="#c3d6e0" fill="#fffef9" />
                    <text x="366" y="65" textAnchor="middle" fill={C.ink} fontSize="16">
                      Radio × {state.r}
                    </text>
                    <text x="366" y="94" textAnchor="middle" fill={C.ink} fontSize="14">
                      {hsub(`g ${plainRelation(surfaceG(state.m, state.r))} m/s²`)}
                    </text>
                    <path d="M304 112H428" stroke="#d4dee7" />
                    <text x="366" y="140" textAnchor="middle" fill={C.muted} fontSize="14">
                      Peso de la persona
                    </text>
                    <text x="366" y="175" textAnchor="middle" fill={solved ? C.tangent : C.curve} fontSize="22">
                      P {plainRelation(weightOn(state.m, state.r))} N
                    </text>
                  </g>
                  <DraggablePoint
                    x={170 + radius}
                    y={134}
                    step={22}
                    label={`radio: ${state.r}`}
                    color={C.derivative}
                    onMove={(x) => {
                      const r = Math.max(1, Math.min(MAX, Math.round((x - 170) / 22)));
                      if (r !== state.r) setState({ ...state, r, checked: false });
                    }}
                  />
                  {[1, 2, 3, 4].map((m, i) => (
                    <Control key={m} label={`Masa de ${m} ${m === 1 ? "Tierra" : "Tierras"}`} act={() => setState({ ...state, m, checked: false })}>
                      <g transform={`translate(${72 + i * 112} 276)`}>
                        <rect
                          x="-52"
                          y="-33"
                          width="104"
                          height="66"
                          rx="12"
                          fill={state.m === m ? "#d1eee5" : "#fffaf1"}
                          stroke={state.m === m ? C.tangent : "#d9d0be"}
                        />
                        {Array.from({ length: m }, (_, j) => (
                          <g key={j} transform={`translate(${(j - (m - 1) / 2) * 21} -10)`}>
                            <circle r="9" fill="#72b4d7" stroke={C.ink} />
                            <path d="M-7 -4L-2 -7L3 -3L0 0L3 4L-1 7L-3 1Z" fill="#448763" />
                          </g>
                        ))}
                        <text y="20" textAnchor="middle" fill={C.ink} fontSize="14">
                          {m === 1 ? "1 Tierra" : `${m} Tierras`}
                        </text>
                      </g>
                    </Control>
                  ))}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
