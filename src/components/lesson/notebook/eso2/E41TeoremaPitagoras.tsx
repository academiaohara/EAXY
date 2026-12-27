"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { decimalNumber, plainRelation } from "../format";
import { es, Feedback, num, tx } from "../derivadas-1bach/shared";
import { useTween } from "../tween";

import { hsub } from "../svg-sub";
const COMETA_SRC = "/lesson/notebook/pitagoras-semejanza-2eso/cometa.png";

function CometaFallback({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <polygon
        points={`${x},${y - 18} ${x + 14},${y - 2} ${x},${y + 14} ${x - 14},${y - 2}`}
        fill="#fef3c7"
        stroke={C.ink}
        strokeWidth={1.7}
      />
      <line x1={x} y1={y - 18} x2={x} y2={y + 14} stroke={C.ink} strokeWidth={1.2} />
      <line x1={x - 14} y1={y - 2} x2={x + 14} y2={y - 2} stroke={C.ink} strokeWidth={1.2} />
      <path
        d={`M${x},${y + 14} C${x + 6},${y + 20} ${x - 5},${y + 26} ${x + 3},${y + 32}`}
        fill="none"
        stroke={C.secant}
        strokeWidth={1.5}
        strokeLinecap="round"
      />
    </g>
  );
}

const snapExplore = (v: number) => Math.round(num(v, 3, 2, 6) * 2) / 2;
const snapChallenge = (v: number) => Math.round(num(v, 3, 1, 10) * 2) / 2;

type State = {
  a: number;
  b: number;
  challengeA: number;
  challengeB: number;
  checked: boolean;
};

const INITIAL: State = {
  a: 3,
  b: 4,
  challengeA: 3,
  challengeB: 4,
  checked: false,
};

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    a: snapExplore(s.a ?? INITIAL.a),
    b: snapExplore(s.b ?? INITIAL.b),
    challengeA: snapChallenge(s.challengeA ?? INITIAL.challengeA),
    challengeB: snapChallenge(s.challengeB ?? INITIAL.challengeB),
    checked: s.checked === true,
  };
};

export function checkPitagorasReto(a: number, b: number) {
  const c = Math.hypot(a, b);
  const area = (a * b) / 2;
  const hypOk = Math.abs(c - 10) <= 0.05;
  const areaOk = Math.abs(area - 24) <= 0.1;

  if (!hypOk) {
    return {
      ok: false,
      message: `a² + b² = ${es(a * a)} + ${es(b * b)} = ${es(a * a + b * b)}, no 100: la hipotenusa mide c ${plainRelation(c)}, no 10. Busca catetos cuyos cuadrados sumen 100 (10²).`,
    };
  }
  if (!areaOk) {
    return {
      ok: false,
      message: `a² + b² = 100: la hipotenusa ya mide 10. Pero el área es (a · b)/2 ${plainRelation(area)} u², no 24 u²: necesitas a · b = 48 sin perder a² + b² = 100.`,
    };
  }
  return {
    ok: true,
    message: `Conseguido: ${es(a)}² + ${es(b)}² = ${es(a * a)} + ${es(b * b)} = 100 = 10² y el área es (${es(a)} · ${es(b)})/2 = 24 u².`,
  };
}

