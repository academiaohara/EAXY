"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";
import { curvePath, SvgToggle } from "./ondas";

/** Física 2.º Bachillerato · 5 Movimiento ondulatorio · 4. Ecuación de una onda armónica. */

/** Reto: onda de 5 Hz que avanza a 2 m/s hacia la derecha. λ = v / f = 0,4 m y y = A·sen(2π·(5t − x / 0,4)). */
export const L_MIN = 10;
export const L_MAX = 100;
export const L_STEP = 10;

type State = { l: number; dir: 1 | -1; checked: boolean };
const INITIAL: State = { l: L_MIN, dir: -1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.l === "number" && Number.isInteger(s.l / L_STEP) && s.l >= L_MIN && s.l <= L_MAX;
  return { l: ok ? (s.l as number) : L_MIN, dir: s.dir === 1 ? 1 : -1, checked: s.checked === true };
};

/** Velocidad (m/s) de una onda de 5 Hz con λ en centímetros. */
export const waveSpeed = (lcm: number) => (lcm * 5) / 100;

export function checkWave(lcm: number, dir: 1 | -1) {
  const v = waveSpeed(lcm);
  if (v !== 2) return { ok: false, message: `Con λ = ${lcm} cm, v = λ·f = ${num(v)} m/s: ${v < 2 ? "alarga la longitud de onda" : "acórtala"}.` };
  if (dir !== 1) return { ok: false, message: "La longitud de onda es correcta, pero con «+» la onda avanza hacia la izquierda. Para que vaya hacia la derecha, el signo entre t y x es «−»." };
  return { ok: true, message: "Conseguido: λ = v / f = 2 / 5 = 0,4 m, y con el signo «−» la onda avanza hacia x positivas: y = A·sen(2π·(5t − x / 0,4))." };
}

/** Cuerda del reto: 0 a 1 m entre x = 40 y 440. */
const X0 = 40;
const PM = 400;
const Y0 = 130;
const AMP = 40;

