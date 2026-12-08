"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";

/** Reto: 80 € sube un 25 % (100 €) y después baja un 25 % (75 €). */
type State = { p: number; checked: boolean };
const INITIAL: State = { p: 100, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { p: Math.round(num(s.p, 100, 0, 100) / 5) * 5, checked: s.checked === true };
};

export function checkJacket(p: number) {
  if (p === 75) return { ok: true, message: "Conseguido: 80 · 1,25 = 100 €; 100 · 0,75 = 75 €. Subir y bajar un 25 % no devuelve los 80 €." };
  if (p === 80) return { ok: false, message: "80 € sería volver al principio. Pero el 25 % de rebaja se calcula sobre 100 €, no sobre 80." };
  return { ok: false, message: `La rebaja quita ${100 - p} € de 100: es un ${100 - p} %. Tiene que ser el 25 %.` };
}

/** Barra horizontal de precio: `v` euros a escala `k` px/€. */
function PriceBar({ x, y, v, k, color, label, h = 40 }: { x: number; y: number; v: number; k: number; color: string; label?: string; h?: number }) {
  return (
    <g>
      <rect x={x} y={y} width={v * k} height={h} fill={`${color}44`} stroke={color} strokeWidth={2} />
      {label && (
        <text x={x + v * k + 10} y={y + h / 2 + 5} fontSize={15} fontWeight={600} fill={color}>
          {label}
        </text>
      )}
    </g>
  );
}

