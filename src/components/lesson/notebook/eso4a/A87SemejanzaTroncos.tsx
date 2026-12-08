"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading, Sketch } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { checkVerticeTronco } from "./semejanza";

export { checkVerticeTronco };

type State = { apex: number; checked: boolean };
const INITIAL: State = { apex: 15, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { apex: Math.round(num(s.apex, INITIAL.apex, 10, 30)), checked: s.checked === true };
};

/**
 * Corte de un tronco por su eje: trapecio de radios `R` (abajo) y `r` (arriba)
 * y altura `h`. `apex` es la altura del vértice del cono completo (o null).
 * `u` son los píxeles por unidad; el eje está en x = 240 y la base en y = 270.
 */
function Section({
  R,
  r,
  h,
  apex,
  u,
  shade,
  color = C.curve,
  apexColor = C.point,
  labels,
}: {
  R: number;
  r: number;
  h: number;
  apex: number | null;
  u: number;
  shade?: "big" | "small";
  color?: string;
  apexColor?: string;
  labels?: { R: string; r: string; h: string; x?: string };
}) {
  const X = (v: number) => 240 + v * u;
  const Y = (v: number) => 270 - v * u;
  const trap = `${X(-R)},${Y(0)} ${X(R)},${Y(0)} ${X(r)},${Y(h)} ${X(-r)},${Y(h)}`;
  return (
    <g pointerEvents="none">
      {apex !== null && shade === "big" && (
        <polygon points={`${X(-R)},${Y(0)} ${X(R)},${Y(0)} ${X(0)},${Y(apex)}`} fill={`${apexColor}22`} />
      )}
      {apex !== null && shade === "small" && (
        <polygon points={`${X(-r)},${Y(h)} ${X(r)},${Y(h)} ${X(0)},${Y(apex)}`} fill={`${C.derivative}33`} />
      )}
      <polygon points={trap} fill={`${color}24`} stroke={color} strokeWidth={2.4} strokeLinejoin="round" />
      <line x1={X(0)} x2={X(0)} y1={Y(0)} y2={Y(Math.max(h, apex ?? 0) + 1)} stroke={C.muted} strokeDasharray="4 4" />
      {apex !== null && (
        <>
          <polyline points={`${X(-r)},${Y(h)} ${X(0)},${Y(apex)} ${X(r)},${Y(h)}`} fill="none" stroke={apexColor} strokeWidth={2} strokeDasharray="6 5" />
          <circle cx={X(0)} cy={Y(apex)} r={4} fill={apexColor} />
        </>
      )}
      {labels && (
        <>
          <line x1={X(0)} x2={X(R)} y1={Y(0) + 14} y2={Y(0) + 14} stroke={color} />
          <text x={X(R / 2)} y={Y(0) + 30} textAnchor="middle" fontSize={14} fill={color}>
            {labels.R}
          </text>
          <text x={X(r / 2)} y={Y(h) - 8} textAnchor="middle" fontSize={14} fill={color}>
            {labels.r}
          </text>
          <text x={X(-R) - 10} y={Y(h / 2)} textAnchor="end" fontSize={14} fill={color}>
            {labels.h}
          </text>
          <line x1={X(-R) - 4} x2={X(-R) - 4} y1={Y(0)} y2={Y(h)} stroke={color} />
          {labels.x && apex !== null && (
            <text x={X(-r) - 10} y={Y((h + apex) / 2)} textAnchor="end" fontSize={14} fontWeight={700} fill={apexColor}>
              {labels.x}
            </text>
          )}
        </>
      )}
    </g>
  );
}

