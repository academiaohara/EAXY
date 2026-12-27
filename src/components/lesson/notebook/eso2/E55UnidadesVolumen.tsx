"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { IsoCube } from "../naturales-1eso/shared";

import { hsub } from "../svg-sub";
const BRICK_SRC = "/lesson/notebook/volumen-2eso/brick-leche.png";

function BrickFallback({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <rect x={x - 18} y={y - 26} width={28} height={52} rx={2} fill="#eff6ff" stroke={C.ink} strokeWidth={1.7} />
      <polygon
        points={`${x + 10},${y - 26} ${x + 20},${y - 32} ${x + 20},${y + 20} ${x + 10},${y + 26}`}
        fill="#dbeafe"
        stroke={C.ink}
        strokeWidth={1.6}
      />
      <polygon
        points={`${x - 18},${y - 26} ${x - 8},${y - 32} ${x + 20},${y - 32} ${x + 10},${y - 26}`}
        fill="#bfdbfe"
        stroke={C.ink}
        strokeWidth={1.6}
      />
      <ellipse cx={x + 2} cy={y - 29} rx={4.5} ry={2.2} fill={C.curve} stroke={C.ink} strokeWidth={1.2} />
    </g>
  );
}

/**
 * Capa de cubitos en perspectiva: n × n cubitos de base y `layers` de alto,
 * con la misma proyección que IsoCube (x, yb = esquina inferior izquierda delantera).
 */
function IsoSlab({ x, yb, n, layers, u, color }: { x: number; yb: number; n: number; layers: number; u: number; color: string }) {
  const L = n * u;
  const H = layers * u;
  const d = L * 0.45;
  const y = yb - H;
  const lines = [];
  for (let i = 0; i <= n; i += 1) {
    const t = i * u;
    const o = (i * d) / n;
    lines.push(<line key={`fv${i}`} x1={x + t} y1={y} x2={x + t} y2={yb} />);
    lines.push(<line key={`tv${i}`} x1={x + t} y1={y} x2={x + t + d} y2={y - d} />);
    lines.push(<line key={`th${i}`} x1={x + o} y1={y - o} x2={x + L + o} y2={y - o} />);
    lines.push(<line key={`rv${i}`} x1={x + L + o} y1={y - o} x2={x + L + o} y2={yb - o} />);
  }
  for (let j = 0; j <= layers; j += 1) {
    const yy = y + j * u;
    lines.push(<line key={`fh${j}`} x1={x} y1={yy} x2={x + L} y2={yy} />);
    lines.push(<line key={`rh${j}`} x1={x + L} y1={yy} x2={x + L + d} y2={yy - d} />);
  }
  return (
    <g pointerEvents="none">
      <path d={`M${x},${y} h${L} v${H} h${-L} z`} fill={`${color}30`} />
      <path d={`M${x},${y} l${d},${-d} h${L} l${-d},${d} z`} fill={`${color}44`} />
      <path d={`M${x + L},${y} l${d},${-d} v${H} l${-d},${d} z`} fill={`${color}38`} />
      <g stroke={color} strokeWidth={1.1}>{lines}</g>
    </g>
  );
}

export const VOL_UNITS = ["km³", "hm³", "dam³", "m³", "dm³", "cm³", "mm³"];

/** 2,5 m³ colocado en la tabla (tres cifras por columna). */
const CHALLENGE_DIGITS: (string | null)[] = [null, null, null, "002", "500", null, null];

/** Lee un número en una tabla de volumen de 3 cifras por columna. */
export function readVolumeTable(digits: (string | null)[], comma: number): string {
  const first = Math.min(comma, ...digits.map((d, i) => (d !== null ? i : Infinity)));
  const last = Math.max(comma, ...digits.map((d, i) => (d !== null ? i : -Infinity)));
  let intPart = "";
  let fracPart = "";
  for (let i = first; i <= last; i += 1) {
    const chunk = digits[i] ?? "000";
    if (i <= comma) intPart += chunk;
    else fracPart += chunk;
  }
  intPart = intPart.replace(/^0+(?=\d)/, "") || "0";
  fracPart = fracPart.replace(/0+$/, "");
  const groupedInt = intPart.length >= 4 ? intPart.replace(/\B(?=(\d{3})+(?!\d))/g, "\u202F") : intPart;
  return fracPart ? `${groupedInt},${fracPart}` : groupedInt;
}

/** Geometría de la tabla: columnas de 62 px centradas en x = 240. */
const TABLE_W = 62;
const TABLE_X0 = 240 - (VOL_UNITS.length * TABLE_W) / 2;
/** x de la coma cuando queda detrás de la columna k. */
const COMMA_X = (k: number) => TABLE_X0 + (k + 1) * TABLE_W - 2;

