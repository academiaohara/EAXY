"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { FractionBar, Jump, Mark, NumberLine } from "../naturales-1eso/shared";
import { fr, show } from "../eso2/frac";

/**
 * Reto: construir 1/2 − 5/6 + 1/4 como tres saltos encadenados en doceavos sobre [−1, 1].
 * d1 = +6 (1/2), d2 = −10 (−5/6), d3 = +3 (+1/4) -> total −1/12.
 */
const MIN_T = -12;
const MAX_T = 12;
const LEFT = 52;
const RIGHT = 448;
const xTick = (t: number) => LEFT + ((t - MIN_T) / (MAX_T - MIN_T)) * (RIGHT - LEFT);
const STEP_PX = (RIGHT - LEFT) / (MAX_T - MIN_T);
const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

type State = { d1: number; d2: number; d3: number; checked: boolean };
const INITIAL: State = { d1: 3, d2: -4, d3: 4, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const d1 = Math.round(num(s.d1, INITIAL.d1, MIN_T, MAX_T));
  const d2 = Math.round(num(s.d2, INITIAL.d2, MIN_T - d1, MAX_T - d1));
  const p2 = d1 + d2;
  const d3 = Math.round(num(s.d3, INITIAL.d3, MIN_T - p2, MAX_T - p2));
  return { d1, d2, d3, checked: s.checked === true };
};

