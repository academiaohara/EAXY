"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { capital, checkInteres, es } from "./sucesiones";

export { checkInteres };

type State = { r: number; checked: boolean };
const INITIAL: State = { r: 4, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { r: Math.round(num(s.r, 4, 1, 20)), checked: s.checked === true };
};

const BASE = 240,
  K = 0.13,
  BX = 70,
  GAP = 80,
  BW = 54;
const RX0 = 80,
  RX1 = 400,
  RY = 290;
const rx = (r: number) => RX0 + ((r - 1) / 19) * (RX1 - RX0);

/** Barras del capital al final de cada año. */
function CapitalBars({ values, color, target }: { values: number[]; color: string; target?: number }) {
  return (
    <g pointerEvents="none">
      <line x1={40} x2={420} y1={BASE} y2={BASE} stroke={C.ink} />
      {target !== undefined && (
        <rect x={BX + 3 * GAP - 3} y={BASE - target * K - 3} width={BW + 6} height={target * K + 3} rx={5} fill="none" stroke={C.secant} strokeWidth={2} strokeDasharray="6 4" />
      )}
      {values.map((v, i) => (
        <g key={i}>
          <rect x={BX + i * GAP} y={BASE - Math.min(v, 1700) * K} width={BW} height={Math.min(v, 1700) * K} rx={4} fill={`${color}33`} stroke={color} />
          <text x={BX + i * GAP + BW / 2} y={BASE - Math.min(v, 1700) * K - 6} textAnchor="middle" fontSize={12} fontWeight={700} fill={color}>
            {`${es(v, 0)} €`}
          </text>
          <text x={BX + i * GAP + BW / 2} y={BASE + 16} textAnchor="middle" fontSize={11} fill={C.muted}>
            {`año ${i}`}
          </text>
        </g>
      ))}
    </g>
  );
}

export default function S36Aplicaciones() {
  const [state, setState] = useNotebookState("n1b-36", INITIAL, validate);
  const result = state.checked ? checkInteres(state.r) : null;
  const solved = result?.ok === true;
  const values = [0, 1, 2, 3].map((n) => capital(1000, state.r, n));

  const pages: NotebookPage[] = [
    {
      title: "Decimales periódicos como suma infinita",
      beats: 3,
      tutor: {
        say: ["Un decimal periódico es una suma infinita de una progresión geométrica: cada periodo es el anterior dividido entre una potencia de 10."],
        doubts: [{ id: "generatriz", label: "¿Coincide con la fracción generatriz?", message: "Sí: es otra forma de llegar a la misma fracción." }],
      },
    },
    {
      title: "Capitalización compuesta",
      beats: 3,
      tutor: {
        say: ["A interés compuesto, cada año el capital se multiplica por 1 + r/100: los capitales forman una progresión geométrica."],
        doubts: [{ id: "simple", label: "¿Y a interés simple?", message: "Cada año se suma lo mismo: los capitales forman una progresión aritmética." }],
      },
    },
    {
      title: "Capital tras n años",
      beats: 3,
      tutor: {
        say: ["Cₙ = C₀ · (1 + r/100)ⁿ: es el término general de la progresión."],
        doubts: [{ id: "redondeo", label: "¿Cuándo redondeo?", message: "Al final, a céntimos. Si se redondea cada año, el error se acumula." }],
      },
    },
    {
      title: "Reto: de 1000 € a 1331 €",
      done: solved,
      tutor: {
        say: ["Mueve el tipo de interés hasta que 1000 € se conviertan en 1331 € en 3 años: la barra del año 3 tiene que llenar su molde."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "1331 = 11³ y 1000 = 10³: el capital se multiplica por 11/10 cada año." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n1b-36" title="Aplicaciones de las progresiones geométricas" level="1.º de Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · periódicos">Decimales periódicos como suma infinita</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">2,373737…</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="2 + \tfrac{37}{100} + \tfrac{37}{10\,000} + \cdots" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\tfrac{37}{100} \Big/ \left(1 - \tfrac{1}{100}\right) = \tfrac{37}{99}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="2{,}\overline{37} = 2 + \tfrac{37}{99} = \tfrac{235}{99}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Periodos cada vez más pequeños">
                    {[0, 1, 2, 3].map((k) => (
                      <text key={k} x={120 + k * 70} y={150 + k * 12} fontSize={28 - k * 6} fontWeight={700} fill={C.curve} fontFamily="Georgia, serif" opacity={1 - k * 0.2}>
                        {k === 0 ? "37" : "+37"}
                      </text>
                    ))}
                    <text x={240} y={230} textAnchor="middle" fontSize={13} fill={C.muted}>
                      cada periodo vale 1/100 del anterior: r = 1/100
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 1 || page === 2)
          return (
            <>
              <PageHeading eyebrow={page === 1 ? "Explicar · interés compuesto" : "Explicar · fórmula"}>{page === 1 ? "Capitalización compuesta" : "Capital tras n años"}</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">1500 € al 4 % anual.</p>
                  {page === 1 ? (
                    <>
                      <Reveal at={0} beat={beat}>
                        <p>Año 1: 1500 · 1,04 = 1560 €.</p>
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <p>Año 2: 1560 · 1,04 = 1622,40 €.</p>
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <Note tone="blue">Cada año se gana interés también sobre los intereses anteriores.</Note>
                      </Reveal>
                    </>
                  ) : (
                    <>
                      <Reveal at={0} beat={beat}>
                        <Formula tex="C_n = C_0 \left(1 + \tfrac{r}{100}\right)^n" />
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <Formula tex="C_3 = 1500 \cdot 1{,}04^3 \approx 1687{,}30 \text{ €}" />
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <Note tone="green">Razón de la progresión: 1,04.</Note>
                      </Reveal>
                    </>
                  )}
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Capital de 1500 € al 4 % durante 3 años">
                    <CapitalBars values={[0, 1, 2, 3].map((n) => capital(1500, 4, n))} color={C.curve} />
                  </svg>
                </div>
              </div>
            </>
          );

        const ink = solved ? C.tangent : C.point;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">De 1000 € a 1331 €</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Mueve el <strong>tipo de interés</strong> hasta que, a interés compuesto, 1000 € se conviertan en <strong>1331 €</strong> en 3 años.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: tipo de interés compuesto" data-notebook-interactive="true">
                  <CapitalBars values={values} color={ink} target={1331} />
                  <g pointerEvents="none">
                    <line x1={RX0 - 10} x2={RX1 + 10} y1={RY} y2={RY} stroke={C.ink} />
                    {[1, 5, 10, 15, 20].map((v) => (
                      <text key={v} x={rx(v)} y={RY + 18} textAnchor="middle" fontSize={10} fill={C.muted}>
                        {`${v} %`}
                      </text>
                    ))}
                    <text x={rx(state.r)} y={RY - 12} textAnchor="middle" fontSize={12} fontWeight={700} fill={ink}>
                      {`${state.r} %`}
                    </text>
                  </g>
                  <DraggablePoint
                    x={rx(state.r)}
                    y={RY}
                    label="Tipo de interés"
                    color={ink}
                    step={(RX1 - RX0) / 19}
                    onMove={(mx) => setState(() => ({ r: Math.max(1, Math.min(20, Math.round(((mx - RX0) / (RX1 - RX0)) * 19) + 1)), checked: false }))}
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
