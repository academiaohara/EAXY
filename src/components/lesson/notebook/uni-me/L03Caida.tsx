"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { Arrow, Coil, Core, LEVEL, q } from "./dibujo";
import { checkL3, es, t100EpsR, t100EpsX, voltageDrop } from "./transformador";

/** Máquinas Eléctricas · Tema 1 · 3. Caída de tensión y efecto Ferranti. */

type State = { phi: number; checked: boolean };
const INITIAL: State = { phi: 37, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const phi = typeof s.phi === "number" && Number.isInteger(s.phi) && s.phi >= -90 && s.phi <= 90 ? s.phi : 37;
  return { phi, checked: s.checked === true };
};

const OX = 60;
const OY = 170;
const U2 = 280;
/** Triángulo de Kapp ampliado para que se vea (las caídas reales son de pocos %). */
const ZOOM = 5;
const rad = (d: number) => (d * Math.PI) / 180;

/** Diagrama de Kapp: U′₂ sobre el eje, I con ángulo φ (positivo, inductivo, por debajo) y caídas R·I y X·I. */
function Kapp({ phi, c = 1, stage = 3, currentLen = 110 }: { phi: number; c?: number; stage?: number; currentLen?: number }) {
  const p = rad(phi);
  const ax = OX + U2;
  const r = U2 * ZOOM * c * (t100EpsR / 100);
  const x = U2 * ZOOM * c * (t100EpsX / 100);
  const bx = ax + r * Math.cos(p);
  const by = OY + r * Math.sin(p);
  const ex = bx + x * Math.sin(p);
  const ey = by - x * Math.cos(p);
  return (
    <g>
      <line x1={30} y1={OY} x2={460} y2={OY} stroke={C.muted} strokeDasharray="3 4" />
      <Arrow x1={OX} y1={OY} x2={ax} y2={OY} color={C.point} label="U′₂" ly={20} />
      {stage >= 1 && <Arrow x1={OX} y1={OY} x2={OX + currentLen * Math.cos(p)} y2={OY + currentLen * Math.sin(p)} color={C.secant} />}
      {stage >= 1 && (
        <text x={q(OX + (currentLen + 16) * Math.cos(p))} y={q(OY + (currentLen + 16) * Math.sin(p) + 5)} fontSize={14} fill={C.secant} textAnchor="middle">
          I
        </text>
      )}
      {stage >= 2 && <Arrow x1={ax} y1={OY} x2={bx} y2={by} color={C.curve} width={2} />}
      {stage >= 2 && <Arrow x1={bx} y1={by} x2={ex} y2={ey} color={C.curve} width={2} />}
      {stage >= 3 && <Arrow x1={OX} y1={OY} x2={ex} y2={ey} color={C.ink} dashed />}
      {stage >= 3 && (
        <text x={q(ex + 10)} y={q(ey - 8)} fontSize={14} fill={C.ink}>
          U₁
        </text>
      )}
      {stage >= 3 && <line x1={q(ex)} y1={q(ey)} x2={q(ex)} y2={OY} stroke={C.tangent} strokeDasharray="4 3" />}
    </g>
  );
}

