"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";
import { Card, euros } from "./piezas";

/** Tecnología 1.º ESO · 01 La tecnología y el proceso tecnológico · 7. Presupuesto, evaluación y propuestas de mejora. */

/** Reto: perchero para 25 mochilas, un gancho por mochila. Listón de 3,50 € (10 ganchos por listón), gancho de 0,40 €,
 *  10 % para imprevistos y 25 € como máximo. 3 listones + 25 ganchos = 20,50 € → 22,55 € con imprevistos. */
export const BAGS = 25;
export const PER_BAR = 10;
export const BAR_PRICE = 3.5;
export const HOOK_PRICE = 0.4;
export const MARGIN = 0.1;
export const BUDGET = 25;

type State = { bars: number; hooks: number; checked: boolean };
const INITIAL: State = { bars: 0, hooks: 0, checked: false };
const int = (v: unknown, hi: number) => (typeof v === "number" && Number.isInteger(v) && v >= 0 && v <= hi ? v : 0);
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { bars: int(s.bars, 5), hooks: int(s.hooks, 40), checked: s.checked === true };
};

/** Coste de materiales y total con imprevistos, en céntimos redondeados. */
export const materials = (bars: number, hooks: number) => Math.round((bars * BAR_PRICE + hooks * HOOK_PRICE) * 100) / 100;
export const total = (bars: number, hooks: number) => Math.round(materials(bars, hooks) * (1 + MARGIN) * 100) / 100;

export function checkRack(bars: number, hooks: number) {
  const t = total(bars, hooks);
  if (hooks < BAGS) return { ok: false, message: `Con ${hooks} ganchos no cuelgan las 25 mochilas: no cumple el requisito.` };
  if (hooks > bars * PER_BAR) return { ok: false, message: `${hooks} ganchos necesitan ${Math.ceil(hooks / PER_BAR)} listones y solo hay ${bars}.` };
  if (t > BUDGET) return { ok: false, message: `Total con imprevistos: ${euros(t)}. Te pasas de los 25 €.` };
  if (hooks > BAGS) return { ok: false, message: `Cumple y cabe en el presupuesto, pero sobran ${hooks - BAGS} ganchos: es gasto que no hace falta.` };
  return { ok: true, message: `Conseguido: 3 · 3,50 + 25 · 0,40 = 20,50 €; con el 10 % de imprevistos, ${euros(t)}, por debajo de 25 €.` };
}

/** Perchero del reto: listones de 200 px con 10 huecos de 20 px. */
const LX = 40;
const LY = (b: number) => 50 + b * 46;

