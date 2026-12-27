"use client";

import type { KeyboardEvent } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Rail } from "../fq2/atomo";
import { SkeletalChain } from "./cadena";
import { hsub } from "../svg-sub";
import { CapaOzonoSketch, TazaCafeinaSketch } from "./tema8-sketches";

/** Física y Química 1.º Bachillerato · 08 Química orgánica · 4. Funciones nitrogenadas y derivados halogenados. */

export const GROUPS = [
  { key: "cloro", label: "Cl" },
  { key: "bromo", label: "Br" },
  { key: "amino", label: "NH₂" },
] as const;
/** Reto: butan-2-amina sobre una cadena fija de 4 carbonos. */
export const N = 4;
export const TARGET_NAME = "butan-2-amina";

type State = { g: number; p: number; checked: boolean };
const INITIAL: State = { g: 0, p: 1, checked: false };
const int = (v: unknown, lo: number, hi: number) => typeof v === "number" && Number.isInteger(v) && v >= lo && v <= hi;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return int(s.g, 0, GROUPS.length - 1) && int(s.p, 1, N) ? { g: s.g as number, p: s.p as number, checked: s.checked === true } : INITIAL;
};

/** Nombre con el localizador más bajo. */
export function derivativeName(g: number, p: number) {
  const loc = Math.min(p, N + 1 - p);
  const key = GROUPS[g].key;
  return key === "amino" ? `butan-${loc}-amina` : `${loc}-${key}butano`;
}

export function checkAmine(g: number, p: number) {
  const name = derivativeName(g, p);
  if (name === TARGET_NAME) return { ok: true, message: "Conseguido: el NH₂ en el C2 (o en el C3, que numerado al revés también es el 2). Es una amina primaria: el N solo tiene un carbono unido." };
  if (GROUPS[g].key !== "amino") return { ok: false, message: `Has construido el ${name}, un derivado halogenado. «-amina» pide el grupo –NH₂.` };
  return { ok: false, message: `Has construido la ${name}. Revisa en qué carbono va el grupo.` };
}

const press = (fn: () => void) => ({
  role: "button" as const,
  tabIndex: 0,
  style: { cursor: "pointer" },
  onClick: fn,
  onKeyDown: (ev: KeyboardEvent) => {
    if (ev.key === "Enter" || ev.key === " ") {
      ev.preventDefault();
      fn();
    }
  },
});

function NitroMini({ kind }: { kind: "amina" | "amida" | "nitrilo" }) {
  const y = 34;
  if (kind === "amina") {
    return (
      <g>
        <line x1={336} y1={y} x2={364} y2={y} stroke={C.ink} strokeWidth={2.2} />
        <rect x={366} y={y - 12} width={54} height={24} rx={7} fill={`${C.curve}1e`} stroke={C.curve} />
        <text x={393} y={y + 5} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.curve}>
          {hsub("–NH₂")}
        </text>
      </g>
    );
  }
  if (kind === "amida") {
    return (
      <g>
        <line x1={332} y1={y} x2={352} y2={y} stroke={C.ink} strokeWidth={2.2} />
        <line x1={350} y1={y - 4} x2={350} y2={y - 18} stroke={C.derivative} strokeWidth={2} />
        <line x1={355} y1={y - 4} x2={355} y2={y - 18} stroke={C.derivative} strokeWidth={2} />
        <text x={352.5} y={y - 20} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={C.derivative}>
          O
        </text>
        <rect x={364} y={y - 12} width={60} height={24} rx={7} fill={`${C.derivative}1e`} stroke={C.derivative} />
        <text x={394} y={y + 5} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={C.derivative}>
          {hsub("C–NH₂")}
        </text>
      </g>
    );
  }
  return (
    <g>
      <line x1={332} y1={y} x2={354} y2={y} stroke={C.ink} strokeWidth={2.2} />
      <rect x={356} y={y - 12} width={68} height={24} rx={7} fill={`${C.tangent}1e`} stroke={C.tangent} />
      <text x={390} y={y + 5} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.tangent}>
        –C≡N
      </text>
    </g>
  );
}