function RightTriangleExplore({
  a,
  b,
  showSquares,
  squareOpacity,
  interactive,
  onChange,
}: {
  a: number;
  b: number;
  showSquares: boolean;
  squareOpacity: number;
  interactive: boolean;
  onChange: (a: number, b: number) => void;
}) {
  const c = Math.hypot(a, b);
  const xMin = -6.5;
  const xMax = 12.5;
  const yMin = -6.5;
  const yMax = 12.5;
  const scale = Math.min(390 / (xMax - xMin), 252 / (yMax - yMin));
  const ox = 45 + (390 - (xMax - xMin) * scale) / 2 - xMin * scale;
  const oy = 24 + (252 - (yMax - yMin) * scale) / 2 + yMax * scale;
  const px = (v: number) => ox + v * scale;
  const py = (v: number) => oy - v * scale;
  const pts = (list: [number, number][]) =>
    list.map(([vx, vy]) => `${px(vx)},${py(vy)}`).join(" ");
  const markSize = Math.min(a, b) * 0.18;

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 340"
      role="group"
      aria-label={`Triángulo rectángulo de catetos ${es(a)} y ${es(b)} e hipotenusa ${decimalNumber(c).plain}`}
    >
      {showSquares && (
        <g opacity={squareOpacity} pointerEvents="none">
          <polygon
            points={pts([
              [0, 0],
              [a, 0],
              [a, -a],
              [0, -a],
            ])}
            fill={C.curve}
            fillOpacity={0.14}
            stroke={C.curve}
            strokeWidth={1.7}
          />
          <polygon
            points={pts([
              [0, 0],
              [0, b],
              [-b, b],
              [-b, 0],
            ])}
            fill={C.tangent}
            fillOpacity={0.14}
            stroke={C.tangent}
            strokeWidth={1.7}
          />
          <polygon
            points={pts([
              [a, 0],
              [0, b],
              [b, a + b],
              [a + b, a],
            ])}
            fill={C.point}
            fillOpacity={0.14}
            stroke={C.point}
            strokeWidth={1.7}
          />
          <text
            x={px(a / 2)}
            y={py(-a / 2) + 5}
            textAnchor="middle"
            fontSize={15}
            fill={C.curve}
          >
            {hsub("a²")}
          </text>
          <text
            x={px(-b / 2)}
            y={py(b / 2) + 5}
            textAnchor="middle"
            fontSize={15}
            fill={C.tangent}
          >
            {hsub("b²")}
          </text>
          <text
            x={px((a + b) / 2)}
            y={py((a + b) / 2) + 5}
            textAnchor="middle"
            fontSize={15}
            fill={C.point}
          >
            {hsub("c²")}
          </text>
          <text x={82} y={322} textAnchor="middle" fontSize={15} fill={C.curve}>
            {hsub("a² ")}{plainRelation(a * a)}
          </text>
          <text x={240} y={322} textAnchor="middle" fontSize={15} fill={C.tangent}>
            {hsub("b² ")}{plainRelation(b * b)}
          </text>
          <text x={398} y={322} textAnchor="middle" fontSize={15} fill={C.point}>
            {hsub("c² ")}{plainRelation(a * a + b * b)}
          </text>
        </g>
      )}

      <polygon
        points={pts([
          [0, 0],
          [a, 0],
          [0, b],
        ])}
        fill="#e3ac42"
        fillOpacity={0.18}
        stroke={C.ink}
        strokeWidth={2.2}
        pointerEvents="none"
      />
      <path
        d={`M${px(0)},${py(markSize)} L${px(markSize)},${py(markSize)} L${px(markSize)},${py(0)}`}
        fill="none"
        stroke={C.ink}
        strokeWidth={1.5}
        pointerEvents="none"
      />

      <text
        x={px(a / 2)}
        y={showSquares ? py(-a) + 18 : py(0) + 22}
        textAnchor="middle"
        fontSize={15}
        fill={C.curve}
        pointerEvents="none"
      >
        a {plainRelation(a)}
      </text>
      <text
        x={showSquares ? px(-b) - 8 : px(0) - 10}
        y={py(b / 2) + 5}
        textAnchor="end"
        fontSize={15}
        fill={C.tangent}
        pointerEvents="none"
      >
        b {plainRelation(b)}
      </text>
      {!showSquares && (
        <text
          x={px(a / 2) + (b / c) * 20}
          y={py(b / 2) - (a / c) * 20 + 5}
          fontSize={15}
          fill={C.point}
          pointerEvents="none"
        >
          c {plainRelation(c)}
        </text>
      )}

      {interactive && (
        <>
          <DraggablePoint
            x={px(a)}
            y={py(0)}
            label="Cateto a"
            color={C.curve}
            step={scale * 0.5}
            onMove={(mx) => onChange(snapExplore((mx - ox) / scale), b)}
          />
          <DraggablePoint
            x={px(0)}
            y={py(b)}
            label="Cateto b"
            color={C.tangent}
            step={scale * 0.5}
            onMove={(_, my) => onChange(a, snapExplore((oy - my) / scale))}
          />
        </>
      )}
    </svg>
  );
}

