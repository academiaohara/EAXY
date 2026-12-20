"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { plainRelation } from "../format";
import { round6 } from "./gravedad";
import { AxisMark, Ray, UprightArrow } from "./optica";

/** Física 2.º Bachillerato · 7 Óptica · 4. Espejos esféricos. */

/** Reto: espejo cóncavo de focal 10 cm; imagen real del doble de tamaño.
 *  Normas DIN: 1/s' + 1/s = 1/f, A = −s'/s. Con f = −10 cm: s = −15 cm → s' = −30 cm, A = −2. */
export const FOCAL = 10;
export const S_MIN = 5;
export const S_MAX = 40;
export const S_STEP = 5;

type State = { s: number; checked: boolean };
const INITIAL: State = { s: S_MAX, checked: false };
const validate = (raw: unknown): State => {
  const v = (raw ?? {}) as Partial<State>;
  const ok = typeof v.s === "number" && Number.isInteger(v.s / S_STEP) && v.s >= S_MIN && v.s <= S_MAX;
  return { s: ok ? (v.s as number) : S_MAX, checked: v.checked === true };
};

/** Imagen de un objeto a distancia d (cm) delante del espejo cóncavo, con signos DIN; null si se forma en el infinito. */
export function mirrorImage(d: number) {
  if (d === FOCAL) return null;
  const s = -d;
  const f = -FOCAL;
  const sp = round6(1 / (1 / f - 1 / s));
  const a = round6(-sp / s);
  return { sp, a, real: sp < 0 };
}

export function checkMirror(d: number) {
  const img = mirrorImage(d);
  if (!img) return { ok: false, message: "Con el objeto en el foco, los rayos reflejados salen paralelos: la imagen se forma en el infinito." };
  if (img.real && img.a === -2)
    return { ok: true, message: "Conseguido: s = −15 cm, f = −10 cm → 1/s′ = 1/f − 1/s = −1/30, s′ = −30 cm y A = −s′/s = −2: real, invertida y doble." };
  if (!img.real) return { ok: false, message: `La imagen es virtual y derecha (A ${plainRelation(img.a)}), detrás del espejo: no se puede recoger en una pantalla. Aleja el objeto más allá del foco.` };
  return { ok: false, message: `Real e invertida, pero A ${plainRelation(img.a)}: ${Math.abs(img.a) < 2 ? "acerca el objeto al espejo" : "aléjalo"}.` };
}

/** Dibujo: espejo en x = 390, eje en y = 170, 1 cm = 7 px. */
const MX = 390;
const AY = 170;
const K = 7;
const H = 30;

function MirrorArc({ color }: { color: string }) {
  const R = 2 * FOCAL * K;
  const cx = MX - R;
  const pts = Array.from({ length: 41 }, (_, i) => {
    const t = ((-0.5 + i / 40) * Math.PI) / 2.6;
    return `${(cx + R * Math.cos(t)).toFixed(1)},${(AY + R * Math.sin(t)).toFixed(1)}`;
  }).join(" ");
  return <polyline points={pts} fill="none" stroke={color} strokeWidth={3} />;
}

