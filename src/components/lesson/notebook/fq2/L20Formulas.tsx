"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { arrowHeadPath, C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Piece } from "./atomo";

import { hsub } from "../svg-sub";
/** Física y Química 2.º ESO · 04 Estructura de la materia · 5. Átomos, moléculas e iones: fórmulas. */

/** Reto: construir la molécula de metano, CH₄ (C = 12 u, H = 1 u). */
type State = { c: number; h: number; checked: boolean };
const INITIAL: State = { c: 2, h: 2, checked: false };
const n = (v: unknown, max: number, d: number) => (typeof v === "number" && Number.isInteger(v) && v >= 0 && v <= max ? v : d);
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { c: n(s.c, 3, 2), h: n(s.h, 8, 2), checked: s.checked === true };
};

export const molarMass = (c: number, h: number) => 12 * c + h;

export function checkMethane(c: number, h: number) {
  if (c === 1 && h === 4) return { ok: true, message: "Conseguido: CH₄, un carbono y cuatro hidrógenos. Su masa molecular es 12 + 4 · 1 = 16 u." };
  if (c !== 1) return { ok: false, message: `La fórmula CH₄ no lleva subíndice en el C: hay un solo carbono, y tú has puesto ${c}.` };
  return { ok: false, message: `El subíndice 4 del H dice que hay cuatro hidrógenos; tú has puesto ${h}.` };
}

/** Proyección esquemática. Cada carbono dispone de cuatro enlaces en total. */
function Molecule({ c, h, remove }: { c: number; h: number; remove: (kind: "c" | "h") => void }) {
  const carbons = Array.from({ length: c }, (_, i) => 240 + (i - (c - 1) / 2) * 76);
  const links: { x: number; y: number; parent: number }[] = [];
  if (c === 1) {
    for (const [x, y] of [[240, 32], [174, 133], [301, 148], [223, 180]]) {
      links.push({ x, y, parent: 240 });
    }
  } else if (c > 1) {
    for (const x of carbons) links.push({ x, y: 40, parent: x }, { x, y: 172, parent: x });
    links.push({ x: carbons[0] - 61, y: 106, parent: carbons[0] },
      { x: carbons[c - 1] + 61, y: 106, parent: carbons[c - 1] });
  }
  const free = Math.max(0, h - links.length);
  return (
    <g>
      {carbons.slice(1).map((x) => <path key={x} d={`M${x} 106 h-76`} stroke={C.muted} strokeWidth={7} />)}
      {links.slice(0, h).map(({ x, y, parent }, i) => (
        <path key={i} d={`M${parent} 106 L${x} ${y}`} stroke={C.muted} strokeWidth={c === 1 && i === 3 ? 10 : 6}
          strokeDasharray={c === 1 && i === 1 ? "3 4" : undefined} />
      ))}
      {carbons.map((x, i) => (
        <Piece key={`c${i}`} label="Devolver un carbono" act={() => remove("c")} focusable={i === 0}>
          <circle cx={x} cy={106} r={25} fill={C.ink} stroke="white" strokeWidth={2} />
          <text x={x} y={113} fontSize={21} fontWeight={700} textAnchor="middle" fill="white">C</text>
        </Piece>
      ))}
      {Array.from({ length: h }, (_, i) => {
        const pos = links[i];
        const x = pos?.x ?? 240 + (i - links.length - (free - 1) / 2) * 42;
        const y = pos?.y ?? (c ? 222 : 106);
        return (
          <Piece key={`h${i}`} label="Devolver un hidrógeno" act={() => remove("h")} focusable={i === 0}>
            <circle cx={x} cy={y} r={17} fill="#e9f4ff" stroke={C.curve} strokeWidth={1.8} />
            <text x={x} y={y + 6} fontSize={17} fontWeight={700} textAnchor="middle" fill={C.curve}>H</text>
          </Piece>
        );
      })}
      {free > 0 && <text x={c ? 128 : 240} y={c ? 227 : 155} textAnchor={c ? "end" : "middle"} fill={C.secant} fontSize={14}>Sin enlazar</text>}
      {!c && !h && <text x={240} y={112} fontSize={17} textAnchor="middle" fill={C.muted}>Elige el primer átomo</text>}
    </g>
  );
}