export default function N36AumentosDisminuciones() {
  const [state, setState] = useNotebookState("n1e-36", INITIAL, validate);
  const result = state.checked ? checkJacket(state.p) : null;

  const pages: NotebookPage[] = [
    {
      title: "Aumento porcentual",
      beats: 3,
      tutor: {
        say: ["Un aumento del 20 % es sumar al precio el 20 % de ese precio."],
        doubts: [
          {
            id: "atajo",
            label: "¿Hay un atajo?",
            message: "Sí: pagas el 120 %. Multiplica por 1,20.",
          },
        ],
      },
    },
    {
      title: "Disminución porcentual",
      beats: 3,
      tutor: {
        say: ["Una rebaja del 15 % es restar al precio el 15 % de ese precio."],
        doubts: [
          {
            id: "descuento",
            label: "¿135 € es lo que pago?",
            message: "No: es lo que te descuentan. Pagas 900 − 135 = 765 €.",
          },
        ],
      },
    },
    {
      title: "El factor de cambio",
      beats: 3,
      tutor: {
        say: ["Subir un a % es multiplicar por 1 + a/100; bajar, por 1 − a/100."],
        doubts: [
          {
            id: "deshacer",
            label: "¿Subir y bajar lo mismo se anula?",
            message: "No: el segundo porcentaje se calcula sobre otra cantidad. 100 → 120 → 96.",
          },
        ],
      },
    },
    {
      title: "Reto: sube y baja",
      done: result?.ok === true,
      tutor: {
        say: ["Una chaqueta de 80 € sube un 25 % y después se rebaja un 25 %. Corta la barra del precio nuevo en el precio final."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Después de subir cuesta 100 €. La barra de abajo está partida en cuartos: cada uno es el 25 %.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n1e-36"
      title="Aumentos y disminuciones porcentuales"
      level="1.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        const k = 0.6;
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · sumar el incremento">Aumento porcentual</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Un billete costaba 460 € y sube un 20 %.</p>
                  <Reveal at={0} beat={beat}>
                    <p>El 20 % de 460: (460 : 100) · 20 = 92 €.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Precio nuevo: 460 + 92 = 552 €.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="460 \cdot 1{,}20 = 552" />
                    <Note tone="green">De una vez: pagas el 100 % + 20 % = 120 %.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Precio de 460 euros más el 20 por ciento">
                    <PriceBar x={30} y={80} v={460} k={k} color={C.curve} label="460 €" />
                    {beat >= 0 && <PriceBar x={30} y={170} v={460} k={k} color={C.curve} />}
                    {beat >= 1 && <PriceBar x={30 + 460 * k} y={170} v={92} k={k} color={C.secant} label="+92 €" />}
                    {beat >= 2 && (
                      <text x={30} y={250} fontSize={17} fontWeight={600} fill={C.tangent}>
                        552 € = 120 %
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · restar la rebaja">Disminución porcentual</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Un televisor costaba 900 € y se rebaja un 15 %.</p>
                  <Reveal at={0} beat={beat}>
                    <p>El 15 % de 900: 9 · 15 = 135 €. Es lo que te descuentan.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Pagas: 900 − 135 = 765 €.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="900 \cdot 0{,}85 = 765" />
                    <Note tone="green">De una vez: pagas el 100 % − 15 % = 85 %.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Precio de 900 euros menos el 15 por ciento">
                    <PriceBar x={30} y={100} v={900} k={0.42} color={C.curve} label="900 €" />
                    {beat >= 0 && (
                      <rect x={30 + 765 * 0.42} y={100} width={135 * 0.42} height={40} fill={`${C.derivative}55`} stroke={C.derivative} strokeDasharray="4 3" />
                    )}
                    {beat >= 0 && (
                      <text x={30 + 832 * 0.42} y={90} textAnchor="middle" fontSize={14} fill={C.derivative}>
                        −135 €
                      </text>
                    )}
                    {beat >= 1 && <PriceBar x={30} y={190} v={765} k={0.42} color={C.tangent} label="765 €" />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · multiplicar de una vez">El factor de cambio</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Subir un 20 %: ×1,20. Bajar un 15 %: ×0,85.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>100 € suben un 20 %: 120 €.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>120 € bajan un 20 %: 120 · 0,80 = 96 €. No vuelve a 100.</p>
                    <Note tone="red">El segundo porcentaje se calcula sobre una cantidad mayor.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Subir y bajar un 20 por ciento">
                    <PriceBar x={30} y={50} v={100} k={2.6} color={C.curve} label="100 €" />
                    {beat >= 1 && <PriceBar x={30} y={130} v={120} k={2.6} color={C.secant} label="120 €" />}
                    {beat >= 2 && <PriceBar x={30} y={210} v={96} k={2.6} color={C.derivative} label="96 €" />}
                  </svg>
                </div>
              </div>
            </>
          );
        const p = state.p;
        const kk = 3.4,
          x0 = 40;
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Sube y baja</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Una chaqueta de 80 € sube un 25 %. Después se rebaja un 25 %. Arrastra el corte R hasta el precio final.
                </p>
                <p className="nb-caption">R se mueve de 5 € en 5 €.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: barra del precio subido">
                  <PriceBar x={x0} y={40} v={80} k={kk} color={C.curve} label="80 €" />
                  <PriceBar x={x0} y={130} v={80} k={kk} color={C.curve} />
                  <rect x={x0 + 80 * kk} y={130} width={20 * kk} height={40} fill={`${C.secant}55`} stroke={C.secant} strokeWidth={2} />
                  <text x={x0 + 100 * kk + 10} y={155} fontSize={15} fontWeight={600} fill={C.secant}>
                    100 €
                  </text>
                  {[1, 2, 3].map((q) => (
                    <line key={q} x1={x0 + 25 * q * kk} x2={x0 + 25 * q * kk} y1={130} y2={170} stroke={C.ink} strokeDasharray="3 3" />
                  ))}
                  <rect x={x0 + p * kk} y={130} width={(100 - p) * kk} height={40} fill="#b34e4955" />
                  <line x1={x0 + p * kk} x2={x0 + p * kk} y1={118} y2={186} stroke={solved ? C.tangent : C.point} strokeWidth={3} />
                  <text x={x0 + p * kk} y={208} textAnchor="middle" fontSize={15} fontWeight={600} fill={solved ? C.tangent : C.point}>
                    R
                  </text>
                  <DraggablePoint
                    x={x0 + p * kk}
                    y={116}
                    label="R"
                    color={solved ? C.tangent : C.point}
                    step={5 * kk}
                    onMove={(px) => {
                      const v = Math.round((px - x0) / kk / 5) * 5;
                      setState((s) => ({ ...s, p: Math.max(0, Math.min(100, v)), checked: false }));
                    }}
                  />
                </svg>
                <p className="nb-caption">Arriba, el precio de antes; abajo, tras subir. Las rayas parten 100 € en cuartos. Rojo: lo que quita la rebaja.</p>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
