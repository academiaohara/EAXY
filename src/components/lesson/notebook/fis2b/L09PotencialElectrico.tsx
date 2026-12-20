"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";
import { plainRelation } from "../format";
import { round6 } from "./gravedad";
import { Charge } from "./electrico";

/** Física 2.º Bachillerato · 2 Campo eléctrico · 3. Potencial eléctrico y superficies equipotenciales. */

/** Reto: +q en x = 0 y −2q en x = 30 cm. V = k·q·(1/x − 2/(30 − x)) se anula entre ellas en x = 10 cm. */
export const D = 30;
export const X_MIN = 2;
export const X_MAX = 28;
export const X_STEP = 2;

type State = { x: number; checked: boolean };
const INITIAL: State = { x: X_MIN, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.x === "number" && Number.isInteger(s.x / X_STEP) && s.x >= X_MIN && s.x <= X_MAX;
  return { x: ok ? (s.x as number) : X_MIN, checked: s.checked === true };
};

/** Potencial en x cm, en unidades de k·q / cm. */
export const potentialAt = (x: number) => round6(1 / x - 2 / (D - x));

export function checkZeroPotential(x: number) {
  const v = potentialAt(x);
  if (v === 0)
    return { ok: true, message: "Conseguido: a 10 cm, +q aporta k·q / 10 y −2q aporta −2·k·q / 20: suman cero. Ojo: allí el potencial es nulo, pero el campo no; los dos campos apuntan hacia −2q." };
  return { ok: false, message: `A ${x} cm el potencial es ${v > 0 ? "positivo: domina +q, acércate a −2q" : "negativo: domina −2q, acércate a +q"}.` };
}

/** Dibujo del reto: recta de cargas en y = 240 (1 cm = 10 px desde x = 80); gráfica de V con el cero en y = 110. */
const X0 = 80;
const PX = 10;
const YL = 240;
const Y0 = 110;
const VS = 160;
const vy = (v: number) => Y0 - Math.max(-0.55, Math.min(0.55, v)) * VS;
const CURVE = Array.from({ length: 109 }, (_, i) => {
  const x = 1.5 + i * 0.25;
  return `${i ? "L" : "M"}${(X0 + x * PX).toFixed(1)},${(Y0 - Math.max(-2, Math.min(2, potentialAt(x))) * VS).toFixed(1)}`;
}).join(" ");

