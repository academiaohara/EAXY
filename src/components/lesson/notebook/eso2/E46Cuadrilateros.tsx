"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { plainRelation } from "../format";
import { useTween } from "../tween";
import { es, Feedback, num } from "../derivadas-1bach/shared";
import { AngleArc, board, Dot, GridLines } from "../naturales-1eso/geo";

type P = readonly [number, number];

const U = 34;
const OX = 66;
const OY = 290;
const { px, py, unx, uny } = board(U, OX, OY);

const A: P = [5, 7];
const Cc: P = [5, 1];
const CENTER_X = 5;
const CENTER_Y = 4;

const sub = (p: P, q: P): P => [p[0] - q[0], p[1] - q[1]];
const cross = (u: P, v: P) => u[0] * v[1] - u[1] * v[0];
const dotp = (u: P, v: P) => u[0] * v[0] + u[1] * v[1];
const len2 = (u: P) => dotp(u, u);
const r2 = (v: number) => Math.round(v * 100) / 100;

/** Clasifica un cuadrilátero convexo ABCD por paralelismo, ángulos y lados. */
export function classifyQuad(a: P, b: P, c: P, d: P) {
  const ab = sub(b, a);
  const dc = sub(c, d);
  const ad = sub(d, a);
  const bc = sub(c, b);
  const p1 = cross(ab, dc) === 0;
  const p2 = cross(ad, bc) === 0;
  if (p1 && p2) {
    const right = dotp(ab, ad) === 0;
    const equal = len2(ab) === len2(ad);
    return right && equal ? "cuadrado" : right ? "rectángulo" : equal ? "rombo" : "romboide";
  }
  if (p1 || p2) return "trapecio";
  return "trapezoide";
}

type State = { bx: number; by: number; dx: number; dy: number; checked: boolean };
const INITIAL: State = { bx: 8, by: 5, dx: 2, dy: 3, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    bx: Math.round(num(s.bx, INITIAL.bx, 6, 10)),
    by: Math.round(num(s.by, INITIAL.by, 1, 7)),
    dx: Math.round(num(s.dx, INITIAL.dx, 0, 4)),
    dy: Math.round(num(s.dy, INITIAL.dy, 1, 7)),
    checked: s.checked === true,
  };
};

