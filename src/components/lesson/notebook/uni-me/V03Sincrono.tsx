"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { q } from "./dibujo";
import { PLine, Phasors, at, type Frame } from "./fasores";
import { LEVEL5, V53, checkV3, v53Ey, v53I, v53Q } from "./motores2";
import { es } from "./transformador";

/** Máquinas Eléctricas · Tema 5 · 3. Motor síncrono en la red: P, δ, Q y curvas en V. */

/** Par alterno con el rotor parado y velocidad en un arranque asíncrono que se engancha al excitar. */
const START = (() => {
  const torque = Array.from({ length: 121 }, (_, k) => k / 120)
    .map((t, k) => `${k ? "L" : "M"}${Math.round((50 + t * 410) * 100) / 100},${Math.round((110 - 50 * Math.sin(t * 16 * Math.PI)) * 100) / 100}`)
    .join(" ");
  const v = (t: number) => (t < 0.68 ? 0.94 * (1 - Math.exp(-t / 0.2)) : 0.94 + 0.06 * Math.min(1, (t - 0.68) / 0.08));
  const speed = Array.from({ length: 81 }, (_, k) => k / 80)
    .map((t, k) => `${k ? "L" : "M"}${Math.round((50 + t * 410) * 100) / 100},${Math.round((290 - v(t) * 100) * 100) / 100}`)
    .join(" ");
  return { torque, speed, excite: Math.round((290 - v(0.68) * 100) * 100) / 100 };
})();

type State = { ex: number; checked: boolean };
const INITIAL: State = { ex: 1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return typeof s.ex === "number" && s.ex >= V53.min && s.ex <= V53.max ? { ex: s.ex, checked: s.checked === true } : INITIAL;
};
const snap = (v: number) => Math.round(Math.round(Math.max(V53.min, Math.min(V53.max, v)) / V53.step) * V53.step * 100) / 100;

const F: Frame = { ox: 60, oy: 100, s: 150 };

/** Curva en V: |I| frente a E₀ con P constante (X = 1,2). E₀ de 0,5 a 2 en x de 60 a 440; |I| de 0 a 1 en y de 270 a 50. */
const vx = (e: number) => q(60 + ((e - 0.5) / 1.5) * 380);
const vy = (i: number) => q(270 - i * 220);
function vCurve(p: number) {
  const ey = p * V53.xs;
  const pts: string[] = [];
  for (let k = 0; k <= 60; k += 1) {
    const e = 0.5 + (1.5 * k) / 60;
    if (e < ey) continue;
    const ex = Math.sqrt(e * e - ey * ey);
    pts.push(`${pts.length ? "L" : "M"}${vx(e)},${vy(Math.hypot(ex - 1, ey) / V53.xs)}`);
  }
  return pts.join(" ");
}

