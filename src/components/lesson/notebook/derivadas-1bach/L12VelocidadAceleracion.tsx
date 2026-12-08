"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { useTween } from "../tween";
import { C, Curve, Line, PointOnCurve, Tag } from "../kit";
import { es, Feedback, num } from "./shared";

/** Lanzamiento vertical: altura en metros a los t segundos. */
const h = (t: number) => (t < 0 || t > 8 ? NaN : 40 * t - 5 * t * t);
const v = (t: number) => 40 - 10 * t;

type State = { t: number; s: number; checked: boolean };
const INITIAL: State = { t: 1, s: 2, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    t: num(s.t, 1, 0, 8),
    s: num(s.s, 2, 0, 8),
    checked: s.checked === true,
  };
};

/** Reto: el instante en que el objeto baja a 20 m/s es t = 6. */
export function checkSpeed(t: number) {
  const vel = v(t);
  if (Math.abs(vel + 20) < 1e-6)
    return {
      ok: true,
      message: "Conseguido: v(6) = 40 − 60 = −20 m/s. Está a h(6) = 60 m y bajando.",
    };
  return {
    ok: false,
    message:
      vel > -20
        ? `En t = ${es(t)} s la tangente es menos empinada que el tramo de referencia: v = ${es(vel)} m/s. Avanza en el tiempo.`
        : `En t = ${es(t)} s la tangente es más empinada que el tramo de referencia: v = ${es(vel)} m/s. Retrocede.`,
  };
}

