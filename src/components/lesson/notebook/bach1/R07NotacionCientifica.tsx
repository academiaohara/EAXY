"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { SCI_DIGITS, checkCientifica, sciParts, sup } from "./reales";

export { checkCientifica };

type State = { p: number; checked: boolean };
const INITIAL: State = { p: 1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { p: Math.round(num(s.p, 1, 1, SCI_DIGITS.length)), checked: s.checked === true };
};

const W = 42,
  X0 = 50,
  Y = 130;
const gapX = (p: number) => X0 + p * W;

/** Fichas de cifras con la coma después de `p` de ellas. */
function Digits({ digits, p, color }: { digits: string; p: number; color: string }) {
  return (
    <g pointerEvents="none">
      {digits.split("").map((d, i) => (
        <g key={i}>
          <rect x={X0 + i * W + 3} y={Y - 30} width={W - 6} height={52} rx={6} fill={`${C.curve}14`} stroke={C.curve} />
          <text x={X0 + i * W + W / 2} y={Y + 6} textAnchor="middle" fontSize={26} fontWeight={700} fill={C.ink} fontFamily="Georgia, serif">
            {d}
          </text>
        </g>
      ))}
      <circle cx={gapX(p)} cy={Y + 18} r={5} fill={color} />
    </g>
  );
}

export default function R07NotacionCientifica() {
  const [state, setState] = useNotebookState("n1b-07", INITIAL, validate);
  const result = state.checked ? checkCientifica(state.p) : null;
  const solved = result?.ok === true;
  const { mantissa, exponent } = sciParts(state.p);

  const pages: NotebookPage[] = [
    {
      title: "Números muy grandes o muy pequeños",
      beats: 3,
      tutor: {
        say: ["Un número en notación científica es a · 10ⁿ, con 1 ≤ a < 10 y n entero."],
        doubts: [{ id: "a", label: "¿Por qué a entre 1 y 10?", message: "Así cada número tiene una sola forma y se compara de un vistazo." }],
      },
    },
    {
      title: "El exponente mueve la coma",
      beats: 3,
      tutor: {
        say: ["Cada lugar que la coma se mueve a la izquierda suma 1 al exponente; a la derecha, resta 1."],
        doubts: [{ id: "signo", label: "¿Cuándo es negativo el exponente?", message: "Cuando el número es menor que 1: hubo que mover la coma hacia la derecha." }],
      },
    },
    {
      title: "Producto y cociente",
      beats: 3,
      tutor: {
        say: ["Se operan por separado las mantisas y las potencias de 10, y al final se ajusta la mantisa."],
        doubts: [{ id: "suma", label: "¿Y para sumar?", message: "Primero hay que poner las dos con el mismo exponente." }],
      },
    },
    {
      title: "Reto: 0,00000452",
      done: solved,
      tutor: {
        say: ["Arrastra la coma por las cifras. El exponente se ajusta solo para que el número no cambie. Déjalo en notación científica."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "La coma tiene que quedar justo después de la primera cifra distinta de cero." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n1b-07" title="Notación científica" level="1.º de Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · la forma">Números muy grandes o muy pequeños</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Distancia de la Tierra al Sol y masa de un electrón:</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="150\,000\,000 \text{ km} = 1{,}5 \cdot 10^{8} \text{ km}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="0{,}000\ldots 000911 \text{ g} \approx 9{,}11 \cdot 10^{-28} \text{ g}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="a \cdot 10^{n}, \quad 1 \leq a < 10" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Mantisa y exponente">
                    <text x={240} y={160} textAnchor="middle" fontSize={44} fontWeight={700} fill={C.curve} fontFamily="Georgia, serif">
                      1,5 · 10⁸
                    </text>
                    {beat >= 2 && (
                      <>
                        <text x={150} y={210} textAnchor="middle" fontSize={13} fill={C.point}>
                          mantisa
                        </text>
                        <text x={330} y={210} textAnchor="middle" fontSize={13} fill={C.secant}>
                          orden de magnitud
                        </text>
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · mover la coma">El exponente mueve la coma</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">345 000 000</p>
                  <Reveal at={0} beat={beat}>
                    <p>La coma pasa 8 lugares a la izquierda, detrás del 3.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="345\,000\,000 = 3{,}45 \cdot 10^{8}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="0{,}0072 = 7{,}2 \cdot 10^{-3}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="La coma de 345 000 000 se mueve hasta después del 3">
                    <Digits digits="345000000" p={beat >= 1 ? 1 : 9} color={C.secant} />
                    {beat >= 0 && (
                      <path d={`M${gapX(9)},${Y + 40} C${gapX(7)},${Y + 90} ${gapX(3)},${Y + 90} ${gapX(1)},${Y + 40}`} fill="none" stroke={C.secant} strokeWidth={1.6} strokeDasharray="5 4" />
                    )}
                    {beat >= 0 && (
                      <text x={gapX(5)} y={Y + 100} textAnchor="middle" fontSize={13} fill={C.secant}>
                        8 lugares
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · operar">Producto y cociente</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="(3 \cdot 10^{5}) \cdot (4 \cdot 10^{-2}) = 12 \cdot 10^{3}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="12 \cdot 10^{3} = 1{,}2 \cdot 10^{4}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="\dfrac{6 \cdot 10^{7}}{2 \cdot 10^{-3}} = 3 \cdot 10^{10}" />
                    <Note tone="blue">Producto: se suman los exponentes. Cociente: se restan.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Mantisas y potencias por separado">
                    <rect x={60} y={90} width={150} height={120} rx={12} fill={`${C.point}12`} stroke={C.point} />
                    <text x={135} y={80} textAnchor="middle" fontSize={13} fill={C.point}>
                      mantisas
                    </text>
                    <text x={135} y={160} textAnchor="middle" fontSize={26} fontWeight={700} fill={C.point} fontFamily="Georgia, serif">
                      3 · 4 = 12
                    </text>
                    <rect x={270} y={90} width={170} height={120} rx={12} fill={`${C.secant}12`} stroke={C.secant} />
                    <text x={355} y={80} textAnchor="middle" fontSize={13} fill={C.secant}>
                      potencias de 10
                    </text>
                    <text x={355} y={160} textAnchor="middle" fontSize={22} fontWeight={700} fill={C.secant} fontFamily="Georgia, serif">
                      10⁵ · 10⁻² = 10³
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );

        const ink = solved ? C.tangent : C.point;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">0,00000452</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Arrastra la <strong>coma</strong> entre las cifras de 0,00000452. El exponente cambia para que el número siga siendo el mismo. Déjalo en <strong>notación científica</strong>.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: escribir 0,00000452 en notación científica" data-notebook-interactive="true">
                  <Digits digits={SCI_DIGITS} p={state.p} color={ink} />
                  <text x={240} y={250} textAnchor="middle" fontSize={34} fontWeight={700} fill={ink} fontFamily="Georgia, serif" pointerEvents="none">
                    {`${mantissa} · 10${sup(exponent)}`}
                  </text>
                  <DraggablePoint
                    x={gapX(state.p)}
                    y={Y + 18}
                    label="Coma decimal"
                    color={ink}
                    step={W}
                    onMove={(mx) => setState(() => ({ p: Math.max(1, Math.min(SCI_DIGITS.length, Math.round((mx - X0) / W))), checked: false }))}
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
