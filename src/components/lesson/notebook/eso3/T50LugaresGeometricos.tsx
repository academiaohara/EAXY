"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { plainRelation, texRelation } from "../format";
import { es, Feedback, num } from "../derivadas-1bach/shared";

const COMPAS_SRC = "/lesson/notebook/metricos-lugares-3eso/compas.png";
const FAROLA_SRC = "/lesson/notebook/metricos-lugares-3eso/farola.png";

function CompasFallback({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle cx={x} cy={y - 20} r={4} fill="#e2e8f0" stroke={C.ink} strokeWidth={1.6} />
      <line x1={x} y1={y - 16} x2={x - 12} y2={y + 18} stroke={C.ink} strokeWidth={2} strokeLinecap="round" />
      <line x1={x} y1={y - 16} x2={x + 12} y2={y + 18} stroke={C.ink} strokeWidth={2} strokeLinecap="round" />
      <line x1={x - 7} y1={y + 4} x2={x + 7} y2={y + 4} stroke={C.curve} strokeWidth={1.4} />
    </g>
  );
}

function FarolaFallback({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <line x1={x} y1={y + 16} x2={x} y2={y - 12} stroke={C.ink} strokeWidth={2.2} strokeLinecap="round" />
      <polygon points={`${x - 7},${y - 12} ${x + 7},${y - 12} ${x + 5},${y - 20} ${x - 5},${y - 20}`} fill="#fde047" stroke={C.ink} strokeWidth={1.4} />
      <line x1={x - 6} y1={y + 16} x2={x + 6} y2={y + 16} stroke={C.ink} strokeWidth={2.2} strokeLinecap="round" />
    </g>
  );
}

const snapHalf = (v: number, lo: number, hi: number) =>
  Math.round(num(v, 0, lo, hi) * 2) / 2;

type State = {
  circX: number;
  circY: number;
  medX: number;
  medY: number;
  lampX: number;
  lampY: number;
  checked: boolean;
};

const INITIAL: State = {
  circX: 3,
  circY: 1,
  medX: 1,
  medY: 2.5,
  lampX: 2,
  lampY: 2,
  checked: false,
};

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    circX: snapHalf(s.circX ?? INITIAL.circX, -5, 5),
    circY: snapHalf(s.circY ?? INITIAL.circY, -4, 4),
    medX: snapHalf(s.medX ?? INITIAL.medX, -4, 4),
    medY: snapHalf(s.medY ?? INITIAL.medY, -3, 3),
    lampX: snapHalf(s.lampX ?? INITIAL.lampX, -5, 5),
    lampY: snapHalf(s.lampY ?? INITIAL.lampY, -4, 4),
    checked: s.checked === true,
  };
};

/**
 * Validador puro del reto de lugares geométricos:
 * Dos bancos fijos en A(−3, 0) y B(3, 0). La farola P(px, py) debe quedar
 * en la mediatriz de AB (PA = PB, es decir px = 0) y a 5 m de ambos (py = ±4).
 */
export function checkLocusLamp(px: number, py: number) {
  const dA = Math.hypot(px + 3, py);
  const dB = Math.hypot(px - 3, py);
  if (Math.abs(dA - dB) > 0.05) {
    const closer = dA < dB ? "A" : "B";
    return {
      ok: false,
      message: `La farola está más cerca de ${closer} (PA ${plainRelation(dA)} m, PB ${plainRelation(dB)} m). Colócala sobre la mediatriz de AB para que equidiste.`,
    };
  }
  if (Math.abs(dA - 5) > 0.05) {
    const dir = dA < 5 ? "Aléjala" : "Acércala";
    return {
      ok: false,
      message: `Ya está sobre la mediatriz (PA = PB ${plainRelation(dA)} m), pero la distancia debe ser 5 m. ${dir} del segmento AB manteniendo x = 0.`,
    };
  }
  return {
    ok: true,
    message: `Conseguido: en (0, ${es(py)}), la farola equidista de A y de B (en la mediatriz) y está justo a 5 m de cada uno (3² + 4² = 5²).`,
  };
}