/** Reto 2.º ESO: rombo ABCD con diagonal fija AC = 6 y diagonal BD = 8 (lado 5). */
export function checkRhombus(b: P, d: P) {
  const offB = b[1] !== CENTER_Y;
  const offD = d[1] !== CENTER_Y;
  if (offB || offD) {
    const who = offB && offD ? "Ni B ni D están" : offB ? "B no está" : "D no está";
    return {
      ok: false,
      message: `En un rombo, las diagonales son perpendiculares y se cortan en su punto medio. ${who} en la perpendicular a AC que pasa por su punto medio O.`,
    };
  }
  const rightArm = Math.abs(b[0] - CENTER_X);
  const leftArm = Math.abs(CENTER_X - d[0]);
  if (rightArm !== leftArm) {
    return {
      ok: false,
      message: `BD ya es perpendicular a AC, pero O no es su punto medio: OD = ${es(leftArm)} y OB = ${es(rightArm)}. Tienen que ser iguales para que los cuatro lados midan lo mismo.`,
    };
  }
  const bd = Math.hypot(b[0] - d[0], b[1] - d[1]);
  if (bd !== 8) {
    const side = Math.hypot(rightArm, 3);
    return {
      ok: false,
      message: `Ya es un rombo, pero su diagonal BD mide ${es(bd)} (y el lado, √(3² + ${es(rightArm)}²) ${plainRelation(side)}). Hace falta BD = 8.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: diagonales de 6 y 8, perpendiculares y cortándose en su punto medio. Cada lado mide √(3² + 4²) = 5.",
  };
}

/** Marcas de lados iguales: una rayita perpendicular en el punto medio de pq (en píxeles). */
function Tick({ p, q, color }: { p: P; q: P; color: string }) {
  const len = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1;
  const ux = (q[0] - p[0]) / len;
  const uy = (q[1] - p[1]) / len;
  const mx = (p[0] + q[0]) / 2;
  const my = (p[1] + q[1]) / 2;
  return <line x1={r2(mx - uy * 7)} y1={r2(my + ux * 7)} x2={r2(mx + uy * 7)} y2={r2(my - ux * 7)} stroke={color} strokeWidth={1.8} />;
}

/** Ángulo recto en el vértice v (píxeles) entre las direcciones hacia p y q. */
function RightAt({ v, p, q, color, s = 11 }: { v: P; p: P; q: P; color: string; s?: number }) {
  const unit = (t: P) => {
    const l = Math.hypot(t[0] - v[0], t[1] - v[1]) || 1;
    return [(t[0] - v[0]) / l, (t[1] - v[1]) / l] as const;
  };
  const [ux, uy] = unit(p);
  const [wx, wy] = unit(q);
  return (
    <path
      d={`M${r2(v[0] + ux * s)},${r2(v[1] + uy * s)} L${r2(v[0] + (ux + wx) * s)},${r2(v[1] + (uy + wy) * s)} L${r2(v[0] + wx * s)},${r2(v[1] + wy * s)}`}
      fill="none"
      stroke={color}
      strokeWidth={1.5}
    />
  );
}

const seg = (p: P, q: P, color: string, width = 2.6, dash?: string) => (
  <line x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke={color} strokeWidth={width} strokeDasharray={dash} strokeLinecap="round" />
);

/* ---------- Hoja 1: los cuatro ángulos suman 360° ---------- */

// Cuadrilátero sin lados paralelos con ángulos 75°, 95°, 80° y 110° (calculado a mano: A = 75°, B = 95°, C = 80°, D = 110°).
const QA: P = [0, 0];
const QB: P = [6, 0];
const QC: P = [6.346, 3.951];
const QD: P = [0.932, 3.477];
const qx = (x: number) => r2(120 + x * 40);
const qy = (y: number) => r2(262 - y * 40);
const qp = (p: P): P => [qx(p[0]), qy(p[1])];
const dirDeg = (v: P, p: P) => ((Math.atan2(p[1] - v[1], p[0] - v[0]) * 180) / Math.PI + 360) % 360;

function QuadCorner({ v, p, w, color, label }: { v: P; p: P; w: P; color: string; label?: string }) {
  let from = dirDeg(v, p);
  let to = dirDeg(v, w);
  if ((to - from + 360) % 360 > 180) [from, to] = [to, from];
  return <AngleArc x={qx(v[0])} y={qy(v[1])} from={from} to={to} r={22} color={color} label={label} />;
}

function AnglesFigure({ beat }: { beat: number }) {
  const pts = [QA, QB, QC, QD];
  const path = `M${pts.map((p) => qp(p).join(",")).join(" L")} Z`;
  const show = beat >= 2;
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cuadrilátero ABCD partido por su diagonal en dos triángulos; sus ángulos suman 360°">
      {beat === 1 ? (
        <>
          <path d={`M${[QA, QB, QC].map((p) => qp(p).join(",")).join(" L")} Z`} fill={`${C.curve}1c`} />
          <path d={`M${[QA, QC, QD].map((p) => qp(p).join(",")).join(" L")} Z`} fill={`${C.secant}1c`} />
          {seg(qp(QA), qp(QC), C.muted, 1.8, "6 4")}
          <text x={qx(4.4)} y={qy(1.2)} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.curve}>
            180°
          </text>
          <text x={qx(2.2)} y={qy(2.7)} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.secant}>
            180°
          </text>
        </>
      ) : (
        <path d={path} fill={`${C.curve}10`} />
      )}
      <path d={path} fill="none" stroke={C.ink} strokeWidth={2.2} />
      <QuadCorner v={QA} p={QB} w={QD} color={C.curve} label={show ? "75°" : undefined} />
      <QuadCorner v={QB} p={QC} w={QA} color={C.curve} label={show ? "95°" : undefined} />
      <QuadCorner v={QC} p={QD} w={QB} color={C.curve} label={show ? "80°" : undefined} />
      <QuadCorner v={QD} p={QA} w={QC} color={show ? C.tangent : C.curve} label={show ? "110°" : undefined} />
      <Dot x={qx(QA[0])} y={qy(QA[1])} name="A" dx={-18} dy={16} />
      <Dot x={qx(QB[0])} y={qy(QB[1])} name="B" dx={8} dy={16} />
      <Dot x={qx(QC[0])} y={qy(QC[1])} name="C" dx={8} dy={-8} />
      <Dot x={qx(QD[0])} y={qy(QD[1])} name="D" dx={-20} dy={-8} />
    </svg>
  );
}

/* ---------- Hoja 2: paralelogramos (romboide → rectángulo → rombo) ---------- */

// Rombo de diagonales 8 y 6: lado 5 y ángulo agudo de 2·arctan(3/4) ≈ 73,74°, apoyado en su lado AB.
const PARA = [
  { w: 6, s: 1.5, h: 3 },
  { w: 6, s: 0, h: 3.4 },
  { w: 5, s: 1.4, h: 4.8 },
];

function ParallelogramFigure({ beat }: { beat: number }) {
  const t = PARA[Math.min(beat, 2)]!;
  const w = useTween(t.w, beat, 900);
  const s = useTween(t.s, beat, 900);
  const h = useTween(t.h, beat, 900);
  const K = 36;
  const fx = (x: number) => r2(240 + (x - (w + s) / 2) * K);
  const fy = (y: number) => r2(160 + (h / 2 - y) * K);
  const pa: P = [fx(0), fy(0)];
  const pb: P = [fx(w), fy(0)];
  const pc: P = [fx(w + s), fy(h)];
  const pd: P = [fx(s), fy(h)];
  const o: P = [r2((pa[0] + pc[0]) / 2), r2((pa[1] + pc[1]) / 2)];
  const settled = beat === 2 && Math.abs(w - 5) < 1e-6;
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Un paralelogramo que pasa de romboide a rectángulo y a rombo">
      <path d={`M${[pa, pb, pc, pd].map((p) => p.join(",")).join(" L")} Z`} fill={`${C.curve}10`} />
      {seg(pa, pb, C.curve)}
      {seg(pd, pc, C.curve)}
      {seg(pa, pd, C.secant)}
      {seg(pb, pc, C.secant)}
      {beat === 1 && (
        <>
          <RightAt v={pa} p={pb} q={pd} color={C.point} />
          <RightAt v={pb} p={pa} q={pc} color={C.point} />
          <RightAt v={pc} p={pb} q={pd} color={C.point} />
          <RightAt v={pd} p={pa} q={pc} color={C.point} />
        </>
      )}
      {beat >= 2 && (
        <>
          <Tick p={pa} q={pb} color={C.ink} />
          <Tick p={pb} q={pc} color={C.ink} />
          <Tick p={pc} q={pd} color={C.ink} />
          <Tick p={pd} q={pa} color={C.ink} />
          {seg(pa, pc, C.point, 1.8, "5 4")}
          {seg(pb, pd, C.point, 1.8, "5 4")}
          {settled && (
            <>
              <RightAt v={o} p={pc} q={pb} color={C.point} s={9} />
              {/* Rótulos de las semidiagonales, desplazados hacia el lado de fuera del trazo. */}
              <text x={r2((pa[0] + o[0]) / 2 - 6)} y={r2((pa[1] + o[1]) / 2 - 8)} textAnchor="end" fontSize={14} fontWeight={600} fill={C.point}>
                4
              </text>
              <text x={r2((pb[0] + o[0]) / 2 + 10)} y={r2((pb[1] + o[1]) / 2 + 4)} fontSize={14} fontWeight={600} fill={C.point}>
                3
              </text>
              <text x={r2((pa[0] + pb[0]) / 2)} y={pa[1] + 24} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.tangent}>
                l = 5
              </text>
            </>
          )}
        </>
      )}
      <text x={240} y={306} textAnchor="middle" fontSize={14} fill={C.ink}>
        {beat === 0 ? "romboide" : beat === 1 ? "rectángulo" : "rombo"}
      </text>
    </svg>
  );
}

/* ---------- Hoja 3: trapecios y trapezoides ---------- */

const TRAP = [
  { a: 1.6, ya: 3, b: 5.2, yb: 3 },
  { a: 0, ya: 3, b: 4.2, yb: 3 },
  { a: 1.5, ya: 3, b: 5.5, yb: 3 },
  { a: 0.8, ya: 3.6, b: 5.6, yb: 2.2 },
];
const TRAP_NAME = ["trapecio", "trapecio rectángulo", "trapecio isósceles", "trapezoide"];

function TrapezoidFigure({ beat }: { beat: number }) {
  const t = TRAP[Math.min(beat, 3)]!;
  const a = useTween(t.a, beat, 900);
  const ya = useTween(t.ya, beat, 900);
  const b = useTween(t.b, beat, 900);
  const yb = useTween(t.yb, beat, 900);
  const fx = (x: number) => r2(100 + x * 40);
  const fy = (y: number) => r2(236 - y * 40);
  const p0: P = [fx(0), fy(0)];
  const p1: P = [fx(7), fy(0)];
  const p2: P = [fx(b), fy(yb)];
  const p3: P = [fx(a), fy(ya)];
  const bases = beat <= 2;
  const baseColor = bases ? C.secant : C.ink;
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Trapecio con sus bases y su altura; trapecio rectángulo, isósceles y trapezoide">
      <path d={`M${[p0, p1, p2, p3].map((p) => p.join(",")).join(" L")} Z`} fill={`${C.curve}10`} />
      {seg(p0, p1, baseColor)}
      {seg(p3, p2, baseColor)}
      {seg(p1, p2, C.ink)}
      {seg(p0, p3, C.ink)}
      {beat === 0 && (
        <>
          {seg(p3, [p3[0], p0[1]], C.tangent, 2, "5 4")}
          <RightAt v={[p3[0], p0[1]]} p={p1} q={p3} color={C.tangent} s={10} />
          <text x={p3[0] + 8} y={r2((p3[1] + p0[1]) / 2 + 5)} fontSize={15} fontStyle="italic" fontWeight={600} fill={C.tangent}>
            h
          </text>
        </>
      )}
      {beat === 1 && (
        <>
          <RightAt v={p0} p={p1} q={p3} color={C.point} />
          <RightAt v={p3} p={p0} q={p2} color={C.point} />
        </>
      )}
      {beat === 2 && (
        <>
          <Tick p={p0} q={p3} color={C.point} />
          <Tick p={p1} q={p2} color={C.point} />
        </>
      )}
      {bases && (
        <>
          <text x={r2((p0[0] + p1[0]) / 2)} y={p0[1] + 24} textAnchor="middle" fontSize={13} fill={C.secant}>
            base mayor
          </text>
          <text x={r2((p3[0] + p2[0]) / 2)} y={r2(Math.min(p3[1], p2[1]) - 12)} textAnchor="middle" fontSize={13} fill={C.secant}>
            base menor
          </text>
        </>
      )}
      <text x={240} y={306} textAnchor="middle" fontSize={14} fill={C.ink}>
        {TRAP_NAME[Math.min(beat, 3)]}
      </text>
    </svg>
  );
}

export default function E46Cuadrilateros() {
  const [state, setState] = useNotebookState("n2e-46", INITIAL, validate);
  const bPt: P = [state.bx, state.by];
  const dPt: P = [state.dx, state.dy];
  const result = state.checked ? checkRhombus(bPt, dPt) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Cuatro ángulos que suman 360°",
      beats: 3,
      tutor: {
        say: ["Todo cuadrilátero se parte con una diagonal en dos triángulos: por eso sus cuatro ángulos siempre suman 360°."],
        doubts: [
          {
            id: "concavo",
            label: "¿Puede tener un ángulo mayor de 180°?",
            message: "Sí, en un cuadrilátero cóncavo. Una de sus diagonales queda fuera de la figura, pero la otra lo sigue partiendo en dos triángulos: los cuatro ángulos suman 360°.",
          },
        ],
      },
    },
    {
      title: "Paralelogramos",
      beats: 3,
      tutor: {
        say: ["Un paralelogramo tiene dos pares de lados paralelos. Las diagonales del rombo son perpendiculares y se cortan en su punto medio."],
        doubts: [
          {
            id: "cuadrado",
            label: "¿El cuadrado también es rombo?",
            message: "Sí: tiene los cuatro lados iguales (condición de rombo) y los cuatro ángulos de 90° (condición de rectángulo).",
          },
        ],
      },
    },
    {
      title: "Trapecios y trapezoides",
      beats: 4,
      tutor: {
        say: ["Un trapecio tiene un único par de lados paralelos (las bases); un trapezoide no tiene ninguno."],
        doubts: [
          {
            id: "isosceles",
            label: "¿Cómo distinguir trapecio rectángulo e isósceles?",
            message: "El rectángulo tiene dos ángulos de 90°; el isósceles tiene iguales los dos lados que no son bases.",
          },
        ],
      },
    },
    {
      title: "Un rombo de diagonales 6 y 8",
      done: solved,
      tutor: {
        say: ["AC = 6 está fija en vertical. Coloca B y D para formar un rombo cuya segunda diagonal mida 8."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Las diagonales de un rombo se cortan en perpendicular y en su punto medio. ¿Dónde está el punto medio de AC? ¿Cuánto mide la mitad de BD?",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n2e-46"
      title="Cuadriláteros"
      level="2.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · una diagonal, dos triángulos">Cuatro ángulos que suman 360°</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Un <strong>cuadrilátero</strong> tiene 4 lados, 4 vértices y 4 ángulos.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      La <strong>diagonal</strong> AC lo parte en dos triángulos. Los ángulos de cada uno suman 180°:
                    </p>
                    <Formula tex="\hat A + \hat B + \hat C + \hat D = 180^\circ + 180^\circ = 360^\circ" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Si conoces tres ángulos, el cuarto es lo que falta hasta 360°:</p>
                    <Formula tex="\hat D = 360^\circ - (75^\circ + 95^\circ + 80^\circ) = 110^\circ" />
                  </Reveal>
                </div>
                <div>
                  <AnglesFigure beat={beat} />
                </div>
              </div>
            </>
          );
        }

        if (page === 1) {
          return (
            <>
              <PageHeading eyebrow="Explicar · dos pares de lados paralelos">Paralelogramos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Un <strong>paralelogramo</strong> tiene sus lados opuestos paralelos (mismo color). Si no tiene ángulos rectos ni los cuatro lados iguales, es un{" "}
                      <strong>romboide</strong>.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      <strong>Rectángulo:</strong> los cuatro ángulos miden 90°. Si además los cuatro lados son iguales, es un <strong>cuadrado</strong>.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      <strong>Rombo:</strong> los cuatro lados son iguales. Sus diagonales son perpendiculares y se cortan en su punto medio. Con diagonales 8 y 6:
                    </p>
                    <Formula tex="l = \sqrt{4^2 + 3^2} = \sqrt{25} = 5" />
                  </Reveal>
                </div>
                <div>
                  <ParallelogramFigure beat={beat} />
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          return (
            <>
              <PageHeading eyebrow="Explicar · un par de lados paralelos o ninguno">Trapecios y trapezoides</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Un <strong>trapecio</strong> tiene solo un par de lados paralelos: las <strong>bases</strong>. La <strong>altura</strong> h es la distancia entre ellas.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      <strong>Trapecio rectángulo:</strong> un lado es perpendicular a las bases, con dos ángulos de 90°.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      <strong>Trapecio isósceles:</strong> los dos lados que no son bases miden lo mismo.
                    </p>
                  </Reveal>
                  <Reveal at={3} beat={beat}>
                    <p>
                      Un <strong>trapezoide</strong> no tiene ningún par de lados paralelos.
                    </p>
                  </Reveal>
                </div>
                <div>
                  <TrapezoidFigure beat={beat} />
                </div>
              </div>
            </>
          );
        }

        const col = solved ? C.tangent : C.curve;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Un rombo de diagonales 6 y 8</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  La diagonal vertical <strong>AC = 6</strong> está fija. Mueve <strong>B</strong> y <strong>D</strong> hasta construir un <strong>rombo</strong> cuya otra diagonal mida{" "}
                  <strong>BD = 8</strong>.
                </p>
                <p className="nb-caption">B y D saltan de cuadrícula en cuadrícula; cada casilla mide 1.</p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: construir un rombo de diagonales 6 y 8">
                  <g pointerEvents="none">
                    <GridLines u={U} ox={OX} oy={OY} cols={10} rows={8} />
                    <path
                      d={`M${px(A[0])},${py(A[1])} L${px(bPt[0])},${py(bPt[1])} L${px(Cc[0])},${py(Cc[1])} L${px(dPt[0])},${py(dPt[1])} Z`}
                      fill={`${col}22`}
                      stroke={col}
                      strokeWidth={2.4}
                    />
                    <line x1={px(A[0])} y1={py(A[1])} x2={px(Cc[0])} y2={py(Cc[1])} stroke={C.muted} strokeWidth={1.6} strokeDasharray="5 4" />
                    <line x1={px(dPt[0])} y1={py(dPt[1])} x2={px(bPt[0])} y2={py(bPt[1])} stroke={C.secant} strokeWidth={1.8} strokeDasharray="5 4" />
                    <Dot x={px(A[0])} y={py(A[1])} name="A" dx={8} dy={-6} />
                    <Dot x={px(Cc[0])} y={py(Cc[1])} name="C" dx={8} dy={16} />
                    <circle cx={px(CENTER_X)} cy={py(CENTER_Y)} r={3.5} fill={C.muted} />
                    {/* B siempre a la derecha de AC y D a la izquierda: sus rótulos van hacia fuera. */}
                    <text x={px(bPt[0]) + 12} y={py(bPt[1]) - 10} fontSize={14} fontWeight={600} fill={C.point}>
                      B
                    </text>
                    <text x={px(dPt[0]) - 12} y={py(dPt[1]) - 10} textAnchor="end" fontSize={14} fontWeight={600} fill={C.point}>
                      D
                    </text>
                  </g>
                  <DraggablePoint
                    x={px(bPt[0])}
                    y={py(bPt[1])}
                    label="Vértice B"
                    color={C.point}
                    step={U}
                    onMove={(mx, my) =>
                      setState((s) => ({
                        ...s,
                        bx: Math.max(6, Math.min(10, Math.round(unx(mx)))),
                        by: Math.max(1, Math.min(7, Math.round(uny(my)))),
                        checked: false,
                      }))
                    }
                  />
                  <DraggablePoint
                    x={px(dPt[0])}
                    y={py(dPt[1])}
                    label="Vértice D"
                    color={C.point}
                    step={U}
                    onMove={(mx, my) =>
                      setState((s) => ({
                        ...s,
                        dx: Math.max(0, Math.min(4, Math.round(unx(mx)))),
                        dy: Math.max(1, Math.min(7, Math.round(uny(my)))),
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