function VolumeUnitTable({
  digits,
  comma,
  y = 54,
  onComma,
  lit = [],
  commaColor = C.derivative,
}: {
  digits: (string | null)[];
  comma: number;
  y?: number;
  onComma?: (index: number) => void;
  lit?: number[];
  commaColor?: string;
}) {
  const n = VOL_UNITS.length;
  const W = TABLE_W;
  const x0 = TABLE_X0;
  const first = Math.min(comma, ...digits.map((d, i) => (d !== null ? i : Infinity)));
  const last = Math.max(comma, ...digits.map((d, i) => (d !== null ? i : -Infinity)));
  const cx = COMMA_X(comma) + 2;
  const empty = digits.every((d) => d === null);

  return (
    <g>
      {VOL_UNITS.map((u, i) => {
        const d = digits[i];
        const show = !empty && i >= first && i <= last;
        const text = d ?? "000";
        return (
          <g key={u} pointerEvents="none">
            <rect x={x0 + i * W} y={y} width={W - 4} height={28} rx={3} fill={lit.includes(i) ? "#f5d85a66" : "#264e8212"} />
            <text x={x0 + i * W + (W - 4) / 2} y={y + 19} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.muted}>
              {u}
            </text>
            <rect
              x={x0 + i * W}
              y={y + 32}
              width={W - 4}
              height={54}
              rx={3}
              fill={lit.includes(i) ? "#f5d85a33" : "#fffef7"}
              stroke="#264e8238"
              strokeWidth={1.3}
            />
            {show && (
              <text
                x={x0 + i * W + (W - 4) / 2}
                y={y + 66}
                textAnchor="middle"
                fontSize={19}
                fontWeight={600}
                fill={d === null ? C.muted : C.ink}
              >
                {text}
              </text>
            )}
          </g>
        );
      })}
      <text x={cx - 2} y={y + 78} textAnchor="middle" fontSize={34} fontWeight={700} fill={commaColor} pointerEvents="none">
        ,
      </text>
      {onComma && (
        <>
          <line x1={cx - 2} x2={cx - 2} y1={y + 88} y2={y + 118} stroke={C.point} strokeWidth={2} pointerEvents="none" />
          <DraggablePoint
            x={cx - 2}
            y={y + 124}
            label="Coma de la tabla de volumen"
            color={C.point}
            step={W}
            onMove={(px) => {
              const k = Math.round((px - x0) / W) - 1;
              onComma(Math.max(0, Math.min(n - 1, k)));
            }}
          />
        </>
      )}
    </g>
  );
}

type State = { comma: number; checked: boolean };
const INITIAL: State = { comma: 3, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { comma: Math.round(num(s.comma, INITIAL.comma, 0, 6)), checked: s.checked === true };
};

/**
 * Reto: expresar 2,5 m³ en litros moviendo la coma (tres cifras por columna).
 * La tabla no tiene columna de litros: hay que recordar que 1 l = 1 dm³ (coma tras dm³).
 */
export function checkVolumeUnits(comma: number) {
  const read = `${readVolumeTable(CHALLENGE_DIGITS, comma)} ${VOL_UNITS[comma]}`;
  if (comma === 4) {
    return {
      ok: true,
      message: `Conseguido: 2,5 m³ = ${read}, y como 1 dm³ = 1 l, son 2 500 litros. De m³ a dm³ hay un escalón: tres cifras a la derecha.`,
    };
  }
  if (comma < 4) {
    return {
      ok: false,
      message: `Ahora se lee ${read}. Esa unidad es mayor que el litro, que equivale a 1 dm³: arrastra la coma hacia la derecha.`,
    };
  }
  if (comma === 5) {
    return {
      ok: false,
      message: `Ahora se lee ${read}: eso son mililitros (1 cm³ = 1 ml), no litros. El litro equivale a 1 dm³: retrocede un escalón.`,
    };
  }
  return {
    ok: false,
    message: `Ahora se lee ${read}. Te has pasado a mm³: el litro equivale a 1 dm³, dos escalones a la izquierda.`,
  };
}