function ChallengeTriangle({
  a,
  b,
  solved,
  onChange,
}: {
  a: number;
  b: number;
  solved: boolean;
  onChange: (a: number, b: number) => void;
}) {
  const c = Math.hypot(a, b);
  const u = 22;
  const ox = 86;
  const oy = 278;
  const px = (v: number) => ox + v * u;
  const py = (v: number) => oy - v * u;
  const markSize = Math.min(a, b) * 0.16;

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="group"
      aria-label={`Reto: triángulo rectángulo de catetos ${es(a)} y ${es(b)}`}
    >
      {Array.from({ length: 12 }, (_, k) => (
        <g key={k} pointerEvents="none">
          <line
            x1={px(k)}
            y1={py(0)}
            x2={px(k)}
            y2={py(11)}
            stroke="#bed0e3"
            strokeOpacity={0.65}
          />
          <line
            x1={px(0)}
            y1={py(k)}
            x2={px(11)}
            y2={py(k)}
            stroke="#bed0e3"
            strokeOpacity={0.65}
          />
          {k > 0 && k <= 10 && k % 2 === 0 && (
            <>
              <text x={px(k)} y={oy + 18} textAnchor="middle" fontSize={12} fill={C.muted}>
                {k}
              </text>
              <text x={ox - 10} y={py(k) + 4} textAnchor="end" fontSize={12} fill={C.muted}>
                {k}
              </text>
            </>
          )}
        </g>
      ))}

      <polygon
        points={`${px(0)},${py(0)} ${px(a)},${py(0)} ${px(0)},${py(b)}`}
        fill={solved ? `${C.tangent}24` : `${C.point}1f`}
        stroke={solved ? C.tangent : C.ink}
        strokeWidth={2.2}
        pointerEvents="none"
      />
      <path
        d={`M${px(0)},${py(markSize)} L${px(markSize)},${py(markSize)} L${px(markSize)},${py(0)}`}
        fill="none"
        stroke={C.ink}
        strokeWidth={1.5}
        pointerEvents="none"
      />

      <text x={px(a / 2)} y={oy + 34} textAnchor="middle" fontSize={15} fill={C.curve} pointerEvents="none">
        a {plainRelation(a)}
      </text>
      <text x={ox - 28} y={py(b / 2) + 5} textAnchor="end" fontSize={15} fill={C.tangent} pointerEvents="none">
        b {plainRelation(b)}
      </text>
      <text
        x={px(a / 2) + (b / c) * 20}
        y={py(b / 2) - (a / c) * 20 + 4}
        fontSize={15}
        fill={solved ? C.tangent : C.point}
        pointerEvents="none"
      >
        c
      </text>

      <DraggablePoint
        x={px(a)}
        y={py(0)}
        label="Extremo del cateto a"
        color={C.curve}
        step={u * 0.5}
        onMove={(mx) => onChange(snapChallenge((mx - ox) / u), b)}
      />
      <DraggablePoint
        x={px(0)}
        y={py(b)}
        label="Extremo del cateto b"
        color={C.tangent}
        step={u * 0.5}
        onMove={(_, my) => onChange(a, snapChallenge((oy - my) / u))}
      />
    </svg>
  );
}

