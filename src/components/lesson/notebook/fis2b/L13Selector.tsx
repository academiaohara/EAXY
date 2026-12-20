"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";
import { round6 } from "./gravedad";
import { FieldGrid } from "./magnetico";

/** Física 2.º Bachillerato · 3 Campo magnético · 2. Selector de velocidades y ciclotrón. */

/** Reto: iones positivos a v = 2 · 10⁵ m/s entre placas con E = 4 · 10⁴ V/m (fuerza eléctrica hacia abajo).
 *  El campo B, que entra en el papel, empuja hacia arriba: pasan rectos si q·v·B = q·E → B = E / v = 0,2 T = 200 mT. */
export const B_MIN = 50;
export const B_MAX = 500;
export const B_STEP = 50;
export const B_OK = 200;

type State = { b: number; checked: boolean };
const INITIAL: State = { b: B_MIN, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.b === "number" && Number.isInteger(s.b / B_STEP) && s.b >= B_MIN && s.b <= B_MAX;
  return { b: ok ? (s.b as number) : B_MIN, checked: s.checked === true };
};

/** Fuerza magnética entre fuerza eléctrica: 1 si se equilibran. */
export const forceRatio = (bmT: number) => round6(bmT / B_OK);

export function checkSelector(bmT: number) {
  const k = forceRatio(bmT);
  if (k === 1)
    return { ok: true, message: "Conseguido: con B = 0,2 T la fuerza magnética q·v·B iguala a la eléctrica q·E y el ion pasa recto por la rendija. Solo pasan los que tienen v = E / B = 2 · 10⁵ m/s." };
  return { ok: false, message: k < 1 ? `Con ${bmT} mT gana la fuerza eléctrica y el ion se desvía hacia abajo: sube B.` : `Con ${bmT} mT gana la fuerza magnética y el ion se desvía hacia arriba: baja B.` };
}

/** Dibujo del reto: placas de x = 100 a 380, separación ±50 px alrededor de y = 150. */
const XA = 100;
const LEN = 280;
const YC = 150;
const HALF = 50;
const DEV = 70;

