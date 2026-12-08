"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Rail } from "../fq2/atomo";
import { Arrow } from "../fq2/fuerzas";

/** Física y Química 1.º Bachillerato · 04 Formulación inorgánica · 2. Hidróxidos y oxoácidos. */

/** Reto: montar el ácido perclórico, HClO₄ (Cl con +7, un solo H como en todos los oxoácidos del cloro). */
export const TARGET = { h: 1, o: 4 };
export const MAX_H = 3;
export const MAX_O = 5;

type State = { h: number; o: number; checked: boolean };
const INITIAL: State = { h: 1, o: 1, checked: false };
const inRange = (v: unknown, max: number) => typeof v === "number" && Number.isInteger(v) && v >= 1 && v <= max;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return inRange(s.h, MAX_H) && inRange(s.o, MAX_O) ? { h: s.h as number, o: s.o as number, checked: s.checked === true } : INITIAL;
};

/** Número de oxidación del Cl en HₐClOᵦ: a + x − 2b = 0. */
export const chlorineOx = (h: number, o: number) => 2 * o - h;
/** Nombre tradicional del oxoácido del cloro según su número de oxidación. */
export function chlorineAcid(x: number) {
  const names: Record<number, string> = { 1: "ácido hipocloroso", 3: "ácido cloroso", 5: "ácido clórico", 7: "ácido perclórico" };
  return names[x] ?? null;
}
const SUB = ["", "", "₂", "₃", "₄", "₅"];
export const acidFormula = (h: number, o: number) => `H${SUB[h]}ClO${SUB[o]}`;
const signed = (n: number) => (n > 0 ? `+${n}` : n < 0 ? `−${-n}` : "0");

export function checkPerchloric(h: number, o: number) {
  const x = chlorineOx(h, o);
  if (h !== TARGET.h) return { ok: false, message: `Los oxoácidos del cloro tienen un solo hidrógeno: HClO, HClO₂, HClO₃ y HClO₄. Con ${h} queda ${acidFormula(h, o)}, que no es ninguno de ellos.` };
  if (x > 7) return { ok: false, message: `Con ${o} oxígenos el cloro tendría ${signed(x)}, y su máximo es +7 (siete electrones de valencia).` };
  if (x !== 7) return { ok: false, message: `${acidFormula(h, o)}: 1 + x − ${2 * o} = 0, así que x = ${signed(x)}. Es el ${chlorineAcid(x)}. «Per-…-ico» corresponde al número más alto, +7.` };
  return { ok: true, message: "Conseguido: HClO₄, 1 + 7 − 8 = 0. Ácido perclórico, del óxido Cl₂O₇ más agua: Cl₂O₇ + H₂O → 2 HClO₄." };
}

const LADDER = [
  { x: 1, f: "HClO", n: "hipo-…-oso" },
  { x: 3, f: "HClO₂", n: "-oso" },
  { x: 5, f: "HClO₃", n: "-ico" },
  { x: 7, f: "HClO₄", n: "per-…-ico" },
];

