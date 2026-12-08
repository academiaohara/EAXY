"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { AngleArc, angleOf, Dot, polar } from "./geo";

/** Reto: girar la recta s alrededor de P hasta que sea perpendicular a r. */
type State = { deg: number; checked: boolean };
const INITIAL: State = { deg: 30, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { deg: Math.round(num(s.deg, 30, 0, 175) / 5) * 5, checked: s.checked === true };
};

export function checkPerpendicular(deg: number) {
  if (deg === 90) return { ok: true, message: "Conseguido: s corta a r formando cuatro ángulos rectos de 90°. Son perpendiculares." };
  if (deg === 0) return { ok: false, message: "s y r coinciden: son la misma recta. Te piden perpendiculares." };
  return { ok: false, message: `s corta a r con un ángulo de ${deg}°: son secantes, pero no perpendiculares.` };
}

/** Recta completa que pasa por (x, y) con dirección `deg`, recortada a la caja del dibujo. */
function FullLine({ x, y, deg, color, label }: { x: number; y: number; deg: number; color: string; label?: string }) {
  const [ax, ay] = polar(x, y, 600, deg);
  const [bx, by] = polar(x, y, 600, deg + 180);
  const [lx, ly] = polar(x, y, 150, deg);
  return (
    <g>
      <line x1={ax} y1={ay} x2={bx} y2={by} stroke={color} strokeWidth={2.4} />
      {label && (
        <text x={lx + 8} y={ly - 8} fontSize={16} fontStyle="italic" fontWeight={600} fill={color}>
          {label}
        </text>
      )}
    </g>
  );
}