export default function L35Espejos() {
  const [state, setState] = useNotebookState("fis2b-35", INITIAL, validate);
  const result = state.checked ? checkMirror(state.s) : null;
  const solved = result?.ok === true;
  const img = mirrorImage(state.s);
  const ox = MX - state.s * K;
  const tipY = AY - H;
  const fx = MX - FOCAL * K;
  const cx = MX - 2 * FOCAL * K;
  const rayColor = solved ? C.tangent : C.curve;
  const ix = img ? MX + img.sp * K : 0;
  const ih = img ? H * img.a : 0;
  /** Rayo por el centro de curvatura: corta el plano del espejo en la prolongación de punta → C. */
  /*  Con el objeto en C, ese rayo no existe: se usa el que pasa por F y vuelve paralelo al eje. */
  const hitC = ox === cx ? tipY + ((MX - ox) * (AY - tipY)) / (fx - ox) : AY + ((tipY - AY) * (MX - cx)) / (ox - cx);

  const pages: NotebookPage[] = [
    {
      title: "Espejos esféricos",
      beats: 3,
      tutor: {
        say: ["Un espejo esférico es un trozo de esfera reflectante. El centro de la esfera y el foco son sus puntos clave."],
        doubts: [{ id: "convexo", label: "¿Para qué sirve uno convexo?", message: "Da siempre imágenes virtuales, derechas y más pequeñas, pero con un campo de visión amplio: retrovisores y espejos de cruces." }],
      },
    },
    {
      title: "La ecuación del espejo",
      beats: 3,
      tutor: {
        say: ["Con las normas DIN, las distancias se miden desde el espejo: negativas hacia la izquierda, donde está el objeto."],
        doubts: [{ id: "signos", label: "¿Por qué tantos signos?", message: "Porque así una sola ecuación sirve para todos los casos: el signo de s′ dice si la imagen es real o virtual y el de A si está derecha o invertida." }],
      },
    },
    {
      title: "Imagen real y doble",
      done: solved,
      tutor: {
        say: ["Coloca el objeto delante del espejo cóncavo para obtener una imagen real del doble de tamaño."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Real e invertida del doble: A = −2, así que s′ = 2s. Sustituye en 1/s′ + 1/s = 1/f con f = −10 cm." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fis2b-35" title="Espejos esféricos" level="Física; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; f = R / 2">Espejos esféricos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El <strong>cóncavo</strong> refleja por el interior de la esfera; el <strong>convexo</strong>, por el exterior. C es el centro de curvatura.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Los rayos paralelos al eje se reflejan pasando por el foco F, a mitad de camino entre C y el espejo:</p>
                    <Formula tex="f = \dfrac{R}{2}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Un rayo que pasa por C llega perpendicular al espejo y vuelve por el mismo camino.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Espejo cóncavo con rayos paralelos que se reflejan por el foco">
                    <line x1={30} y1={AY} x2={420} y2={AY} stroke={C.muted} />
                    <MirrorArc color={C.ink} />
                    <AxisMark x={cx} y={AY} label="C" />
                    {beat >= 1 && <AxisMark x={fx} y={AY} label="F" color={C.curve} />}
                    {beat >= 1 &&
                      [-60, -30, 30, 60].map((dy) => <Ray key={dy} points={[[40, AY + dy], [MX - (dy * dy) / (4 * FOCAL * K), AY + dy], [fx - 60, AY - (dy * 60) / (FOCAL * K)]]} color={C.curve} />)}
                    {beat >= 2 && <Ray points={[[60, AY - 50], [MX - 5, AY - 50 + ((MX - 65) * 50) / (cx - 60)]]} color={C.point} width={2} />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; 1/s′ + 1/s = 1/f">La ecuación del espejo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Con s la posición del objeto, s′ la de la imagen y f la focal (negativa en un cóncavo):</p>
                    <Formula tex="\dfrac{1}{s'} + \dfrac{1}{s} = \dfrac{1}{f};\qquad A = -\dfrac{s'}{s}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>s′ negativa: imagen real, delante del espejo. A negativo: imagen invertida.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Ejemplo: f = −10 cm y el objeto en s = −40 cm.</p>
                    <Formula tex="\dfrac{1}{s'} = -\dfrac{1}{10} + \dfrac{1}{40} \Rightarrow s' \approx -13{,}3\ \text{cm};\quad A \approx -0{,}33" />
                    <Note tone="blue">Real, invertida y más pequeña: la imagen está entre F y C.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Trazado de rayos para un objeto lejano">
                    <line x1={30} y1={AY} x2={420} y2={AY} stroke={C.muted} />
                    <line x1={MX} y1={AY - 90} x2={MX} y2={AY + 90} stroke={C.ink} strokeWidth={3} />
                    <AxisMark x={fx} y={AY} label="F" color={C.curve} />
                    <AxisMark x={cx} y={AY} label="C" />
                    <UprightArrow x={MX - 40 * K} y0={AY} h={H} color={C.point} label="objeto" />
                    {beat >= 1 && (
                      <g>
                        <Ray points={[[MX - 40 * K, AY - H], [MX, AY - H], [MX - (40 / 3) * K, AY + 10]]} color={C.curve} />
                        <Ray points={[[MX - 40 * K, AY - H], [MX, AY - H + (H * (MX - (MX - 40 * K))) / (cx - (MX - 40 * K))], [MX - (40 / 3) * K, AY + 10]]} color={C.secant} />
                        <UprightArrow x={MX - (40 / 3) * K} y0={AY} h={-10} color={C.tangent} label="imagen" />
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Imagen real y doble</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un espejo cóncavo tiene una focal de 10 cm. Coloca el objeto para que su imagen sea real y del doble de tamaño. Los rayos se trazan solos.</p>
                <p className="nb-caption">Arrastra el punto de la escala: distancia del objeto al espejo.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: posición del objeto ante un espejo cóncavo">
                  <line x1={20} y1={AY} x2={470} y2={AY} stroke={C.muted} />
                  <line x1={MX} y1={AY - 100} x2={MX} y2={AY + 80} stroke={C.ink} strokeWidth={3} />
                  {Array.from({ length: 9 }, (_, i) => (
                    <line key={i} x1={MX} y1={AY - 100 + i * 22} x2={MX + 8} y2={AY - 92 + i * 22} stroke={C.ink} />
                  ))}
                  <AxisMark x={fx} y={AY} label="F" color={C.curve} />
                  <AxisMark x={cx} y={AY} label="C" />
                  <UprightArrow x={ox} y0={AY} h={H} color={C.point} label="objeto" />
                  <Ray points={[[ox, tipY], [MX, tipY]]} color={rayColor} />
                  <Ray points={[[ox, tipY], [MX, hitC]]} color={rayColor} />
                  {img && img.real && (
                    <g>
                      <Ray points={[[MX, tipY], [ix, AY - ih]]} color={rayColor} />
                      <Ray points={[[MX, hitC], [ix, AY - ih]]} color={rayColor} />
                      <UprightArrow x={ix} y0={AY} h={ih} color={solved ? C.tangent : C.derivative} label="imagen" />
                    </g>
                  )}
                  {img && !img.real && (
                    <g>
                      <Ray points={[[MX, tipY], [MX - 100, tipY + (100 * (AY - tipY)) / (MX - fx)]]} color={rayColor} />
                      <Ray points={[[MX, hitC], [cx - 60, AY + ((AY - hitC) * 60) / (MX - cx)]]} color={rayColor} />
                      <Ray points={[[MX, tipY], [ix, AY - ih]]} color={rayColor} dashed />
                      <Ray points={[[MX, hitC], [ix, AY - ih]]} color={rayColor} dashed />
                      <UprightArrow x={ix} y0={AY} h={ih} color={C.derivative} label="virtual" dashed />
                    </g>
                  )}
                  {!img && <Ray points={[[MX, tipY], [fx, AY], [fx - 120, AY + (120 * (AY - tipY)) / (MX - fx)]]} color={rayColor} />}
                  {!img && <Ray points={[[MX, hitC], [cx - 60, AY + ((AY - hitC) * 60) / (MX - cx)]]} color={rayColor} />}
                  <text x={20} y={26} fontSize={13} fill={solved ? C.tangent : C.ink}>{img ? `A ${plainRelation(img.a)}` : "imagen en el infinito"}</text>
                  <Scale x0={180} y={296} width={180} min={S_MIN} max={S_MAX} step={S_STEP} value={state.s} label="distancia" unit="cm" color={C.point} onChange={(n) => setState((s) => (s.s === n ? s : { s: n, checked: false }))} />
                  <text x={MX + 10} y={AY + 100} fontSize={10} fill={C.muted}>{`f = ${num(FOCAL)} cm`}</text>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
