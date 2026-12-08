"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { Car, Scale, num } from "./movimiento";

/** Física y Química 2.º ESO · 06 El movimiento · 2. La velocidad media. */

/** Reto: una ciclista recorre 36 km. ¿Cuánto tiempo tarda si va a 5 m/s de media? */
export const ROUTE_KM = 36;
type State = { hours: number; checked: boolean };
const INITIAL: State = { hours: 4, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.hours === "number" && Number.isInteger(s.hours * 2) && s.hours >= 0.5 && s.hours <= 4;
  return { hours: ok ? (s.hours as number) : 4, checked: s.checked === true };
};

/** Velocidad media en km/h y en m/s. */
export const speeds = (km: number, hours: number) => ({ kmh: km / hours, ms: km / hours / 3.6 });

export function checkRide(hours: number) {
  const v = speeds(ROUTE_KM, hours);
  if (hours === 2) return { ok: true, message: "Conseguido: 36 km en 2 h son 18 km/h, y 18 : 3,6 = 5 m/s." };
  return {
    ok: false,
    message: `En ${num(hours)} h la velocidad media sale v ${plainRelation(v.kmh, 1)} km/h, que en m/s es ${v.ms < 5 ? "menos" : "más"} de 5. Recuerda: de km/h a m/s se divide entre 3,6.`,
  };
}

export default function L26Velocidad() {
  const [state, setState] = useNotebookState("fq2-26", INITIAL, validate);
  const result = state.checked ? checkRide(state.hours) : null;
  const v = speeds(ROUTE_KM, state.hours);

  const pages: NotebookPage[] = [
    {
      title: "Rapidez de un viaje",
      beats: 2,
      tutor: {
        say: ["La velocidad media es la distancia recorrida entre el tiempo que se tarda."],
        doubts: [{ id: "media", label: "¿Por qué «media»?", message: "Porque en el viaje habrá ido más deprisa y más despacio. La media es como si hubiera ido siempre igual." }],
      },
    },
    {
      title: "De km/h a m/s",
      beats: 2,
      tutor: {
        say: ["En el Sistema Internacional la velocidad se da en metros por segundo."],
        doubts: [{ id: "36", label: "¿Por qué 3,6?", message: "1 km/h son 1000 m en 3600 s: 1000/3600 = 1/3,6 m/s." }],
      },
    },
    {
      title: "El tiempo de la ruta",
      done: result?.ok === true,
      tutor: {
        say: ["Una ciclista hace una ruta de 36 km a una media de 5 m/s. Ajusta el tiempo que tarda."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Pasa 5 m/s a km/h multiplicando por 3,6. Luego piensa cuántas horas tarda en hacer 36 km a esa velocidad." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq2-26" title="La velocidad media" level="Física y Química · 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · distancia entre tiempo">Rapidez de un viaje</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="v_m = \dfrac{d}{t}" />
                    <p>Un coche recorre 120 km en 2 h.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="v_m = \dfrac{120\ \text{km}}{2\ \text{h}} = 60\ \text{km/h}" />
                    <p>Cada hora, de media, avanza 60 km.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Coche que recorre 120 km en dos horas">
                    <line x1={40} x2={440} y1={180} y2={180} stroke={C.ink} strokeWidth={1.6} />
                    {[0, 1, 2].map((h) => (
                      <g key={h} opacity={beat >= 1 || h === 0 ? 1 : 0.2}>
                        <line x1={60 + h * 170} x2={60 + h * 170} y1={174} y2={186} stroke={C.ink} />
                        <text x={60 + h * 170} y={206} textAnchor="middle" fontSize={12} fill={C.muted}>
                          {`${h * 60} km`}
                        </text>
                        <text x={60 + h * 170} y={226} textAnchor="middle" fontSize={12} fill={C.curve}>
                          {`${h} h`}
                        </text>
                      </g>
                    ))}
                    <Car x={beat >= 1 ? 400 : 100} y={174} />
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · cambiar de unidades">De km/h a m/s</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="72\ \text{km/h} = \dfrac{72\,000\ \text{m}}{3600\ \text{s}} = 20\ \text{m/s}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Atajo: de km/h a m/s se divide entre 3,6; de m/s a km/h se multiplica por 3,6.</p>
                    <Note tone="blue">Andando vas a unos 1,5 m/s; un coche en autopista, a unos 33 m/s.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Conversión entre kilómetros por hora y metros por segundo">
                    <rect x={60} y={120} width={130} height={60} rx={10} fill={`${C.curve}18`} stroke={C.curve} />
                    <text x={125} y={156} textAnchor="middle" fontSize={18} fill={C.curve}>
                      km/h
                    </text>
                    <rect x={290} y={120} width={130} height={60} rx={10} fill={`${C.tangent}18`} stroke={C.tangent} />
                    <text x={355} y={156} textAnchor="middle" fontSize={18} fill={C.tangent}>
                      m/s
                    </text>
                    <path d="M195,135 h90 l-8,-5 m8,5 l-8,5" stroke={C.ink} fill="none" />
                    <text x={240} y={124} textAnchor="middle" fontSize={14} fill={C.ink}>
                      : 3,6
                    </text>
                    <g opacity={beat >= 1 ? 1 : 0.15}>
                      <path d="M285,170 h-90 l8,-5 m-8,5 l8,5" stroke={C.ink} fill="none" />
                      <text x={240} y={196} textAnchor="middle" fontSize={14} fill={C.ink}>
                        · 3,6
                      </text>
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        const solved = result?.ok === true;
        const progress = Math.min(1, 1 / state.hours);
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">El tiempo de la ruta</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una ciclista hace una ruta de 36 km a una velocidad media de 5 m/s. ¿Cuánto tarda?</p>
                <p className="nb-caption">Arrastra el punto del reloj. El cuentakilómetros marca la velocidad media en km/h.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: tiempo de una ruta en bicicleta">
                  <line x1={40} x2={440} y1={140} y2={140} stroke={C.ink} strokeWidth={1.6} />
                  <text x={40} y={164} fontSize={12} fill={C.muted}>
                    0 km
                  </text>
                  <text x={440} y={164} textAnchor="end" fontSize={12} fill={C.muted}>
                    36 km
                  </text>
                  <line x1={40} x2={40 + 400 * progress} y1={140} y2={140} stroke={C.curve} strokeWidth={4} />
                  <text x={240} y={110} textAnchor="middle" fontSize={13} fill={C.muted}>
                    lo que avanza en la primera hora
                  </text>
                  <rect x={160} y={190} width={160} height={40} rx={8} fill="#fffef7" stroke={solved ? C.tangent : C.ink} />
                  <text x={240} y={216} textAnchor="middle" fontSize={16} fill={solved ? C.tangent : C.ink}>
                    {`v ${plainRelation(v.kmh, 1)} km/h`}
                  </text>
                  <Scale x0={110} y={280} width={260} min={0.5} max={4} step={0.5} value={state.hours} label="tiempo" unit="h" color={C.secant} onChange={(h) => setState((s) => (s.hours === h ? s : { hours: h, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
