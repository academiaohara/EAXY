"use client";

import { useState, type KeyboardEvent } from "react";
import { Pieza } from "./instrumentos";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Arrow } from "../fq2/fuerzas";
import { EmbudoFiltro, ImanHerradura } from "./equipo";
import { SalCristal } from "./materiales";

/** Física y Química 3.º ESO · 05 Disoluciones · 4. Separación de mezclas en varias etapas. */

export const TECHS = ["imán", "filtración", "decantación", "evaporación", "destilación"] as const;
export type Tech = (typeof TECHS)[number];
export const MIXTURE = ["hierro", "arena", "sal", "agua"];

type State = { steps: number[]; checked: boolean };
const INITIAL: State = { steps: [1, 1, 1], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.steps) && s.steps.length === 3 && s.steps.every((v) => Number.isInteger(v) && v >= 0 && v < TECHS.length);
  return { steps: ok ? (s.steps as number[]) : INITIAL.steps, checked: s.checked === true };
};

const INSOLUBLE = ["hierro", "arena"];

/** Lo que separa una técnica de lo que queda en la mezcla, y por qué no separa nada si es el caso. */
export function apply(tech: Tech, left: string[]): { out: string[]; left: string[]; why: string } {
  const has = (x: string) => left.includes(x);
  const take = (xs: string[]) => ({ out: xs, left: left.filter((x) => !xs.includes(x)) });
  if (tech === "imán") return has("hierro") ? { ...take(["hierro"]), why: "" } : { out: [], left, why: "no queda nada que el imán atraiga" };
  if (tech === "filtración") {
    const solids = INSOLUBLE.filter(has);
    if (!has("agua")) return { out: [], left, why: "no hay líquido que pase por el filtro" };
    return solids.length ? { ...take(solids), why: "" } : { out: [], left, why: "no queda ningún sólido insoluble" };
  }
  if (tech === "decantación") return { out: [], left, why: "sirve para líquidos que no se mezclan, y aquí no los hay" };
  if (!has("agua")) return { out: [], left, why: "ya no queda agua" };
  return { ...take(["agua"]), why: "" };
}

/** Recorre las etapas y devuelve lo que sale en cada una y lo que queda al final. */
export function run(steps: number[]) {
  const stages: { tech: Tech; out: string[]; why: string }[] = [];
  const left = steps.reduce((acc, t) => {
    const r = apply(TECHS[t], acc);
    stages.push({ tech: TECHS[t], out: r.out, why: r.why });
    return r.left;
  }, MIXTURE);
  return { stages, left };
}

const list = (xs: string[]) => (xs.length <= 1 ? xs.join("") : `${xs.slice(0, -1).join(", ")} y ${xs[xs.length - 1]}`);

export function checkStages(steps: number[]) {
  const r = run(steps);
  const bad = r.stages.findIndex((s) => s.out.length !== 1);
  if (bad >= 0) {
    const s = r.stages[bad];
    return {
      ok: false,
      message:
        s.out.length === 0
          ? `En la etapa ${bad + 1}, la ${s.tech === "imán" ? "separación con imán" : s.tech} no separa nada: ${s.why}.`
          : `En la etapa ${bad + 1}, la ${s.tech} saca a la vez ${list(s.out)}: quedan mezclados.`,
    };
  }
  const last = r.stages[2].tech;
  return {
    ok: true,
    message: `Conseguido: el imán saca el hierro, la filtración retiene la arena y la ${last} ${last === "evaporación" ? "elimina el agua" : "recoge el agua"}: queda la sal.`,
  };
}

const chip = (x: number, y: number, t: string, color: string) => (
  <g key={`${t}${x}${y}`}>
    <rect x={x - 34} y={y - 14} width={68} height={22} rx={11} fill={`${color}22`} stroke={color} />
    <text x={x} y={y + 1} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
      {t}
    </text>
  </g>
);
const COLOR: Record<string, string> = { hierro: C.ink, arena: C.secant, sal: C.muted, agua: C.curve };
const TECH_COLOR: Record<Tech, string> = {
  imán: C.derivative,
  filtración: C.curve,
  decantación: C.secant,
  evaporación: C.point,
  destilación: C.tangent,
};