export default function N43Rectas() {
  const [state, setState] = useNotebookState("n1e-43", INITIAL, validate);
  const result = state.checked ? checkPerpendicular(state.deg) : null;

  const pages: NotebookPage[] = [
    {
      title: "Recta, semirrecta y segmento",
      beats: 3,
      tutor: {
        say: ["Una recta no tiene principio ni fin. Si la cortas en un punto, salen dos semirrectas; entre dos puntos, un segmento."],
        doubts: [
          {
            id: "medir",
            label: "¿Cuál se puede medir?",
            message: "Solo el segmento: tiene principio y fin.",
          },
        ],
      },
    },
    {
      title: "Posiciones de dos rectas",
      beats: 3,
      tutor: {
        say: ["Dos rectas en el plano son paralelas (no se cortan) o secantes (se cortan en un punto). Si forman 90°, son perpendiculares."],
        doubts: [
          {
            id: "dibujo",
            label: "¿Y si en el dibujo no se cortan?",
            message: "Las rectas siguen más allá del papel: puede que se corten más lejos.",
          },
        ],
      },
    },
    {
      title: "Medir un segmento",
      beats: 2,
      tutor: {
        say: ["Un segmento se mide con la regla. Su punto medio lo parte en dos segmentos iguales."],
        doubts: [
          {
            id: "notacion",
            label: "¿MN o la longitud de MN?",
            message: "MN es el segmento; su longitud se escribe con una barra encima o diciendo «mide».",
          },
        ],
      },
    },
    {
      title: "Reto: perpendicular",
      done: result?.ok === true,
      tutor: {
        say: ["Gira la recta s alrededor de P hasta que sea perpendicular a r."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Perpendicular: los cuatro ángulos que forman son iguales, de 90°.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n1e-43"
      title="Rectas, semirrectas y segmentos"
      level="1.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · tres líneas">Recta, semirrecta y segmento</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Una <strong>recta</strong> tiene infinitos puntos y no tiene principio ni fin. Se nombra con una minúscula: r.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Un punto O la parte en dos <strong>semirrectas</strong>: tienen principio, pero no fin.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      Entre dos puntos M y N hay un <strong>segmento</strong>, MN. Tiene principio y fin: se puede medir.
                    </p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Una recta, dos semirrectas y un segmento">
                    <line x1={10} x2={470} y1={70} y2={70} stroke={C.curve} strokeWidth={2.4} />
                    <path d="M470,70 l-10,-5 v10 z M10,70 l10,-5 v10 z" fill={C.curve} />
                    <text x={30} y={56} fontSize={16} fontStyle="italic" fill={C.curve}>
                      r
                    </text>
                    {beat >= 1 && (
                      <>
                        <line x1={240} x2={470} y1={160} y2={160} stroke={C.secant} strokeWidth={2.4} />
                        <line x1={10} x2={240} y1={160} y2={160} stroke={C.point} strokeWidth={2.4} />
                        <path d="M470,160 l-10,-5 v10 z" fill={C.secant} />
                        <path d="M10,160 l10,-5 v10 z" fill={C.point} />
                        <Dot x={240} y={160} name="O" dy={-12} />
                      </>
                    )}
                    {beat >= 2 && (
                      <>
                        <line x1={120} x2={360} y1={250} y2={250} stroke={C.tangent} strokeWidth={3.4} />
                        <Dot x={120} y={250} name="M" dx={-6} dy={-14} />
                        <Dot x={360} y={250} name="N" dx={-6} dy={-14} />
                      </>
                    )}
                  </svg>
                  <p className="nb-caption">Las flechas indican que la línea sigue sin fin.</p>
                </div>
              </div>
            </>
          );
        if (page === 1) {
          const cases = [
            { a: 0, b: 0, name: "paralelas", dy: 30 },
            { a: 0, b: 35, name: "secantes", dy: 0 },
            { a: 0, b: 90, name: "perpendiculares", dy: 0 },
          ];
          return (
            <>
              <PageHeading eyebrow="Explicar · cortarse o no">Posiciones de dos rectas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      <strong>Paralelas:</strong> no se cortan nunca.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      <strong>Secantes:</strong> se cortan en un punto.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      <strong>Perpendiculares:</strong> secantes que forman cuatro ángulos de 90°.
                    </p>
                    <Note tone="green">Se escribe r ⊥ s.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Rectas paralelas, secantes y perpendiculares">
                    {cases.map((c, i) => {
                      const cx = 80 + i * 160,
                        cy = 160;
                      if (beat < i) return null;
                      return (
                        <g key={c.name}>
                          <clipPath id={`clip-pos-${i}`}>
                            <rect x={cx - 70} y={60} width={140} height={200} />
                          </clipPath>
                          <g clipPath={`url(#clip-pos-${i})`}>
                            {c.dy ? (
                              <>
                                <line x1={cx - 70} x2={cx + 70} y1={cy - 30} y2={cy - 30} stroke={C.curve} strokeWidth={2.4} />
                                <line x1={cx - 70} x2={cx + 70} y1={cy + 30} y2={cy + 30} stroke={C.secant} strokeWidth={2.4} />
                              </>
                            ) : (
                              <>
                                <FullLine x={cx} y={cy} deg={c.a} color={C.curve} />
                                <FullLine x={cx} y={cy} deg={c.b} color={C.secant} />
                                {c.b === 90 && <AngleArc x={cx} y={cy} from={0} to={90} r={24} color={C.tangent} />}
                                <Dot x={cx} y={cy} />
                              </>
                            )}
                          </g>
                          <text x={cx} y={290} textAnchor="middle" fontSize={14} fill={C.ink}>
                            {c.name}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · longitud y punto medio">Medir un segmento</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El segmento AB mide 6 cm: se coloca el 0 de la regla en A y se lee en B.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El punto medio M está a 3 cm de cada extremo: AM = MB = 3 cm.</p>
                    <Note tone="green">El punto medio servirá para trazar la mediatriz.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Segmento de 6 cm con su punto medio sobre una regla">
                    <rect x={60} y={170} width={370} height={50} rx={4} fill="#f5d85a33" stroke={C.muted} />
                    {Array.from({ length: 71 }, (_, k) => (
                      <line key={k} x1={75 + k * 5} x2={75 + k * 5} y1={170} y2={170 + (k % 10 === 0 ? 18 : k % 5 === 0 ? 12 : 7)} stroke={C.ink} strokeWidth={0.8} />
                    ))}
                    {Array.from({ length: 8 }, (_, k) => (
                      <text key={k} x={75 + k * 50} y={206} textAnchor="middle" fontSize={12} fill={C.ink}>
                        {k}
                      </text>
                    ))}
                    <line x1={75} x2={375} y1={130} y2={130} stroke={C.curve} strokeWidth={3.4} />
                    <Dot x={75} y={130} name="A" dx={-6} dy={-14} />
                    <Dot x={375} y={130} name="B" dx={-6} dy={-14} />
                    {beat >= 1 && (
                      <>
                        <Dot x={225} y={130} name="M" color={C.secant} dx={-6} dy={-14} />
                        <text x={150} y={155} textAnchor="middle" fontSize={13} fill={C.secant}>
                          3 cm
                        </text>
                        <text x={300} y={155} textAnchor="middle" fontSize={13} fill={C.secant}>
                          3 cm
                        </text>
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        const deg = state.deg;
        const cx = 240,
          cy = 170;
        const [hx, hy] = polar(cx, cy, 120, deg);
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Perpendicular</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">La recta r está fija. Arrastra G para girar s alrededor de P hasta que s sea perpendicular a r.</p>
                <p className="nb-caption">s gira de 5° en 5°.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: gira la recta s">
                  <clipPath id="clip-perp">
                    <rect x={10} y={10} width={460} height={300} />
                  </clipPath>
                  <g clipPath="url(#clip-perp)">
                    <FullLine x={cx} y={cy} deg={0} color={C.curve} label="r" />
                    <FullLine x={cx} y={cy} deg={deg} color={solved ? C.tangent : C.secant} />
                    {deg > 0 && <AngleArc x={cx} y={cy} from={0} to={deg} r={40} color={solved ? C.tangent : C.secant} />}
                  </g>
                  <text x={hx + 14} y={deg === 0 ? hy - 14 : hy - 6} fontSize={15} fontWeight={600} fill={C.point} pointerEvents="none">
                    G
                  </text>
                  <text x={polar(cx, cy, 155, deg)[0] + 8} y={deg === 0 ? cy + 20 : polar(cx, cy, 155, deg)[1] - 8} fontSize={16} fontStyle="italic" fontWeight={600} fill={solved ? C.tangent : C.secant} pointerEvents="none">
                    s
                  </text>
                  <Dot x={cx} y={cy} name="P" dx={-20} dy={20} />
                  <DraggablePoint
                    x={hx}
                    y={hy}
                    label="G"
                    color={C.point}
                    step={8}
                    onMove={(px, py) => {
                      const a = angleOf(cx, cy, px, py);
                      const d = (Math.round((a > 180 ? a - 180 : a) / 5) * 5) % 180;
                      setState((s) => ({ ...s, deg: Math.min(175, d), checked: false }));
                    }}
                  />
                </svg>
                <p className="nb-caption">El arco marca el ángulo que forman r y s.</p>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