export default function L25EcuacionOnda() {
  const [state, setState] = useNotebookState("fis2b-25", INITIAL, validate);
  const result = state.checked ? checkWave(state.l, state.dir) : null;
  const solved = result?.ok === true;
  const lm = state.l / 100;
  const shape = (t: number) => (x: number) => Math.sin(2 * Math.PI * (5 * t - (state.dir * x) / lm));
  const toX = (x: number) => X0 + x * PM;
  const toY = (v: number) => Y0 - v * AMP;
  const color = solved ? C.tangent : C.secant;
  const toggle = () => setState((s) => ({ ...s, dir: s.dir === 1 ? -1 : 1, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Ondas",
      beats: 3,
      tutor: {
        say: ["Una onda transporta energía de un sitio a otro sin transportar materia."],
        doubts: [{ id: "medio", label: "¿Todas necesitan un medio?", message: "Las mecánicas sí (sonido, ondas en cuerdas). Las electromagnéticas, como la luz, se propagan también en el vacío." }],
      },
    },
    {
      title: "Ecuación de onda",
      beats: 2,
      tutor: {
        say: ["Cada punto de la cuerda hace un MAS, pero con un retraso que crece con la distancia al foco."],
        doubts: [{ id: "signo", label: "¿Cómo veo el sentido en la ecuación?", message: "Si la fase es ωt − kx, para mantener la fase al crecer t tiene que crecer x: la onda avanza hacia x positivas. Con «+», hacia x negativas." }],
      },
    },
    {
      title: "Escribe la onda",
      done: solved,
      tutor: {
        say: ["Ajusta la longitud de onda y el signo de la ecuación para una onda de 5 Hz que avanza a 2 m/s hacia la derecha."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "v = λ·f. Y el signo «−» entre t y x hace que la onda avance hacia la derecha." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fis2b-25" title="Ecuación de una onda" level="Física; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; v = λ·f">Ondas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En una onda <strong>transversal</strong>, los puntos vibran perpendiculares a la propagación; en una <strong>longitudinal</strong>, en la misma dirección.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La longitud de onda λ es la distancia entre dos crestas. El período T, lo que tarda un punto en una oscilación.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>En un período, la onda avanza una longitud de onda:</p>
                    <Formula tex="v = \dfrac{\lambda}{T} = \lambda\,f" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cuerda con una onda y su longitud de onda">
                    <line x1={40} y1={150} x2={440} y2={150} stroke={C.muted} strokeDasharray="3 3" />
                    <path d={curvePath((x) => Math.sin((2 * Math.PI * x) / 160), 0, 400, (x) => 40 + x, (v) => 150 - 60 * v)} fill="none" stroke={C.secant} strokeWidth={2.5} />
                    {beat >= 1 && <line x1={80} y1={70} x2={240} y2={70} stroke={C.point} strokeWidth={2} />}
                    {beat >= 1 && <text x={160} y={62} textAnchor="middle" fontSize={13} fill={C.point}>λ</text>}
                    {beat >= 2 && <Arrow x1={300} y1={250} x2={400} y2={250} color={C.derivative} label="v" labelSide="tip" width={2.5} />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; y = A·sen(ωt − kx)">Ecuación de onda</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La elongación de cada punto x en cada instante t:</p>
                    <Formula tex="y(x,t) = A\sin(\omega t - k x) \qquad k = \dfrac{2\pi}{\lambda}" />
                    <p>k es el número de onda. También se escribe y = A·sen 2π(t/T − x/λ).</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con «−», la onda avanza hacia x positivas; con «+», hacia x negativas.</p>
                    <Note tone="blue">Es doblemente periódica: en el tiempo (T) y en el espacio (λ).</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="La onda un instante después, desplazada en su sentido de avance">
                    <line x1={40} y1={150} x2={440} y2={150} stroke={C.muted} strokeDasharray="3 3" />
                    <path d={curvePath((x) => Math.sin((2 * Math.PI * x) / 160), 0, 400, (x) => 40 + x, (v) => 150 - 60 * v)} fill="none" stroke={C.secant} strokeWidth={2.5} />
                    {beat >= 1 && <path d={curvePath((x) => Math.sin((2 * Math.PI * (x - 30)) / 160), 0, 400, (x) => 40 + x, (v) => 150 - 60 * v)} fill="none" stroke={C.derivative} strokeWidth={2} strokeDasharray="6 4" />}
                    {beat >= 1 && <Arrow x1={300} y1={250} x2={400} y2={250} color={C.derivative} label="un instante después" labelSide="below" width={2.5} />}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Escribe la onda</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una onda de 5 Hz avanza por una cuerda a 2 m/s hacia la derecha. Ajusta la longitud de onda y el signo de su ecuación.</p>
                <p className="nb-caption">Arrastra el punto de la escala y pulsa el botón del signo. La curva discontinua es la cuerda un instante después.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: longitud de onda y sentido de avance">
                  <line x1={X0} y1={Y0} x2={toX(1)} y2={Y0} stroke={C.muted} strokeDasharray="3 3" />
                  {[0.5, 1].map((x) => (
                    <text key={x} x={toX(x)} y={Y0 + AMP + 22} textAnchor="middle" fontSize={10} fill={C.muted}>{`${num(x)} m`}</text>
                  ))}
                  <path d={curvePath(shape(0.02), 0, 1, toX, toY, 400)} fill="none" stroke={C.muted} strokeWidth={1.8} strokeDasharray="5 4" />
                  <path d={curvePath(shape(0), 0, 1, toX, toY, 400)} fill="none" stroke={color} strokeWidth={2.5} />
                  <text x={240} y={24} textAnchor="middle" fontSize={13} fill={solved ? C.tangent : C.ink}>
                    {`y = A·sen 2π(5t ${state.dir === 1 ? "−" : "+"} x / ${num(lm)})`}
                  </text>
                  <text x={460} y={46} textAnchor="end" fontSize={12} fill={C.muted}>{`v = ${num(waveSpeed(state.l))} m/s`}</text>
                  <SvgToggle x={90} y={232} label="signo" value={state.dir === 1 ? "menos" : "más"} text={state.dir === 1 ? "−" : "+"} onToggle={toggle} />
                  <Scale x0={180} y={300} width={180} min={L_MIN} max={L_MAX} step={L_STEP} value={state.l} label="λ" unit="cm" color={C.point} onChange={(n) => setState((s) => (s.l === n ? s : { ...s, l: n, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
