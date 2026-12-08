"use client";

import type { ReactNode } from "react";
import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Meter, Resistor, Wire } from "../fq3/circuito";
import { plainRelation } from "../format";
import { LEVEL } from "./dibujo";
import { checkL2, scTestCurrent, t100In1 } from "./transformador";

/** Máquinas Eléctricas · Tema 1 · 2. Circuito equivalente y ensayos. */

const STEP = 15;
const UMAX = 900;
type State = { u: number; checked: boolean };
const INITIAL: State = { u: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const u = typeof s.u === "number" && s.u >= 0 && s.u <= UMAX && s.u % STEP === 0 ? s.u : 0;
  return { u, checked: s.checked === true };
};

/** Bobina dibujada como una reactancia (zigzag redondeado) horizontal. */
function Reactor({ x, y, label, color = C.ink }: { x: number; y: number; label?: ReactNode; color?: string }) {
  return (
    <g>
      <path d={`M${x - 24},${y} ${Array(4).fill("a6,7 0 0 1 12,0").join(" ")}`} fill="none" stroke={color} strokeWidth={2} />
      <text x={x} y={y - 14} textAnchor="middle" fontSize={13} fill={color}>
        {label}
      </text>
    </g>
  );
}

/** Circuito equivalente aproximado reducido al primario. `stage`: 0 ideal, 1 + rama de vacío, 2 + rama serie. */
function Equivalent({ stage }: { stage: number }) {
  return (
    <g>
      <Wire points={[[40, 90], [440, 90]]} />
      <Wire points={[[40, 250], [440, 250]]} />
      <text x={30} y={175} textAnchor="end" fontSize={14} fill={C.curve}>U₁</text>
      <text x={452} y={175} fontSize={14} fill={C.point}>U′₂</text>
      {stage >= 1 && (
        <g>
          <Wire points={[[110, 90], [110, 130]]} />
          <Wire points={[[110, 210], [110, 250]]} />
          <Resistor x={110} y={170} vertical color={C.secant} />
          <text x={96} y={176} textAnchor="end" fontSize={13} fill={C.secant}>R<tspan baselineShift="sub" fontSize={10}>Fe</tspan></text>
          <Wire points={[[170, 90], [170, 140]]} />
          <Wire points={[[170, 200], [170, 250]]} />
          <g transform="rotate(90 170 170)">
            <Reactor x={170} y={170} color={C.secant} />
          </g>
          <text x={186} y={176} fontSize={13} fill={C.secant}>X<tspan baselineShift="sub" fontSize={10}>μ</tspan></text>
          <text x={140} y={280} textAnchor="middle" fontSize={12} fill={C.secant}>rama de vacío: hierro</text>
        </g>
      )}
      {stage >= 2 && (
        <g>
          <rect x={250} y={80} width={150} height={20} fill="#fffef7" />
          <Resistor x={285} y={90} color={C.curve} />
          <text x={285} y={114} textAnchor="middle" fontSize={13} fill={C.curve}>R<tspan baselineShift="sub" fontSize={10}>cc</tspan></text>
          <Reactor x={360} y={90} color={C.curve} />
          <text x={360} y={114} textAnchor="middle" fontSize={13} fill={C.curve}>X<tspan baselineShift="sub" fontSize={10}>cc</tspan></text>
          <text x={325} y={60} textAnchor="middle" fontSize={12} fill={C.curve}>rama serie: cobre y dispersión</text>
        </g>
      )}
    </g>
  );
}

const Y0 = 50;
const Y1 = 290;
const uToY = (u: number) => Y1 - (u / UMAX) * (Y1 - Y0);