export default function E55UnidadesVolumen() {
  const [state, setState] = useNotebookState("n2e-55", INITIAL, validate);
  const result = state.checked ? checkVolumeUnits(state.comma) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Un decímetro cúbico, en cubitos",
      beats: 3,
      tutor: {
        say: ["La unidad de volumen es un cubo de arista unidad. En 1 dm³ caben 10 · 10 · 10 = 1 000 cm³."],
        doubts: [
          {
            id: "cubitos",
            label: "¿Por qué 1 000 y no 10?",
            message: "Porque hay 10 cubitos de largo, 10 de ancho en cada capa (100) y 10 capas de alto: 10 · 10 · 10 = 1 000.",
          },
        ],
      },
    },
    {
      title: "Las unidades: de mil en mil",
      beats: 3,
      tutor: {
        say: ["Cada columna de volumen guarda tres cifras: un salto mueve la coma tres lugares."],
        doubts: [
          {
            id: "ceros",
            label: "¿Cuántos ceros añado de m³ a cm³?",
            message: "Dos saltos (m³ → dm³ → cm³): 2 · 3 = 6 lugares, es decir, se multiplica por 1 000 000.",
          },
        ],
      },
    },
    {
      title: "Volumen y capacidad",
      beats: 3,
      tutor: {
        say: ["Un cubo de 1 dm de arista ocupa 1 dm³ y en él cabe exactamente 1 litro."],
        doubts: [
          {
            id: "agua",
            label: "¿Y cuánto pesa 1 dm³ de agua?",
            message: "1 litro de agua pesa 1 kg, y 1 cm³ (1 ml) de agua pesa 1 g.",
          },
        ],
      },
    },
    {
      title: "Reto: 2,5 m³ en litros",
      done: solved,
      tutor: {
        say: ["Arrastra la coma por la tabla hasta que 2,5 m³ quede expresado en litros."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "La tabla no tiene columna de litros. Recuerda qué unidad de volumen equivale a 1 litro y coloca la coma detrás de esa columna.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n2e-55"
      title="Unidades de volumen"
      level="2.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar; contar cubitos">Un decímetro cúbico, en cubitos</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    La unidad de volumen es el <strong>cubo de arista 1 unidad</strong>: cm³, dm³, m³… Un cubo de <strong>1 dm</strong> tiene <strong>10 cm</strong> de arista.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <p>En la base caben 10 filas de 10 cubitos de 1 cm³:</p>
                    <Formula tex="10 \cdot 10 = 100\,\text{cm}^3\text{ por capa}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Como hay 10 capas apiladas:</p>
                    <Formula tex="1\,\text{dm}^3 = 10 \cdot 10 \cdot 10 = 1\,000\,\text{cm}^3" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cubo de 1 dm de arista descompuesto en 1 000 cm³">
                    {beat === 0 && (
                      <g>
                        <IsoCube x={135} y={95} n={1} u={150} color={C.curve} />
                        <text x={210} y={272} textAnchor="middle" fontSize={15} fill={C.curve}>
                          1 dm = 10 cm
                        </text>
                        <text x={378} y={145} fontSize={16} fontWeight={600} fill={C.ink}>
                          {hsub("1 dm³")}
                        </text>
                      </g>
                    )}
                    {beat === 1 && (
                      <g>
                        <IsoCube x={135} y={95} n={1} u={150} color={C.muted} />
                        <IsoSlab x={135} yb={245} n={10} layers={1} u={15} color={C.secant} />
                        <text x={240} y={280} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.secant}>
                          {hsub("1 capa = 10 × 10 = 100 cubitos de 1 cm³")}
                        </text>
                      </g>
                    )}
                    {beat >= 2 && (
                      <g>
                        <IsoCube x={135} y={95} n={10} u={15} color={C.curve} />
                        <text x={240} y={280} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.tangent}>
                          {hsub("10 capas × 100 = 1 000 cm³")}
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
          const ex1: (string | null)[] = [null, null, "000", "039", "720", null, null];
          const ex2: (string | null)[] = [null, null, null, "438", "012", null, null];
          const activeDigits = beat < 2 ? ex1 : ex2;
          const activeComma = beat === 0 ? 2 : beat === 1 ? 4 : 5;
          return (
            <>
              <PageHeading eyebrow="Explicar; tres cifras por columna">Las unidades: de mil en mil</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Cada unidad es <strong>1 000 veces</strong> la inferior: en la tabla, cada columna ocupa <strong>tres cifras</strong>.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <p>De dam³ a dm³ hay dos escalones (6 cifras a la derecha):</p>
                    <Formula tex="0{,}03972\,\text{dam}^3 = 39\,720\,\text{dm}^3" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>En forma compleja, cada parte va en su columna y se rellenan con ceros los huecos:</p>
                    <Formula tex="438\,\text{m}^3\ 12\,\text{dm}^3 = 438\,012\,000\,\text{cm}^3" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tabla de unidades de volumen de tres en tres cifras">
                    <VolumeUnitTable digits={activeDigits} comma={activeComma} y={58} lit={[activeComma]} />
                    {beat === 1 && (
                      <g pointerEvents="none">
                        <defs>
                          <marker id="e55-jump" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
                            <path d="M0 0 L10 5 L0 10 z" fill={C.point} />
                          </marker>
                        </defs>
                        {/* Saltos de la coma: de dam³ a m³ y de m³ a dm³ (por encima de la cabecera) */}
                        {[2, 3].map((k) => {
                          const x1 = COMMA_X(k);
                          const x2 = COMMA_X(k + 1);
                          return (
                            <g key={k}>
                              <path d={`M${x1 + 4},52 Q${(x1 + x2) / 2},22 ${x2 - 4},52`} fill="none" stroke={C.point} strokeWidth={1.8} markerEnd="url(#e55-jump)" />
                              <text x={(x1 + x2) / 2} y={20} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.point}>
                                × 1 000
                              </text>
                            </g>
                          );
                        })}
                      </g>
                    )}
                    <text x={240} y={210} textAnchor="middle" fontSize={23} fontWeight={600} fill={C.ink}>
                      {readVolumeTable(activeDigits, activeComma)} {VOL_UNITS[activeComma]}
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
              <PageHeading eyebrow="Explicar; relación con el litro">Volumen y capacidad</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    En un recipiente cúbico de <strong>1 dm</strong> de arista cabe exactamente <strong>1 litro</strong>:
                  </p>
                  <Formula tex="1\,\text{dm}^3 = 1\,\text{l}" />
                  <Reveal at={1} beat={beat}>
                    <Formula tex="1\,\text{cm}^3 = 1\,\text{ml} \qquad 1\,\text{m}^3 = 1\,000\,\text{l}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      Con agua, 1 dm³ (1 l) pesa 1 kg y 1 cm³ (1 ml) pesa 1 g.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Equivalencia entre un decímetro cúbico y un litro">
                    {beat === 0 ? (
                      <IsoCube x={72} y={76} n={1} u={96} color={C.curve} />
                    ) : (
                      <g pointerEvents="none">
                        <IsoCube x={72} y={76} n={10} u={9.6} color={C.curve} />
                        {/* Un cubito de 1 cm³ en la esquina delantera inferior */}
                        <IsoCube x={72} y={162.4} n={1} u={9.6} color={C.tangent} />
                        <line x1={76.8} y1={175} x2={76.8} y2={226} stroke={C.tangent} strokeWidth={1.3} />
                        <text x={84} y={240} fontSize={14} fontWeight={600} fill={C.tangent}>
                          {hsub("1 cm³ = 1 ml")}
                        </text>
                        {beat >= 2 && (
                          <text x={84} y={260} fontSize={14} fontWeight={600} fill={C.tangent}>
                            con agua: 1 g
                          </text>
                        )}
                      </g>
                    )}
                    <text x={120} y={200} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.curve}>
                      {hsub("1 dm³")}
                    </text>
                    <text x={248} y={132} textAnchor="middle" fontSize={26} fontWeight={700} fill={C.ink}>
                      =
                    </text>
                    <Sketch
                      src={BRICK_SRC}
                      x={344}
                      y={122}
                      w={90}
                      h={120}
                      fallback={
                        <g transform="translate(344 122) scale(1.75) translate(-344 -122)">
                          <BrickFallback x={344} y={122} />
                        </g>
                      }
                    />
                    <text x={344} y={200} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.tangent}>
                      1 litro
                    </text>
                    {beat >= 2 && (
                      <text x={344} y={222} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.tangent}>
                        con agua: 1 kg
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">2,5 m³ en litros</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  En la tabla está escrito <strong>2,5 m³</strong>. La tabla no tiene columna de litros: arrastra la coma hasta que la cantidad quede
                  expresada en <strong>litros</strong>.
                </p>
                <Note tone="blue">Cada columna ocupa tres cifras. Los huecos se rellenan con ceros, en gris.</Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: mover la coma en la tabla de volumen hasta expresar 2,5 m³ en litros">
                  <VolumeUnitTable
                    digits={CHALLENGE_DIGITS}
                    comma={state.comma}
                    y={52}
                    lit={[state.comma]}
                    onComma={(k) => setState((s) => ({ ...s, comma: k, checked: false }))}
                  />
                  <text
                    x={240}
                    y={246}
                    textAnchor="middle"
                    fontSize={24}
                    fontWeight={600}
                    fill={solved ? C.tangent : C.ink}
                    pointerEvents="none"
                  >
                    {readVolumeTable(CHALLENGE_DIGITS, state.comma)} {VOL_UNITS[state.comma]}
                  </text>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
