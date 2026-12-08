"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";
import { AngleArc, board, Dot, GridLines } from "../naturales-1eso/geo";

type P = readonly [number, number];

const U = 36;
const OX = 60;
const OY = 286;
const { px, py, unx, uny } = board(U, OX, OY);
const sp = (p: P): P => [px(p[0]), py(p[1])];
const path = (pts: readonly P[]) => `M${pts.map((p) => `${px(p[0])},${py(p[1])}`).join(" L")} Z`;

/** Dirección (grados, antihoraria y con y hacia arriba) de p a q, en coordenadas del tablero. */
const dir = (p: P, q: P) => ((Math.atan2(q[1] - p[1], q[0] - p[0]) * 180) / Math.PI + 360) % 360;

/** Arco del ángulo interior en v entre los lados que van a p y a q. */
function Corner({ v, p, q, r = 20, color, label }: { v: P; p: P; q: P; r?: number; color: string; label?: string }) {
  let from = dir(v, p);
  let to = dir(v, q);
  if ((to - from + 360) % 360 > 180) [from, to] = [to, from];
  return <AngleArc x={px(v[0])} y={py(v[1])} from={from} to={to} r={r} color={color} label={label} />;
}

/** Marcas de lados iguales: `count` rayitas perpendiculares en el punto medio de pq. */
function Ticks({ p, q, count, color = C.ink }: { p: P; q: P; count: number; color?: string }) {
  const [x1, y1] = sp(p);
  const [x2, y2] = sp(q);
  const len = Math.hypot(x2 - x1, y2 - y1);
  const ux = (x2 - x1) / len;
  const uy = (y2 - y1) / len;
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  return (
    <g>
      {Array.from({ length: count }, (_, i) => {
        const off = (i - (count - 1) / 2) * 5;
        const cx = mx + ux * off;
        const cy = my + uy * off;
        return <line key={i} x1={cx - uy * 7} y1={cy + ux * 7} x2={cx + uy * 7} y2={cy - ux * 7} stroke={color} strokeWidth={1.8} />;
      })}
    </g>
  );
}

/** Ángulo recto en el pie f entre la recta (hacia `along`) y la altura (hacia `toward`). */
function RightMark({ f, along, toward, color, s = 9 }: { f: P; along: P; toward: P; color: string; s?: number }) {
  const [fx, fy] = sp(f);
  const unit = (q: P) => {
    const [qx, qy] = sp(q);
    const l = Math.hypot(qx - fx, qy - fy);
    return [(qx - fx) / l, (qy - fy) / l] as const;
  };
  const [ux, uy] = unit(along);
  const [vx, vy] = unit(toward);
  return (
    <path
      d={`M${fx + ux * s},${fy + uy * s} L${fx + (ux + vx) * s},${fy + (uy + vy) * s} L${fx + vx * s},${fy + vy * s}`}
      fill="none"
      stroke={color}
      strokeWidth={1.5}
    />
  );
}

const A: P = [2, 1];
const B: P = [8, 1];
const TARGET_HEIGHT = 2;

const d2 = (p: P, q: P) => (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2;
const dot = (v: P, p: P, q: P) => (p[0] - v[0]) * (q[0] - v[0]) + (p[1] - v[1]) * (q[1] - v[1]);

export function classifyTriangle(a: P, b: P, c: P) {
  const s = [d2(a, b), d2(b, c), d2(c, a)];
  const eq = new Set(s).size;
  const sides = eq === 1 ? "equilátero" : eq === 2 ? "isósceles" : "escaleno";
  const dots = [dot(a, b, c), dot(b, a, c), dot(c, a, b)];
  const angles = dots.some((d) => d === 0) ? "rectángulo" : dots.some((d) => d < 0) ? "obtusángulo" : "acutángulo";
  return { sides, angles };
}

type State = { x: number; y: number; checked: boolean };
const INITIAL: State = { x: 3, y: 6, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    x: Math.round(num(s.x, INITIAL.x, 0, 10)),
    y: Math.round(num(s.y, INITIAL.y, 2, 7)),
    checked: s.checked === true,
  };
};

