"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { plainRelation, texRelation } from "../format";
import { es, Feedback, num } from "../derivadas-1bach/shared";

const ANTENA_SRC = "/lesson/notebook/metricos-lugares-3eso/antena-parabolica.png";

function AntenaFallback({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <path d={`M${x - 24},${y - 10} Q${x},${y + 22} ${x + 24},${y - 10}`} fill="#e2e8f0" stroke={C.ink} strokeWidth={2} />
      <line x1={x} y1={y + 6} x2={x} y2={y - 14} stroke={C.ink} strokeWidth={1.6} />
      <circle cx={x} cy={y - 15} r={3.5} fill={C.point} stroke={C.ink} strokeWidth={1.2} />
      <line x1={x - 10} y1={y + 22} x2={x + 10} y2={y + 22} stroke={C.ink} strokeWidth={2} />
      <line x1={x} y1={y + 10} x2={x} y2={y + 22} stroke={C.ink} strokeWidth={2} />
    </g>
  );
}

const snapHalf = (v: number, lo: number, hi: number) =>
  Math.round(num(v, 0, lo, hi) * 2) / 2;
const snapInt = (v: number, lo: number, hi: number) =>
  Math.round(num(v, 0, lo, hi));

type State = {
  ex: number;
  ey: number;
  px: number;
  py: number;
  cpx: number;
  cpy: number;
  cqx: number;
  cqy: number;
  checked: boolean;
};

const INITIAL: State = {
  ex: 0,
  ey: 4,
  px: 4,
  py: 2,
  cpx: 0,
  cpy: 2,
  cqx: 4,
  cqy: 0,
  checked: false,
};

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    ex: snapHalf(s.ex ?? INITIAL.ex, -5.5, 5.5),
    ey: snapHalf(s.ey ?? INITIAL.ey, -4.5, 4.5),
    px: snapHalf(s.px ?? INITIAL.px, -5, 5),
    py: snapHalf(s.py ?? INITIAL.py, -1.5, 4.5),
    cpx: snapInt(s.cpx ?? INITIAL.cpx, -6, 6),
    cpy: snapInt(s.cpy ?? INITIAL.cpy, -5, 5),
    cqx: snapInt(s.cqx ?? INITIAL.cqx, -6, 6),
    cqy: snapInt(s.cqy ?? INITIAL.cqy, -5, 5),
    checked: s.checked === true,
  };
};

/**
 * Validador puro del reto de cónicas:
 * Focos F(−3, 0) y F'(3, 0), constante d = 10 (PF + PF' = 10).
 * P y Q deben pertenecer a la elipse en ejes distintos (uno en eje vertical (0, ±4)
 * y otro en eje horizontal (±5, 0)), cumpliendo |px| ≠ |qx|.
 */
export function checkEllipseVertices(px: number, py: number, qx: number, qy: number) {
  const sumP = Math.hypot(px + 3, py) + Math.hypot(px - 3, py);
  const sumQ = Math.hypot(qx + 3, qy) + Math.hypot(qx - 3, qy);

  if (Math.abs(sumP - 10) > 0.05) {
    const pos = sumP < 10 ? "dentro" : "fuera";
    return {
      ok: false,
      message: `Para P(${es(px)}, ${es(py)}), la suma PF + PF' es ${plainRelation(sumP).replace(/^= /, "")} ≠ 10: P queda por ${pos} de la elipse.`,
    };
  }
  if (Math.abs(sumQ - 10) > 0.05) {
    const pos = sumQ < 10 ? "dentro" : "fuera";
    return {
      ok: false,
      message: `Para Q(${es(qx)}, ${es(qy)}), la suma QF + QF' es ${plainRelation(sumQ).replace(/^= /, "")} ≠ 10: Q queda por ${pos} de la elipse.`,
    };
  }
  if (Math.abs(Math.abs(px) - Math.abs(qx)) < 0.5) {
    return {
      ok: false,
      message: "Ambos puntos están sobre el mismo eje de la elipse. Coloca uno en el eje vertical y el otro en el eje horizontal.",
    };
  }
  return {
    ok: true,
    message: `Conseguido: P(${es(px)}, ${es(py)}) y Q(${es(qx)}, ${es(qy)}) cumplen PF + PF' = 10 en los dos ejes de la elipse.`,
  };
}