/** Hoja 2: la rampa (se suma) y la cometa (se resta); al final, el error de sumar. */
function SumOrSubtractDrawing({ beat }: { beat: number }) {
  // Rampa: 50 px por metro. Vértice del ángulo recto en (50, 200).
  const r = { x: 50, y: 200, s: 50 };
  const rampTop: [number, number] = [r.x, r.y - 1.5 * r.s];
  const rampFoot: [number, number] = [r.x + 2.6 * r.s, r.y];
  // Cometa: 2 px por metro. Mano en (236, 284), ángulo recto en (362, 284).
  const k = { hand: 236, right: 362, ground: 284, s: 2 };
  const kiteY = k.ground - Math.sqrt(85 * 85 - 63 * 63) * k.s;
  const wrongY = k.ground - Math.hypot(85, 63) * k.s;
  const wrongX = 418;
  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Rampa de catetos 1,5 y 2,6 m; cometa con 85 m de cuerda a 63 m de la mano"
    >
      <g pointerEvents="none">
        <polygon
          points={`${r.x},${r.y} ${rampFoot[0]},${rampFoot[1]} ${rampTop[0]},${rampTop[1]}`}
          fill={`${C.curve}14`}
          stroke={C.ink}
          strokeWidth={1.8}
        />
        <line x1={rampTop[0]} y1={rampTop[1]} x2={rampFoot[0]} y2={rampFoot[1]} stroke={C.curve} strokeWidth={3.4} />
        <path d={`M${r.x},${r.y - 12} H${r.x + 12} V${r.y}`} fill="none" stroke={C.ink} strokeWidth={1.4} />
        <text x={r.x - 8} y={r.y - 0.75 * r.s + 4} textAnchor="end" fontSize={13} fill={C.ink}>
          1,5
        </text>
        <text x={r.x + 1.3 * r.s} y={r.y + 18} textAnchor="middle" fontSize={13} fill={C.ink}>
          2,6
        </text>
        <text x={r.x + 1.3 * r.s + 8} y={r.y - 0.75 * r.s - 14} fontSize={14} fontWeight={700} fill={C.curve}>
          c ≈ 3
        </text>

        {beat >= 1 && (
          <g>
            <line x1={k.hand - 16} y1={k.ground} x2={466} y2={k.ground} stroke={C.muted} strokeWidth={1.5} />
            <polygon
              points={`${k.hand},${k.ground} ${k.right},${k.ground} ${k.right},${kiteY}`}
              fill={`${C.tangent}14`}
              stroke="none"
            />
            <line x1={k.hand} y1={k.ground} x2={k.right} y2={kiteY} stroke={C.ink} strokeWidth={2} />
            <line x1={k.right} y1={k.ground} x2={k.right} y2={kiteY} stroke={C.tangent} strokeWidth={3.4} />
            <path d={`M${k.right - 12},${k.ground} V${k.ground - 12} H${k.right}`} fill="none" stroke={C.ink} strokeWidth={1.4} />
            <Sketch
              src={COMETA_SRC}
              x={k.right + 4}
              y={kiteY - 18}
              w={40}
              h={40}
              fallback={<CometaFallback x={k.right + 4} y={kiteY - 18} />}
            />
            <text x={(k.hand + k.right) / 2} y={k.ground + 20} textAnchor="middle" fontSize={13} fill={C.ink}>
              63
            </text>
            <text x={(k.hand + k.right) / 2 - 12} y={(k.ground + kiteY) / 2 - 10} textAnchor="end" fontSize={13} fill={C.ink}>
              85
            </text>
            <text x={k.right - 8} y={k.ground - 30} textAnchor="end" fontSize={14} fontWeight={700} fill={C.tangent}>
              h ≈ 57,06
            </text>
          </g>
        )}

        {beat >= 2 && (
          <g>
            <line
              x1={wrongX}
              y1={k.ground}
              x2={wrongX}
              y2={wrongY}
              stroke={INK.red}
              strokeWidth={2.4}
              strokeDasharray="6 5"
            />
            <text x={wrongX - 8} y={wrongY + 12} textAnchor="end" fontSize={13} fontWeight={700} fill={INK.red}>
              si sumas: ≈ 105,8
            </text>
          </g>
        )}
      </g>
    </svg>
  );
}

