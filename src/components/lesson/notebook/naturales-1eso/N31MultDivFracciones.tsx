"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { Jump, Mark, NumberLine } from "./shared";

/** Reto: rectángulo de cuartos (columnas) por tercios (filas) con área 1/2. */
type State = { w: number; h: number; checked: boolean };
const INITIAL: State = { w: 1, h: 1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { w: Math.round(num(s.w, 1, 1, 4)), h: Math.round(num(s.h, 1, 1, 3)), checked: s.checked === true };
};

export function checkHalf(w: number, h: number) {
  const area = w * h;
  const text = `${w}/4 · ${h}/3 = ${area}/12`;
  if (area === 6) return { ok: true, message: `Conseguido: ${text} = 1/2. Una parte de una parte.` };
  return { ok: false, message: `${text}. Para 1/2 hacen falta 6 de los 12 cuadraditos: ${area < 6 ? "faltan" : "sobran"} ${Math.abs(6 - area)}.` };
}

/** Cuadrado unidad con columnas en `cols` partes y filas en `rows` partes; sombrea `a` columnas y `b` filas. */
function AreaSquare({ x, y, size, cols, rows, a, b, solved }: { x: number; y: number; size: number; cols: number; rows: number; a: number; b: number; solved?: boolean }) {
  const cw = size / cols,
    rh = size / rows;
  return (
    <g>
      <rect x={x} y={y} width={a * cw} height={size} fill={`${C.curve}26`} />
      <rect x={x} y={y + size - b * rh} width={size} height={b * rh} fill={`${C.secant}26`} />
      <rect x={x} y={y + size - b * rh} width={a * cw} height={b * rh} fill={solved ? `${C.tangent}88` : `${C.point}66`} />
      {Array.from({ length: cols - 1 }, (_, k) => (
        <line key={`c${k}`} x1={x + (k + 1) * cw} x2={x + (k + 1) * cw} y1={y} y2={y + size} stroke={C.curve} />
      ))}
      {Array.from({ length: rows - 1 }, (_, k) => (
        <line key={`r${k}`} x1={x} x2={x + size} y1={y + (k + 1) * rh} y2={y + (k + 1) * rh} stroke={C.secant} />
      ))}
      <rect x={x} y={y} width={size} height={size} fill="none" stroke={C.ink} strokeWidth={2} />
    </g>
  );
}