export default function L03Caida() {
  const [state, setState] = useNotebookState("me1-03", INITIAL, validate);
  const result = state.checked ? checkL3(state.phi) : null;
  const solved = result?.ok === true;
  const du = voltageDrop(1, state.phi);
  const u2 = 400 * (1 - du / 100);
  const L = 120;

  const pages: NotebookPage[] = [
    { title: "El triángulo de Kapp", beats: 3 },
    { title: "Carga capacitiva: efecto Ferranti", beats: 2 },
    { title: "El flujo de dispersión", beats: 2 },
    { title: "Cómo se calcula: tensión en carga" },
    { title: "Reto: sin caída a plena carga", done: solved },
  ];

  return (
    <Notebook lessonId="me1-03" title="Caída de tensión y efecto Ferranti" level={LEVEL} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · por qué baja la tensión en carga">El triángulo de Kapp</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Con carga, la corriente atraviesa R<sub>cc</sub> y X<sub>cc</sub>. Dibujamos U′₂ sobre el eje y la corriente retrasada un ángulo φ (carga inductiva).</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>R<sub>cc</sub>·I va en la dirección de la corriente y X<sub>cc</sub>·I, 90° por delante. Juntas forman el triángulo de Kapp.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>U₁ es la suma. Como el triángulo es pequeño, la diferencia de módulos es su proyección sobre el eje:</p>
                    <Formula tex={String.raw`\Delta u \approx c\,(\varepsilon_{Rcc}\cos\varphi + \varepsilon_{Xcc}\sin\varphi)`} />
                    <p>con c = I/I<sub>n</sub>, el índice de carga.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Diagrama de Kapp con carga inductiva">
                    <Kapp phi={37} stage={beat + 1} />
                    <text x={240} y={300} textAnchor="middle" fontSize={12} fill={C.muted}>triángulo ampliado × 5 para que se vea</text>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · cuando la tensión sube en carga">Carga capacitiva: efecto Ferranti</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Con carga capacitiva la corriente va adelantada: sen φ es negativo y el término de la reactancia resta.</p>
                    <Formula tex={String.raw`\Delta u \approx c\,(\varepsilon_{Rcc}\cos\varphi - \varepsilon_{Xcc}\,|\sin\varphi|)`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si ese término gana, Δu es negativa: el secundario en carga da <strong>más</strong> tensión que en vacío. Es el efecto Ferranti.</p>
                    <Note tone="red">Pasa, por ejemplo, con baterías de condensadores conectadas cuando hay poca carga.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Caída de tensión según el ángulo de la carga">
                    <line x1={60} y1={170} x2={450} y2={170} stroke={C.muted} />
                    <line x1={255} y1={30} x2={255} y2={290} stroke={C.muted} />
                    <text x={60} y={300} fontSize={12} fill={C.muted}>capacitiva</text>
                    <text x={450} y={300} fontSize={12} fill={C.muted} textAnchor="end">inductiva</text>
                    <text x={262} y={40} fontSize={12} fill={C.muted}>Δu (%)</text>
                    <text x={445} y={162} fontSize={12} fill={C.muted} textAnchor="end">φ</text>
                    <path
                      d={Array.from({ length: 91 }, (_, k) => {
                        const phi = -90 + k * 2;
                        return `${k ? "L" : "M"}${q(255 + phi * 2.1)},${q(170 - voltageDrop(1, phi) * 25)}`;
                      }).join(" ")}
                      fill="none"
                      stroke={C.curve}
                      strokeWidth={3}
                    />
                    {beat >= 1 && (
                      <rect x={60} y={170} width={195 - 19.5 * 2.1} height={115} fill={`${C.derivative}18`} />
                    )}
                    {beat >= 1 && (
                      <text x={120} y={240} fontSize={13} fill={C.derivative} textAnchor="middle">Δu &lt; 0</text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · de dónde sale la reactancia de cortocircuito">El flujo de dispersión</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>No todo el flujo que crea un devanado pasa por el otro: una parte se cierra por el aire alrededor de sus propias espiras. Es el <strong>flujo de dispersión</strong>, y se comporta como una reactancia en serie con cada devanado.</p>
                    <Formula tex={String.raw`X_{cc} = X_1 + X_2'`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Más dispersión es más X<sub>cc</sub>: más caída de tensión en carga, pero menos corriente de cortocircuito. Por eso ε<sub>cc</sub> no se hace ni muy pequeña (el cortocircuito sería destructivo) ni muy grande (la tensión caería demasiado).</p>
                    <Note tone="blue">La dispersión limita la corriente de cortocircuito; el flujo común, el del núcleo, no influye en ella.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Flujo común por el núcleo y flujo de dispersión alrededor de cada devanado">
                    <Core x={110} y={50} w={260} h={220} />
                    <Coil cx={123} y0={80} y1={240} turns={10} color={C.curve} width={44} />
                    <Coil cx={357} y0={110} y1={210} turns={5} color={C.point} width={44} />
                    <Arrow x1={170} y1={63} x2={310} y2={63} color={C.secant} />
                    <Arrow x1={310} y1={257} x2={170} y2={257} color={C.secant} />
                    <text x={240} y={40} textAnchor="middle" fontSize={13} fill={C.secant}>flujo común</text>
                    <ellipse cx={123} cy={160} rx={46} ry={96} fill="none" stroke={C.derivative} strokeWidth={2} strokeDasharray="6 4" />
                    <ellipse cx={357} cy={160} rx={46} ry={66} fill="none" stroke={C.derivative} strokeWidth={2} strokeDasharray="6 4" />
                    <text x={240} y={150} textAnchor="middle" fontSize={13} fill={C.derivative}>dispersión</text>
                    {beat >= 1 && (
                      <g>
                        <text x={60} y={300} fontSize={14} fill={C.curve}>X₁</text>
                        <text x={410} y={300} fontSize={14} fill={C.point}>X₂</text>
                        <text x={240} y={300} textAnchor="middle" fontSize={13} fill={C.ink}>más dispersión: más caída y menos Icc</text>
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
            <PageHeading eyebrow="Cómo se calcula · fórmula y proceso">Cómo se calcula: tensión en carga</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos: tensiones de cortocircuito relativas, potencia de la carga y su factor de potencia. Se pide la tensión en el secundario o la que hay que dar en el primario.</p>
                  <p className="nb-caption">Los problemas con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="me1-03-calculo"
                  steps={[
                    { tex: String.raw`c = \frac{S}{S_n}`, reason: "Índice de carga: la fracción de la potencia nominal que se entrega." },
                    { tex: String.raw`\Delta u = c\,(\varepsilon_{Rcc}\cos\varphi + \varepsilon_{Xcc}\sin\varphi)`, reason: "Caída relativa con el triángulo de Kapp, para carga inductiva." },
                    { tex: String.raw`\Delta u = c\,(\varepsilon_{Rcc}\cos\varphi - \varepsilon_{Xcc}\sin\varphi)`, reason: "Con carga capacitiva el término de la reactancia resta; si gana, la caída sale negativa." },
                    { tex: String.raw`U_2 = U_{20}\,(1 - \Delta u)`, reason: "Tensión en carga. Con caída negativa sube por encima de la de vacío: efecto Ferranti." },
                    { tex: String.raw`U_1 = U_{1n}\,(1 + \Delta u)`, reason: "Si se pide la tensión nominal en la carga, el primario tiene que compensar la caída." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Reto: sin caída a plena carga</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El mismo transformador funciona a plena carga (c = 1). Gira la corriente hasta que el secundario dé exactamente los 400 V de vacío.</p>
                <p className="nb-caption">Arrastra la punta de la corriente I. Con ángulo positivo la carga es inductiva; con negativo, capacitiva.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: diagrama de Kapp con la corriente arrastrable">
                  <Kapp phi={state.phi} stage={3} currentLen={L} />
                  <text x={30} y={34} fontSize={14} fill={C.secant}>{`φ = ${es(state.phi, 0)}° · ${state.phi > 0 ? "inductiva" : state.phi < 0 ? "capacitiva" : "resistiva"}`}</text>
                  <text x={30} y={300} fontSize={14} fill={solved ? C.tangent : du < 0 ? C.derivative : C.curve}>{`Δu ${plainRelation(du, 2)} %   ·   U₂ ${plainRelation(u2, 1)} V`}</text>
                  <DraggablePoint
                    x={q(OX + L * Math.cos(rad(state.phi)))}
                    y={q(OY + L * Math.sin(rad(state.phi)))}
                    label={`punta de la corriente: φ = ${state.phi}°`}
                    color={C.secant}
                    step={(L * Math.PI) / 180}
                    onMove={(mx, my) => {
                      const raw = (Math.atan2(my - OY, Math.max(0, mx - OX)) * 180) / Math.PI;
                      const phi = Math.max(-90, Math.min(90, Math.round(raw)));
                      setState((s) => (s.phi === phi ? s : { phi, checked: false }));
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
