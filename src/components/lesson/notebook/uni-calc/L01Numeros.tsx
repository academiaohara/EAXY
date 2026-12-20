"use client";

import { Notebook, Reveal, CheckButton, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { DraggablePoint } from "../primitives";
import { CAL, LEVEL, Lectura, n, q } from "./dibujo";
import { L01_DOUBTS } from "./tema1-dudas";
import { L1, checkL1 } from "./tema1";

/** Cálculo · Tema 1 · 1. Números reales, entornos e inducción. */

type State = { r: number; checked: boolean };
const INITIAL: State = { r: L1.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const r = typeof s.r === "number" && s.r >= L1.rMin && s.r <= L1.rMax ? Number(s.r.toFixed(2)) : L1.initial;
  return { r, checked: s.checked === true };
};

/** Recta real de −1 a 5 en el ancho de la hoja. */
const LX = (v: number, from = -1, to = 5) => 40 + ((v - from) / (to - from)) * 400;

function RectaReal({ y, from = -1, to = 5, marks }: { y: number; from?: number; to?: number; marks: number[] }) {
  return (
    <g>
      <line x1={30} y1={y} x2={452} y2={y} stroke={CAL.axis} strokeWidth={1.5} />
      <polygon points={`458,${y} 450,${y - 4} 450,${y + 4}`} fill={CAL.axis} />
      {marks.map((m) => (
        <g key={m}>
          <line x1={q(LX(m, from, to))} y1={y - 4} x2={q(LX(m, from, to))} y2={y + 4} stroke={CAL.axis} />
          <text x={q(LX(m, from, to))} y={y + 20} textAnchor="middle" fontSize={12} fill={CAL.muted}>
            {n(m)}
          </text>
        </g>
      ))}
    </g>
  );
}

/** Corchete de un intervalo sobre la recta: abierto «(» o cerrado «[». */
function Intervalo({ y, a, b, color, open = true, label }: { y: number; a: number; b: number; color: string; open?: boolean; label?: string }) {
  const xa = q(LX(a));
  const xb = q(LX(b));
  const bracket = (x: number, side: 1 | -1) =>
    open ? (
      <path d={`M${x + side * 6},${y - 10} Q${x},${y} ${x + side * 6},${y + 10}`} fill="none" stroke={color} strokeWidth={2.2} />
    ) : (
      <path d={`M${x + side * 6},${y - 10} H${x} V${y + 10} H${x + side * 6}`} fill="none" stroke={color} strokeWidth={2.2} />
    );
  return (
    <g>
      <line x1={xa} y1={y} x2={xb} y2={y} stroke={color} strokeWidth={4} strokeOpacity={0.55} strokeLinecap="round" />
      {bracket(xa, 1)}
      {bracket(xb, -1)}
      {label && (
        <text x={(xa + xb) / 2} y={y - 16} textAnchor="middle" fontSize={13} fontWeight={600} fill={color}>
          {label}
        </text>
      )}
    </g>
  );
}

function EntornoFigure({ beat }: { beat: number }) {
  const y = 170;
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Entorno de centro a y radio r sobre la recta real">
      <RectaReal y={y} marks={[0, 1, 2, 3, 4]} />
      <circle cx={q(LX(2))} cy={y} r={5} fill={CAL.p} />
      <text x={q(LX(2))} y={y + 38} textAnchor="middle" fontSize={14} fontWeight={700} fill={CAL.p}>
        a
      </text>
      {beat >= 0 && (
        <g>
          <line x1={q(LX(2))} y1={y - 44} x2={q(LX(3.2))} y2={y - 44} stroke={CAL.g} strokeWidth={1.6} />
          <circle cx={q(LX(3.2))} cy={y - 44} r={3.5} fill={CAL.g} />
          <text x={q(LX(2.6))} y={y - 52} textAnchor="middle" fontSize={13} fill={CAL.g}>
            |x − a| = distancia
          </text>
          <circle cx={q(LX(3.2))} cy={y} r={4} fill={CAL.g} />
          <text x={q(LX(3.2))} y={y + 38} textAnchor="middle" fontSize={14} fill={CAL.g}>
            x
          </text>
        </g>
      )}
      {beat >= 1 && (
        <g>
          <Intervalo y={y - 90} a={0.8} b={3.2} color={CAL.ok} label="(a − r; a + r)" />
          <text x={q(LX(0.8))} y={y - 66} textAnchor="middle" fontSize={12} fill={CAL.ok}>
            a − r
          </text>
          <text x={q(LX(3.2))} y={y - 66} textAnchor="middle" fontSize={12} fill={CAL.ok}>
            a + r
          </text>
          <Lectura x={110} y={238} w={260} lines={["|x − a| < r  ⟺  a − r < x < a + r", "los puntos a menos de r de a"]} tone="ok" />
        </g>
      )}
    </svg>
  );
}