/** Hoja 3: lados 8 y 15 unidos por una bisagra; el tercer lado mide 17, 16 o 18. */
function HingeDrawing({ beat }: { beat: number }) {
  const target = beat >= 2 ? 18 : beat === 1 ? 16 : 17;
  const d = useTween(target, beat);
  // Ley del coseno: d² = 8² + 15² − 2 · 8 · 15 · cos θ.
  const theta = Math.acos((289 - d * d) / 240);
  const u = 15;
  const O: [number, number] = [130, 268];
  const B: [number, number] = [O[0] + 15 * u, O[1]];
  const A: [number, number] = [O[0] + 8 * u * Math.cos(theta), O[1] - 8 * u * Math.sin(theta)];
  const Aright: [number, number] = [O[0], O[1] - 8 * u];
  const color = target === 17 ? C.tangent : target === 16 ? C.curve : INK.red;
  // Rótulo del tercer lado: punto medio desplazado hacia fuera (lejos de O).
  const mx = (A[0] + B[0]) / 2;
  const my = (A[1] + B[1]) / 2;
  const len = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1;
  let nx = (B[1] - A[1]) / len;
  let ny = -(B[0] - A[0]) / len;
  if (nx * (mx - O[0]) + ny * (my - O[1]) < 0) {
    nx = -nx;
    ny = -ny;
  }
  const bis = theta / 2;
  const arcR = 30;
  const arcEnd: [number, number] = [O[0] + arcR * Math.cos(theta), O[1] - arcR * Math.sin(theta)];
  const angleText = target === 17 ? "90°" : target === 16 ? "< 90°" : "> 90°";
  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label={`Lados 8 y 15 unidos en O; el tercer lado mide ${target}`}
    >
      <g pointerEvents="none">
        {beat >= 1 && (
          <g opacity={0.45}>
            <line x1={Aright[0]} y1={Aright[1]} x2={B[0]} y2={B[1]} stroke={C.muted} strokeWidth={1.5} strokeDasharray="5 4" />
            <line x1={O[0]} y1={O[1]} x2={Aright[0]} y2={Aright[1]} stroke={C.muted} strokeWidth={1.5} strokeDasharray="5 4" />
          </g>
        )}
        <polygon
          points={`${O[0]},${O[1]} ${B[0]},${B[1]} ${A[0]},${A[1]}`}
          fill={`${color}14`}
          stroke="none"
        />
        <line x1={O[0]} y1={O[1]} x2={B[0]} y2={B[1]} stroke={C.ink} strokeWidth={2.4} />
        <line x1={O[0]} y1={O[1]} x2={A[0]} y2={A[1]} stroke={C.ink} strokeWidth={2.4} />
        <line x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} stroke={color} strokeWidth={3.2} />
        {target === 17 && Math.abs(d - 17) < 0.01 ? (
          <path d={`M${O[0]},${O[1] - 14} H${O[0] + 14} V${O[1]}`} fill="none" stroke={C.ink} strokeWidth={1.5} />
        ) : (
          <path
            d={`M${O[0] + arcR},${O[1]} A${arcR},${arcR} 0 0 0 ${arcEnd[0]},${arcEnd[1]}`}
            fill="none"
            stroke={color}
            strokeWidth={2}
          />
        )}
        <text
          x={O[0] + 52 * Math.cos(bis)}
          y={O[1] - 52 * Math.sin(bis) + 5}
          textAnchor="middle"
          fontSize={13}
          fontWeight={700}
          fill={color}
        >
          {angleText}
        </text>
        <circle cx={O[0]} cy={O[1]} r={4} fill={C.ink} />
        <text x={(O[0] + B[0]) / 2} y={O[1] + 22} textAnchor="middle" fontSize={14} fill={C.ink}>
          15
        </text>
        <text
          x={(O[0] + A[0]) / 2 - 12}
          y={(O[1] + A[1]) / 2 + 5}
          textAnchor="end"
          fontSize={14}
          fill={C.ink}
        >
          8
        </text>
        <text
          x={mx + nx * 18}
          y={my + ny * 18 + 5}
          textAnchor={nx > 0.2 ? "start" : "middle"}
          fontSize={15}
          fontWeight={700}
          fill={color}
        >
          {target}
        </text>
      </g>
    </svg>
  );
}