export default function T50LugaresGeometricos() {
  const [state, setState] = useNotebookState("n3e-50", INITIAL, validate);
  const result = state.checked ? checkLocusLamp(state.lampX, state.lampY) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Lugar geométrico y circunferencia",
      beats: 3,
      tutor: {
        say: ["Un lugar geométrico reúne todos los puntos que cumplen una condición geométrica, y solo esos."],
        doubts: [
          {
            id: "condicion",
            label: "¿Qué significa «y solo esos»?",
            message: "Que ningún punto fuera de la figura cumple la propiedad: si OP ≠ 4, ese punto no pertenece a la circunferencia de radio 4.",
          },
        ],
      },
    },
    {
      title: "Mediatriz de un segmento",
      beats: 3,
      tutor: {
        say: ["La mediatriz está formada exactamente por los puntos que están a igual distancia de A y de B."],
        doubts: [
          {
            id: "fuera",
            label: "¿Qué ocurre si P sale de la mediatriz?",
            message: "Entonces PA y PB dejan de coincidir: P queda más próximo al extremo de su mismo lado.",
          },
        ],
      },
    },
    {
      title: "Bisectriz y arco capaz",
      beats: 3,
      tutor: {
        say: ["La bisectriz equidista de los lados del ángulo; el arco capaz reúne los puntos desde los que se ve AB bajo un ángulo fijo."],
        doubts: [
          {
            id: "arco",
            label: "¿Qué es el arco capaz de 90°?",
            message: "Es la semicircunferencia de diámetro AB: cualquier punto sobre ella ve el segmento AB formando un ángulo recto de 90°.",
          },
        ],
      },
    },
    {
      title: "Reto: farola a 5 m de A y B",
      done: solved,
      tutor: {
        say: ["Coloca la farola P en el cruce de la mediatriz de AB con las circunferencias de radio 5 m."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Como A(−3, 0) y B(3, 0) están a 6 m entre sí, la mediatriz es x = 0 y por Pitágoras 3² + y² = 5² da y = 4 o y = −4.",
          },
        ],
      },
    },
  ];

  const dLampA = Math.hypot(state.lampX + 3, state.lampY);
  const dLampB = Math.hypot(state.lampX - 3, state.lampY);

  return (
    <Notebook
      lessonId="n3e-50"
      title="Lugares geométricos"
      level="3.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const ox = 230;
          const oy = 170;
          const u = 26;
          const op = Math.hypot(state.circX, state.circY);
          const onCircle = Math.abs(op - 4) <= 0.12;
          return (
            <>
              <PageHeading eyebrow="Explicar · propiedad que define una figura">
                Lugar geométrico y circunferencia
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Un <strong>lugar geométrico</strong> es el conjunto de los puntos del plano que cumplen una propiedad dada, y solo esos.
                  </p>
                  <Formula tex="\text{Circunferencia: } OP = r" />
                  <Reveal at={1} beat={beat}>
                    <p>
                      Los puntos equidistantes de dos rectas paralelas forman otra recta paralela a mitad de camino (<strong>paralela media</strong>).
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">
                      Arrastra P: solo cuando OP = 4 queda sobre la circunferencia de radio 4.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg
                    className="nb-graph"
                    viewBox="0 0 480 320"
                    role="group"
                    aria-label="Circunferencia de radio 4 como lugar geométrico y punto P arrastrable"
                  >
                    <g pointerEvents="none">
                      {Array.from({ length: 11 }, (_, i) => i - 5).map((k) => (
                        <line key={`x-${k}`} x1={ox + k * u} y1={oy - 4 * u} x2={ox + k * u} y2={oy + 4 * u} stroke="#e2e8f0" />
                      ))}
                      {Array.from({ length: 9 }, (_, i) => i - 4).map((k) => (
                        <line key={`y-${k}`} x1={ox - 5 * u} y1={oy - k * u} x2={ox + 5 * u} y2={oy - k * u} stroke="#e2e8f0" />
                      ))}
                      <circle cx={ox} cy={oy} r={4 * u} fill={`${C.curve}12`} stroke={C.curve} strokeWidth={2.2} />
                      <circle cx={ox} cy={oy} r={4} fill={C.ink} />
                      <text x={ox - 10} y={oy + 16} textAnchor="end" fontSize={13} fill={C.ink}>
                        O
                      </text>
                      <Sketch
                        src={COMPAS_SRC}
                        x={62}
                        y={64}
                        w={46}
                        h={54}
                        fallback={<CompasFallback x={62} y={64} />}
                      />

                      {beat >= 1 && (
                        <g>
                          <line x1={328} y1={42} x2={456} y2={42} stroke={C.ink} strokeWidth={1.6} />
                          <line x1={328} y1={66} x2={456} y2={66} stroke={C.tangent} strokeWidth={2} strokeDasharray="5 4" />
                          <line x1={328} y1={90} x2={456} y2={90} stroke={C.ink} strokeWidth={1.6} />
                          <text x={392} y={32} textAnchor="middle" fontSize={12} fill={C.tangent}>
                            paralela media
                          </text>
                        </g>
                      )}

                      <line
                        x1={ox}
                        y1={oy}
                        x2={ox + state.circX * u}
                        y2={oy - state.circY * u}
                        stroke={onCircle ? C.tangent : C.point}
                        strokeWidth={2}
                      />
                      <text
                        x={ox + (state.circX * u) / 2 + 8}
                        y={oy - (state.circY * u) / 2 - 8}
                        fontSize={13}
                        fill={onCircle ? C.tangent : C.point}
                      >
                        OP {plainRelation(op)}
                      </text>
                    </g>

                    {beat >= 2 && (
                      <DraggablePoint
                        x={ox + state.circX * u}
                        y={oy - state.circY * u}
                        label="Punto P"
                        color={onCircle ? C.tangent : C.point}
                        step={u * 0.5}
                        onMove={(mx, my) =>
                          setState((s) => ({
                            ...s,
                            circX: snapHalf((mx - ox) / u, -5, 5),
                            circY: snapHalf((oy - my) / u, -4, 4),
                          }))
                        }
                      />
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 1) {
          const ox = 240;
          const oy = 172;
          const u = 32;
          const ax = -2.5;
          const bx = 2.5;
          const pA = Math.hypot(state.medX - ax, state.medY);
          const pB = Math.hypot(state.medX - bx, state.medY);
          const equal = Math.abs(pA - pB) <= 0.05;
          return (
            <>
              <PageHeading eyebrow="Explicar · puntos equidistantes de dos extremos">
                Mediatriz de un segmento
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    La <strong>mediatriz</strong> de AB es la recta perpendicular a AB por su punto medio:
                  </p>
                  <Formula tex="PA = PB" />
                  <Reveal at={1} beat={beat}>
                    <p>
                      Se traza abriendo el compás con igual radio desde A y desde B: los dos arcos se cortan en puntos que equidistan de ambos extremos.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">
                      Arrastra P: solo sobre la recta morada se igualan PA y PB.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg
                    className="nb-graph"
                    viewBox="0 0 480 320"
                    role="group"
                    aria-label="Mediatriz de un segmento AB con punto P arrastrable"
                  >
                    <g pointerEvents="none">
                      {beat >= 1 && (
                        <>
                          <circle cx={ox + ax * u} cy={oy} r={3.5 * u} fill="none" stroke={C.muted} strokeDasharray="4 4" strokeOpacity={0.7} />
                          <circle cx={ox + bx * u} cy={oy} r={3.5 * u} fill="none" stroke={C.muted} strokeDasharray="4 4" strokeOpacity={0.7} />
                        </>
                      )}
                      <line x1={ox} y1={34} x2={ox} y2={296} stroke={C.point} strokeWidth={2.2} strokeDasharray="6 4" />
                      <line x1={ox + ax * u} y1={oy} x2={ox + bx * u} y2={oy} stroke={C.ink} strokeWidth={2.6} />
                      <path d={`M${ox},${oy - 12} H${ox + 12} V${oy}`} fill="none" stroke={C.ink} strokeWidth={1.3} />
                      <circle cx={ox + ax * u} cy={oy} r={4.5} fill={C.curve} />
                      <circle cx={ox + bx * u} cy={oy} r={4.5} fill={C.curve} />
                      <text x={ox + ax * u - 10} y={oy + 18} textAnchor="end" fontSize={14} fill={C.curve}>
                        A
                      </text>
                      <text x={ox + bx * u + 10} y={oy + 18} fontSize={14} fill={C.curve}>
                        B
                      </text>

                      <line
                        x1={ox + ax * u}
                        y1={oy}
                        x2={ox + state.medX * u}
                        y2={oy - state.medY * u}
                        stroke={equal ? C.tangent : C.curve}
                        strokeWidth={2}
                      />
                      <line
                        x1={ox + bx * u}
                        y1={oy}
                        x2={ox + state.medX * u}
                        y2={oy - state.medY * u}
                        stroke={equal ? C.tangent : INK.red}
                        strokeWidth={2}
                      />
                      <text x={110} y={42} textAnchor="middle" fontSize={14} fill={equal ? C.tangent : C.curve}>
                        PA {plainRelation(pA)}
                      </text>
                      <text x={370} y={42} textAnchor="middle" fontSize={14} fill={equal ? C.tangent : INK.red}>
                        PB {plainRelation(pB)}
                      </text>
                    </g>

                    {beat >= 2 && (
                      <DraggablePoint
                        x={ox + state.medX * u}
                        y={oy - state.medY * u}
                        label="Punto P respecto a AB"
                        color={equal ? C.tangent : C.point}
                        step={u * 0.5}
                        onMove={(mx, my) =>
                          setState((s) => ({
                            ...s,
                            medX: snapHalf((mx - ox) / u, -4, 4),
                            medY: snapHalf((oy - my) / u, -3, 3),
                          }))
                        }
                      />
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
              <PageHeading eyebrow="Explicar · distancias iguales y ángulo constante">
                Bisectriz de un ángulo y arco capaz
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    La <strong>bisectriz</strong> divide un ángulo en dos partes iguales y es el lugar geométrico de los puntos que equidistan de sus lados:
                  </p>
                  <Formula tex="\operatorname{dist}(P, r) = \operatorname{dist}(P, s)" />
                  <Reveal at={1} beat={beat}>
                    <p>
                      La distancia de P a cada recta se mide siempre en <strong>perpendicular</strong>.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      El <strong>arco capaz</strong> de 90° sobre AB es la semicircunferencia de diámetro AB: todos sus puntos ven AB bajo 90°.
                    </p>
                  </Reveal>
                </div>
                <div>
                  <svg
                    className="nb-graph"
                    viewBox="0 0 480 320"
                    role="img"
                    aria-label="Bisectriz de un ángulo con distancias perpendiculares iguales y arco capaz de 90 grados"
                  >
                    {/* Bisectriz (izquierda) */}
                    <g>
                      <text x={125} y={32} textAnchor="middle" fontSize={14} fill={C.curve}>
                        Bisectriz
                      </text>
                      {/* Vértice V=(40, 210), ángulo +-28° */}
                      <line x1={40} y1={210} x2={220} y2={114} stroke={C.ink} strokeWidth={2} />
                      <line x1={40} y1={210} x2={220} y2={258} stroke={C.ink} strokeWidth={2} />
                      <line x1={40} y1={210} x2={226} y2={186} stroke={C.point} strokeWidth={2.2} strokeDasharray="6 4" />
                      <text x={32} y={214} textAnchor="end" fontSize={13} fill={C.ink}>
                        V
                      </text>
                      <text x={208} y={108} fontSize={13} fill={C.ink}>
                        r
                      </text>
                      <text x={208} y={272} fontSize={13} fill={C.ink}>
                        s
                      </text>
                      {beat >= 1 && (
                        <>
                          {/* P en bisectriz (160, 195 aprox) -> proyectado */}
                          <line x1={164} y1={194} x2={146} y2={153} stroke={C.tangent} strokeWidth={2} />
                          <line x1={164} y1={194} x2={156} y2={241} stroke={C.tangent} strokeWidth={2} />
                          <circle cx={164} cy={194} r={4.5} fill={C.point} />
                          <text x={174} y={196} fontSize={13} fill={C.point}>
                            P
                          </text>
                          <text x={128} y={178} fontSize={12} fill={C.tangent}>
                            d₁ = d₂
                          </text>
                        </>
                      )}
                    </g>

                    {/* Arco capaz 90° (derecha) */}
                    {beat >= 2 && (
                      <g>
                        <text x={360} y={32} textAnchor="middle" fontSize={14} fill={C.tangent}>
                          Arco capaz de 90°
                        </text>
                        <path
                          d="M276,220 A84,84 0 0 1 444,220"
                          fill={`${C.tangent}12`}
                          stroke={C.tangent}
                          strokeWidth={2.4}
                        />
                        <line x1={276} y1={220} x2={444} y2={220} stroke={C.ink} strokeWidth={2.2} />
                        <polygon points="276,220 444,220 318,147" fill="none" stroke={C.curve} strokeWidth={1.6} />
                        <polygon points="276,220 444,220 402,147" fill="none" stroke={C.point} strokeWidth={1.6} />
                        <circle cx={318} cy={147} r={4} fill={C.curve} />
                        <circle cx={402} cy={147} r={4} fill={C.point} />
                        <text x={312} y={136} textAnchor="end" fontSize={12} fill={C.curve}>
                          90°
                        </text>
                        <text x={408} y={136} fontSize={12} fill={C.point}>
                          90°
                        </text>
                        <text x={270} y={236} textAnchor="end" fontSize={13} fill={C.ink}>
                          A
                        </text>
                        <text x={450} y={236} fontSize={13} fill={C.ink}>
                          B
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const ox = 240;
        const oy = 166;
        const u = 28;
        const pxA = ox - 3 * u;
        const pxB = ox + 3 * u;
        const pxP = ox + state.lampX * u;
        const pyP = oy - state.lampY * u;
        const equidist = Math.abs(dLampA - dLampB) <= 0.05;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">
              Farola equidistante a 5 m de A y B
            </PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Los bancos <strong>A(−3, 0)</strong> y <strong>B(3, 0)</strong> están separados 6 m. Arrastra la farola <strong>P</strong> hasta situarla en la <strong>mediatriz</strong> de AB y a <strong>5 m</strong> de cada banco.
                </p>
                <Formula
                  tex={String.raw`PA${texRelation(dLampA)}\text{ m} \qquad PB${texRelation(dLampB)}\text{ m}`}
                />
                <Note tone="blue">Cada paso mueve 0,5 m sobre la cuadrícula.</Note>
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
                  aria-label={`Plano con A(-3,0), B(3,0) y farola en (${es(state.lampX)}, ${es(state.lampY)})`}
                >
                  {/* Cuadrícula fija */}
                  {Array.from({ length: 11 }, (_, i) => i - 5).map((x) => (
                    <g key={`gx-${x}`} pointerEvents="none">
                      <line x1={ox + x * u} y1={oy - 4.5 * u} x2={ox + x * u} y2={oy + 4.5 * u} stroke="#bed0e3" strokeOpacity={0.65} />
                      {x % 2 === 0 && (
                        <text x={ox + x * u} y={oy + 18} textAnchor="middle" fontSize={11} fill={C.muted}>
                          {es(x)}
                        </text>
                      )}
                    </g>
                  ))}
                  {Array.from({ length: 9 }, (_, i) => i - 4).map((y) => (
                    <g key={`gy-${y}`} pointerEvents="none">
                      <line x1={ox - 5.5 * u} y1={oy - y * u} x2={ox + 5.5 * u} y2={oy - y * u} stroke="#bed0e3" strokeOpacity={0.65} />
                      {y !== 0 && y % 2 === 0 && (
                        <text x={ox - 8} y={oy - y * u + 4} textAnchor="end" fontSize={11} fill={C.muted}>
                          {es(y)}
                        </text>
                      )}
                    </g>
                  ))}

                  <g pointerEvents="none">
                    <line x1={pxA} y1={oy} x2={pxB} y2={oy} stroke={C.ink} strokeWidth={2.4} />
                    <line
                      x1={pxA}
                      y1={oy}
                      x2={pxP}
                      y2={pyP}
                      stroke={solved ? C.tangent : equidist ? C.curve : INK.red}
                      strokeWidth={2}
                      strokeDasharray="5 4"
                    />
                    <line
                      x1={pxB}
                      y1={oy}
                      x2={pxP}
                      y2={pyP}
                      stroke={solved ? C.tangent : equidist ? C.curve : C.point}
                      strokeWidth={2}
                      strokeDasharray="5 4"
                    />
                    <circle cx={pxA} cy={oy} r={5} fill={C.ink} />
                    <circle cx={pxB} cy={oy} r={5} fill={C.ink} />
                    <text x={pxA - 8} y={oy - 10} textAnchor="end" fontSize={13} fill={C.ink}>
                      A(−3, 0)
                    </text>
                    <text x={pxB + 8} y={oy - 10} fontSize={13} fill={C.ink}>
                      B(3, 0)
                    </text>

                    <Sketch
                      src={FAROLA_SRC}
                      x={pxP}
                      y={pyP - 26}
                      w={34}
                      h={42}
                      fallback={<FarolaFallback x={pxP} y={pyP - 24} />}
                    />
                    <text
                      x={pxP + 16}
                      y={pyP + 4}
                      fontSize={13}
                      fill={solved ? C.tangent : C.point}
                    >
                      P({es(state.lampX)}, {es(state.lampY)})
                    </text>
                  </g>

                  <DraggablePoint
                    x={pxP}
                    y={pyP}
                    label="Farola P"
                    color={solved ? C.tangent : C.point}
                    step={u * 0.5}
                    onMove={(mx, my) =>
                      setState((s) => ({
                        ...s,
                        lampX: snapHalf((mx - ox) / u, -5, 5),
                        lampY: snapHalf((oy - my) / u, -4, 4),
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
