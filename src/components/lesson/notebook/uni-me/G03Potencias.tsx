"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { Arrow, Bar } from "./dibujo";
import { LEVEL2, PLine, Phasors, at, type Frame } from "./fasores";
import { L23, checkS3, l23Ey, powers } from "./sincrona";
import { es } from "./transformador";

/** Máquinas Eléctricas · Tema 2 · 3. Potencia activa y reactiva. */

type State = { ex: number; checked: boolean };
const INITIAL: State = { ex: 1.6, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return typeof s.ex === "number" && s.ex >= L23.min && s.ex <= L23.max ? { ex: s.ex, checked: s.checked === true } : INITIAL;
};
const snap = (v: number) => Math.round(Math.round(Math.max(L23.min, Math.min(L23.max, v)) / L23.step) * L23.step * 100) / 100;

const F: Frame = { ox: 40, oy: 250, s: 120 };

export default function G03Potencias() {
  const [state, setState] = useNotebookState("me2-03", INITIAL, validate);
  const result = state.checked ? checkS3(state.ex) : null;
  const solved = result?.ok === true;
  const now = powers(state.ex, l23Ey, L23.xs);
  const tip = at(F, state.ex, l23Ey);

  const pages: NotebookPage[] = [
    { title: "Altura y avance de E₀", beats: 3 },
    { title: "La turbina fija P, la excitación fija Q", beats: 2 },
    { title: "El regulador de tensión", beats: 2 },
    { title: "Cómo se calcula: P, Q y δ" },
    { title: "Reto: factor de potencia unidad", done: solved },
  ];

  return (
    <Notebook lessonId="me2-03" title="Potencia activa y reactiva" level={LEVEL2} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · las potencias se leen en el diagrama">Altura y avance de E₀</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Con U fija en el eje, la potencia que entrega una fase depende solo de dónde está la punta de E₀.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex={String.raw`P = \frac{E_0\,U}{X_s}\,\sin\delta`} />
                    <p>Su altura, E₀·sen δ, es proporcional a la potencia activa.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex={String.raw`Q = \frac{E_0\,U\cos\delta - U^2}{X_s}`} />
                    <p>Lo que la punta avanza más allá de U es proporcional a la reactiva: si sobrepasa U, el generador cede reactiva.</p>
                    <Note tone="blue">En trifásico, con tensiones simples, se multiplica por 3.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="La altura de E₀ da la activa y su avance la reactiva">
                    <Phasors f={F} e={{ ex: 1.6, ey: 1 }} />
                    {beat >= 1 && <line x1={at(F, 1.6, 0).x} x2={at(F, 1.6, 0).x} y1={at(F, 0, 0).y} y2={at(F, 1.6, 1).y} stroke={C.tangent} strokeWidth={3} />}
                    {beat >= 1 && <text x={at(F, 1.6, 0).x + 8} y={at(F, 0, 0.5).y} fontSize={13} fill={C.tangent}>∝ P</text>}
                    {beat >= 2 && <line x1={at(F, 1, 0).x} x2={at(F, 1.6, 0).x} y1={at(F, 0, 0).y + 22} y2={at(F, 0, 0).y + 22} stroke={C.secant} strokeWidth={3} />}
                    {beat >= 2 && <text x={at(F, 1.3, 0).x} y={at(F, 0, 0).y + 42} fontSize={13} fill={C.secant} textAnchor="middle">∝ Q</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · dos mandos independientes">La turbina fija P, la excitación fija Q</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si la turbina da la misma potencia, la punta de E₀ no puede subir ni bajar: se mueve por una recta horizontal.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Al subir la excitación, E₀ crece, la punta avanza, δ disminuye y el generador cede más reactiva (sobreexcitado). Al bajarla, la absorbe (subexcitado).</p>
                    <Note tone="purple">Para cambiar P hay que actuar sobre la turbina: entonces la punta sube o baja.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Con potencia activa constante, E₀ se mueve sobre una recta horizontal">
                    <PLine f={F} ey={1} label="P constante" />
                    <Phasors f={F} e={{ ex: beat >= 1 ? 1.9 : 1.2, ey: 1 }} />
                    {beat >= 1 && <text x={300} y={290} fontSize={13} fill={C.secant}>más excitación: cede Q</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · quién mueve la excitación">El regulador de tensión</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El <strong>regulador de tensión</strong> mide la tensión en bornes y actúa sobre la corriente de excitación del rotor: si la tensión baja, sube la excitación. Así controla E₀ y, con ella, la reactiva que da o absorbe el generador.</p>
                    <p>También ayuda a la estabilidad: más excitación es más potencia máxima, E₀·U/X<sub>s</sub>.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Cada zona de trabajo carga un devanado. Sobreexcitado (cede reactiva, factor de potencia inductivo) la corriente de excitación es grande: se calienta el <strong>inductor</strong>, el rotor. Subexcitado (absorbe reactiva) la excitación es pequeña y la máquina se acerca al límite de estabilidad.</p>
                    <Note tone="blue">La turbina no puede cambiar la reactiva ni el regulador la activa: son dos mandos independientes.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Lazo del regulador de tensión: mide la tensión y actúa sobre la excitación">
                    {[
                      { x: 30, label: "tensión en bornes", color: C.curve },
                      { x: 175, label: "regulador", color: C.ink },
                      { x: 320, label: "excitación del rotor", color: C.point },
                    ].map((b) => (
                      <g key={b.label}>
                        <rect x={b.x} y={70} width={130} height={56} rx={10} fill="#fffef7" stroke={b.color} strokeWidth={2} />
                        <text x={b.x + 65} y={103} textAnchor="middle" fontSize={13} fill={b.color}>{b.label}</text>
                      </g>
                    ))}
                    <Arrow x1={160} y1={98} x2={175} y2={98} color={C.ink} />
                    <Arrow x1={305} y1={98} x2={320} y2={98} color={C.ink} />
                    <path d="M385,126 L385,176 L95,176 L95,126" fill="none" stroke={C.muted} strokeWidth={2} strokeDasharray="6 4" />
                    <text x={240} y={196} textAnchor="middle" fontSize={13} fill={C.muted}>E₀ cambia la tensión y la reactiva</text>
                    {beat >= 1 && (
                      <g>
                        <Bar x={230} y={236} w={150} value={0.95} max={1} color={C.derivative} label="excitación, sobreexcitado" text="alta" />
                        <Bar x={230} y={266} w={150} value={0.2} max={1} color={C.secant} label="subexcitado" text="baja" />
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
              <PageHeading eyebrow="Cómo se calcula · fórmula y proceso">Cómo se calcula: P, Q y δ</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos: tensión de red, reactancia síncrona y dos de estas tres: E₀, δ y P. Se piden la que falta y la reactiva.</p>
                  <p className="nb-caption">Los problemas con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="me2-03-calculo"
                  steps={[
                    { tex: String.raw`P = \frac{E_0\,U}{X_s}\sin\delta`, reason: "La potencia activa la fija la turbina y, con ella, el ángulo de carga." },
                    { tex: String.raw`\sin\delta = \frac{P\,X_s}{E_0\,U}`, reason: "Para despejar el ángulo con P y E₀ conocidas." },
                    { tex: String.raw`Q = \frac{E_0\,U\cos\delta - U^2}{X_s}`, reason: "Q positiva: cede reactiva (sobreexcitado). Negativa: la absorbe (subexcitado)." },
                    { tex: String.raw`E_0\sin\delta = \text{cte}`, reason: "Si se cambia la excitación sin tocar la turbina, P no varía: E₀·sen δ se mantiene, δ se ajusta y cambia Q." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Reto: factor de potencia unidad</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">X<sub>s</sub> = 1,25 p.u. y la turbina da P = 0,8 p.u. a una red de 1 p.u. Ajusta la excitación para que el generador no intercambie reactiva con la red.</p>
                <p className="nb-caption">Arrastra la punta de E₀ sobre la recta de potencia constante.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: excitación del generador con potencia constante">
                  <PLine f={F} ey={l23Ey} label="P = 0,8" />
                  <Phasors f={F} e={{ ex: state.ex, ey: l23Ey }} />
                  <Bar x={300} y={262} w={110} value={Math.abs(now.q)} max={0.8} color={Math.abs(now.q) < 1e-6 ? C.tangent : now.q > 0 ? C.secant : C.derivative} label={now.q >= 0 ? "Q cedida" : "Q absorbida"} text={es(Math.abs(now.q), 3)} />
                  <text x={40} y={300} fontSize={13} fill={solved ? C.tangent : C.ink}>{`E₀ ${plainRelation(now.e, 3)} · δ ${plainRelation(now.delta, 1)}°`}</text>
                  <DraggablePoint
                    x={tip.x}
                    y={tip.y}
                    label={`excitación, E0 en x = ${es(state.ex)}`}
                    color={C.ink}
                    step={L23.step * F.s}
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
