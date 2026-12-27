"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Formula, INK, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { decimalNumber, plainRelation, texRelation } from "../format";
import { es, Feedback, num, tx } from "../derivadas-1bach/shared";
import { useTween } from "../tween";

import { hsub } from "../svg-sub";
const snapExplore = (v: number) => Math.round(num(v, 3, 2, 6) * 2) / 2;
const snapGridX = (v: number) => Math.round(num(v, 3, 0, 12));
const snapGridY = (v: number) => Math.round(num(v, 4, 1, 8));

type State = {
  b: number;
  c: number;
  cx: number;
  cy: number;
  checked: boolean;
};

const INITIAL: State = {
  b: 3,
  c: 4,
  cx: 3,
  cy: 4,
  checked: false,
};

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    b: snapExplore(s.b ?? INITIAL.b),
    c: snapExplore(s.c ?? INITIAL.c),
    cx: snapGridX(s.cx ?? INITIAL.cx),
    cy: snapGridY(s.cy ?? INITIAL.cy),
    checked: s.checked === true,
  };
};

/**
 * Validador puro del reto de 3.º ESO:
 * Base fija AB = 12 sobre el eje horizontal y vértice C(cx, cy) en la cuadrícula.
 * Exige triángulo rectángulo (b² + c² = a²) cuya hipotenusa mida 13.
 */
export function checkPitagoras3Eso(cx: number, cy: number) {
  const ab = 12;
  const ac = Math.hypot(cx, cy);
  const bc = Math.hypot(12 - cx, cy);
  const sides = [ab, ac, bc].sort((u, v) => u - v);
  const s1 = sides[0]!;
  const s2 = sides[1]!;
  const aMax = sides[2]!;
  const sumSq = s1 * s1 + s2 * s2;
  const maxSq = aMax * aMax;
  const diff = sumSq - maxSq;

  if (Math.abs(diff) > 0.15) {
    if (diff < 0) {
      return {
        ok: false,
        message: `El triángulo actual es obtusángulo (${es(s1, 2)}² + ${es(s2, 2)}² = ${es(sumSq, 2)} < ${es(maxSq, 2)} = ${es(aMax, 2)}²). Lleva C sobre una vertical de A o B para formar 90°.`,
      };
    }
    return {
      ok: false,
      message: `El triángulo actual es acutángulo (${es(s1, 2)}² + ${es(s2, 2)}² = ${es(sumSq, 2)} > ${es(maxSq, 2)} = ${es(aMax, 2)}²). Alinea C en vertical con A o B para obtener un ángulo recto.`,
    };
  }

  if (Math.abs(aMax - 13) > 0.05) {
    return {
      ok: false,
      message: `Ya es un triángulo rectángulo, pero el lado mayor mide ${decimalNumber(aMax).plain} en lugar de 13. Ajusta la altura del cateto vertical a 5.`,
    };
  }

  return {
    ok: true,
    message: "Conseguido: triángulo rectángulo de catetos 5 y 12 e hipotenusa 13 (5² + 12² = 25 + 144 = 169 = 13²).",
  };
}

