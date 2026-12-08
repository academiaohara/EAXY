"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { dec, HundredSquare } from "./shared";

type State = { w: number; h: number; checked: boolean };
const INITIAL: State = { w: 5, h: 2, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    w: Math.round(num(s.w, 5, 1, 10)),
    h: Math.round(num(s.h, 2, 1, 10)),
    checked: s.checked === true,
  };
};

/** Reto: un rectángulo dentro de la unidad con área 0,24 (w y h en décimas). */
export function checkArea(w: number, h: number) {
  const area = w * h;
  const text = `${dec(w / 10, 1)} · ${dec(h / 10, 1)} = ${dec(area / 100, 2)}`;
  if (area === 24) return { ok: true, message: `Conseguido: ${text}. Décimas por décimas dan centésimas.` };
  return {
    ok: false,
    message: `${text}: ${area < 24 ? "le faltan" : "le sobran"} ${Math.abs(24 - area)} centésima${Math.abs(24 - area) === 1 ? "" : "s"}.`,
  };
}

/** Columnas de una suma: cada número alineado por la coma. */
function Columns({
  rows,
  result,
  pad,
  y = 40,
  op = "+",
}: {
  rows: string[];
  result?: string;
  pad: boolean;
  y?: number;
  op?: string;
}) {
  // Todas las filas con 2 cifras decimales cuando `pad`; si no, tal cual.
  const cell = 40;
  const comma = 260;
  const render = (s: string, yy: number, color: string) => {
    const [int, frac = ""] = s.split(",");
    const f = pad ? frac.padEnd(2, "0") : frac;
    return (
      <g>
        {int!.split("").map((d, i, arr) => (
          <text key={`i${i}`} x={comma - (arr.length - i) * cell + cell / 2} y={yy} textAnchor="middle" fontSize={28} fill={color}>
            {d}
          </text>
        ))}
        <text x={comma} y={yy} textAnchor="middle" fontSize={28} fill={C.derivative}>
          ,
        </text>
        {f.split("").map((d, i) => (
          <text key={`f${i}`} x={comma + i * cell + cell / 2 + 4} y={yy} textAnchor="middle" fontSize={28} fill={pad && i >= frac.length ? C.muted : color}>
            {d}
          </text>
        ))}
      </g>
    );
  };
  return (
    <g>
      <line x1={comma} x2={comma} y1={y - 30} y2={y + rows.length * 40 + 50} stroke={C.derivative} strokeOpacity={0.25} strokeDasharray="4 4" />
      {rows.map((r, i) => (
        <g key={i}>{render(r, y + i * 40, C.ink)}</g>
      ))}
      <text x={comma - 3 * cell} y={y + (rows.length - 1) * 40} fontSize={26} fill={C.muted}>
        {op}
      </text>
      <line x1={comma - 3 * cell} x2={comma + 3 * cell} y1={y + rows.length * 40 - 22} y2={y + rows.length * 40 - 22} stroke={C.ink} />
      {result && render(result, y + rows.length * 40 + 14, C.tangent)}
    </g>
  );
}

