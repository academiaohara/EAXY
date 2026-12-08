"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { checkSumaInfinita, es, partial35 } from "./sucesiones";

export { checkSumaInfinita };

type State = { s: number; checked: boolean };
const INITIAL: State = { s: 5, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { s: Math.round(num(s.s, 5, 0, 10) * 2) / 2, checked: s.checked === true };
};

const LX0 = 40,
  U = 40,
  LY = 210;
const lx = (v: number) => LX0 + v * U;

/** Recta de 0 a 10 con los saltos de las sumas parciales. */
function Jumps({ partials, color, max = 10 }: { partials: number[]; color: string; max?: number }) {
  const u = (10 * U) / max;
  const lx = (v: number) => LX0 + v * u;
  return (
    <g pointerEvents="none">
      <line x1={LX0 - 10} x2={lx(max) + 10} y1={LY} y2={LY} stroke={C.ink} strokeWidth={1.4} />
      {Array.from({ length: max + 1 }, (_, k) => (
        <g key={k}>
          <line x1={lx(k)} x2={lx(k)} y1={LY - 5} y2={LY + 5} stroke={C.ink} />
          <text x={lx(k)} y={LY + 20} textAnchor="middle" fontSize={11} fill={C.muted}>
            {k}
          </text>
        </g>
      ))}
      {partials.map((p, i) => {
        const from = i === 0 ? 0 : partials[i - 1]!;
        const w = lx(p) - lx(from);
        return (
          <g key={i}>
            <path d={`M${lx(from)},${LY} q${w / 2},${-Math.max(8, 80 - i * 14)} ${w},0`} fill="none" stroke={color} strokeWidth={1.8} strokeOpacity={Math.max(0.35, 1 - i * 0.1)} />
            <circle cx={lx(p)} cy={LY} r={3.5} fill={color} />
          </g>
        );
      })}
    </g>
  );
}

export default function S35SumaInfinita() {
  const [state, setState] = useNotebookState("n1b-35", INITIAL, validate);
  const result = state.checked ? checkSumaInfinita(state.s) : null;
  const solved = result?.ok === true;
  const partials = Array.from({ length: 9 }, (_, i) => partial35(i + 1));

  const pages: NotebookPage[] = [
    {
      title: "¿Puede una suma infinita ser finita?",
      beats: 3,
      tutor: {
        say: ["Si cada término es una fracción fija del anterior, cada vez se suma menos y las sumas se acercan a un número."],
        doubts: [{ id: "paradoja", label: "¿No es infinito sumar infinitas cosas?", message: "Solo si los términos no se hacen pequeños lo bastante deprisa." }],
      },
    },
    {
      title: "La fórmula de la suma",
      beats: 3,
      tutor: {
        say: ["Para una progresión geométrica con |r| < 1, la suma de todos sus términos es a₁ / (1 − r)."],
        doubts: [{ id: "de-donde", label: "¿De dónde sale?", message: "De Sₙ = a₁(1 − rⁿ)/(1 − r): si |r| < 1, rⁿ se va a 0." }],
      },
    },
    {
      title: "Cuándo no hay suma",
      beats: 3,
      tutor: {
        say: ["Si |r| ≥ 1, los términos no se hacen pequeños y la suma no se acerca a ningún número."],
        doubts: [{ id: "negativa", label: "¿Y si r es negativa?", message: "Con −1 < r < 0 también hay suma: los términos alternan de signo y se compensan." }],
      },
    },
    {
      title: "Reto: 6 + 2 + 2/3 + …",
      done: solved,
      tutor: {
        say: ["Los arcos son las sumas parciales de 6 + 2 + 2/3 + … Arrastra el marcador hasta el número al que se acercan."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "a₁ = 6 y r = 1/3: la suma es a₁ / (1 − r)." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n1b-35" title="Suma de infinitos términos" level="1.º de Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · mitades">¿Puede una suma infinita ser finita?</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">1/2 + 1/4 + 1/8 + 1/16 + …</p>
                  <Reveal at={0} beat={beat}>
                    <p>Cada término es la mitad del anterior.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Los trozos rellenan un cuadrado de área 1 sin desbordarlo.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="\tfrac{1}{2} + \tfrac{1}{4} + \tfrac{1}{8} + \cdots = 1" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Un cuadrado relleno con mitades sucesivas">
                    <rect x={140} y={40} width={240} height={240} fill="none" stroke={C.ink} strokeWidth={2} />
                    {(() => {
                      const out = [];
                      let x = 140,
                        y = 40,
                        w = 240,
                        hgt = 240;
                      for (let k = 0; k < (beat >= 1 ? 8 : 3); k++) {
                        const vertical = k % 2 === 0;
                        const piece = vertical ? { x, y, w: w / 2, h: hgt } : { x, y, w, h: hgt / 2 };
                        out.push(<rect key={k} x={piece.x} y={piece.y} width={piece.w} height={piece.h} fill={k % 2 ? `${C.curve}44` : `${C.point}44`} stroke="#fff" />);
                        if (vertical) {
                          x += w / 2;
                          w /= 2;
                        } else {
                          y += hgt / 2;
                          hgt /= 2;
                        }
                      }
                      return out;
                    })()}
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · fórmula">La fórmula de la suma</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="S = \dfrac{a_1}{1 - r}, \quad |r| < 1" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>6 + 3 + 1,5 + 0,75 + …: a₁ = 6, r = 1/2.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="S = \dfrac{6}{1 - \tfrac{1}{2}} = 12" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Sumas parciales que se acercan a 12">
                    <Jumps partials={Array.from({ length: beat >= 1 ? 8 : 2 }, (_, i) => 12 * (1 - 0.5 ** (i + 1)))} color={C.curve} max={12} />
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · sin suma">Cuándo no hay suma</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>1 + 2 + 4 + 8 + …: r = 2, crece sin parar.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>1 − 1 + 1 − 1 + …: r = −1, las sumas saltan entre 1 y 0.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Solo hay suma si |r| &lt; 1.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Sumas parciales que no se estabilizan">
                    <Jumps partials={beat >= 1 ? [1, 0, 1, 0, 1, 0] : [1, 3, 7]} color={C.secant} />
                  </svg>
                </div>
              </div>
            </>
          );

        const ink = solved ? C.tangent : C.point;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">6 + 2 + 2/3 + …</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Cada arco suma un término más. Arrastra el <strong>marcador</strong> (de 0,5 en 0,5) hasta el número al que se acercan las sumas.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: suma infinita" data-notebook-interactive="true">
                  <Jumps partials={partials} color={C.curve} />
                  <g pointerEvents="none">
                    <line x1={lx(state.s)} x2={lx(state.s)} y1={LY - 110} y2={LY + 30} stroke={ink} strokeWidth={2.4} />
                    <text x={lx(state.s)} y={LY - 116} textAnchor="middle" fontSize={13} fontWeight={700} fill={ink}>
                      {es(state.s)}
                    </text>
                  </g>
                  <DraggablePoint
                    x={lx(state.s)}
                    y={LY + 40}
                    label="Marcador de la suma"
                    color={ink}
                    step={U / 2}
                    onMove={(mx) => setState(() => ({ s: Math.max(0, Math.min(10, Math.round(((mx - LX0) / U) * 2) / 2)), checked: false }))}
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
