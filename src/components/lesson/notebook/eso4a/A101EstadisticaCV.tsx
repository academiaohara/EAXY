"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { Axis, scale, type Scale } from "./estadistica-dibujo";
import { checkCV } from "./estadistica";

export { checkCV };

type State = { sigma: number; checked: boolean };
const INITIAL: State = { sigma: 10, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { sigma: Math.round(num(s.sigma, INITIAL.sigma, 1, 20) * 2) / 2, checked: s.checked === true };
};

/** Banda x̄ ± σ sobre el eje, con la media marcada. */
function Band({ s, y, m, sigma, color, name }: { s: Scale; y: number; m: number; sigma: number; color: string; name: string }) {
  return (
    <g pointerEvents="none">
      <rect x={s.sx(m - sigma)} y={y - 12} width={s.sx(m + sigma) - s.sx(m - sigma)} height={24} rx={6} fill={`${color}2a`} stroke={color} />
      <line x1={s.sx(m)} x2={s.sx(m)} y1={y - 18} y2={y + 18} stroke={color} strokeWidth={2.4} />
      <text x={s.sx(m - sigma) - 8} y={y + 5} textAnchor="end" fontSize={13} fontWeight={700} fill={color}>
        {name}
      </text>
    </g>
  );
}

/** Barras de longitud relativa: σ dividida entre la media, para comparar. */
function RelativeBar({ x, y, w, cv, color, text }: { x: number; y: number; w: number; cv: number; color: string; text: string }) {
  return (
    <g pointerEvents="none">
      <rect x={x} y={y} width={w} height={14} fill="#eef2f7" stroke={C.muted} />
      <rect x={x} y={y} width={w * cv} height={14} fill={`${color}88`} />
      <text x={x + w + 10} y={y + 12} fontSize={13} fontWeight={700} fill={color}>
        {text}
      </text>
    </g>
  );
}