export default function L09PotencialElectrico() {
  const [state, setState] = useNotebookState("fis2b-09", INITIAL, validate);
  const result = state.checked ? checkZeroPotential(state.x) : null;
  const solved = result?.ok === true;
  const v = potentialAt(state.x);
  const xp = X0 + state.x * PX;

  const pages: NotebookPage[] = [
    {
      title: "Energía potencial y potencial",
      beats: 3,
      tutor: {
        say: ["Como la gravitatoria, la fuerza eléctrica es conservativa. Pero aquí la energía potencial puede ser positiva o negativa, según los signos."],
        doubts: [{ id: "escalar", label: "¿Por qué es más fácil sumar potenciales que campos?", message: "Porque el potencial es un número con signo, no un vector. Se suman los valores de cada carga, sin descomponer en x e y." }],
      },
    },
    {
      title: "Equipotenciales y trabajo",
      beats: 3,
      tutor: {
        say: ["El campo apunta hacia donde el potencial baja. Las cargas positivas libres van hacia potenciales menores; las negativas, hacia mayores."],
        doubts: [{ id: "voltio", label: "¿Qué es un voltio?", message: "Un julio por culombio: entre dos puntos con 1 V de diferencia, mover 1 C cuesta (o da) 1 J." }],
      },
    },
    {
      title: "Potencial nulo",
      done: solved,
      tutor: {
        say: ["Mueve el punto por la recta hasta donde el potencial de las dos cargas suma cero."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "V = k·q / x − 2·k·q / (30 − x). Iguala a cero: 30 − x = 2x." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fis2b-09" title="Potencial eléctrico" level="Física; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; V = k·Q / r">Energía potencial y potencial</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Dos cargas puntuales tienen una energía potencial que vale cero en el infinito.</p>
                    <Formula tex="E_p = k\,\dfrac{q\,q'}{r}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si las cargas son del mismo signo, Ep es positiva: juntarlas cuesta trabajo. Si son de signo contrario, es negativa.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>El potencial es la energía potencial por culombio. Se mide en voltios y, con varias cargas, se suma con su signo.</p>
                    <Formula tex="V = k\,\dfrac{Q}{r} \qquad V = V_1 + V_2 + \dots" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Potencial de una carga positiva y de una negativa en función de la distancia">
                    <line x1={60} y1={160} x2={450} y2={160} stroke={C.muted} />
                    <line x1={60} y1={30} x2={60} y2={290} stroke={C.muted} />
                    <text x={446} y={176} textAnchor="end" fontSize={12} fill={C.muted}>r</text>
                    <text x={66} y={40} fontSize={12} fill={C.muted}>V</text>
                    <path d={Array.from({ length: 50 }, (_, i) => { const r = 0.9 + i * 0.15; return `${i ? "L" : "M"}${60 + r * 50},${160 - 110 / r}`; }).join(" ")} fill="none" stroke={C.derivative} strokeWidth={3} />
                    <text x={300} y={130} fontSize={12} fill={C.derivative}>Q &gt; 0</text>
                    {beat >= 1 && <path d={Array.from({ length: 50 }, (_, i) => { const r = 0.9 + i * 0.15; return `${i ? "L" : "M"}${60 + r * 50},${160 + 110 / r}`; }).join(" ")} fill="none" stroke={C.curve} strokeWidth={3} />}
                    {beat >= 1 && <text x={300} y={204} fontSize={12} fill={C.curve}>Q &lt; 0</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; W = q·(V(A) − V(B))">Equipotenciales y trabajo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Las superficies equipotenciales unen los puntos con el mismo potencial. Las líneas de campo las cortan en ángulo recto.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El trabajo del campo al llevar una carga q de A a B solo depende de los potenciales de A y B.</p>
                    <Formula tex="W_{A\to B} = q\,(V_A - V_B) = -\Delta E_p" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>El campo es la pendiente del potencial cambiada de signo. En un campo uniforme, entre dos placas a distancia d:</p>
                    <Formula tex="E = \dfrac{\Delta V}{d}" />
                    <Note tone="blue">Por eso el campo también se mide en V/m.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Equipotenciales y líneas de campo de un dipolo">
                    <Charge x={150} y={160} sign={1} />
                    <Charge x={330} y={160} sign={-1} />
                    {[30, 55, 85].map((r) => <circle key={`p${r}`} cx={150 - r * 0.25} cy={160} r={r} fill="none" stroke={C.derivative} strokeDasharray="4 5" />)}
                    {[30, 55, 85].map((r) => <circle key={`n${r}`} cx={330 + r * 0.25} cy={160} r={r} fill="none" stroke={C.curve} strokeDasharray="4 5" />)}
                    <line x1={240} y1={40} x2={240} y2={290} stroke={C.muted} strokeDasharray="4 5" />
                    <text x={246} y={50} fontSize={11} fill={C.muted}>V = 0</text>
                    {beat >= 1 && <Arrow x1={180} y1={160} x2={300} y2={160} color={C.ink} label="E" labelSide="above" width={2.5} />}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Potencial nulo</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una carga +q está en x = 0 y otra −2q en x = 30 cm. Lleva el punto, entre las dos cargas, al lugar donde el potencial eléctrico es nulo.</p>
                <p className="nb-caption">Arrastra el punto de la escala. Arriba, la curva del potencial a lo largo de la recta.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: punto entre dos cargas donde el potencial es nulo">
                  <line x1={X0} x2={X0 + D * PX} y1={Y0} y2={Y0} stroke={C.muted} />
                  <text x={X0 - 8} y={Y0 + 4} textAnchor="end" fontSize={11} fill={C.muted}>V = 0</text>
                  <defs>
                    <clipPath id="fis2b09-clip">
                      <rect x={0} y={Y0 - 0.55 * VS} width={480} height={1.1 * VS} />
                    </clipPath>
                  </defs>
                  <path d={CURVE} fill="none" stroke={C.secant} strokeWidth={2.5} clipPath="url(#fis2b09-clip)" />
                  <line x1={xp} x2={xp} y1={vy(v)} y2={YL} stroke={C.muted} strokeDasharray="3 4" />
                  <circle cx={xp} cy={vy(v)} r={5} fill={C.secant} />
                  <line x1={X0} x2={X0 + D * PX} y1={YL} y2={YL} stroke={C.muted} strokeDasharray="4 4" />
                  <Charge x={X0} y={YL} sign={1} label="+q" />
                  <Charge x={X0 + D * PX} y={YL} sign={-1} r={18} label="−2q" />
                  <circle cx={xp} cy={YL} r={6} fill={solved ? C.tangent : C.point} />
                  <text x={460} y={24} textAnchor="end" fontSize={13} fill={solved ? C.tangent : C.ink}>
                    {v === 0 ? "V = 0" : `V ${plainRelation(v)} · k·q / cm`}
                  </text>
                  <Scale x0={180} y={300} width={182} min={X_MIN} max={X_MAX} step={X_STEP} value={state.x} label="posición" unit="cm" color={C.point} onChange={(n) => setState((s) => (s.x === n ? s : { x: n, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