function SquaresExplore({
  b,
  c,
  showSquares,
  squareOpacity,
  interactive,
  onChange,
}: {
  b: number;
  c: number;
  showSquares: boolean;
  squareOpacity: number;
  interactive: boolean;
  onChange: (b: number, c: number) => void;
}) {
  const a = Math.hypot(b, c);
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
  const mark = Math.min(b, c) * 0.18;

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 340"
      role="group"
      aria-label={`Triángulo rectángulo de catetos ${es(b)} y ${es(c)} e hipotenusa ${decimalNumber(a).plain}`}
    >
      {showSquares && (
        <g opacity={squareOpacity} pointerEvents="none">
          <polygon
            points={pts([
              [0, 0],
              [b, 0],
              [b, -b],
              [0, -b],
            ])}
            fill={C.curve}
            fillOpacity={0.14}
            stroke={C.curve}
            strokeWidth={1.7}
          />
          <polygon
            points={pts([
              [0, 0],
              [0, c],
              [-c, c],
              [-c, 0],
            ])}
            fill={C.tangent}
            fillOpacity={0.14}
            stroke={C.tangent}
            strokeWidth={1.7}
          />
          <polygon
            points={pts([
              [b, 0],
              [0, c],
              [c, b + c],
              [b + c, b],
            ])}
            fill={C.point}
            fillOpacity={0.14}
            stroke={C.point}
            strokeWidth={1.7}
          />
          <text x={px(b / 2)} y={py(-b / 2) + 5} textAnchor="middle" fontSize={15} fill={C.curve}>
            {hsub("b²")}
          </text>
          <text x={px(-c / 2)} y={py(c / 2) + 5} textAnchor="middle" fontSize={15} fill={C.tangent}>
            {hsub("c²")}
          </text>
          <text x={px((b + c) / 2)} y={py((b + c) / 2) + 5} textAnchor="middle" fontSize={15} fill={C.point}>
            {hsub("a²")}
          </text>
          <text x={82} y={322} textAnchor="middle" fontSize={15} fill={C.curve}>
            {hsub("b² ")}{plainRelation(b * b)}
          </text>
          <text x={240} y={322} textAnchor="middle" fontSize={15} fill={C.tangent}>
            {hsub("c² ")}{plainRelation(c * c)}
          </text>
          <text x={398} y={322} textAnchor="middle" fontSize={15} fill={C.point}>
            {hsub("a² ")}{plainRelation(b * b + c * c)}
          </text>
        </g>
      )}

      <polygon
        points={pts([
          [0, 0],
          [b, 0],
          [0, c],
        ])}
        fill="#e3ac42"
        fillOpacity={0.18}
        stroke={C.ink}
        strokeWidth={2.2}
        pointerEvents="none"
      />
      <path
        d={`M${px(0)},${py(mark)} L${px(mark)},${py(mark)} L${px(mark)},${py(0)}`}
        fill="none"
        stroke={C.ink}
        strokeWidth={1.5}
        pointerEvents="none"
      />

      <text
        x={px(b / 2)}
        y={showSquares ? py(-b) + 18 : py(0) + 22}
        textAnchor="middle"
        fontSize={15}
        fill={C.curve}
        pointerEvents="none"
      >
        b {plainRelation(b)}
      </text>
      <text
        x={showSquares ? px(-c) - 8 : px(0) - 10}
        y={py(c / 2) + 5}
        textAnchor="end"
        fontSize={15}
        fill={C.tangent}
        pointerEvents="none"
      >
        c {plainRelation(c)}
      </text>
      {!showSquares && (
        <text
          x={px(b / 2) + (c / a) * 20}
          y={py(c / 2) - (b / a) * 20 + 5}
          fontSize={15}
          fill={C.point}
          pointerEvents="none"
        >
          a {plainRelation(a)}
        </text>
      )}

      {interactive && (
        <>
          <DraggablePoint
            x={px(b)}
            y={py(0)}
            label="Cateto b"
            color={C.curve}
            step={scale * 0.5}
            onMove={(mx) => onChange(snapExplore((mx - ox) / scale), c)}
          />
          <DraggablePoint
            x={px(0)}
            y={py(c)}
            label="Cateto c"
            color={C.tangent}
            step={scale * 0.5}
            onMove={(_, my) => onChange(b, snapExplore((oy - my) / scale))}
          />
        </>
      )}
    </svg>
  );
}