export default function A101EstadisticaCV() {
  const [state, setState] = useNotebookState("n4a-101", INITIAL, validate);
  const result = state.checked ? checkCV(state.sigma) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Comparar dispersiones",
      beats: 3,
      tutor: {
        say: ["Con medias muy distintas, la σ sola engaña: 12 500 € de desviación es poco en gastos de 100 000 €."],
        doubts: [{ id: "unidades", label: "¿Y con unidades distintas?", message: "Tampoco se puede comparar σ en kg con σ en cm. El C.V. no tiene unidades." }],
      },
    },
    {
      title: "El coeficiente de variación",
      beats: 3,
      tutor: {
        say: ["El C.V. divide la desviación típica entre la media: dice cuánto varían los datos en relación con su tamaño."],
        doubts: [{ id: "porcentaje", label: "¿Se da en porcentaje?", message: "Normalmente sí: se multiplica por 100." }],
      },
    },
    {
      title: "Un ejemplo con pesos",
      beats: 3,
      tutor: {
        say: ["Pesos de un grupo: x̄ = 77,1 kg y σ = 11,2 kg."],
        doubts: [{ id: "redondeo", label: "¿Cuántos decimales doy?", message: "Uno basta para comparar: 14,5 %. Como se redondea, se escribe ≈." }],
      },
    },
    {
      title: "Reto: la misma variación relativa",
      done: solved,
      tutor: {
        say: ["Arrastra el borde de la banda de B para que su C.V. sea el mismo que el de A."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "El C.V. de A es 8/160 = 0,05. ¿Qué σ tiene σ/120 = 0,05?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="n4a-101" title="Coeficiente de variación" level="4.º de ESO A" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0 || page === 1) {
          return (
            <>
              <PageHeading eyebrow={page === 0 ? "Explicar · el problema" : "Explicar · C.V."}>
                {page === 0 ? "Comparar dispersiones" : "El coeficiente de variación"}
              </PageHeading>
              <div className="nb-columns">
                <div>
                  {page === 0 ? (
                    <>
                      <p className="nb-lead">Gastos mensuales de dos empresas.</p>
                      <Reveal at={0} beat={beat}>
                        <p>A: x̄ = 100 000 €, σ = 12 500 €. B: x̄ = 15 000 €, σ = 2 500 €.</p>
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <p>A tiene más σ, pero sus gastos son mucho mayores.</p>
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <Note tone="red">Comparar las σ directamente engaña cuando las medias son tan distintas.</Note>
                      </Reveal>
                    </>
                  ) : (
                    <>
                      <p className="nb-lead">Se divide la desviación típica entre la media:</p>
                      <Reveal at={0} beat={beat}>
                        <Formula tex="\text{C.V.} = \dfrac{\sigma}{\bar{x}}" />
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <Formula tex="\text{C.V.}_A = \dfrac{12\,500}{100\,000} = 12{,}5\ \% \qquad \text{C.V.}_B = \dfrac{2\,500}{15\,000} \approx 16{,}7\ \%" />
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <Note tone="green">En relación con su tamaño, varían más los gastos de B.</Note>
                      </Reveal>
                    </>
                  )}
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Gastos de las empresas A y B con su desviación">
                    {(() => {
                      const s = scale(0, 120000, 60, 440);
                      return (
                        <>
                          <Band s={s} y={90} m={100000} sigma={12500} color={C.curve} name="A" />
                          <Band s={s} y={150} m={15000} sigma={2500} color={C.secant} name="B" />
                          <Axis s={s} y={200} step={20000} labelEvery={40000} />
                          <text x={440} y={236} textAnchor="end" fontSize={12} fill={C.muted}>
                            €
                          </text>
                        </>
                      );
                    })()}
                    {page === 1 && beat >= 1 && (
                      <>
                        <text x={60} y={262} fontSize={12} fill={C.muted}>
                          σ en relación con la media:
                        </text>
                        <RelativeBar x={60} y={270} w={300} cv={0.125} color={C.curve} text="12,5 %" />
                        <RelativeBar x={60} y={292} w={300} cv={2500 / 15000} color={C.secant} text="16,7 %" />
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · un ejemplo">Un ejemplo con pesos</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Un grupo tiene x̄ = 77,1 kg y σ = 11,2 kg.</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\text{C.V.} = \dfrac{11{,}2}{77{,}1} \approx 0{,}145 = 14{,}5\ \%" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Las estaturas del mismo grupo tienen x̄ = 165 cm y σ = 8 cm: C.V. ≈ 4,8 %.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Los pesos varían relativamente tres veces más que las estaturas, aunque estén en unidades distintas.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="C.V. de pesos y estaturas">
                    <text x={60} y={110} fontSize={13} fill={C.muted}>
                      σ en relación con la media:
                    </text>
                    <RelativeBar x={60} y={124} w={300} cv={11.2 / 77.1} color={C.point} text="pesos 14,5 %" />
                    {beat >= 1 && <RelativeBar x={60} y={160} w={300} cv={8 / 165} color={C.tangent} text="estaturas 4,8 %" />}
                  </svg>
                </div>
              </div>
            </>
          );

        const s = scale(100, 180, 60, 440);
        const ink = solved ? C.tangent : C.point;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">La misma variación relativa</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Estaturas de adultos (A): x̄ = 160 cm, σ = 8 cm. Estaturas de niños (B): x̄ = 120 cm. Arrastra el borde de la banda de B para que los dos grupos tengan el <strong>mismo C.V.</strong>
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((st) => ({ ...st, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: ajustar la desviación típica del grupo B" data-notebook-interactive="true">
                  <Band s={s} y={90} m={160} sigma={8} color={C.curve} name="A" />
                  <Band s={s} y={170} m={120} sigma={state.sigma} color={ink} name="B" />
                  <Axis s={s} y={240} step={5} labelEvery={10} />
                  <text x={440} y={276} textAnchor="end" fontSize={12} fill={C.muted}>
                    cm
                  </text>
                  <DraggablePoint
                    x={s.sx(120 + state.sigma)}
                    y={170}
                    label="Borde x̄ + σ de B"
                    color={ink}
                    step={(s.sx(1) - s.sx(0)) / 2}
                    onMove={(mx) => setState(() => ({ sigma: Math.max(1, Math.min(20, Math.round((s.unsx(mx) - 120) * 2) / 2)), checked: false }))}
                  />
                  <text x={s.sx(120 + state.sigma) + 14} y={150} fontSize={12} fill={C.muted} pointerEvents="none">
                    x̄ + σ
                  </text>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