export default function L12VelocidadAceleracion() {
  const [state, setState] = useNotebookState("d1b-12", INITIAL, validate);
  const result = state.checked ? checkSpeed(state.s) : null;

  const pages: NotebookPage[] = [
    {
      title: "La velocidad es una pendiente",
      beats: 3,
      tutor: {
        say: ["En una gráfica posición-tiempo, la pendiente de la tangente es la velocidad en ese instante."],
        doubts: [
          {
            id: "media",
            label: "¿Y la velocidad media?",
            message: "Es la pendiente de una secante: la tasa de variación media.",
            detail: ["La velocidad instantánea es el límite de las velocidades medias cuando el intervalo se hace muy pequeño."],
          },
        ],
      },
    },
    {
      title: "Derivadas sucesivas",
      beats: 3,
      tutor: {
        say: ["Si derivas la velocidad obtienes la aceleración: cuánto cambia la velocidad por segundo."],
        doubts: [
          {
            id: "unidades",
            label: "¿Qué unidades tiene cada una?",
            message: "Posición en m, velocidad en m/s y aceleración en m/s².",
            detail: ["Cada derivada divide entre una unidad de tiempo más."],
          },
        ],
      },
    },
    {
      title: "El signo de la velocidad",
      beats: 3,
      beatMs: 3000,
      tutor: {
        say: ["Mira la pelota: sube, se para un instante y baja."],
        doubts: [
          {
            id: "negativa",
            label: "¿Qué significa una velocidad negativa?",
            message: "Que la altura disminuye: el objeto baja.",
            detail: ["v = h′. Si h′ < 0, h decrece. La rapidez es el valor absoluto: a los 6 s va a 20 m/s hacia abajo."],
          },
          {
            id: "parada",
            label: "Si v = 0, ¿la aceleración también es 0?",
            message: "No. En la cima v = 0 pero a = −10 m/s².",
            detail: ["La gravedad sigue frenando y la velocidad pasa de positiva a negativa."],
          },
        ],
      },
    },
    {
      title: "Reto: bajando a 20 m/s",
      done: result?.ok === true,
      tutor: {
        say: ["Busca el instante en que la pendiente de la tangente es −20."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Compara la tangente con el tramo naranja de la esquina.",
            detail: ["Ese tramo baja 20 m en 1 s: tiene pendiente −20. Cuando la tangente sea paralela, ya está."],
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="d1b-12"
      title="Velocidad y aceleración"
      level="1.º de Bachillerato"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const t = state.t,
            ht = h(t),
            vt = v(t);
          return (
            <>
              <PageHeading eyebrow="Explicar · la derivada en movimiento">
                La velocidad es una pendiente
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">
                    Lanzamos un objeto hacia arriba: h(t) = 40t − 5t² metros a
                    los t segundos. Mueve P.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <p>
                      En t = {es(t, 2)} s la tangente tiene pendiente {es(vt, 2)}:
                      en ese instante el objeto va a {es(vt, 2)} m/s.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex={String.raw`v(t)=h'(t)=40-10t`} />
                    <Note tone="green">La velocidad instantánea es la derivada de la posición.</Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Altura del objeto con la tangente en P" xMin={-0.4} xMax={8.4} yMin={-8} yMax={95} xLabel="t" yLabel="h">
                    {(plot) => (
                      <>
                        <Curve plot={plot} f={h} />
                        {beat >= 1 && (
                          <>
                            <Line plot={plot} through={[t, ht]} slope={vt} color={C.tangent} dashed />
                            <path
                              d={`M ${plot.x(t)} ${plot.y(ht)} H ${plot.x(t + 1)} V ${plot.y(ht + vt)}`}
                              fill="none"
                              stroke={C.tangent}
                              strokeWidth={2}
                            />
                          </>
                        )}
                        <PointOnCurve plot={plot} f={h} x={t} name="P" color={C.curve} side={-1} min={0} max={8} step={0.25} onMove={(t) => setState((s) => ({ ...s, t }))} />
                      </>
                    )}
                  </CartesianPlane>
                  <p className="nb-caption">Verde: en 1 segundo la tangente sube (o baja) lo que marca v.</p>
                </div>
              </div>
            </>
          );
        }
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Reglas · derivar dos veces">Posición, velocidad y aceleración</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex={String.raw`v(t)=e'(t)\qquad a(t)=v'(t)=e''(t)`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p className="nb-lead">e(t) = 1,2t + 0,08t² (m, s)</p>
                    <Formula tex={String.raw`\begin{aligned}v(t)&=1{,}2+0{,}16\,t,\quad v(1)=1{,}36\ \text{m/s}\\a(t)&=0{,}16\ \text{m/s}^2\end{aligned}`} />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p className="nb-lead">Un coche: e(t) = 20t + 0,5t² (km, h)</p>
                    <Formula tex={String.raw`v(t)=20+t,\quad v(4)=24\ \text{km/h}`} />
                    <p className="nb-caption">Llega a 120 km/h cuando 20 + t = 120, en t = 100 h.</p>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Velocidad del objeto lanzado: v(t) = 40 − 10t" xMin={-0.4} xMax={8.4} yMin={-45} yMax={45} xLabel="t" yLabel="v">
                    {(plot) => (
                      <>
                        <Curve plot={plot} f={(t) => (t < 0 || t > 8 ? NaN : v(t))} color={C.derivative} />
                        <path d={`M ${plot.x(1)} ${plot.y(30)} H ${plot.x(2)} V ${plot.y(20)}`} fill="none" stroke={C.point} strokeWidth={2} />
                        <Tag plot={plot} x={2} y={25} text="a = −10" color={C.point} side={1} dy={5} />
                      </>
                    )}
                  </CartesianPlane>
                  <p className="nb-caption">La pendiente de v es la aceleración: aquí, la gravedad.</p>
                </div>
              </div>
            </>
          );
        if (page === 2) return <BallSheet beat={beat} />;
        const s = state.s,
          hs = h(s);
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">
              ¿Cuándo baja a 20 m/s?
            </PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Arrastra P hasta el instante en que el objeto baja a 20 m/s:
                  su tangente debe ser paralela al tramo naranja.
                </p>
                <p className="nb-caption">P se mueve de 0,25 en 0,25 s.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((x) => ({ ...x, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <CartesianPlane label="Reto: instante con velocidad −20 m/s" xMin={-0.4} xMax={9.6} yMin={-8} yMax={95} xLabel="t" yLabel="h">
                  {(plot) => (
                    <>
                      <Curve plot={plot} f={h} />
                      <path d={`M ${plot.x(8.3)} ${plot.y(85)} L ${plot.x(9.3)} ${plot.y(65)}`} stroke={C.secant} strokeWidth={4} strokeLinecap="round" />
                      <Tag plot={plot} x={8.3} y={85} text="−20 m/s" color={C.secant} side={-1} dy={5} />
                      <Line plot={plot} through={[s, hs]} slope={v(s)} color={C.point} />
                      <PointOnCurve plot={plot} f={h} x={s} name="P" color={C.curve} side={-1} min={0} max={8} step={0.25} onMove={(s) => setState((x) => ({ ...x, s, checked: false }))} />
                    </>
                  )}
                </CartesianPlane>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

const TIMES = [2, 4, 6];

/** La pelota a 2, 4 y 6 segundos, con la flecha de su velocidad. */
function BallSheet({ beat }: { beat: number }) {
  const t = useTween(TIMES[beat]!, beat, 1100);
  const ht = 40 * t - 5 * t * t,
    vt = v(t);
  const Y = (m: number) => 270 - m * 3; // 3 px por metro
  return (
    <>
      <PageHeading eyebrow="Interpretar · subir, pararse y bajar">El signo de la velocidad</PageHeading>
      <div className="nb-columns">
        <div>
          <table className="nb-table">
            <thead>
              <tr>
                <th>t (s)</th>
                <th>h (m)</th>
                <th>v (m/s)</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {TIMES.map((time, i) => (
                <Reveal key={time} at={i} beat={beat} as="tr">
                  <td>{time}</td>
                  <td>{40 * time - 5 * time * time}</td>
                  <td>{es(v(time))}</td>
                  <td>{v(time) > 0 ? "sube" : v(time) < 0 ? "baja" : "parado"}</td>
                </Reveal>
              ))}
            </tbody>
          </table>
          <Reveal at={1} beat={beat}>
            <Formula tex={String.raw`v(4)=0\ \Rightarrow\ h_{\max}=h(4)=80\ \text{m}`} />
          </Reveal>
          <Reveal at={2} beat={beat}>
            <Note tone="purple">v &gt; 0: h crece. v &lt; 0: h decrece. La aceleración es siempre −10 m/s².</Note>
          </Reveal>
        </div>
        <div>
          <svg className="nb-graph" viewBox="0 0 480 300" role="img" aria-label="Pelota lanzada hacia arriba con la flecha de su velocidad">
            <line x1={160} x2={420} y1={Y(0)} y2={Y(0)} stroke={C.muted} strokeWidth={2} />
            {[0, 20, 40, 60, 80].map((m) => (
              <g key={m}>
                <line x1={150} x2={160} y1={Y(m)} y2={Y(m)} stroke={C.muted} />
                <text x={142} y={Y(m) + 5} textAnchor="end" fontSize={14} fill={C.muted}>
                  {m} m
                </text>
              </g>
            ))}
            <line x1={160} x2={160} y1={Y(0)} y2={Y(85)} stroke={C.muted} />
            <circle cx={240} cy={Y(ht)} r={13} fill={C.curve} />
            {Math.abs(vt) > 0.5 && (
              <>
                <line x1={280} x2={280} y1={Y(ht)} y2={Y(ht) - vt * 1.6} stroke={C.derivative} strokeWidth={4} />
                <path
                  d={`M 272 ${Y(ht) - vt * 1.6 + (vt > 0 ? 10 : -10)} L 280 ${Y(ht) - vt * 1.6} L 288 ${Y(ht) - vt * 1.6 + (vt > 0 ? 10 : -10)}`}
                  fill="none"
                  stroke={C.derivative}
                  strokeWidth={4}
                />
              </>
            )}
            <text x={300} y={Y(ht) + 5} fontSize={15} fill={C.derivative}>
              v = {es(vt, 1)} m/s
            </text>
            <text x={300} y={Y(ht) + 25} fontSize={14} fill={C.muted}>
              t = {es(t, 1)} s
            </text>
          </svg>
          <p className="nb-caption">
            Naranja: la velocidad. Su flecha apunta hacia donde se mueve; su
            longitud, a qué ritmo.
          </p>
        </div>
      </div>
    </>
  );
}