function PuntosFigure({ beat }: { beat: number }) {
  const y = 150;
  const X = (v: number) => 50 + v * 380;
  const pts = Array.from({ length: 30 }, (_, k) => 1 / (k + 1));
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="El conjunto B = {1/n} se acumula en 0">
      <line x1={30} y1={y} x2={455} y2={y} stroke={CAL.axis} strokeWidth={1.5} />
      {[0, 0.5, 1].map((v) => (
        <text key={v} x={X(v)} y={y + 24} textAnchor="middle" fontSize={12} fill={CAL.muted}>
          {n(v)}
        </text>
      ))}
      {pts.map((p, k) => (
        <circle key={k} cx={q(X(p))} cy={y} r={k < 6 ? 4.5 : 3} fill={CAL.f} />
      ))}
      <text x={X(1)} y={y - 16} textAnchor="middle" fontSize={13} fill={CAL.f}>
        1
      </text>
      <text x={X(0.5)} y={y - 16} textAnchor="middle" fontSize={13} fill={CAL.f}>
        1/2
      </text>
      <text x={X(1 / 3)} y={y - 16} textAnchor="middle" fontSize={13} fill={CAL.f}>
        1/3
      </text>
      {beat >= 1 && (
        <g>
          <circle cx={X(0.5)} cy={y} r={20} fill="none" stroke={CAL.bad} strokeWidth={1.6} strokeDasharray="4 3" />
          <text x={X(0.5)} y={y + 52} textAnchor="middle" fontSize={12} fill={CAL.bad}>
            ningún entorno de 1/2 cabe en B
          </text>
        </g>
      )}
      {beat >= 2 && (
        <g>
          <circle cx={X(0)} cy={y} r={5} fill="#fffef7" stroke={CAL.ok} strokeWidth={2} />
          <circle cx={X(0)} cy={y} r={26} fill="none" stroke={CAL.ok} strokeWidth={1.6} strokeDasharray="4 3" />
          <text x={X(0) + 6} y={y - 36} fontSize={12} fill={CAL.ok}>
            todo entorno de 0 tiene puntos de B
          </text>
          <Lectura
            x={90}
            y={220}
            w={300}
            lines={["interiores: ninguno", "acumulación: solo 0", "adherentes: B ∪ {0}"]}
            tone="ok"
          />
        </g>
      )}
    </svg>
  );
}

function InduccionFigure({ beat }: { beat: number }) {
  const steps = 5;
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Escalera de la inducción: el primer peldaño y el paso de n a n + 1">
      {Array.from({ length: steps }, (_, k) => {
        const x = 50 + k * 78;
        const y = 250 - k * 44;
        const on = beat >= 1 || k === 0;
        return (
          <g key={k}>
            <rect x={x} y={y} width={78} height={14} rx={3} fill={on ? CAL.okTint : "#f1f5f9"} stroke={on ? CAL.ok : CAL.cardBorder} strokeWidth={1.5} />
            <text x={x + 39} y={y - 8} textAnchor="middle" fontSize={13} fontWeight={600} fill={on ? CAL.ok : CAL.muted}>
              {k === steps - 1 ? "…" : k === 0 ? "n = 1" : `n = ${k + 1}`}
            </text>
          </g>
        );
      })}
      <Lectura x={250} y={250} w={200} lines={["1) se cumple para n = 1"]} tone="ok" />
      {beat >= 1 && (
        <g>
          <path d="M175,200 q22,-30 50,-30" fill="none" stroke={CAL.p} strokeWidth={2} />
          <polygon points="225,170 215,165 216,176" fill={CAL.p} />
          <text x={140} y={150} fontSize={13} fill={CAL.p}>
            si vale para n…
          </text>
          <text x={240} y={130} fontSize={13} fill={CAL.p}>
            …vale para n + 1
          </text>
          <Lectura x={250} y={278} w={200} lines={["2) n ⟹ n + 1: valen todos"]} tone="p" />
        </g>
      )}
    </svg>
  );
}

function RetoFigure({ r, solved, onChange }: { r: number; solved: boolean; onChange: (r: number) => void }) {
  const y = 160;
  const fuera = r > 1 + 1e-9;
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: entorno de 2 dentro de (1; 4)" data-notebook-interactive="true">
      <RectaReal y={y} marks={[0, 1, 2, 3, 4]} />
      <Intervalo y={y - 70} a={1} b={4} color={CAL.f} label="(1; 4)" />
      <Intervalo y={y - 20} a={2 - r} b={2 + r} color={solved ? CAL.ok : fuera ? CAL.bad : CAL.p} />
      <circle cx={q(LX(2))} cy={y} r={5} fill={CAL.p} />
      <Lectura
        x={120}
        y={222}
        w={240}
        lines={[`r = ${n(r, 1)}`, `entorno (${n(2 - r, 1)}; ${n(2 + r, 1)})`]}
        tone={solved ? "ok" : fuera ? "bad" : "neutral"}
      />
      <DraggablePoint
        x={q(LX(2 + r))}
        y={y - 20}
        label={`Extremo derecho del entorno: r = ${n(r, 1)}`}
        step={LX(L1.step) - LX(0)}
        onMove={(mx) => {
          const raw = (mx - 40) / 400 * 6 - 1 - 2;
          const next = Number(Math.min(L1.rMax, Math.max(L1.rMin, Math.round(raw / L1.step) * L1.step)).toFixed(2));
          if (next !== r) onChange(next);
        }}
      />
    </svg>
  );
}

