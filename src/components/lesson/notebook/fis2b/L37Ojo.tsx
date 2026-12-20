"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { Lens, Ray } from "./optica";

/** Física 2.º Bachillerato · 7 Óptica · 6. El ojo y los instrumentos ópticos. */

/** Reto: un miope con el punto remoto a 50 cm. La lente lleva el infinito a ese punto: P = 1/f' = −1/0,5 = −2 D. */
export const FAR_POINT = 0.5;
export const P_MIN = -4;
export const P_MAX = 4;
export const P_STEP = 0.5;

type State = { p: number; checked: boolean };
const INITIAL: State = { p: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.p === "number" && Number.isInteger(s.p / P_STEP) && s.p >= P_MIN && s.p <= P_MAX;
  return { p: ok ? (s.p as number) : 0, checked: s.checked === true };
};

/** Desajuste (D) del enfoque de un objeto lejano con el ojo relajado: 0 sobre la retina, positivo delante. */
export const defocus = (p: number) => p + 1 / FAR_POINT;

export function checkGlasses(p: number) {
  const e = defocus(p);
  if (e === 0)
    return { ok: true, message: "Conseguido: una divergente de −2 D (f′ = −50 cm) forma la imagen del infinito en el punto remoto, a 50 cm, y el ojo relajado la enfoca sobre la retina." };
  if (e > 0)
    return { ok: false, message: `Con ${num(p)} D, los objetos lejanos siguen enfocándose delante de la retina: hace falta una lente más divergente.` };
  return { ok: false, message: `Con ${num(p)} D te has pasado: la imagen queda detrás de la retina y el ojo tendría que acomodar siempre. Menos potencia negativa.` };
}

/** Ojo del reto: cristalino en x = 290, retina en x = 400, eje en y = 160. Esquema no a escala: el desajuste se exagera. */
const EX = 290;
const RX = 400;
const AY = 160;
const GX = 160;

function Eye({ color = C.ink }: { color?: string }) {
  return (
    <g>
      <ellipse cx={345} cy={AY} rx={68} ry={78} fill="#fff" stroke={color} strokeWidth={2} />
      <path d={`M${RX},${AY - 50} Q${RX + 16},${AY} ${RX},${AY + 50}`} fill="none" stroke={C.curve} strokeWidth={3} />
      <Lens x={EX} y={AY} h={34} converging color={C.point} />
    </g>
  );
}