function PitagorasExplorePage({
  a,
  b,
  beat,
  onChange,
}: {
  a: number;
  b: number;
  beat: number;
  onChange: (nextA: number, nextB: number) => void;
}) {
  const sqOpacity = useTween(beat >= 1 ? 1 : 0, beat);
  const areaC = a * a + b * b;
  return (
    <>
      <PageHeading eyebrow="Explicar; áreas sobre los lados">
        Catetos, hipotenusa y el teorema
      </PageHeading>
      <div className="nb-columns">
        <div>
          <p>
            En un triángulo rectángulo, los lados que forman el ángulo recto son los{" "}
            <strong>catetos</strong> (a y b) y el lado opuesto es la{" "}
            <strong>hipotenusa</strong> (c).
          </p>
          <Reveal at={1} beat={beat}>
            <p>El cuadrado de la hipotenusa tiene la misma área que los dos cuadrados de los catetos juntos:</p>
            <Formula tex="a^2 + b^2 = c^2" />
          </Reveal>
          <Reveal at={2} beat={beat}>
            <Formula
              tex={String.raw`${tx(a)}^2 + ${tx(b)}^2 = ${tx(a * a)} + ${tx(b * b)} = ${tx(areaC)} = c^2`}
            />
            <Note tone="blue">
              Arrastra los extremos de los catetos para comprobar que la igualdad se mantiene.
            </Note>
          </Reveal>
        </div>
        <div>
          <RightTriangleExplore
            a={a}
            b={b}
            showSquares={beat >= 1}
            squareOpacity={sqOpacity}
            interactive={beat >= 2}
            onChange={onChange}
          />
        </div>
      </div>
    </>
  );
}

