"use client";

import type { KeyboardEvent } from "react";
import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Arrow } from "../fq2/fuerzas";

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
    <text x={x} y={y + 2} textAnchor="middle" fontSize={12} fill={C.ink}>
      {t}
    </text>
  </g>
);
const COLOR: Record<string, string> = { hierro: C.ink, arena: C.secant, sal: C.muted, agua: C.curve };

export default function L24Separacion() {
  const [state, setState] = useNotebookState("fq3-24", INITIAL, validate);
  const result = state.checked ? checkStages(state.steps) : null;
  const solved = result?.ok === true;
  const r = run(state.steps);
  const cycle = (i: number) => setState((s) => ({ steps: s.steps.map((v, j) => (j === i ? (v + 1) % TECHS.length : v)), checked: false }));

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
    <Notebook lessonId="fq3-24" title="Separación de mezclas en varias etapas" level="Física y Química · 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · propiedades que distinguen">Una técnica para cada propiedad</PageHeading>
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
                    {TECHS.map((t, i) => (
                      <g key={t} opacity={beat >= (i < 3 ? 0 : 1) ? 1 : 0.15}>
                        <rect x={40} y={30 + i * 54} width={140} height={38} rx={8} fill="#fffef7" stroke={C.ink} />
                        <text x={110} y={54 + i * 54} textAnchor="middle" fontSize={14} fill={C.ink}>
                          {t}
                        </text>
                        <text x={200} y={54 + i * 54} fontSize={13} fill={C.muted}>
                          {["magnetismo", "tamaño: no pasa el filtro", "densidad", "el sólido no se evapora", "punto de ebullición"][i]}
                        </text>
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · etapas encadenadas">El orden importa</PageHeading>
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
                    {chip(80, 60, "arena", COLOR.arena)}
                    {chip(160, 60, "sal", COLOR.sal)}
                    {chip(240, 60, "agua", COLOR.agua)}
                    <rect x={60} y={110} width={140} height={44} rx={8} fill="#fffef7" stroke={C.ink} />
                    <text x={130} y={137} textAnchor="middle" fontSize={14} fill={C.ink}>
                      filtración
                    </text>
                    {chip(130, 185, "arena", COLOR.arena)}
                    <Arrow x1={210} y1={132} x2={270} y2={132} color={C.muted} />
                    <g opacity={beat >= 1 ? 1 : 0.15}>
                      <rect x={280} y={110} width={140} height={44} rx={8} fill="#fffef7" stroke={C.ink} />
                      <text x={350} y={137} textAnchor="middle" fontSize={14} fill={C.ink}>
                        evaporación
                      </text>
                      {chip(350, 185, "agua ↑", COLOR.agua)}
                      {chip(350, 240, "queda sal", COLOR.sal)}
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Separa en tres etapas</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una mezcla tiene limaduras de hierro, arena, sal y agua. Elige la técnica de cada etapa para separar los cuatro componentes.</p>
                <p className="nb-caption">Pulsa una etapa para cambiar su técnica. Debajo aparece lo que sale en cada una.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: técnicas de separación en tres etapas">
                  {MIXTURE.map((m, i) => chip(105 + i * 90, 36, m, COLOR[m]))}
                  {r.stages.map((s, i) => {
                    const x = 90 + i * 150;
                    const okStage = s.out.length === 1;
                    return (
                      <g key={i}>
                        {i > 0 && <Arrow x1={x - 92} y1={110} x2={x - 62} y2={110} color={C.muted} />}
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
                          <rect x={x - 56} y={82} width={112} height={56} rx={10} fill={solved ? `${C.tangent}18` : "#efe6d2"} stroke={solved ? C.tangent : "#b9a988"} strokeWidth={1.6} />
                          <text x={x} y={102} textAnchor="middle" fontSize={11} fill={C.muted}>
                            {`etapa ${i + 1}`}
                          </text>
                          <text x={x} y={124} textAnchor="middle" fontSize={15} fill={C.ink}>
                            {s.tech}
                          </text>
                        </g>
                        {s.out.length === 0 ? (
                          <text x={x} y={170} textAnchor="middle" fontSize={12} fill={C.derivative}>
                            no separa nada
                          </text>
                        ) : (
                          s.out.map((o, k) => chip(x, 170 + k * 28, s.tech === "evaporación" && o === "agua" ? "agua ↑" : o, okStage ? COLOR[o] : C.derivative))
                        )}
                      </g>
                    );
                  })}
                  <text x={240} y={265} textAnchor="middle" fontSize={13} fill={C.muted}>
                    queda al final
                  </text>
                  {r.left.map((m, i) => chip(240 + (i - (r.left.length - 1) / 2) * 76, 292, m, COLOR[m]))}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
