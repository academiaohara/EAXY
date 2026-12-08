"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { LEVEL3 } from "./motor";
import { M33, checkM3 } from "./asincrona";
import { es } from "./transformador";

/** Máquinas Eléctricas · Tema 3 · 3. Balance de potencias y rendimiento. */

type State = { cut: number; checked: boolean };
const INITIAL: State = { cut: 0.12, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return typeof s.cut === "number" && s.cut >= M33.min && s.cut <= M33.max ? { cut: s.cut, checked: s.checked === true } : INITIAL;
};
const snap = (v: number) => Math.round(Math.round(Math.max(M33.min, Math.min(M33.max, v)) / M33.step) * M33.step * 100) / 100;

/** Lupa del reto: el último 20 % de P_a, de x = 40 a x = 440. */
const Z = { x0: 40, x1: 440, y: 190, h: 34 };
const zx = (cut: number) => Z.x1 - (cut / M33.max) * (Z.x1 - Z.x0);

function Sub({ x, y, main, sub, color, anchor = "middle" }: { x: number; y: number; main: string; sub: string; color: string; anchor?: "middle" | "start" | "end" }) {
  return (
    <text x={x} y={y} fontSize={13} fill={color} textAnchor={anchor}>
      {main}
      <tspan baselineShift="sub" fontSize={10}>{sub}</tspan>
    </text>
  );
}

/** Flujo de potencia: barras que se estrechan con una flecha hacia abajo por cada pérdida. */
function Flow({ beat }: { beat: number }) {
  const stages = [
    { x: 30, w: 70, label: "1", color: C.ink },
    { x: 170, w: 64, label: "a", color: C.curve },
    { x: 300, w: 58, label: "mi", color: C.tangent },
    { x: 410, w: 54, label: "u", color: C.tangent },
  ];
  const losses = [
    { x: 135, main: "P", sub: "Cu1", extra: " + P", sub2: "Fe" },
    { x: 266, main: "P", sub: "Cu2", extra: "", sub2: "" },
    { x: 384, main: "P", sub: "mec", extra: "", sub2: "" },
  ];
  return (
    <g>
      {stages.map((s, k) => {
        if (k > beat + 1) return null;
        return (
          <g key={s.label}>
            <rect x={s.x} y={100} width={s.w} height={60} rx={6} fill={`${s.color}22`} stroke={s.color} />
            <Sub x={s.x + s.w / 2} y={135} main="P" sub={s.label} color={s.color} />
          </g>
        );
      })}
      {losses.map((l, k) => {
        if (k > beat) return null;
        return (
          <g key={k}>
            <line x1={l.x} x2={l.x} y1={130} y2={210} stroke={C.derivative} strokeWidth={3} />
            <polygon points={`${l.x - 6},${204} ${l.x + 6},${204} ${l.x},${216}`} fill={C.derivative} />
            <text x={l.x} y={236} fontSize={13} fill={C.derivative} textAnchor="middle">
              {l.main}
              <tspan baselineShift="sub" fontSize={10}>{l.sub}</tspan>
              {l.extra}
              {l.sub2 && <tspan baselineShift="sub" fontSize={10}>{l.sub2}</tspan>}
            </text>
          </g>
        );
      })}
      <text x={240} y={60} textAnchor="middle" fontSize={13} fill={C.muted}>red → estátor → entrehierro → rotor → eje</text>
    </g>
  );
}

