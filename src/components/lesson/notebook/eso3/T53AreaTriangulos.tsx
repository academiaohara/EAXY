"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { plainRelation } from "../format";
import { es, Feedback, num } from "../derivadas-1bach/shared";
import { board, Dot, GridLines } from "../naturales-1eso/geo";

const CARTEL_SRC = "/lesson/notebook/areas-3eso/cartel-triangular.png";

function CartelFallback({ x, y, w = 54 }: { x: number; y: number; w?: number }) {
  const h = w * 0.86;
  return (
    <g pointerEvents="none">
      <polygon
        points={`${x},${y - h * 0.55} ${x + w / 2},${y + h * 0.45} ${x - w / 2},${y + h * 0.45}`}
        fill={`${INK.red}1c`}
        stroke={INK.red}
        strokeWidth={2.6}
        strokeLinejoin="round"
      />
      <polygon
        points={`${x},${y - h * 0.36} ${x + w * 0.34},${y + h * 0.34} ${x - w * 0.34},${y + h * 0.34}`}
        fill="#ffffff"
        stroke={C.ink}
        strokeWidth={1.2}
        strokeLinejoin="round"
      />
    </g>
  );
}

const U = 36;
const OX = 60;
const OY = 286;
const { px, py, unx, uny } = board(U, OX, OY);

const A_PT = [1, 1] as const;
const B_PT = [9, 1] as const;
const MID_X = 5;

type State = { cx: number; cy: number; checked: boolean };
const INITIAL: State = { cx: 2, cy: 6, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    cx: Math.round(num(s.cx, INITIAL.cx, 1, 9)),
    cy: Math.round(num(s.cy, INITIAL.cy, 2, 7)),
    checked: s.checked === true,
  };
};

/**
 * Reto 3.º ESO: sobre base AB = 8 cm, construir un triángulo isósceles (CA = CB)
 * con lados iguales de 5 cm (h = 3 cm, área 12 cm²). Solución única: (5, 4).
 */
