"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Wire } from "../fq3/circuito";
import { plainRelation } from "../format";
import { Arrow, Bar, Coil, Core, LEVEL, q } from "./dibujo";
import { L1, checkL1, es, l1FluxRatio, l1NoLoadCurrent, l1Secondary } from "./transformador";

/** Máquinas Eléctricas · Tema 1 · 1. Flujo, tensión y espiras. */

/** Flujo al conectar en vacío con la tensión pasando por cero: régimen y transitorio con remanente (0,4). */
const INRUSH = (() => {
  const x = (t: number) => 50 + (t / (6 * Math.PI)) * 400;
  const y = (v: number) => 225 - v * 55;
  const path = (f: (t: number) => number) =>
    Array.from({ length: 181 }, (_, k) => {
      const t = (k / 180) * 6 * Math.PI;
      return `${k ? "L" : "M"}${q(x(t))},${q(y(f(t)))}`;
    }).join(" ");
  return { x, y, steady: path((t) => -Math.cos(t)), transient: path((t) => -Math.cos(t) + 1.4 * Math.exp(-t / 14)) };
})();

type State = { n1: number; checked: boolean };
const INITIAL: State = { n1: 600, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    n1: (L1.taps as readonly number[]).includes(s.n1 as number) ? (s.n1 as number) : 600,
    checked: s.checked === true,
  };
};

/** Curva B–H con codo: lineal hasta el nominal y casi plana después. */
const bh = (h: number) => (h <= 1 ? h : 1 + 0.12 * Math.log(1 + (h - 1) * 3) / Math.log(4));

