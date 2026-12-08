"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { plainRelation } from "../format";
import { Card } from "./piezas";

/** Tecnología 1.º ESO · 03 Materiales de uso técnico · 4. Metales y aleaciones. */

/** Reto: 500 g de bronce con un 10 % de estaño y el resto de cobre: 450 g de cobre y 50 g de estaño. */
export const TOTAL = 500;
export const TIN_PCT = 10;

type State = { cu: number; sn: number; checked: boolean };
const INITIAL: State = { cu: 0, sn: 0, checked: false };
const pick = (v: unknown, hi: number) => (typeof v === "number" && Number.isInteger(v) && v % 25 === 0 && v >= 0 && v <= hi ? v : 0);
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { cu: pick(s.cu, 600), sn: pick(s.sn, 150), checked: s.checked === true };
};

/** Porcentaje de estaño de la mezcla. */
export const tinShare = (cu: number, sn: number) => (cu + sn === 0 ? 0 : (100 * sn) / (cu + sn));

export function checkBronze(cu: number, sn: number) {
  const total = cu + sn;
  const pct = tinShare(cu, sn);
  if (total === TOTAL && sn * 100 === TIN_PCT * total) return { ok: true, message: "Conseguido: 450 g de cobre y 50 g de estaño son 500 g de bronce con un 10 % de estaño. Es más duro que el cobre y el estaño por separado." };
  if (total === 0) return { ok: false, message: "El crisol está vacío: añade cobre y estaño." };
  if (total !== TOTAL) return { ok: false, message: `En el crisol hay ${total} g de metal y la pieza necesita 500 g.` };
  return { ok: false, message: `Son 500 g, pero el estaño es el ${num(pct, 1)} % de la mezcla. Tiene que ser el 10 %.` };
}

/** Crisol del reto: 0,3 px por gramo. */
const G = 0.3;
const CX = 200;
const CW = 120;
const BOTTOM = 230;