export default function T51Conicas() {
  const [state, setState] = useNotebookState("n3e-51", INITIAL, validate);
  const result = state.checked
    ? checkEllipseVertices(state.cpx, state.cpy, state.cqx, state.cqy)
    : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "La elipse como lugar geométrico",
      beats: 3,
      tutor: {
        say: ["En una elipse, si sumas las distancias de cualquier punto P a los dos focos, el total es siempre constante."],
        doubts: [
          {
            id: "jardinero",
            label: "¿Por qué funciona el truco de la cuerda?",
            message: "Porque la cuerda atada a F y F' mantiene fija la longitud total PF + PF' al tensarla con el lápiz.",
          },
        ],
      },
    },
    {
      title: "La parábola: foco y directriz",
      beats: 3,
      tutor: {
        say: ["La parábola reúne los puntos que están a igual distancia del foco F y de la recta directriz d."],
        doubts: [
          {
            id: "antena",
            label: "¿Por qué las antenas son parabólicas?",
            message: "Todo rayo paralelo al eje rebota hacia el foco F, concentrando la señal en un único receptor.",
          },
        ],
      },
    },
    {
      title: "La hipérbola: dos ramas",
      beats: 3,
      tutor: {
        say: ["En la hipérbola lo constante es la diferencia de distancias a los focos: |PF − PF'| = d."],
        doubts: [
          {
            id: "valor-abs",
            label: "¿Por qué lleva valor absoluto?",
            message: "En una rama PF > PF' y en la otra PF' > PF; el valor absoluto recoge las dos ramas con una sola fórmula.",
          },
        ],
      },
    },
    {
      title: "Reto: dos vértices de una elipse",
      done: solved,
      tutor: {
        say: ["Con focos en (−3, 0) y (3, 0), coloca P y Q en ejes distintos cumpliendo PF + PF' = 10."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "En el eje vertical (x = 0) buscas √(3² + y²) = 5; en el eje horizontal (y = 0), la suma hasta (−3, 0) y (3, 0) vale 10 en (±5, 0).",
          },
        ],
      },
    },
  ];

  const sumChallengeP = Math.hypot(state.cpx + 3, state.cpy) + Math.hypot(state.cpx - 3, state.cpy);
  const sumChallengeQ = Math.hypot(state.cqx + 3, state.cqy) + Math.hypot(state.cqx - 3, state.cqy);

  return (
    <Notebook
      lessonId="n3e-51"
      title="Las cónicas como lugares geométricos"
      level="3.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const ox = 240;
          const oy = 172;
          const u = 26;
          const dF1 = Math.hypot(state.ex + 3, state.ey);
          const dF2 = Math.hypot(state.ex - 3, state.ey);
          const sum = dF1 + dF2;
          const onEllipse = Math.abs(sum - 10) <= 0.12;
          return (
            <>
              <PageHeading eyebrow="Explicar · suma de distancias constante">
                La elipse
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Al cortar un cono por un plano se obtienen las cuatro <strong>cónicas</strong>: circunferencia, elipse, parábola e hipérbola.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Dados dos <strong>focos</strong> F y F′, la <strong>elipse</strong> es el lugar geométrico de los puntos con suma constante:
                    </p>
                    <Formula tex="PF + PF' = d" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">
                      Arrastra P: en esta elipse de focos (±3, 0) y d = 10, solo sobre la curva se cumple PF + PF′ = 10.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg
                    className="nb-graph"
                    viewBox="0 0 480 320"
                    role="group"
                    aria-label="Elipse de focos (-3, 0) y (3, 0) con punto P arrastrable"
                  >
                    <g pointerEvents="none">
                      <ellipse
                        cx={ox}
                        cy={oy}
                        rx={5 * u}
                        ry={4 * u}
                        fill={`${C.curve}10`}
                        stroke={C.curve}
                        strokeWidth={2.2}
                      />
                      <circle cx={ox - 3 * u} cy={oy} r={4.5} fill={C.ink} />
                      <circle cx={ox + 3 * u} cy={oy} r={4.5} fill={C.ink} />
                      <text x={ox - 3 * u} y={oy + 18} textAnchor="middle" fontSize={13} fill={C.ink}>
                        F(−3, 0)
                      </text>
                      <text x={ox + 3 * u} y={oy + 18} textAnchor="middle" fontSize={13} fill={C.ink}>
                        F′(3, 0)
                      </text>

                      {beat >= 1 && (
                        <>
                          <line
                            x1={ox - 3 * u}
                            y1={oy}
                            x2={ox + state.ex * u}
                            y2={oy - state.ey * u}
                            stroke={onEllipse ? C.tangent : C.point}
                            strokeWidth={2}
                          />
                          <line
                            x1={ox + 3 * u}
                            y1={oy}
                            x2={ox + state.ex * u}
                            y2={oy - state.ey * u}
                            stroke={onEllipse ? C.tangent : C.point}
                            strokeWidth={2}
                          />
                          <text x={240} y={34} textAnchor="middle" fontSize={14} fill={onEllipse ? C.tangent : C.point}>
                            PF {plainRelation(dF1).replace(/^= /, "")} + PF′ {plainRelation(dF2).replace(/^= /, "")} {plainRelation(sum)}
                          </text>
                        </>
                      )}
                    </g>

                    {beat >= 2 && (
                      <DraggablePoint
                        x={ox + state.ex * u}
                        y={oy - state.ey * u}
                        label="Punto P respecto a la elipse"
                        color={onEllipse ? C.tangent : C.point}
                        step={u * 0.5}
                        onMove={(mx, my) =>
                          setState((s) => ({
                            ...s,
                            ex: snapHalf((mx - ox) / u, -5.5, 5.5),
                            ey: snapHalf((oy - my) / u, -4.5, 4.5),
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
          const ox = 215;
          const oy = 210;
          const u = 26;
          const pf = Math.hypot(state.px, state.py - 2);
          const pd = Math.abs(state.py + 2);
          const onParab = Math.abs(pf - pd) <= 0.12;
          const pathD = Array.from({ length: 49 }, (_, i) => {
            const x = -5 + (i / 48) * 10;
            const y = (x * x) / 8;
            return `${i === 0 ? "M" : "L"}${(ox + x * u).toFixed(1)},${(oy - y * u).toFixed(1)}`;
          }).join(" ");

          return (
            <>
              <PageHeading eyebrow="Explicar · foco y recta directriz">
                La parábola
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Dados un punto <strong>F</strong> (foco) y una recta <strong>d</strong> (directriz), la <strong>parábola</strong> reúne los puntos que equidistan de ambos:
                  </p>
                  <Formula tex="PF = \operatorname{dist}(P, d)" />
                  <Reveal at={1} beat={beat}>
                    <p>
                      Por esta geometría, las <strong>antenas parabólicas</strong> reflejan las ondas paralelas exactamente hacia el foco F.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">
                      Arrastra P: en (0, 0) o (±4, 2) la distancia al foco y a la directriz coinciden.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg
                    className="nb-graph"
                    viewBox="0 0 480 320"
                    role="group"
                    aria-label="Parábola con foco F(0, 2), directriz y = -2 y punto P arrastrable"
                  >
                    <g pointerEvents="none">
                      <line x1={52} y1={oy + 2 * u} x2={378} y2={oy + 2 * u} stroke={C.ink} strokeWidth={2.2} />
                      <text x={386} y={oy + 2 * u + 4} fontSize={13} fill={C.ink}>
                        directriz d
                      </text>
                      <path d={pathD} fill="none" stroke={C.curve} strokeWidth={2.4} />
                      <circle cx={ox} cy={oy - 2 * u} r={4.5} fill={C.curve} />
                      <text x={ox - 10} y={oy - 2 * u - 8} textAnchor="end" fontSize={13} fill={C.curve}>
                        F
                      </text>

                      {beat >= 1 && (
                        <Sketch
                          src={ANTENA_SRC}
                          x={426}
                          y={84}
                          w={68}
                          h={64}
                          fallback={<AntenaFallback x={426} y={84} />}
                        />
                      )}

                      <line
                        x1={ox}
                        y1={oy - 2 * u}
                        x2={ox + state.px * u}
                        y2={oy - state.py * u}
                        stroke={onParab ? C.tangent : C.point}
                        strokeWidth={2}
                      />
                      <line
                        x1={ox + state.px * u}
                        y1={oy - state.py * u}
                        x2={ox + state.px * u}
                        y2={oy + 2 * u}
                        stroke={onParab ? C.tangent : INK.red}
                        strokeWidth={2}
                        strokeDasharray="4 4"
                      />
                      <text x={180} y={34} textAnchor="middle" fontSize={14} fill={onParab ? C.tangent : C.point}>
                        PF {plainRelation(pf)} · dist(P, d) {plainRelation(pd)}
                      </text>
                    </g>

                    {beat >= 2 && (
                      <DraggablePoint
                        x={ox + state.px * u}
                        y={oy - state.py * u}
                        label="Punto P respecto a la parábola"
                        color={onParab ? C.tangent : C.point}
                        step={u * 0.5}
                        onMove={(mx, my) =>
                          setState((s) => ({
                            ...s,
                            px: snapHalf((mx - ox) / u, -5, 5),
                            py: snapHalf((oy - my) / u, -1.5, 4.5),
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
          const ox = 240;
          const oy = 172;
          const u = 22;
          const branch = (sign: 1 | -1) =>
            Array.from({ length: 41 }, (_, i) => {
              const t = -1.2 + (i / 40) * 2.4;
              const x = sign * 3 * Math.cosh(t);
              const y = 4 * Math.sinh(t);
              return `${i === 0 ? "M" : "L"}${(ox + x * u).toFixed(1)},${(oy - y * u).toFixed(1)}`;
            }).join(" ");

          // P1 en rama derecha: (5, 16/3 ≈ 5.33) -> usa (3, 0) o t=0.8: x=4.01, y=3.55
          const p1x = 3 * Math.cosh(0.8);
          const p1y = 4 * Math.sinh(0.8);
          const p2x = -3;
          const p2y = 0;

          return (
            <>
              <PageHeading eyebrow="Explicar · diferencia de distancias constante">
                La hipérbola y resumen de cónicas
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Dados dos focos F y F′, la <strong>hipérbola</strong> es el lugar geométrico de los puntos cuya diferencia de distancias es constante:
                  </p>
                  <Formula tex="|PF - PF'| = d" />
                  <Reveal at={1} beat={beat}>
                    <p>
                      Consta de <strong>dos ramas</strong> simétricas: en la derecha PF &gt; PF′ y en la izquierda PF′ &gt; PF.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      Resumen: elipse (+), hipérbola (− en valor absoluto) y parábola (foco = directriz).
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg
                    className="nb-graph"
                    viewBox="0 0 480 320"
                    role="img"
                    aria-label="Hipérbola de dos ramas con focos F y F prima y diferencia constante igual a 6"
                  >
                    <line x1={30} y1={oy} x2={450} y2={oy} stroke="#cbd5e1" strokeWidth={1.2} />
                    <path d={branch(1)} fill="none" stroke={C.curve} strokeWidth={2.4} />
                    <path d={branch(-1)} fill="none" stroke={C.curve} strokeWidth={2.4} />
                    <circle cx={ox - 5 * u} cy={oy} r={4.5} fill={C.ink} />
                    <circle cx={ox + 5 * u} cy={oy} r={4.5} fill={C.ink} />
                    <text x={ox - 5 * u} y={oy + 18} textAnchor="middle" fontSize={13} fill={C.ink}>
                      F(−5, 0)
                    </text>
                    <text x={ox + 5 * u} y={oy + 18} textAnchor="middle" fontSize={13} fill={C.ink}>
                      F′(5, 0)
                    </text>

                    {beat >= 1 && (
                      <g>
                        <line x1={ox - 5 * u} y1={oy} x2={ox + p1x * u} y2={oy - p1y * u} stroke={C.point} strokeWidth={1.8} />
                        <line x1={ox + 5 * u} y1={oy} x2={ox + p1x * u} y2={oy - p1y * u} stroke={C.point} strokeWidth={1.8} />
                        <circle cx={ox + p1x * u} cy={oy - p1y * u} r={4.5} fill={C.point} />
                        <text x={ox + p1x * u + 8} y={oy - p1y * u} fontSize={12} fill={C.point}>
                          P (PF − PF′ = 6)
                        </text>

                        <circle cx={ox + p2x * u} cy={oy - p2y * u} r={4.5} fill={C.tangent} />
                        <text x={ox + p2x * u - 8} y={oy - 12} textAnchor="end" fontSize={12} fill={C.tangent}>
                          Q (PF′ − PF = 6)
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <text x={240} y={36} textAnchor="middle" fontSize={14} fill={C.curve}>
                        Focos (±5, 0) · |PF − PF′| = 6
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const ox = 240;
        const oy = 166;
        const u = 26;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">
              Dos vértices de la elipse
            </PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Dados los focos <strong>F(−3, 0)</strong> y <strong>F′(3, 0)</strong>, arrastra <strong>P</strong> y <strong>Q</strong> sobre la cuadrícula para colocar dos vértices de la elipse de constante <strong>d = 10</strong>, uno en cada eje.
                </p>
                <Formula
                  tex={String.raw`PF+PF'${texRelation(sumChallengeP)} \qquad QF+QF'${texRelation(sumChallengeQ)}`}
                />
                <Note tone="blue">Cada paso mueve una unidad entera sobre la cuadrícula.</Note>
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
                  aria-label={`Cuadrícula con focos (-3, 0) y (3, 0) y puntos P(${state.cpx}, ${state.cpy}) y Q(${state.cqx}, ${state.cqy})`}
                >
                  {Array.from({ length: 13 }, (_, i) => i - 6).map((x) => (
                    <g key={`ex-${x}`} pointerEvents="none">
                      <line x1={ox + x * u} y1={oy - 5 * u} x2={ox + x * u} y2={oy + 5 * u} stroke="#bed0e3" strokeOpacity={0.65} />
                      {x % 2 === 0 && (
                        <text x={ox + x * u} y={oy + 16} textAnchor="middle" fontSize={11} fill={C.muted}>
                          {es(x)}
                        </text>
                      )}
                    </g>
                  ))}
                  {Array.from({ length: 11 }, (_, i) => i - 5).map((y) => (
                    <g key={`ey-${y}`} pointerEvents="none">
                      <line x1={ox - 6 * u} y1={oy - y * u} x2={ox + 6 * u} y2={oy - y * u} stroke="#bed0e3" strokeOpacity={0.65} />
                      {y !== 0 && y % 2 === 0 && (
                        <text x={ox - 8} y={oy - y * u + 4} textAnchor="end" fontSize={11} fill={C.muted}>
                          {es(y)}
                        </text>
                      )}
                    </g>
                  ))}

                  <g pointerEvents="none">
                    <line x1={ox - 6 * u} y1={oy} x2={ox + 6 * u} y2={oy} stroke={C.ink} strokeOpacity={0.35} strokeWidth={1.6} />
                    <line x1={ox} y1={oy - 5 * u} x2={ox} y2={oy + 5 * u} stroke={C.ink} strokeOpacity={0.35} strokeWidth={1.6} />

                    {solved && (
                      <ellipse
                        cx={ox}
                        cy={oy}
                        rx={5 * u}
                        ry={4 * u}
                        fill={`${C.tangent}14`}
                        stroke={C.tangent}
                        strokeWidth={2.2}
                        strokeDasharray="6 4"
                      />
                    )}

                    {/* Segmentos de P */}
                    <line x1={ox - 3 * u} y1={oy} x2={ox + state.cpx * u} y2={oy - state.cpy * u} stroke={C.point} strokeWidth={1.6} strokeDasharray="4 4" />
                    <line x1={ox + 3 * u} y1={oy} x2={ox + state.cpx * u} y2={oy - state.cpy * u} stroke={C.point} strokeWidth={1.6} strokeDasharray="4 4" />

                    {/* Segmentos de Q */}
                    <line x1={ox - 3 * u} y1={oy} x2={ox + state.cqx * u} y2={oy - state.cqy * u} stroke={C.curve} strokeWidth={1.6} strokeDasharray="4 4" />
                    <line x1={ox + 3 * u} y1={oy} x2={ox + state.cqx * u} y2={oy - state.cqy * u} stroke={C.curve} strokeWidth={1.6} strokeDasharray="4 4" />

                    <circle cx={ox - 3 * u} cy={oy} r={4.5} fill={C.ink} />
                    <circle cx={ox + 3 * u} cy={oy} r={4.5} fill={C.ink} />
                    <text x={ox - 3 * u} y={oy - 10} textAnchor="middle" fontSize={12} fill={C.ink}>
                      F
                    </text>
                    <text x={ox + 3 * u} y={oy - 10} textAnchor="middle" fontSize={12} fill={C.ink}>
                      F′
                    </text>

                    <text x={ox + state.cpx * u + 10} y={oy - state.cpy * u - 10} fontSize={13} fill={solved ? C.tangent : C.point}>
                      P({es(state.cpx)}, {es(state.cpy)})
                    </text>
                    <text x={ox + state.cqx * u + 10} y={oy - state.cqy * u + 16} fontSize={13} fill={solved ? C.tangent : C.curve}>
                      Q({es(state.cqx)}, {es(state.cqy)})
                    </text>
                  </g>

                  <DraggablePoint
                    x={ox + state.cpx * u}
                    y={oy - state.cpy * u}
                    label="Punto P"
                    color={solved ? C.tangent : C.point}
                    step={u}
                    onMove={(mx, my) =>
                      setState((s) => ({
                        ...s,
                        cpx: snapInt((mx - ox) / u, -6, 6),
                        cpy: snapInt((oy - my) / u, -5, 5),
                        checked: false,
                      }))
                    }
                  />
                  <DraggablePoint
                    x={ox + state.cqx * u}
                    y={oy - state.cqy * u}
                    label="Punto Q"
                    color={solved ? C.tangent : C.curve}
                    step={u}
                    onMove={(mx, my) =>
                      setState((s) => ({
                        ...s,
                        cqx: snapInt((mx - ox) / u, -6, 6),
                        cqy: snapInt((oy - my) / u, -5, 5),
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
