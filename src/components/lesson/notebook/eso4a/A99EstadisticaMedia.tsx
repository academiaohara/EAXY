"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { Axis, AxisHandle, DotPlot, Mark, scale } from "./estadistica-dibujo";
import { checkEquilibrio, DATOS_MEDIA } from "./estadistica";

export { checkEquilibrio };

type State = { f: number; checked: boolean };
const INITIAL: State = { f: 3, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { f: Math.round(num(s.f, INITIAL.f, 0, 12) * 2) / 2, checked: s.checked === true };
};

const HERMANOS_T = [
  [0, 3],
  [1, 7],
  [2, 4],
  [3, 1],
  [4, 1],
] as const;

export default function A99EstadisticaMedia() {
  const [state, setState] = useNotebookState("n4a-99", INITIAL, validate);
  const result = state.checked ? checkEquilibrio(state.f) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "La media reparte por igual",
      beats: 3,
      tutor: {
        say: ["La media es lo que tocaría a cada dato si se repartiera el total a partes iguales."],
        doubts: [{ id: "equilibrio", label: "¿Por qué se dice que equilibra?", message: "Porque lo que se pasan por arriba unos datos lo compensan los que se quedan por debajo: las desviaciones suman 0." }],
      },
    },
    {
      title: "Media con una tabla",
      beats: 3,
      tutor: {
        say: ["Con una tabla, cada valor se multiplica por las veces que sale antes de sumar."],
        doubts: [{ id: "columna", label: "¿Qué columna añado?", message: "La de fᵢ · xᵢ. Su suma, entre N, es la media." }],
      },
    },
    {
      title: "Media de datos agrupados",
      beats: 3,
      tutor: {
        say: ["Si los datos están agrupados, cada intervalo se sustituye por su marca de clase."],
        doubts: [{ id: "exacta", label: "¿Sale la media exacta?", message: "No: es una aproximación, porque se supone que todos los datos del intervalo valen su marca." }],
      },
    },
    {
      title: "Reto: el punto de equilibrio",
      done: solved,
      tutor: {
        say: ["Arrastra el apoyo bajo la regla hasta que los datos queden en equilibrio."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "El punto de equilibrio es la media: suma los seis datos y divide entre 6." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n4a-99" title="Media con una tabla de frecuencias" level="4.º de ESO A" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0) {
          const towers = DATOS_MEDIA;
          const W = 50;
          const h = (v: number) => v * 18;
          const level = beat >= 1 ? 5 : null;
          return (
            <>
              <PageHeading eyebrow="Explicar · media aritmética">La media reparte por igual</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Seis datos: 2, 3, 3, 5, 7 y 10.</p>
                  <Reveal at={0} beat={beat}>
                    <p>Como torres de bloques suman 30.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Repartidas por igual, cada torre tendría 30 : 6 = 5 bloques.</p>
                    <Formula tex="\bar{x} = \dfrac{\sum x_i}{N} = \dfrac{30}{6} = 5" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">Lo que sobra por encima de 5 (2 + 5 = 7) es lo que falta por debajo (3 + 2 + 2 = 7).</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Torres de 2, 3, 3, 5, 7 y 10 bloques y su media">
                    {towers.map((v, i) => {
                      const x = 60 + i * (W + 14);
                      return (
                        <g key={i}>
                          <rect x={x} y={290 - h(v)} width={W} height={h(v)} fill={`${C.curve}33`} stroke={C.curve} />
                          {beat >= 2 && v > 5 && <rect x={x} y={290 - h(v)} width={W} height={h(v - 5)} fill={`${C.secant}66`} />}
                          {beat >= 2 && v < 5 && <rect x={x} y={290 - h(5)} width={W} height={h(5 - v)} fill="none" stroke={C.secant} strokeDasharray="4 3" />}
                          <text x={x + W / 2} y={308} textAnchor="middle" fontSize={13} fill={C.muted}>
                            {v}
                          </text>
                        </g>
                      );
                    })}
                    {level !== null && (
                      <g>
                        <line x1={50} x2={440} y1={290 - h(level)} y2={290 - h(level)} stroke={C.point} strokeWidth={2.4} />
                        <text x={444} y={294 - h(level)} fontSize={14} fontWeight={700} fill={C.point}>
                          x̄ = 5
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · media ponderada">Media con una tabla</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Número de hermanos de 16 alumnos.</p>
                  <Reveal at={0} beat={beat}>
                    <p>Se añade la columna f<sub>i</sub> · x<sub>i</sub>: cada valor por las veces que sale.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\sum f_i x_i = 0 + 7 + 8 + 3 + 4 = 22" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="\bar{x} = \dfrac{\sum f_i x_i}{N} = \dfrac{22}{16} = 1{,}375" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tabla de frecuencias con la columna fi·xi">
                    <g fontSize={16}>
                      {["xᵢ", "fᵢ", "fᵢ · xᵢ"].map((h, i) => (
                        <text key={h} x={120 + i * 110} y={60} textAnchor="middle" fontWeight={700} fill={[C.ink, C.curve, C.point][i]} opacity={i === 2 && beat < 0 ? 0 : 1}>
                          {h}
                        </text>
                      ))}
                      <line x1={70} x2={400} y1={72} y2={72} stroke={C.muted} />
                      {HERMANOS_T.map(([x, f], r) => (
                        <g key={x}>
                          <text x={120} y={100 + r * 30} textAnchor="middle" fill={C.ink}>
                            {x}
                          </text>
                          <text x={230} y={100 + r * 30} textAnchor="middle" fill={C.curve}>
                            {f}
                          </text>
                          <text x={340} y={100 + r * 30} textAnchor="middle" fill={C.point}>
                            {f * x}
                          </text>
                        </g>
                      ))}
                      <line x1={70} x2={400} y1={245} y2={245} stroke={C.muted} />
                      <text x={120} y={272} textAnchor="middle" fontWeight={700} fill={C.ink}>
                        Σ
                      </text>
                      <text x={230} y={272} textAnchor="middle" fontWeight={700} fill={C.curve}>
                        16
                      </text>
                      {beat >= 1 && (
                        <text x={340} y={272} textAnchor="middle" fontWeight={700} fill={C.point}>
                          22
                        </text>
                      )}
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · marcas de clase">Media de datos agrupados</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Los 16 tiempos, agrupados en intervalos de 5 minutos.</p>
                  <Reveal at={0} beat={beat}>
                    <p>Marcas de clase 12,5; 17,5; 22,5; 27,5; 32,5 con frecuencias 2, 5, 5, 3, 1.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\bar{x} \approx \dfrac{2 \cdot 12{,}5 + 5 \cdot 17{,}5 + 5 \cdot 22{,}5 + 3 \cdot 27{,}5 + 32{,}5}{16} = \dfrac{340}{16} = 21{,}25" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Con los datos sin agrupar sale 338/16 = 21,125: la marca de clase da una buena aproximación.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Histograma de los tiempos con la media">
                    {(() => {
                      const s = scale(10, 35);
                      const freq = [2, 5, 5, 3, 1];
                      return (
                        <>
                          {freq.map((f, i) => (
                            <g key={i} pointerEvents="none">
                              <rect x={s.sx(10 + 5 * i)} y={260 - f * 30} width={s.sx(15) - s.sx(10)} height={f * 30} fill={`${C.curve}26`} stroke={C.curve} />
                              <circle cx={s.sx(12.5 + 5 * i)} cy={260 - f * 30} r={4} fill={C.point} />
                            </g>
                          ))}
                          <Axis s={s} y={260} step={5} labelEvery={5} />
                          {beat >= 1 && <Mark s={s} y={260} value={21.25} text="x̄ ≈ 21,25" height={190} />}
                        </>
                      );
                    })()}
                  </svg>
                </div>
              </div>
            </>
          );

        const s = scale(0, 12);
        const torque = DATOS_MEDIA.reduce((acc, x) => acc + (x - state.f), 0);
        const ang = Math.max(-9, Math.min(9, torque * 1.5));
        const ink = solved ? C.tangent : C.point;
        const beamY = 200;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">El punto de equilibrio</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Los datos 2, 3, 3, 5, 7 y 10 son pesas iguales sobre una regla. Arrastra el <strong>apoyo</strong> hasta que la regla quede en equilibrio.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((st) => ({ ...st, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: equilibrar la regla con los datos" data-notebook-interactive="true">
                  <g transform={`rotate(${Math.round(ang * 10) / 10} ${s.sx(state.f)} ${beamY})`}>
                    <rect x={s.x0 - 8} y={beamY} width={s.x1 - s.x0 + 16} height={8} rx={3} fill="#d9b77e" stroke="#7a5a2e" />
                    <DotPlot s={s} y={beamY} values={DATOS_MEDIA} r={9} color={C.curve} />
                  </g>
                  <path
                    d={`M${s.sx(state.f)},${beamY + 8} l-14,30 h28 z`}
                    fill={`${ink}44`}
                    stroke={ink}
                    strokeWidth={2}
                    pointerEvents="none"
                  />
                  <Axis s={s} y={280} />
                  <AxisHandle s={s} y={280} value={state.f} label="Apoyo de la regla" color={ink} snap={0.5} onChange={(f) => setState(() => ({ f, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