function DissectionProof({ beat }: { beat: number }) {
  const triAlpha = useTween(beat >= 2 ? 0.12 : beat >= 1 ? 0.85 : 0, beat);
  const splitAlpha = useTween(beat >= 1 ? 1 : 0, beat);
  const u = 24;
  const s1x = 32;
  const s1y = 58;
  const s2x = 266;
  const s2y = 58;
  const b = 3 * u;
  const c = 4 * u;
  const L = b + c;

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="img"
      aria-label="Demostración del teorema de Pitágoras con dos cuadrados de lado b más c"
    >
      <text x={s1x + L / 2} y={38} textAnchor="middle" fontSize={14} fill={C.ink}>
        Cuadrado 1 (lado b + c)
      </text>
      <text x={s2x + L / 2} y={38} textAnchor="middle" fontSize={14} fill={C.ink}>
        Cuadrado 2 (lado b + c)
      </text>

      {/* Marco exterior */}
      <rect x={s1x} y={s1y} width={L} height={L} fill="#f8fafc" stroke={C.ink} strokeWidth={2} />
      <rect x={s2x} y={s2y} width={L} height={L} fill="#f8fafc" stroke={C.ink} strokeWidth={2} />

      {beat >= 1 && (
        <g opacity={splitAlpha}>
          {/* Cuadrado 1: b² y c² */}
          <rect x={s1x} y={s1y} width={b} height={b} fill={`${C.curve}2b`} stroke={C.curve} strokeWidth={1.8} />
          <rect x={s1x + b} y={s1y + b} width={c} height={c} fill={`${C.tangent}2b`} stroke={C.tangent} strokeWidth={1.8} />
          <text x={s1x + b / 2} y={s1y + b / 2 + 5} textAnchor="middle" fontSize={16} fill={C.curve}>
            {hsub("b²")}
          </text>
          <text x={s1x + b + c / 2} y={s1y + b + c / 2 + 5} textAnchor="middle" fontSize={16} fill={C.tangent}>
            {hsub("c²")}
          </text>

          {/* Cuadrado 1: 4 triángulos T en las esquinas libres */}
          <g opacity={triAlpha}>
            <polygon points={`${s1x + b},${s1y} ${s1x + L},${s1y} ${s1x + b},${s1y + b}`} fill="#e3ac4238" stroke={C.ink} strokeWidth={1.3} />
            <polygon points={`${s1x + L},${s1y} ${s1x + L},${s1y + b} ${s1x + b},${s1y + b}`} fill="#e3ac4252" stroke={C.ink} strokeWidth={1.3} />
            <polygon points={`${s1x},${s1y + b} ${s1x + b},${s1y + b} ${s1x},${s1y + L}`} fill="#e3ac4238" stroke={C.ink} strokeWidth={1.3} />
            <polygon points={`${s1x},${s1y + L} ${s1x + b},${s1y + b} ${s1x + b},${s1y + L}`} fill="#e3ac4252" stroke={C.ink} strokeWidth={1.3} />
          </g>

          {/* Cuadrado 2: cuadrado a² inclinado */}
          <polygon
            points={`${s2x + b},${s2y} ${s2x + L},${s2y + b} ${s2x + c},${s2y + L} ${s2x},${s2y + c}`}
            fill={`${C.point}2b`}
            stroke={C.point}
            strokeWidth={2}
          />
          <text x={s2x + L / 2} y={s2y + L / 2 + 6} textAnchor="middle" fontSize={17} fill={C.point}>
            {hsub("a²")}
          </text>

          {/* Cuadrado 2: 4 triángulos T */}
          <g opacity={triAlpha}>
            <polygon points={`${s2x},${s2y} ${s2x + b},${s2y} ${s2x},${s2y + c}`} fill="#e3ac4244" stroke={C.ink} strokeWidth={1.3} />
            <polygon points={`${s2x + b},${s2y} ${s2x + L},${s2y} ${s2x + L},${s2y + b}`} fill="#e3ac4244" stroke={C.ink} strokeWidth={1.3} />
            <polygon points={`${s2x + L},${s2y + b} ${s2x + L},${s2y + L} ${s2x + c},${s2y + L}`} fill="#e3ac4244" stroke={C.ink} strokeWidth={1.3} />
            <polygon points={`${s2x},${s2y + c} ${s2x + c},${s2y + L} ${s2x},${s2y + L}`} fill="#e3ac4244" stroke={C.ink} strokeWidth={1.3} />
          </g>
        </g>
      )}

      {/* Cotas de lado b y c */}
      <text x={s1x + b / 2} y={s1y + L + 18} textAnchor="middle" fontSize={13} fill={C.curve}>
        b
      </text>
      <text x={s1x + b + c / 2} y={s1y + L + 18} textAnchor="middle" fontSize={13} fill={C.tangent}>
        c
      </text>
      <text x={s2x + b / 2} y={s2y + L + 18} textAnchor="middle" fontSize={13} fill={C.curve}>
        b
      </text>
      <text x={s2x + b + c / 2} y={s2y + L + 18} textAnchor="middle" fontSize={13} fill={C.tangent}>
        c
      </text>

      {beat >= 2 && (
        <text x={240} y={288} textAnchor="middle" fontSize={15} fill={C.point}>
          {hsub("Sin los 4 triángulos T, queda exactamente: b² + c² = a²")}
        </text>
      )}
    </svg>
  );
}

