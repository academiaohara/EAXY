"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Toggle, q } from "./dibujo";
import { LEVEL2 } from "./fasores";
import { L21, checkS1, syncSpeed } from "./sincrona";
import { es } from "./transformador";

/** Máquinas Eléctricas · Tema 2 · 1. La máquina síncrona. */

type State = { pairs: number; checked: boolean };
const INITIAL: State = { pairs: 2, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.pairs === "number" && Number.isInteger(s.pairs) && s.pairs >= L21.min && s.pairs <= L21.max;
  return { pairs: ok ? (s.pairs as number) : 2, checked: s.checked === true };
};

/** Rotor de polos salientes visto de frente, con `poles` polos N/S alternos. */
function SalientRotor({ cx, cy, r, poles }: { cx: number; cy: number; r: number; poles: number }) {
  const w = Math.min(28, ((2 * Math.PI * r) / poles) * 0.55);
  return (
    <g>
      <circle cx={cx} cy={cy} r={r + 26} fill="none" stroke={C.muted} strokeWidth={1.2} strokeDasharray="4 4" />
      <circle cx={cx} cy={cy} r={r * 0.55} fill="#dfe5ee" stroke={C.muted} />
      {Array.from({ length: poles }, (_, k) => {
        const a = (360 / poles) * k;
        return (
          <g key={k} transform={`rotate(${q(a)} ${cx} ${cy})`}>
            <rect x={cx - w / 2} y={cy - r} width={w} height={r * 0.45} rx={3} fill={k % 2 ? `${C.curve}55` : `${C.derivative}55`} stroke={k % 2 ? C.curve : C.derivative} />
          </g>
        );
      })}
      <circle cx={cx} cy={cy} r={6} fill={C.ink} />
    </g>
  );
}

/** Rotor cilíndrico de dos polos: ranuras repartidas y dos zonas sin ranurar. */
function CylindricalRotor({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="#dfe5ee" stroke={C.muted} />
      {Array.from({ length: 12 }, (_, k) => {
        const a = -60 + (k % 6) * 24 + (k < 6 ? 0 : 180);
        return (
          <g key={k} transform={`rotate(${a} ${cx} ${cy})`}>
            <rect x={cx - 3} y={cy - r} width={6} height={12} fill={k < 6 ? C.derivative : C.curve} />
          </g>
        );
      })}
      <text x={cx} y={cy - r - 8} textAnchor="middle" fontSize={12} fill={C.derivative}>N</text>
      <text x={cx} y={cy + r + 18} textAnchor="middle" fontSize={12} fill={C.curve}>S</text>
    </g>
  );
}

export default function G01Maquina() {
  const [state, setState] = useNotebookState("me2-01", INITIAL, validate);
  const result = state.checked ? checkS1(state.pairs) : null;
  const solved = result?.ok === true;
  const n = syncSpeed(L21.f, state.pairs);
  const change = (d: number) =>
    setState((s) => ({ pairs: Math.max(L21.min, Math.min(L21.max, s.pairs + d)), checked: false }));

  const pages: NotebookPage[] = [
    { title: "Un rotor que gira con el campo", beats: 2 },
    { title: "Turbo o hidráulico", beats: 2 },
    { title: "Cómo se calcula: polos, velocidad y frecuencia" },
    { title: "Reto: el alternador de una central", done: solved },
  ];

  return (
    <Notebook lessonId="me2-01" title="La máquina síncrona" level={LEVEL2} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · el rotor es un imán que gira">Un rotor que gira con el campo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El rotor lleva un devanado alimentado con corriente continua (la excitación): es un electroimán de p pares de polos. La turbina lo hace girar.</p>
                    <p>Su campo, al girar, induce en el devanado trifásico del estátor una tensión E₀ de frecuencia f.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex={String.raw`n = \frac{60\,f}{p}\ \text{(r/min)}`} />
                    <p>Conectado a la red, gira siempre a esa velocidad: la de sincronismo. Por eso se llama síncrona.</p>
                    <Note tone="blue">E₀ crece con la corriente de excitación: es lo que se regula desde el rotor.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Rotor de cuatro polos dentro del estátor">
                    <circle cx={240} cy={160} r={140} fill="none" stroke={C.ink} strokeWidth={14} opacity={0.15} />
                    <SalientRotor cx={240} cy={160} r={90} poles={4} />
                    {beat >= 1 && <text x={240} y={20} textAnchor="middle" fontSize={13} fill={C.tangent}>4 polos a 50 Hz: 1 500 r/min</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · la turbina decide la forma del rotor">Turbo o hidráulico</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Rotor cilíndrico (turboalternador):</strong> turbinas de vapor o gas, muy rápidas. Dos o cuatro polos, rotor largo y estrecho para aguantar la fuerza centrífuga.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Polos salientes (hidráulico):</strong> turbinas de agua, lentas. Muchos polos, rotor ancho y corto.</p>
                    <Note tone="purple">En los problemas del tema, las dos se modelan igual: E₀ detrás de una reactancia síncrona X<sub>s</sub>.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Rotor cilíndrico de dos polos y rotor de polos salientes">
                    <CylindricalRotor cx={120} cy={150} r={70} />
                    <text x={120} y={290} textAnchor="middle" fontSize={13} fill={C.ink}>cilíndrico · 3 000 r/min</text>
                    {beat >= 1 && <SalientRotor cx={350} cy={150} r={90} poles={16} />}
                    {beat >= 1 && <text x={350} y={290} textAnchor="middle" fontSize={13} fill={C.ink}>16 polos · 375 r/min</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula · fórmula y proceso">Cómo se calcula: polos, velocidad y frecuencia</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos: la velocidad de la turbina o el número de polos, y la frecuencia de la red. Se piden los polos, la velocidad o la frecuencia.</p>
                  <p className="nb-caption">Los problemas con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="me2-01-calculo"
                  steps={[
                    { tex: String.raw`n_s = \frac{60\,f}{p}`, reason: "La velocidad de sincronismo depende de la frecuencia y de los pares de polos p." },
                    { tex: String.raw`p = \frac{60\,f}{n}`, reason: "Con la velocidad de la turbina se sacan los pares de polos; el número de polos es 2p y tiene que salir entero." },
                    { tex: String.raw`f = \frac{p\,n}{60}`, reason: "Aislado de la red, la frecuencia sigue a la velocidad. Conectado a una red, la red impone frecuencia y velocidad." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Reto: el alternador de una central</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una turbina Kaplan gira a 300 r/min. Monta el rotor del alternador para que dé 50 Hz.</p>
                <p className="nb-caption">Pulsa los botones del dibujo para quitar o añadir pares de polos.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: rotor de polos salientes">
                  <SalientRotor cx={200} cy={165} r={105} poles={2 * state.pairs} />
                  <Toggle x={370} y={110} w={96} label="− par" color={C.point} onPress={() => change(-1)} />
                  <Toggle x={370} y={150} w={96} label="+ par" color={C.point} onPress={() => change(1)} />
                  <text x={418} y={210} textAnchor="middle" fontSize={14} fill={C.ink}>{`${2 * state.pairs} polos`}</text>
                  <text x={418} y={236} textAnchor="middle" fontSize={14} fill={solved ? C.tangent : C.curve}>{`n = ${es(n, 1)} r/min`}</text>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
