"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";
import { AtomBall } from "./ciencia";

/** Física y Química 3.º ESO · 03 Elementos y compuestos químicos · 4. Enlace metálico y propiedades de las sustancias. */

/** Punto de fusión del cloruro de sodio (°C). */
export const MELT = 801;

type State = { t: number; checked: boolean };
const INITIAL: State = { t: 300, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.t === "number" && Number.isInteger(s.t / 100) && s.t >= 0 && s.t <= 1000;
  return { t: ok ? (s.t as number) : 300, checked: s.checked === true };
};

/** ¿Conduce el NaCl a la temperatura t? Solo si está fundido: sus iones pueden moverse. */
export const conducts = (t: number) => t > MELT;

export function checkMelt(t: number) {
  if (conducts(t)) return { ok: true, message: `Conseguido: a ${t} °C el cloruro de sodio está fundido (funde a 801 °C). Sus iones se mueven y llevan la corriente.` };
  return { ok: false, message: `A ${t} °C el cloruro de sodio sigue sólido: sus iones están fijos en la red y no pueden llevar la corriente.` };
}

/** Red de 12 iones Na⁺ y Cl⁻: ordenada si es sólido, desordenada si está fundido. */
function Ions({ x, y, molten, r = 12 }: { x: number; y: number; molten: boolean; r?: number }) {
  return (
    <g>
      {Array.from({ length: 12 }, (_, i) => {
        const col = i % 4;
        const row = Math.floor(i / 4);
        const dx = molten ? 9 * Math.sin(i * 2.3) : 0;
        const dy = molten ? 9 * Math.cos(i * 1.7) : 0;
        const cl = (col + row) % 2 === 1;
        return <AtomBall key={i} x={x + col * 2.3 * r + dx} y={y + row * 2.3 * r + dy} el={cl ? "Cl" : "Na"} r={r} label={cl ? "−" : "+"} />;
      })}
    </g>
  );
}

/** Mar de electrones: cationes ordenados con electrones libres entre ellos. */
function MetalSea({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 20} y={y - 20} width={200} height={140} rx={10} fill={`${C.curve}12`} stroke={C.curve} strokeDasharray="4 4" />
      {Array.from({ length: 12 }, (_, i) => (
        <AtomBall key={i} x={x + (i % 4) * 52} y={y + Math.floor(i / 4) * 48} el="Na" r={13} label="+" />
      ))}
      {Array.from({ length: 14 }, (_, i) => (
        <circle key={`e${i}`} cx={x + 20 + ((i * 37) % 170)} cy={y + 22 + ((i * 29) % 90)} r={3.5} fill={C.curve} />
      ))}
    </g>
  );
}