export function checkTriangle3(cx: number, cy: number) {
  const ca2 = (cx - A_PT[0]) ** 2 + (cy - A_PT[1]) ** 2;
  const cb2 = (cx - B_PT[0]) ** 2 + (cy - B_PT[1]) ** 2;
  const h = cy - A_PT[1];
  const area = (8 * h) / 2;

  if (ca2 !== cb2) {
    return {
      ok: false,
      message: `Ahora CA ${plainRelation(Math.sqrt(ca2), 2)} cm y CB ${plainRelation(Math.sqrt(cb2), 2)} cm: no es isósceles sobre AB. Lleva C a la vertical del punto medio (x = ${MID_X}).`,
    };
  }
  if (ca2 !== 25) {
    return {
      ok: false,
      message: `Ya es isósceles (CA = CB ${plainRelation(Math.sqrt(ca2), 2)} cm), con altura ${es(h)} cm y área ${es(area)} cm². Ajusta la altura hasta que los lados midan 5 cm (h = √(5² − 4²) = 3 cm).`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: CA = CB = 5 cm, altura h = 3 cm y área (8 · 3) / 2 = 12 cm².",
  };
}

export default function T53AreaTriangulos() {
  const [state, setState] = useNotebookState("n3e-53", INITIAL, validate);
  const result = state.checked ? checkTriangle3(state.cx, state.cy) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Un triángulo es medio paralelogramo",
      beats: 3,
      tutor: {
        say: ["Dos triángulos iguales forman un paralelogramo: el área del triángulo es la mitad del producto base por altura."],
        doubts: [
          {
            id: "paralela",
            label: "¿Cambia el área si muevo el vértice en horizontal?",
            message: "No, mientras el vértice se desplace por una paralela a la base, ni b ni a cambian.",
          },
        ],
      },
    },
    {
      title: "Triángulo rectángulo e isósceles",
      beats: 3,
      tutor: {
        say: ["Cuando falta la altura de un triángulo rectángulo o isósceles, se calcula primero con el teorema de Pitágoras."],
        doubts: [
          {
            id: "mitad-base",
            label: "¿Por qué divido la base entre 2 en el isósceles?",
            message: "Porque la altura trazada desde el vértice desigual cae justo en el punto medio de la base.",
          },
        ],
      },
    },
    {
      title: "Fórmula de Herón",
      beats: 3,
      tutor: {
        say: ["Conociendo los tres lados a, b y c, la fórmula de Herón calcula el área sin hallar la altura."],
        doubts: [
          {
            id: "semiperimetro",
            label: "¿Qué es s en la fórmula?",
            message: "Es el semiperímetro: la mitad del perímetro, s = (a + b + c) / 2.",
          },
        ],
      },
    },
    {
      title: "Reto: isósceles de lado 5 cm y área 12 cm²",
      done: solved,
      tutor: {
        say: ["La base AB mide 8 cm. Arrastra C hasta lograr un triángulo isósceles (CA = CB) con lados iguales de 5 cm."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "La mitad de la base mide 4 cm. Con hipotenusa 5 cm, calcula la altura con √(5² − 4²).",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n3e-53"
      title="Área de los triángulos"
      level="3.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · mitad del paralelogramo">Un triángulo es medio paralelogramo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      El área de un triángulo es la mitad del producto de su <strong>base</strong> b por su{" "}
                      <strong>altura perpendicular</strong> a:
                    </p>
                    <Formula tex="A = \dfrac{b \cdot a}{2}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Al añadir una copia girada 180°, los dos triángulos forman un paralelogramo de área b · a.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">
                      Si el vértice superior se mueve sobre una paralela a la base, la forma cambia, pero ni b ni a cambian: todos esos triángulos tienen la misma área.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Triángulo como mitad de un paralelogramo e invariancia al mover el vértice">
                    {beat >= 2 && (
                      <line x1={60} y1={84} x2={430} y2={84} stroke={C.point} strokeWidth={1.6} strokeDasharray="6 4" />
                    )}
                    <polygon
                      points="90,240 290,240 160,84"
                      fill={`${C.curve}26`}
                      stroke={C.curve}
                      strokeWidth={2.2}
                    />
                    {beat >= 1 && (
                      <polygon
                        points="290,240 360,84 160,84"
                        fill={`${C.secant}24`}
                        stroke={C.secant}
                        strokeWidth={2}
                        strokeDasharray="5 4"
                      />
                    )}
                    {beat >= 2 && (
                      <polygon
                        points="90,240 290,240 390,84"
                        fill="none"
                        stroke={C.tangent}
                        strokeWidth={2}
                        strokeDasharray="4 4"
                      />
                    )}
                    <line x1={160} y1={84} x2={160} y2={240} stroke={C.point} strokeWidth={2} strokeDasharray="4 4" />
                    <rect x={160} y={228} width={11} height={11} fill="none" stroke={C.point} strokeWidth={1.4} />
                    <text x={148} y={166} textAnchor="end" fontSize={14} fill={C.point}>
                      a
                    </text>
                    <text x={190} y={264} textAnchor="middle" fontSize={15} fill={C.ink}>
                      b
                    </text>
                    {beat >= 2 && (
                      <text x={245} y={68} textAnchor="middle" fontSize={13} fill={C.point}>
                        recta paralela a la base (misma altura a)
                      </text>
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
              <PageHeading eyebrow="Explicar · altura mediante Pitágoras">Triángulo rectángulo e isósceles</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      En un <strong>triángulo rectángulo</strong> (hipotenusa 13 cm, cateto 5 cm), el otro cateto hace de altura:
                    </p>
                    <Formula tex="c = \sqrt{13^2 - 5^2} = 12\text{ cm} \;\Rightarrow\; A = \dfrac{5 \cdot 12}{2} = 30\text{ cm}^2" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      En un <strong>isósceles</strong> de base 10 cm y lados iguales de 13 cm, la altura parte la base en dos mitades de 5 cm:
                    </p>
                    <Formula tex="h = \sqrt{13^2 - 5^2} = 12\text{ cm} \;\Rightarrow\; A = \dfrac{10 \cdot 12}{2} = 60\text{ cm}^2" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      Error frecuente: usar el lado oblicuo (13 cm) como altura en lugar de calcular h perpendicular.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Altura del triángulo isósceles calculada con Pitágoras">
                    <polygon
                      points="70,254 310,254 190,66"
                      fill={`${C.curve}1e`}
                      stroke={C.curve}
                      strokeWidth={2.2}
                    />
                    <line x1={190} y1={66} x2={190} y2={254} stroke={C.tangent} strokeWidth={2.4} />
                    <rect x={190} y={242} width={12} height={12} fill="none" stroke={C.tangent} strokeWidth={1.6} />
                    <text x={112} y={152} fontSize={14} fill={C.ink}>
                      13 cm
                    </text>
                    <text x={252} y={152} fontSize={14} fill={C.ink}>
                      13 cm
                    </text>
                    <text x={130} y={276} textAnchor="middle" fontSize={13} fill={C.muted}>
                      5 cm
                    </text>
                    <text x={250} y={276} textAnchor="middle" fontSize={13} fill={C.secant}>
                      5 cm
                    </text>
                    <text x={200} y={178} fontSize={14} fontWeight={600} fill={C.tangent}>
                      h = 12 cm
                    </text>
                    {beat >= 2 && (
                      <line x1={190} y1={66} x2={310} y2={254} stroke={INK.red} strokeWidth={2.6} strokeDasharray="4 3" />
                    )}
                    <Sketch
                      src={CARTEL_SRC}
                      x={404}
                      y={114}
                      w={68}
                      h={64}
                      fallback={<CartelFallback x={404} y={114} w={62} />}
                    />
                    <text x={404} y={166} textAnchor="middle" fontSize={12} fill={C.muted}>
                      señal triangular
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          return (
            <>
              <PageHeading eyebrow="Explicar · solo con los tres lados">Fórmula de Herón</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Si conoces los tres lados a, b y c pero no la altura, calcula primero el <strong>semiperímetro</strong>:
                    </p>
                    <Formula tex="s = \dfrac{a + b + c}{2}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La fórmula de Herón da el área directamente:</p>
                    <Formula tex="A = \sqrt{s(s - a)(s - b)(s - c)}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Ejemplo con lados 11 cm, 13 cm y 20 cm (s = 22 cm):</p>
                    <Formula tex="A = \sqrt{22 \cdot 11 \cdot 9 \cdot 2} = \sqrt{4\,356} = 66\text{ cm}^2" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Triángulo escaleno de lados 11, 13 y 20 cm">
                    <polygon
                      points="74,234 404,234 202,118"
                      fill={`${C.point}1f`}
                      stroke={C.point}
                      strokeWidth={2.4}
                    />
                    <text x={122} y={166} fontSize={15} fill={C.ink}>
                      a = 11 cm
                    </text>
                    <text x={312} y={166} fontSize={15} fill={C.ink}>
                      b = 13 cm
                    </text>
                    <text x={239} y={260} textAnchor="middle" fontSize={15} fill={C.ink}>
                      c = 20 cm
                    </text>
                    {beat >= 1 && (
                      <text x={240} y={64} textAnchor="middle" fontSize={15} fill={C.curve}>
                        s = (11 + 13 + 20) / 2 = 22 cm
                      </text>
                    )}
                    {beat >= 2 && (
                      <text x={240} y={294} textAnchor="middle" fontSize={16} fontWeight={600} fill={C.tangent}>
                        A = 66 cm²
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const { cx, cy } = state;
        const ca = Math.sqrt((cx - A_PT[0]) ** 2 + (cy - A_PT[1]) ** 2);
        const cb = Math.sqrt((cx - B_PT[0]) ** 2 + (cy - B_PT[1]) ** 2);
        const h = cy - A_PT[1];
        const area = (8 * h) / 2;
        const color = solved ? C.tangent : C.curve;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Isósceles de lados 5 cm</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  La base <strong>AB = 8 cm</strong> está fija. Mueve el vértice <strong>C</strong> para construir un triángulo{" "}
                  <strong>isósceles</strong> (CA = CB) cuyos lados iguales midan <strong>5 cm</strong>.
                </p>
                <Note tone="blue">
                  Actual: CA {plainRelation(ca, 2)} cm · CB {plainRelation(cb, 2)} cm · h = {es(h)} cm · A = {es(area)} cm²
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg
                  className="nb-graph"
                  viewBox="0 0 480 320"
                  role="group"
                  aria-label="Reto: construir triángulo isósceles de base 8 cm y lados iguales 5 cm"
                >
                  <g pointerEvents="none">
                    <GridLines u={U} ox={OX} oy={OY} cols={10} rows={7} />
                    <polygon
                      points={`${px(A_PT[0])},${py(A_PT[1])} ${px(B_PT[0])},${py(B_PT[1])} ${px(cx)},${py(cy)}`}
                      fill={`${color}24`}
                      stroke={color}
                      strokeWidth={2.4}
                    />
                    <line
                      x1={px(cx)}
                      y1={py(cy)}
                      x2={px(cx)}
                      y2={py(A_PT[1])}
                      stroke={C.secant}
                      strokeWidth={2}
                      strokeDasharray="5 4"
                    />
                    <rect x={px(cx)} y={py(A_PT[1]) - 10} width={10} height={10} fill="none" stroke={C.secant} strokeWidth={1.4} />
                    <text x={px(MID_X)} y={py(A_PT[1]) + 22} textAnchor="middle" fontSize={14} fill={C.ink}>
                      AB = 8 cm
                    </text>
                    <text x={(px(A_PT[0]) + px(cx)) / 2 - 12} y={(py(A_PT[1]) + py(cy)) / 2 - 4} textAnchor="end" fontSize={13} fill={color}>
                      {plainRelation(ca, 2)}
                    </text>
                    <text x={(px(B_PT[0]) + px(cx)) / 2 + 12} y={(py(B_PT[1]) + py(cy)) / 2 - 4} fontSize={13} fill={color}>
                      {plainRelation(cb, 2)}
                    </text>
                    <text x={px(cx) + 10} y={py((cy + A_PT[1]) / 2)} fontSize={13} fill={C.secant}>
                      h = {es(h)}
                    </text>
                    <Dot x={px(A_PT[0])} y={py(A_PT[1])} name="A" dx={-18} dy={16} />
                    <Dot x={px(B_PT[0])} y={py(B_PT[1])} name="B" dx={8} dy={16} />
                    <text x={px(cx) + 12} y={py(cy) - 8} fontSize={15} fontWeight={600} fill={C.point}>
                      C
                    </text>
                  </g>
                  <DraggablePoint
                    x={px(cx)}
                    y={py(cy)}
                    label="Vértice C"
                    color={C.point}
                    step={U}
                    onMove={(mx, my) =>
                      setState((s) => ({
                        ...s,
                        cx: Math.max(1, Math.min(9, Math.round(unx(mx)))),
                        cy: Math.max(2, Math.min(7, Math.round(uny(my)))),
                        checked: false,
                      }))
                    }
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
