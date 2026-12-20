"use client";

import { useState } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Agarre } from "../interactivos/Agarre";
import { Feedback } from "../derivadas-1bach/shared";

/** Física y Química 2.º ESO · 02 La materia y sus propiedades · 2. Los estados de agregación. */

/** Reto: dos jeringuillas de 60 mL, una con aire y otra con agua. */
type State = { air: number; water: number; checked: boolean };
const INITIAL: State = { air: 60, water: 60, checked: false };
const ml = (v: unknown, d: number) => (typeof v === "number" && Number.isFinite(v) ? Math.max(10, Math.min(60, Math.round(v / 5) * 5)) : d);
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { air: ml(s.air, 60), water: WATER_MIN, checked: s.checked === true };
};

/** El agua casi no se comprime: su émbolo no baja de 60 mL. */
export const WATER_MIN = 60;

export function checkSyringes(air: number) {
  if (air === 20) return { ok: true, message: "Conseguido: el aire pasa de 60 a 20 mL, un tercio. El agua, por mucho que aprietes, sigue en 60 mL." };
  if (air === 60) return { ok: false, message: "El aire sigue en 60 mL: empuja su émbolo para comprimirlo." };
  return { ok: false, message: `El aire ocupa ${air} mL. Un tercio de 60 mL son 20 mL.` };
}

/** Jeringuilla horizontal: cuerpo de 60 mL y émbolo en `vol`. */
function Syringe({ y, vol, color, dots }: { y: number; vol: number; color: string; dots: "gas" | "liquid" }) {
  const x0 = 80,
    perMl = 4.4;
  const end = x0 + vol * perMl;
  const liquid = dots === "liquid";
  const n = liquid ? 32 * 4 : 18;
  return (
    <g>
      <rect x={x0} y={y} width={vol * perMl} height={44} fill={dots === "liquid" ? `${C.curve}55` : `${C.curve}11`} />
      {Array.from({ length: n }, (_, i) => {
        const row = Math.floor(i / (liquid ? 32 : 6));
        const fx = liquid ? ((i % 32) + 0.35 + (row % 2) * 0.4) / 32 : ((i % 6) + 0.5 + 0.19 * Math.sin(i * 7)) / 6;
        const fy = liquid ? (row + 0.5 + 0.1 * Math.cos(i * 3)) / 4 : (row + 0.5 + 0.22 * Math.cos(i * 4)) / 3;
        return <circle key={i} cx={x0 + 3 + fx * (vol * perMl - 6)} cy={y + 2 + fy * 33} r={liquid ? 3.3 : 2.5} fill={color} />;
      })}
      <path d={`M${x0},${y} h${60 * perMl} M${x0},${y + 44} h${60 * perMl} M${x0},${y} v44`} stroke={C.ink} strokeWidth={2.2} fill="none" />
      <rect x={end} y={y + 3} width={8} height={38} fill={C.muted} />
      <line x1={end + 8} x2={end + 70} y1={y + 22} y2={y + 22} stroke={C.muted} strokeWidth={6} />
      <path d={`M${x0 - 8},${y + 13} h8 v18 h-8 z`} fill={C.muted} stroke={C.ink} />
      <path d={`M${end + 66},${y + 8} v28`} stroke={C.ink} strokeWidth={5} strokeLinecap="round" />
      {Array.from({ length: 31 }, (_, i) => <line key={i} x1={x0 + i * 8.8} x2={x0 + i * 8.8} y1={y + 44} y2={y + 44 - (i % 5 === 0 ? 9 : 4)} stroke={C.ink} />)}
      {[10, 20, 30, 40, 50, 60].map((m) => (
        <g key={m}>
          <line x1={x0 + m * perMl} x2={x0 + m * perMl} y1={y - 6} y2={y} stroke={C.ink} />
          <text x={x0 + m * perMl} y={y - 10} textAnchor="middle" fontSize={11} fill={C.muted}>
            {m}
          </text>
        </g>
      ))}
    </g>
  );
}