const NITRO = [
  { kind: "amina" as const, fam: "amina", grp: "–NH₂", ex: "metilamina, CH₃–NH₂", tone: C.curve },
  { kind: "amida" as const, fam: "amida", grp: "–CO–NH₂", ex: "etanamida, CH₃–CO–NH₂", tone: C.derivative },
  { kind: "nitrilo" as const, fam: "nitrilo", grp: "–C≡N", ex: "etanonitrilo, CH₃–C≡N", tone: C.tangent },
];

export default function L34Nitrogenadas() {
  const [state, setState] = useNotebookState("fq1b-34", INITIAL, validate);
  const result = state.checked ? checkAmine(state.g, state.p) : null;
  const solved = result?.ok === true;
  const grp = GROUPS[state.g];
  const loc = Math.min(state.p, N + 1 - state.p);
  const nextGroup = () => setState((s) => ({ ...s, g: (s.g + 1) % GROUPS.length, checked: false }));
  const setP = (v: number) => setState((s) => { const p = Math.max(1, v); return s.p === p ? s : { ...s, p, checked: false }; });

  const pages: NotebookPage[] = [
    {
      title: "Aminas, amidas y nitrilos",
      beats: 3,
      tutor: {
        say: ["Las funciones nitrogenadas llevan N unido a la cadena. Las aminas derivan del amoníaco."],
        doubts: [{ id: "secundaria", label: "¿Qué es una amina secundaria?", message: "La que tiene el N unido a dos carbonos: dimetilamina, (CH₃)₂NH. Con tres, terciaria." }],
      },
    },
    {
      title: "Derivados halogenados",
      beats: 2,
      tutor: {
        say: ["Un halógeno (F, Cl, Br, I) sustituye a un hidrógeno y se nombra como prefijo."],
        doubts: [{ id: "cfc", label: "¿Por qué se prohibieron los CFC?", message: "En la estratosfera liberan átomos de cloro que destruyen el ozono. El Protocolo de Montreal (1987) los retiró." }],
      },
    },
    {
      title: "Coloca el grupo amino",
      done: solved,
      tutor: {
        say: ["Sobre la cadena de butano, elige el grupo y el carbono hasta formar la butan-2-amina."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "«-amina» es el grupo –NH₂; el 2 es el carbono donde va." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq1b-34" title="Funciones nitrogenadas y derivados halogenados" level="Física y Química; 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; el nitrógeno en la cadena">Aminas, amidas y nitrilos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Aminas: un H del amoníaco cambiado por una cadena. Sufijo -amina.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Amidas: un –NH₂ unido a un C=O. Sufijo -amida. Las proteínas están unidas por enlaces amida.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Nitrilos: un triple enlace C≡N al final de la cadena. Sufijo -nitrilo.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Aminas, amidas y nitrilos con un ejemplo de cada una">
                    <rect x={14} y={14} width={452} height={292} rx={14} fill="#faf6ec" stroke="#d8ccb4" strokeWidth={1.4} />
                    <rect x={28} y={24} width={220} height={24} rx={8} fill="#efe6d2" stroke="#c8b896" />
                    <text x={138} y={40} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                      Funciones con nitrógeno
                    </text>
                    <TazaCafeinaSketch x={430} y={42} w={42} />
                    {NITRO.slice(0, beat + 1).map((t, i) => {
                      const y0 = 62 + i * 78;
                      return (
                        <g key={t.fam} transform={`translate(0, ${y0})`}>
                          <rect x={26} y={0} width={428} height={68} rx={11} fill="#fffef7" stroke={`${t.tone}66`} strokeWidth={1.4} />
                          <rect x={36} y={12} width={8} height={44} rx={4} fill={t.tone} />
                          <text x={54} y={27} fontSize={14.5} fontWeight={700} fill={t.tone}>
                            {hsub(`${t.fam} · ${t.grp}`)}
                          </text>
                          <text x={54} y={49} fontSize={12.5} fill={C.ink}>
                            {hsub(t.ex)}
                          </text>
                          <NitroMini kind={t.kind} />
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
              <PageHeading eyebrow="Explicar; halógenos como prefijo">Derivados halogenados</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Se nombran con fluoro-, cloro-, bromo- o yodo- y su localizador: 2-cloropropano.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Se usan como disolventes y refrigerantes, y son el punto de partida de muchas síntesis.</p>
                    <Note tone="blue">Los clorofluorocarbonos (CFC) dañan la capa de ozono.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="2-cloropropano en esqueleto">
                    <rect x={14} y={14} width={452} height={292} rx={14} fill="#faf6ec" stroke="#d8ccb4" strokeWidth={1.4} />
                    <rect x={28} y={24} width={194} height={24} rx={8} fill="#efe6d2" stroke="#c8b896" />
                    <text x={125} y={40} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                      Halogenuros de alquilo
                    </text>
                    {["F", "Cl", "Br", "I"].map((h, i) => (
                      <g key={h}>
                        <rect x={294 + i * 40} y={24} width={32} height={22} rx={6} fill={h === "Cl" ? `${C.tangent}26` : "#fffef7"} stroke={h === "Cl" ? C.tangent : "#d8ccb4"} />
                        <text x={310 + i * 40} y={39} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={h === "Cl" ? C.tangent : C.muted}>
                          {h}
                        </text>
                      </g>
                    ))}
                    <rect x={30} y={60} width={420} height={154} rx={12} fill="#fffef7" stroke="#ddd0b8" />
                    <SkeletalChain n={3} groups={[{ at: 2, label: "Cl", color: C.tangent }]} cy={138} step={74} />
                    <text x={240} y={196} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.derivative}>
                      {hsub("2-cloropropano · C₃H₇Cl")}
                    </text>
                    {beat >= 1 && (
                      <g>
                        <rect x={30} y={224} width={420} height={68} rx={11} fill="#fffef7" stroke={`${C.curve}66`} />
                        <CapaOzonoSketch x={66} y={258} w={46} />
                        <text x={102} y={251} fontSize={12.5} fontWeight={700} fill={C.curve}>
                          Impacto ambiental de los CFC
                        </text>
                        <text x={102} y={271} fontSize={11.5} fill={C.ink}>
                          {hsub("En la estratosfera liberan Cl y destruyen el ozono (O₃)")}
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
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Coloca el grupo amino</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Sobre la cadena de cuatro carbonos, forma la butan-2-amina.</p>
                <p className="nb-caption">Pulsa el rótulo del grupo para cambiarlo y arrastra el punto del carril para elegir el carbono.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: formar la butan-2-amina">
                  <rect x={14} y={8} width={452} height={240} rx={14} fill="#faf6ec" stroke="#d8ccb4" strokeWidth={1.4} />
                  <g {...press(nextGroup)} aria-label={`grupo: ${grp.key} (${grp.label}). Pulsa para cambiarlo`}>
                    <rect x={24} y={16} width={154} height={32} rx={9} fill="#efe6d2" stroke={solved ? C.tangent : "#b9a988"} strokeWidth={1.6} />
                    <text x={101} y={36.5} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.ink}>
                      {hsub(`${grp.key} · ${grp.label} ⇄`)}
                    </text>
                  </g>
                  <rect x={256} y={16} width={200} height={24} rx={8} fill="#fffef7" stroke="#d8ccb4" />
                  <text x={356} y={32} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.muted}>
                    {`Objetivo: butan-2-amina · loc. ${loc}`}
                  </text>
                  <SkeletalChain
                    n={N}
                    groups={[{ at: state.p, label: grp.label, color: solved ? C.tangent : C.derivative }]}
                    color={solved ? C.tangent : C.ink}
                    cy={124}
                  />
                  <rect x={54} y={204} width={372} height={34} rx={9} fill="#fffef7" stroke={solved ? C.tangent : `${C.derivative}66`} />
                  <text x={240} y={225.5} textAnchor="middle" fontSize={15} fontWeight={700} fill={solved ? C.tangent : C.derivative}>
                    {`${derivativeName(state.g, state.p)} · ${grp.key === "amino" ? "amina primaria" : "derivado halogenado"}`}
                  </text>
                  <Rail x0={150} y={284} width={150} value={state.p} max={N} label="carbono" color={C.derivative} onChange={setP} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