export default function L13Metalico() {
  const [state, setState] = useNotebookState("fq3-13", INITIAL, validate);
  const result = state.checked ? checkMelt(state.t) : null;
  const solved = result?.ok === true;
  const on = conducts(state.t);

  const pages: NotebookPage[] = [
    {
      title: "El enlace metálico",
      beats: 2,
      tutor: {
        say: ["En un metal, los átomos sueltan sus electrones de valencia, que se mueven libres entre los cationes."],
        doubts: [{ id: "maleable", label: "¿Por qué se dejan doblar?", message: "Los cationes pueden deslizarse unos sobre otros sin romper el enlace: el mar de electrones los sigue uniendo." }],
      },
    },
    {
      title: "El enlace decide las propiedades",
      beats: 3,
      tutor: {
        say: ["Según cómo estén unidas sus partículas, las sustancias conducen o no, funden a alta o baja temperatura."],
        doubts: [{ id: "diamante", label: "¿Y el diamante?", message: "Es covalente reticular: una red gigante de átomos unidos por enlaces covalentes. Durísimo, funde a temperatura muy alta y no conduce." }],
      },
    },
    {
      title: "Enciende la bombilla",
      done: solved,
      tutor: {
        say: ["Los electrodos están metidos en cloruro de sodio. Calienta hasta que la bombilla se encienda."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "La corriente en un compuesto iónico la llevan los iones, y solo se mueven si el sólido se ha fundido o disuelto." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq3-13" title="Enlace metálico y propiedades de las sustancias" level="Física y Química · 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · un mar de electrones">El enlace metálico</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Los cationes metálicos forman una red, y sus electrones de valencia circulan entre ellos: un «mar de electrones».</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Por eso los metales conducen el calor y la electricidad en estado sólido, brillan y son dúctiles y maleables.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cationes metálicos en un mar de electrones">
                    <MetalSea x={150} y={90} />
                    {beat >= 1 && (
                      <text x={240} y={270} textAnchor="middle" fontSize={14} fill={C.curve}>
                        electrones libres: conduce en sólido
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
              <PageHeading eyebrow="Explicar · tres tipos de sustancias">El enlace decide las propiedades</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Iónicas</strong>: sólidas, funden a temperatura alta; conducen solo fundidas o disueltas.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Covalentes moleculares</strong>: funden a temperatura baja y no conducen.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p><strong>Metálicas</strong>: conducen en estado sólido; insolubles en agua.</p>
                    <Note tone="blue">Las propiedades delatan el tipo de enlace.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Sustancia iónica, molecular y metálica">
                    <Ions x={50} y={60} molten={false} r={10} />
                    <text x={85} y={150} textAnchor="middle" fontSize={13} fill={C.ink}>
                      NaCl · iónica
                    </text>
                    {beat >= 1 &&
                      [
                        [220, 70],
                        [270, 110],
                        [230, 130],
                      ].map(([x, y], i) => (
                        <g key={i}>
                          <AtomBall x={x} y={y} el="O" r={11} />
                          <AtomBall x={x + 20} y={y} el="O" r={11} />
                        </g>
                      ))}
                    {beat >= 1 && (
                      <text x={250} y={170} textAnchor="middle" fontSize={13} fill={C.ink}>
                        O₂ · molecular
                      </text>
                    )}
                    {beat >= 2 && (
                      <g>
                        {Array.from({ length: 6 }, (_, i) => (
                          <AtomBall key={i} x={360 + (i % 3) * 34} y={70 + Math.floor(i / 3) * 34} el="Na" r={12} label="+" />
                        ))}
                        {[0, 1, 2, 3].map((i) => (
                          <circle key={i} cx={375 + i * 20} cy={88 + (i % 2) * 30} r={3} fill={C.curve} />
                        ))}
                        <text x={395} y={150} textAnchor="middle" fontSize={13} fill={C.ink}>
                          Cu · metálica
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
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Enciende la bombilla</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un circuito con una pila y una bombilla tiene los electrodos metidos en cloruro de sodio sólido. ¿Hasta dónde hay que calentarlo para que la bombilla luzca?</p>
                <p className="nb-caption">Arrastra el punto de la escala de temperatura del crisol.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: calentar cloruro de sodio hasta que conduzca">
                  <path d="M150,110 V40 H330 V110" fill="none" stroke={C.ink} strokeWidth={2} />
                  <rect x={220} y={28} width={40} height={24} fill="#fffef7" stroke={C.ink} />
                  <text x={240} y={45} textAnchor="middle" fontSize={11} fill={C.ink}>
                    pila
                  </text>
                  <circle cx={330} cy={70} r={16} fill={on ? `${C.secant}99` : "#fffef7"} stroke={C.ink} />
                  {on && <circle cx={330} cy={70} r={26} fill={`${C.secant}33`} />}
                  <path d="M120,110 v110 h240 v-110" fill={on ? `${C.derivative}22` : `${C.muted}18`} stroke={C.ink} strokeWidth={2} />
                  <rect x={145} y={100} width={10} height={90} fill={C.muted} />
                  <rect x={325} y={100} width={10} height={90} fill={C.muted} />
                  <Ions x={180} y={140} molten={on} r={11} />
                  <text x={240} y={245} textAnchor="middle" fontSize={13} fill={on ? (solved ? C.tangent : C.derivative) : C.ink}>
                    {on ? "fundido: los iones se mueven" : "sólido: iones fijos"}
                  </text>
                  <Scale x0={110} y={290} width={250} min={0} max={1000} step={100} value={state.t} label="T" unit="°C" color={C.derivative} onChange={(t) => setState((s) => (s.t === t ? s : { t, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