export default function L14Oxoacidos() {
  const [state, setState] = useNotebookState("fq1b-14", INITIAL, validate);
  const result = state.checked ? checkPerchloric(state.h, state.o) : null;
  const solved = result?.ok === true;
  const set = (key: "h" | "o") => (v: number) => setState((s) => (s[key] === v || v < 1 ? s : { ...s, [key]: v, checked: false }));
  const x = chlorineOx(state.h, state.o);
  const name = state.h === 1 ? chlorineAcid(x) : null;
  const ink = solved ? C.tangent : C.ink;

  const pages: NotebookPage[] = [
    {
      title: "Hidróxidos",
      beats: 2,
      tutor: {
        say: ["Un hidróxido es un catión metálico con iones OH⁻. Se forma con un óxido básico y agua."],
        doubts: [{ id: "parentesis", label: "¿Cuándo se pone paréntesis?", message: "Cuando hay más de un OH: NaOH, pero Ca(OH)₂ y Fe(OH)₃." }],
      },
    },
    {
      title: "Oxoácidos y sus nombres",
      beats: 2,
      tutor: {
        say: ["Un oxoácido tiene hidrógeno, un no metal y oxígeno. Su nombre tradicional depende del número de oxidación del no metal."],
        doubts: [{ id: "iupac", label: "¿Y el nombre de la IUPAC?", message: "Es de adición: el H₂SO₄ es dihidrogeno(tetraoxidosulfato). En la práctica se sigue aceptando «ácido sulfúrico»." }],
      },
    },
    {
      title: "Construye el ácido perclórico",
      done: solved,
      tutor: {
        say: ["Monta el ácido perclórico eligiendo cuántos hidrógenos y oxígenos acompañan al cloro."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "«Per-…-ico» es el número de oxidación más alto del cloro, +7. Usa la neutralidad: 1 + 7 − 2 · (oxígenos) = 0." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq1b-14" title="Hidróxidos y oxoácidos" level="Física y Química · 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · óxido básico más agua">Hidróxidos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un hidróxido une un catión metálico con iones hidróxido, OH⁻. Sale de un óxido básico y agua:</p>
                    <Formula tex="\mathrm{Na_2O + H_2O \to 2\,NaOH}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Hay tantos OH⁻ como carga tiene el catión: Fe³⁺ da Fe(OH)₃, hidróxido de hierro(III) o trihidróxido de hierro.</p>
                    <Note tone="blue">Los de los grupos 1 y 2 son bases fuertes.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Catión hierro(III) rodeado de tres iones hidróxido">
                    <circle cx={240} cy={160} r={26} fill={`${C.derivative}33`} stroke={C.derivative} />
                    <text x={240} y={165} textAnchor="middle" fontSize={14} fill={C.ink}>
                      Fe³⁺
                    </text>
                    {beat >= 1 &&
                      [0, 120, 240].map((a) => {
                        const r = (a * Math.PI) / 180;
                        return (
                          <g key={a}>
                            <circle cx={240 + 80 * Math.sin(r)} cy={160 - 80 * Math.cos(r)} r={22} fill={`${C.curve}33`} stroke={C.curve} />
                            <text x={240 + 80 * Math.sin(r)} y={165 - 80 * Math.cos(r)} textAnchor="middle" fontSize={13} fill={C.ink}>
                              OH⁻
                            </text>
                          </g>
                        );
                      })}
                    {beat >= 1 && (
                      <text x={240} y={295} textAnchor="middle" fontSize={18} fill={C.ink}>
                        Fe(OH)₃
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · óxido ácido más agua">Oxoácidos y sus nombres</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un oxoácido contiene H, un no metal X y O. Sale de un óxido ácido y agua:</p>
                    <Formula tex="\mathrm{SO_3 + H_2O \to H_2SO_4}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El nombre depende del número de oxidación de X. En el cloro hay cuatro: hipo-…-oso, -oso, -ico y per-…-ico.</p>
                    <Note tone="blue">En S, N, C y P solo hay -oso (el menor) e -ico (el mayor): H₂SO₃ sulfuroso, H₂SO₄ sulfúrico.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Oxoácidos del cloro ordenados por número de oxidación">
                    {LADDER.map((l, i) => {
                      const y = 250 - i * 55;
                      return (
                        <g key={l.x} opacity={beat >= 1 || i === 2 ? 1 : 0.25}>
                          <text x={110} y={y} textAnchor="end" fontSize={16} fill={C.derivative}>
                            {signed(l.x)}
                          </text>
                          <text x={150} y={y} fontSize={18} fill={C.ink}>
                            {l.f}
                          </text>
                          <text x={260} y={y} fontSize={14} fill={C.muted}>
                            {l.n}
                          </text>
                        </g>
                      );
                    })}
                    <Arrow x1={60} y1={265} x2={60} y2={70} color={C.derivative} />
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Construye el ácido perclórico</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Monta la fórmula del ácido perclórico: elige cuántos átomos de hidrógeno y de oxígeno lleva el cloro.</p>
                <p className="nb-caption">Arrastra el punto de cada carril. Debajo se calcula el número de oxidación del cloro.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: hidrógenos y oxígenos del ácido perclórico">
                  <circle cx={240} cy={100} r={22} fill={`${C.secant}33`} stroke={solved ? C.tangent : C.secant} />
                  <text x={240} y={105} textAnchor="middle" fontSize={14} fill={C.ink}>
                    Cl
                  </text>
                  {Array.from({ length: state.o }, (_, i) => {
                    const a = (i * 2 * Math.PI) / state.o + Math.PI / 4;
                    return (
                      <g key={`o${i}`}>
                        <line x1={240 + 22 * Math.cos(a)} y1={100 + 22 * Math.sin(a)} x2={240 + 46 * Math.cos(a)} y2={100 + 46 * Math.sin(a)} stroke={C.ink} />
                        <circle cx={240 + 60 * Math.cos(a)} cy={100 + 60 * Math.sin(a)} r={14} fill={`${C.derivative}33`} stroke={C.derivative} />
                        <text x={240 + 60 * Math.cos(a)} y={104 + 60 * Math.sin(a)} textAnchor="middle" fontSize={11} fill={C.ink}>
                          O
                        </text>
                      </g>
                    );
                  })}
                  {Array.from({ length: state.h }, (_, i) => {
                    /** Cada H va unido a un O (H–O–Cl); si hay más H que O, se reparten. */
                    const a = ((i % state.o) * 2 * Math.PI) / state.o + Math.PI / 4 + (i >= state.o ? 0.5 : 0);
                    return (
                      <g key={`h${i}`}>
                        <line x1={240 + 74 * Math.cos(a)} y1={100 + 74 * Math.sin(a)} x2={240 + 84 * Math.cos(a)} y2={100 + 84 * Math.sin(a)} stroke={C.ink} />
                        <circle cx={240 + 94 * Math.cos(a)} cy={100 + 94 * Math.sin(a)} r={10} fill="#fffef7" stroke={C.curve} />
                        <text x={240 + 94 * Math.cos(a)} y={104 + 94 * Math.sin(a)} textAnchor="middle" fontSize={10} fill={C.ink}>
                          H
                        </text>
                      </g>
                    );
                  })}
                  <text x={240} y={196} textAnchor="middle" fontSize={22} fill={ink}>
                    {acidFormula(state.h, state.o)}
                  </text>
                  <text x={240} y={220} textAnchor="middle" fontSize={13} fill={C.muted}>
                    {`Cl: ${state.h} + x − ${2 * state.o} = 0 → x = ${signed(x)}${name ? ` · ${name}` : ""}`}
                  </text>
                  <Rail x0={190} y={256} width={120} value={state.h} max={MAX_H} label="hidrógenos" color={C.curve} onChange={set("h")} />
                  <Rail x0={190} y={292} width={200} value={state.o} max={MAX_O} label="oxígenos" color={C.derivative} onChange={set("o")} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
