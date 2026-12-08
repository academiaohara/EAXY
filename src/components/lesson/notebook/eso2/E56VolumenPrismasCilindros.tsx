"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";
import { baseVertex, Round, Solid } from "../naturales-1eso/solidos";

/** Prisma de base cuadrada de la hoja 1 y sus capas, vistas en perspectiva. */
const PRISM = { cx: 130, cy: 250, r: 72, h: 150 };
const prismBase = (dy: number) =>
  Array.from({ length: 4 }, (_, k) => baseVertex(4, k, PRISM.cx, PRISM.cy, PRISM.r))
    .map((p) => `${p.x},${p.y - dy}`)
    .join(" ");

type State = { r: number; h: number; checked: boolean };
const INITIAL: State = { r: 2, h: 3, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    r: Math.round(num(s.r, INITIAL.r, 1, 6)),
    h: Math.round(num(s.h, INITIAL.h, 1, 8)),
    checked: s.checked === true,
  };
};

/** Reto: cilindro de radio r y altura h con volumen 251,2 cm³ (pi ≈ 3,14). */
export function checkCylinderVolume(r: number, h: number) {
  const vol = Math.round(3.14 * r * r * h * 100) / 100;
  if (r === 4 && h === 5) {
    return {
      ok: true,
      message: "Conseguido: con r = 4 cm y h = 5 cm, V = 3,14 · 4² · 5 = 251,2 cm³.",
    };
  }
  if (r === 5 && h === 4) {
    return {
      ok: false,
      message: "Con r = 5 cm y h = 4 cm sale V = 314 cm³. Recuerda que en π · r² · h el radio va al cuadrado: intercambia radio y altura.",
    };
  }
  if (vol < 251.2) {
    return {
      ok: false,
      message: `Con r = ${r} cm y h = ${h} cm, V = 3,14 · ${r}² · ${h} = ${es(vol, 2)} cm³. Falta volumen para llegar a 251,2 cm³.`,
    };
  }
  return {
    ok: false,
    message: `Con r = ${r} cm y h = ${h} cm, V = 3,14 · ${r}² · ${h} = ${es(vol, 2)} cm³. Te pasas de 251,2 cm³: reduce el radio o la altura.`,
  };
}

const CX = 200;
const CY = 246;
const SCALE = 18; // 1 cm = 18 px
const RULER_X = 360;

function Cota({ x, y1, y2 }: { x: number; y1: number; y2: number }) {
  return (
    <g stroke={C.ink} strokeWidth={1.4}>
      <line x1={x} y1={y1} x2={x} y2={y2} />
      <line x1={x - 6} y1={y1} x2={x + 6} y2={y1} />
      <line x1={x - 6} y1={y2} x2={x + 6} y2={y2} />
    </g>
  );
}

