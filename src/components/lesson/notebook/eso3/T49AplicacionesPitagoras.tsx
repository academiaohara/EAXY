"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading, Sketch, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { decimalNumber, plainRelation, texRelation } from "../format";
import { es, Feedback, num, tx } from "../derivadas-1bach/shared";

const TEJADO_SRC = "/lesson/notebook/metricos-lugares-3eso/tejado.png";

function TejadoFallback({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <polygon
        points={`${x - 42},${y + 10} ${x + 42},${y + 10} ${x},${y - 24}`}
        fill="#fde68a"
        stroke={C.ink}
        strokeWidth={1.8}
      />
      <rect x={x - 34} y={y + 10} width={68} height={24} fill="#f8fafc" stroke={C.ink} strokeWidth={1.6} />
      <rect x={x - 8} y={y + 16} width={16} height={18} fill="#cbd5e1" stroke={C.ink} strokeWidth={1.2} />
    </g>
  );
}

const R_CHALLENGE = 10;
const snapD = (v: number) => Math.round(num(v, 2, 1, 9));

type State = { d: number; checked: boolean };
const INITIAL: State = { d: 2, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    d: snapD(s.d ?? INITIAL.d),
    checked: s.checked === true,
  };
};

/**
 * Validador puro del reto de cuerda en circunferencia:
 * Circunferencia fija de radio 10 cm; el alumno ajusta la distancia d del centro
 * a la cuerda hasta que la cuerda completa mida 16 cm (mitad = 8 cm ⇒ d = 6 cm).
 */
export function checkChordDistance(d: number) {
  const half = Math.sqrt(Math.max(0, R_CHALLENGE * R_CHALLENGE - d * d));
  const chord = 2 * half;
  if (Math.abs(d - 6) <= 1e-6) {
    return {
      ok: true,
      message: "Conseguido: a 6 cm del centro, la mitad de la cuerda mide √(10² − 6²) = 8 cm y la cuerda completa mide 16 cm.",
    };
  }
  if (d < 6) {
    return {
      ok: false,
      message: `A ${es(d)} cm del centro, la cuerda mide ${decimalNumber(chord).plain} cm (más de 16 cm). Aleja el punto medio M del centro.`,
    };
  }
  return {
    ok: false,
    message: `A ${es(d)} cm del centro, la cuerda solo mide ${decimalNumber(chord).plain} cm (menos de 16 cm). Acerca el punto medio M al centro.`,
  };
}