/** Reto 2.º ESO: triángulo isósceles, obtusángulo y con altura 2 sobre la base AB. */
export function checkTriangle2Eso(x: number, y: number) {
  const { sides, angles } = classifyTriangle(A, B, [x, y]);
  const height = Math.abs(y - A[1]);
  if (sides !== "isósceles") {
    return {
      ok: false,
      message: `Ahora el triángulo es ${sides}: CA y CB no miden lo mismo. Para que sea isósceles sobre la base AB, C tiene que estar a la misma distancia de A y de B, en la vertical del punto medio de AB.`,
    };
  }
  if (x !== 5) {
    return {
      ok: false,
      message: `Ahora es isósceles porque uno de los lados iguales es AB = 6, pero es ${angles}. Busca el isósceles cuyos lados iguales sean CA y CB: C en la vertical del punto medio de AB.`,
    };
  }
  if (angles !== "obtusángulo") {
    return {
      ok: false,
      message: `Ya es isósceles, pero es ${angles}. ${angles === "rectángulo" ? "Con C a altura 3 sobre AB, el ángulo en C mide 90°: baja C para que pase de 90°." : "El ángulo en C es agudo: baja C para abrirlo más de 90°."}`,
    };
  }
  if (height !== TARGET_HEIGHT) {
    return {
      ok: false,
      message: `Es isósceles y obtusángulo, pero su altura sobre AB mide ${es(height)}, no ${es(TARGET_HEIGHT)}.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: CA = CB (isósceles), el ángulo en C pasa de 90° (obtusángulo) y la altura sobre AB mide 2.",
  };
}

export default function E45Triangulos() {
  const [state, setState] = useNotebookState("n2e-45", INITIAL, validate);
  const result = state.checked ? checkTriangle2Eso(state.x, state.y) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Clasificación y suma de ángulos",
      beats: 3,
      tutor: {
        say: ["Un triángulo se clasifica a la vez según sus ángulos y según sus lados, y sus tres ángulos suman siempre 180°."],
        doubts: [
          {
            id: "agudos",
            label: "¿Por qué siempre hay dos agudos?",
            message: "Como los tres ángulos suman 180°, como máximo uno puede medir 90° o más; los otros dos son menores de 90°.",
          },
        ],
      },
    },
    {
      title: "Medianas y baricentro",
      beats: 3,
      tutor: {
        say: ["Cada mediana une un vértice con el punto medio del lado opuesto. Las tres se cortan en el baricentro G, que las divide en proporción 2 : 1."],
        doubts: [
          {
            id: "proporcion",
            label: "¿Qué significa la proporción 2 : 1?",
            message: "El tramo desde el vértice hasta G mide el doble que el tramo desde G hasta el punto medio del lado.",
          },
        ],
      },
    },
    {
      title: "Alturas y ortocentro",
      beats: 3,
      tutor: {
        say: ["La altura es perpendicular al lado opuesto o a su prolongación. Con Pitágoras se calcula la altura de un triángulo isósceles o equilátero."],
        doubts: [
          {
            id: "ortocentro-fuera",
            label: "¿Cuándo sale el ortocentro fuera?",
            message: "En un triángulo obtusángulo: dos alturas caen sobre prolongaciones de los lados y las tres rectas se cortan fuera del triángulo.",
          },
        ],
      },
    },
    {
      title: "Isósceles, obtusángulo y altura 2",
      done: solved,
      tutor: {
        say: ["Arrastra C para que el triángulo sea isósceles, obtusángulo y tenga altura 2 sobre la base AB."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Para que CA = CB, C debe estar en la vertical del punto medio de AB. Cuanto más bajo está C, más se abre el ángulo en C.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n2e-45"
      title="Triángulos"
      level="2.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const byAngles: { pts: [P, P, P]; label: string; color: string }[] = [
            { pts: [[0.3, 2], [3.3, 2], [1.6, 5]], label: "acutángulo", color: C.curve },
            { pts: [[4.2, 2], [7.2, 2], [4.2, 5]], label: "rectángulo", color: C.secant },
            { pts: [[8.3, 2], [11.3, 2], [7.6, 4.2]], label: "obtusángulo", color: C.point },
          ];
          const bySides: { pts: [P, P, P]; label: string; color: string; ticks: number[] }[] = [
            { pts: [[0.3, 2], [3.3, 2], [1.8, 2 + 1.5 * Math.sqrt(3)]], label: "equilátero", color: C.tangent, ticks: [1, 1, 1] },
            { pts: [[4.2, 2], [6.6, 2], [5.4, 5.4]], label: "isósceles", color: C.curve, ticks: [0, 1, 1] },
            { pts: [[7.6, 2], [11.2, 2], [8.4, 4.6]], label: "escaleno", color: C.derivative, ticks: [0, 0, 0] },
          ];
          // Triángulo del paso 3 y la paralela a AB por C.
          const tA: P = [1.5, 1];
          const tB: P = [8.5, 1];
          const tC: P = [4.5, 5];
          return (
            <>
              <PageHeading eyebrow="Explicar · dos criterios y 180°">Clasificación y suma de ángulos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      <strong>Según sus ángulos:</strong> acutángulo (tres agudos), rectángulo (uno recto) u obtusángulo (uno obtuso).
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      <strong>Según sus lados:</strong> equilátero (tres iguales), isósceles (dos iguales) o escaleno (ninguno igual).
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>La paralela a AB por C copia los ángulos α y β junto a γ. Los tres llenan un ángulo llano:</p>
                    <Formula tex="\alpha + \beta + \gamma = 180^\circ" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Triángulos según sus ángulos, según sus lados y suma de ángulos 180°">
                    {beat === 0 &&
                      byAngles.map((t, i) => (
                        <g key={t.label}>
                          <path d={path(t.pts)} fill={`${t.color}1c`} stroke={t.color} strokeWidth={2.2} />
                          {i === 0 && t.pts.map((v, k) => <Corner key={k} v={v} p={t.pts[(k + 1) % 3]!} q={t.pts[(k + 2) % 3]!} r={16} color={t.color} />)}
                          {i === 1 && <RightMark f={t.pts[0]} along={t.pts[1]} toward={t.pts[2]} color={t.color} s={13} />}
                          {i === 2 && <Corner v={t.pts[0]} p={t.pts[1]} q={t.pts[2]} r={18} color={t.color} />}
                          <text x={px((t.pts[0][0] + t.pts[1][0]) / 2)} y={py(2) + 22} textAnchor="middle" fontSize={14} fill={C.ink}>
                            {t.label}
                          </text>
                        </g>
                      ))}
                    {beat === 1 &&
                      bySides.map((t) => (
                        <g key={t.label}>
                          <path d={path(t.pts)} fill={`${t.color}1c`} stroke={t.color} strokeWidth={2.2} />
                          {t.ticks.map((k, i) =>
                            k > 0 ? <Ticks key={i} p={t.pts[i]!} q={t.pts[(i + 1) % 3]!} count={k} color={t.color} /> : null,
                          )}
                          <text x={px((t.pts[0][0] + t.pts[1][0]) / 2)} y={py(2) + 22} textAnchor="middle" fontSize={14} fill={C.ink}>
                            {t.label}
                          </text>
                        </g>
                      ))}
                    {beat >= 2 && (
                      <g>
                        <line x1={px(0.3)} y1={py(tC[1])} x2={px(10.7)} y2={py(tC[1])} stroke={C.muted} strokeWidth={1.6} strokeDasharray="6 4" />
                        <path d={path([tA, tB, tC])} fill="#264e820a" stroke={C.ink} strokeWidth={2.2} />
                        <Corner v={tA} p={tB} q={tC} r={26} color={C.curve} label="α" />
                        <Corner v={tB} p={tA} q={tC} r={26} color={C.secant} label="β" />
                        <Corner v={tC} p={tA} q={tB} r={30} color={C.point} label="γ" />
                        <AngleArc x={px(tC[0])} y={py(tC[1])} from={180} to={dir(tC, tA)} r={30} color={C.curve} label="α" />
                        <AngleArc x={px(tC[0])} y={py(tC[1])} from={dir(tC, tB)} to={360} r={30} color={C.secant} label="β" />
                        <Dot x={px(tA[0])} y={py(tA[1])} name="A" dx={-18} dy={16} />
                        <Dot x={px(tB[0])} y={py(tB[1])} name="B" dx={8} dy={16} />
                        <Dot x={px(tC[0])} y={py(tC[1])} name="C" dx={-5} dy={-12} />
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 1) {
          const T: [P, P, P] = [
            [1, 1],
            [9, 1],
            [6.2, 6.2],
          ];
          const mids = T.map((p, i) => {
            const q = T[(i + 1) % 3]!;
            return [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2] as P;
          });
          const G: P = [(T[0][0] + T[1][0] + T[2][0]) / 3, (T[0][1] + T[1][1] + T[2][1]) / 3];
          const MA = mids[1]!;
          return (
            <>
              <PageHeading eyebrow="Explicar · rectas notables">Medianas y baricentro</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Una <strong>mediana</strong> une un vértice con el <strong>punto medio</strong> del lado opuesto. La de A llega a M<sub>A</sub>, punto medio de BC.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Las tres medianas se cortan en un punto: el <strong>baricentro</strong> G, centro de gravedad del triángulo.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>G deja el doble de mediana hacia el vértice que hacia el lado:</p>
                    <Formula tex="AG = 2 \cdot GM_A" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Medianas y baricentro en proporción 2 a 1">
                    <path d={path(T)} fill="#264e820a" stroke={C.ink} strokeWidth={2.2} />
                    <Ticks p={T[1]} q={MA} count={1} color={C.secant} />
                    <Ticks p={MA} q={T[2]} count={1} color={C.secant} />
                    {(beat === 0 ? [1] : [0, 1, 2]).map((i) => {
                      const m = mids[i]!;
                      const v = T[(i + 2) % 3]!;
                      return (
                        <g key={i}>
                          <line x1={px(v[0])} y1={py(v[1])} x2={px(m[0])} y2={py(m[1])} stroke={C.secant} strokeWidth={1.8} />
                          <Dot x={px(m[0])} y={py(m[1])} color={C.secant} />
                        </g>
                      );
                    })}
                    <Dot x={px(T[0][0])} y={py(T[0][1])} name="A" dx={-18} dy={16} />
                    <Dot x={px(T[1][0])} y={py(T[1][1])} name="B" dx={8} dy={16} />
                    <Dot x={px(T[2][0])} y={py(T[2][1])} name="C" dx={8} dy={-8} />
                    <text x={px(MA[0]) + 10} y={py(MA[1]) - 4} fontSize={15} fontWeight={600} fill={C.secant}>
                      M<tspan baselineShift="sub" fontSize={11}>A</tspan>
                    </text>
                    {beat >= 1 && <Dot x={px(G[0])} y={py(G[1])} name="G" dx={-14} dy={-11} color={C.tangent} />}
                    {beat >= 2 && (
                      <>
                        <line x1={px(T[0][0])} y1={py(T[0][1])} x2={px(G[0])} y2={py(G[1])} stroke={C.curve} strokeWidth={3.4} />
                        <line x1={px(G[0])} y1={py(G[1])} x2={px(MA[0])} y2={py(MA[1])} stroke={C.tangent} strokeWidth={3.4} />
                        <text x={px((T[0][0] + G[0]) / 2) - 8} y={py((T[0][1] + G[1]) / 2) - 12} fontSize={14} fontWeight={600} fill={C.curve}>
                          2k
                        </text>
                        <text x={px((G[0] + MA[0]) / 2) - 2} y={py((G[1] + MA[1]) / 2) - 12} fontSize={14} fontWeight={600} fill={C.tangent}>
                          k
                        </text>
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          // Obtusángulo en C: las alturas de A y de B caen sobre prolongaciones de BC y AC.
          // Ortocentro H = (3; 7,2): las tres rectas pasan por él (comprobado a mano).
          const tA: P = [1, 1.2];
          const tB: P = [9, 1.2];
          const tC: P = [3, 3.2];
          const H: P = [3, 7.2];
          const FA: P = [1.8, 3.6];
          const FB: P = [5, 5.2];
          const FC: P = [3, 1.2];
          const seg = (p: P, q: P, color: string, dash?: string, w = 2.2) => (
            <line x1={px(p[0])} y1={py(p[1])} x2={px(q[0])} y2={py(q[1])} stroke={color} strokeWidth={w} strokeDasharray={dash} />
          );
          return (
            <>
              <PageHeading eyebrow="Explicar · perpendiculares y Pitágoras">Alturas y ortocentro</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      La <strong>altura</strong> sale de un vértice y cae perpendicular al lado opuesto o a su <strong>prolongación</strong>.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Las rectas de las tres alturas se cortan en el <strong>ortocentro</strong> H. En un obtusángulo, H queda fuera del triángulo.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>En un equilátero de lado 10 cm, la altura cae en el punto medio de la base: 5 cm a cada lado.</p>
                    <Formula tex={String.raw`h = \sqrt{10^2 - 5^2} = \sqrt{75} \approx 8{,}66\text{ cm}`} />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Alturas de un triángulo obtusángulo, ortocentro exterior y altura del equilátero con Pitágoras">
                    {beat < 2 ? (
                      <>
                        <path d={path([tA, tB, tC])} fill={`${C.curve}14`} stroke={C.ink} strokeWidth={2.2} />
                        {/* Altura desde C: cae dentro de AB. */}
                        {seg(tC, FC, C.point)}
                        <RightMark f={FC} along={tB} toward={tC} color={C.point} />
                        {/* Altura desde A: cae en la prolongación de BC. */}
                        {seg(tC, FA, C.muted, "4 4", 1.6)}
                        {seg(tA, FA, C.point)}
                        <RightMark f={FA} along={tC} toward={tA} color={C.point} />
                        {beat >= 1 && (
                          <>
                            {seg(tC, FB, C.muted, "4 4", 1.6)}
                            {seg(tB, FB, C.point)}
                            <RightMark f={FB} along={tC} toward={tB} color={C.point} />
                            {seg(FA, H, C.tangent, "5 4", 1.8)}
                            {seg(FB, H, C.tangent, "5 4", 1.8)}
                            {seg(tC, H, C.tangent, "5 4", 1.8)}
                            <Dot x={px(H[0])} y={py(H[1])} name="H" dx={-22} dy={6} color={C.tangent} />
                          </>
                        )}
                        <Dot x={px(tA[0])} y={py(tA[1])} name="A" dx={-18} dy={16} />
                        <Dot x={px(tB[0])} y={py(tB[1])} name="B" dx={8} dy={16} />
                        <Dot x={px(tC[0])} y={py(tC[1])} name="C" dx={-28} dy={12} />
                      </>
                    ) : (
                      <>
                        <path d="M120,260 L360,260 L240,52 Z" fill={`${C.curve}14`} stroke={C.ink} strokeWidth={2.2} />
                        <line x1={240} y1={52} x2={240} y2={260} stroke={C.tangent} strokeWidth={2.6} />
                        <rect x={240} y={246} width={14} height={14} fill="none" stroke={C.tangent} strokeWidth={1.6} />
                        <text x={168} y={150} textAnchor="end" fontSize={15} fill={C.ink}>
                          10 cm
                        </text>
                        <text x={180} y={282} textAnchor="middle" fontSize={14} fill={C.secant}>
                          5 cm
                        </text>
                        <text x={300} y={282} textAnchor="middle" fontSize={14} fill={C.secant}>
                          5 cm
                        </text>
                        <text x={250} y={170} fontSize={16} fontStyle="italic" fontWeight={600} fill={C.tangent}>
                          h
                        </text>
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const { x, y } = state;
        const color = solved ? C.tangent : C.curve;
        // El rótulo h va del lado de la altura que queda fuera del triángulo cuando C sale de la base.
        const hLeft = x < A[0];
        // La escuadra va en la esquina entre la altura y la base (o su prolongación), que queda a la izquierda solo si C pasa de B.
        const markLeft = x >= B[0];

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Isósceles, obtusángulo y altura 2</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  La base <strong>AB = 6</strong> está fija. Mueve el vértice <strong>C</strong> hasta formar un triángulo <strong>isósceles</strong> (CA = CB) y{" "}
                  <strong>obtusángulo</strong> cuya altura sobre AB mida <strong>2</strong>.
                </p>
                <p className="nb-caption">C salta de cuadrícula en cuadrícula.</p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: construir triángulo isósceles obtusángulo de altura 2">
                  <g pointerEvents="none">
                    <GridLines u={U} ox={OX} oy={OY} cols={10} rows={7} />
                    <path
                      d={`M${px(A[0])},${py(A[1])} L${px(B[0])},${py(B[1])} L${px(x)},${py(y)} Z`}
                      fill={`${color}24`}
                      stroke={color}
                      strokeWidth={2.4}
                    />
                    {/* Prolongación de la base si la altura cae fuera de AB */}
                    {x < A[0] && <line x1={px(x)} y1={py(A[1])} x2={px(A[0])} y2={py(A[1])} stroke={C.muted} strokeDasharray="4 4" />}
                    {x > B[0] && <line x1={px(B[0])} y1={py(A[1])} x2={px(x)} y2={py(A[1])} stroke={C.muted} strokeDasharray="4 4" />}
                    <line x1={px(x)} y1={py(y)} x2={px(x)} y2={py(A[1])} stroke={C.secant} strokeWidth={2} strokeDasharray="5 4" />
                    <rect x={markLeft ? px(x) - 10 : px(x)} y={py(A[1]) - 10} width={10} height={10} fill="none" stroke={C.secant} strokeWidth={1.4} />
                    <text
                      x={hLeft ? px(x) - 8 : px(x) + 8}
                      y={py((y + A[1]) / 2) + 5}
                      textAnchor={hLeft ? "end" : "start"}
                      fontSize={14}
                      fontStyle="italic"
                      fill={C.secant}
                    >
                      h
                    </text>
                    <Dot x={px(A[0])} y={py(A[1])} name="A" dx={-18} dy={16} />
                    <Dot x={px(B[0])} y={py(B[1])} name="B" dx={8} dy={16} />
                    <text x={px(x) + 12} y={py(y) - 10} fontSize={15} fontWeight={600} fill={C.point}>
                      C
                    </text>
                  </g>
                  <DraggablePoint
                    x={px(x)}
                    y={py(y)}
                    label="Vértice C"
                    color={C.point}
                    step={U}
                    onMove={(mx, my) =>
                      setState((s) => ({
                        ...s,
                        x: Math.max(0, Math.min(10, Math.round(unx(mx)))),
                        y: Math.max(2, Math.min(7, Math.round(uny(my)))),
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