export default function E56VolumenPrismasCilindros() {
  const [state, setState] = useNotebookState("n2e-56", INITIAL, validate);
  const result = state.checked ? checkCylinderVolume(state.r, state.h) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Volumen de una figura prismática",
      beats: 3,
      tutor: {
        say: ["El volumen de cualquier prisma o cilindro es el área de su base multiplicada por la altura."],
        doubts: [
          {
            id: "oblicuo",
            label: "¿Y si el prisma está inclinado?",
            message: "La altura es la distancia perpendicular entre las dos bases, así que V = Abase · h sigue valiendo.",
          },
        ],
      },
    },
    {
      title: "Ortoedro y prisma triangular",
      beats: 3,
      tutor: {
        say: ["Calcula primero el área de la base según su polígono y luego multiplica por la altura en la misma unidad."],
        doubts: [
          {
            id: "unidades",
            label: "¿Qué pasa si mezclo cm y dm?",
            message: "Antes de multiplicar, pasa todas las medidas a la misma unidad (por ejemplo, 2 dm = 20 cm).",
          },
        ],
      },
    },
    {
      title: "El cilindro: base por altura",
      beats: 3,
      tutor: {
        say: ["En el cilindro la base es un círculo de área π · r², luego V = π · r² · h."],
        doubts: [
          {
            id: "diametro",
            label: "¿Y si me dan el diámetro?",
            message: "Divide el diámetro entre 2 para hallar el radio antes de elevarlo al cuadrado.",
          },
        ],
      },
    },
    {
      title: "Reto: cilindro de 251,2 cm³",
      done: solved,
      tutor: {
        say: ["Arrastra el radio R y la altura H hasta construir un cilindro de 251,2 cm³ (π ≈ 3,14)."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Divide 251,2 : 3,14 = 80. Busca un radio y una altura enteros con r² · h = 80.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n2e-56"
      title="Volumen del prisma y del cilindro"
      level="2.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · apilar capas iguales">Volumen de una figura prismática</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Si cortas un prisma paralelamente a su base, todas las capas son <strong>iguales a la base</strong>.
                  </p>
                  <Reveal at={1} beat={beat}>
                    <p>
                      El volumen es la capa de área A<sub>base</sub> repetida a lo largo de la altura h:
                    </p>
                    <Formula tex="V = A_{\text{base}} \cdot h" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>En un cilindro la base es un círculo de radio r:</p>
                    <Formula tex="V_{\text{cilindro}} = \pi r^2 \cdot h" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Prisma y cilindro como capas iguales a la base apiladas">
                    <g pointerEvents="none">
                      <polygon points={prismBase(0)} fill={`${C.secant}44`} />
                      <Solid kind="prisma" n={4} cx={PRISM.cx} cy={PRISM.cy} r={PRISM.r} h={PRISM.h} color={C.curve} />
                      <text x={PRISM.cx} y={300} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.secant}>
                        A<tspan fontSize={10} dy={3}>base</tspan>
                      </text>
                    </g>
                    {beat >= 1 && (
                      <g pointerEvents="none">
                        {[1, 2, 3, 4].map((k) => (
                          <polygon
                            key={k}
                            points={prismBase((k * PRISM.h) / 5)}
                            fill={`${C.secant}14`}
                            stroke={C.secant}
                            strokeWidth={1.3}
                            strokeDasharray="4 3"
                          />
                        ))}
                        <Cota x={56} y1={PRISM.cy} y2={PRISM.cy - PRISM.h} />
                        <text x={44} y={PRISM.cy - PRISM.h / 2 + 5} textAnchor="end" fontSize={15} fontWeight={600} fill={C.ink}>
                          h
                        </text>
                      </g>
                    )}
                    {beat >= 2 && (
                      <g pointerEvents="none">
                        <ellipse cx={350} cy={250} rx={58} ry={22} fill={`${C.secant}44`} />
                        <Round kind="cilindro" cx={350} cy={250} r={58} h={150} color={C.tangent} />
                        {[1, 2, 3, 4].map((k) => (
                          <ellipse
                            key={k}
                            cx={350}
                            cy={250 - k * 30}
                            rx={58}
                            ry={22}
                            fill="none"
                            stroke={C.secant}
                            strokeWidth={1.3}
                            strokeDasharray="4 3"
                          />
                        ))}
                        <text x={350} y={300} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.secant}>
                          A<tspan fontSize={10} dy={3}>base</tspan>
                          <tspan dy={-3}> = πr²</tspan>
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
              <PageHeading eyebrow="Explicar · primero la base">Ortoedro y prisma triangular</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Un ortoedro de base 15 dm × 9 dm y 8 dm de altura:</p>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="A_{\text{base}} = 15 \cdot 9 = 135\,\text{dm}^2 \;\Rightarrow\; V = 135 \cdot 8 = 1\,080\,\text{dm}^3" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Un prisma cuya base es un triángulo rectángulo de catetos 15 cm y 12 cm, con altura 2 dm = 20 cm:</p>
                    <Formula tex="A_{\text{base}} = \dfrac{15 \cdot 12}{2} = 90\,\text{cm}^2 \;\Rightarrow\; V = 90 \cdot 20 = 1\,800\,\text{cm}^3" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ortoedro con la base sombreada y prisma de base triángulo rectángulo">
                    <g pointerEvents="none">
                      {beat >= 1 && (
                        <polygon points="50,222 78.6,193.4 213.6,193.4 185,222" fill={`${C.secant}55`} stroke={C.secant} strokeWidth={1.6} />
                      )}
                      <g stroke={C.curve} strokeWidth={1.2} strokeDasharray="5 4" strokeOpacity={0.6}>
                        <line x1={78.6} y1={121.4} x2={78.6} y2={193.4} />
                        <line x1={78.6} y1={193.4} x2={213.6} y2={193.4} />
                        <line x1={50} y1={222} x2={78.6} y2={193.4} />
                      </g>
                      <rect x={50} y={150} width={135} height={72} fill={`${C.curve}1c`} stroke={C.curve} strokeWidth={2.2} />
                      <polygon points="50,150 78.6,121.4 213.6,121.4 185,150" fill={`${C.curve}2e`} stroke={C.curve} strokeWidth={2.2} />
                      <polygon points="185,150 213.6,121.4 213.6,193.4 185,222" fill={`${C.curve}24`} stroke={C.curve} strokeWidth={2.2} />
                      <text x={117.5} y={242} textAnchor="middle" fontSize={13} fill={C.ink}>
                        15 dm
                      </text>
                      <text x={206} y={222} fontSize={13} fill={C.ink}>
                        9 dm
                      </text>
                      <text x={42} y={191} textAnchor="end" fontSize={13} fill={C.ink}>
                        8 dm
                      </text>
                    </g>
                    {beat >= 2 && (
                      <g pointerEvents="none">
                        <g stroke={C.tangent} strokeWidth={1.2} strokeDasharray="5 4" strokeOpacity={0.6}>
                          <line x1={325.5} y1={224.5} x2={325.5} y2={104.5} />
                          <line x1={300} y1={250} x2={325.5} y2={224.5} />
                          <line x1={390} y1={250} x2={325.5} y2={224.5} />
                        </g>
                        <rect x={300} y={130} width={90} height={120} fill={`${C.tangent}18`} stroke={C.tangent} strokeWidth={2.2} />
                        <polygon points="300,130 390,130 325.5,104.5" fill={`${C.secant}44`} stroke={C.tangent} strokeWidth={2.2} />
                        <polyline points="308,130 313.7,124.3 305.7,124.3" fill="none" stroke={C.tangent} strokeWidth={1.3} />
                        <text x={345} y={270} textAnchor="middle" fontSize={13} fill={C.ink}>
                          15 cm
                        </text>
                        <text x={306} y={110} textAnchor="end" fontSize={13} fill={C.ink}>
                          12 cm
                        </text>
                        <text x={398} y={195} fontSize={13} fill={C.ink}>
                          20 cm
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
              <PageHeading eyebrow="Explicar · el radio, al cuadrado">El cilindro: base por altura</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Un cilindro de radio 10 cm y altura 20 cm (usa π ≈ 3,14).</p>
                  <Reveal at={1} beat={beat}>
                    <p>La base es un círculo:</p>
                    <Formula tex="A_{\text{base}} = 3{,}14 \cdot 10^2 = 314\,\text{cm}^2" />
                    <Note tone="red">10² = 10 · 10 = 100, no 10 · 2.</Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Esa base se repite a lo largo de los 20 cm:</p>
                    <Formula tex="V = 314 \cdot 20 = 6\,280\,\text{cm}^3 = 6{,}28\,\text{l}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cilindro de radio 10 cm y altura 20 cm: base y capas">
                    <g pointerEvents="none">
                      {beat >= 1 && <ellipse cx={200} cy={240} rx={80} ry={30.4} fill={`${C.secant}44`} />}
                      <Round kind="cilindro" cx={200} cy={240} r={80} h={150} color={C.curve} />
                      {beat >= 2 &&
                        [1, 2, 3, 4].map((k) => (
                          <ellipse
                            key={k}
                            cx={200}
                            cy={240 - k * 30}
                            rx={80}
                            ry={30.4}
                            fill="none"
                            stroke={C.secant}
                            strokeWidth={1.3}
                            strokeDasharray="4 3"
                          />
                        ))}
                      <line x1={200} y1={240} x2={280} y2={240} stroke={C.secant} strokeWidth={2} />
                      <circle cx={200} cy={240} r={3} fill={C.ink} />
                      <text x={240} y={292} textAnchor="middle" fontSize={13} fill={C.secant}>
                        r = 10 cm
                      </text>
                      <Cota x={104} y1={240} y2={90} />
                      <text x={94} y={170} textAnchor="end" fontSize={13} fill={C.ink}>
                        h = 20 cm
                      </text>
                      {beat >= 1 && (
                        <text x={294} y={268} fontSize={14} fontWeight={600} fill={C.secant}>
                          314 cm²
                        </text>
                      )}
                      {beat >= 2 && (
                        <text x={294} y={160} fontSize={15} fontWeight={600} fill={C.tangent}>
                          6 280 cm³
                        </text>
                      )}
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const rPx = state.r * SCALE;
        const hPx = state.h * SCALE;
        const ryPx = rPx * 0.38;

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Cilindro de 251,2 cm³</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Arrastra el asa del <strong>radio (R)</strong> y el asa de la <strong>altura (H)</strong> para construir un cilindro de volumen{" "}
                  <strong>251,2 cm³</strong> (usa π ≈ 3,14).
                </p>
                <p>Radio y altura cambian de centímetro en centímetro.</p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: cilindro de radio y altura ajustables">
                  {/* Regla de altura (0..8 cm), a la derecha del cilindro más ancho (r = 6 llega a x = 308) */}
                  <g pointerEvents="none">
                    <line x1={RULER_X} y1={CY} x2={RULER_X} y2={CY - 8 * SCALE} stroke="#cbd5e1" strokeWidth={1.6} />
                    {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((cm) => (
                      <g key={`h${cm}`}>
                        <line
                          x1={RULER_X - (cm % 2 === 0 ? 6 : 3)}
                          y1={CY - cm * SCALE}
                          x2={RULER_X + (cm % 2 === 0 ? 6 : 3)}
                          y2={CY - cm * SCALE}
                          stroke={C.muted}
                          strokeWidth={1.3}
                        />
                        {cm % 2 === 0 && (
                          <text x={RULER_X + 12} y={CY - cm * SCALE + 4} fontSize={12} fill={C.muted}>
                            {cm}
                          </text>
                        )}
                      </g>
                    ))}
                    <text x={RULER_X} y={CY - 8 * SCALE - 14} textAnchor="middle" fontSize={12} fill={C.muted}>
                      h (cm)
                    </text>
                    <line
                      x1={CX + rPx + 6}
                      y1={CY - hPx}
                      x2={RULER_X - 8}
                      y2={CY - hPx}
                      stroke={C.secant}
                      strokeWidth={1}
                      strokeDasharray="2 4"
                    />
                  </g>

                  <g pointerEvents="none">
                    <Round kind="cilindro" cx={CX} cy={CY} r={rPx} h={hPx} color={solved ? C.tangent : C.curve} />
                    <line x1={CX} y1={CY} x2={CX + rPx} y2={CY} stroke={C.point} strokeWidth={2} />
                    {Array.from({ length: state.r - 1 }, (_, i) => (
                      <line
                        key={`t${i}`}
                        x1={CX + (i + 1) * SCALE}
                        y1={CY - 4}
                        x2={CX + (i + 1) * SCALE}
                        y2={CY + 4}
                        stroke={C.point}
                        strokeWidth={1.3}
                      />
                    ))}
                    <line x1={CX} y1={CY} x2={CX} y2={CY - hPx} stroke={C.secant} strokeWidth={2} strokeDasharray="4 3" />
                    {/* r bajo el arco delantero de la base; h a la izquierda del cilindro */}
                    <text x={CX + rPx / 2} y={CY + ryPx + 20} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.point}>
                      r = {state.r} cm
                    </text>
                    <text x={CX - rPx - 10} y={CY - hPx / 2 + 4} textAnchor="end" fontSize={13} fontWeight={600} fill={C.secant}>
                      h = {state.h} cm
                    </text>
                  </g>

                  <DraggablePoint
                    x={CX + rPx}
                    y={CY}
                    label="Radio R del cilindro"
                    color={C.point}
                    step={SCALE}
                    onMove={(mx) => {
                      const nextR = Math.max(1, Math.min(6, Math.round((mx - CX) / SCALE)));
                      setState((s) => ({ ...s, r: nextR, checked: false }));
                    }}
                  />
                  <DraggablePoint
                    x={CX}
                    y={CY - hPx}
                    label="Altura H del cilindro"
                    color={C.secant}
                    step={SCALE}
                    onMove={(_, my) => {
                      const nextH = Math.max(1, Math.min(8, Math.round((CY - my) / SCALE)));
                      setState((s) => ({ ...s, h: nextH, checked: false }));
                    }}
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