export default function N31MultDivFracciones() {
  const [state, setState] = useNotebookState("n1e-31", INITIAL, validate);
  const result = state.checked ? checkHalf(state.w, state.h) : null;

  const pages: NotebookPage[] = [
    {
      title: "Una parte de una parte",
      beats: 3,
      tutor: {
        say: ["Multiplicar fracciones es tomar una parte de otra parte: numerador por numerador y denominador por denominador."],
        doubts: [
          {
            id: "comun",
            label: "¿Hace falta común denominador?",
            message: "No: no juntas trozos, partes uno en trozos más pequeños.",
          },
          {
            id: "menor",
            label: "¿El producto es más pequeño?",
            message: "Si las dos fracciones son menores que 1, sí: es una parte de una parte.",
          },
        ],
      },
    },
    {
      title: "Simplificar antes de multiplicar",
      beats: 2,
      tutor: {
        say: ["Si un factor de arriba y otro de abajo se repiten, se tachan antes de multiplicar: menos cuentas."],
        doubts: [
          {
            id: "tachar",
            label: "¿Puedo tachar dos de arriba?",
            message: "No: solo uno de arriba con otro igual de abajo.",
          },
        ],
      },
    },
    {
      title: "Dividir: cuántas veces cabe",
      beats: 3,
      tutor: {
        say: ["Dividir entre una fracción es preguntar cuántas veces cabe. Se multiplica por la inversa."],
        doubts: [
          {
            id: "inversa",
            label: "¿A cuál le doy la vuelta?",
            message: "Solo a la fracción por la que divides. La primera se queda igual.",
          },
        ],
      },
    },
    {
      title: "Reto: un producto que valga 1/2",
      done: result?.ok === true,
      tutor: {
        say: ["El cuadrado está partido en cuartos (columnas) y tercios (filas). Arrastra la esquina para formar un producto que valga 1/2."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "1/2 son 6 de los 12 cuadraditos. ¿Cuántas columnas por cuántas filas dan 6?",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n1e-31"
      title="Multiplicación y división de fracciones"
      level="1.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · el cuadrado unidad">Una parte de una parte</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">3/4 de 2/5</p>
                  <Reveal at={0} beat={beat}>
                    <p>Primero, 2/5: dos de las cinco columnas.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>De eso, 3/4: tres de las cuatro filas. Queda un rectángulo de 3 · 2 = 6 cuadraditos de 4 · 5 = 20.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="\frac{3}{4} \cdot \frac{2}{5} = \frac{3 \cdot 2}{4 \cdot 5} = \frac{6}{20} = \frac{3}{10}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tres cuartos de dos quintos en el cuadrado unidad">
                    <AreaSquare x={110} y={20} size={260} cols={5} rows={beat >= 1 ? 4 : 1} a={2} b={beat >= 1 ? 3 : 1} />
                    <text x={162} y={305} textAnchor="middle" fontSize={15} fill={C.curve}>
                      2/5
                    </text>
                    {beat >= 1 && (
                      <text x={100} y={190} textAnchor="end" fontSize={15} fill={C.secant}>
                        3/4
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · tachar factores">Simplificar antes de multiplicar</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">4/8 · 3/4</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\frac{4}{8} \cdot \frac{3}{4} = \frac{4 \cdot 3}{8 \cdot 4}" />
                    <p>El 4 está arriba y abajo: se tacha.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="= \frac{\cancel{4} \cdot 3}{8 \cdot \cancel{4}} = \frac{3}{8}" />
                    <Note tone="green">Tachar es dividir arriba y abajo entre lo mismo: la fracción no cambia.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Medio por tres cuartos">
                    <AreaSquare x={110} y={20} size={260} cols={8} rows={4} a={4} b={3} />
                    <text x={240} y={305} textAnchor="middle" fontSize={15} fill={C.ink}>
                      12/32 = 3/8
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · la inversa">Dividir: cuántas veces cabe</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">¿Cuántos trozos de 3/20 caben en 3/4?</p>
                  <Reveal at={0} beat={beat}>
                    <p>En la recta: saltos de 3/20 hasta llegar a 3/4 = 15/20. Caben 5.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con la inversa: se da la vuelta a la segunda y se multiplica.</p>
                    <Formula tex="\frac{3}{4} : \frac{3}{20} = \frac{3}{4} \cdot \frac{20}{3} = \frac{60}{12} = 5" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">En cruz da lo mismo: (3 · 20)/(4 · 3) = 60/12 = 5.</Note>
                  </Reveal>
                </div>
                <div>
                  <NumberLine label="Saltos de tres veinteavos hasta tres cuartos" min={0} max={20} tick={1} every={5} fmt={(v) => (v === 0 ? "0" : v === 20 ? "1" : `${v}/20`)}>
                    {(line) => (
                      <>
                        {[0, 1, 2, 3, 4].map((k) => (
                          <Jump key={k} line={line} from={k * 3} to={(k + 1) * 3} label={String(k + 1)} color={C.curve} />
                        ))}
                        <Mark line={line} at={15} label="3/4" color={C.tangent} above={false} />
                      </>
                    )}
                  </NumberLine>
                </div>
              </div>
            </>
          );
        const { w, h } = state;
        const size = 240,
          x0 = 70,
          y0 = 30;
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Un producto que valga 1/2</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  El cuadrado unidad está partido en cuartos (columnas) y tercios (filas). Arrastra E para formar un rectángulo
                  cuyo producto valga 1/2.
                </p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: rectángulo de cuartos por tercios">
                  <AreaSquare x={x0} y={y0} size={size} cols={4} rows={3} a={w} b={h} solved={solved} />
                  <text x={x0 + (w * size) / 8} y={y0 + size + 22} textAnchor="middle" fontSize={15} fill={C.curve}>
                    {w}/4
                  </text>
                  <text x={x0 - 10} y={y0 + size - (h * size) / 6 + 5} textAnchor="end" fontSize={15} fill={C.secant}>
                    {h}/3
                  </text>
                  <text x={x0 + (w * size) / 4 + 14} y={y0 + size - (h * size) / 3 - 12} fontSize={15} fontWeight={600} fill={C.point} pointerEvents="none">
                    E
                  </text>
                  <DraggablePoint
                    x={x0 + (w * size) / 4}
                    y={y0 + size - (h * size) / 3}
                    label="E"
                    color={C.point}
                    step={size / 4}
                    onMove={(px, py) => {
                      const nw = Math.max(1, Math.min(4, Math.round(((px - x0) * 4) / size)));
                      const nh = Math.max(1, Math.min(3, Math.round(((y0 + size - py) * 3) / size)));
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