export default function L02Ensayos() {
  const [state, setState] = useNotebookState("me1-02", INITIAL, validate);
  const result = state.checked ? checkL2(state.u) : null;
  const solved = result?.ok === true;
  const i = scTestCurrent(state.u);
  const over = i > t100In1 * 1.2 + 1e-9;

  const pages: NotebookPage[] = [
    { title: "El circuito equivalente", beats: 3 },
    { title: "Dos ensayos, dos ramas", beats: 2 },
    { title: "Cómo se calcula: parámetros desde los ensayos" },
    { title: "Reto: ensayo de cortocircuito", done: solved },
  ];

  return (
    <Notebook lessonId="me1-02" title="Circuito equivalente y ensayos" level={LEVEL} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · del transformador ideal al real">El circuito equivalente</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Reducimos el secundario al primario: U′₂ = m·U₂ e I′₂ = I₂/m. Un transformador ideal sería entonces un simple cable.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El núcleo pierde potencia por histéresis y corrientes de Foucault (R<sub>Fe</sub>) y necesita corriente para magnetizarse (X<sub>μ</sub>). Depende de la tensión: es una rama en paralelo.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Los devanados tienen resistencia y flujo de dispersión. Depende de la corriente: es una rama en serie, R<sub>cc</sub> + jX<sub>cc</sub>.</p>
                    <Note tone="blue">Como la corriente de vacío es pequeña, la rama de vacío se pasa a la entrada: es el circuito aproximado.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Circuito equivalente aproximado del transformador">
                    <Equivalent stage={beat} />
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · cada ensayo deja sola una rama">Dos ensayos, dos ramas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Vacío:</strong> secundario abierto y tensión nominal en el primario. No circula corriente por la rama serie, así que el vatímetro mide las pérdidas en el hierro.</p>
                    <Formula tex={String.raw`P_0 = P_{Fe},\quad \cos\varphi_0 = \frac{P_0}{U_{1n} I_0}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Cortocircuito:</strong> secundario en cortocircuito y tensión baja, la justa para que circule la corriente nominal. El flujo es pequeño y el hierro apenas pierde: el vatímetro mide el cobre.</p>
                    <Formula tex={String.raw`\varepsilon_{cc} = \frac{U_{cc}}{U_{1n}},\quad \varepsilon_{Rcc} = \frac{P_{cc}}{S_n},\quad \varepsilon_{Xcc} = \sqrt{\varepsilon_{cc}^2 - \varepsilon_{Rcc}^2}`} />
                    <Note tone="purple">Si el ensayo se hace con otra corriente, U<sub>cc</sub> se escala con I y P<sub>cc</sub> con I².</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Montajes de los ensayos de vacío y de cortocircuito">
                    <Equivalent stage={2} />
                    {beat === 0 ? (
                      <g>
                        <rect x={205} y={70} width={240} height={200} fill="#ffffffb0" />
                        <text x={325} y={175} textAnchor="middle" fontSize={13} fill={C.muted}>secundario abierto: I = 0</text>
                        <rect x={80} y={78} width={120} height={184} rx={10} fill="none" stroke={C.secant} strokeWidth={2.5} strokeDasharray="6 4" />
                      </g>
                    ) : (
                      <g>
                        <rect x={80} y={100} width={120} height={140} fill="#ffffffb0" />
                        <text x={140} y={175} textAnchor="middle" fontSize={12} fill={C.muted}>flujo pequeño</text>
                        <Wire points={[[440, 90], [440, 250]]} color={C.derivative} />
                        <text x={452} y={210} fontSize={12} fill={C.derivative}>cc</text>
                        <rect x={240} y={60} width={190} height={50} rx={10} fill="none" stroke={C.curve} strokeWidth={2.5} strokeDasharray="6 4" />
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <><PageHeading eyebrow="Cómo se calcula · fórmula y proceso">Cómo se calcula: parámetros desde los ensayos</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos: potencia y tensiones nominales y las lecturas de los ensayos de vacío (U₀, I₀, P₀) y de cortocircuito (U, I, P). Se piden las ramas del circuito equivalente.</p>
                  <p className="nb-caption">Los problemas con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="me1-02-calculo"
                  steps={[
                    { tex: String.raw`I_{n} = \frac{S_n}{U_{n}}`, reason: "Corriente nominal del lado donde se hizo el ensayo de cortocircuito." },
                    { tex: String.raw`U_{cc} = U_{ens}\,\frac{I_{n}}{I_{ens}},\quad P_{cc} = P_{ens}\left(\frac{I_{n}}{I_{ens}}\right)^2`, reason: "Si el ensayo no se hizo con la corriente nominal, se escala: la tensión con la corriente y las pérdidas con su cuadrado." },
                    { tex: String.raw`\varepsilon_{cc} = \frac{U_{cc}}{U_{n}},\quad \varepsilon_{Rcc} = \frac{P_{cc}}{S_n},\quad \varepsilon_{Xcc} = \sqrt{\varepsilon_{cc}^2 - \varepsilon_{Rcc}^2}`, reason: "Las tres tensiones relativas de cortocircuito." },
                    { tex: String.raw`R_{cc} = \frac{P_{cc}}{I_{n}^2},\quad Z_{cc} = \frac{U_{cc}}{I_{n}},\quad X_{cc} = \sqrt{Z_{cc}^2 - R_{cc}^2}`, reason: "Rama serie vista desde el lado del ensayo. Al otro lado se pasa dividiendo o multiplicando por m²." },
                    { tex: String.raw`\cos\varphi_0 = \frac{P_0}{U_0\, I_0},\quad R_{Fe} = \frac{U_0^2}{P_0},\quad X_\mu = \frac{U_0}{I_0\sin\varphi_0}`, reason: "La rama de vacío sale del ensayo de vacío, vista desde el lado donde se hizo." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Reto: ensayo de cortocircuito</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El transformador de 100 kVA, 10 000/400 V, tiene el secundario en cortocircuito. Sube la tensión del regulador desde cero hasta hacer el ensayo normalizado.</p>
                <p className="nb-caption">Arrastra la escobilla del regulador. Si pasas del 120 % de la corriente nominal, salta la protección.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: regulador, amperímetro, voltímetro y transformador en cortocircuito">
                  <rect x={40} y={Y0} width={34} height={Y1 - Y0} rx={6} fill="#fffef7" stroke={C.ink} strokeWidth={1.4} />
                  {Array.from({ length: 24 }, (_, k) => (
                    <line key={k} x1={40} x2={74} y1={Y0 + 5 + k * 10} y2={Y0 + 5 + k * 10} stroke={C.muted} strokeWidth={0.8} />
                  ))}
                  <text x={57} y={Y0 - 12} textAnchor="middle" fontSize={12} fill={C.muted}>regulador</text>
                  <Wire points={[[74, uToY(state.u)], [130, uToY(state.u)], [130, 90], [210, 90]]} color={C.curve} />
                  <Wire points={[[57, Y1], [57, 300], [330, 300], [330, 250]]} />
                  <Meter x={170} y={90} letter="A" color={over ? C.derivative : C.curve} />
                  <Wire points={[[190, 90], [330, 90], [330, 130]]} />
                  <Wire points={[[260, 90], [260, 160]]} />
                  <Wire points={[[260, 200], [260, 300]]} />
                  <Meter x={260} y={180} letter="V" color={C.point} />
                  <rect x={310} y={130} width={60} height={120} rx={8} fill="#dfe5ee" stroke={C.muted} />
                  <text x={340} y={195} textAnchor="middle" fontSize={12} fill={C.ink}>trafo</text>
                  <Wire points={[[370, 150], [410, 150], [410, 230], [370, 230]]} color={C.derivative} />
                  <text x={418} y={194} fontSize={12} fill={C.derivative}>cc</text>
                  <text x={170} y={60} textAnchor="middle" fontSize={14} fill={over ? C.derivative : solved ? C.tangent : C.curve}>{`I ${plainRelation(i, 2)} A`}</text>
                  <text x={200} y={230} fontSize={14} fill={C.point} textAnchor="end">{`${state.u} V`}</text>
                  <DraggablePoint
                    x={57}
                    y={uToY(state.u)}
                    label={`escobilla del regulador: ${state.u} V`}
                    color={C.curve}
                    step={((Y1 - Y0) / UMAX) * STEP}
                    onMove={(_, y) => {
                      const raw = ((Y1 - y) / (Y1 - Y0)) * UMAX;
                      const u = Math.max(0, Math.min(UMAX, Math.round(raw / STEP) * STEP));
                      setState((s) => (s.u === u ? s : { u, checked: false }));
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