export default function L01Flujo() {
  const [state, setState] = useNotebookState("me1-01", INITIAL, validate);
  const result = state.checked ? checkL1(state.n1) : null;
  const solved = result?.ok === true;
  const ratio = l1FluxRatio(state.n1);
  const i0 = l1NoLoadCurrent(ratio);
  const u2 = l1Secondary(state.n1);

  const pages: NotebookPage[] = [
    { title: "La tensión fija el flujo", beats: 3 },
    { title: "El codo de saturación", beats: 2 },
    { title: "Por qué el núcleo es de hierro", beats: 2 },
    { title: "La corriente de conexión", beats: 2 },
    { title: "Cómo se calcula: flujo y espiras" },
    { title: "Reto: elige la toma", done: solved },
  ];

  const pick = (n1: number) => setState({ n1, checked: false });

  return (
    <Notebook lessonId="me1-01" title="Flujo, tensión y espiras" level={LEVEL} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · de la tensión al flujo y del flujo a la tensión">La tensión fija el flujo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Al conectar el primario a una tensión alterna U₁, por él circula la corriente justa para crear un flujo Φ que, al variar, induce en sus espiras una tensión igual a U₁.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex={String.raw`U_1 \approx 4{,}44\, f\, N_1\, \Phi_{\max}`} />
                    <p>Es decir, el flujo lo impone la tensión, no la carga: Φ<sub>máx</sub> = U₁ / (4,44·f·N₁).</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>El mismo flujo atraviesa el secundario, así que cada espira tiene la misma tensión en los dos devanados:</p>
                    <Formula tex={String.raw`\frac{U_1}{U_2} = \frac{N_1}{N_2} = m`} />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Núcleo con primario y secundario; el flujo recorre el núcleo">
                    <Core x={110} y={50} w={260} h={220} />
                    <Coil cx={123} y0={80} y1={240} turns={10} color={C.curve} width={44} />
                    <Coil cx={357} y0={110} y1={210} turns={5} color={C.point} width={44} />
                    <Wire points={[[101, 90], [40, 90]]} />
                    <Wire points={[[101, 230], [40, 230]]} />
                    <text x={30} y={165} textAnchor="middle" fontSize={14} fill={C.curve}>U₁</text>
                    <text x={123} y={290} textAnchor="middle" fontSize={13} fill={C.curve}>N₁</text>
                    {beat >= 1 && (
                      <g>
                        <Arrow x1={170} y1={63} x2={310} y2={63} color={C.secant} />
                        <Arrow x1={310} y1={257} x2={170} y2={257} color={C.secant} />
                        <text x={240} y={40} textAnchor="middle" fontSize={14} fill={C.secant}>Φ</text>
                      </g>
                    )}
                    {beat >= 2 && (
                      <g>
                        <Wire points={[[379, 120], [440, 120]]} color={C.point} />
                        <Wire points={[[379, 200], [440, 200]]} color={C.point} />
                        <text x={452} y={165} textAnchor="middle" fontSize={14} fill={C.point}>U₂</text>
                        <text x={357} y={290} textAnchor="middle" fontSize={13} fill={C.point}>N₂</text>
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
              <PageHeading eyebrow="Explicar · por qué no se sube la tensión sin más">El codo de saturación</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El núcleo se diseña para trabajar justo antes del codo de su curva B–H. Hasta ahí, la corriente magnetizante crece en proporción al flujo.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si el flujo sube por encima del nominal (más tensión, menos espiras o menos frecuencia), el núcleo se satura: para un poco más de flujo hace falta mucha más corriente de vacío, y además deformada.</p>
                    <Note tone="red">Un 5 % más de flujo puede doblar la corriente de vacío.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Curva de magnetización con el punto nominal antes del codo">
                    <line x1={60} y1={280} x2={450} y2={280} stroke={C.muted} />
                    <line x1={60} y1={280} x2={60} y2={30} stroke={C.muted} />
                    <text x={445} y={300} textAnchor="end" fontSize={13} fill={C.muted}>corriente de vacío (∝ H)</text>
                    <text x={70} y={40} fontSize={13} fill={C.muted}>flujo (∝ B)</text>
                    <path
                      d={Array.from({ length: 61 }, (_, k) => {
                        const h = (k / 60) * 3.2;
                        return `${k ? "L" : "M"}${q(60 + h * 115)},${q(280 - bh(h) * 190)}`;
                      }).join(" ")}
                      fill="none"
                      stroke={C.curve}
                      strokeWidth={3}
                    />
                    <circle cx={60 + 115} cy={280 - 190} r={6} fill={C.tangent} />
                    <text x={180} y={110} fontSize={13} fill={C.tangent} textAnchor="end">nominal</text>
                    {beat >= 1 && (
                      <g>
                        <circle cx={q(60 + 2.2 * 115)} cy={q(280 - bh(2.2) * 190)} r={6} fill={C.derivative} />
                        <text x={q(60 + 2.2 * 115)} y={q(280 - bh(2.2) * 190 - 14)} fontSize={13} fill={C.derivative} textAnchor="middle">saturado</text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · el material del núcleo">Por qué el núcleo es de hierro</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El núcleo es de chapa de acero al silicio, un material <strong>ferromagnético</strong>: su permeabilidad es miles de veces la del aire. Para crear el flujo que impone la tensión basta una corriente magnetizante muy pequeña.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Además, el hierro guía el flujo: casi todo recorre el núcleo y abraza los dos devanados. Sin él, la mayor parte del flujo se cerraría por el aire sin llegar al secundario.</p>
                    <Note tone="blue">La chapa va laminada y aislada para frenar las corrientes de Foucault; y con grano orientado, para trabajar con más inducción antes del codo.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Las mismas bobinas sin núcleo y con núcleo de hierro">
                    <text x={110} y={36} textAnchor="middle" fontSize={13} fill={C.muted}>sin núcleo (aire)</text>
                    <Coil cx={70} y0={90} y1={200} turns={6} color={C.curve} width={36} />
                    <Coil cx={160} y0={110} y1={180} turns={4} color={C.point} width={36} />
                    <text x={350} y={36} textAnchor="middle" fontSize={13} fill={C.muted}>núcleo de hierro</text>
                    <Core x={270} y={60} w={170} h={170} />
                    <Coil cx={283} y0={90} y1={200} turns={6} color={C.curve} width={36} />
                    <Coil cx={427} y0={110} y1={180} turns={4} color={C.point} width={36} />
                    {beat >= 1 && (
                      <g>
                        <ellipse cx={70} cy={145} rx={44} ry={78} fill="none" stroke={C.secant} strokeDasharray="5 4" />
                        <ellipse cx={62} cy={145} rx={30} ry={64} fill="none" stroke={C.secant} strokeDasharray="5 4" />
                        <Arrow x1={300} y1={73} x2={410} y2={73} color={C.secant} />
                        <Arrow x1={410} y1={217} x2={300} y2={217} color={C.secant} />
                        <text x={355} y={252} textAnchor="middle" fontSize={13} fill={C.secant}>el flujo va por el hierro</text>
                      </g>
                    )}
                    <Bar x={210} y={272} w={120} value={1} max={1} color={C.derivative} label="corriente para el flujo, aire" text="enorme" />
                    <Bar x={210} y={296} w={120} value={0.04} max={1} color={C.tangent} label="hierro" text="muy pequeña" />
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Explicar · lo que pasa al cerrar el interruptor">La corriente de conexión</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Al conectar el transformador en vacío, el flujo no empieza en su régimen. Si se cierra cuando la tensión pasa por cero, el flujo parte del que quedó en el núcleo al desconectarlo (<strong>flujo remanente</strong>, Φ<sub>r</sub>) y medio ciclo después llega a casi 2·Φ<sub>máx</sub> + Φ<sub>r</sub>.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Ese flujo está muy por encima del codo: el núcleo se satura y la <strong>corriente de conexión</strong> llega a ser varias veces la nominal, con picos solo en un sentido. Se amortigua en décimas de segundo o pocos segundos.</p>
                    <Note tone="blue">Depende del instante de cierre y del remanente, no de la carga. No es una avería: las protecciones tienen que dejarla pasar.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Flujo al conectar en vacío frente al flujo de régimen">
                    <line x1={50} y1={225} x2={460} y2={225} stroke={C.muted} />
                    <line x1={50} y1={295} x2={50} y2={40} stroke={C.muted} />
                    <text x={58} y={46} fontSize={13} fill={C.muted}>flujo</text>
                    <text x={455} y={304} textAnchor="end" fontSize={13} fill={C.muted}>tiempo</text>
                    <path d={INRUSH.steady} fill="none" stroke={C.muted} strokeWidth={2} strokeDasharray="6 5" />
                    <text x={455} y={46} textAnchor="end" fontSize={12} fill={C.muted}>discontinua: régimen (± Φmáx)</text>
                    <path d={INRUSH.transient} fill="none" stroke={C.curve} strokeWidth={3} />
                    <text x={60} y={INRUSH.y(0.4) - 8} fontSize={12} fill={C.curve}>Φr</text>
                    {beat >= 1 && (
                      <g>
                        <line x1={50} y1={INRUSH.y(1.15)} x2={460} y2={INRUSH.y(1.15)} stroke={C.derivative} strokeDasharray="4 4" />
                        <text x={56} y={INRUSH.y(1.15) - 6} fontSize={12} fill={C.derivative}>codo</text>
                        <text x={INRUSH.x(Math.PI)} y={INRUSH.y(2.2) - 8} textAnchor="middle" fontSize={12} fill={C.curve}>2Φmáx + Φr</text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 4)
          return (
            <>
       <PageHeading eyebrow="Cómo se calcula · fórmula y proceso">Cómo se calcula: flujo y espiras</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos habituales: tensiones nominales, frecuencia, espiras de un devanado y sección del núcleo. Se pide el flujo, la inducción o las espiras del otro devanado.</p>
                  <p className="nb-caption">Los problemas con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="me1-01-calculo"
                  steps={[
                    { tex: String.raw`\Phi_{\max} = \frac{U_1}{4{,}44\, f\, N_1}`, reason: "El flujo máximo sale de la tensión del primario, la frecuencia y sus espiras. No depende de la carga." },
                    { tex: String.raw`B_{\max} = \frac{\Phi_{\max}}{S_{Fe}}`, reason: "La inducción es el flujo entre la sección neta de hierro. Se compara con el codo de la chapa para ver si satura." },
                    { tex: String.raw`N_2 = N_1\,\frac{U_2}{U_1}`, reason: "Los dos devanados tienen la misma tensión por espira." },
                    { tex: String.raw`U_2 = N_2\,\frac{U_1}{N_1}`, reason: "Las espiras son enteras: se redondea N₂ hacia arriba y se recalcula la tensión que da de verdad." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Reto: elige la toma</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un transformador de 6 kV/230 V (600 espiras y 23 espiras) se instala en una red que da 6,3 kV. Elige la toma del primario para que el secundario dé 230 V sin que el núcleo pase de su flujo nominal.</p>
                <p className="nb-caption">Pulsa un contacto del primario para conectar ahí la red.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: primario con cinco tomas, secundario de 23 espiras">
                  <Core x={120} y={40} w={200} h={200} />
                  <Coil cx={133} y0={60} y1={220} turns={10} color={C.curve} width={44} />
                  <Coil cx={307} y0={100} y1={180} turns={4} color={C.point} width={44} />
                  <text x={30} y={34} fontSize={13} fill={C.curve}>red 6,3 kV</text>
                  {L1.taps.map((n, k) => {
                    const y = 70 + k * 36;
                    const on = state.n1 === n;
                    return (
                      <g
                        key={n}
                        role="button"
                        tabIndex={0}
                        aria-label={`toma de ${n} espiras`}
                        aria-pressed={on}
                        data-notebook-interactive="true"
                        style={{ cursor: "pointer" }}
                        onClick={() => pick(n)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            pick(n);
                          }
                        }}
                      >
                        <rect x={20} y={y - 14} width={90} height={28} fill="transparent" />
                        <line x1={88} y1={y} x2={111} y2={y} stroke={on ? C.curve : C.muted} strokeWidth={on ? 3 : 1.2} />
                        <circle cx={84} cy={y} r={6} fill={on ? C.curve : "#fffef7"} stroke={C.curve} strokeWidth={1.6} />
                        <text x={70} y={y + 5} textAnchor="end" fontSize={13} fill={on ? C.curve : C.muted}>{`${n} esp.`}</text>
                      </g>
                    );
                  })}
                  <Wire points={[[329, 110], [360, 110]]} color={C.point} />
                  <Wire points={[[329, 170], [360, 170]]} color={C.point} />
                  <text x={368} y={145} fontSize={14} fill={solved ? C.tangent : C.point}>{`U₂ ${plainRelation(u2, 1)} V`}</text>
                  <Bar x={170} y={262} w={150} value={ratio} max={1.2} color={ratio > 1 + 1e-9 ? C.derivative : C.curve} label="flujo" text={`${es(ratio * 100, 1)} % del nominal`} />
                  <Bar x={170} y={290} w={150} value={i0} max={2} color={ratio > 1 + 1e-9 ? C.derivative : C.secant} label="corriente de vacío" text={`× ${es(i0, 2)}`} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