export default function A87SemejanzaTroncos() {
  const [state, setState] = useNotebookState("n4a-87", INITIAL, validate);
  const result = state.checked ? checkVerticeTronco(state.apex) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Completar el cono",
      beats: 3,
      tutor: {
        say: ["Un tronco de cono es un cono grande al que le falta uno pequeño semejante. Se completa y se aplica Tales."],
        doubts: [{ id: "x", label: "¿Qué es x?", message: "La altura del cono pequeño que se ha quitado por arriba." }],
      },
    },
    {
      title: "El volumen del tronco",
      beats: 3,
      tutor: {
        say: ["Volumen del tronco = volumen del cono grande − volumen del cono pequeño."],
        doubts: [{ id: "pi", label: "¿Dejo π o lo calculo?", message: "Con π el resultado es exacto: 1 872π cm³. Si se multiplica por π, se redondea y se escribe ≈." }],
      },
    },
    {
      title: "Tronco de pirámide",
      beats: 3,
      tutor: {
        say: ["Con una pirámide se hace igual: se completa, se aplica Tales y se restan los volúmenes."],
        doubts: [{ id: "lado", label: "¿Qué uso en lugar del radio?", message: "Cualquier longitud que se corresponda: el lado de la base o la mitad del lado. La razón es la misma." }],
      },
    },
    {
      title: "Reto: el vértice que falta",
      done: solved,
      tutor: {
        say: ["Sube o baja el vértice V por el eje hasta que la generatriz pase por los dos bordes del tronco."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Plantea x/20 = (x + 9)/35 y despeja x. V está a 9 + x de la base." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n4a-87" title="Volumen de troncos" level="4.º de ESO A" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · semejanza en el espacio">Completar el cono</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Tronco de cono de radios 20 cm y 8 cm y altura 9 cm. Lo cortamos por el eje.</p>
                  <Reveal at={0} beat={beat}>
                    <p>Se completa el cono: arriba falta un cono pequeño de altura x.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El cono pequeño y el grande son semejantes (Tales):</p>
                    <Formula tex="\dfrac{x}{8} = \dfrac{x + 9}{20}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="20x = 8x + 72 \;\Rightarrow\; x = 6\ \text{cm}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Corte de un tronco de cono completado hasta el vértice">
                    <Section R={20} r={8} h={9} apex={beat >= 0 ? 15 : null} u={10} labels={{ R: "20", r: "8", h: "9", x: beat >= 2 ? "x = 6" : "x" }} />
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · restar volúmenes">El volumen del tronco</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">El cono grande tiene radio 20 y altura 15; el pequeño, radio 8 y altura 6.</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="V_{\text{grande}} = \tfrac{1}{3}\pi \cdot 20^2 \cdot 15 = 2\,000\pi" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="V_{\text{pequeño}} = \tfrac{1}{3}\pi \cdot 8^2 \cdot 6 = 128\pi" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="V = 2\,000\pi - 128\pi = 1\,872\pi \approx 5\,881{,}06\ \text{cm}^3" />
                    <Note tone="blue">Otra forma: los conos tienen razón 15/6 = 2,5, así que V<sub>grande</sub> = 2,5³ · V<sub>pequeño</sub>.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="El cono grande menos el cono pequeño">
                    <Section R={20} r={8} h={9} apex={15} u={10} shade={beat === 0 ? "big" : "small"} labels={{ R: "20", r: "8", h: "9", x: "6" }} />
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · otro tronco">Tronco de pirámide</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Tronco de pirámide cuadrangular regular: bases de lado 140 cm y 80 cm, altura 150 cm.</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\dfrac{x}{80} = \dfrac{x + 150}{140} \;\Rightarrow\; x = 200\ \text{cm}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La pirámide completa mide 350 cm de altura:</p>
                    <Formula tex="V = \tfrac{1}{3}\left(140^2 \cdot 350 - 80^2 \cdot 200\right)" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="V = \tfrac{1}{3}\left(6\,860\,000 - 1\,280\,000\right) = 1\,860\,000\ \text{cm}^3" />
                    <Note tone="green">1 860 000 cm³ = 1,86 m³.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Corte de un tronco de pirámide completado">
                    {/* Mitades de los lados: 70 y 40; dibujado a 0,6 px por cm. */}
                    <Section R={70} r={40} h={150} apex={beat >= 0 ? 350 : null} u={0.62} labels={{ R: "70", r: "40", h: "150", x: beat >= 0 ? "x = 200" : undefined }} />
                    <Sketch
                      src="/lesson/notebook/semejanza-2-4esoa/escultura-piramide.png"
                      x={392}
                      y={120}
                      w={92}
                      h={92}
                      fallback={
                        <g stroke={C.curve} strokeWidth={1.6} fill={`${C.curve}1a`} strokeLinejoin="round">
                          <polygon points="360,152 404,158 424,144 380,140" />
                          <polygon points="360,152 404,158 396,96 370,92" />
                          <polygon points="404,158 424,144 410,88 396,96" />
                          <polygon points="370,92 396,96 410,88 384,84" fill={`${C.curve}30`} />
                        </g>
                      }
                    />
                    <text x={240} y={308} textAnchor="middle" fontSize={12} fill={C.muted}>
                      Corte por el eje: se ven las mitades de los lados (70 y 40).
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );

        const ink = solved ? C.tangent : C.point;
        const u = 5.6;
        const X = (v: number) => 240 + v * u;
        const Y = (v: number) => 270 - v * u;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">El vértice que falta</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Tronco de cono de radios <strong>35</strong> y <strong>20</strong> y altura <strong>9</strong>. Arrastra V por el eje hasta el vértice del cono completo.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: situar el vértice del cono completo" data-notebook-interactive="true">
                  <Section R={35} r={20} h={9} apex={null} u={u} labels={{ R: "35", r: "20", h: "9" }} />
                  {/* Generatriz desde V por el borde de arriba y desde V hasta el borde de abajo: si coinciden, V es el vértice. */}
                  <line x1={X(0)} y1={Y(state.apex)} x2={X(35)} y2={Y(0)} stroke={ink} strokeWidth={2} pointerEvents="none" />
                  <line
                    x1={X(0)}
                    y1={Y(state.apex)}
                    x2={X(0) + (X(20) - X(0)) * 2.2}
                    y2={Y(state.apex) + (Y(9) - Y(state.apex)) * 2.2}
                    stroke={C.secant}
                    strokeWidth={1.6}
                    strokeDasharray="5 4"
                    pointerEvents="none"
                  />
                  <circle cx={X(20)} cy={Y(9)} r={4} fill={C.curve} pointerEvents="none" />
                  <circle cx={X(35)} cy={Y(0)} r={4} fill={C.curve} pointerEvents="none" />
                  {[9, 15, 21, 27].map((v) => (
                    <g key={v} pointerEvents="none">
                      <line x1={X(0) - 4} x2={X(0) + 4} y1={Y(v)} y2={Y(v)} stroke={C.muted} />
                      <text x={X(0) - 8} y={Y(v) + 4} textAnchor="end" fontSize={11} fill={C.muted}>
                        {v}
                      </text>
                    </g>
                  ))}
                  <text x={X(0) + 12} y={Y(state.apex) - 6} fontSize={15} fontWeight={700} fill={ink} pointerEvents="none">
                    V
                  </text>
                  <DraggablePoint
                    x={X(0)}
                    y={Y(state.apex)}
                    label="Vértice V del cono"
                    color={ink}
                    step={u}
                    onMove={(_, my) => setState((s) => ({ ...s, apex: Math.max(10, Math.min(30, Math.round((270 - my) / u))), checked: false }))}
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
