"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { LEVEL3, Stator } from "./motor";
import { M31, checkM1, m31N1, rotorFreq, slip } from "./asincrona";
import { es } from "./transformador";

/** Máquinas Eléctricas · Tema 3 · 1. Campo giratorio y deslizamiento. */

/** Fuerza magnetomotriz escalonada de un devanado repartido en seis ranuras por polo, y su fundamental. */
const MMF = (k: number) =>
  Array.from({ length: 12 }, (_, i) => i)
    .flatMap((i) => {
      const level = Math.round(Math.sin(((i + 0.5) / 12) * 2 * Math.PI) * 3) / 3;
      return [
        [40 + (i / 12) * 410, 160 - 60 * k * level],
        [40 + ((i + 1) / 12) * 410, 160 - 60 * k * level],
      ];
    })
    .map(([x, y], i) => `${i ? "L" : "M"}${Math.round(x * 100) / 100},${Math.round(y * 100) / 100}`)
    .join(" ");
const SINE = (k: number) =>
  Array.from({ length: 61 }, (_, i) => i / 60)
    .map((t, i) => `${i ? "L" : "M"}${Math.round((40 + t * 410) * 100) / 100},${Math.round((160 - 62 * k * Math.sin(t * 2 * Math.PI)) * 100) / 100}`)
    .join(" ");

type State = { n: number; checked: boolean };
const INITIAL: State = { n: 1350, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return typeof s.n === "number" && s.n >= M31.min && s.n <= M31.max ? { n: s.n, checked: s.checked === true } : INITIAL;
};

/** Eje de velocidades del reto: de 1 300 a 1 500 r/min entre x = 50 y x = 430. */
const AX = { x0: 50, x1: 430, y: 270 };
const toX = (n: number) => AX.x0 + ((n - M31.min) / (M31.max - M31.min)) * (AX.x1 - AX.x0);
const toN = (x: number) => {
  const raw = M31.min + ((x - AX.x0) / (AX.x1 - AX.x0)) * (M31.max - M31.min);
  return Math.round(Math.max(M31.min, Math.min(M31.max, raw)) / M31.step) * M31.step;
};