export default function L37Ojo() {
  const [state, setState] = useNotebookState("fis2b-37", INITIAL, validate);
  const result = state.checked ? checkGlasses(state.p) : null;
  const solved = result?.ok === true;
  const e = defocus(state.p);
  const fx = RX - e * 14;
  const color = solved ? C.tangent : C.secant;
  const blur = Math.abs(e) * 6;

  const pages: NotebookPage[] = [
    {
      title: "El ojo",
      beats: 3,
      tutor: {
        say: ["El ojo es un sistema óptico: córnea y cristalino forman una lente convergente que proyecta la imagen sobre la retina."],
        doubts: [{ id: "invertida", label: "¿La imagen sale invertida?", message: "Sí, en la retina la imagen está invertida. Es el cerebro el que la interpreta derecha." }],
      },
    },
    {
      title: "Defectos e instrumentos",
      beats: 3,
      tutor: {
        say: ["Si el ojo no enfoca bien a ciertas distancias, una lente delante lo corrige."],
        doubts: [{ id: "presbicia", label: "¿Qué es la vista cansada?", message: "La presbicia: con la edad el cristalino pierde flexibilidad y el punto próximo se aleja. Se corrige con lentes convergentes para leer." }],
      },
    },
    {
      title: "Gafas para un miope",
      done: solved,
      tutor: {
        say: ["Elige la potencia de la lente para que el ojo miope vea nítido un objeto lejano sin esforzarse."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "La lente tiene que formar la imagen de un objeto en el infinito justo en el punto remoto: f′ = −50 cm." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fis2b-37" title="El ojo y los instrumentos ópticos" level="Física; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; acomodación">El ojo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Córnea y cristalino suman unas 60 dioptrías. La imagen se forma sobre la retina, a unos 17 mm.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Acomodación</strong>: los músculos ciliares abomban el cristalino para enfocar objetos cercanos.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Un ojo sano ve nítido desde el <strong>punto próximo</strong> (unos 25 cm) hasta el <strong>punto remoto</strong> (el infinito).</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ojo que enfoca rayos paralelos sobre la retina">
                    <line x1={20} y1={AY} x2={420} y2={AY} stroke={C.muted} strokeDasharray="3 3" />
                    <Eye />
                    {[-24, 24].map((dy) => (
                      <Ray key={dy} points={[[40, AY + dy], [EX, AY + dy], [RX, AY]]} color={C.secant} />
                    ))}
                    <text x={RX + 22} y={AY - 40} fontSize={11} fill={C.curve}>retina</text>
                    <text x={EX} y={AY + 60} textAnchor="middle" fontSize={11} fill={C.point}>cristalino</text>
                    {beat >= 1 && <text x={60} y={60} fontSize={12} fill={C.ink}>enfoca de 25 cm a ∞</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; P = −1 / PR">Defectos e instrumentos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Miopía</strong>: el ojo converge demasiado y lo lejano se enfoca delante de la retina. El punto remoto está a una distancia finita PR.</p>
                    <Formula tex="P = -\dfrac{1}{PR}\ \text{(lente divergente)}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Hipermetropía</strong>: converge poco y lo cercano se enfoca detrás. Se corrige con una lente convergente.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Instrumentos: la lupa es una convergente con el objeto dentro de su foco (imagen virtual y mayor); el microscopio y el telescopio combinan dos lentes, objetivo y ocular.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ojo miope que enfoca delante de la retina">
                    <line x1={20} y1={AY} x2={420} y2={AY} stroke={C.muted} strokeDasharray="3 3" />
                    <Eye />
                    {beat === 0 &&
                      [-24, 24].map((dy) => (
                        <Ray key={dy} points={[[40, AY + dy], [EX, AY + dy], [RX - 34, AY], [RX, AY - dy * (34 / 76)]]} color={C.secant} />
                      ))}
                    {beat >= 1 &&
                      [-24, 24].map((dy) => (
                        <g key={dy}>
                          <Ray points={[[40, AY + dy], [EX, AY + dy], [RX, AY + dy * (34 / 144)]]} color={C.curve} />
                          <Ray points={[[RX, AY + dy * (34 / 144)], [RX + 34, AY]]} color={C.curve} dashed />
                        </g>
                      ))}
                    <text x={60} y={60} fontSize={12} fill={beat === 0 ? C.secant : C.curve}>{beat === 0 ? "miope: enfoca delante" : "hipermétrope: enfocaría detrás"}</text>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Gafas para un miope</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un miope tiene el punto remoto a 50 cm. Elige la potencia de la lente de sus gafas para que vea nítido un objeto lejano con el ojo relajado.</p>
                <p className="nb-caption">Arrastra el punto de la escala de potencia. El esquema exagera la distancia entre el foco y la retina.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: potencia de la lente que corrige la miopía">
                  <line x1={20} y1={AY} x2={420} y2={AY} stroke={C.muted} strokeDasharray="3 3" />
                  <Eye />
                  {state.p !== 0 && <Lens x={GX} y={AY} h={48} converging={state.p > 0} color={C.derivative} />}
                  {[-24, 24].map((dy) => {
                    const hy = AY + dy * (1 - state.p * 0.06);
                    return (
                      <g key={dy}>
                        {fx <= RX ? (
                          <Ray points={[[30, AY + dy], [GX, AY + dy], [EX, hy], [fx, AY], [RX, AY - ((hy - AY) * (RX - fx)) / (fx - EX)]]} color={color} />
                        ) : (
                          <>
                            <Ray points={[[30, AY + dy], [GX, AY + dy], [EX, hy], [RX, AY + ((hy - AY) * (fx - RX)) / (fx - EX)]]} color={color} />
                            <Ray points={[[RX, AY + ((hy - AY) * (fx - RX)) / (fx - EX)], [fx, AY]]} color={color} dashed />
                          </>
                        )}
                      </g>
                    );
                  })}
                  <rect x={RX + 4} y={AY - blur / 2 - 2} width={5} height={blur + 4} fill={color} opacity={0.8} />
                  <text x={466} y={24} textAnchor="end" fontSize={13} fill={solved ? C.tangent : C.ink}>{e === 0 ? "nítido" : e > 0 ? "enfoca delante" : "enfoca detrás"}</text>
                  <text x={GX} y={AY + 72} textAnchor="middle" fontSize={11} fill={C.derivative}>{state.p === 0 ? "sin gafas" : "gafas"}</text>
                  <Scale x0={180} y={300} width={180} min={P_MIN} max={P_MAX} step={P_STEP} value={state.p} label="potencia" unit="D" color={C.point} onChange={(n) => setState((s) => (s.p === n ? s : { p: n, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
