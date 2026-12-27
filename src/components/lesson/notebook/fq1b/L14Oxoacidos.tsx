"use client";

import { Control } from "../fq4/laboratorio";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { hsub } from "../svg-sub";
import { Feedback } from "../derivadas-1bach/shared";

import { Arrow } from "../fq2/fuerzas";
import { MatrazAcidoSketch } from "./tema4-sketches";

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
  if (h !== TARGET.h)
    return {
      ok: false,
      message: `Los oxoácidos del cloro tienen un solo hidrógeno: HClO, HClO₂, HClO₃ y HClO₄. Con ${h} queda ${acidFormula(h, o)}, que no es ninguno de ellos.`,
    };
  if (x > 7) return { ok: false, message: `Con ${o} oxígenos el cloro tendría ${signed(x)}, y su máximo es +7 (siete electrones de valencia).` };
  if (x !== 7)
    return {
      ok: false,
      message: `${acidFormula(h, o)}: 1 + x − ${2 * o} = 0, así que x = ${signed(x)}. Es el ${chlorineAcid(x)}. «Per-…-ico» corresponde al número más alto, +7.`,
    };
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
        doubts: [
          {
            id: "iupac",
            label: "¿Y el nombre de la IUPAC?",
            message: "Es de adición: el H₂SO₄ es dihidrogeno(tetraoxidosulfato). En la práctica se sigue aceptando «ácido sulfúrico».",
          },
        ],
      },
    },
    {
      title: "Construye el ácido perclórico",
      done: solved,
      tutor: {
        say: ["Monta el ácido perclórico eligiendo cuántos hidrógenos y oxígenos acompañan al cloro."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "«Per-…-ico» es el número de oxidación más alto del cloro, +7. Usa la neutralidad: 1 + 7 − 2 · (oxígenos) = 0.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="fq1b-14"
      title="Hidróxidos y oxoácidos"
      level="Física y Química; 1.º Bachillerato"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; óxido básico más agua">Hidróxidos</PageHeading>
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
                    <rect x={18} y={14} width={444} height={292} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                    <rect x={32} y={24} width={186} height={22} rx={11} fill="#fffef7" stroke="#d9d0be" />
                    <text x={125} y={39} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.ink}>
                      {hsub("Coordinación de OH⁻ en torno al Fe³⁺")}
                    </text>

                    {beat >= 1 &&
                      [0, 120, 240].map((a) => {
                        const r = (a * Math.PI) / 180;
                        const ox = 240 + 76 * Math.sin(r);
                        const oy = 148 - 76 * Math.cos(r);
                        return (
                          <g key={a}>
                            <line x1={240} y1={148} x2={ox} y2={oy} stroke="#d9d0be" strokeWidth={2} strokeDasharray="4 3" />
                            <circle cx={ox} cy={oy} r={22} fill="#fffef7" stroke={C.curve} strokeWidth={2} />
                            <text x={ox} y={oy + 5} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.ink}>
                              <tspan style={{ fontFamily: "system-ui" }}>OH⁻</tspan>
                            </text>
                          </g>
                        );
                      })}
                    <circle cx={240} cy={148} r={26} fill={`${C.derivative}33`} stroke={C.derivative} strokeWidth={2} />
                    <text x={240} y={153} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.ink}>
                      {hsub("Fe³⁺")}
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={86} y={252} width={308} height={36} rx={11} fill="#fffef7" stroke={C.derivative} strokeWidth={1.4} />
                        <text x={240} y={275} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.ink}>
                          {hsub("Fe(OH)₃ · +3 + 3 · (−1) = 0")}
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
              <PageHeading eyebrow="Explicar; óxido ácido más agua">Oxoácidos y sus nombres</PageHeading>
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
                    <rect x={18} y={14} width={444} height={292} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                    <rect x={32} y={24} width={196} height={22} rx={11} fill="#fffef7" stroke="#d9d0be" />
                    <text x={130} y={39} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.ink}>
                      Oxoácidos del cloro (n.º ox.)
                    </text>
                    <MatrazAcidoSketch x={416} y={54} w={50} />

                    {LADDER.map((l, i) => {
                      const y = 232 - i * 52;
                      const show = beat >= 1 || i === 2;
                      return (
                        <g key={l.x} opacity={show ? 1 : 0.25}>
                          <rect
                            x={86}
                            y={y - 16}
                            width={286}
                            height={36}
                            rx={9}
                            fill="#fffef7"
                            stroke={i === 3 && beat >= 1 ? C.derivative : "#d9d0be"}
                          />
                          <rect x={96} y={y - 10} width={42} height={24} rx={7} fill={`${C.derivative}18`} />
                          <text x={117} y={y + 6} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.derivative}>
                            {signed(l.x)}
                          </text>
                          <text x={160} y={y + 6} fontSize={17} fontWeight={700} fill={C.ink}>
                            {hsub(l.f)}
                          </text>
                          <text x={250} y={y + 6} fontSize={13.5} fill={C.muted}>
                            {l.n}
                          </text>
                        </g>
                      );
                    })}
                    <Arrow x1={54} y1={266} x2={54} y2={70} color={C.derivative} />
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Construye el ácido perclórico</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Monta la fórmula del ácido perclórico: elige cuántos átomos de hidrógeno y de oxígeno lleva el cloro.</p>
                <p className="nb-caption">
                  Añade átomos para construir el oxoácido. Pulsa un H o un O del dibujo para retirarlo. Debe quedar al menos uno de cada tipo.
                </p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: hidrógenos y oxígenos del ácido perclórico">
                  <rect x={14} y={10} width={250} height={218} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.3} />
                  <circle cx={139} cy={118} r={20} fill={`${C.secant}33`} stroke={solved ? C.tangent : C.secant} strokeWidth={1.8} />
                  <text x={139} y={123} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.ink}>
                    Cl
                  </text>
                  {Array.from({ length: state.h }, (_, i) => {
                    /** Cada H va unido a un O (H–O–Cl); si hay más H que O, se reparten. */
                    const parent = ((i % state.o) * 2 * Math.PI) / state.o + Math.PI / 4;
                    const a = parent + Math.floor(i / state.o) * 0.5;
                    const direction = Math.atan2(85 * Math.sin(a) - 54 * Math.sin(parent), 85 * Math.cos(a) - 54 * Math.cos(parent));
                    return (
                      <Control key={`h${i}`} label={`Retirar hidrógeno ${i + 1}`} act={() => set("h")(state.h - 1)}>
                        <line
                          x1={139 + 54 * Math.cos(parent)}
                          y1={118 + 54 * Math.sin(parent)}
                          x2={139 + 85 * Math.cos(a) - 9.5 * Math.cos(direction)}
                          y2={118 + 85 * Math.sin(a) - 9.5 * Math.sin(direction)}
                          stroke={C.muted}
                          strokeWidth={1.6}
                          pointerEvents="none"
                        />
                        <circle cx={139 + 85 * Math.cos(a)} cy={118 + 85 * Math.sin(a)} r={9.5} fill="#fffef7" stroke={C.curve} strokeWidth={1.5} />
                        <text x={139 + 85 * Math.cos(a)} y={122 + 85 * Math.sin(a)} textAnchor="middle" fontSize={10} fontWeight={700} fill={C.ink}>
                          H
                        </text>
                      </Control>
                    );
                  })}
                  {Array.from({ length: state.o }, (_, i) => {
                    const a = (i * 2 * Math.PI) / state.o + Math.PI / 4;
                    return (
                      <Control key={`o${i}`} label={`Retirar oxígeno ${i + 1}`} act={() => set("o")(state.o - 1)}>
                        <path
                          transform={`translate(139 118) rotate(${(a * 180) / Math.PI})`}
                          d={state.h === 1 && i > 0 && state.o <= 4 ? "M20 -2H42M20 2H42" : "M20 0H42"}
                          stroke={C.ink}
                          strokeWidth={1.6}
                        />
                        <circle
                          cx={139 + 54 * Math.cos(a)}
                          cy={118 + 54 * Math.sin(a)}
                          r={12.5}
                          fill={`${C.derivative}33`}
                          stroke={C.derivative}
                          strokeWidth={1.4}
                        />
                        <text x={139 + 54 * Math.cos(a)} y={122 + 54 * Math.sin(a)} textAnchor="middle" fontSize={11} fontWeight={700} fill={C.ink}>
                          O
                        </text>
                      </Control>
                    );
                  })}

                  <rect x={272} y={10} width={194} height={218} rx={12} fill="#faf6ec" stroke={solved ? C.tangent : "#d9d0be"} strokeWidth={1.5} />
                  <MatrazAcidoSketch x={436} y={42} w={38} />
                  <text x={286} y={32} fontSize={11} fontWeight={600} fill={C.muted}>
                    Oxoácido actual
                  </text>

                  <rect x={284} y={44} width={126} height={36} rx={9} fill="#fffef7" stroke="#d9d0be" />
                  <text x={347} y={69} textAnchor="middle" fontSize={21} fontWeight={700} fill={ink}>
                    {hsub(acidFormula(state.h, state.o))}
                  </text>

                  <rect x={284} y={88} width={170} height={46} rx={9} fill="#fffef7" stroke={x === 7 && state.h === 1 ? C.tangent : "#d9d0be"} />
                  <text x={369} y={107} textAnchor="middle" fontSize={12} fontWeight={700} fill={x > 7 ? C.curve : C.ink}>
                    {`Cl: ${state.h} + x − ${2 * state.o} = 0 → x = ${signed(x)}`}
                  </text>
                  <text x={369} y={125} textAnchor="middle" fontSize={11} fontWeight={600} fill={solved ? C.tangent : C.muted}>
                    {name ?? (state.h !== 1 ? "el Cl solo lleva 1 H" : "Cl no supera +7")}
                  </text>

                  {LADDER.map((step, idx) => {
                    const bx = 284 + idx * 44;
                    const active = state.h === 1 && x === step.x;
                    return (
                      <g key={step.x}>
                        <rect
                          x={bx}
                          y={146}
                          width={38}
                          height={34}
                          rx={7}
                          fill={active ? `${C.derivative}22` : "#fffef7"}
                          stroke={active ? C.derivative : "#d9d0be"}
                          strokeWidth={active ? 1.6 : 1}
                        />
                        <text x={bx + 19} y={162} textAnchor="middle" fontSize={11} fontWeight={700} fill={active ? C.derivative : C.ink}>
                          {signed(step.x)}
                        </text>
                        <text x={bx + 19} y={175} textAnchor="middle" fontSize={8.5} fill={C.muted}>
                          {hsub(step.f)}
                        </text>
                      </g>
                    );
                  })}

                  <text x={369} y={208} textAnchor="middle" fontSize={10.5} fill={C.muted}>
                    per-…-ico = valencia máxima (+7)
                  </text>

                  <Control label="Añadir hidrógeno" act={() => set("h")(state.h + 1)} disabled={state.h >= MAX_H}>
                    <rect x={28} y={250} width={200} height={42} rx={12} fill={C.curve + "14"} stroke={C.curve} />
                    <text x={128} y={276} textAnchor="middle" fill={C.curve} fontSize={14} fontWeight={650}>
                      Añadir hidrógeno
                    </text>
                  </Control>
                  <Control label="Añadir oxígeno" act={() => set("o")(state.o + 1)} disabled={state.o >= MAX_O}>
                    <rect x={252} y={250} width={200} height={42} rx={12} fill={C.derivative + "14"} stroke={C.derivative} />
                    <text x={352} y={276} textAnchor="middle" fill={C.derivative} fontSize={14} fontWeight={650}>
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