export default function M01Campo() {
  const [state, setState] = useNotebookState("me3-01", INITIAL, validate);
  const result = state.checked ? checkM1(state.n) : null;
  const solved = result?.ok === true;
  const s = slip(m31N1, state.n);
  const f2 = rotorFreq(state.n);

  const pages: NotebookPage[] = [
    { title: "Un campo que gira solo", beats: 3 },
    { title: "El rotor se queda atrás", beats: 2 },
    { title: "Dos formas de crear un campo giratorio", beats: 2 },
    { title: "Devanados distribuidos y armónicos", beats: 2 },
    { title: "Cómo se calcula: deslizamiento y frecuencia del rotor" },
    { title: "Reto: 2 Hz en el rotor", done: solved },
  ];

  return (
    <Notebook lessonId="me3-01" title="Campo giratorio y deslizamiento" level={LEVEL3} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · tres bobinas y tres corrientes">Un campo que gira solo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El estátor tiene tres bobinas separadas 120° en el espacio. Alimentadas con corrientes trifásicas, desfasadas 120° en el tiempo, cada una crea un campo que late.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La suma de los tres no late: tiene siempre el mismo tamaño y <strong>gira</strong>. En un tercio de periodo avanza un tercio de vuelta.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex={String.raw`n_1 = \frac{60\,f}{p}\ \text{(r/min)}`} />
                    <Note tone="blue">Si se cruzan dos fases cualesquiera, el campo gira al revés: así se invierte el sentido de un motor.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Estátor con tres bobinas y el campo giratorio">
                    <Stator cx={240} cy={165} r={105} field={-120 * beat} />
                    <text x={240} y={310} textAnchor="middle" fontSize={13} fill={C.point}>{["corriente máxima en U", "un tercio de periodo después: máxima en V", "y luego en W: el campo da la vuelta"][beat]}</text>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · sin diferencia de velocidad no hay par">El rotor se queda atrás</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El campo corta las barras de la jaula e induce en ellas corrientes; el campo tira de esas corrientes y arrastra el rotor. Si el rotor alcanzara el campo, dejaría de cortarlo y no habría par.</p>
                    <Formula tex={String.raw`s = \frac{n_1 - n}{n_1}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El rotor ve pasar el campo a n₁ − n: sus corrientes tienen una frecuencia mucho menor que la de red.</p>
                    <Formula tex={String.raw`f_2 = s\,f`} />
                    <Note tone="purple">En marcha normal s vale entre el 1 % y el 6 %. En el arranque, s = 1 y f₂ = f.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="El campo y el rotor giran a velocidades distintas">
                    <Stator cx={240} cy={150} r={105} field={20} rotor={beat >= 1 ? 0 : 12} />
                    <text x={240} y={300} textAnchor="middle" fontSize={13} fill={C.secant}>{beat >= 1 ? "el rotor va por detrás del campo" : "campo (morado) y rotor (naranja)"}</text>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · bobinas fijas o un imán que gira">Dos formas de crear un campo giratorio</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Con bobinas fijas:</strong> tres bobinas desfasadas 120° en el espacio, alimentadas con tres corrientes desfasadas 120° en el tiempo. El campo gira sin que se mueva nada, a n₁ = 60·f/p. Es lo que hace el estátor.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Moviendo un imán:</strong> un imán, o un electroimán alimentado con continua, que se hace girar mecánicamente. Es el rotor de una síncrona. La máquina da par cuando los dos campos giran a la misma velocidad.</p>
                    <Note tone="blue">En el motor de inducción el rotor no crea su campo con continua: lo induce el del estátor, y por eso necesita deslizamiento.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Estátor trifásico con campo giratorio y un imán que se hace girar">
                    <Stator cx={130} cy={160} r={70} field={60} />
                    <text x={130} y={300} textAnchor="middle" fontSize={13} fill={C.ink}>corrientes trifásicas</text>
                    {beat >= 1 && (
                      <g>
                        <g transform="rotate(-30 360 160)">
                          <rect x={300} y={145} width={60} height={30} fill={C.derivative} opacity={0.8} />
                          <rect x={360} y={145} width={60} height={30} fill={C.curve} opacity={0.8} />
                          <text x={330} y={166} textAnchor="middle" fontSize={14} fill="#fff" fontWeight={700}>S</text>
                          <text x={390} y={166} textAnchor="middle" fontSize={14} fill="#fff" fontWeight={700}>N</text>
                        </g>
                        <path d="M410,80 A90,90 0 0 1 450,170" fill="none" stroke={C.point} strokeWidth={2.4} />
                        <polygon points="450,170 443,156 457,158" fill={C.point} />
                        <text x={360} y={300} textAnchor="middle" fontSize={13} fill={C.ink}>imán movido por la turbina</text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Explicar · repartir el devanado">Devanados distribuidos y armónicos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Una fase no es una sola bobina: se reparte en varias ranuras por polo y con el paso acortado. Así la fuerza magnetomotriz en el entrehierro, que con una sola bobina sería rectangular, se acerca a una senoide.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Lo que queda son armónicos de espacio (quinto, séptimo…), y salen de la forma del devanado. La corriente solo cambia la amplitud: con más corriente crecen la fundamental y los armónicos en la misma proporción.</p>
                    <Note tone="blue">El porcentaje de armónicos de espacio no depende de la carga: se reduce con el diseño del devanado.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Fuerza magnetomotriz de una bobina y de un devanado distribuido">
                    <line x1={40} y1={160} x2={450} y2={160} stroke={C.muted} />
                    <path d="M40,160 L40,100 L245,100 L245,220 L450,220 L450,160" fill="none" stroke={C.muted} strokeWidth={2} strokeDasharray="6 4" />
                    <path d={MMF(1)} fill="none" stroke={C.curve} strokeWidth={3} />
                    <path d={SINE(1)} fill="none" stroke={C.tangent} strokeWidth={1.6} strokeDasharray="3 3" />
                    {beat >= 1 && <path d={MMF(1.45)} fill="none" stroke={C.point} strokeWidth={2.4} />}
                    <text x={245} y={290} textAnchor="middle" fontSize={13} fill={C.ink}>
                      {beat >= 1 ? "más corriente: la misma forma, más grande" : "una bobina (discontinua) y devanado repartido"}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 4)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula · fórmula y proceso">Cómo se calcula: deslizamiento y frecuencia del rotor</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos: polos, frecuencia y velocidad del motor (o su deslizamiento). Se piden la velocidad del campo, el deslizamiento y la frecuencia del rotor.</p>
                  <p className="nb-caption">Los problemas con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="me3-01-calculo"
                  steps={[
                    { tex: String.raw`n_1 = \frac{60\,f}{p}`, reason: "Velocidad del campo giratorio, con p pares de polos." },
                    { tex: String.raw`s = \frac{n_1 - n}{n_1}`, reason: "Deslizamiento: lo que se queda atrás el rotor, en fracción de la velocidad del campo." },
                    { tex: String.raw`f_2 = s\,f`, reason: "Frecuencia de las corrientes del rotor: muy baja en marcha normal." },
                    { tex: String.raw`n = n_1\,(1 - s)`, reason: "Al revés, con el deslizamiento se saca la velocidad. Si se cruzan dos fases, el campo cambia de sentido." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Reto: 2 Hz en el rotor</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un motor de 4 polos está conectado a una red de 50 Hz. Con su carga, las corrientes de la jaula son de 2 Hz. Pon el rotor a su velocidad.</p>
                <p className="nb-caption">Arrastra la velocidad del rotor sobre el eje.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((st) => ({ ...st, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: velocidad del rotor de un motor de 4 polos">
                  <Stator cx={240} cy={120} r={80} field={0} rotor={-300 * s} />
                  <line x1={AX.x0} x2={AX.x1} y1={AX.y} y2={AX.y} stroke={C.muted} strokeWidth={2} />
                  {[1300, 1350, 1400, 1450, 1500].map((n) => (
                    <g key={n}>
                      <line x1={toX(n)} x2={toX(n)} y1={AX.y - 5} y2={AX.y + 5} stroke={C.muted} />
                      <text x={toX(n)} y={AX.y + 22} textAnchor="middle" fontSize={11} fill={n === 1500 ? C.point : C.muted}>{n === 1500 ? "n₁ = 1 500" : es(n, 0)}</text>
                    </g>
                  ))}
                  <text x={20} y={235} fontSize={13} fill={solved ? C.tangent : C.ink}>{`s ${plainRelation(s * 100, 1)} % · f₂ ${plainRelation(f2, 2)} Hz`}</text>
                  <DraggablePoint
                    x={toX(state.n)}
                    y={AX.y}
                    label={`velocidad del rotor: ${es(state.n, 0)} r/min`}
                    color={C.secant}
                    step={(M31.step / (M31.max - M31.min)) * (AX.x1 - AX.x0)}
                    onMove={(mx) => {
                      const n = toN(mx);
                      setState((st) => (st.n === n ? st : { n, checked: false }));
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
