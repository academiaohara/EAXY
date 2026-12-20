"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { plainRelation } from "../format";
import { round6 } from "./gravedad";
import { AxisMark, Lens, Ray, UprightArrow } from "./optica";

/** Física 2.º Bachillerato · 7 Óptica · 5. Lentes delgadas. */

/** Reto: proyector con lente de f' = 10 cm y pantalla a 60 cm de la lente.
 *  Normas DIN: 1/s' − 1/s = 1/f'. Con s' = 60: 1/s = 1/60 − 1/10 → s = −12 cm; A = s'/s = −5. */
export const FOCAL = 10;
export const SCREEN = 60;
export const D_MIN = 10;
export const D_MAX = 20;

type State = { d: number; checked: boolean };
const INITIAL: State = { d: D_MAX, checked: false };
const validate = (raw: unknown): State => {
  const v = (raw ?? {}) as Partial<State>;
  const ok = typeof v.d === "number" && Number.isInteger(v.d) && v.d >= D_MIN && v.d <= D_MAX;
  return { d: ok ? (v.d as number) : D_MAX, checked: v.checked === true };
};

/** Posición de la imagen s' (cm, DIN) de una diapositiva a d cm delante de la lente; null si va al infinito. */
export function lensImage(d: number) {
  if (d === FOCAL) return null;
  const s = -d;
  const sp = round6(1 / (1 / FOCAL + 1 / s));
  return { sp, a: round6(sp / s) };
}

export function checkProjector(d: number) {
  const img = lensImage(d);
  if (!img) return { ok: false, message: "Con la diapositiva en el foco, los rayos salen paralelos: la imagen se forma en el infinito." };
  if (img.sp === SCREEN)
    return { ok: true, message: "Conseguido: 1/s = 1/s′ − 1/f′ = 1/60 − 1/10 → s = −12 cm. A = s′/s = −5: la imagen sale invertida y cinco veces mayor (por eso la diapositiva se mete al revés)." };
  return {
    ok: false,
    message: `La imagen se forma a ${plainRelation(img.sp)} cm de la lente, ${img.sp < SCREEN ? "antes de la pantalla: acerca la diapositiva a la lente" : "detrás de la pantalla: aleja la diapositiva de la lente"}.`,
  };
}

/** Dibujo del reto: lente en x = 150, eje en y = 160, 1 cm = 5 px; pantalla a 60 cm (x = 450). */
const LX = 150;
const AY = 160;
const K = 5;
const OH = 14;