export default function E41TeoremaPitagoras() {
  const [state, setState] = useNotebookState("n2e-41", INITIAL, validate);
  const result = state.checked ? checkPitagorasReto(state.challengeA, state.challengeB) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Catetos, hipotenusa y el teorema",
      beats: 3,
      tutor: {
        say: ["En un triángulo rectángulo, el cuadrado de la hipotenusa suma lo mismo que los cuadrados de los catetos."],
        doubts: [
          {
            id: "distinguir",
            label: "¿Cómo distingo la hipotenusa?",
            message: "Está siempre enfrente del ángulo recto de 90° y es el lado más largo de los tres.",
          },
        ],
      },
    },
    {
      title: "Calcular la hipotenusa o un cateto",
      beats: 3,
      tutor: {
        say: ["Si buscas la hipotenusa, sumas cuadrados. Si buscas un cateto, restas cuadrados."],
        doubts: [
          {
            id: "resta",
            label: "¿Por qué se resta para un cateto?",
            message: "Porque a² + b² = c²; al despejar a², queda a² = c² − b².",
          },
        ],
      },
    },
    {
      title: "El recíproco: ¿es rectángulo?",
      beats: 3,
      tutor: {
        say: ["Compara el cuadrado del lado mayor con la suma de los cuadrados de los otros dos."],
        doubts: [
          {
            id: "terna",
            label: "¿Qué es una terna pitagórica?",
            message: "Tres números naturales que cumplen el teorema, como (3, 4, 5), (5, 12, 13) o (8, 15, 17).",
          },
        ],
      },
    },
    {
      title: "Reto: hipotenusa 10 y área 24",
      done: solved,
      tutor: {
        say: ["Arrastra los catetos hasta que c = 10 y el área (a · b)/2 valga 24."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Busca dos números enteros cuyos cuadrados sumen 100 y cuyo producto sea 48.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n2e-41"
      title="Teorema de Pitágoras"
      level="2.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <PitagorasExplorePage
              a={state.a}
              b={state.b}
              beat={beat}
              onChange={(nextA, nextB) => setState((s) => ({ ...s, a: nextA, b: nextB }))}
            />
          );
        }

        if (page === 1) {
          return (
            <>
              <PageHeading eyebrow="Explicar; sumar o restar cuadrados">
                Calcular la hipotenusa o un cateto
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Con los dos catetos, la hipotenusa sale <strong>sumando</strong> sus cuadrados. Una rampa sube 1,5 m en 2,6 m de suelo:
                  </p>
                  <Formula tex={String.raw`c = \sqrt{1{,}5^2 + 2{,}6^2} = \sqrt{9{,}01} \approx 3\text{ m}`} />
                  <Reveal at={1} beat={beat}>
                    <p>
                      Con la hipotenusa y un cateto, el otro cateto sale <strong>restando</strong>. Una cometa tiene 85 m de cuerda tensa y está encima de un punto a 63 m de la mano:
                    </p>
                    <Formula tex={String.raw`h = \sqrt{85^2 - 63^2} = \sqrt{3\,256} \approx 57{,}06\text{ m}`} />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      Si sumas en vez de restar, sale √(85² + 63²) ≈ 105,8 m: más que la cuerda. Un cateto nunca es mayor que la hipotenusa.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <SumOrSubtractDrawing beat={beat} />
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          return (
            <>
              <PageHeading eyebrow="Explicar; recíproco del teorema">
                El recíproco: ¿es rectángulo?
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    El teorema también funciona al revés. Si el cuadrado del lado mayor es igual a la suma de los cuadrados de los otros dos, el triángulo es <strong>rectángulo</strong>:
                  </p>
                  <Formula tex={String.raw`17^2 = 289 = 8^2 + 15^2 \;\Rightarrow\; \text{rectángulo}`} />
                  <Reveal at={1} beat={beat}>
                    <p>Cerramos el ángulo entre los lados 8 y 15: el lado mayor encoge hasta 16.</p>
                    <Formula tex={String.raw`16^2 = 256 < 289 = 8^2 + 15^2 \;\Rightarrow\; \text{acutángulo}`} />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Lo abrimos: el lado mayor crece hasta 18.</p>
                    <Formula tex={String.raw`18^2 = 324 > 289 = 8^2 + 15^2 \;\Rightarrow\; \text{obtusángulo}`} />
                    <Note tone="blue">Compara siempre con el lado mayor: está enfrente del ángulo que decides.</Note>
                  </Reveal>
                </div>
                <div>
                  <HingeDrawing beat={beat} />
                </div>
              </div>
            </>
          );
        }

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">
              Hipotenusa 10 y área 24
            </PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Arrastra los extremos de los catetos sobre la cuadrícula para construir un triángulo rectángulo de{" "}
                  <strong>hipotenusa 10</strong> y <strong>área 24 u²</strong>.
                </p>
                <Formula tex={String.raw`a^2 + b^2 = 10^2 \qquad \dfrac{a\cdot b}{2} = 24`} />
                <Note tone="blue">Lee los catetos en la cuadrícula y calcula. Cada paso mueve 0,5 unidades.</Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <ChallengeTriangle
                  a={state.challengeA}
                  b={state.challengeB}
                  solved={solved}
                  onChange={(nextA, nextB) =>
                    setState((s) => ({
                      ...s,
                      challengeA: nextA,
                      challengeB: nextB,
                      checked: false,
                    }))
                  }
                />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