export default function L13Selector() {
  const [state, setState] = useNotebookState("fis2b-13", INITIAL, validate);
  const result = state.checked ? checkSelector(state.b) : null;
  const solved = result?.ok === true;
  const k = forceRatio(state.b);
  const dev = k - 1;
  const reach = Math.abs(dev) * DEV > HALF - 4 ? Math.sqrt((HALF - 4) / (Math.abs(dev) * DEV)) : 1;
  const path = Array.from({ length: 31 }, (_, i) => {
    const t = (reach * i) / 30;
    return `${i ? "L" : "M"}${(XA + t * LEN).toFixed(1)},${(YC - dev * DEV * t * t).toFixed(1)}`;
  }).join(" ");
  const color = solved ? C.tangent : C.derivative;

  const pages: NotebookPage[] = [
    {
      title: "Selector de velocidades",
      beats: 3,
      tutor: {
        say: ["Un campo eléctrico y uno magnético cruzados empujan en sentidos opuestos. Solo hay una velocidad que los equilibra."],
        doubts: [{ id: "carga", label: "¿Funciona igual con cargas negativas?", message: "Sí: las dos fuerzas cambian de sentido a la vez, así que siguen equilibradas con v = E / B. El selector no depende de la carga ni de la masa." }],
      },
    },
    {
      title: "Ciclotrón",
      beats: 2,
      tutor: {
        say: ["El ciclotrón aprovecha que el período de giro no depende de la velocidad."],
        doubts: [{ id: "limite", label: "¿Hay un límite de energía?", message: "El radio de las «D»: la partícula sale cuando r = m·v / (q·B) llega al borde. Cerca de la velocidad de la luz la masa efectiva crece y se desincroniza." }],
      },
    },
    {
      title: "Que pase recto",
      done: solved,
      tutor: {
        say: ["Ajusta B para que el ion cruce las placas sin desviarse y salga por la rendija."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "q·v·B = q·E: la carga se va. B = E / v con E = 4 · 10⁴ V/m y v = 2 · 10⁵ m/s." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fis2b-13" title="Selector de velocidades y ciclotrón" level="Física; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; v = E / B">Selector de velocidades</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Entre dos placas, el campo eléctrico empuja al ion con q·E.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Un campo magnético perpendicular empuja en sentido contrario con q·v·B, que depende de la velocidad.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Pasan sin desviarse solo los iones en que las dos fuerzas se igualan:</p>
                    <Formula tex="q\,E = q\,v\,B \;\Rightarrow\; v = \dfrac{E}{B}" />
                    <Note tone="blue">Se coloca antes del espectrómetro para que todos los iones entren con la misma velocidad.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ion entre dos placas con campos eléctrico y magnético cruzados">
                    <rect x={100} y={80} width={280} height={8} fill={C.derivative} />
                    <rect x={100} y={232} width={280} height={8} fill={C.curve} />
                    {beat >= 1 && <FieldGrid x={100} y={92} w={280} h={136} />}
                    <circle cx={240} cy={160} r={10} fill={`${C.derivative}33`} stroke={C.derivative} strokeWidth={2} />
                    <Arrow x1={240} y1={172} x2={240} y2={222} color={C.curve} label="q·E" labelSide="right" width={2.5} />
                    {beat >= 1 && <Arrow x1={240} y1={148} x2={240} y2={98} color={C.secant} label="q·v·B" labelSide="right" width={2.5} />}
                    <Arrow x1={40} y1={160} x2={90} y2={160} color={C.point} label="v" labelSide="above" width={2} />
                    {beat >= 2 && <line x1={252} y1={160} x2={440} y2={160} stroke={C.tangent} strokeWidth={2} strokeDasharray="5 4" />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; f = q·B / (2π·m)">Ciclotrón</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Dos cámaras en forma de D dentro de un campo B. Entre ellas, una tensión alterna acelera la partícula cada media vuelta.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El radio crece con la velocidad, pero cada media vuelta dura lo mismo. Basta una tensión de frecuencia fija:</p>
                    <Formula tex="f = \dfrac{q\,B}{2\pi\,m}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ciclotrón con trayectoria en espiral">
                    <path d="M234,40 A120,120 0 0 0 234,280 Z" fill={`${C.muted}22`} stroke={C.ink} strokeWidth={2} />
                    <path d="M246,40 A120,120 0 0 1 246,280 Z" fill={`${C.muted}22`} stroke={C.ink} strokeWidth={2} />
                    {beat >= 1 && <path d="M240,160 A15,15 0 0 1 240,190 A25,25 0 0 1 240,140 A35,35 0 0 1 240,210 A45,45 0 0 1 240,120 A55,55 0 0 1 240,230 A65,65 0 0 1 240,100 A75,75 0 0 1 240,250 L420,250" fill="none" stroke={C.derivative} strokeWidth={2} />}
                    <text x={150} y={300} textAnchor="middle" fontSize={11} fill={C.muted}>D</text>
                    <text x={330} y={300} textAnchor="middle" fontSize={11} fill={C.muted}>D</text>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Que pase recto</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Iones positivos a 2 · 10⁵ m/s entran entre dos placas con E = 4 · 10⁴ V/m. Elige el campo magnético para que pasen sin desviarse.</p>
                <p className="nb-caption">Arrastra el punto de la escala del campo. Las flechas son las dos fuerzas sobre el ion.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: campo magnético que deja pasar el ion recto">
                  <rect x={XA} y={YC - HALF - 8} width={LEN} height={8} fill={C.derivative} />
                  <rect x={XA} y={YC + HALF} width={LEN} height={8} fill={C.curve} />
                  <FieldGrid x={XA} y={YC - HALF} w={LEN} h={2 * HALF} />
                  <line x1={420} y1={60} x2={420} y2={YC - 8} stroke={C.ink} strokeWidth={3} />
                  <line x1={420} y1={YC + 8} x2={420} y2={240} stroke={C.ink} strokeWidth={3} />
                  <line x1={40} y1={YC} x2={XA} y2={YC} stroke={color} strokeWidth={2.5} />
                  <path d={path} fill="none" stroke={color} strokeWidth={2.5} />
                  {reach === 1 && <line x1={XA + LEN} y1={YC - dev * DEV} x2={420} y2={YC - dev * DEV * 1.3} stroke={color} strokeWidth={2} strokeDasharray="5 4" />}
                  <circle cx={70} cy={YC} r={7} fill={`${C.derivative}33`} stroke={C.derivative} strokeWidth={2} />
                  <Arrow x1={70} y1={YC + 10} x2={70} y2={YC + 50} color={C.curve} label="q·E" labelSide="right" width={2} />
                  <Arrow x1={70} y1={YC - 10} x2={70} y2={YC - 10 - 40 * k} color={C.secant} label="q·v·B" labelSide="right" width={2} />
                  <text x={420} y={262} textAnchor="middle" fontSize={11} fill={C.ink}>rendija</text>
                  <Scale x0={180} y={300} width={180} min={B_MIN} max={B_MAX} step={B_STEP} value={state.b} label="campo" unit="mT" color={C.point} onChange={(n) => setState((s) => (s.b === n ? s : { b: n, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