function TechIcon({ tech, x, y }: { tech: Tech; x: number; y: number }) {
  if (tech === "imán") {
    return (
      <g pointerEvents="none">
        <path d={`M${x - 7},${y + 3} V${y - 3} A7,7 0 0 1 ${x + 7},${y - 3} V${y + 3}`} fill="none" stroke={C.derivative} strokeWidth={3.2} strokeLinecap="round" />
        <line x1={x - 7} y1={y + 3} x2={x - 7} y2={y + 7} stroke={C.muted} strokeWidth={3.2} strokeLinecap="round" />
        <line x1={x + 7} y1={y + 3} x2={x + 7} y2={y + 7} stroke={C.muted} strokeWidth={3.2} strokeLinecap="round" />
      </g>
    );
  }
  if (tech === "filtración") {
    return (
      <g pointerEvents="none">
        <polygon points={`${x - 9},${y - 7} ${x + 9},${y - 7} ${x + 2},${y + 3} ${x - 2},${y + 3}`} fill={`${C.curve}22`} stroke={C.ink} strokeWidth={1.3} strokeLinejoin="round" />
        <line x1={x} y1={y + 3} x2={x} y2={y + 8} stroke={C.ink} strokeWidth={1.5} />
        <circle cx={x} cy={y + 11} r={2} fill={C.curve} />
      </g>
    );
  }
  if (tech === "decantación") {
    return (
      <g pointerEvents="none">
        <polygon points={`${x},${y - 9} ${x + 8},${y - 1} ${x},${y + 7} ${x - 8},${y - 1}`} fill={`${C.secant}33`} stroke={C.ink} strokeWidth={1.3} strokeLinejoin="round" />
        <line x1={x - 6} y1={y - 1} x2={x + 6} y2={y - 1} stroke={C.curve} strokeWidth={1.4} />
        <line x1={x} y1={y + 7} x2={x} y2={y + 11} stroke={C.ink} strokeWidth={1.4} />
      </g>
    );
  }
  if (tech === "evaporación") {
    return (
      <g pointerEvents="none">
        <path d={`M${x - 9},${y + 3} Q${x},${y + 11} ${x + 9},${y + 3} Z`} fill={`${C.point}24`} stroke={C.ink} strokeWidth={1.3} />
        <path d={`M${x - 3},${y} q-2,-4 1,-7`} fill="none" stroke={C.curve} strokeWidth={1.3} strokeLinecap="round" />
        <path d={`M${x + 3},${y} q2,-4 -1,-7`} fill="none" stroke={C.curve} strokeWidth={1.3} strokeLinecap="round" />
      </g>
    );
  }
  return (
    <g pointerEvents="none">
      <circle cx={x - 3} cy={y + 3} r={6} fill={`${C.tangent}22`} stroke={C.ink} strokeWidth={1.3} />
      <path d={`M${x - 3},${y - 3} V${y - 8} L${x + 8},${y + 1}`} fill="none" stroke={C.ink} strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={x + 9} cy={y + 6} r={2} fill={C.curve} />
    </g>
  );
}

