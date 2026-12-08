"use client";

import type { KeyboardEvent } from "react";
import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Rail } from "../fq2/atomo";
import { SkeletalChain } from "./cadena";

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

const NITRO = [
  { fam: "amina", grp: "–NH₂", ex: "metilamina, CH₃–NH₂" },
  { fam: "amida", grp: "–CO–NH₂", ex: "etanamida, CH₃–CO–NH₂" },
  { fam: "nitrilo", grp: "–C≡N", ex: "etanonitrilo, CH₃–C≡N" },
];

export default function L34Nitrogenadas() {
  const [state, setState] = useNotebookState("fq1b-34", INITIAL, validate);
  const result = state.checked ? checkAmine(state.g, state.p) : null;
  const solved = result?.ok === true;
  const grp = GROUPS[state.g];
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
    <Notebook lessonId="fq1b-34" title="Funciones nitrogenadas y derivados halogenados" level="Física y Química · 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · el nitrógeno en la cadena">Aminas, amidas y nitrilos</PageHeading>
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
                    {NITRO.slice(0, beat + 1).map((t, i) => (
                      <g key={t.fam}>
                        <text x={40} y={80 + i * 70} fontSize={16} fill={C.derivative}>
                          {`${t.fam} · ${t.grp}`}
                        </text>
                        <text x={40} y={104 + i * 70} fontSize={13} fill={C.ink}>
                          {t.ex}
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
              <PageHeading eyebrow="Explicar · halógenos como prefijo">Derivados halogenados</PageHeading>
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
                    <SkeletalChain n={3} groups={[{ at: 2, label: "Cl", color: C.tangent }]} cy={150} />
                    <text x={240} y={250} textAnchor="middle" fontSize={16} fill={C.derivative}>
                      2-cloropropano
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Coloca el grupo amino</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Sobre la cadena de cuatro carbonos, forma la butan-2-amina.</p>
                <p className="nb-caption">Pulsa el rótulo del grupo para cambiarlo y arrastra el punto del carril para elegir el carbono.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: formar la butan-2-amina">
                  <g {...press(nextGroup)} aria-label={`grupo: ${grp.key} (${grp.label}). Pulsa para cambiarlo`}>
                    <rect x={14} y={14} width={120} height={36} rx={10} fill="#efe6d2" stroke={solved ? C.tangent : "#b9a988"} />
                    <text x={74} y={37} textAnchor="middle" fontSize={13} fill={C.ink}>
                      {`${grp.key} · ${grp.label}`}
                    </text>
                  </g>
                  <SkeletalChain n={N} groups={[{ at: state.p, label: grp.label }]} color={solved ? C.tangent : C.ink} cy={130} />
                  <text x={240} y={236} textAnchor="middle" fontSize={16} fill={solved ? C.tangent : C.derivative}>
                    {derivativeName(state.g, state.p)}
                  </text>
                  <Rail x0={150} y={282} width={150} value={state.p} max={N} label="carbono" color={C.derivative} onChange={setP} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
