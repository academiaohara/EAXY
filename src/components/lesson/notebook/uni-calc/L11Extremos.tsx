"use client";

import { Notebook, Reveal, CheckButton, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { CAL, LEVEL, Lectura, n, q } from "./dibujo";
import { BandaX, Curva, Grafica, Punto, Recta, Rotulo } from "./grafica";
import { L11_DOUBTS } from "./tema1-dudas";
import { L11, alturaViga, bOptimo, checkL11, resistencia } from "./tema1";

/** Cálculo · Tema 1 · 11. Monotonía, extremos relativos y absolutos, y optimización. */

type State = { b: number; checked: boolean };
const INITIAL: State = { b: L11.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const b = typeof s.b === "number" && s.b >= L11.bMin && s.b <= L11.bMax ? s.b : L11.initial;
  return { b, checked: s.checked === true };
};

const f = (x: number) => (x * x * x) / 3 - x;

function MonotoniaFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Donde f′ es positiva f crece; donde es negativa, decrece" vista={{ xMin: -2.6, xMax: 2.6, yMin: -2, yMax: 2 }}>
      {(e) => (
        <>
          {beat >= 1 && (
            <>
              <BandaX e={e} x0={-2.6} x1={-1} color={CAL.ok} opacity={0.1} />
              <BandaX e={e} x0={-1} x1={1} color={CAL.bad} opacity={0.1} />
              <BandaX e={e} x0={1} x1={2.6} color={CAL.ok} opacity={0.1} />
              <Curva e={e} f={(x) => x * x - 1} color={CAL.g} dashed width={1.8} />
              <Rotulo e={e} x={2.1} y={1.9} dy={10} color={CAL.g} anchor="end">
                f′(x) = x² − 1
              </Rotulo>
            </>
          )}
          <Curva e={e} f={f} />
          <Rotulo e={e} x={-2.4} y={-1.5} color={CAL.f} anchor="start">
            f(x) = x³/3 − x
          </Rotulo>
        </>
      )}
    </Grafica>
  );
}

function CriteriosFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Extremos relativos: tangente horizontal y cambio de signo de f′" vista={{ xMin: -2.6, xMax: 2.6, yMin: -1.6, yMax: 1.6 }}>
      {(e) => (
        <>
          <Curva e={e} f={f} />
          {beat >= 0 && (
            <>
              <Recta e={e} x0={-1} y0={f(-1)} m={0} color={CAL.ok} dashed />
              <Recta e={e} x0={1} y0={f(1)} m={0} color={CAL.ok} dashed />
            </>
          )}
          {beat >= 1 && (
            <>
              <Rotulo e={e} x={-1.6} y={f(-1)} dy={-8} color={CAL.ok} bold>
                + | −
              </Rotulo>
              <Rotulo e={e} x={1.6} y={f(1)} dy={18} color={CAL.bad} bold>
                − | +
              </Rotulo>
            </>
          )}
          <Punto e={e} x={-1} y={f(-1)} color={CAL.ok} r={5.5} />
          <Punto e={e} x={1} y={f(1)} color={CAL.bad} r={5.5} />
          {beat >= 2 && (
            <>
              <Rotulo e={e} x={-1} y={f(-1)} dy={-26} color={CAL.ok}>
                máximo: f″(−1) = −2 &lt; 0
              </Rotulo>
              <Rotulo e={e} x={1} y={f(1)} dy={34} color={CAL.bad}>
                mínimo: f″(1) = 2 &gt; 0
              </Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

function AbsolutosFigure({ beat }: { beat: number }) {
  const a = -1.5;
  const b = 2.2;
  return (
    <Grafica label="Extremos absolutos en un intervalo cerrado" vista={{ xMin: -2.6, xMax: 2.6, yMin: -1.6, yMax: 2.4 }} xMarcas={[{ v: a, label: "a" }, { v: b, label: "b" }]}>
      {(e) => (
        <>
          <Curva e={e} f={f} color={CAL.muted} dashed width={1.2} />
          <Curva e={e} f={f} from={a} to={b} />
          {[a, -1, 1, b].map((x) => (
            <Punto key={x} e={e} x={x} y={f(x)} color={CAL.p} r={4} />
          ))}
          {beat >= 1 && (
            <>
              <Punto e={e} x={b} y={f(b)} color={CAL.ok} r={6} />
              <Rotulo e={e} x={b} y={f(b)} dx={-8} dy={-10} color={CAL.ok} anchor="end" bold>
                máximo absoluto (extremo b)
              </Rotulo>
              <Punto e={e} x={1} y={f(1)} color={CAL.bad} r={6} />
              <Rotulo e={e} x={1} y={f(1)} dy={22} color={CAL.bad} bold>
                mínimo absoluto
              </Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

/** Sección del tronco con la viga: círculo de 16 cm y rectángulo inscrito de base b. */
function VigaFigure({ b, solved, onChange }: { b: number; solved: boolean; onChange: (b: number) => void }) {
  const cx = 130;
  const cy = 160;
  const s = 7.4; // px por cm
  const R = (L11.d / 2) * s;
  const h = alturaViga(b);
  const w = b * s;
  const hh = h * s;
  const best = resistencia(bOptimo);
  const rel = resistencia(b) / best;
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: viga de máxima resistencia cortada de un tronco" data-notebook-interactive="true">
      <defs>
        <radialGradient id="cal-madera" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#f6e3c3" />
          <stop offset="100%" stopColor="#dcb98a" />
        </radialGradient>
      </defs>
      <circle cx={cx} cy={cy} r={R + 7} fill="#8a5a33" />
      <circle cx={cx} cy={cy} r={R} fill="url(#cal-madera)" stroke="#9c6b3f" strokeWidth={1.4} />
      {[0.25, 0.45, 0.65, 0.85].map((k) => (
        <circle key={k} cx={cx} cy={cy} r={R * k} fill="none" stroke="#b98a5a" strokeOpacity={0.45} strokeWidth={1} />
      ))}
      <rect
        x={q(cx - w / 2)}
        y={q(cy - hh / 2)}
        width={q(w)}
        height={q(hh)}
        fill={solved ? CAL.okTint : "#fff7ea"}
        fillOpacity={0.85}
        stroke={solved ? CAL.ok : CAL.p}
        strokeWidth={2.4}
      />
      <line x1={q(cx - w / 2)} y1={q(cy + hh / 2)} x2={q(cx + w / 2)} y2={q(cy - hh / 2)} stroke={CAL.muted} strokeDasharray="5 4" />
      <text x={cx} y={q(cy + hh / 2 + 18)} textAnchor="middle" fontSize={13} fontWeight={700} fill={CAL.p}>
        {`b = ${n(b, 1)}`}
      </text>
      <text x={q(cx - w / 2 - 8)} y={cy + 4} textAnchor="end" fontSize={13} fontWeight={700} fill={CAL.p}>
        {`h ≈ ${n(h, 1)}`}
      </text>
      <text x={cx + 8} y={cy - 6} fontSize={12} fill={CAL.muted}>
        16
      </text>
      <Lectura x={270} y={196} w={192} lines={["b² + h² = 16²", `resistencia ${Math.round(rel * 100)} % de la máxima`]} tone={solved ? "ok" : "neutral"} />
      {/* Curva R(b) pequeña */}
      <g>
        <line x1={278} y1={170} x2={462} y2={170} stroke={CAL.axis} strokeWidth={1.2} />
        <line x1={278} y1={170} x2={278} y2={26} stroke={CAL.axis} strokeWidth={1.2} />
        <text x={462} y={186} textAnchor="end" fontSize={12} fontStyle="italic" fill={CAL.axis}>
          b
        </text>
        <text x={284} y={34} fontSize={12} fontStyle="italic" fill={CAL.axis}>
          R(b)
        </text>
        <path
          d={Array.from({ length: 61 }, (_, i) => {
            const x = (i / 60) * 16;
            return `${i ? "L" : "M"}${q(278 + (x / 16) * 184)},${q(170 - (resistencia(x) / best) * 130)}`;
          }).join(" ")}
          fill="none"
          stroke={CAL.f}
          strokeWidth={2.2}
        />
        <circle cx={q(278 + (b / 16) * 184)} cy={q(170 - rel * 130)} r={5} fill={solved ? CAL.ok : CAL.p} />
      </g>
      <DraggablePoint
        x={q(cx + w / 2)}
        y={q(cy - hh / 2)}
        label={`Esquina de la viga: base b = ${n(b, 1)} cm`}
        color={solved ? CAL.ok : CAL.p}
        step={(L11.step * s) / 2}
        onMove={(mx) => {
          const raw = (2 * (mx - cx)) / s;
          const next = Number(Math.min(L11.bMax, Math.max(L11.bMin, Math.round(raw / L11.step) * L11.step)).toFixed(2));
          if (next !== b) onChange(next);
        }}
      />
    </svg>
  );
}

export default function L11Extremos() {
  const [state, setState] = useNotebookState("cal1-11", INITIAL, validate);
  const result = state.checked ? checkL11(state.b) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "Crecimiento y signo de la derivada", beats: 2, tutor: { doubts: L11_DOUBTS[0] } },
    { title: "Máximos y mínimos relativos", beats: 3, tutor: { doubts: L11_DOUBTS[1] } },
    { title: "Extremos absolutos en un intervalo", beats: 2, tutor: { doubts: L11_DOUBTS[2] } },
    { title: "Cómo se calcula: un problema de optimización", tutor: { doubts: L11_DOUBTS[3] } },
    { title: "Reto: la viga más resistente", done: solved, tutor: { doubts: L11_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="cal1-11" title="Monotonía, extremos y optimización" level={LEVEL} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; la derivada dice hacia dónde va la función">Crecimiento y signo de la derivada</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En un intervalo donde f es derivable:</p>
                    <Formula tex={String.raw`f' > 0 \Rightarrow f\ \text{estrictamente creciente};\quad f' < 0 \Rightarrow f\ \text{estrictamente decreciente}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Para estudiar la monotonía se buscan los <strong>puntos críticos</strong> (donde f′ = 0 o no existe), se trocea el dominio con ellos y se mira el signo de f′ en cada trozo.</p>
                    <Note tone="blue">Si f′ = 0 en todo un intervalo, f es constante ahí. Por eso dos funciones con la misma derivada se diferencian en una constante.</Note>
                  </Reveal>
                </div>
                <div>
                  <MonotoniaFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; dónde la función da la vuelta">Máximos y mínimos relativos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si f es derivable en un extremo relativo x₀, ahí la tangente es horizontal: <M tex="f'(x_0) = 0" />. Al revés no vale: x³ tiene f′(0) = 0 y no tiene extremo.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Criterio de la primera derivada:</strong> si f′ pasa de + a −, máximo; de − a +, mínimo.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p><strong>Criterio de la segunda derivada:</strong> con f′(x₀) = 0, si <M tex="f''(x_0) < 0" /> es máximo y si <M tex="f''(x_0) > 0" />, mínimo. Si f″(x₀) = 0, no decide.</p>
                  </Reveal>
                </div>
                <div>
                  <CriteriosFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; el mayor y el menor valor de todos">Extremos absolutos en un intervalo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En [a; b] con f continua, Weierstrass asegura máximo y mínimo absolutos. Los candidatos son pocos: los puntos críticos de dentro y los dos extremos a y b.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Se evalúa f en todos ellos y se comparan. El máximo absoluto puede estar en un extremo del intervalo, donde f′ no tiene por qué anularse.</p>
                    <Note tone="red">No basta con los puntos donde f′ = 0: hay que añadir a, b y los puntos donde f no es derivable.</Note>
                  </Reveal>
                </div>
                <div>
                  <AbsolutosFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: un problema de optimización</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Un enunciado con algo que maximizar o minimizar (un área, un coste, un ingreso) y una condición que liga las variables.</p>
                  <p className="nb-caption">Los ejercicios con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="cal1-11-calculo"
                  steps={[
                    { tex: String.raw`F(x,\,y)`, reason: "Escribimos la magnitud que se optimiza con las variables que haga falta." },
                    { tex: String.raw`g(x,\,y) = 0 \Rightarrow y = y(x)`, reason: "Con la condición del enunciado despejamos una variable." },
                    { tex: String.raw`F(x) = F\big(x,\,y(x)\big),\ x \in [a;\,b]`, reason: "Queda una función de una variable, con su dominio con sentido físico." },
                    { tex: String.raw`F'(x) = 0`, reason: "Buscamos los puntos críticos." },
                    { tex: String.raw`F''(x^*) < 0\ \ \text{o comparar con } F(a),\ F(b)`, reason: "Comprobamos que es el máximo (o el mínimo) que se pide." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: la viga más resistente</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">De un tronco de 16 cm de diámetro se corta una viga rectangular. Su resistencia es proporcional a la base por el cubo de la altura, <M tex="b\,h^3" />. Corta la más resistente.</p>
                <p className="nb-caption">Arrastra la esquina de la viga por el borde del tronco. A la derecha, la resistencia según la base.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <VigaFigure b={state.b} solved={solved} onChange={(b) => setState({ b, checked: false })} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