export default function L24Separacion() {
  const [state, setState] = useNotebookState("fq3-24", INITIAL, validate);
  const result = state.checked ? checkStages(state.steps) : null;
  const solved = result?.ok === true;
  const r = run(state.steps);
  const [tool, selectTool] = useState<number | null>(null);
  const cycle = (i: number) => {
    setState(s => ({ steps:s.steps.map((v,j) => i === j ? (tool ?? (v+1)%TECHS.length) : v), checked:false }));
    selectTool(null);
  };

  const pages: NotebookPage[] = [
    {
      title: "Una técnica para cada propiedad",
      beats: 2,
      tutor: {
        say: ["Cada técnica de separación aprovecha una propiedad que distingue a los componentes."],
        doubts: [{ id: "cromatografia", label: "¿Y la cromatografía?", message: "Separa sustancias que avanzan a distinta velocidad sobre un soporte, como las tintas de un rotulador en papel." }],
      },
    },
    {
      title: "El orden importa",
      beats: 2,
      tutor: {
        say: ["Si una mezcla tiene varios componentes, hay que encadenar técnicas en el orden correcto."],
        doubts: [{ id: "general", label: "¿Hay una regla?", message: "Se empieza por lo más sencillo y por los sólidos que se pueden quitar directamente; las disoluciones, al final." }],
      },
    },
    {
      title: "Separa en tres etapas",
      done: solved,
      tutor: {
        say: ["La mezcla tiene limaduras de hierro, arena, sal y agua. Elige la técnica de cada etapa para separarlo todo."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Cada etapa tiene que sacar un solo componente. El hierro y la arena son sólidos insolubles: si se filtran juntos, quedan mezclados." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq3-24" title="Separación de mezclas en varias etapas" level="Física y Química; 3.º ESO" pages={pages} onReset={() => {setState(INITIAL);selectTool(null);}}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; propiedades que distinguen">Una técnica para cada propiedad</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Imán</strong>: lo magnético. <strong>Filtración</strong>: un sólido insoluble de un líquido. <strong>Decantación</strong>: líquidos que no se mezclan.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Evaporación</strong>: el sólido disuelto, perdiendo el agua. <strong>Destilación</strong>: líquidos con distinto punto de ebullición; el agua se recoge.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Técnicas de separación y la propiedad que aprovechan">
                    {TECHS.map((t, i) => {
                      const y = 18 + i * 58;
                      const col = TECH_COLOR[t];
                      const prop = [
                        "magnetismo",
                        "tamaño (no pasa el filtro)",
                        "densidad (no se mezclan)",
                        "el sólido no se evapora",
                        "punto de ebullición",
                      ][i];
                      return (
                        <g key={t} opacity={beat >= (i < 3 ? 0 : 1) ? 1 : 0.15}>
                          <rect x={24} y={y} width={432} height={46} rx={11} fill="#fffef7" stroke={col} strokeWidth={1.5} />
                          <circle cx={52} cy={y + 23} r={16} fill={`${col}18`} />
                          <TechIcon tech={t} x={52} y={y + 23} />
                          <text x={80} y={y + 28} fontSize={14.5} fontWeight={700} fill={C.ink}>
                            {t}
                          </text>
                          <line x1={184} y1={y + 23} x2={212} y2={y + 23} stroke={col} strokeWidth={1.4} />
                          <polygon points={`218,${y + 23} 210,${y + 19} 210,${y + 27}`} fill={col} />
                          <rect x={228} y={y + 10} width={212} height={26} rx={8} fill={`${col}12`} />
                          <text x={334} y={y + 27} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={C.ink}>
                            {prop}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; etapas encadenadas">El orden importa</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Arena + sal + agua: primero se <strong>filtra</strong> (la arena se queda en el papel) y luego se <strong>evapora</strong> el agua (queda la sal).</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Al revés no funciona: si se evapora primero, la sal y la arena quedan juntas y secas.</p>
                    <Note tone="red">Cada etapa tiene que sacar un solo componente.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Filtrar y después evaporar">
                    {/* Mezcla inicial */}
                    <rect x={38} y={18} width={296} height={46} rx={11} fill="#fffef7" stroke={"#d9d0be"} strokeWidth={1.3} />
                    <text x={52} y={45} fontSize={12} fontWeight={600} fill={C.muted}>
                      mezcla:
                    </text>
                    {chip(132, 41, "arena", COLOR.arena)}
                    {chip(210, 41, "sal", COLOR.sal)}
                    {chip(288, 41, "agua", COLOR.agua)}

                    <Arrow x1={130} y1={66} x2={130} y2={92} color={C.muted} width={2.4} />

                    {/* Etapa 1: filtración */}
                    <rect x={44} y={96} width={172} height={60} rx={11} fill="#fffef7" stroke={C.curve} strokeWidth={1.6} />
                    <g pointerEvents="none">
                      <EmbudoFiltro x={74} y={126} w={30} h={34} />
                    </g>
                    <text x={144} y={120} textAnchor="middle" fontSize={11.5} fill={C.muted}>
                      etapa 1
                    </text>
                    <text x={144} y={140} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.ink}>
                      filtración
                    </text>

                    <Arrow x1={130} y1={158} x2={130} y2={188} color={C.secant} width={2.2} label="retiene" labelSide="left" />
                    {chip(130, 204, "arena", COLOR.arena)}

                    <Arrow x1={220} y1={126} x2={278} y2={126} color={C.curve} label="sal + agua" labelSide="above" />

                    {/* Etapa 2: evaporación */}
                    <g opacity={beat >= 1 ? 1 : 0.15}>
                      <rect x={282} y={96} width={172} height={60} rx={11} fill="#fffef7" stroke={C.point} strokeWidth={1.6} />
                      <TechIcon tech="evaporación" x={310} y={126} />
                      <text x={380} y={120} textAnchor="middle" fontSize={11.5} fill={C.muted}>
                        etapa 2
                      </text>
                      <text x={380} y={140} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.ink}>
                        evaporación
                      </text>

                      <Arrow x1={352} y1={158} x2={352} y2={188} color={C.curve} width={2.2} />
                      {chip(352, 204, "agua ↑", COLOR.agua)}
                      {chip(352, 246, "queda sal", COLOR.sal)}
                      <g pointerEvents="none">
                        <SalCristal x={428} y={244} w={38} h={38} />
                      </g>

                      <rect x={38} y={280} width={416} height={28} rx={9} fill={`${C.derivative}14`} stroke={C.derivative} strokeWidth={1.1} />
                      <text x={246} y={298} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.derivative}>
                        Al revés no sirve: arena y sal quedarían mezcladas y secas
                      </text>
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Separa en tres etapas</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una mezcla tiene limaduras de hierro, arena, sal y agua. Elige la técnica de cada etapa para separar los cuatro componentes.</p>
                <p className="nb-caption">Elige un instrumento y pulsa la etapa donde quieras usarlo. También puedes pulsar una etapa para recorrer las técnicas.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: técnicas de separación en tres etapas">
                  {TECHS.map((tech,i) => (
                    <Pieza key={tech} label={`Elegir ${tech}`} pressed={tool===i} onPress={() => selectTool(tool===i ? null : i)}>
                      <g transform={`translate(${52+94*i} 6)`}>
                        <rect x={-44} width={88} height={61} rx={10} stroke={tool===i ? C.curve : "#bfd3df"}
                          strokeWidth={tool===i ? 2.5 : 1} fill={tool===i ? "#dcedff" : "#f9fcff"} />
                        {i===0 ? <ImanHerradura x={0} y={20} w={33} /> : i===1 ? <EmbudoFiltro x={0} y={20} w={33} /> :
                          <g transform="translate(0 20) scale(1.35)"><TechIcon tech={tech} x={0} y={0} /></g>}
                        <text y={52} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.ink}>{tech}</text>
                      </g>
                    </Pieza>
                  ))}
                  {r.stages.map((s, i) => {
                    const x = 88 + i * 152;
                    const okStage = s.out.length === 1;
                    const col = TECH_COLOR[s.tech];
                    return (
                      <g key={i}>
                        {i > 0 && <Arrow x1={x - 91} y1={112} x2={x - 63} y2={112} color={C.muted} width={2.4} />}
                        <g
                          role="button"
                          tabIndex={0}
                          aria-label={`Etapa ${i + 1}: ${s.tech}. Pulsa para cambiar de técnica`}
                          style={{ cursor: "pointer" }}
                          onClick={() => cycle(i)}
                          onKeyDown={(ev: KeyboardEvent) => {
                            if (ev.key === "Enter" || ev.key === " ") {
                              ev.preventDefault();
                              cycle(i);
                            }
                          }}
                        >
                          <rect x={x - 59} y={78} width={118} height={68} rx={11} fill={solved ? `${C.tangent}18` : "#efe6d2"} stroke={solved ? C.tangent : col} strokeWidth={1.7} />
                          <TechIcon tech={s.tech} x={x - 36} y={96} />
                          <text x={x + 8} y={100} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.muted}>
                            {`etapa ${i + 1}`}
                          </text>
                          <text x={x} y={128} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.ink}>
                            {s.tech}
                          </text>
                        </g>
                        <line x1={x} y1={148} x2={x} y2={162} stroke={C.muted} strokeWidth={1.3} strokeDasharray="3 2" />
                        {s.out.length === 0 ? (
                          <text x={x} y={180} textAnchor="middle" fontSize={12} fill={C.derivative}>
                            no separa nada
                          </text>
                        ) : (
                          s.out.map((o, k) => chip(x, 180 + k * 28, s.tech === "evaporación" && o === "agua" ? "agua ↑" : o, okStage ? COLOR[o] : C.derivative))
                        )}
                      </g>
                    );
                  })}

                  <g pointerEvents="none">
                    <ImanHerradura x={38} y={278} w={40} h={40} opacity={0.75} />
                    <SalCristal x={442} y={278} w={40} h={40} opacity={solved ? 1 : 0.45} />
                  </g>

                  <rect x={78} y={244} width={324} height={66} rx={11} fill="#fffef7" stroke={solved ? C.tangent : "#d9d0be"} strokeWidth={1.4} />
                  <text x={240} y={264} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={solved ? C.tangent : C.muted}>
                    queda al final
                  </text>
                  {r.left.map((m, i) => chip(240 + (i - (r.left.length - 1) / 2) * 76, 290, m, COLOR[m]))}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