/** Comprueba los tres desplazamientos en doceavos para 1/2 − 5/6 + 1/4. */
export function checkSumJumps(d1: number, d2: number, d3: number) {
  if (d1 !== 6) {
    return {
      ok: false,
      message: `El primer salto (+1/2) mide ${show(fr(d1, 12))}. En doceavos, +1/2 equivale a +6/12.`,
    };
  }
  if (d2 !== -10) {
    return {
      ok: false,
      message: `El segundo salto (−5/6) mide ${show(fr(d2, 12))}. Debe retroceder 10/12 desde 6/12 hasta −4/12.`,
    };
  }
  if (d3 !== 3) {
    return {
      ok: false,
      message: `El tercer salto (+1/4) mide ${show(fr(d3, 12))}. Debe avanzar +3/12 desde −4/12 hasta −1/12.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: 6/12 − 10/12 + 3/12 = −1/12.",
  };
}

function JumpArrow({
  from,
  to,
  y,
  color,
  label,
}: {
  from: number;
  to: number;
  y: number;
  color: string;
  label: string;
}) {
  const x1 = xTick(from);
  const x2 = xTick(to);
  const dir = Math.sign(x2 - x1);
  return (
    <g pointerEvents="none">
      <line x1={x1} y1={y} x2={x1} y2={252} stroke={color} strokeOpacity={0.35} strokeDasharray="3 3" />
      <line x1={x1} y1={y} x2={dir ? x2 - 6 * dir : x2} y2={y} stroke={color} strokeWidth={2.5} />
      {dir !== 0 && <path d={`M${x2},${y} l${-8 * dir},-5 v10 z`} fill={color} />}
      <text x={(x1 + x2) / 2} y={y - 18} textAnchor="middle" fontSize={13} fontWeight={600} fill={color}>
        {label}
      </text>
    </g>
  );
}

export default function T02SumaRestaFracciones() {
  const [state, setState] = useNotebookState("n3e-02", INITIAL, validate);
  const result = state.checked ? checkSumJumps(state.d1, state.d2, state.d3) : null;
  const solved = result?.ok === true;

  const p1 = state.d1;
  const p2 = p1 + state.d2;
  const p3 = p2 + state.d3;

  const pages: NotebookPage[] = [
    {
      title: "Mismo denominador y signo",
      beats: 2,
      tutor: {
        say: ["Con igual denominador, se suman o restan los numeradores; si quitas más de lo que tienes, el resultado es negativo."],
        doubts: [
          {
            id: "den",
            label: "¿Por qué no se suman los denominadores?",
            message: "El denominador indica el tamaño de cada parte; al contar cuartos o novenos no cambia el tamaño del trozo.",
          },
        ],
      },
    },
    {
      title: "Distinto denominador: el m.c.m.",
      beats: 3,
      tutor: {
        say: ["Halla el m.c.m. de los denominadores, amplifica cada fracción y opera los numeradores."],
        doubts: [
          {
            id: "simpl",
            label: "¿Siempre se simplifica al final?",
            message: "Sí: por ejemplo, 27/60 se divide entre 3 para dejar la irreducible 9/20.",
          },
        ],
      },
    },
    {
      title: "Varios términos y un entero",
      beats: 3,
      tutor: {
        say: ["Con enteros y varias fracciones, busca un m.c.m. común para todos, incluido el entero como n/1."],
        doubts: [
          {
            id: "entero",
            label: "¿Cómo paso el 2 a sesentavos?",
            message: "Escribe 2 = 2/1 y multiplica arriba y abajo por 60: queda 120/60. Olvidarlo es el error más frecuente.",
          },
        ],
      },
    },
    {
      title: "Reto: saltos en la recta",
      done: solved,
      tutor: {
        say: ["Construye 1/2 − 5/6 + 1/4 encadenando los tres saltos en doceavos desde el 0."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "m.c.m.(2, 6, 4) = 12: +1/2 son +6/12, −5/6 retrocede 10/12 y +1/4 avanza 3/12.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n3e-02"
      title="Suma y resta de fracciones"
      level="3.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const sx = (k: number) => 60 + ((k + 5) / 14) * 360;
          return (
            <>
              <PageHeading eyebrow="Explicar · trozos iguales y signos">Mismo denominador y signo</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Si las fracciones tienen el mismo denominador, se suman o restan los <strong>numeradores</strong> y se conserva el denominador.
                  </p>
                  <Formula tex="\dfrac{2}{4} + \dfrac{3}{4} = \dfrac{5}{4}" />
                  <Reveal at={1} beat={beat}>
                    <p>Si el sustraendo es mayor, el salto cruza el cero y da un resultado negativo:</p>
                    <Formula tex="\dfrac{7}{9} - \dfrac{10}{9} = -\dfrac{3}{9} = -\dfrac{1}{3}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Suma de cuartos y resta con resultado negativo en novenos">
                    {Array.from({ length: 8 }, (_, k) => {
                      const bar = Math.floor(k / 4);
                      const fill = k < 2 ? `${C.curve}66` : k < 5 ? `${C.tangent}66` : "#fffef7";
                      return (
                        <rect key={k} x={70 + (k % 4) * 65} y={40 + bar * 46} width={65} height={34} fill={fill} stroke={C.ink} strokeOpacity={0.5} strokeWidth={1.2} />
                      );
                    })}
                    <rect x={70} y={40} width={260} height={34} fill="none" stroke={C.ink} strokeWidth={2} />
                    <rect x={70} y={86} width={260} height={34} fill="none" stroke={C.ink} strokeWidth={2} />
                    <text x={346} y={63} fontSize={15} fontWeight={600} fill={C.curve}>
                      2/4
                    </text>
                    <text x={346} y={109} fontSize={15} fontWeight={600} fill={C.tangent}>
                      + 3/4 = 5/4
                    </text>

                    {beat >= 1 && (
                      <g>
                        <line x1={48} y1={252} x2={438} y2={252} stroke={C.ink} strokeWidth={1.8} />
                        {[-3, 0, 7, 9].map((k) => (
                          <g key={k}>
                            <line x1={sx(k)} y1={246} x2={sx(k)} y2={258} stroke={C.ink} strokeWidth={1.5} />
                            <text x={sx(k)} y={278} textAnchor="middle" fontSize={13} fill={C.muted}>
                              {k === 0 ? "0" : k === 9 ? "1" : `${k < 0 ? "−" : ""}${Math.abs(k)}/9`}
                            </text>
                          </g>
                        ))}
                        <line x1={sx(0)} y1={212} x2={sx(7) - 6} y2={212} stroke={C.curve} strokeWidth={2.5} />
                        <path d={`M${sx(7)},212 l-8,-5 v10 z`} fill={C.curve} />
                        <text x={(sx(0) + sx(7)) / 2} y={200} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.curve}>
                          +7/9
                        </text>
                        <line x1={sx(7)} y1={174} x2={sx(-3) + 6} y2={174} stroke={INK.red} strokeWidth={2.5} />
                        <path d={`M${sx(-3)},174 l8,-5 v10 z`} fill={INK.red} />
                        <text x={(sx(7) + sx(-3)) / 2} y={162} textAnchor="middle" fontSize={14} fontWeight={600} fill={INK.red}>
                          −10/9
                        </text>
                        <circle cx={sx(-3)} cy={252} r={5.5} fill={INK.red} />
                        <text x={sx(-3)} y={300} textAnchor="middle" fontSize={14} fontWeight={600} fill={INK.red}>
                          −3/9 = −1/3
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 1) {
          return (
            <>
              <PageHeading eyebrow="Explicar · común denominador">Distinto denominador: el m.c.m.</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Octavos y doceavos son trozos de distinto tamaño: no se pueden contar juntos.</p>
                  <Formula tex="\dfrac{5}{8} + \dfrac{7}{12}" />
                  <Reveal at={1} beat={beat}>
                    <p>Con m.c.m.(8, 12) = 24 se parten las dos barras en veinticuatroavos:</p>
                    <Formula tex="\dfrac{5}{8} = \dfrac{15}{24} \qquad \dfrac{7}{12} = \dfrac{14}{24}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Ahora sí se suman los numeradores:</p>
                    <Formula tex="\dfrac{15}{24} + \dfrac{14}{24} = \dfrac{29}{24} = 1 + \dfrac{5}{24}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cinco octavos y siete doceavos pasados a veinticuatroavos">
                    <text x={40} y={44} fontSize={14} fontWeight={600} fill={C.curve}>
                      {beat >= 1 ? "15/24 (= 5/8)" : "5/8"}
                    </text>
                    <FractionBar x={40} y={54} w={260} h={34} d={beat >= 1 ? 24 : 8} n={beat >= 1 ? 15 : 5} color={C.curve} />

                    <text x={40} y={132} fontSize={14} fontWeight={600} fill={C.secant}>
                      {beat >= 1 ? "14/24 (= 7/12)" : "7/12"}
                    </text>
                    <FractionBar x={40} y={142} w={260} h={34} d={beat >= 1 ? 24 : 12} n={beat >= 1 ? 14 : 7} color={C.secant} />

                    {beat >= 2 && (
                      <g>
                        <text x={40} y={214} fontSize={14} fontWeight={600} fill={C.tangent}>
                          Suma: 29/24 = 1 + 5/24
                        </text>
                        <FractionBar x={40} y={224} w={260} h={28} d={24} n={29} color={C.tangent} gap={8} />
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          const total = 137 / 60;
          return (
            <>
              <PageHeading eyebrow="Explicar · el entero también se amplifica">Varios términos y un entero</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>La operación se recorre de izquierda a derecha, como saltos en la recta:</p>
                  <Formula tex="\dfrac{7}{10} - \dfrac{5}{12} + 2" />
                  <Reveal at={1} beat={beat}>
                    <p>Con m.c.m.(10, 12) = 60, todos los saltos se miden en sesentavos. El entero también: 2 = 120/60.</p>
                    <Formula tex="\dfrac{42}{60} - \dfrac{25}{60} + \dfrac{120}{60}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="\dfrac{42 - 25 + 120}{60} = \dfrac{137}{60} = 2 + \dfrac{17}{60}" />
                  </Reveal>
                </div>
                <div>
                  <NumberLine label="Saltos de 7/10, −5/12 y +2 en la recta" min={0} max={3} tick={0.25} every={4} height={300} y={170}>
                    {(line) => (
                      <g pointerEvents="none">
                        <Mark line={line} at={0} />
                        <Jump line={line} from={0} to={0.7} label={beat >= 1 ? "+42/60" : "+7/10"} color={C.curve} />
                        <Jump line={line} from={0.7} to={17 / 60} label={beat >= 1 ? "−25/60" : "−5/12"} color={INK.red} below />
                        <Jump line={line} from={17 / 60} to={total} label={beat >= 1 ? "+120/60" : "+2"} color={C.tangent} />
                        {beat >= 2 && <Mark line={line} at={total} label="137/60" color={C.point} above={false} />}
                      </g>
                    )}
                  </NumberLine>
                </div>
              </div>
            </>
          );
        }

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Saltos en la recta</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Construye paso a paso la operación{" "}
                  <strong>1/2 − 5/6 + 1/4</strong> arrastrando los extremos de los tres saltos sobre la recta en doceavos.
                </p>
                <Note tone="blue">Cada salto empieza donde acabó el anterior. Cada marca fina de la recta es 1/12.</Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: encadenar tres saltos para 1/2 − 5/6 + 1/4">
                  <g pointerEvents="none">
                    <line x1={LEFT - 14} y1={252} x2={RIGHT + 14} y2={252} stroke={C.ink} strokeWidth={1.8} />
                    <path d={`M${RIGHT + 14},252 l-8,-4 v8 z`} fill={C.ink} />
                    {Array.from({ length: MAX_T - MIN_T + 1 }, (_, i) => {
                      const t = MIN_T + i;
                      const major = t % 6 === 0;
                      const px = xTick(t);
                      return (
                        <g key={t}>
                          <line x1={px} y1={52} x2={px} y2={252} stroke="#dbe2f0" strokeWidth={major ? 1.4 : 0.7} />
                          <line x1={px} y1={252 - (major ? 8 : 4)} x2={px} y2={252 + (major ? 8 : 4)} stroke={C.ink} strokeWidth={major ? 1.6 : 1} />
                        </g>
                      );
                    })}
                    {[
                      { t: -12, text: "−1" },
                      { t: -6, text: "−1/2" },
                      { t: 0, text: "0" },
                      { t: 6, text: "1/2" },
                      { t: 12, text: "1" },
                    ].map((m) => (
                      <text key={m.t} x={xTick(m.t)} y={280} textAnchor="middle" fontSize={13} fill={C.muted}>
                        {m.text}
                      </text>
                    ))}
                    <circle cx={xTick(0)} cy={252} r={4.5} fill={C.ink} />
                    <circle cx={xTick(p3)} cy={252} r={5.5} fill={solved ? C.tangent : C.point} />
                  </g>

                  <JumpArrow from={0} to={p1} y={82} color={C.curve} label="1.º: +1/2" />
                  <DraggablePoint
                    x={xTick(p1)}
                    y={82}
                    label="Fin del primer salto (+1/2)"
                    color={C.curve}
                    step={STEP_PX}
                    onMove={(mx) => {
                      const target = clamp(Math.round(MIN_T + ((mx - LEFT) / (RIGHT - LEFT)) * (MAX_T - MIN_T)), MIN_T, MAX_T);
                      setState((s) => {
                        const nextD1 = target;
                        const nextP2 = clamp(nextD1 + s.d2, MIN_T, MAX_T);
                        const nextD2 = nextP2 - nextD1;
                        const nextP3 = clamp(nextP2 + s.d3, MIN_T, MAX_T);
                        return { d1: nextD1, d2: nextD2, d3: nextP3 - nextP2, checked: false };
                      });
                    }}
                  />

                  <JumpArrow from={p1} to={p2} y={138} color={INK.red} label="2.º: −5/6" />
                  <DraggablePoint
                    x={xTick(p2)}
                    y={138}
                    label="Fin del segundo salto (−5/6)"
                    color={INK.red}
                    step={STEP_PX}
                    onMove={(mx) => {
                      const target = clamp(Math.round(MIN_T + ((mx - LEFT) / (RIGHT - LEFT)) * (MAX_T - MIN_T)), MIN_T, MAX_T);
                      setState((s) => {
                        const nextD2 = target - s.d1;
                        const nextP3 = clamp(target + s.d3, MIN_T, MAX_T);
                        return { ...s, d2: nextD2, d3: nextP3 - target, checked: false };
                      });
                    }}
                  />

                  <JumpArrow from={p2} to={p3} y={194} color={solved ? C.tangent : C.point} label="3.º: +1/4" />
                  <DraggablePoint
                    x={xTick(p3)}
                    y={194}
                    label="Fin del tercer salto (+1/4)"
                    color={solved ? C.tangent : C.point}
                    step={STEP_PX}
                    onMove={(mx) => {
                      const target = clamp(Math.round(MIN_T + ((mx - LEFT) / (RIGHT - LEFT)) * (MAX_T - MIN_T)), MIN_T, MAX_T);
                      setState((s) => ({ ...s, d3: target - (s.d1 + s.d2), checked: false }));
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