export default function L20Formulas() {
  const [state, setState] = useNotebookState("fq2-20", INITIAL, validate);
  const result = state.checked ? checkMethane(state.c, state.h) : null;
  const formula = `${state.c > 0 ? `\\mathrm{C}${state.c > 1 ? `_{${state.c}}` : ""}` : ""}${state.h > 0 ? `\\mathrm{H}${state.h > 1 ? `_{${state.h}}` : ""}` : ""}`;

  const pages: NotebookPage[] = [
    {
      title: "Átomos, moléculas y cristales",
      beats: 3,
      tutor: {
        say: ["Los átomos se unen formando moléculas o grandes redes llamadas cristales."],
        doubts: [{ id: "sal", label: "¿La sal tiene moléculas?", message: "No: es un cristal de iones Na⁺ y Cl⁻ colocados en red. NaCl indica la proporción, 1 a 1." }],
      },
    },
    {
      title: "Leer una fórmula",
      beats: 2,
      tutor: {
        say: ["Una fórmula dice qué elementos hay y cuántos átomos de cada uno."],
        doubts: [{ id: "uno", label: "¿Y si no hay subíndice?", message: "Significa 1: en CO₂ hay un carbono y dos oxígenos." }],
      },
    },
    {
      title: "Masa molecular",
      beats: 2,
      tutor: {
        say: ["La masa molecular es la suma de las masas de todos los átomos de la molécula."],
        doubts: [{ id: "u", label: "¿Qué es la u?", message: "La unidad de masa atómica: la doceava parte de la masa de un átomo de carbono-12." }],
      },
    },
    {
      title: "Construye el metano",
      done: result?.ok === true,
      tutor: {
        say: ["Construye una molécula de metano, CH₄."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Lee los subíndices: C sin número y H con un 4." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq2-20" title="Átomos, moléculas e iones: fórmulas" level="Física y Química; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; cómo se agrupan los átomos">Átomos, moléculas y cristales</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Los gases nobles existen como <strong>átomos</strong> sueltos, como el helio.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Muchas sustancias forman <strong>moléculas</strong>: grupos de átomos unidos, como O₂ o H₂O. Si tienen un solo elemento son sustancias simples; si tienen varios, compuestos.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Otras forman <strong>cristales</strong>: redes enormes, como la sal, con iones Na⁺ y Cl⁻ alternados.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Átomo de helio, molécula de agua y cristal de sal">
                    <defs>
                      <radialGradient id="fq2-20-he" cx="35%" cy="30%" r="70%">
                        <stop offset="0%" stopColor="#c4b5fd" />
                        <stop offset="48%" stopColor={C.point} />
                        <stop offset="100%" stopColor="#4c1d95" />
                      </radialGradient>
                      <radialGradient id="fq2-20-o" cx="35%" cy="30%" r="70%">
                        <stop offset="0%" stopColor="#f87171" />
                        <stop offset="48%" stopColor="#d0482f" />
                        <stop offset="100%" stopColor="#7f1d1d" />
                      </radialGradient>
                      <radialGradient id="fq2-20-hb" cx="35%" cy="30%" r="70%">
                        <stop offset="0%" stopColor="#7cb5ff" />
                        <stop offset="48%" stopColor={C.curve} />
                        <stop offset="100%" stopColor="#103475" />
                      </radialGradient>
                      <radialGradient id="fq2-20-na" cx="35%" cy="30%" r="70%">
                        <stop offset="0%" stopColor="#fcd34d" />
                        <stop offset="50%" stopColor={C.secant} />
                        <stop offset="100%" stopColor="#78350f" />
                      </radialGradient>
                      <radialGradient id="fq2-20-cl" cx="35%" cy="30%" r="70%">
                        <stop offset="0%" stopColor="#6ee7b7" />
                        <stop offset="50%" stopColor={C.tangent} />
                        <stop offset="100%" stopColor="#064e3b" />
                      </radialGradient>
                    </defs>

                    <line x1={132} x2={132} y1={54} y2={264} stroke={`${C.muted}44`} strokeWidth={1.2} strokeDasharray="4 4" />
                    <line x1={278} x2={278} y1={54} y2={264} stroke={`${C.muted}44`} strokeWidth={1.2} strokeDasharray="4 4" />

                    {/* Átomo suelto */}
                    <circle cx={68} cy={146} r={22} fill="url(#fq2-20-he)" stroke="#4c1d95" strokeWidth={1.3} />
                    <circle cx={61} cy={139} r={3.5} fill="#ffffff" opacity={0.45} />
                    <text x={68} y={151} textAnchor="middle" fontSize={14} fontWeight={700} fill="#fffef7">
                      He
                    </text>
                    <text x={68} y={236} textAnchor="middle" fontSize={14.5} fontWeight={700} fill={C.ink}>
                      átomo
                    </text>
                    <text x={68} y={255} textAnchor="middle" fontSize={12.5} fill={C.muted}>
                      He
                    </text>

                    {/* Molécula */}
                    <g opacity={beat >= 1 ? 1 : 0.2}>
                      <line x1={205} y1={132} x2={174} y2={166} stroke={C.muted} strokeWidth={4} strokeLinecap="round" />
                      <line x1={205} y1={132} x2={236} y2={166} stroke={C.muted} strokeWidth={4} strokeLinecap="round" />
                      <circle cx={205} cy={132} r={21} fill="url(#fq2-20-o)" stroke="#7f1d1d" strokeWidth={1.3} />
                      <text x={205} y={137} textAnchor="middle" fontSize={14} fontWeight={700} fill="#fffef7">
                        O
                      </text>
                      <circle cx={174} cy={166} r={13.5} fill="url(#fq2-20-hb)" stroke="#103475" strokeWidth={1.2} />
                      <text x={174} y={170.5} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#fffef7">
                        H
                      </text>
                      <circle cx={236} cy={166} r={13.5} fill="url(#fq2-20-hb)" stroke="#103475" strokeWidth={1.2} />
                      <text x={236} y={170.5} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#fffef7">
                        H
                      </text>
                      <text x={205} y={236} textAnchor="middle" fontSize={14.5} fontWeight={700} fill={C.ink}>
                        molécula
                      </text>
                      <text x={205} y={255} textAnchor="middle" fontSize={12.5} fill={C.muted}>
                        {hsub("H₂O")}
                      </text>
                    </g>

                    {/* Cristal */}
                    <g opacity={beat >= 2 ? 1 : 0.2}>
                      {[0, 1, 2, 3].map((r) => (
                        <line key={`rh-${r}`} x1={333} y1={100 + r * 30} x2={423} y2={100 + r * 30} stroke={`${C.muted}88`} strokeWidth={2} />
                      ))}
                      {[0, 1, 2, 3].map((c) => (
                        <line key={`cv-${c}`} x1={333 + c * 30} y1={100} x2={333 + c * 30} y2={190} stroke={`${C.muted}88`} strokeWidth={2} />
                      ))}
                      {Array.from({ length: 16 }, (_, i) => {
                        const col = i % 4;
                        const row = Math.floor(i / 4);
                        const x = 333 + col * 30;
                        const y = 100 + row * 30;
                        const isNa = (col + row) % 2 === 1;
                        return isNa ? (
                          <g key={i}>
                            <circle cx={x} cy={y} r={9.5} fill="url(#fq2-20-na)" stroke="#78350f" strokeWidth={1} />
                            <path d={`M${x - 3},${y} H${x + 3} M${x},${y - 3} V${y + 3}`} stroke="#fffef7" strokeWidth={1.4} strokeLinecap="round" />
                          </g>
                        ) : (
                          <g key={i}>
                            <circle cx={x} cy={y} r={13} fill="url(#fq2-20-cl)" stroke="#064e3b" strokeWidth={1} />
                            <line x1={x - 3.5} x2={x + 3.5} y1={y} y2={y} stroke="#fffef7" strokeWidth={1.5} strokeLinecap="round" />
                          </g>
                        );
                      })}
                      <text x={378} y={236} textAnchor="middle" fontSize={14.5} fontWeight={700} fill={C.ink}>
                        cristal
                      </text>
                      <text x={378} y={255} textAnchor="middle" fontSize={12.5} fill={C.muted}>
                        {hsub("NaCl (red Na⁺/Cl⁻)")}
                      </text>
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; símbolos y subíndices">Leer una fórmula</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En H₂O, el 2 es un <strong>subíndice</strong>: dos átomos de hidrógeno. El O no lleva número: uno de oxígeno.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La glucosa, C₆H₁₂O₆, tiene 6 + 12 + 6 = 24 átomos por molécula.</p>
                    <Note tone="blue">Un número delante, como 2 H₂O, cuenta moléculas: dos moléculas de agua.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Fórmula del agua con su subíndice">
                    <defs>
                      <radialGradient id="fq2-20-f1-o" cx="35%" cy="30%" r="70%">
                        <stop offset="0%" stopColor="#f87171" />
                        <stop offset="48%" stopColor="#d0482f" />
                        <stop offset="100%" stopColor="#7f1d1d" />
                      </radialGradient>
                      <radialGradient id="fq2-20-f1-h" cx="35%" cy="30%" r="70%">
                        <stop offset="0%" stopColor="#7cb5ff" />
                        <stop offset="48%" stopColor={C.curve} />
                        <stop offset="100%" stopColor="#103475" />
                      </radialGradient>
                    </defs>

                    <text x={114} y={108} textAnchor="middle" fontSize={68} fontWeight={700} fill={C.ink}>
                      H
                    </text>
                    <text x={152} y={126} textAnchor="middle" fontSize={38} fontWeight={700} fill={C.derivative}>
                      2
                    </text>
                    <text x={192} y={108} textAnchor="middle" fontSize={68} fontWeight={700} fill={C.ink}>
                      O
                    </text>

                    <line x1={152} x2={152} y1={164} y2={141} stroke={C.derivative} strokeWidth={1.5} />
                    <path d={arrowHeadPath(152, 164, 152, 136, 7)} fill={C.derivative} />
                    <text x={152} y={180} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={C.derivative}>
                      subíndice: 2 átomos de H
                    </text>

                    <text x={196} y={26} textAnchor="middle" fontSize={12.5} fill={C.muted}>
                      sin subíndice: 1 átomo de O
                    </text>
                    <line x1={196} x2={196} y1={33} y2={46} stroke={C.muted} strokeWidth={1.4} />
                    <path d={arrowHeadPath(196, 33, 196, 51, 7)} fill={C.muted} />

                    <text x={286} y={108} textAnchor="middle" fontSize={26} fill={C.muted}>
                      =
                    </text>
                    {[
                      [368, 102, 1],
                    ].map(([cx, cy, s], i) => (
                      <g key={`mw0-${i}`}>
                        <line x1={cx} y1={cy! - 12 * s!} x2={cx! - 26 * s!} y2={cy! + 18 * s!} stroke={C.muted} strokeWidth={3.5 * s!} strokeLinecap="round" />
                        <line x1={cx} y1={cy! - 12 * s!} x2={cx! + 26 * s!} y2={cy! + 18 * s!} stroke={C.muted} strokeWidth={3.5 * s!} strokeLinecap="round" />
                        <circle cx={cx} cy={cy! - 12 * s!} r={19 * s!} fill="url(#fq2-20-f1-o)" stroke="#7f1d1d" strokeWidth={1.2} />
                        <text x={cx} y={cy! - 7 * s!} textAnchor="middle" fontSize={13 * s!} fontWeight={700} fill="#fffef7">
                          O
                        </text>
                        <circle cx={cx! - 26 * s!} cy={cy! + 18 * s!} r={12 * s!} fill="url(#fq2-20-f1-h)" stroke="#103475" strokeWidth={1.1} />
                        <text x={cx! - 26 * s!} y={cy! + 22 * s!} textAnchor="middle" fontSize={11 * s!} fontWeight={700} fill="#fffef7">
                          H
                        </text>
                        <circle cx={cx! + 26 * s!} cy={cy! + 18 * s!} r={12 * s!} fill="url(#fq2-20-f1-h)" stroke="#103475" strokeWidth={1.1} />
                        <text x={cx! + 26 * s!} y={cy! + 22 * s!} textAnchor="middle" fontSize={11 * s!} fontWeight={700} fill="#fffef7">
                          H
                        </text>
                      </g>
                    ))}

                    <g opacity={beat >= 1 ? 1 : 0.2}>
                      <rect x={28} y={204} width={424} height={94} rx={12} fill={`${C.point}0c`} stroke={`${C.point}44`} strokeWidth={1.2} />
                      <text x={76} y={262} textAnchor="middle" fontSize={50} fontWeight={700} fill={C.point}>
                        2
                      </text>
                      <text x={148} y={262} textAnchor="middle" fontSize={44} fontWeight={700} fill={C.ink}>
                        {hsub("H₂O")}
                      </text>
                      <text x={76} y={288} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.point}>
                        2 moléculas
                      </text>
                      <text x={214} y={256} textAnchor="middle" fontSize={24} fill={C.muted}>
                        =
                      </text>
                      {[284, 384].map((cx, i) => {
                        const cy = 248;
                        const s = 0.78;
                        return (
                          <g key={`mw-${i}`}>
                            <line x1={cx} y1={cy - 12 * s} x2={cx - 26 * s} y2={cy + 18 * s} stroke={C.muted} strokeWidth={3.5 * s} strokeLinecap="round" />
                            <line x1={cx} y1={cy - 12 * s} x2={cx + 26 * s} y2={cy + 18 * s} stroke={C.muted} strokeWidth={3.5 * s} strokeLinecap="round" />
                            <circle cx={cx} cy={cy - 12 * s} r={19 * s} fill="url(#fq2-20-f1-o)" stroke="#7f1d1d" strokeWidth={1.1} />
                            <text x={cx} y={cy - 7.5 * s} textAnchor="middle" fontSize={12} fontWeight={700} fill="#fffef7">
                              O
                            </text>
                            <circle cx={cx - 26 * s} cy={cy + 18 * s} r={12 * s} fill="url(#fq2-20-f1-h)" stroke="#103475" strokeWidth={1} />
                            <text x={cx - 26 * s} y={cy + 22 * s} textAnchor="middle" fontSize={10} fontWeight={700} fill="#fffef7">
                              H
                            </text>
                            <circle cx={cx + 26 * s} cy={cy + 18 * s} r={12 * s} fill="url(#fq2-20-f1-h)" stroke="#103475" strokeWidth={1} />
                            <text x={cx + 26 * s} y={cy + 22 * s} textAnchor="middle" fontSize={10} fontWeight={700} fill="#fffef7">
                              H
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
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; sumar átomos">Masa molecular</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Con H = 1 u y O = 16 u, el agua:</p>
                    <Formula tex="M(\mathrm{H_2O}) = 2 \cdot 1 + 16 = 18\ \text{u}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con C = 12 u, el dióxido de carbono:</p>
                    <Formula tex="M(\mathrm{CO_2}) = 12 + 2 \cdot 16 = 44\ \text{u}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Barras de masa de los átomos del agua y del CO2">
                    {/* H₂O */}
                    <text x={56} y={72} fontSize={16} fontWeight={700} fill={C.ink}>
                      {hsub("H₂O")}
                    </text>
                    <rect x={56} y={84} width={7.4} height={36} rx={2} fill={C.curve} stroke="#fffef7" strokeWidth={1.2} />
                    <rect x={63.4} y={84} width={7.4} height={36} rx={2} fill={C.curve} stroke="#fffef7" strokeWidth={1.2} />
                    <rect x={70.8} y={84} width={118.4} height={36} rx={4} fill={C.derivative} stroke="#fffef7" strokeWidth={1.5} />
                    <text x={130} y={107} textAnchor="middle" fontSize={13} fontWeight={600} fill="#fffef7">
                      O · 16 u
                    </text>
                    <text x={204} y={108} fontSize={16} fontWeight={700} fill={C.ink}>
                      = 18 u
                    </text>
                    <line x1={63} x2={63} y1={132} y2={122} stroke={C.curve} strokeWidth={1.1} />
                    <text x={64} y={145} fontSize={11.5} fontWeight={600} fill={C.curve}>
                      2 H (2×1 u)
                    </text>

                    {/* CO₂ */}
                    <g opacity={beat >= 1 ? 1 : 0.2}>
                      <text x={56} y={178} fontSize={16} fontWeight={700} fill={C.ink}>
                        {hsub("CO₂")}
                      </text>
                      <rect x={56} y={190} width={88.8} height={36} rx={4} fill={C.ink} stroke="#fffef7" strokeWidth={1.5} />
                      <text x={100.4} y={213} textAnchor="middle" fontSize={13} fontWeight={600} fill="#fffef7">
                        C · 12 u
                      </text>
                      <rect x={144.8} y={190} width={118.4} height={36} rx={4} fill={C.derivative} stroke="#fffef7" strokeWidth={1.5} />
                      <text x={204} y={213} textAnchor="middle" fontSize={13} fontWeight={600} fill="#fffef7">
                        O · 16 u
                      </text>
                      <rect x={263.2} y={190} width={118.4} height={36} rx={4} fill={C.derivative} stroke="#fffef7" strokeWidth={1.5} />
                      <text x={322.4} y={213} textAnchor="middle" fontSize={13} fontWeight={600} fill="#fffef7">
                        O · 16 u
                      </text>
                      <text x={394} y={214} fontSize={16} fontWeight={700} fill={C.ink}>
                        = 44 u
                      </text>
                    </g>

                    {/* Leyenda inferior */}
                    <circle cx={114} cy={278} r={5} fill={C.curve} />
                    <text x={124} y={282} fontSize={12.5} fill={C.muted}>
                      H = 1 u
                    </text>
                    <circle cx={196} cy={278} r={5} fill={C.ink} />
                    <text x={206} y={282} fontSize={12.5} fill={C.muted}>
                      C = 12 u
                    </text>
                    <circle cx={286} cy={278} r={5} fill={C.derivative} />
                    <text x={296} y={282} fontSize={12.5} fill={C.muted}>
                      O = 16 u
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Construye el metano</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Construye una molécula de metano, CH₄.</p>
                <p className="nb-caption">Toma átomos de la bandeja. Para devolver uno, pulsa sobre él en el dibujo. La masa incluye todos los átomos elegidos, incluso los que quedan sin enlazar.</p>
                <Formula tex={`${formula || "\\varnothing"} \\qquad M = ${molarMass(state.c, state.h)}\\ \\text{u}`} />
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Mesa para construir el metano">
                  <Molecule c={state.c} h={state.h} remove={(kind) => setState((s) => ({ ...s, [kind]: Math.max(0, s[kind] - 1), checked: false }))} />
                  {solved && <text x={240} y={227} textAnchor="middle" fontSize={17} fill={C.tangent}>{hsub("CH₄ · 16 u")}</text>}
                  {(["c", "h"] as const).map((kind, i) => {
                    const max = i ? 8 : 3;
                    const count = max - state[kind];
                    const name = i ? "Hidrógeno" : "Carbono";
                    return (
                      <g key={kind} transform={`translate(${i ? 245 : 10} 248)`}>
                        <Piece disabled={!count} label={`Tomar un átomo de ${name}. Quedan ${count}`}
                          act={() => setState((s) => ({ ...s, [kind]: Math.min(max, s[kind] + 1), checked: false }))}>
                          <rect width={225} height={66} rx={10} fill={i ? "#edf6ff" : "#eef0f6"} stroke={i ? C.curve : C.muted} />
                          <text x={14} y={24} fontSize={15} fill={C.ink}>{name} · {i ? 1 : 12} u</text>
                          <text x={211} y={24} textAnchor="end" fontSize={14} fill={C.muted}>Quedan {count}</text>
                          {Array.from({ length: max }, (_, j) => (
                            <circle key={j} cx={24 + j * 25} cy={46} r={i ? 8 : 11} fill={j >= count ? "none" : i ? "#fff" : C.ink}
                              stroke={i ? C.curve : C.ink} opacity={j < count ? 1 : 0.18} />
                          ))}
                        </Piece>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