function ChallengeTriangle3Eso({
  cx,
  cy,
  solved,
  onChange,
}: {
  cx: number;
  cy: number;
  solved: boolean;
  onChange: (nx: number, ny: number) => void;
}) {
  const u = 28;
  const ox = 72;
  const oy = 266;
  const px = (v: number) => ox + v * u;
  const py = (v: number) => oy - v * u;

  const ab = 12;
  const ac = Math.hypot(cx, cy);
  const bc = Math.hypot(12 - cx, cy);
  const sides = [ab, ac, bc].sort((a, b) => a - b);
  const isRight = Math.abs(sides[0]! * sides[0]! + sides[1]! * sides[1]! - sides[2]! * sides[2]!) <= 0.15;
  const isObtuse = sides[0]! * sides[0]! + sides[1]! * sides[1]! < sides[2]! * sides[2]! - 0.15;
  const strokeColor = solved ? C.tangent : isRight ? C.curve : isObtuse ? INK.red : C.point;

  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role="group"
      aria-label={`Triángulo con base AB = 12 y vértice C en (${cx}, ${cy})`}
    >
      {/* Cuadrícula fija */}
      {Array.from({ length: 13 }, (_, x) => (
        <g key={`vx-${x}`} pointerEvents="none">
          <line x1={px(x)} y1={py(0)} x2={px(x)} y2={py(8)} stroke="#bed0e3" strokeOpacity={0.65} />
          {x % 2 === 0 && (
            <text x={px(x)} y={oy + 18} textAnchor="middle" fontSize={11} fill={C.muted}>
              {x}
            </text>
          )}
        </g>
      ))}
      {Array.from({ length: 9 }, (_, y) => (
        <g key={`hy-${y}`} pointerEvents="none">
          <line x1={px(0)} y1={py(y)} x2={px(12)} y2={py(y)} stroke="#bed0e3" strokeOpacity={0.65} />
          {y > 0 && y % 2 === 0 && (
            <text x={ox - 10} y={py(y) + 4} textAnchor="end" fontSize={11} fill={C.muted}>
              {y}
            </text>
          )}
        </g>
      ))}

      {/* Triángulo */}
      <polygon
        points={`${px(0)},${py(0)} ${px(12)},${py(0)} ${px(cx)},${py(cy)}`}
        fill={`${strokeColor}20`}
        stroke={strokeColor}
        strokeWidth={2.2}
        pointerEvents="none"
      />

      {cx === 0 && (
        <path d={`M${px(0)},${py(0.6)} H${px(0.6)} V${py(0)}`} fill="none" stroke={strokeColor} strokeWidth={1.6} pointerEvents="none" />
      )}
      {cx === 12 && (
        <path d={`M${px(12)},${py(0.6)} H${px(11.4)} V${py(0)}`} fill="none" stroke={strokeColor} strokeWidth={1.6} pointerEvents="none" />
      )}

      {/* Vértices fijos A y B */}
      <g pointerEvents="none">
        <circle cx={px(0)} cy={py(0)} r={5} fill={C.ink} />
        <text x={px(0) - 10} y={py(0) + 18} textAnchor="end" fontSize={14} fill={C.ink}>
          A
        </text>
        <circle cx={px(12)} cy={py(0)} r={5} fill={C.ink} />
        <text x={px(12) + 10} y={py(0) + 18} fontSize={14} fill={C.ink}>
          B
        </text>
        <text x={px(6)} y={oy + 34} textAnchor="middle" fontSize={14} fill={C.curve}>
          AB = 12
        </text>
        <text x={px(cx / 2) - 12} y={py(cy / 2)} textAnchor="end" fontSize={13} fill={C.ink}>
          AC {plainRelation(ac)}
        </text>
        <text x={px((12 + cx) / 2) + 12} y={py(cy / 2)} fontSize={13} fill={C.ink}>
          BC {plainRelation(bc)}
        </text>
        <text x={px(cx)} y={py(cy) - 14} textAnchor="middle" fontSize={14} fill={strokeColor}>
          C({cx}, {cy})
        </text>
      </g>

      <DraggablePoint
        x={px(cx)}
        y={py(cy)}
        label="Vértice C"
        color={strokeColor}
        step={u}
        onMove={(mx, my) => onChange(snapGridX((mx - ox) / u), snapGridY((oy - my) / u))}
      />
    </svg>
  );
}

