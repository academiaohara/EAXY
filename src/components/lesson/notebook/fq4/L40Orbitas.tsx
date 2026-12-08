"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";
import { plainRelation } from "../format";

/** Física y Química 4.º ESO · 09 Fuerzas gravitatorias · 3. Órbitas y satélites. */

/** Reto: un satélite a r₀ tarda 2 h en dar la vuelta. ¿A qué radio tarda 16 h? T² ∝ r³ → r = 4 r₀. */
export const T0 = 2;
export const TARGET_T = 16;

type State = { r: number; checked: boolean };
const INITIAL: State = { r: 2, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.r === "number" && Number.isInteger(s.r * 2) && s.r >= 1 && s.r <= 6;
  return { r: ok ? (s.r as number) : 2, checked: s.checked === true };
};

/** Periodo (h) a radio r (en múltiplos de r₀), con T² ∝ r³; redondeado a milésimas. */
export const periodAt = (r: number) => Math.round(T0 * Math.pow(r, 1.5) * 1000) / 1000;

export function checkOrbit(r: number) {
  const T = periodAt(r);
  if (T === TARGET_T) return { ok: true, message: "Conseguido: T se multiplica por 8, así que T² se multiplica por 64, y r³ también: r = ∛64 = 4 r₀." };
  return { ok: false, message: `A ${num(r)} r₀, T = 2 · ${num(r)}^1,5 ${plainRelation(T)} h. Tiene que tardar 16 h.` };
}

const PX = 22;

export default function L40Orbitas() {
  const [state, setState] = useNotebookState("fq4-40", INITIAL, validate);
  const result = state.checked ? checkOrbit(state.r) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Caer sin llegar al suelo",
      beats: 2,
      tutor: {
        say: ["Un satélite está cayendo todo el tiempo hacia la Tierra, pero va tan rápido de lado que nunca llega al suelo."],
        doubts: [{ id: "flotan", label: "¿Por qué flotan los astronautas?", message: "Porque caen a la vez que la nave, con la misma aceleración. No es que no haya gravedad: a 400 km, g sigue siendo casi 9 m/s²." }],
      },
    },
    {
      title: "Velocidad y periodo",
      beats: 2,
      tutor: {
        say: ["Cuanto más lejos está el satélite, más despacio va y más tarda en dar la vuelta."],
        doubts: [{ id: "geo", label: "¿Qué es un satélite geoestacionario?", message: "Uno que tarda 24 h, como la Tierra en girar: siempre está sobre el mismo punto. Orbita a unos 36 000 km de altura." }],
      },
    },
    {
      title: "Sube el satélite",
      done: solved,
      tutor: {
        say: ["Un satélite a la distancia r₀ del centro de la Tierra tarda 2 h en dar una vuelta. Llévalo a la órbita en la que tarda 16 h."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Tercera ley de Kepler: T² es proporcional a r³. Si T se multiplica por 8, ¿por cuánto se multiplica r³?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq4-40" title="Órbitas y satélites" level="Física y Química · 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · la gravedad hace de fuerza centrípeta">Caer sin llegar al suelo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="G\,\dfrac{M m}{r^2} = m\,\dfrac{v^2}{r} \;\Rightarrow\; v = \sqrt{\dfrac{G M}{r}}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>r es la distancia al centro de la Tierra: radio terrestre más altura.</p>
                    <Note tone="blue">La velocidad de la órbita no depende de la masa del satélite.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Satélite en órbita con su velocidad y la fuerza hacia la Tierra">
                    <circle cx={240} cy={160} r={40} fill={`${C.curve}44`} stroke={C.curve} />
                    <circle cx={240} cy={160} r={110} fill="none" stroke={C.muted} strokeDasharray="5 5" />
                    <rect x={234} y={44} width={12} height={12} fill={C.ink} />
                    <Arrow x1={240} y1={50} x2={320} y2={50} color={C.curve} label="v" />
                    {beat >= 1 && <Arrow x1={240} y1={50} x2={240} y2={100} color={C.derivative} label="F" />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · tercera ley de Kepler">Velocidad y periodo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="T = \dfrac{2\pi r}{v} \qquad T^2 \propto r^3" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La Estación Espacial, a 400 km de altura, da una vuelta cada 92 minutos; la Luna, cada 27 días.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Órbitas cercana y lejana">
                    <circle cx={240} cy={160} r={22} fill={`${C.curve}44`} stroke={C.curve} />
                    <circle cx={240} cy={160} r={50} fill="none" stroke={C.derivative} />
                    <text x={296} y={160} fontSize={12} fill={C.derivative}>
                      rápida
                    </text>
                    {beat >= 1 && <circle cx={240} cy={160} r={130} fill="none" stroke={C.muted} strokeDasharray="5 5" />}
                    {beat >= 1 && (
                      <text x={376} y={160} fontSize={12} fill={C.muted}>
                        lenta
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Sube el satélite</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un satélite a una distancia r₀ del centro de la Tierra tarda 2 h en dar la vuelta. ¿A qué distancia tarda 16 h?</p>
                <p className="nb-caption">Arrastra el punto de la escala del radio de la órbita.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: radio de la órbita de 16 horas">
                  <circle cx={240} cy={150} r={14} fill={`${C.curve}55`} stroke={C.curve} />
                  <circle cx={240} cy={150} r={PX} fill="none" stroke={C.muted} strokeDasharray="3 4" />
                  <circle cx={240} cy={150} r={state.r * PX} fill="none" stroke={solved ? C.tangent : C.derivative} strokeWidth={2} />
                  <rect x={234 + state.r * PX} y={144} width={12} height={12} fill={C.ink} />
                  <text x={240 + PX + 4} y={146} fontSize={10} fill={C.muted}>
                    r₀
                  </text>
                  <Scale x0={110} y={300} width={240} min={1} max={6} step={0.5} value={state.r} label="r" unit="r₀" color={C.derivative} onChange={(r) => setState((s) => (s.r === r ? s : { r, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
