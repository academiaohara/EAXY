"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { board, GridLines } from "./geo";
import { Round } from "./solidos";

const U = 30,
  OX = 40,
  OY = 280;
const { px, py, unx, uny } = board(U, OX, OY);

type State = { w: number; h: number; checked: boolean };
const INITIAL: State = { w: 1, h: 2, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { w: Math.round(num(s.w, 1, 1, 5)), h: Math.round(num(s.h, 2, 1, 8)), checked: s.checked === true };
};

/** Reto: rectángulo que, al girar alrededor del eje, da un cilindro de radio 3 y altura 5. */
export function checkCylinder(w: number, h: number) {
  if (w === 3 && h === 5) return { ok: true, message: "Conseguido: el lado pegado al eje mide 5 (la altura) y el otro, 3 (el radio)." };
  if (w === 5 && h === 3) return { ok: false, message: "Has cambiado radio y altura: el lado pegado al eje es la altura del cilindro." };
  return { ok: false, message: `El rectángulo de ${w} por ${h} da un cilindro de radio ${w} y altura ${h}.` };
}

export default function N56Revolucion() {
  const [state, setState] = useNotebookState("n1e-56", INITIAL, validate);
  const result = state.checked ? checkCylinder(state.w, state.h) : null;

  const pages: NotebookPage[] = [
    {
      title: "Girar una figura",
      beats: 3,
      tutor: {
        say: ["Un cuerpo de revolución nace al girar una figura plana alrededor de un eje."],
        doubts: [
          {
            id: "eje",
            label: "¿Qué pasa si cambio el eje?",
            message: "Sale otro cuerpo: un rectángulo girando sobre su otro lado da un cilindro más ancho y más bajo.",
          },
        ],
      },
    },
    {
      title: "Cilindro y cono",
      beats: 2,
      tutor: {
        say: ["El cilindro tiene dos bases circulares; el cono, una base y un vértice."],
        doubts: [
          {
            id: "desarrollo",
            label: "¿Cómo es su desarrollo?",
            message: "Cilindro: dos círculos y un rectángulo. Cono: un círculo y un sector circular.",
          },
        ],
      },
    },
    {
      title: "La esfera",
      beats: 2,
      tutor: {
        say: ["La esfera sale al girar un semicírculo sobre su diámetro. No tiene caras planas ni aristas."],
        doubts: [
          {
            id: "desarrollo",
            label: "¿Tiene desarrollo?",
            message: "No: no se puede extender en el plano sin deformarla. Por eso los mapas del mundo siempre deforman algo.",
          },
        ],
      },
    },
    {
      title: "Reto: el cilindro pedido",
      done: result?.ok === true,
      tutor: {
        say: ["Arrastra la esquina del rectángulo para que, al girar sobre el eje, dé un cilindro de radio 3 y altura 5."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "El lado pegado al eje es la altura; el otro, el radio.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n1e-56"
      title="Cuerpos de revolución"
      level="1.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const rows = [
            { fig: "rectángulo", body: "cilindro" as const },
            { fig: "triángulo rectángulo", body: "cono" as const },
            { fig: "semicírculo", body: "esfera" as const },
          ];
          return (
            <>
              <PageHeading eyebrow="Explicar · girar alrededor de un eje">Girar una figura</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un rectángulo que gira sobre uno de sus lados da un cilindro.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Un triángulo rectángulo que gira sobre un cateto da un cono.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Un semicírculo que gira sobre su diámetro da una esfera.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Figuras planas y los cuerpos que forman al girar">
                    {rows.slice(0, beat + 1).map((rw, i) => {
                      const cx = 80 + i * 160,
                        base = 270;
                      return (
                        <g key={rw.body}>
                          <line x1={cx} x2={cx} y1={40} y2={base + 10} stroke={C.muted} strokeDasharray="6 4" />
                          {rw.body === "cilindro" && <rect x={cx} y={base - 110} width={45} height={110} fill={`${C.secant}55`} stroke={C.secant} strokeWidth={2} />}
                          {rw.body === "cono" && <path d={`M${cx},${base} L${cx + 50},${base} L${cx},${base - 120} Z`} fill={`${C.secant}55`} stroke={C.secant} strokeWidth={2} />}
                          {rw.body === "esfera" && <path d={`M${cx},${base - 110} A55,55 0 0 1 ${cx},${base} Z`} fill={`${C.secant}55`} stroke={C.secant} strokeWidth={2} />}
                          <g opacity={0.9}>
                            <Round kind={rw.body} cx={cx} cy={rw.body === "esfera" ? base : base} r={rw.body === "esfera" ? 55 : rw.body === "cono" ? 50 : 45} h={rw.body === "cono" ? 120 : 110} color={C.curve} />
                          </g>
                          <text x={cx} y={30} textAnchor="middle" fontSize={13} fill={C.ink}>
                            {rw.body}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                  <p className="nb-caption">Naranja: la figura que gira. Azul: el cuerpo que forma. Discontinua: el eje.</p>
                </div>
              </div>
            </>
          );
        }
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · bases y superficie curva">Cilindro y cono</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      <strong>Cilindro:</strong> dos bases circulares iguales y paralelas, y una superficie lateral curva.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      <strong>Cono:</strong> una base circular y una superficie lateral que termina en el vértice.
                    </p>
                    <Note tone="green">Desarrollo: el cilindro, dos círculos y un rectángulo; el cono, un círculo y un sector.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cilindro y cono">
                    <Round kind="cilindro" cx={130} cy={260} r={70} h={170} color={C.curve} />
                    {beat >= 1 && <Round kind="cono" cx={350} cy={260} r={80} h={190} color={C.secant} />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · sin caras planas">La esfera</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Elementos: <strong>centro</strong>, <strong>radio</strong>, <strong>diámetro</strong> y la <strong>circunferencia máxima</strong>, que la corta por el centro.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Note tone="red">La esfera no tiene desarrollo plano: no se puede extender sin deformarla.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Esfera con su circunferencia máxima">
                    <Round kind="esfera" cx={240} cy={290} r={130} h={0} color={C.curve} />
                    <line x1={240} y1={160} x2={370} y2={160} stroke={C.secant} strokeWidth={2.4} />
                    <text x={300} y={152} fontSize={14} fill={C.secant}>
                      radio
                    </text>
                    <circle cx={240} cy={160} r={4.5} fill={C.ink} />
                  </svg>
                </div>
              </div>
            </>
          );
        const { w, h } = state;
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">El cilindro pedido</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  El rectángulo gira alrededor del eje vertical. Arrastra la esquina E para conseguir un cilindro de radio 3 y altura 5.
                </p>
                <p className="nb-caption">Cada cuadrícula es 1 cm.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: rectángulo que gira">
                  <GridLines u={U} ox={OX} oy={OY} cols={6} rows={8} />
                  <line x1={px(0)} x2={px(0)} y1={py(8.5)} y2={py(0) + 10} stroke={C.ink} strokeWidth={2.4} strokeDasharray="8 5" />
                  <text x={px(0) - 8} y={py(8.3)} textAnchor="end" fontSize={13} fill={C.ink}>
                    eje
                  </text>
                  <rect x={px(0)} y={py(h)} width={w * U} height={h * U} fill={`${C.secant}55`} stroke={C.secant} strokeWidth={2.4} />
                  <Round kind="cilindro" cx={340} cy={270} r={w * 22} h={h * 22} color={solved ? C.tangent : C.curve} />
                  <DraggablePoint
                    x={px(w)}
                    y={py(h)}
                    label="E"
                    color={C.point}
                    step={U}
                    onMove={(mx, my) => setState((s) => ({ ...s, w: Math.max(1, Math.min(5, Math.round(unx(mx)))), h: Math.max(1, Math.min(8, Math.round(uny(my)))), checked: false }))}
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