export default function L07Estados() {
  const [pressed, setPressed] = useState(false);
  const [state, setState] = useNotebookState("fq2-07", INITIAL, validate);
  const result = state.checked ? checkSyringes(state.air) : null;

  const pages: NotebookPage[] = [
    {
      title: "Sólido, líquido y gas",
      beats: 3,
      tutor: {
        say: ["La materia se presenta en tres estados: sólido, líquido y gas."],
        doubts: [{ id: "arena", label: "¿La arena es un líquido? Toma la forma del cubo…", message: "No: cada grano es un sólido con su forma. Lo que se adapta es el montón de granos." }],
      },
    },
    {
      title: "¿Se comprime?",
      beats: 2,
      tutor: {
        say: ["Los gases se comprimen con facilidad; los líquidos y los sólidos, casi nada."],
        doubts: [{ id: "bombona", label: "¿Por eso hay bombonas de gas?", message: "Sí: se comprime mucho gas en poco volumen." }],
      },
    },
    {
      title: "Comprime el aire",
      done: result?.ok === true,
      tutor: {
        say: ["Reduce el volumen del aire a la tercera parte. Prueba también con el agua."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Hay 60 mL de aire: la tercera parte son 20 mL. Lleva el émbolo hasta la marca de 20." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq2-07" title="Los estados de agregación" level="Física y Química; 2.º ESO" pages={pages} onReset={() => { setPressed(false); setState(INITIAL); }}>
      {(page, beat) => {
        if (page === 0) {
          const box = (x: number, k: number, label: string) => (
            <g opacity={beat >= k ? 1 : 0.2}>
              <path d={`M${x},90 V250 H${x + 120} V90`} fill="none" stroke={C.ink} strokeWidth={2} />
              {k === 1 && <path d={`M${x},190 q30,-5 60,0 t60,0 V248 H${x} Z`} fill={`${C.curve}22`} />}
              {Array.from({ length: 18 }, (_, i) => {
                const px = k === 0 ? 35 + (i % 6) * 10 : k === 1 ? 10 + (i % 6) * 19 + (Math.floor(i / 6) % 2) * 3 : 9 + ((i * 41) % 102);
                const py = k === 0 ? 203 + Math.floor(i / 6) * 12 : k === 1 ? 202 + Math.floor(i / 6) * 18 : 101 + ((i * 67) % 140);
                return <circle key={i} cx={x + px} cy={py} r={3.8} fill={C.curve} stroke={C.ink} strokeWidth={0.6} />;
              })}
              <text x={x + 60} y={280} textAnchor="middle" fontSize={15} fill={C.ink}>
                {label}
              </text>
            </g>
          );
          return (
            <>
              <PageHeading eyebrow="Explicar; forma y volumen">Sólido, líquido y gas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Sólido:</strong> forma y volumen propios. No fluye.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Líquido:</strong> volumen propio, pero toma la forma del recipiente. Fluye.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p><strong>Gas:</strong> ni forma ni volumen propios: ocupa todo el recipiente.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Un sólido, un líquido y un gas en tres recipientes">
                    {box(20, 0, "sólido")}
                    {box(180, 1, "líquido")}
                    {box(340, 2, "gas")}
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; apretar una jeringuilla">¿Se comprime?</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Tapamos una jeringuilla con 60 mL de aire y empujamos: el aire se deja comprimir. Hay mucho espacio vacío entre sus partículas.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con 60 mL de agua, por mucho que apretemos, el volumen casi no cambia: sus partículas ya están juntas.</p>
                    <Note tone="blue">Por eso los gases no tienen volumen propio y los líquidos sí.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Jeringuilla de aire comprimida y jeringuilla de agua">
                    <Syringe y={80} vol={beat >= 1 ? 30 : 60} color={C.curve} dots="gas" />
                    <Syringe y={200} vol={60} color={C.curve} dots="liquid" />
                    <text x={20} y={108} fontSize={14} fill={C.ink}>
                      aire
                    </text>
                    <text x={20} y={228} fontSize={14} fill={C.ink}>
                      agua
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Comprime el aire</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Las dos jeringuillas tienen 60 mL y están tapadas. Reduce el volumen del aire a la tercera parte.</p>
                <p className="nb-caption">Empuja ambos émbolos hacia la izquierda con el ratón o las flechas. ¿Qué ocurre al ejercer presión sobre el agua?</p>
                <div role="status">{pressed && <Note tone="blue">El agua sigue en 60 mL. Sus partículas ya están muy juntas y apenas se puede comprimir.</Note>}</div>
                <Formula tex={`V_{\\text{aire}} = ${state.air}\\ \\text{mL} \\qquad V_{\\text{agua}} = ${state.water}\\ \\text{mL}`} />
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: dos jeringuillas tapadas">
                  <Syringe y={80} vol={state.air} color={solved ? C.tangent : C.curve} dots="gas" />
                  <Syringe y={210} vol={state.water} color={C.curve} dots="liquid" />
                  <text x={20} y={108} fontSize={14} fill={C.ink}>
                    aire
                  </text>
                  <text x={20} y={238} fontSize={14} fill={C.ink}>
                    agua
                  </text>
                  <Agarre x={80 + state.air * 4.4 + 66} y={102} label={`Émbolo del aire, ${state.air} mL`}
                    onMove={(x) => {
                      const air = Math.max(10, Math.min(60, Math.round((x - 146) / 4.4 / 5) * 5));
                      setState((s) => s.air === air ? s : { ...s, air, checked: false });
                    }}
                    onStep={(d) => setState((s) => ({ ...s, air: Math.max(10, Math.min(60, s.air + d * 5)), checked: false }))}>
                    <rect x={-4} y={-14} width={8} height={28} rx={3} fill={C.curve} />
                  </Agarre>
                  <Agarre x={80 + state.water * 4.4 + 66} y={232} label="Émbolo del agua, 60 mL, volumen prácticamente constante"
                    onMove={(x) => { if (x < 410) setPressed(true); }} onStep={() => setPressed(true)}>
                    <rect x={-4} y={-14} width={8} height={28} rx={3} fill={pressed ? C.secant : C.curve} />
                  </Agarre>
                  {pressed && (
                    <g stroke={C.secant} strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M458 232 H422 l8 -7 M422 232 l8 7" />
                      <path d="M344 260 v10" />
                      <text x={344} y={288} fill={C.secant} stroke="none" textAnchor="middle" fontSize={15}>60 mL</text>
                    </g>
                  )}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
