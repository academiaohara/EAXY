"use client";

import type { KeyboardEvent } from "react";
import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Rail } from "../fq2/atomo";
import { PREFIX, SkeletalChain } from "./cadena";

/** Física y Química 1.º Bachillerato · 08 Química orgánica · 3. Funciones oxigenadas. */

export const FAMILIES = [
  { key: "alcohol", label: "OH" },
  { key: "aldehído", label: "=O" },
  { key: "cetona", label: "=O" },
  { key: "ácido", label: "=O y OH" },
] as const;
/** Reto: pentan-3-ona. */
export const TARGET_NAME = "pentan-3-ona";
export const N_MAX = 6;

type State = { f: number; n: number; p: number; checked: boolean };
const INITIAL: State = { f: 0, n: 3, p: 1, checked: false };
const int = (v: unknown, lo: number, hi: number) => typeof v === "number" && Number.isInteger(v) && v >= lo && v <= hi;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  if (!int(s.f, 0, FAMILIES.length - 1) || !int(s.n, 1, N_MAX)) return INITIAL;
  return int(s.p, 1, s.n as number) ? { f: s.f as number, n: s.n as number, p: s.p as number, checked: s.checked === true } : INITIAL;
};

/** Nombre del compuesto, o el motivo por el que no existe así. */
export function oxyName(f: number, n: number, p: number): { name: string } | { error: string } {
  const loc = Math.min(p, n + 1 - p);
  const end = p === 1 || p === n;
  const stem = `${PREFIX[n]}an`;
  switch (FAMILIES[f].key) {
    case "alcohol":
      return { name: n <= 2 ? `${stem}ol` : `${stem}-${loc}-ol` };
    case "aldehído":
      return end ? { name: `${stem}al` } : { error: "El grupo carbonilo de un aldehído va en un extremo de la cadena; en medio sería una cetona." };
    case "cetona":
      if (n < 3) return { error: "Una cetona necesita al menos tres carbonos: el C=O va entre dos carbonos." };
      if (end) return { error: "Con el C=O en el extremo es un aldehído, no una cetona." };
      return { name: n === 3 ? "propanona" : `${stem}-${loc}-ona` };
    default:
      return end ? { name: `ácido ${stem}oico` } : { error: "El grupo carboxilo va siempre en un extremo de la cadena." };
  }
}