export default function V03Sincrono() {
  const [state, setState] = useNotebookState("me5-03", INITIAL, validate);
  const result = state.checked ? checkV3(state.ex) : null;
  const solved = result?.ok === true;
  const tip = at(F, state.ex, v53Ey);
  const qv = v53Q(state.ex);
  const e = Math.hypot(state.ex, v53Ey);
  const delta = (Math.atan2(v53Ey, state.ex) * 180) / Math.PI;

  const pages: NotebookPage[] = [
    { title: "El motor síncrono en la red", beats: 2 },
    { title: "La excitación decide la reactiva", beats: 2 },
    { title: "Por qué no arranca solo", beats: 2 },
    { title: "Cómo se calcula: el motor síncrono en la red" },
    { title: "Reto: que ceda reactiva", done: solved },
  ];

  return (
    <Notebook lessonId="me5-03" title="Motor síncrono" level={LEVEL5} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · la misma máquina, el eje al revés">El motor síncrono en la red</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Conectado a una red de frecuencia fija, el rotor gira exactamente a la velocidad del campo, cargue lo que cargue. Si la carga del eje pide más par, E₀ se retrasa más respecto a U.</p>
                    <Formula tex={String.raw`n = \frac{60\,f}{p},\qquad P = -\frac{E_0\,U}{X_s}\sin\delta\quad(\delta < 0)`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La potencia absorbida fija la altura de la punta de E₀, por debajo del eje: jX·I tiene que bajar hasta ahí. Como en el generador, el límite está en δ = −90°.</p>
                    <Note tone="red">No arranca solo: se lleva cerca del sincronismo con una jaula de arranque o un variador y luego se excita.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Diagrama fasorial del motor síncrono">
                    <PLine f={F} ey={v53Ey} label="P absorbida" />
                    <Phasors f={F} e={{ ex: 1.2, ey: v53Ey }} showJXI={beat >= 1} />
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · curvas en V">La excitación decide la reactiva</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Con la carga fija, la excitación mueve la punta de E₀ en horizontal. La reactiva que cede depende de cuánto pasa E₀ cos δ de U.</p>
                    <Formula tex={String.raw`Q = \frac{E_0\,U\cos\delta - U^2}{X_s}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La corriente es mínima con factor de potencia unidad. Subexcitado absorbe reactiva (inductivo); sobreexcitado la cede (capacitivo). Al dibujar |I| frente a E₀ salen las <strong>curvas en V</strong>.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Curvas en V del motor síncrono">
                    <line x1={60} x2={445} y1={270} y2={270} stroke={C.muted} />
                    <line x1={60} x2={60} y1={270} y2={40} stroke={C.muted} />
                    <text x={445} y={290} fontSize={12} fill={C.muted} textAnchor="end">E₀</text>
                    <text x={54} y={50} fontSize={12} fill={C.muted} textAnchor="end">|I|</text>
                    <path d={vCurve(0.3)} fill="none" stroke={C.curve} strokeWidth={3} />
                    <path d={vCurve(0.6)} fill="none" stroke={C.secant} strokeWidth={3} />
                    <text x={vx(1.05)} y={vy(0.25) + 18} fontSize={12} fill={C.curve} textAnchor="middle">P = 0,3</text>
                    <text x={vx(1.25)} y={vy(0.5) + 18} fontSize={12} fill={C.secant} textAnchor="middle">P = 0,6</text>
                    {beat >= 1 && <text x={vx(0.75)} y={70} fontSize={12} fill={C.derivative} textAnchor="middle">subexcitado</text>}
                    {beat >= 1 && <text x={vx(1.8)} y={70} fontSize={12} fill={C.tangent} textAnchor="middle">sobreexcitado</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · par medio nulo con el rotor parado">Por qué no arranca solo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Con el rotor parado y excitado, el campo del estátor pasa por delante de sus polos a la velocidad de sincronismo: medio ciclo los empuja hacia un lado y medio ciclo hacia el otro. El par medio es nulo y el rotor, con su inercia, solo vibra.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Hay que llevarlo cerca del sincronismo: como motor de inducción, con la jaula amortiguadora y sin excitar; con un variador que sube la frecuencia desde cero; o con un motor auxiliar. Cerca del sincronismo se excita y el rotor se engancha al campo.</p>
                    <Note tone="blue">Durante el arranque asíncrono el devanado de excitación se cierra sobre una resistencia: abierto, el campo giratorio induciría en él una tensión peligrosa.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Par alterno de media nula con el rotor parado; arranque hasta cerca del sincronismo">
                    <line x1={50} y1={110} x2={460} y2={110} stroke={C.muted} />
                    <text x={56} y={40} fontSize={13} fill={C.muted}>par con el rotor parado: su media es cero</text>
                    <path d={START.torque} fill="none" stroke={C.derivative} strokeWidth={2.4} />
                    {beat >= 1 && (
                      <g>
                        <line x1={50} y1={290} x2={460} y2={290} stroke={C.muted} />
                        <line x1={50} y1={190} x2={460} y2={190} stroke={C.muted} strokeDasharray="4 4" />
                        <text x={455} y={184} textAnchor="end" fontSize={12} fill={C.muted}>sincronismo</text>
                        <path d={START.speed} fill="none" stroke={C.curve} strokeWidth={3} />
                        <circle cx={330} cy={START.excite} r={6} fill={C.tangent} />
                        <text x={330} y={START.excite + 24} textAnchor="middle" fontSize={12} fill={C.tangent}>se excita</text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula · fórmula y proceso">Cómo se calcula: el motor síncrono en la red</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos: tensión de red, reactancia síncrona, potencia absorbida y excitación. Se piden el ángulo, la reactiva, la corriente y el factor de potencia.</p>
                  <p className="nb-caption">Los problemas con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="me5-03-calculo"
                  steps={[
                    { tex: String.raw`\sin\delta = -\frac{P\,X_s}{E_0\,U}`, reason: "Como motor la potencia se absorbe: el ángulo de carga es negativo." },
                    { tex: String.raw`Q = \frac{E_0\,U\cos\delta - U^2}{X_s}`, reason: "Q positiva: cede reactiva (sobreexcitado). Negativa: la absorbe." },
                    { tex: String.raw`I = \frac{\sqrt{P^2 + Q^2}}{U},\quad \cos\varphi = \frac{P}{\sqrt{P^2 + Q^2}}`, reason: "Corriente y factor de potencia: capacitivo si cede reactiva." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Reto: que ceda reactiva</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un motor síncrono con X<sub>s</sub> = 1,2 p.u. absorbe P = 0,6 de una red de 1 p.u. Ajusta la excitación para que ceda a la red Q = 0,3.</p>
                <p className="nb-caption">Arrastra la punta de E₀ sobre la recta de potencia constante.</p>
                <p className="nb-caption">{`E₀ ${plainRelation(e, 3)} · δ ${plainRelation(delta, 1)}° · Q ${plainRelation(qv, 3)} · |I| ${plainRelation(v53I(state.ex), 3)}`}</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: excitación del motor síncrono">
                  <PLine f={F} ey={v53Ey} label="P = 0,6 absorbida" />
                  <Phasors f={F} e={{ ex: state.ex, ey: v53Ey }} />
                  <text x={240} y={300} fontSize={13} fill={qv < 0 ? C.derivative : solved ? C.tangent : C.ink} textAnchor="middle">{qv < -1e-9 ? "subexcitado: absorbe reactiva" : qv > 1e-9 ? "sobreexcitado: cede reactiva" : "factor de potencia unidad"}</text>
                  <DraggablePoint
                    x={tip.x}
                    y={tip.y}
                    label={`excitación, E0 en x = ${es(state.ex)}`}
                    color={solved ? C.tangent : C.ink}
                    step={V53.step * F.s}
                    onMove={(mx) => {
                      const ex = snap((mx - F.ox) / F.s);
                      setState((s) => (s.ex === ex ? s : { ex, checked: false }));
                    }}
                  />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