export default function L18Metales() {
  const [state, setState] = useNotebookState("tec1-18", INITIAL, validate);
  const result = state.checked ? checkBronze(state.cu, state.sn) : null;
  const solved = result?.ok === true;
  const total = state.cu + state.sn;
  const pct = tinShare(state.cu, state.sn);

  const pages: NotebookPage[] = [
    {
      title: "Férricos y no férricos",
      beats: 2,
      tutor: {
        say: ["Los metales brillan, conducen el calor y la electricidad, y se pueden estirar en hilos o laminar en chapas."],
        doubts: [{ id: "oxido", label: "¿Por qué se oxida el hierro?", message: "El hierro reacciona con el oxígeno y la humedad del aire y forma óxido, que se desprende y deja el metal expuesto." }],
      },
    },
    {
      title: "Aleaciones: mezclar para mejorar",
      beats: 2,
      tutor: {
        say: ["Una aleación mezcla un metal con otros elementos para mejorar sus propiedades."],
        doubts: [{ id: "inox", label: "¿Por qué no se oxida el inoxidable?", message: "Lleva cromo, que forma una capa finísima que protege el acero de la corrosión." }],
      },
    },
    {
      title: "Funde el bronce",
      done: solved,
      tutor: {
        say: ["Echa cobre y estaño en el crisol hasta tener la pieza de bronce que se pide."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "El 10 % de 500 g es 50 g. El resto es cobre." }],
      },
    },
  ];

  return (
    <Notebook lessonId="tec1-18" title="Metales y aleaciones" level="Tecnología · 1.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · con hierro o sin hierro">Férricos y no férricos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Férricos: contienen hierro, como el acero o la fundición. El imán los atrae y se oxidan con facilidad.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>No férricos: cobre, aluminio, estaño, cinc. El imán no los atrae y resisten mejor la corrosión.</p>
                    <Note tone="blue">Un imán basta para separarlos.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Un imán atrae un tornillo de acero y no uno de latón">
                    <path d="M200,40 v60 a40,40 0 0 0 80,0 v-60 h-24 v60 a16,16 0 0 1 -32,0 v-60 z" fill={`${C.derivative}55`} stroke={C.ink} strokeWidth={1.5} />
                    <rect x={176} y={150} width={40} height={14} fill={C.muted} stroke={C.ink} />
                    <text x={196} y={190} textAnchor="middle" fontSize={12} fill={C.curve}>
                      acero
                    </text>
                    <line x1={196} x2={210} y1={146} y2={132} stroke={C.curve} strokeDasharray="3 3" />
                    {beat >= 1 && <rect x={300} y={250} width={40} height={14} fill={`${C.secant}aa`} stroke={C.ink} />}
                    {beat >= 1 && (
                      <text x={320} y={290} textAnchor="middle" fontSize={12} fill={C.secant}>
                        latón: no se mueve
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
              <PageHeading eyebrow="Explicar · cuatro aleaciones">Aleaciones: mezclar para mejorar</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El acero es hierro con menos de un 2 % de carbono: mucho más duro y resistente que el hierro.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Latón, bronce y duraluminio parten del cobre o del aluminio y ganan dureza o ligereza.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Acero, latón, bronce y duraluminio con sus componentes">
                    <Card x={130} y={100} w={190} h={56} label="acero" sub="hierro + carbono" color={C.curve} />
                    <Card x={350} y={100} w={190} h={56} label="latón" sub="cobre + cinc" color={C.secant} active={beat >= 1} />
                    <Card x={130} y={210} w={190} h={56} label="bronce" sub="cobre + estaño" color={C.derivative} active={beat >= 1} />
                    <Card x={350} y={210} w={190} h={56} label="duraluminio" sub="aluminio + cobre + magnesio" color={C.point} active={beat >= 1} />
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Funde el bronce</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una pieza de bronce pesa 500 g y lleva un 10 % de estaño; el resto es cobre. Echa en el crisol el metal justo.</p>
                <p className="nb-caption">Arrastra los puntos de las escalas de cobre y estaño, de 25 en 25 g.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: cobre y estaño en un crisol">
                  <rect x={CX} y={BOTTOM - state.cu * G} width={CW} height={state.cu * G} fill={`${C.secant}88`} />
                  <rect x={CX} y={BOTTOM - total * G} width={CW} height={state.sn * G} fill={`${C.muted}aa`} />
                  <path d={`M${CX - 6},${BOTTOM - 200} V${BOTTOM + 6} H${CX + CW + 6} V${BOTTOM - 200}`} fill="none" stroke={solved ? C.tangent : C.ink} strokeWidth={3} />
                  <line x1={CX - 14} x2={CX + CW + 14} y1={BOTTOM - TOTAL * G} y2={BOTTOM - TOTAL * G} stroke={C.muted} strokeDasharray="4 3" />
                  <text x={CX + CW + 18} y={BOTTOM - TOTAL * G + 4} fontSize={11} fill={C.muted}>
                    500 g
                  </text>
                  <text x={CX - 14} y={BOTTOM - 4} textAnchor="end" fontSize={12} fill={C.secant}>
                    cobre
                  </text>
                  {state.sn > 0 && (
                    <text x={CX - 14} y={BOTTOM - total * G + 12} textAnchor="end" fontSize={12} fill={C.muted}>
                      estaño
                    </text>
                  )}
                  <text x={460} y={24} textAnchor="end" fontSize={13} fill={solved ? C.tangent : C.ink}>
                    {`total: ${total} g · estaño ${plainRelation(pct, 1)} %`}
                  </text>
                  <Scale x0={150} y={268} width={200} min={0} max={600} step={25} value={state.cu} label="cobre" unit="g" color={C.secant} onChange={(v) => setState((s) => (s.cu === v ? s : { ...s, cu: v, checked: false }))} />
                  <Scale x0={150} y={302} width={200} min={0} max={150} step={25} value={state.sn} label="estaño" unit="g" color={C.point} onChange={(v) => setState((s) => (s.sn === v ? s : { ...s, sn: v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