export function checkKetone(f: number, n: number, p: number) {
  const r = oxyName(f, n, p);
  if ("error" in r) return { ok: false, message: r.error };
  if (r.name === TARGET_NAME) return { ok: true, message: "Conseguido: cetona de 5 carbonos con el C=O en el carbono central. Desde los dos extremos el localizador es 3." };
  return { ok: false, message: `Has construido: ${r.name}. Revisa la función, el número de carbonos y la posición del grupo.` };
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

const TABLE = [
  { fam: "alcohol", grp: "–OH", suf: "-ol", ex: "propan-2-ol" },
  { fam: "aldehído", grp: "–CHO", suf: "-al", ex: "etanal" },
  { fam: "cetona", grp: "C=O en medio", suf: "-ona", ex: "propanona" },
  { fam: "ácido", grp: "–COOH", suf: "ácido -oico", ex: "ácido etanoico" },
  { fam: "éster", grp: "–COO–", suf: "-ato de -ilo", ex: "etanoato de metilo" },
  { fam: "éter", grp: "–O–", suf: "-oxi-", ex: "metoxietano" },
];

export default function L33Oxigenadas() {
  const [state, setState] = useNotebookState("fq1b-33", INITIAL, validate);
  const result = state.checked ? checkKetone(state.f, state.n, state.p) : null;
  const solved = result?.ok === true;
  const r = oxyName(state.f, state.n, state.p);
  const fam = FAMILIES[state.f];
  const setN = (v: number) => setState((s) => { const n = Math.max(1, v); return s.n === n ? s : { ...s, n, p: Math.min(s.p, n), checked: false }; });
  const setP = (v: number) => setState((s) => { const p = Math.max(1, Math.min(v, s.n)); return s.p === p ? s : { ...s, p, checked: false }; });
  const nextFamily = () => setState((s) => ({ ...s, f: (s.f + 1) % FAMILIES.length, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Grupos funcionales con oxígeno",
      beats: 2,
      tutor: {
        say: ["El grupo funcional decide cómo reacciona la molécula y da el sufijo del nombre."],
        doubts: [{ id: "prioridad", label: "¿Y si hay dos grupos?", message: "Manda el de más prioridad (ácido > éster > aldehído > cetona > alcohol) y los demás se nombran como prefijos: hidroxi-, oxo-." }],
      },
    },
    {
      title: "Propiedades",
      beats: 2,
      tutor: {
        say: ["Los grupos con O–H forman enlaces de hidrógeno: hierven más alto y se disuelven mejor en agua."],
        doubts: [{ id: "cadena", label: "¿Siempre se disuelven en agua?", message: "Solo si la cadena es corta. A partir de unos cinco carbonos domina la parte apolar." }],
      },
    },
    {
      title: "Construye la pentan-3-ona",
      done: solved,
      tutor: {
        say: ["Elige la función, el número de carbonos y la posición del grupo hasta construir la pentan-3-ona."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "«-ona» es cetona, «pent» son 5 carbonos y el 3 dice dónde está el C=O." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq1b-33" title="Funciones oxigenadas" level="Física y Química · 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · grupo y sufijo">Grupos funcionales con oxígeno</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Alcoholes, aldehídos, cetonas y ácidos se nombran cambiando la terminación del hidrocarburo.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Ésteres y éteres unen dos cadenas a través de oxígeno.</p>
                    <Note tone="blue">Aldehídos y ácidos van en un extremo de la cadena: no necesitan localizador.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tabla de funciones oxigenadas">
                    {TABLE.slice(0, beat === 0 ? 4 : 6).map((t, i) => (
                      <g key={t.fam}>
                        <text x={20} y={60 + i * 40} fontSize={14} fill={C.derivative}>
                          {t.fam}
                        </text>
                        <text x={110} y={60 + i * 40} fontSize={13} fill={C.ink}>
                          {t.grp}
                        </text>
                        <text x={230} y={60 + i * 40} fontSize={13} fill={C.ink}>
                          {t.suf}
                        </text>
                        <text x={330} y={60 + i * 40} fontSize={12} fill={C.muted}>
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
              <PageHeading eyebrow="Explicar · enlaces de hidrógeno">Propiedades</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Con masas parecidas, el propan-1-ol (97 °C) hierve mucho más alto que el butano (−1 °C) o la propanona (56 °C).</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Los ácidos forman parejas unidas por dos enlaces de hidrógeno: el ácido propanoico hierve a 141 °C.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Temperaturas de ebullición de compuestos de masa parecida">
                    <line x1={60} x2={440} y1={260} y2={260} stroke={C.muted} />
                    {[
                      { n: "butano", t: -1 },
                      { n: "propanona", t: 56 },
                      { n: "propan-1-ol", t: 97 },
                      { n: "ác. propanoico", t: 141 },
                    ]
                      .filter((_, i) => i < 3 || beat >= 1)
                      .map((b, i) => (
                        <g key={b.n}>
                          <rect x={80 + i * 90} y={260 - Math.max(2, (b.t + 10) * 1.3)} width={60} height={Math.max(2, (b.t + 10) * 1.3)} fill={`${i >= 2 ? C.derivative : C.curve}55`} stroke={i >= 2 ? C.derivative : C.curve} />
                          <text x={110 + i * 90} y={280} textAnchor="middle" fontSize={11} fill={C.ink}>
                            {b.n}
                          </text>
                          <text x={110 + i * 90} y={252 - Math.max(2, (b.t + 10) * 1.3)} textAnchor="middle" fontSize={11} fill={C.muted}>
                            {`${String(b.t).replace("-", "−")} °C`}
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
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Construye la pentan-3-ona</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Construye la molécula de pentan-3-ona.</p>
                <p className="nb-caption">Pulsa el rótulo de la función para cambiarla. Arrastra los puntos de los carriles para el número de carbonos y el carbono que lleva el grupo.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: construir la pentan-3-ona">
                  <g {...press(nextFamily)} aria-label={`función: ${fam.key}. Pulsa para cambiarla`}>
                    <rect x={14} y={14} width={120} height={36} rx={10} fill="#efe6d2" stroke={solved ? C.tangent : "#b9a988"} />
                    <text x={74} y={37} textAnchor="middle" fontSize={13} fill={C.ink}>
                      {fam.key}
                    </text>
                  </g>
                  <SkeletalChain n={state.n} groups={[{ at: state.p, label: fam.label }]} color={solved ? C.tangent : C.ink} cy={104} />
                  <text x={240} y={214} textAnchor="middle" fontSize={16} fill={"error" in r ? C.curve : solved ? C.tangent : C.derivative}>
                    {"error" in r ? "no existe así" : r.name}
                  </text>
                  <Rail x0={150} y={244} width={180} value={state.n} max={N_MAX} label="carbonos" color={C.ink} onChange={setN} />
                  <Rail x0={150} y={286} width={180} value={state.p} max={N_MAX} label="posición" color={C.derivative} onChange={setP} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
