"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";
import { Card, Link } from "./piezas";

/** Tecnología 1.º ESO · 03 Materiales de uso técnico · 6. Materiales textiles, pétreos y cerámicos. */

/** Reto: hormigón en proporción 1 : 2 : 3 (cemento, arena, grava) con 2 cubos de cemento: 4 de arena y 6 de grava. */
export const CEMENT = 2;

type State = { sand: number; gravel: number; checked: boolean };
const INITIAL: State = { sand: 0, gravel: 0, checked: false };
const int = (v: unknown) => (typeof v === "number" && Number.isInteger(v) && v >= 0 && v <= 10 ? v : 0);
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { sand: int(s.sand), gravel: int(s.gravel), checked: s.checked === true };
};

export function checkConcrete(sand: number, gravel: number) {
  const sandOk = sand === 2 * CEMENT;
  const gravelOk = gravel === 3 * CEMENT;
  if (sandOk && gravelOk) return { ok: true, message: "Conseguido: 2 de cemento, 4 de arena y 6 de grava guardan la proporción 1 : 2 : 3. Con agua, el cemento fragua y une la arena y la grava." };
  if (gravel === 0 && sand > 0) return { ok: false, message: "Sin grava, la mezcla de cemento, arena y agua es mortero, no hormigón." };
  if (sandOk) return { ok: false, message: `La arena está bien. De grava van 3 cubos por cada cubo de cemento, y hay ${gravel}.` };
  if (gravelOk) return { ok: false, message: `La grava está bien. De arena van 2 cubos por cada cubo de cemento, y hay ${sand}.` };
  return { ok: false, message: `Con ${CEMENT} de cemento, ${sand} de arena y ${gravel} de grava no se guarda la proporción 1 : 2 : 3.` };
}

/** Columnas de cubos del reto: 18 px por cubo. */
const B = 18;
const BASE = 226;
const COLS = [
  { label: "cemento", x: 140, color: C.muted },
  { label: "arena", x: 240, color: C.secant },
  { label: "grava", x: 340, color: C.ink },
];

function Buckets({ x, n, color }: { x: number; n: number; color: string }) {
  return (
    <g>
      {Array.from({ length: n }, (_, k) => (
        <path key={k} d={`M${x - 18},${BASE - (k + 1) * B + 2} h36 l-4,${B - 4} h-28 z`} fill={`${color}55`} stroke={C.ink} strokeWidth={1} />
      ))}
    </g>
  );
}

