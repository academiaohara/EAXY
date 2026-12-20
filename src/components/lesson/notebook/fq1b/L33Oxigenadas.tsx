"use client";

import type { KeyboardEvent } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Rail } from "../fq2/atomo";
import { PREFIX, SkeletalChain } from "./cadena";
import { ArbolOrganicoSketch, TermometroEbullicionSketch } from "./tema8-sketches";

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
  { fam: "alcohol", grp: "–OH", suf: "-ol", ex: "propan-2-ol", tone: C.curve },
  { fam: "aldehído", grp: "–CHO", suf: "-al", ex: "etanal", tone: C.derivative },
  { fam: "cetona", grp: "C=O medio", suf: "-ona", ex: "propanona", tone: C.tangent },
  { fam: "ácido", grp: "–COOH", suf: "ác. -oico", ex: "ác. etanoico", tone: C.secant },
  { fam: "éster", grp: "–COO–", suf: "-ato de -ilo", ex: "etanoato de metilo", tone: C.point },
  { fam: "éter", grp: "–O–", suf: "-oxi-", ex: "metoxietano", tone: C.muted },
];

const BOILING_BARS = [
  { n: "butano", t: -1, force: "London", tone: C.muted },
  { n: "propanona", t: 56, force: "dipolo", tone: C.curve },
  { n: "propan-1-ol", t: 97, force: "puente H", tone: C.derivative },
  { n: "ác. propanoico", t: 141, force: "dímero H", tone: C.tangent },
];