export default function N17OperacionesDecimales() {
  const [state, setState] = useNotebookState("n1e-17", INITIAL, validate);
  const result = state.checked ? checkArea(state.w, state.h) : null;

  const pages: NotebookPage[] = [
    {
      title: "Sumar: coma bajo coma",
      beats: 3,
      tutor: {
        say: ["Se colocan las comas en columna para sumar décimas con décimas y centésimas con centésimas."],
        doubts: [
          {
            id: "final",
            label: "¿Por qué no alinear por el final?",
            message: "Porque sumarías décimas con centésimas, que valen distinto.",
          },
        ],
      },
    },
    {
      title: "Restar y estimar",
      beats: 2,
      tutor: {
        say: ["En la resta, si faltan cifras decimales arriba, se añaden ceros."],
        doubts: [
          {
            id: "estimar",
            label: "¿Para qué estimar?",
            message: "Para detectar errores de coma: 18,6 − 7,45 ≈ 19 − 7 = 12. Si te sale 1,115, algo falla.",
          },
        ],
      },
    },
    {
      title: "Multiplicar: décimas por décimas",
      beats: 3,
      tutor: {
        say: ["Un rectángulo de 0,4 por 0,3 dentro de la unidad ocupa 12 casillas de 100: 0,12."],
        doubts: [
          {
            id: "regla",
            label: "¿Cuál es la regla?",
            message: "Se multiplica sin comas y el resultado lleva tantos decimales como los dos factores juntos.",
          },
          {
            id: "menor",
            label: "¿Multiplicar no hace más grande?",
            message: "No si el factor es menor que 1: 0,4 · 0,3 = 0,12 es menor que los dos.",
          },
        ],
      },
    },
    {
      title: "Por 10, 100, 1 000",
      beats: 3,
      tutor: {
        say: ["Multiplicar por 10 mueve cada cifra a la columna de la izquierda: la coma se desplaza un lugar a la derecha."],
        doubts: [
          {
            id: "ceros",
            label: "¿Y si se acaban las cifras?",
            message: "Se añaden ceros: 0,4 · 100 = 40.",
          },
        ],
      },
    },
    {
      title: "Reto: un rectángulo de 0,24",
      done: result?.ok === true,
      tutor: {
        say: ["Arrastra la esquina para formar un rectángulo cuya área sea 0,24 de la unidad."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "0,24 son 24 centésimas. ¿Qué dos números de décimas multiplicados dan 24?",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n1e-17"
      title="Operaciones con números decimales"
      level="1.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · columnas">Sumar: coma bajo coma</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Juan pone 4,35 €; María, 3,1 €; Carla, 6,22 €; y Sergio, 5,3 €.</p>
                  <Reveal at={0} beat={beat}>
                    <p>Se escriben con las comas en la misma columna.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Los huecos se pueden rellenar con ceros: 3,1 = 3,10. No cambian el valor.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="4{,}35 + 3{,}1 + 6{,}22 + 5{,}3 = 18{,}97" />
                    <Note tone="green">Se suma como con naturales y la coma baja en su columna.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Suma en columna de decimales">
                    <Columns rows={["4,35", "3,1", "6,22", "5,3"]} pad={beat >= 1} result={beat >= 2 ? "18,97" : undefined} />
                  </svg>
                  <p className="nb-caption">Rojo: la columna de las comas. Gris: ceros añadidos.</p>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · ceros que hacen falta">Restar y estimar</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">18,6 − 7,45</p>
                  <Reveal at={0} beat={beat}>
                    <p>Arriba falta la centésima: se escribe 18,60 para poder restar columna a columna.</p>
                    <Formula tex="18{,}60 - 7{,}45 = 11{,}15" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Estimación: 19 − 7 = 12. El resultado, 11,15, está cerca: cuadra.</p>
                    <Note tone="green">Estimar antes detecta una coma mal colocada.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Resta en columna de decimales">
                    <Columns rows={["18,6", "7,45"]} pad result="11,15" op="−" y={80} />
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · área de un rectángulo">Multiplicar: décimas por décimas</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Una baldosa de 0,4 m por 0,3 m. ¿Qué área tiene?</p>
                  <Reveal at={0} beat={beat}>
                    <p>Dentro de un cuadrado de 1 m de lado: 4 décimas de ancho y 3 de alto.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Ocupa 4 · 3 = 12 casillas de las 100.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="0{,}4 \cdot 0{,}3 = 0{,}12" />
                    <Note tone="green">Se multiplica sin comas (4 · 3 = 12) y se ponen 1 + 1 = 2 decimales.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Rectángulo de 0,4 por 0,3 dentro de la unidad">
                    <HundredSquare x={110} y={30} size={250} cells={0} />
                    <rect x={110} y={30 + 250 - 3 * 25} width={4 * 25} height={3 * 25} fill={beat >= 1 ? `${C.secant}66` : `${C.secant}33`} stroke={C.secant} strokeWidth={2.4} />
                    <text x={160} y={300} textAnchor="middle" fontSize={15} fill={C.secant}>
                      0,4
                    </text>
                    <text x={96} y={247} textAnchor="end" fontSize={15} fill={C.secant}>
                      0,3
                    </text>
                    {beat >= 2 && (
                      <text x={400} y={160} fontSize={22} fontWeight={600} fill={C.tangent}>
                        0,12
                      </text>
                    )}
                  </svg>
                  <p className="nb-caption">El cuadrado grande mide 1 × 1; cada casilla, 0,01.</p>
                </div>
              </div>
            </>
          );
        if (page === 3) {
          const shift = beat; // 0: 2,45 · 1   1: · 10   2: · 100
          const digits = ["2", "4", "5"];
          const orders = ["C", "D", "U", "d", "c"];
          const value = ["2,45", "24,5", "245"][shift];
          return (
            <>
              <PageHeading eyebrow="Explicar · desplazar la coma">Por 10, 100, 1 000</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>2,45: un 2 en las unidades, un 4 en las décimas y un 5 en las centésimas.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Por 10, cada cifra pasa a la columna de la izquierda: 24,5.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Por 100, dos columnas: 245.</p>
                    <Note tone="green">Por 10, 100, 1 000: la coma va 1, 2, 3 lugares a la derecha.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Las cifras de 2,45 se desplazan al multiplicar por 10 y por 100">
                    {orders.map((o, i) => (
                      <g key={o}>
                        <rect x={40 + i * 82} y={70} width={76} height={30} fill="#264e8210" />
                        <text x={78 + i * 82} y={91} textAnchor="middle" fontSize={15} fill={C.muted}>
                          {o}
                        </text>
                        <rect x={40 + i * 82} y={104} width={76} height={70} fill="#fffef7" stroke="#264e8233" />
                      </g>
                    ))}
                    <line x1={40 + 3 * 82 - 3} x2={40 + 3 * 82 - 3} y1={64} y2={180} stroke={C.derivative} strokeWidth={3} />
                    {digits.map((d, i) => (
                      <text key={i} x={78 + (2 + i - shift) * 82} y={152} textAnchor="middle" fontSize={36} fill={C.curve} style={{ transition: "x 0.6s" }}>
                        {d}
                      </text>
                    ))}
                    <text x={240} y={240} textAnchor="middle" fontSize={26} fontWeight={600} fill={C.ink}>
                      {["2,45", "2,45 · 10 = 24,5", "2,45 · 100 = 245"][shift]}
                    </text>
                    <text x={240} y={275} textAnchor="middle" fontSize={14} fill={C.muted}>
                      {value === "245" ? "sin cifras decimales" : ""}
                    </text>
                  </svg>
                  <p className="nb-caption">La línea roja es la coma: las cifras se mueven y ella se queda.</p>
                </div>
              </div>
            </>
          );
        }
        const { w, h } = state;
        const size = 250,
          x0 = 60,
          y0 = 30,
          u = 25;
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Un rectángulo de 0,24</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  El cuadrado grande es la unidad. Arrastra la esquina E para formar un rectángulo de área 0,24.
                </p>
                <p className="nb-caption">Los lados cambian de 0,1 en 0,1.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: rectángulo dentro de la unidad">
                  <HundredSquare x={x0} y={y0} size={size} cells={0} color={C.muted} />
                  <rect x={x0} y={y0 + size - h * u} width={w * u} height={h * u} fill={solved ? `${C.tangent}55` : `${C.secant}44`} stroke={solved ? C.tangent : C.secant} strokeWidth={2.4} />
                  <text x={x0 + (w * u) / 2} y={y0 + size + 22} textAnchor="middle" fontSize={15} fill={C.secant}>
                    {dec(w / 10, 1)}
                  </text>
                  <text x={x0 - 10} y={y0 + size - (h * u) / 2 + 5} textAnchor="end" fontSize={15} fill={C.secant}>
                    {dec(h / 10, 1)}
                  </text>
                  {solved && (
                    <text x={x0 + size + 24} y={y0 + 130} fontSize={24} fontWeight={600} fill={C.tangent}>
                      0,24
                    </text>
                  )}
                  <DraggablePoint
                    x={x0 + w * u}
                    y={y0 + size - h * u}
                    label="E"
                    color={C.point}
                    step={u}
                    onMove={(px, py) => {
                      const nw = Math.max(1, Math.min(10, Math.round((px - x0) / u)));
                      const nh = Math.max(1, Math.min(10, Math.round((y0 + size - py) / u)));
                      setState((s) => ({ ...s, w: nw, h: nh, checked: false }));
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