export default function M03Balance() {
  const [state, setState] = useNotebookState("me3-03", INITIAL, validate);
  const result = state.checked ? checkM3(state.cut) : null;
  const solved = result?.ok === true;
  const pcu2 = state.cut * M33.pa;
  const hx = zx(state.cut);

  const pages: NotebookPage[] = [
    { title: "De la red al eje", beats: 3 },
    { title: "La jaula se lleva s·Pa", beats: 2 },
    { title: "Cómo se calcula: balance de potencias" },
    { title: "Reto: reparte la potencia del entrehierro", done: solved },
  ];

  return (
    <Notebook lessonId="me3-03" title="Balance de potencias" level={LEVEL3} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · por dónde se va la potencia">De la red al eje</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>De lo que absorbe de la red, P<sub>1</sub> = √3·U·I·cos φ, el estátor pierde en su cobre y en el hierro. Lo que cruza el entrehierro hacia el rotor es P<sub>a</sub>.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El rotor pierde en su jaula P<sub>Cu2</sub>; el resto, la potencia mecánica interna P<sub>mi</sub>, mueve el eje.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Rozamientos y ventilación se llevan P<sub>mec</sub>. Lo que queda es la potencia útil P<sub>u</sub>, la que pone la placa.</p>
                    <Formula tex={String.raw`\eta = \frac{P_u}{P_1}`} />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Flujo de potencia del motor de inducción">
                    <Flow beat={beat} />
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · el deslizamiento reparte">La jaula se lleva s·Pa</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La potencia del entrehierro se reparte entre las dos partes de R′<sub>2</sub>/s, en la proporción del deslizamiento.</p>
                    <Formula tex={String.raw`P_{Cu2} = s\,P_a,\qquad P_{mi} = (1-s)\,P_a`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El par es el mismo visto desde el campo o desde el eje:</p>
                    <Formula tex={String.raw`M = \frac{P_a}{\omega_1} = \frac{P_{mi}}{\omega}`} />
                    <Note tone="red">Por eso un motor con mucho deslizamiento se calienta: cada punto de s es un punto de P<sub>a</sub> que se quema en la jaula.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reparto de la potencia del entrehierro">
                    <rect x={40} y={120} width={400} height={40} rx={6} fill={`${C.curve}18`} stroke={C.curve} />
                    <Sub x={240} y={108} main="P" sub="a" color={C.curve} />
                    <rect x={40} y={120} width={376} height={40} rx={6} fill={`${C.tangent}33`} stroke={C.tangent} />
                    <Sub x={228} y={146} main="(1 − s)·P" sub="a" color={C.tangent} />
                    <rect x={416} y={120} width={24} height={40} fill={`${C.secant}55`} stroke={C.secant} />
                    <Sub x={428} y={186} main="s·P" sub="a" color={C.secant} />
                    {beat >= 1 && <text x={240} y={240} textAnchor="middle" fontSize={13} fill={C.ink}>a la misma potencia de entrehierro, mismo par</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula · fórmula y proceso">Cómo se calcula: balance de potencias</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos de placa: potencia útil, tensión, velocidad, rendimiento y factor de potencia, y alguna pérdida. Se piden corriente, par y el reparto de potencias.</p>
                  <p className="nb-caption">Los problemas con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="me3-03-calculo"
                  steps={[
                    { tex: String.raw`P_1 = \frac{P_u}{\eta} = \sqrt3\,U\,I\cos\varphi`, reason: "La potencia de placa es la útil; la absorbida da la corriente." },
                    { tex: String.raw`M_u = \frac{P_u}{2\pi\,n/60}`, reason: "Par útil en el eje." },
                    { tex: String.raw`P_{mi} = P_u + P_{mec}`, reason: "Potencia mecánica interna: la útil más las pérdidas mecánicas." },
                    { tex: String.raw`P_a = \frac{P_{mi}}{1 - s},\quad P_{Cu2} = s\,P_a`, reason: "La potencia del entrehierro se reparte: la fracción s se pierde en la jaula y el resto pasa a potencia mecánica." },
                    { tex: String.raw`P_1 = P_a + P_{Cu1} + P_{Fe}`, reason: "Del lado de la red se suman las pérdidas del estátor." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Reto: reparte la potencia del entrehierro</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un motor de 4 polos gira a 1 440 r/min y por su entrehierro pasan 12 kW. Marca qué parte se pierde en la jaula y qué parte llega al eje.</p>
                <p className="nb-caption">Arrastra la frontera dentro de la lupa: muestra el último 20 % de la barra.</p>
                <p className="nb-caption">{`Jaula: ${es(pcu2, 0)} W · eje: ${es(M33.pa - pcu2, 0)} W`}</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: barra de la potencia del entrehierro con una lupa">
                  <text x={240} y={50} fontSize={13} fill={C.curve} textAnchor="middle">
                    P<tspan baselineShift="sub" fontSize={10}>a</tspan> = 12 kW
                  </text>
                  <rect x={40} y={64} width={400} height={30} rx={5} fill={`${C.tangent}33`} stroke={C.tangent} />
                  <rect x={440 - state.cut * 400} y={64} width={state.cut * 400} height={30} fill={`${C.secant}66`} stroke={C.secant} />
                  <rect x={360} y={60} width={80} height={38} fill="none" stroke={C.muted} strokeDasharray="4 3" />
                  <line x1={360} y1={98} x2={Z.x0} y2={Z.y} stroke={C.muted} strokeDasharray="4 3" />
                  <line x1={440} y1={98} x2={Z.x1} y2={Z.y} stroke={C.muted} strokeDasharray="4 3" />
                  <rect x={Z.x0} y={Z.y} width={Z.x1 - Z.x0} height={Z.h} fill={`${C.tangent}33`} stroke={C.tangent} />
                  <rect x={hx} y={Z.y} width={Z.x1 - hx} height={Z.h} fill={`${C.secant}66`} stroke={C.secant} />
                  {Array.from({ length: 21 }, (_, k) => (
                    <line key={k} x1={zx(k / 100)} x2={zx(k / 100)} y1={Z.y + Z.h} y2={Z.y + Z.h + (k % 5 === 0 ? 10 : 5)} stroke={C.muted} />
                  ))}
                  {[0, 5, 10, 15, 20].map((k) => (
                    <text key={k} x={zx(k / 100)} y={Z.y + Z.h + 24} textAnchor="middle" fontSize={11} fill={C.muted}>{`${k} %`}</text>
                  ))}
                  <text x={Z.x0} y={Z.y - 8} fontSize={12} fill={C.tangent}>al eje</text>
                  <text x={Z.x1} y={Z.y - 8} fontSize={12} fill={C.secant} textAnchor="end">a la jaula</text>
                  <DraggablePoint
                    x={hx}
                    y={Z.y + Z.h / 2}
                    label={`frontera: ${es(state.cut * 100, 0)} % a la jaula`}
                    color={C.secant}
                    step={(M33.step / M33.max) * (Z.x1 - Z.x0)}
                    onMove={(mx) => {
                      const cut = snap(((Z.x1 - mx) / (Z.x1 - Z.x0)) * M33.max);
                      setState((s) => (s.cut === cut ? s : { cut, checked: false }));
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