export default function L33Oxigenadas() {
  const [state, setState] = useNotebookState("fq1b-33", INITIAL, validate);
  const result = state.checked ? checkKetone(state.f, state.n, state.p) : null;
  const solved = result?.ok === true;
  const r = oxyName(state.f, state.n, state.p);
  const fam = FAMILIES[state.f];
  const isEnd = state.p === 1 || state.p === state.n;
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

  const yTemp = (t: number) => Math.max(66, Math.min(248, 238 - t * 1.12));

  return (
    <Notebook lessonId="fq1b-33" title="Funciones oxigenadas" level="Física y Química; 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; grupo y sufijo">Grupos funcionales con oxígeno</PageHeading>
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
                    <rect x={14} y={14} width={452} height={292} rx={14} fill="#faf6ec" stroke="#d8ccb4" strokeWidth={1.4} />
                    <rect x={26} y={24} width={384} height={24} rx={7} fill="#efe6d2" stroke="#c8b896" />
                    <text x={38} y={40} fontSize={11.5} fontWeight={700} fill={C.ink}>
                      Familia
                    </text>
                    <text x={126} y={40} fontSize={11.5} fontWeight={700} fill={C.ink}>
                      Grupo
                    </text>
                    <text x={222} y={40} fontSize={11.5} fontWeight={700} fill={C.ink}>
                      Sufijo
                    </text>
                    <text x={314} y={40} fontSize={11.5} fontWeight={700} fill={C.ink}>
                      Ejemplo
                    </text>
                    <ArbolOrganicoSketch x={434} y={40} w={42} />
                    {TABLE.slice(0, beat === 0 ? 4 : 6).map((t, i) => {
                      const y0 = 56 + i * 39;
                      return (
                        <g key={t.fam} transform={`translate(0, ${y0})`}>
                          <rect x={26} y={0} width={428} height={33} rx={8} fill={i % 2 === 0 ? "#fffef7" : "#f6efe0"} stroke="#e2d7c1" />
                          <rect x={32} y={5} width={78} height={23} rx={6} fill={`${t.tone}1c`} stroke={`${t.tone}66`} />
                          <text x={71} y={20.5} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={t.tone}>
                            {t.fam}
                          </text>
                          <text x={126} y={21} fontSize={12.5} fontWeight={600} fill={C.ink}>
                            {t.grp}
                          </text>
                          <text x={222} y={21} fontSize={12} fill={C.ink}>
                            {t.suf}
                          </text>
                          <text x={314} y={21} fontSize={11.5} fill={C.muted}>
                            {t.ex}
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
              <PageHeading eyebrow="Explicar; enlaces de hidrógeno">Propiedades</PageHeading>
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
                    <rect x={14} y={14} width={452} height={292} rx={14} fill="#faf6ec" stroke="#d8ccb4" strokeWidth={1.4} />
                    <rect x={28} y={24} width={250} height={24} rx={8} fill="#efe6d2" stroke="#c8b896" />
                    <text x={153} y={40} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                      Ebullición según fuerzas intermoleculares
                    </text>
                    <TermometroEbullicionSketch x={432} y={44} w={42} />
                    <rect x={26} y={58} width={428} height={232} rx={12} fill="#fffef7" stroke="#ddd0b8" />
                    {[0, 50, 100, 150].map((t) => {
                      const yy = yTemp(t);
                      return (
                        <g key={t}>
                          <line x1={62} x2={440} y1={yy} y2={yy} stroke={t === 0 ? C.muted : "#e5dcc9"} strokeDasharray={t === 0 ? undefined : "3 3"} />
                          <text x={56} y={yy + 4} textAnchor="end" fontSize={10.5} fill={C.muted}>
                            {`${t}°`}
                          </text>
                        </g>
                      );
                    })}
                    {BOILING_BARS.filter((_, i) => i < 3 || beat >= 1).map((b, i) => {
                      const bx = 86 + i * 90;
                      const base = yTemp(0);
                      const top = yTemp(b.t);
                      const h = Math.max(5, Math.abs(base - top));
                      const barY = b.t >= 0 ? top : base;
                      return (
                        <g key={b.n}>
                          <rect x={bx} y={barY} width={56} height={h} rx={6} fill={`${b.tone}44`} stroke={b.tone} strokeWidth={1.8} />
                          <text x={bx + 28} y={barY - 6} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={b.tone}>
                            {`${String(b.t).replace("-", "−")} °C`}
                          </text>
                          <text x={bx + 28} y={264} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.ink}>
                            {b.n}
                          </text>
                          <text x={bx + 28} y={279} textAnchor="middle" fontSize={10} fill={C.muted}>
                            {b.force}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Construye la pentan-3-ona</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Construye la molécula de pentan-3-ona.</p>
                <p className="nb-caption">Pulsa el rótulo de la función para cambiarla. Arrastra los puntos de los carriles para el número de carbonos y el carbono que lleva el grupo.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: construir la pentan-3-ona">
                  <rect x={14} y={8} width={452} height={210} rx={14} fill="#faf6ec" stroke="#d8ccb4" strokeWidth={1.4} />
                  <g {...press(nextFamily)} aria-label={`función: ${fam.key}. Pulsa para cambiarla`}>
                    <rect x={24} y={16} width={150} height={32} rx={9} fill="#efe6d2" stroke={solved ? C.tangent : "#b9a988"} strokeWidth={1.6} />
                    <text x={99} y={36.5} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.ink}>
                      {`${fam.key} (${fam.label}) ⇄`}
                    </text>
                  </g>
                  <rect x={264} y={16} width={192} height={24} rx={8} fill="#fffef7" stroke="#d8ccb4" />
                  <text x={360} y={32} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.muted}>
                    {`Objetivo: pentan-3-ona · ${isEnd ? "extremo" : "interior"}`}
                  </text>
                  <SkeletalChain n={state.n} groups={[{ at: state.p, label: fam.label }]} color={solved ? C.tangent : C.ink} cy={108} step={56} />
                  <rect
                    x={56}
                    y={178}
                    width={368}
                    height={30}
                    rx={9}
                    fill="#fffef7"
                    stroke={"error" in r ? C.curve : solved ? C.tangent : `${C.derivative}66`}
                  />
                  <text x={240} y={198} textAnchor="middle" fontSize={15} fontWeight={700} fill={"error" in r ? C.curve : solved ? C.tangent : C.derivative}>
                    {"error" in r ? "no existe así" : r.name}
                  </text>
                  <Rail x0={150} y={246} width={180} value={state.n} max={N_MAX} label="carbonos" color={C.ink} onChange={setN} />
                  <Rail x0={150} y={288} width={180} value={state.p} max={N_MAX} label="posición" color={C.derivative} onChange={setP} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