export default function L07Presupuesto() {
  const [state, setState] = useNotebookState("tec1-07", INITIAL, validate);
  const result = state.checked ? checkRack(state.bars, state.hooks) : null;
  const solved = result?.ok === true;
  const m = materials(state.bars, state.hooks);
  const t = total(state.bars, state.hooks);
  const hooks = Array.from({ length: state.hooks }, (_, k) => ({ b: Math.floor(k / PER_BAR), s: k % PER_BAR }));
  const EY = (e: number) => 250 - e * 6;

  const pages: NotebookPage[] = [
    {
      title: "El presupuesto",
      beats: 3,
      tutor: {
        say: ["Un presupuesto estima lo que va a costar el proyecto antes de comprar nada."],
        doubts: [{ id: "margen", label: "¿Por qué un margen para imprevistos?", message: "Porque siempre se rompe una broca o se tuerce un tornillo. Un 10 % de más evita quedarse sin dinero a mitad del proyecto." }],
      },
    },
    {
      title: "Evaluar y mejorar",
      beats: 2,
      tutor: {
        say: ["Al final se comprueba si el producto cumple los requisitos, con criterios que se puedan medir."],
        doubts: [{ id: "opinion", label: "¿«Queda bonito» es un criterio?", message: "No sirve para evaluar: es una opinión. Un criterio sería «aguanta 5 kg por gancho durante un minuto»." }],
      },
    },
    {
      title: "Ajusta el presupuesto",
      done: solved,
      tutor: {
        say: ["Elige listones y ganchos para colgar 25 mochilas sin pasarte de 25 €, contando un 10 % para imprevistos."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Un gancho por mochila: 25 ganchos. Cada listón lleva 10, así que hacen falta 3 listones." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-07" title="Presupuesto, evaluación y propuestas de mejora" level="Tecnología · 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · cantidad por precio">El presupuesto</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El coste de cada material es la cantidad por el precio de una unidad: 2 tableros de 6,50 € cuestan 13 €.</p>
                    <Formula tex="\text{coste} = \text{cantidad} \times \text{precio unitario}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El total es la suma: tableros 13 €, tornillos 3,20 €, cola 2,40 € y barniz 5,90 € hacen 24,50 €.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Se añade un margen para imprevistos, por ejemplo un 10 %.</p>
                    <Note tone="blue">24,50 € + 10 % = 26,95 €.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Barra apilada con el coste de cada material">
                    <line x1={60} x2={420} y1={270} y2={270} stroke={C.muted} />
                    {[
                      { t: "tableros 13 €", v: 13, c: C.secant },
                      { t: "tornillos 3,20 €", v: 3.2, c: C.curve },
                      { t: "cola 2,40 €", v: 2.4, c: C.derivative },
                      { t: "barniz 5,90 €", v: 5.9, c: C.tangent },
                    ]
                      .filter((_, i) => i === 0 || beat >= 1)
                      .map((p, i, arr) => {
                        const below = arr.slice(0, i).reduce((s, q) => s + q.v, 0);
                        return (
                          <g key={p.t}>
                            <rect x={160} y={270 - (below + p.v) * 8} width={80} height={p.v * 8} fill={`${p.c}55`} stroke={C.ink} />
                            <text x={252} y={270 - (below + p.v / 2) * 8 + 4} fontSize={12} fill={C.ink}>
                              {p.t}
                            </text>
                          </g>
                        );
                      })}
                    {beat >= 2 && <rect x={160} y={270 - 26.95 * 8} width={80} height={2.45 * 8} fill="none" stroke={C.muted} strokeDasharray="4 3" />}
                    {beat >= 2 && (
                      <text x={150} y={270 - 25.7 * 8 + 4} textAnchor="end" fontSize={12} fill={C.muted}>
                        imprevistos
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
              <PageHeading eyebrow="Explicar · criterios medibles">Evaluar y mejorar</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Se prueba con criterios medibles: funcionamiento, resistencia, coste y plazo. El perchero aguantó 4 kg por gancho, no los 5 kg pedidos.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con esa observación se redacta una mejora concreta: reforzar la unión con una escuadra metálica y volver a probar.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Prueba de carga de un gancho y propuesta de mejora">
                    <rect x={60} y={60} width={200} height={16} fill={`${C.secant}55`} stroke={C.ink} />
                    <path d="M150,76 L150,110 Q150,124 162,124 Q172,124 172,114" fill="none" stroke={C.ink} strokeWidth={3} />
                    <rect x={130} y={150} width={50} height={50} fill={`${C.muted}33`} stroke={C.ink} />
                    <line x1={161} x2={155} y1={124} y2={150} stroke={C.ink} />
                    <text x={155} y={181} textAnchor="middle" fontSize={13} fill={C.ink}>
                      5 kg
                    </text>
                    <Card x={360} y={110} w={180} h={50} label="observación" sub="aguantó 4 kg, no 5" color={C.curve} />
                    {beat >= 1 && <Card x={360} y={200} w={180} h={50} label="mejora" sub="escuadra metálica" color={C.tangent} />}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Ajusta el presupuesto</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un perchero debe colgar 25 mochilas, una por gancho. Cada listón (3,50 €) lleva 10 ganchos (0,40 € cada uno). Hay 25 € y se reserva un 10 % para imprevistos.</p>
                <p className="nb-caption">Arrastra los puntos de las escalas de listones y ganchos. La barra de la derecha es el total con imprevistos.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: listones y ganchos de un perchero dentro del presupuesto">
                  {Array.from({ length: state.bars }, (_, b) => (
                    <rect key={b} x={LX} y={LY(b) - 8} width={200} height={14} rx={2} fill={`${C.secant}55`} stroke={C.ink} />
                  ))}
                  {hooks.map(({ b, s }) => {
                    const x = LX + 10 + s * 20;
                    const y = LY(Math.min(b, 4));
                    const loose = b >= state.bars;
                    return <path key={`${b}-${s}`} d={`M${x},${y + 6} L${x},${y + 18} Q${x},${y + 24} ${x + 5},${y + 24} Q${x + 9},${y + 24} ${x + 9},${y + 20}`} fill="none" stroke={loose ? C.curve : C.ink} strokeWidth={2} strokeDasharray={loose ? "3 2" : undefined} />;
                  })}
                  <line x1={330} x2={420} y1={EY(BUDGET)} y2={EY(BUDGET)} stroke={C.curve} strokeWidth={2} />
                  <text x={424} y={EY(BUDGET) + 4} fontSize={12} fill={C.curve}>
                    25 €
                  </text>
                  <rect x={350} y={EY(m)} width={50} height={m * 6} fill={`${C.secant}55`} stroke={C.ink} />
                  <rect x={350} y={EY(t)} width={50} height={(t - m) * 6} fill="none" stroke={C.muted} strokeDasharray="4 3" />
                  <line x1={330} x2={420} y1={250} y2={250} stroke={C.muted} />
                  <text x={342} y={EY(t) + 16} textAnchor="end" fontSize={13} fill={solved ? C.tangent : t > BUDGET ? C.curve : C.ink}>
                    {euros(t)}
                  </text>
                  <Scale x0={150} y={272} width={200} min={0} max={5} step={1} value={state.bars} label="listones" unit="" color={C.derivative} onChange={(v) => setState((s) => (s.bars === v ? s : { ...s, bars: v, checked: false }))} />
                  <Scale x0={150} y={304} width={200} min={0} max={40} step={1} value={state.hooks} label="ganchos" unit="" color={C.point} onChange={(v) => setState((s) => (s.hooks === v ? s : { ...s, hooks: v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
