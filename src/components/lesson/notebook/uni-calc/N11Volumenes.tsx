"use client";

import { useId } from "react";
import { Notebook, Reveal, CheckButton, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { CAL, LEVEL_2, Lectura, n, q } from "./dibujo";
import { ArrastreY, Curva, Grafica, type Ejes, type Fn } from "./grafica";
import { N11_DOUBTS } from "./tema2-dudas";
import { M11, checkM11, volumenM11 } from "./tema2";

/** Cálculo · Tema 2 · 11. Volúmenes de sólidos de revolución: discos (eje OX) y tubos (eje OY). */

type State = { r: number; checked: boolean };
const INITIAL: State = { r: M11.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const r = typeof s.r === "number" && s.r >= M11.rMin && s.r <= M11.rMax ? s.r : M11.initial;
  return { r, checked: s.checked === true };
};

/**
 * Sólido de revolución alrededor de OX en perspectiva suave: perfil arriba y abajo, cuerpo con degradado y elipses de
 * algunas secciones (los discos). `discos` marca cuántos discos se ven.
 */
function Solido({ e, f, a, b, discos = 0, color = CAL.f }: { e: Ejes; f: Fn; a: number; b: number; discos?: number; color?: string }) {
  const grad = useId().replace(/:/g, "");
  const xs = Array.from({ length: 61 }, (_, i) => a + (i / 60) * (b - a));
  const top = xs.map((x) => `${q(e.X(x))},${q(e.Y(f(x)))}`);
  const bottom = [...xs].reverse().map((x) => `${q(e.X(x))},${q(e.Y(-f(x)))}`);
  const rx = (x: number) => q(Math.max(2, (e.Y(0) - e.Y(f(x))) * 0.28));
  const ry = (x: number) => q(e.Y(0) - e.Y(f(x)));
  const step = discos > 0 ? (b - a) / discos : 0;
  return (
    <g>
      <defs>
        <linearGradient id={grad} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={color} stopOpacity={0.08} />
          <stop offset="0.35" stopColor={color} stopOpacity={0.3} />
          <stop offset="1" stopColor={color} stopOpacity={0.12} />
        </linearGradient>
      </defs>
      <polygon points={[...top, ...bottom].join(" ")} fill={`url(#${grad})`} stroke={color} strokeWidth={2.2} />
      {Array.from({ length: discos }, (_, i) => a + (i + 0.5) * step).map((x) => (
        <ellipse key={x} cx={q(e.X(x))} cy={q(e.Y(0))} rx={rx(x)} ry={ry(x)} fill={CAL.gTint} fillOpacity={0.6} stroke={CAL.g} strokeWidth={1.3} />
      ))}
      <ellipse cx={q(e.X(b))} cy={q(e.Y(0))} rx={rx(b)} ry={ry(b)} fill={color} fillOpacity={0.12} stroke={color} strokeWidth={2} />
    </g>
  );
}

const VISTA = { xMin: -0.6, xMax: 5, yMin: -4.4, yMax: 4.4 };

function DiscosFigure({ beat }: { beat: number }) {
  const f = (x: number) => 0.8 + Math.sqrt(x) * 0.9;
  return (
    <Grafica label="Sólido al girar la gráfica alrededor del eje OX, cortado en discos" vista={VISTA} sinCuadricula>
      {(e) => (
        <>
          <Solido e={e} f={f} a={0.2} b={4} discos={beat >= 1 ? 6 : 0} />
          <Curva e={e} f={f} from={0.2} to={4} width={3} />
        </>
      )}
    </Grafica>
  );
}

function TubosFigure({ beat }: { beat: number }) {
  const f = (x: number) => 3 - 0.18 * x * x;
  return (
    <Grafica label="Giro alrededor del eje OY: cada franja vertical da un tubo de radio x y altura f(x)" vista={{ xMin: -4.6, xMax: 4.6, yMin: -0.6, yMax: 3.8 }} sinCuadricula>
      {(e) => (
        <>
          <Curva e={e} f={f} from={-3.5} to={3.5} color={CAL.muted} width={1.6} dashed />
          <Curva e={e} f={f} from={0} to={3.5} />
          {beat >= 1 &&
            [1.2, 2.4].map((x) => (
              <g key={x}>
                <rect x={q(e.X(-x - 0.15))} y={q(e.Y(f(x)))} width={q(e.X(x + 0.15) - e.X(-x - 0.15))} height={q(e.Y(0) - e.Y(f(x)))} fill={CAL.g} fillOpacity={0.08} stroke={CAL.g} strokeWidth={1.2} />
                <ellipse cx={q(e.X(0))} cy={q(e.Y(f(x)))} rx={q(e.X(x) - e.X(0))} ry={12} fill="none" stroke={CAL.g} strokeWidth={1.3} />
                <ellipse cx={q(e.X(0))} cy={q(e.Y(0))} rx={q(e.X(x) - e.X(0))} ry={12} fill="none" stroke={CAL.g} strokeWidth={1.3} strokeDasharray="4 3" />
              </g>
            ))}
        </>
      )}
    </Grafica>
  );
}

function ConoFigure({ beat }: { beat: number }) {
  const f = (x: number) => (beat >= 1 ? 2.5 : 1.6) * (x / 4);
  return (
    <Grafica label="Un cono es el sólido que sale al girar una recta que pasa por el origen" vista={VISTA} sinCuadricula>
      {(e) => (
        <>
          <Solido e={e} f={f} a={0} b={4} discos={4} />
          <Curva e={e} f={f} from={0} to={4} width={3} />
        </>
      )}
    </Grafica>
  );
}

function RetoFigure({ r, solved, onChange }: { r: number; solved: boolean; onChange: (r: number) => void }) {
  const f = (x: number) => (r * x) / M11.h;
  const V = volumenM11(r);
  return (
    <Grafica
      label="Reto: radio del cono que da un volumen de 12π"
      vista={VISTA}
      xMarcas={[{ v: 4, label: "4" }]}
      yMarcas={[{ v: 1, label: "1" }, { v: 2, label: "2" }, { v: 3, label: "3" }, { v: 4, label: "4" }]}
      interactive
      overlay={() => <Lectura x={56} y={20} w={170} lines={[`r = ${n(r)}`, `V = ${n(V / Math.PI, 3)} π`, "objetivo: 12 π"]} tone={solved ? "ok" : "neutral"} align="start" />}
    >
      {(e) => (
        <>
          <Solido e={e} f={f} a={0} b={M11.h} color={solved ? CAL.ok : CAL.f} />
          <Curva e={e} f={f} from={0} to={M11.h} width={3} color={solved ? CAL.ok : CAL.f} />
          <ArrastreY e={e} x={M11.h} y={r} label={`Radio de la base del cono: ${n(r)}`} min={M11.rMin} max={M11.rMax} paso={M11.step} color={solved ? CAL.ok : CAL.p} onChange={onChange} />
        </>
      )}
    </Grafica>
  );
}

export default function N11Volumenes() {
  const [state, setState] = useNotebookState("cal2-11", INITIAL, validate);
  const result = state.checked ? checkM11(state.r) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "Giro alrededor de OX: discos", beats: 2, tutor: { doubts: N11_DOUBTS[0] } },
    { title: "Giro alrededor de OY: tubos", beats: 2, tutor: { doubts: N11_DOUBTS[1] } },
    { title: "El volumen del cono", beats: 2, tutor: { doubts: N11_DOUBTS[2] } },
    { title: "Cómo se calcula: un volumen de revolución", tutor: { doubts: N11_DOUBTS[3] } },
    { title: "Reto: el cono de 12π", done: solved, tutor: { doubts: N11_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="cal2-11" title="Volúmenes de revolución" level={LEVEL_2} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; sumar discos">Giro alrededor de OX: discos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Al girar la región bajo f alrededor del eje OX sale un sólido. Cada corte vertical es un disco de radio f(x):</p>
                    <Formula tex={String.raw`dV = \pi\,f(x)^2\,dx`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Sumando los discos de a a b:</p>
                    <Formula tex={String.raw`V = \pi \int_a^b f(x)^2\,dx`} />
                  </Reveal>
                </div>
                <div>
                  <DiscosFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; sumar cáscaras">Giro alrededor de OY: tubos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Al girar alrededor de OY, cada franja vertical en x da un tubo de radio x, altura f(x) y grosor dx:</p>
                    <Formula tex={String.raw`dV = 2\pi\,x\,f(x)\,dx`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex={String.raw`V = 2\pi \int_a^b |x\,f(x)|\,dx`} />
                    <Note tone="blue">También se puede con discos horizontales, despejando x en función de y: V = π ∫ (f⁻¹(y))² dy.</Note>
                  </Reveal>
                </div>
                <div>
                  <TubosFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; una fórmula de siempre">El volumen del cono</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Girando la recta y = r x/h entre 0 y h sale un cono de altura h y radio r:</p>
                    <Formula tex={String.raw`V = \pi \int_0^h \frac{r^2 x^2}{h^2}\,dx = \pi\,\frac{r^2}{h^2}\,\frac{h^3}{3}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex={String.raw`V = \frac{\pi\,r^2\,h}{3}`} />
                    <Note tone="purple">Un tercio del cilindro de la misma base y altura. Con la semicircunferencia sale la esfera, 4πr³/3.</Note>
                  </Reveal>
                </div>
                <div>
                  <ConoFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: un volumen de revolución</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Se pide el volumen del sólido al girar una región alrededor de un eje.</p>
                  <p className="nb-caption">Los ejercicios con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="cal2-11-calculo"
                  steps={[
                    { tex: String.raw`\text{eje OX} \Rightarrow \text{discos};\ \text{eje OY} \Rightarrow \text{tubos}`, reason: "Se elige el método según el eje de giro." },
                    { tex: String.raw`V = \pi \int_a^b f^2\quad \text{o}\quad V = 2\pi \int_a^b x\,f`, reason: "Se escribe la integral con los límites de la región." },
                    { tex: String.raw`V = \pi\,\big[G(x)\big]_a^b`, reason: "Se integra con Barrow; el resultado suele dejarse con π." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: el cono de 12π</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Al girar <M tex={String.raw`y = \frac{r\,x}{4}`} /> entre 0 y 4 alrededor de OX sale un cono. Ajusta r para que el volumen sea 12π.
                </p>
                <p className="nb-caption">Arrastra el extremo de la generatriz, sobre x = 4.</p>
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