export default function L36Lentes() {
  const [state, setState] = useNotebookState("fis2b-36", INITIAL, validate);
  const result = state.checked ? checkProjector(state.d) : null;
  const solved = result?.ok === true;
  const img = lensImage(state.d);
  const ox = LX - state.d * K;
  const sx = LX + SCREEN * K;
  const tip = AY - OH;
  const color = solved ? C.tangent : C.curve;
  /** Rayos en la pantalla: el paralelo (que pasa por F') y el central (que no se desvía). */
  const yParallel = tip + ((AY - tip) * (sx - LX)) / (FOCAL * K);
  const yCentral = tip + ((AY - tip) * (sx - ox)) / (LX - ox);
  const spot = Math.abs(yParallel - yCentral);

  const pages: NotebookPage[] = [
    {
      title: "Lentes delgadas",
      beats: 3,
      tutor: {
        say: ["Una lente es un trozo de vidrio con caras curvas que refracta la luz dos veces. Si es delgada, basta con tratarla como un plano."],
        doubts: [{ id: "dioptria", label: "¿Qué es una dioptría?", message: "La unidad de potencia: P = 1/f′ con f′ en metros. Una lente de 2 dioptrías tiene f′ = 0,5 m." }],
      },
    },
    {
      title: "La ecuación de las lentes",
      beats: 3,
      tutor: {
        say: ["Con las normas DIN, la luz va de izquierda a derecha: el objeto real está en s negativa y la imagen real en s′ positiva."],
        doubts: [{ id: "espejo", label: "¿Por qué el signo cambia respecto al espejo?", message: "Porque en la lente la imagen real se forma al otro lado, a la derecha, mientras que en el espejo la luz vuelve hacia la izquierda." }],
      },
    },
    {
      title: "Enfoca el proyector",
      done: solved,
      tutor: {
        say: ["Mueve la diapositiva hasta que la imagen salga nítida en la pantalla."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Con f′ = 10 cm y s′ = 60 cm: 1/s = 1/s′ − 1/f′. La diapositiva tiene que estar algo más allá del foco." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fis2b-36" title="Lentes delgadas" level="Física; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; P = 1 / f′">Lentes delgadas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Convergentes</strong> (más gruesas en el centro): los rayos paralelos se juntan en el foco imagen F′.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Divergentes</strong> (más finas en el centro): los rayos paralelos se separan como si salieran de F′.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>La potencia mide cuánto desvían, en dioptrías (D):</p>
                    <Formula tex="P = \dfrac{1}{f'}" />
                    <Note tone="blue">Positiva en las convergentes, negativa en las divergentes.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Lente convergente y lente divergente con rayos paralelos">
                    <line x1={20} y1={90} x2={460} y2={90} stroke={C.muted} />
                    <Lens x={180} y={90} h={50} converging />
                    {[-30, 0, 30].map((dy) => (
                      <Ray key={dy} points={[[30, 90 + dy], [180, 90 + dy], [300, 90], [380, 90 - dy * (80 / 120)]]} color={C.curve} />
                    ))}
                    <AxisMark x={300} y={90} label="F′" color={C.curve} />
                    {beat >= 1 && (
                      <g>
                        <line x1={20} y1={240} x2={460} y2={240} stroke={C.muted} />
                        <Lens x={180} y={240} h={50} converging={false} />
                        {[-30, 0, 30].map((dy) => (
                          <g key={dy}>
                            <Ray points={[[30, 240 + dy], [180, 240 + dy], [400, 240 + dy + dy * (220 / 100)]]} color={C.curve} />
                            {dy !== 0 && <Ray points={[[180, 240 + dy], [80, 240]]} color={C.curve} dashed width={1} />}
                          </g>
                        ))}
                        <AxisMark x={80} y={240} label="F′" color={C.curve} />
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
              <PageHeading eyebrow="Explicar; 1/s′ − 1/s = 1/f′">La ecuación de las lentes</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Para una lente delgada, con signos DIN:</p>
                    <Formula tex="\dfrac{1}{s'} - \dfrac{1}{s} = \dfrac{1}{f'};\qquad A = \dfrac{s'}{s}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Ejemplo: f′ = 10 cm y el objeto en s = −30 cm.</p>
                    <Formula tex="\dfrac{1}{s'} = \dfrac{1}{10} - \dfrac{1}{30} \Rightarrow s' = 15\ \text{cm};\quad A = \dfrac{15}{-30} = -0{,}5" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Imagen real (s′ &gt; 0), invertida y de la mitad de tamaño: así trabaja una cámara.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Trazado de rayos de una lente convergente con imagen real">
                    <line x1={20} y1={AY} x2={460} y2={AY} stroke={C.muted} />
                    <Lens x={240} y={AY} h={80} converging />
                    <AxisMark x={240 - 60} y={AY} label="F" />
                    <AxisMark x={240 + 60} y={AY} label="F′" color={C.curve} />
                    <UprightArrow x={240 - 180} y0={AY} h={50} color={C.point} label="objeto" />
                    {beat >= 1 && (
                      <g>
                        <Ray points={[[60, AY - 50], [240, AY - 50], [330, AY + 25]]} color={C.curve} />
                        <Ray points={[[60, AY - 50], [330, AY + 25]]} color={C.secant} />
                        <UprightArrow x={330} y0={AY} h={-25} color={C.tangent} label="imagen" />
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Enfoca el proyector</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un proyector tiene una lente convergente de f′ = 10 cm y la pantalla está a 60 cm de la lente. Mueve la diapositiva hasta que la imagen salga nítida.</p>
                <p className="nb-caption">Arrastra el punto de la escala: distancia de la diapositiva a la lente. Cuanto más ancha la mancha en la pantalla, más borrosa.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: posición de la diapositiva para una imagen nítida">
                  <line x1={20} y1={AY} x2={470} y2={AY} stroke={C.muted} />
                  <Lens x={LX} y={AY} h={60} converging />
                  <AxisMark x={LX - FOCAL * K} y={AY} label="F" />
                  <AxisMark x={LX + FOCAL * K} y={AY} label="F′" color={C.curve} />
                  <rect x={sx} y={AY - 120} width={8} height={240} fill={`${C.muted}55`} stroke={C.ink} />
                  <UprightArrow x={ox} y0={AY} h={OH} color={C.point} />
                  <text x={ox} y={AY + 34} textAnchor="middle" fontSize={11} fill={C.point}>diapositiva</text>
                  <Ray points={[[ox, tip], [LX, tip], [sx, yParallel]]} color={color} />
                  <Ray points={[[ox, tip], [sx, yCentral]]} color={color} />
                  <rect x={sx - 2} y={Math.min(yParallel, yCentral) - 2} width={4} height={spot + 4} fill={color} opacity={0.8} />
                  {img && img.sp === SCREEN && <UprightArrow x={sx - 10} y0={AY} h={AY - yCentral} color={color} />}
                  <text x={466} y={24} textAnchor="end" fontSize={13} fill={solved ? C.tangent : C.ink}>{img ? (img.sp === SCREEN ? "nítida" : `mancha de ${num(spot / K, 1)} cm`) : "rayos paralelos"}</text>
                  <Scale x0={180} y={300} width={180} min={D_MIN} max={D_MAX} step={1} value={state.d} label="diapositiva" unit="cm" color={C.point} onChange={(n) => setState((s) => (s.d === n ? s : { d: n, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