export default function L20Petreos() {
  const [state, setState] = useNotebookState("tec1-20", INITIAL, validate);
  const result = state.checked ? checkConcrete(state.sand, state.gravel) : null;
  const solved = result?.ok === true;
  const counts = [CEMENT, state.sand, state.gravel];

  const pages: NotebookPage[] = [
    {
      title: "De la fibra al tejido",
      beats: 2,
      tutor: {
        say: ["Los textiles se fabrican con fibras que se hilan y después se tejen."],
        doubts: [{ id: "sinteticas", label: "¿Por qué hay tanto poliéster?", message: "Es barato y resistente, aunque transpira peor que el algodón y procede del petróleo." }],
      },
    },
    {
      title: "Piedra, cemento y cerámica",
      beats: 3,
      tutor: {
        say: ["Los pétreos salen de la piedra; los cerámicos, de arcilla cocida; el vidrio, de arena fundida."],
        doubts: [{ id: "armado", label: "¿Qué es el hormigón armado?", message: "Hormigón con varillas de acero dentro: el hormigón aguanta la compresión y el acero, la tracción." }],
      },
    },
    {
      title: "Prepara el hormigón",
      done: solved,
      tutor: {
        say: ["Añade cubos de arena y de grava para hacer hormigón con los dos cubos de cemento."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "1 : 2 : 3 quiere decir que por cada cubo de cemento van dos de arena y tres de grava." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-20" title="Materiales textiles, pétreos y cerámicos" level="Tecnología · 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · hilar y tejer">De la fibra al tejido</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Las fibras se retuercen para formar hilos y los hilos se cruzan para formar la tela.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Fibras naturales: algodón, lino, lana, seda. Transpiran, pero se arrugan o encogen. Sintéticas: poliéster, nailon. Resistentes y baratas, pero salen del petróleo.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Fibras, hilo y tela tejida">
                    <path d="M40,120 q20,-10 40,0 M40,130 q20,10 40,-4 M44,140 q18,-8 36,2" fill="none" stroke={C.secant} strokeWidth={1.5} />
                    <text x={60} y={180} textAnchor="middle" fontSize={12} fill={C.secant}>
                      fibra
                    </text>
                    <Link x1={96} y1={130} x2={136} y2={130} />
                    <path d="M150,130 c10,-12 20,12 30,0 s20,12 30,0 s20,12 30,0" fill="none" stroke={C.secant} strokeWidth={3} />
                    <text x={195} y={180} textAnchor="middle" fontSize={12} fill={C.secant}>
                      hilo
                    </text>
                    <Link x1={256} y1={130} x2={296} y2={130} />
                    {[0, 1, 2, 3, 4, 5].map((k) => (
                      <line key={`h${k}`} x1={310} x2={430} y1={95 + k * 14} y2={95 + k * 14} stroke={C.secant} strokeWidth={4} />
                    ))}
                    {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => (
                      <line key={`v${k}`} x1={318 + k * 15} x2={318 + k * 15} y1={88} y2={172} stroke={C.curve} strokeWidth={4} strokeDasharray="7 7" strokeDashoffset={k % 2 ? 7 : 0} />
                    ))}
                    <text x={370} y={200} textAnchor="middle" fontSize={12} fill={C.curve}>
                      tela
                    </text>
                    {beat >= 1 && <Card x={150} y={260} w={180} h={44} label="naturales" sub="algodón, lana, seda" color={C.tangent} />}
                    {beat >= 1 && <Card x={350} y={260} w={180} h={44} label="sintéticas" sub="poliéster, nailon" color={C.point} />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · pétreos, cerámicos y vidrio">Piedra, cemento y cerámica</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Piedra natural: granito, mármol, pizarra. Dura y duradera, pero pesada y cara.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Cemento: caliza y arcilla cocidas y molidas. Con arena y agua da mortero; con arena, grava y agua, hormigón.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Cerámica: arcilla moldeada y cocida (ladrillo, teja, porcelana). Vidrio: arena fundida con sosa y cal.</p>
                    <Note tone="blue">Aguantan bien el calor y la compresión, pero son frágiles.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Piedra, cemento, mortero, hormigón, cerámica y vidrio">
                    <Card x={110} y={70} w={170} h={50} label="piedra natural" sub="granito, mármol" color={C.muted} />
                    {beat >= 1 && <Card x={110} y={160} w={170} h={50} label="mortero" sub="cemento + arena" color={C.secant} />}
                    {beat >= 1 && <Card x={110} y={250} w={170} h={50} label="hormigón" sub="cemento + arena + grava" color={C.ink} />}
                    {beat >= 2 && <Card x={350} y={110} w={170} h={50} label="cerámica" sub="arcilla cocida" color={C.derivative} />}
                    {beat >= 2 && <Card x={350} y={210} w={170} h={50} label="vidrio" sub="arena fundida" color={C.curve} />}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Prepara el hormigón</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Para una solera se prepara hormigón en proporción 1 : 2 : 3 de cemento, arena y grava. Ya hay 2 cubos de cemento: añade la arena y la grava.</p>
                <p className="nb-caption">Arrastra los puntos de las escalas, en cubos.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: cubos de cemento, arena y grava">
                  <line x1={100} x2={380} y1={BASE} y2={BASE} stroke={solved ? C.tangent : C.ink} strokeWidth={2} />
                  {COLS.map((c, i) => (
                    <g key={c.label}>
                      <Buckets x={c.x} n={counts[i]} color={c.color} />
                      <text x={c.x} y={BASE + 16} textAnchor="middle" fontSize={12} fill={c.color === C.ink ? C.muted : c.color}>
                        {`${c.label}: ${counts[i]}`}
                      </text>
                    </g>
                  ))}
                  <Scale x0={150} y={268} width={200} min={0} max={10} step={1} value={state.sand} label="arena" unit="cubos" color={C.secant} onChange={(v) => setState((s) => (s.sand === v ? s : { ...s, sand: v, checked: false }))} />
                  <Scale x0={150} y={302} width={200} min={0} max={10} step={1} value={state.gravel} label="grava" unit="cubos" color={C.point} onChange={(v) => setState((s) => (s.gravel === v ? s : { ...s, gravel: v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
