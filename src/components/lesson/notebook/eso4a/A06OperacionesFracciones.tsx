"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { FractionBar, nat } from "../naturales-1eso/shared";
import { fr, show } from "../eso2/frac";

/**
 * Reto: construir 1/6 − (3/4) : (−9/8) en doceavos sobre [−1, 1] (enteros en [-12, 12]).
 * D = (3/4) : (−9/8) = −2/3 = −8/12 (d = −8)
 * R = 1/6 − D = 1/6 − (−2/3) = 5/6 = 10/12 (r = 10)
 */
const MIN_T = -12;
const MAX_T = 12;
const LEFT = 54;
const RIGHT = 446;
const xTick = (t: number) => LEFT + ((t - MIN_T) / (MAX_T - MIN_T)) * (RIGHT - LEFT);
const STEP_PX = (RIGHT - LEFT) / (MAX_T - MIN_T);

type State = { d: number; r: number; checked: boolean };
const INITIAL: State = { d: 8, r: -6, checked: false };
const clampT = (v: unknown, fb: number) => Math.round(num(v, fb, MIN_T, MAX_T));
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    d: clampT(s.d, INITIAL.d),
    r: clampT(s.r, INITIAL.r),
    checked: s.checked === true,
  };
};

/** Comprueba D = (3/4):(−9/8) = −2/3 (−8/12) y R = 1/6 − D = 5/6 (10/12). */
export function checkOperacionCombinada(d: number, r: number) {
  if (d > 0) {
    return {
      ok: false,
      message: `En el cociente D = (3/4) : (−9/8) marcas ${show(fr(d, 12))}. Positivo entre negativo da negativo.`,
    };
  }
  if (d !== -8) {
    return {
      ok: false,
      message: `En D = (3/4) : (−9/8) marcas ${show(fr(d, 12))}. Multiplica por la inversa: (3/4) · (−8/9) = −2/3 = −8/12.`,
    };
  }
  if (r === -6) {
    return {
      ok: false,
      message: "Marcas R = −1/2 (−6/12), como si restaras 2/3. Recuerda que restar un negativo suma: 1/6 − (−2/3) = 1/6 + 2/3.",
    };
  }
  if (r !== 10) {
    return {
      ok: false,
      message: `En el resultado R marcas ${show(fr(r, 12))}. Como 1/6 = 2/12 y −(−8/12) = +8/12, el resultado es 10/12 = 5/6.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: (3/4) : (−9/8) = −2/3 y 1/6 − (−2/3) = 2/12 + 8/12 = 5/6.",
  };
}

export default function A06OperacionesFracciones() {
  const [state, setState] = useNotebookState("n4a-06", INITIAL, validate);
  const result = state.checked ? checkOperacionCombinada(state.d, state.r) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Sumas, restas y producto",
      beats: 3,
      tutor: {
        say: ["Suma y resta necesitan común denominador (m.c.m., incluyendo enteros como n/1); en el producto se multiplican numeradores y denominadores."],
        doubts: [
          {
            id: "entero-suma",
            label: "¿Cómo entra el −5 en 3/4 + 4/5 − 5?",
            message: "Se escribe −5/1 = −100/20 para que tenga el mismo denominador 20 que las otras fracciones.",
          },
        ],
      },
    },
    {
      title: "División e inversa",
      beats: 3,
      tutor: {
        say: ["Dividir entre una fracción es multiplicar por la inversa del divisor, manteniendo la regla de los signos."],
        doubts: [
          {
            id: "dentista",
            label: "¿Cómo paso 1 h y 3/4 a fracción de hora?",
            message: "1 + 3/4 = 7/4 de hora. Repartido entre 15 pacientes da (7/4) : 15 = 7/60 de hora (= 7 min).",
          },
        ],
      },
    },
    {
      title: "Operaciones combinadas",
      beats: 3,
      tutor: {
        say: ["Respeta la jerarquía (paréntesis, productos/cocientes, sumas/restas) y simplifica en cada paso."],
        doubts: [
          {
            id: "hipoteca",
            label: "¿Cómo se aplica en un problema como la hipoteca?",
            message: "Si se aporta 3/10 de 245 000 €, el resto es 1 − 3/10 = 7/10, que son 171 500 €.",
          },
        ],
      },
    },
    {
      title: "Reto: jerarquía en la recta",
      done: solved,
      tutor: {
        say: ["Calcula primero la división D = (3/4) : (−9/8) y después R = 1/6 − D en la recta en doceavos."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "D = (3/4) · (−8/9) = −2/3 = −8/12. Luego R = 1/6 − (−2/3) = 2/12 + 8/12 = 10/12 = 5/6.",
          },
        ],
      },
    },
  ];

  const tracks = [
    { key: "d" as const, val: state.d, label: "D = (3/4) : (−9/8)", color: C.curve, y: 102 },
    { key: "r" as const, val: state.r, label: "R = 1/6 − D", color: INK.red, y: 184 },
  ];

  return (
    <Notebook
      lessonId="n4a-06"
      title="Operaciones con fracciones"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const s = 132;
          const x0 = 290;
          const y0 = 154;
          return (
            <>
              <PageHeading eyebrow="Explicar · común denominador y área">Sumas, restas y producto</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Para sumar o restar, pasa todo al <strong>m.c.m.</strong> de los denominadores (los enteros como 5 = 5/1):
                  </p>
                  <Formula tex="\dfrac{3}{4} + \dfrac{4}{5} - 5 = \dfrac{15 + 16 - 100}{20} = -\dfrac{69}{20}" />
                  <Reveal at={1} beat={beat}>
                    <p>En el producto se multiplican numeradores y denominadores; una fracción propia encoge el factor:</p>
                    <Formula tex="\dfrac{2}{3} \cdot \dfrac{3}{4} = \dfrac{6}{12} = \dfrac{1}{2}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">
                      Tres factores con signo y simplificación previa: <strong>(−3/4) · (8/9) · (−5/6) = +5/9</strong>.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Suma en veinticuatroavos y producto de dos tercios por tres cuartos en un cuadrado">
                    <text x={40} y={34} fontSize={13} fontWeight={600} fill={C.curve}>
                      3/4 − 7/8 + 5/6 = (18 − 21 + 20)/24 = 17/24
                    </text>
                    <FractionBar x={40} y={44} w={360} h={28} d={24} n={17} color={C.curve} />
                    <text x={40} y={96} fontSize={13} fill={C.muted}>
                      17/24 irreducible
                    </text>

                    {beat >= 1 && (
                      <g>
                        <text x={40} y={160} fontSize={13} fontWeight={600} fill={C.tangent}>
                          Área: 2/3 · 3/4 = 6/12 = 1/2
                        </text>
                        <rect x={x0} y={y0} width={(3 * s) / 4} height={s} fill={`${C.curve}38`} />
                        <rect x={x0} y={y0} width={s} height={(2 * s) / 3} fill={`${C.secant}40`} />
                        {[1, 2, 3].map((i) => (
                          <line key={`v${i}`} x1={x0 + (i * s) / 4} y1={y0} x2={x0 + (i * s) / 4} y2={y0 + s} stroke={C.ink} strokeOpacity={0.4} />
                        ))}
                        {[1, 2].map((j) => (
                          <line key={`h${j}`} x1={x0} y1={y0 + (j * s) / 3} x2={x0 + s} y2={y0 + (j * s) / 3} stroke={C.ink} strokeOpacity={0.4} />
                        ))}
                        <rect x={x0} y={y0} width={s} height={s} fill="none" stroke={C.ink} strokeWidth={1.8} />
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={40} y={196} width={226} height={74} rx={8} fill={`${C.tangent}12`} stroke={C.tangent} strokeWidth={1.5} />
                        <text x={153} y={224} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.ink}>
                          (−) · (+) · (−) = (+)
                        </text>
                        <text x={153} y={250} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.tangent}>
                          (−3/4) · (8/9) · (−5/6) = 5/9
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
              <PageHeading eyebrow="Explicar · invertir el divisor">División e inversa</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Dividir entre una fracción equivale a multiplicar por la <strong>inversa</strong> de la segunda:
                  </p>
                  <Formula tex="\dfrac{3}{5} : \left(-\dfrac{9}{10}\right) = \dfrac{3}{5} \cdot \left(-\dfrac{10}{9}\right) = -\dfrac{2}{3}" />
                  <Reveal at={1} beat={beat}>
                    <p>Con un entero, su inversa es 1/n. Un dentista reparte 1 h y 3/4 (= 7/4 h) entre 15 pacientes:</p>
                    <Formula tex="\dfrac{7}{4} : 15 = \dfrac{7}{4} \cdot \dfrac{1}{15} = \dfrac{7}{60}\text{ h} \quad (7\text{ min})" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      Invierte siempre el <strong>divisor</strong> (la segunda fracción), nunca el dividendo.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Inversión del divisor en 3/5 entre −9/10 y reparto de 7/4 h en 15 pacientes">
                    <text x={132} y={76} textAnchor="middle" fontSize={28} fill={C.ink}>3/5</text>
                    <text x={218} y={76} textAnchor="middle" fontSize={26} fill={C.ink}>
                      {beat >= 0 ? "·" : ":"}
                    </text>
                    <text x={312} y={76} textAnchor="middle" fontSize={28} fontWeight={600} fill={C.secant}>
                      (−10/9)
                    </text>
                    <path d="M366,52 C394,58 394,86 366,92" fill="none" stroke={C.secant} strokeWidth={2.2} />
                    <path d="M366,92 l8,-5 v9 z" fill={C.secant} />
                    <text x={240} y={122} textAnchor="middle" fontSize={17} fontWeight={600} fill={C.tangent}>
                      = −30/45 = −2/3
                    </text>

                    {beat >= 1 && (
                      <g>
                        <text x={44} y={170} fontSize={13} fontWeight={600} fill={C.curve}>
                          7/4 de hora : 15 pacientes = 7/60 h por paciente (7 min)
                        </text>
                        <FractionBar x={44} y={182} w={392} h={28} d={15} n={1} color={C.curve} />
                        <text x={240} y={232} textAnchor="middle" fontSize={13} fill={C.muted}>
                          Cada tramo es 1/15 de 7/4 h = 7/60 h
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <text x={240} y={278} textAnchor="middle" fontSize={14} fontWeight={600} fill={INK.red}>
                        No des la vuelta a 3/5: solo se invierte el divisor (−9/10 → −10/9)
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          return (
            <>
              <PageHeading eyebrow="Ejemplo desarrollado · jerarquía">Operaciones combinadas</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Calculamos respetando la jerarquía y simplificando en cada paso:</p>
                  <Formula tex="\left(\dfrac{1}{2} - \dfrac{1}{3} + \dfrac{1}{4}\right) \cdot (-6)" />
                  <Reveal at={1} beat={beat}>
                    <p>1. Paréntesis primero con m.c.m.(2, 3, 4) = 12:</p>
                    <Formula tex="\left(\dfrac{6}{12} - \dfrac{4}{12} + \dfrac{3}{12}\right) = \dfrac{5}{12}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>2. Producto y simplificación final:</p>
                    <Formula tex="\dfrac{5}{12} \cdot (-6) = -\dfrac{30}{12} = -\dfrac{5}{2}" />
                    <Note tone="green">
                      En el piso de {nat(245000)} € con 3/10 al contado, la hipoteca es 7/10 · {nat(245000)} = <strong>{nat(171500)} €</strong>.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Evaluación paso a paso del paréntesis (1/2 − 1/3 + 1/4) y producto por −6">
                    <text x={44} y={40} fontSize={14} fontWeight={600} fill={C.curve}>
                      Paso 1: paréntesis en doceavos
                    </text>
                    <FractionBar x={44} y={54} w={392} h={34} d={12} n={beat >= 1 ? 5 : 6} color={beat >= 1 ? C.point : C.curve} />
                    <text x={240} y={114} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.point}>
                      {beat >= 1 ? "6/12 − 4/12 + 3/12 = 5/12" : "1/2 = 6/12"}
                    </text>

                    {beat >= 2 && (
                      <g>
                        <rect x={44} y={142} width={392} height={74} rx={8} fill={`${INK.red}10`} stroke={INK.red} strokeWidth={1.5} />
                        <text x={240} y={172} textAnchor="middle" fontSize={16} fontWeight={600} fill={INK.red}>
                          Paso 2: (5/12) · (−6) = −30/12 = −5/2
                        </text>
                        <text x={240} y={198} textAnchor="middle" fontSize={14} fill={C.ink}>
                          Primero paréntesis → después productos y cocientes
                        </text>
                        <text x={240} y={260} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.tangent}>
                          Hipoteca: (1 − 3/10) de {nat(245000)} € = {nat(171500)} €
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Jerarquía en la recta</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Calcula siguiendo el orden de operaciones y sitúa en la recta:{" "}
                  <strong>D = (3/4) : (−9/8)</strong> y <strong>R = 1/6 − (3/4) : (−9/8)</strong>.
                </p>
                <Note tone="blue">Cada marca fina vale 1/12. Cuida la regla de los signos y el doble signo menos al restar D.</Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: situar D = (3/4):(−9/8) y R = 1/6 − D en doceavos">
                  <g pointerEvents="none">
                    <line x1={LEFT - 14} y1={256} x2={RIGHT + 14} y2={256} stroke={C.ink} strokeWidth={1.8} />
                    <path d={`M${RIGHT + 14},256 l-8,-4 v8 z`} fill={C.ink} />
                    {Array.from({ length: MAX_T - MIN_T + 1 }, (_, i) => {
                      const t = MIN_T + i;
                      const major = t % 6 === 0;
                      const px = xTick(t);
                      return (
                        <g key={t}>
                          <line x1={px} y1={66} x2={px} y2={256} stroke="#dbe2f0" strokeWidth={major ? 1.4 : 0.7} />
                          <line x1={px} y1={256 - (major ? 8 : 4)} x2={px} y2={256 + (major ? 8 : 4)} stroke={C.ink} strokeWidth={major ? 1.6 : 1} />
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
                      <text key={m.t} x={xTick(m.t)} y={284} textAnchor="middle" fontSize={13} fill={C.muted}>
                        {m.text}
                      </text>
                    ))}
                  </g>

                  {tracks.map((tr) => {
                    const px = xTick(tr.val);
                    const color = solved ? C.tangent : tr.color;
                    const posText = tr.val === 0 ? "0" : `${tr.val < 0 ? "−" : ""}${Math.abs(tr.val)}/12`;
                    return (
                      <g key={tr.key}>
                        <line x1={LEFT} y1={tr.y} x2={RIGHT} y2={tr.y} stroke={C.ink} strokeOpacity={0.18} strokeWidth={2} pointerEvents="none" />
                        <line x1={px} y1={tr.y} x2={px} y2={256} stroke={color} strokeDasharray="4 4" strokeWidth={1.4} pointerEvents="none" />
                        <circle cx={px} cy={256} r={3.5} fill={color} pointerEvents="none" />
                        <text x={LEFT} y={tr.y - 16} fontSize={13} fontWeight={600} fill={color} pointerEvents="none">
                          {tr.label}
                        </text>
                        <text x={px} y={tr.y - 16} textAnchor="middle" fontSize={13} fontWeight={600} fill={color} pointerEvents="none">
                          {posText}
                        </text>
                        <DraggablePoint
                          x={px}
                          y={tr.y}
                          label={tr.label}
                          color={color}
                          step={STEP_PX}
                          onMove={(mx) => {
                            const next = clampT(MIN_T + ((mx - LEFT) / (RIGHT - LEFT)) * (MAX_T - MIN_T), tr.val);
                            setState((s) => ({ ...s, [tr.key]: next, checked: false }));
                          }}
                        />
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