export default function T48TeoremaPitagoras() {
  const [state, setState] = useNotebookState("n3e-48", INITIAL, validate);
  const result = state.checked ? checkPitagoras3Eso(state.cx, state.cy) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Teorema de Pitágoras y áreas",
      beats: 3,
      tutor: {
        say: ["El cuadrado construido sobre la hipotenusa tiene la misma área que la suma de los cuadrados sobre los catetos."],
        doubts: [
          {
            id: "catetos",
            label: "¿Cómo reconozco la hipotenusa?",
            message: "Es siempre el lado opuesto al ángulo recto de 90° y el mayor de los tres lados.",
          },
        ],
      },
    },
    {
      title: "Demostración con áreas",
      beats: 3,
      tutor: {
        say: ["Dos cuadrados iguales de lado b + c se descomponen en cuatro triángulos idénticos más las áreas que comparamos."],
        doubts: [
          {
            id: "quitar",
            label: "¿Por qué podemos quitar los triángulos?",
            message: "Porque los cuatro triángulos T en cada cuadrado grande suman la misma área; lo que queda ha de ser igual.",
          },
        ],
      },
    },
    {
      title: "Lado desconocido y clasificación",
      beats: 3,
      tutor: {
        say: ["Compara siempre el cuadrado del lado mayor a con b² + c² para saber si es rectángulo, acutángulo u obtusángulo."],
        doubts: [
          {
            id: "clasificar",
            label: "¿Qué lado pongo en a?",
            message: "Siempre el lado mayor de los tres: si b² + c² > a² es acutángulo; si b² + c² < a², obtusángulo.",
          },
        ],
      },
    },
    {
      title: "Reto: rectángulo de hipotenusa 13",
      done: solved,
      tutor: {
        say: ["Arrastra C sobre la cuadrícula para formar un triángulo rectángulo con el lado fijo AB = 12 e hipotenusa 13."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Si AB = 12 es un cateto y la hipotenusa mide 13, el otro cateto mide √(13² − 12²) = 5 en perpendicular a AB.",
          },
        ],
      },
    },
  ];

  const ab = 12;
  const ac = Math.hypot(state.cx, state.cy);
  const bc = Math.hypot(12 - state.cx, state.cy);
  const sorted = [ab, ac, bc].sort((u, v) => u - v);
  const sumMin = sorted[0]! * sorted[0]! + sorted[1]! * sorted[1]!;
  const maxSq = sorted[2]! * sorted[2]!;

  return (
    <Notebook
      lessonId="n3e-48"
      title="Teorema de Pitágoras"
      level="3.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const sqOpacity = beat >= 1 ? 1 : 0;
          const areaA = state.b * state.b + state.c * state.c;
          return (
            <>
              <PageHeading eyebrow="Explicar; igualdad de áreas">
                Teorema de Pitágoras y áreas
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    En todo triángulo rectángulo, el cuadrado de la <strong>hipotenusa</strong> (a) equivale a la suma de los cuadrados de los <strong>catetos</strong> (b y c):
                  </p>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="a^2 = b^2 + c^2" />
                    <p>Es una igualdad exacta entre las áreas de los tres cuadrados.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula
                      tex={String.raw`${tx(state.b)}^2 + ${tx(state.c)}^2 = ${tx(state.b * state.b)} + ${tx(state.c * state.c)} = ${tx(areaA)}`}
                    />
                    <Note tone="blue">
                      Arrastra los extremos de b y c para comprobar que el área morada siempre suma las otras dos.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <SquaresExplore
                    b={state.b}
                    c={state.c}
                    showSquares={beat >= 1}
                    squareOpacity={sqOpacity}
                    interactive={beat >= 2}
                    onChange={(nb, nc) => setState((s) => ({ ...s, b: nb, c: nc }))}
                  />
                </div>
              </div>
            </>
          );
        }

        if (page === 1) {
          return (
            <>
              <PageHeading eyebrow="Demostrar; disección de cuadrados">
                Una demostración con áreas
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Construimos dos cuadrados iguales de lado b + c.</p>
                  <Reveal at={1} beat={beat}>
                    <p>
                      El primero se reparte en b², c² y <strong>cuatro triángulos</strong> T. El segundo se reparte en a² y otros <strong>cuatro triángulos</strong> iguales a T.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Al retirar los cuatro triángulos T de cada figura, las áreas restantes coinciden:</p>
                    <Formula tex="b^2 + c^2 = a^2" />
                  </Reveal>
                </div>
                <div>
                  <DissectionProof beat={beat} />
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          return (
            <>
              <PageHeading eyebrow="Explicar; lados y clasificación">
                Lado desconocido y tipo de triángulo
              </PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Si falta la hipotenusa se suman cuadrados (<span style={{ whiteSpace: "nowrap" }}>√(33² + 56²) = 65</span>); si falta un cateto se restan (<span style={{ whiteSpace: "nowrap" }}>√(97² − 72²) = 65</span>).
                  </p>
                  <Note tone="red">
                    Un cateto es siempre menor que la hipotenusa: nunca sumes cuadrados para hallar un cateto.
                  </Note>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Si <strong>a</strong> es el lado mayor de lados a, b, c:
                    </p>
                    <Formula tex="b^2 + c^2 = a^2 \;\Rightarrow\; \text{rectángulo}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="b^2 + c^2 > a^2 \;\Rightarrow\; \text{acutángulo} \qquad b^2 + c^2 < a^2 \;\Rightarrow\; \text{obtusángulo}" />
                  </Reveal>
                </div>
                <div>
                  <svg
                    className="nb-graph"
                    viewBox="0 0 480 320"
                    role="img"
                    aria-label="Clasificación de triángulos en rectángulo, acutángulo y obtusángulo"
                  >
                    {/* Rectángulo 5, 12, 13 */}
                    <g>
                      <polygon points="48,136 180,136 48,81" fill={`${C.tangent}20`} stroke={C.tangent} strokeWidth={2.2} />
                      <path d="M48,124 H60 V136" fill="none" stroke={C.tangent} strokeWidth={1.5} />
                      <text x={114} y={154} textAnchor="middle" fontSize={12} fill={C.ink}>
                        12
                      </text>
                      <text x={40} y={112} textAnchor="end" fontSize={12} fill={C.ink}>
                        5
                      </text>
                      <text x={122} y={100} fontSize={12} fill={C.ink}>
                        13
                      </text>
                      <text x={114} y={176} textAnchor="middle" fontSize={13} fill={C.tangent}>
                        {hsub("5² + 12² = 13² → rectángulo")}
                      </text>
                    </g>

                    {/* Acutángulo 7, 12, 13 */}
                    {beat >= 1 && (
                      <g>
                        <polygon points="260,136 416,136 382,59" fill={`${C.curve}20`} stroke={C.curve} strokeWidth={2.2} />
                        <text x={338} y={154} textAnchor="middle" fontSize={12} fill={C.ink}>
                          13
                        </text>
                        <text x={312} y={92} textAnchor="end" fontSize={12} fill={C.ink}>
                          12
                        </text>
                        <text x={406} y={92} fontSize={12} fill={C.ink}>
                          7
                        </text>
                        <text x={338} y={176} textAnchor="middle" fontSize={13} fill={C.curve}>
                          {hsub("7² + 12² = 193 > 13² → acutángulo")}
                        </text>
                      </g>
                    )}

                    {/* Obtusángulo 3, 12, 13 */}
                    {beat >= 2 && (
                      <g>
                        <polygon points="120,270 360,270 336,220" fill={`${INK.red}1f`} stroke={INK.red} strokeWidth={2.2} />
                        <text x={240} y={288} textAnchor="middle" fontSize={12} fill={C.ink}>
                          13
                        </text>
                        <text x={218} y={238} textAnchor="end" fontSize={12} fill={C.ink}>
                          12
                        </text>
                        <text x={356} y={244} fontSize={12} fill={C.ink}>
                          3
                        </text>
                        <text x={240} y={308} textAnchor="middle" fontSize={13} fill={INK.red}>
                          {hsub("3² + 12² = 153 < 13² → obtusángulo")}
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
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">
              Triángulo rectángulo de hipotenusa 13
            </PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  El segmento fijo <strong>AB = 12</strong> es uno de los catetos. Arrastra el vértice <strong>C</strong> sobre la cuadrícula hasta formar un <strong>triángulo rectángulo</strong> de <strong>hipotenusa 13</strong>.
                </p>
                <Formula
                  tex={String.raw`${tx(sorted[0]!)}^2 + ${tx(sorted[1]!)}^2 ${texRelation(sumMin)} \qquad a_{\max}${texRelation(sorted[2]!)} \;(a_{\max}^2${texRelation(maxSq)})`}
                />
                <Note tone="blue">Cada paso mueve C una unidad entera sobre la cuadrícula.</Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <ChallengeTriangle3Eso
                  cx={state.cx}
                  cy={state.cy}
                  solved={solved}
                  onChange={(nx, ny) =>
                    setState((s) => ({ ...s, cx: nx, cy: ny, checked: false }))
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