export default function L01Numeros() {
  const [state, setState] = useNotebookState("cal1-01", INITIAL, validate);
  const result = state.checked ? checkL1(state.r) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "Valor absoluto y entornos", beats: 2, tutor: { doubts: L01_DOUBTS[0] } },
    { title: "Puntos interiores, adherentes y de acumulación", beats: 3, tutor: { doubts: L01_DOUBTS[1] } },
    { title: "Demostrar por inducción", beats: 2, tutor: { doubts: L01_DOUBTS[2] } },
    { title: "Cómo se calcula: desigualdades con valor absoluto", tutor: { doubts: L01_DOUBTS[3] } },
    { title: "Reto: el entorno más grande", done: solved, tutor: { doubts: L01_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="cal1-01" title="Números reales, entornos e inducción" level={LEVEL} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; distancias en la recta">Valor absoluto y entornos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El valor absoluto quita el signo: <M tex={String.raw`|x| = x`} /> si <M tex="x \ge 0" /> y <M tex="|x| = -x" /> si <M tex="x < 0" />. Lo útil es leerlo como una <strong>distancia</strong>: <M tex="|x - a|" /> es lo que separa x de a.</p>
                    <Formula tex={String.raw`|x + y| \le |x| + |y|`} />
                    <p className="nb-caption">Desigualdad triangular: la que más se usa al acotar.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El <strong>entorno</strong> de centro a y radio r &gt; 0 son los puntos a menos de r de a. Es un intervalo abierto:</p>
                    <Formula tex={String.raw`|x - a| < r \iff a - r < x < a + r`} />
                    <Note tone="blue">Los límites y la continuidad se escriben con entornos: «cerca de a» quiere decir «dentro de un entorno de a».</Note>
                  </Reveal>
                </div>
                <div>
                  <EntornoFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; dónde está cada punto respecto a un conjunto">Puntos interiores, adherentes y de acumulación</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Con un conjunto A y un punto x₀ se mira qué hay en los entornos de x₀:</p>
                    <ul>
                      <li><strong>Interior:</strong> algún entorno cabe entero en A.</li>
                      <li><strong>Adherente:</strong> todo entorno toca A.</li>
                      <li><strong>De acumulación:</strong> todo entorno tiene puntos de A distintos de x₀.</li>
                    </ul>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En <M tex={String.raw`B = \{1, \tfrac12, \tfrac13, \dots\}`} /> no hay interiores: alrededor de cada 1/n hay huecos.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Los puntos se apiñan en 0, que no es de B: 0 es de acumulación. Un conjunto es <strong>abierto</strong> si todos sus puntos son interiores, y <strong>cerrado</strong> si contiene todos sus adherentes. B no es ni una cosa ni otra.</p>
                  </Reveal>
                </div>
                <div>
                  <PuntosFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; probar algo para todos los naturales">Demostrar por inducción</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Para probar una propiedad P(n) para todo <M tex={String.raw`n \in \mathbb{N}`} /> bastan dos pasos. Primero, el <strong>caso base</strong>: se comprueba P(1).</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Después, el <strong>paso de inducción</strong>: se supone P(n) (hipótesis de inducción) y con ella se demuestra P(n + 1).</p>
                    <Formula tex={String.raw`P(1)\ \text{y}\ \big(P(n) \Rightarrow P(n+1)\big) \;\Rightarrow\; P(n)\ \ \forall n`} />
                    <Note tone="red">El paso de inducción tiene que usar la hipótesis. Si no la usas, no estás demostrando por inducción.</Note>
                  </Reveal>
                </div>
                <div>
                  <InduccionFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: desigualdades con valor absoluto</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Se pide el conjunto de los x que cumplen una desigualdad con valor absoluto, escrito como intervalo o unión de intervalos.</p>
                  <p className="nb-caption">Los ejercicios con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="cal1-01-calculo"
                  steps={[
                    { tex: String.raw`|p\,x - c| < r`, reason: "Partimos de una expresión con un valor absoluto menor que r > 0." },
                    { tex: String.raw`-r < p\,x - c < r`, reason: "«Menor que r» en valor absoluto es estar entre −r y r: se quita el valor absoluto." },
                    { tex: String.raw`c - r < p\,x < c + r`, reason: "Se suma c a las tres partes." },
                    { tex: String.raw`\tfrac{c - r}{p} < x < \tfrac{c + r}{p}\quad (p > 0)`, reason: "Se divide entre p. Si p fuera negativo, las desigualdades cambiarían de sentido." },
                    { tex: String.raw`|p\,x - c| > r \iff p\,x - c < -r\ \ \text{o}\ \ p\,x - c > r`, reason: "Con «mayor que» salen dos trozos: la solución es una unión de dos intervalos." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: el entorno más grande</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Haz el entorno de centro 2 lo más grande posible sin que se salga del intervalo (1; 4).</p>
                <p className="nb-caption">Arrastra el extremo derecho del entorno: el radio r cambia a los dos lados a la vez.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <RetoFigure r={state.r} solved={solved} onChange={(r) => setState({ r, checked: false })} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