export default function T49AplicacionesPitagoras() {
  const [state, setState] = useNotebookState("n3e-49", INITIAL, validate);
  const result = state.checked ? checkChordDistance(state.d) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Tangente y cuerda en una circunferencia",
      beats: 3,
      tutor: {
        say: ["El radio al punto de tangencia es perpendicular a la tangente; y el radio perpendicular a una cuerda la parte por la mitad."],
        doubts: [
          {
            id: "mitad",
            label: "¿Por qué partimos la cuerda entre 2?",
            message: "Porque la mediatriz de la cuerda pasa por el centro O y forma dos triángulos rectángulos iguales.",
          },
        ],
      },
    },
    {
      title: "Figuras planas: rombo, trapecio y tejado",
      beats: 3,
      tutor: {
        say: ["Busca un triángulo rectángulo trazando alturas o semidiagonales perpendiculares."],
        doubts: [
          {
            id: "trapecio",
            label: "¿De dónde sale (55 − 37) : 2?",
            message: "Al bajar las dos alturas del trapecio isósceles quedan dos triángulos laterales iguales que reparten la diferencia de bases.",
          },
        ],
      },
    },
    {
      title: "Pitágoras en el espacio: ortoedro",
      beats: 3,
      tutor: {
        say: ["Para cruzar una caja en diagonal de esquina a esquina, aplica Pitágoras primero en la base y luego en vertical."],
        doubts: [
          {
            id: "espacio",
            label: "¿Cuál es la fórmula directa?",
            message: "D² = a² + b² + c², así que D = √(a² + b² + c²).",
          },
        ],
      },
    },
    {
      title: "Reto: cuerda de 16 cm",
      done: solved,
      tutor: {
        say: ["En una circunferencia de radio 10 cm, arrastra M hasta conseguir una cuerda de 16 cm (semicuerda de 8 cm)."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "El radio 10 cm es la hipotenusa y la semicuerda 8 cm es un cateto: d = √(10² − 8²).",
          },
        ],
      },
    },
  ];

  const halfNow = Math.sqrt(Math.max(0, R_CHALLENGE * R_CHALLENGE - state.d * state.d));
  const chordNow = 2 * halfNow;

  return (
    <Notebook
      lessonId="n3e-49"
      title="Aplicaciones del teorema de Pitágoras"
      level="3.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · ángulos rectos en la circunferencia">
                Tangente y cuerda en una circunferencia
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    La recta <strong>tangente</strong> es perpendicular al radio en el punto de contacto T. Si PO = 130 cm y r = 80 cm:
                  </p>
                  <Formula tex="PT = \sqrt{130^2 - 80^2} = \sqrt{10\,500} \approx 102{,}47\text{ cm}" />
                  <Reveal at={1} beat={beat}>
                    <p>
                      La perpendicular desde el centro O a una <strong>cuerda</strong> AB la corta en su punto medio M.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Para r = 15 cm y cuerda AB = 18 cm (mitad MB = 9 cm):</p>
                    <Formula tex="d = \sqrt{15^2 - 9^2} = \sqrt{144} = 12\text{ cm}" />
                  </Reveal>
                </div>
                <div>
                  <svg
                    className="nb-graph"
                    viewBox="0 0 480 320"
                    role="img"
                    aria-label="Triángulo rectángulo con tangente a circunferencia y triángulo rectángulo con mitad de cuerda"
                  >
                    {/* Caso 1: Tangente */}
                    <g>
                      <text x={120} y={32} textAnchor="middle" fontSize={14} fill={C.curve}>
                        1. Tangente y radio (90°)
                      </text>
                      <circle cx={96} cy={156} r={54} fill={`${C.curve}0e`} stroke={C.ink} strokeWidth={1.8} />
                      <polygon points="96,156 124,110 218,168" fill={`${C.curve}22`} stroke={C.curve} strokeWidth={2} />
                      <circle cx={96} cy={156} r={3.5} fill={C.ink} />
                      <circle cx={124} cy={110} r={3.5} fill={C.curve} />
                      <circle cx={218} cy={168} r={3.5} fill={C.point} />
                      <path d="M117,121 L128,128 L135,117" fill="none" stroke={C.ink} strokeWidth={1.4} />
                      <text x={82} y={160} textAnchor="end" fontSize={13} fill={C.ink}>
                        O
                      </text>
                      <text x={125} y={98} textAnchor="middle" fontSize={13} fill={C.curve}>
                        T
                      </text>
                      <text x={224} y={172} fontSize={13} fill={C.point}>
                        P
                      </text>
                      <text x={100} y={132} textAnchor="end" fontSize={12} fill={C.ink}>
                        80
                      </text>
                      <text x={156} y={178} textAnchor="middle" fontSize={12} fill={C.point}>
                        130
                      </text>
                      <text x={176} y={130} fontSize={13} fill={C.curve}>
                        PT ≈ 102,47
                      </text>
                    </g>

                    {/* Caso 2: Cuerda */}
                    {beat >= 1 && (
                      <g>
                        <text x={356} y={32} textAnchor="middle" fontSize={14} fill={C.tangent}>
                          2. Cuerda y distancia al centro
                        </text>
                        <circle cx={356} cy={164} r={74} fill={`${C.tangent}0e`} stroke={C.ink} strokeWidth={1.8} />
                        <line x1={312} y1={104} x2={400} y2={104} stroke={C.ink} strokeWidth={2.4} />
                        <polygon points="356,164 356,104 400,104" fill={`${C.tangent}24`} stroke={C.tangent} strokeWidth={2} />
                        <path d="M356,118 H370 V104" fill="none" stroke={C.ink} strokeWidth={1.4} />
                        <circle cx={356} cy={164} r={3.5} fill={C.ink} />
                        <circle cx={356} cy={104} r={3.5} fill={C.tangent} />
                        <text x={356} y={182} textAnchor="middle" fontSize={13} fill={C.ink}>
                          O
                        </text>
                        <text x={304} y={102} textAnchor="end" fontSize={13} fill={C.ink}>
                          A
                        </text>
                        <text x={408} y={102} fontSize={13} fill={C.ink}>
                          B
                        </text>
                        <text x={356} y={94} textAnchor="middle" fontSize={12} fill={C.tangent}>
                          M
                        </text>
                        <text x={380} y={96} textAnchor="middle" fontSize={12} fill={C.ink}>
                          9
                        </text>
                        <text x={388} y={144} fontSize={12} fill={C.point}>
                          15
                        </text>
                        {beat >= 2 && (
                          <text x={348} y={138} textAnchor="end" fontSize={13} fill={C.tangent}>
                            d = 12
                          </text>
                        )}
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
              <PageHeading eyebrow="Explicar · rombo, trapecio y tejado">
                Triángulos rectángulos en figuras planas
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    En un <strong>rombo</strong> de lado 13 cm y diagonal 24 cm, las diagonales se cortan en perpendicular:
                  </p>
                  <Formula tex="\text{semidiagonal} = \sqrt{13^2 - 12^2} = 5 \;\Rightarrow\; d = 10\text{ cm}" />
                  <Reveal at={1} beat={beat}>
                    <p>
                      En un <strong>trapecio isósceles</strong> de bases 37 y 55 cm y lado 14 cm, cada triángulo lateral tiene base (55 − 37) : 2 = 9 cm:
                    </p>
                    <Formula tex="h = \sqrt{14^2 - 9^2} = \sqrt{115} \approx 10{,}72\text{ cm}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">
                      En un tejado simétrico de 16 m de ancho y faldones de 10 m, la altura central es √(10² − 8²) = 6 m.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg
                    className="nb-graph"
                    viewBox="0 0 480 320"
                    role="img"
                    aria-label="Semidiagonales en rombo, altura en trapecio isósceles y altura en tejado"
                  >
                    {/* Rombo */}
                    <g>
                      <text x={115} y={32} textAnchor="middle" fontSize={14} fill={C.curve}>
                        Rombo (l = 13, D = 24)
                      </text>
                      <polygon points="115,52 192,102 115,152 38,102" fill={`${C.curve}12`} stroke={C.ink} strokeWidth={1.8} />
                      <polygon points="115,102 192,102 115,52" fill={`${C.curve}2a`} />
                      <line x1={38} y1={102} x2={192} y2={102} stroke={C.muted} strokeDasharray="4 4" />
                      <line x1={115} y1={52} x2={115} y2={152} stroke={C.muted} strokeDasharray="4 4" />
                      <path d="M115,90 H127 V102" fill="none" stroke={C.ink} strokeWidth={1.3} />
                      <text x={154} y={118} textAnchor="middle" fontSize={12} fill={C.ink}>
                        12
                      </text>
                      <text x={162} y={74} fontSize={12} fill={C.ink}>
                        13
                      </text>
                      <text x={108} y={82} textAnchor="end" fontSize={13} fill={C.curve}>
                        5
                      </text>
                    </g>

                    {/* Trapecio isósceles */}
                    {beat >= 1 && (
                      <g>
                        <text x={352} y={32} textAnchor="middle" fontSize={14} fill={C.tangent}>
                          Trapecio isósceles
                        </text>
                        <polygon points="292,64 412,64 446,144 258,144" fill={`${C.tangent}12`} stroke={C.ink} strokeWidth={1.8} />
                        <polygon points="258,144 292,144 292,64" fill={`${C.tangent}2a`} />
                        <line x1={292} y1={64} x2={292} y2={144} stroke={C.tangent} strokeWidth={2} strokeDasharray="4 3" />
                        <path d="M292,132 H280 V144" fill="none" stroke={C.ink} strokeWidth={1.3} />
                        <text x={352} y={56} textAnchor="middle" fontSize={12} fill={C.ink}>
                          37
                        </text>
                        <text x={275} y={160} textAnchor="middle" fontSize={12} fill={C.ink}>
                          9
                        </text>
                        <text x={264} y={102} textAnchor="end" fontSize={12} fill={C.ink}>
                          14
                        </text>
                        <text x={300} y={110} fontSize={12} fill={C.tangent}>
                          h ≈ 10,72
                        </text>
                      </g>
                    )}

                    {/* Tejado */}
                    {beat >= 2 && (
                      <g>
                        <Sketch
                          src={TEJADO_SRC}
                          x={124}
                          y={246}
                          w={104}
                          h={76}
                          fallback={<TejadoFallback x={124} y={246} />}
                        />
                        <polygon points="236,274 396,274 316,214" fill={`${C.point}18`} stroke={C.point} strokeWidth={2} />
                        <line x1={316} y1={214} x2={316} y2={274} stroke={C.point} strokeWidth={2} strokeDasharray="4 4" />
                        <path d="M316,262 H328 V274" fill="none" stroke={C.ink} strokeWidth={1.3} />
                        <text x={356} y={292} textAnchor="middle" fontSize={12} fill={C.ink}>
                          8 m
                        </text>
                        <text x={366} y={238} fontSize={12} fill={C.ink}>
                          10 m
                        </text>
                        <text x={308} y={250} textAnchor="end" fontSize={13} fill={C.point}>
                          h = 6 m
                        </text>
                      </g>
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
              <PageHeading eyebrow="Ejemplo desarrollado · geometría en el espacio">
                Diagonal de un ortoedro
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Halla la diagonal interior D de una caja rectangular de <strong>4 m × 3 m × 12 m</strong>:
                  </p>
                  <WorkedSteps
                    id="t49-ortoedro"
                    steps={[
                      {
                        tex: "d = \\sqrt{4^2 + 3^2} = \\sqrt{25} = 5\\text{ m}",
                        reason: "Primero aplicamos Pitágoras en el rectángulo de la base.",
                      },
                      {
                        tex: "D = \\sqrt{d^2 + 12^2} = \\sqrt{5^2 + 12^2} = \\sqrt{169} = 13\\text{ m}",
                        reason: "Después en el triángulo vertical formado por d, la altura y D.",
                      },
                      {
                        tex: "D = \\sqrt{a^2 + b^2 + c^2} = \\sqrt{4^2 + 3^2 + 12^2} = 13\\text{ m}",
                        reason: "En general, el cuadrado de la diagonal espacial suma los cuadrados de las tres aristas.",
                      },
                    ]}
                  />
                </div>
                <div>
                  <svg
                    className="nb-graph"
                    viewBox="0 0 480 320"
                    role="img"
                    aria-label="Ortoedro de 4 por 3 por 12 con diagonal de la base 5 y diagonal espacial 13"
                  >
                    {/* Aristas ocultas */}
                    <line x1={164} y1={222} x2={164} y2={62} stroke={C.muted} strokeWidth={1.6} strokeDasharray="5 4" />
                    <line x1={164} y1={222} x2={344} y2={222} stroke={C.muted} strokeWidth={1.6} strokeDasharray="5 4" />
                    <line x1={164} y1={222} x2={108} y2={266} stroke={C.muted} strokeWidth={1.6} strokeDasharray="5 4" />

                    {/* Ortoedro visible */}
                    <polygon points="108,266 288,266 344,222 344,62 164,62 108,106" fill={`${C.curve}0a`} stroke={C.ink} strokeWidth={2} />
                    <line x1={108} y1={106} x2={288} y2={106} stroke={C.ink} strokeWidth={2} />
                    <line x1={288} y1={106} x2={288} y2={266} stroke={C.ink} strokeWidth={2} />
                    <line x1={288} y1={106} x2={344} y2={62} stroke={C.ink} strokeWidth={2} />

                    {/* Diagonal de la base d */}
                    {beat >= 1 && (
                      <g>
                        <line x1={108} y1={266} x2={344} y2={222} stroke={C.curve} strokeWidth={2.5} />
                        <text x={228} y={236} textAnchor="middle" fontSize={14} fill={C.curve}>
                          d = 5 m
                        </text>
                      </g>
                    )}

                    {/* Diagonal espacial D */}
                    {beat >= 2 && (
                      <g>
                        <polygon points="108,266 344,222 344,62" fill={`${C.tangent}1f`} />
                        <line x1={108} y1={266} x2={344} y2={62} stroke={C.tangent} strokeWidth={2.8} />
                        <path d="M332,224 V212 H344" fill="none" stroke={C.tangent} strokeWidth={1.5} />
                        <text x={210} y={156} textAnchor="end" fontSize={15} fill={C.tangent}>
                          D = 13 m
                        </text>
                      </g>
                    )}

                    {/* Cotas */}
                    <text x={198} y={286} textAnchor="middle" fontSize={14} fill={C.ink}>
                      4 m
                    </text>
                    <text x={328} y={252} fontSize={14} fill={C.ink}>
                      3 m
                    </text>
                    <text x={356} y={146} fontSize={14} fill={C.ink}>
                      12 m
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const ox = 240;
        const oy = 172;
        const scale = 12;
        const mx = ox;
        const my = oy - state.d * scale;
        const halfPx = halfNow * scale;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">
              Cuerda de 16 cm en circunferencia de radio 10
            </PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  La circunferencia tiene radio fijo <strong>r = 10 cm</strong>. Arrastra el punto medio <strong>M</strong> sobre el eje vertical hasta que la cuerda <strong>AB mida 16 cm</strong>.
                </p>
                <Formula
                  tex={String.raw`d = ${tx(state.d)}\text{ cm} \qquad AB${texRelation(chordNow)}\text{ cm}`}
                />
                <Note tone="blue">Cada paso mueve M un centímetro. La mitad de 16 cm es 8 cm.</Note>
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
                  aria-label={`Circunferencia de radio 10 cm con cuerda a distancia ${state.d} cm del centro`}
                >
                  {/* Marcas verticales fijas */}
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((k) => (
                    <g key={k} pointerEvents="none">
                      <line
                        x1={ox - 4}
                        y1={oy - k * scale}
                        x2={ox + 4}
                        y2={oy - k * scale}
                        stroke={C.muted}
                        strokeWidth={1.2}
                      />
                      {k % 2 === 0 && (
                        <text x={ox - 10} y={oy - k * scale + 4} textAnchor="end" fontSize={11} fill={C.muted}>
                          {k}
                        </text>
                      )}
                    </g>
                  ))}

                  <circle
                    cx={ox}
                    cy={oy}
                    r={R_CHALLENGE * scale}
                    fill={`${C.curve}0a`}
                    stroke={C.ink}
                    strokeWidth={2}
                    pointerEvents="none"
                  />

                  {/* Triángulo OMB */}
                  <polygon
                    points={`${ox},${oy} ${mx},${my} ${ox + halfPx},${my}`}
                    fill={solved ? `${C.tangent}24` : `${C.point}1c`}
                    stroke={solved ? C.tangent : C.point}
                    strokeWidth={1.6}
                    pointerEvents="none"
                  />
                  <line
                    x1={ox - halfPx}
                    y1={my}
                    x2={ox + halfPx}
                    y2={my}
                    stroke={solved ? C.tangent : C.curve}
                    strokeWidth={3}
                    pointerEvents="none"
                  />
                  <path
                    d={`M${ox},${my + 12} H${ox + 12} V${my}`}
                    fill="none"
                    stroke={C.ink}
                    strokeWidth={1.4}
                    pointerEvents="none"
                  />

                  <g pointerEvents="none">
                    <circle cx={ox} cy={oy} r={4} fill={C.ink} />
                    <text x={ox} y={oy + 18} textAnchor="middle" fontSize={13} fill={C.ink}>
                      O
                    </text>
                    <circle cx={ox - halfPx} cy={my} r={4} fill={C.curve} />
                    <circle cx={ox + halfPx} cy={my} r={4} fill={C.curve} />
                    <text x={ox - halfPx - 10} y={my + 4} textAnchor="end" fontSize={13} fill={C.curve}>
                      A
                    </text>
                    <text x={ox + halfPx + 10} y={my + 4} fontSize={13} fill={C.curve}>
                      B
                    </text>
                    <text x={ox + 14} y={(oy + my) / 2 + 4} fontSize={13} fill={C.point}>
                      d = {state.d}
                    </text>
                    <text x={ox + halfPx / 2 + 16} y={(oy + my) / 2 + 12} fontSize={13} fill={C.ink}>
                      r = 10
                    </text>
                    <text x={ox + halfPx / 2} y={my - 10} textAnchor="middle" fontSize={13} fill={solved ? C.tangent : C.curve}>
                      MB {plainRelation(halfNow)}
                    </text>
                  </g>

                  <DraggablePoint
                    x={mx}
                    y={my}
                    label="Punto medio M de la cuerda"
                    color={solved ? C.tangent : C.point}
                    step={scale}
                    onMove={(_, py) =>
                      setState((s) => ({
                        ...s,
                        d: snapD((oy - py) / scale),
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
