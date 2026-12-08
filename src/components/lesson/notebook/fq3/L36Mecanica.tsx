"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { EnergyBar, Ball } from "../fq2/energia";

/** Física y Química 3.º ESO · 08 Energía y calor · 2. Energía mecánica y su conservación. */

/** Vagoneta de 500 kg que sale parada de 20 m (g = 10 m/s²): Em = 100 kJ. El rozamiento disipa el 20 %. */
export const MASS = 500;
export const H0 = 20;
export const LOSS = 0.2;

type State = { h: number; checked: boolean };
const INITIAL: State = { h: 6, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.h === "number" && Number.isInteger(s.h / 2) && s.h >= 0 && s.h <= 20;
  return { h: ok ? (s.h as number) : 6, checked: s.checked === true };
};

/** Energía potencial en kJ a h metros (m = 500 kg, g = 10 m/s²). */
export const epKJ = (h: number) => (MASS * 10 * h) / 1000;
/** Energía mecánica que le queda tras el rozamiento (kJ) y altura máxima que alcanza. */
export const available = () => Math.round(epKJ(H0) * (1 - LOSS) * 1000) / 1000;
export const maxHeight = () => (available() * 1000) / (MASS * 10);

export function checkHill(h: number) {
  const e = epKJ(h);
  const left = available();
  if (h === maxHeight()) return { ok: true, message: "Conseguido: le quedan 100 − 20 = 80 kJ, y 80 kJ de energía potencial son 80 000 / (500 · 10) = 16 m. Ahí se para." };
  if (e < left) return { ok: false, message: `A ${h} m tendría ${e} kJ de energía potencial y aún le quedarían ${left - e} kJ de cinética: sigue subiendo.` };
  return { ok: false, message: `Para llegar a ${h} m necesitaría ${e} kJ, y tras el rozamiento solo le quedan ${left} kJ.` };
}

/** Perfil de la montaña rusa: salida a 20 m, valle a 0 m y segunda subida. 11 px por metro. */
const PY = (h: number) => 260 - h * 11;
const slope = (h: number) => ({ x: 220 + (h / H0) * 180, y: PY(h) });

function Track() {
  return (
    <g>
      <path d={`M40,${PY(H0)} H70 L220,${PY(0)} L400,${PY(H0)} H440`} fill="none" stroke={C.ink} strokeWidth={3} />
      {[0, 10, 20].map((h) => (
        <text key={h} x={28} y={PY(h) + 4} textAnchor="end" fontSize={11} fill={C.muted}>
          {`${h} m`}
        </text>
      ))}
      <line x1={30} x2={440} y1={PY(0)} y2={PY(0)} stroke={C.muted} strokeDasharray="2 4" />
    </g>
  );
}

export default function L36Mecanica() {
  const [state, setState] = useNotebookState("fq3-36", INITIAL, validate);
  const result = state.checked ? checkHill(state.h) : null;
  const solved = result?.ok === true;
  const p = slope(state.h);

  const pages: NotebookPage[] = [
    {
      title: "Energía mecánica",
      beats: 2,
      tutor: {
        say: ["La energía mecánica es la suma de la cinética y la potencial."],
        doubts: [{ id: "conservativa", label: "¿Siempre se conserva?", message: "Solo si no hay rozamiento: entonces lo que pierde la potencial lo gana la cinética, y al revés." }],
      },
    },
    {
      title: "Con rozamiento",
      beats: 2,
      tutor: {
        say: ["El rozamiento transforma parte de la energía mecánica en calor, que se disipa."],
        doubts: [{ id: "total", label: "¿Se pierde energía?", message: "La mecánica disminuye, pero la total (mecánica más calor) sigue siendo la misma." }],
      },
    },
    {
      title: "Hasta dónde sube la vagoneta",
      done: solved,
      tutor: {
        say: ["Una vagoneta de 500 kg sale parada desde 20 m. El rozamiento disipa el 20 % de su energía antes de llegar a la segunda cuesta. Colócala donde se detiene."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Arriba tiene Ep = 500 · 10 · 20 = 100 kJ. Le queda el 80 %: ¿a qué altura tiene esa energía potencial?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq3-36" title="Energía mecánica y su conservación" level="Física y Química · 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · Ec + Ep">Energía mecánica</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="E_m = \tfrac{1}{2}\,m\,v^2 + m\,g\,h" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Sin rozamiento, la energía mecánica se conserva: la vagoneta llegaría a la misma altura de la que salió.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Montaña rusa sin rozamiento">
                    <Track />
                    <Ball x={70} y={PY(H0) - 12} r={11} />
                    {beat >= 1 && <Ball x={slope(H0).x} y={PY(H0) - 12} r={11} color={C.tangent} />}
                    {beat >= 1 && (
                      <text x={240} y={300} textAnchor="middle" fontSize={13} fill={C.tangent}>
                        sin rozamiento: vuelve a 20 m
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
              <PageHeading eyebrow="Explicar · energía que se disipa">Con rozamiento</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Con rozamiento, parte de la energía mecánica se convierte en calor.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Por eso un péndulo o una montaña rusa no recuperan la altura inicial en la siguiente subida.</p>
                    <Note tone="green">Energía total = mecánica + calor: siempre la misma.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Energía mecánica y calor al bajar con rozamiento">
                    <EnergyBar x={150} y={260} value={100} max={100} unit="kJ" label="al salir" color={C.curve} />
                    {beat >= 1 && (
                      <>
                        <EnergyBar x={300} y={260} value={70} max={100} unit="kJ" label="mecánica" color={C.curve} />
                        <EnergyBar x={380} y={260} value={30} max={100} unit="kJ" label="calor" color={C.derivative} />
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Hasta dónde sube la vagoneta</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una vagoneta de 500 kg sale parada desde 20 m de altura. Hasta la segunda cuesta, el rozamiento disipa el 20 % de su energía. ¿Hasta qué altura sube? (g = 10 m/s²)</p>
                <p className="nb-caption">Arrastra la vagoneta arriba o abajo por la segunda cuesta, hasta donde se para.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: altura a la que se para la vagoneta">
                  <Track />
                  <Ball x={70} y={PY(H0) - 12} r={9} color={C.muted} />
                  <line x1={p.x} x2={440} y1={p.y} y2={p.y} stroke={solved ? C.tangent : C.point} strokeDasharray="4 4" />
                  <text x={440} y={p.y - 6} textAnchor="end" fontSize={13} fill={solved ? C.tangent : C.point}>
                    {`${state.h} m`}
                  </text>
                  <DraggablePoint
                    x={p.x}
                    y={p.y}
                    label={`Vagoneta a ${state.h} m de altura`}
                    color={solved ? C.tangent : C.secant}
                    step={22}
                    onMove={(mx, my) => {
                      const byY = (PY(0) - my) / 11;
                      const byX = ((mx - 220) / 180) * H0;
                      const raw = Math.abs(my - p.y) >= Math.abs(mx - p.x) ? byY : byX;
                      const h = Math.max(0, Math.min(20, Math.round(raw / 2) * 2));
                      setState((s) => (s.h === h ? s : { h, checked: false }));
                    }}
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
