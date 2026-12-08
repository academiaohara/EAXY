"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { Axis, AxisHandle, BoxPlot, DotPlot, scale } from "./estadistica-dibujo";
import { checkBigote, ESTATURAS_CLASE } from "./estadistica";

export { checkBigote };

type State = { end: number; checked: boolean };
const INITIAL: State = { end: 189, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { end: Math.round(num(s.end, INITIAL.end, 166, 195) * 2) / 2, checked: s.checked === true };
};

const NOTAS = [2, 3, 4, 4, 5, 5, 6, 6, 7, 8, 9, 10];

export default function A103EstadisticaCaja() {
  const [state, setState] = useNotebookState("n4a-103", INITIAL, validate);
  const result = state.checked ? checkBigote(state.end) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Cinco números en un dibujo",
      beats: 3,
      tutor: {
        say: ["El diagrama de caja resume los datos con cinco números: mínimo, Q₁, mediana, Q₃ y máximo."],
        doubts: [{ id: "caja", label: "¿Qué hay dentro de la caja?", message: "El 50 % central de los datos, entre Q₁ y Q₃." }],
      },
    },
    {
      title: "Valores atípicos",
      beats: 3,
      tutor: {
        say: ["Un dato que se aleja de la caja más de 1,5 veces su longitud es atípico: se marca con un asterisco y el bigote no llega a él."],
        doubts: [{ id: "error", label: "¿Un atípico es un error?", message: "No siempre: puede ser un dato real pero raro. Por eso se señala en vez de borrarlo." }],
      },
    },
    {
      title: "Comparar dos grupos",
      beats: 3,
      tutor: {
        say: ["Con dos cajas en el mismo eje se compara de un vistazo el centro y la dispersión."],
        doubts: [{ id: "ancho", label: "¿Qué dice una caja más larga?", message: "Que el 50 % central de los datos está más disperso." }],
      },
    },
    {
      title: "Reto: hasta dónde llega el bigote",
      done: solved,
      tutor: {
        say: ["Arrastra el final del bigote derecho hasta donde debe acabar."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "La caja mide 169,5 − 160,5 = 9. El bigote no puede pasar de 169,5 + 1,5 · 9 y acaba en un dato." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n4a-103" title="Diagramas de caja y bigotes" level="4.º de ESO A" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0) {
          const s = scale(0, 11);
          return (
            <>
              <PageHeading eyebrow="Explicar · caja y bigotes">Cinco números en un dibujo</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Doce notas: 2, 3, 4, 4, 5, 5, 6, 6, 7, 8, 9 y 10.</p>
                  <Reveal at={0} beat={beat}>
                    <p>Se calculan Q₁ = 4, Me = 5,5 y Q₃ = 7,5.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La caja va de Q₁ a Q₃, con una raya en la mediana.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Los bigotes llegan al mínimo y al máximo: 2 y 10.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Diagrama de caja de doce notas">
                    <DotPlot s={s} y={120} values={NOTAS} r={6} />
                    <line x1={s.x0} x2={s.x1} y1={120} y2={120} stroke={C.muted} />
                    {beat >= 1 && <BoxPlot s={s} y={210} lo={beat >= 2 ? 2 : 4} q1={4} me={5.5} q3={7.5} hi={beat >= 2 ? 10 : 7.5} labels />}
                    <Axis s={s} y={270} />
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 1) {
          const s = scale(145, 195);
          return (
            <>
              <PageHeading eyebrow="Explicar · atípicos">Valores atípicos</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Doce estaturas con Q₁ = 156 y Q₃ = 166. Un alumno mide 185 cm.</p>
                  <Reveal at={0} beat={beat}>
                    <p>La caja mide 166 − 156 = 10.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="166 + 1{,}5 \cdot 10 = 181" />
                    <p>185 pasa de 181: es <strong>atípico</strong>.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">El bigote no llega hasta 185: se queda en el mayor dato que no pasa de 181 (170), y el 185 se marca con un asterisco.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Límite de los valores atípicos">
                    <DotPlot s={s} y={110} values={[150, 152, 155, 157, 159, 161, 162, 164, 165, 167, 170, 185]} r={5} />
                    <line x1={s.x0} x2={s.x1} y1={110} y2={110} stroke={C.muted} />
                    <rect x={s.sx(156)} y={180} width={s.sx(166) - s.sx(156)} height={40} fill={`${C.curve}22`} stroke={C.curve} strokeWidth={2} pointerEvents="none" />
                    {beat >= 1 && (
                      <g pointerEvents="none">
                        <line x1={s.sx(166)} x2={s.sx(181)} y1={240} y2={240} stroke={C.secant} strokeWidth={2} />
                        <line x1={s.sx(181)} x2={s.sx(181)} y1={90} y2={250} stroke={C.secant} strokeDasharray="5 4" />
                        <text x={s.sx(173.5)} y={258} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.secant}>
                          1,5 · 10 = 15
                        </text>
                      </g>
                    )}
                    {beat >= 2 && (
                      <>
                        <line x1={s.sx(166)} x2={s.sx(170)} y1={200} y2={200} stroke={C.curve} strokeWidth={2} pointerEvents="none" />
                        <text x={s.sx(185)} y={207} textAnchor="middle" fontSize={22} fontWeight={700} fill={C.derivative} pointerEvents="none">
                          *
                        </text>
                      </>
                    )}
                    <Axis s={s} y={285} step={5} labelEvery={10} />
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          const s = scale(0, 11);
          return (
            <>
              <PageHeading eyebrow="Explicar · comparar">Comparar dos grupos</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Notas de dos grupos en el mismo examen.</p>
                  <Reveal at={0} beat={beat}>
                    <p>La mediana de B (7) está más alta que la de A (5,5): B ha ido mejor en general.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La caja de B es más corta: sus notas centrales están más agrupadas.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">Media y desviación resumen con números; la caja lo enseña de un vistazo, sin que la cambie un dato atípico.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Diagramas de caja de dos grupos">
                    <text x={20} y={104} fontSize={14} fontWeight={700} fill={C.curve}>
                      A
                    </text>
                    <BoxPlot s={s} y={100} lo={2} q1={4} me={5.5} q3={7.5} hi={10} />
                    <text x={20} y={194} fontSize={14} fontWeight={700} fill={C.point}>
                      B
                    </text>
                    <BoxPlot s={s} y={190} lo={3} q1={6} me={7} q3={8} hi={10} color={C.point} />
                    <Axis s={s} y={270} />
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const s = scale(145, 195);
        const ink = solved ? C.tangent : C.point;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Hasta dónde llega el bigote</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Estaturas de 20 alumnos: Q₁ = 160,5, Me = 165,5 y Q₃ = 169,5. Arrastra el final del <strong>bigote derecho</strong> hasta donde debe acabar.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((st) => ({ ...st, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: el bigote derecho del diagrama de caja" data-notebook-interactive="true">
                  <DotPlot s={s} y={110} values={ESTATURAS_CLASE} r={5} />
                  <line x1={s.x0} x2={s.x1} y1={110} y2={110} stroke={C.muted} pointerEvents="none" />
                  <BoxPlot s={s} y={200} lo={149} q1={160.5} me={165.5} q3={169.5} hi={state.end} color={ink} outliers={solved ? [189] : []} />
                  <Axis s={s} y={285} step={5} labelEvery={10} />
                  <AxisHandle s={s} y={200} value={state.end} label="Final del bigote derecho" color={ink} snap={0.5} onChange={(end) => setState(() => ({ end, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
