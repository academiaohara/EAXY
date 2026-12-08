"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { Ball, Coin, DieFace } from "../naturales-1eso/azar";
import { Tap } from "./probabilidad-dibujo";
import { checkUrnaTras } from "./probabilidad";

export { checkUrnaTras };

type State = { green: number; red: number; checked: boolean };
const INITIAL: State = { green: 3, red: 2, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { green: Math.round(num(s.green, 3, 0, 6)), red: Math.round(num(s.red, 2, 0, 6)), checked: s.checked === true };
};

const GREEN = C.tangent;
const RED = C.derivative;

/** Urna (vaso de cristal) con `g` bolas verdes y `r` rojas, centrada en `cx`. */
function Urn({ cx, g, r, label, onTake }: { cx: number; g: number; r: number; label: string; onTake?: (color: "g" | "r") => void }) {
  const balls: ("g" | "r")[] = [...Array<"g">(g).fill("g"), ...Array<"r">(r).fill("r")];
  return (
    <g>
      <path d={`M${cx - 70},90 L${cx - 60},250 Q${cx},266 ${cx + 60},250 L${cx + 70},90`} fill="#eef4fb" stroke={C.muted} strokeWidth={2} />
      <text x={cx} y={78} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.ink}>
        {label}
      </text>
      {balls.map((b, i) => {
        const x = cx - 40 + (i % 3) * 40;
        const y = 228 - Math.floor(i / 3) * 40;
        const ball = <Ball x={x} y={y} r={16} color={b === "g" ? GREEN : RED} />;
        return onTake ? (
          <Tap key={i} label={`Quitar una bola ${b === "g" ? "verde" : "roja"} de la urna`} pressed={false} onTap={() => onTake(b)}>
            {ball}
          </Tap>
        ) : (
          <g key={i} pointerEvents="none">
            {ball}
          </g>
        );
      })}
    </g>
  );
}

export default function A108ProbCompuestas() {
  const [state, setState] = useNotebookState("n4a-108", INITIAL, validate);
  const result = state.checked ? checkUrnaTras(state.green, state.red) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Independientes",
      beats: 3,
      tutor: {
        say: ["Dos experiencias son independientes si el resultado de una no cambia las probabilidades de la otra."],
        doubts: [{ id: "ejemplo", label: "¿Un ejemplo?", message: "Lanzar un dado y una moneda: sacar un 6 no hace más ni menos probable la cara." }],
      },
    },
    {
      title: "Dependientes",
      beats: 3,
      tutor: {
        say: ["Si la primera cambia lo que queda para la segunda, son dependientes."],
        doubts: [{ id: "cartas", label: "¿Por qué las cartas sin devolver?", message: "Porque la baraja tiene una carta menos y su composición ha cambiado." }],
      },
    },
    {
      title: "Con y sin reemplazamiento",
      beats: 3,
      tutor: {
        say: ["Si la bola se devuelve, la urna vuelve a estar igual: independientes. Si no, cambia: dependientes."],
        doubts: [{ id: "grande", label: "¿Y en una urna enorme?", message: "Si hay muchísimas bolas, quitar una apenas cambia nada y casi son independientes." }],
      },
    },
    {
      title: "Reto: la urna después de sacar",
      done: solved,
      tutor: {
        say: ["Se saca una bola verde y no se devuelve. Deja la urna de la derecha como queda para la segunda extracción."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Solo ha salido una bola. ¿De qué color y cuántas quedan de cada?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="n4a-108" title="Experiencias compuestas" level="4.º de ESO A" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · experiencias independientes">Independientes</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Se lanza un dado y después una moneda.</p>
                  <Reveal at={0} beat={beat}>
                    <p>Salga lo que salga en el dado, la moneda sigue teniendo P[cara] = 1/2.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Las dos experiencias son <strong>independientes</strong>.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">También lo son lanzar tres monedas o sacar una bola, devolverla y volver a sacar.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Un dado y una moneda">
                    <DieFace x={90} y={110} s={90} n={6} />
                    <text x={240} y={165} textAnchor="middle" fontSize={28} fill={C.muted}>
                      →
                    </text>
                    <Coin x={340} y={155} r={44} side="C" />
                    {beat >= 0 && (
                      <text x={340} y={240} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.curve}>
                        P[cara] = 1/2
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
              <PageHeading eyebrow="Explicar · experiencias dependientes">Dependientes</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">De una baraja de 40 cartas se sacan dos, sin devolver la primera.</p>
                  <Reveal at={0} beat={beat}>
                    <p>Primera carta: P[as] = 4/40.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si ha salido un as, para la segunda quedan 3 ases en 39 cartas: P = 3/39.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">La primera extracción cambia las probabilidades de la segunda: son <strong>dependientes</strong>.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Baraja antes y después de sacar un as">
                    {[0, 1].map((k) => (
                      <g key={k} opacity={k === 1 && beat < 1 ? 0.15 : 1}>
                        {Array.from({ length: 6 }, (_, i) => (
                          <rect key={i} x={70 + k * 200 + i * 3} y={90 - i * 3} width={90} height={130} rx={8} fill="#fffef7" stroke={C.ink} />
                        ))}
                        <text x={130 + k * 200} y={170} textAnchor="middle" fontSize={22} fontWeight={700} fill={C.derivative}>
                          {k === 0 ? "4/40" : "3/39"}
                        </text>
                        <text x={130 + k * 200} y={250} textAnchor="middle" fontSize={13} fill={C.muted}>
                          {k === 0 ? "1.ª carta" : "2.ª carta, tras un as"}
                        </text>
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · reemplazamiento">Con y sin reemplazamiento</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Urna con 3 bolas verdes y 2 rojas. Sale una roja.</p>
                  <Reveal at={0} beat={beat}>
                    <p>
                      <strong>Con reemplazamiento</strong> se devuelve: la urna vuelve a 3 y 2 y P[verde] = 3/5.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      <strong>Sin reemplazamiento</strong> quedan 3 verdes y 1 roja:
                    </p>
                    <Formula tex="P[\text{2.ª verde} \,/\, \text{1.ª roja}] = \dfrac{3}{4}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">La barra / se lee «sabiendo que»: es una probabilidad condicionada.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Urna con y sin reemplazamiento">
                    <Urn cx={120} g={3} r={2} label="Con reemplazamiento" />
                    {beat >= 1 && <Urn cx={360} g={3} r={1} label="Sin reemplazamiento" />}
                  </svg>
                </div>
              </div>
            </>
          );

        const add = (c: "g" | "r") => setState((s) => ({ ...s, green: Math.min(6, s.green + (c === "g" ? 1 : 0)), red: Math.min(6, s.red + (c === "r" ? 1 : 0)), checked: false }));
        const take = (c: "g" | "r") => setState((s) => ({ ...s, green: s.green - (c === "g" ? 1 : 0), red: s.red - (c === "r" ? 1 : 0), checked: false }));
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">La urna después de sacar</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  En la urna hay 3 verdes y 2 rojas. Sale una <strong>verde</strong> y <strong>no se devuelve</strong>. Deja la urna de la derecha como queda: pulsa una bola para sacarla o una de la reserva para meterla.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: la urna tras sacar una bola verde" data-notebook-interactive="true">
                  <Urn cx={110} g={3} r={2} label="Antes" />
                  <Urn cx={330} g={state.green} r={state.red} label={solved ? "Para la 2.ª extracción ✓" : "Para la 2.ª extracción"} onTake={take} />
                  <text x={450} y={150} textAnchor="middle" fontSize={11} fill={C.muted}>
                    reserva
                  </text>
                  <Tap label="Meter una bola verde" pressed={false} onTap={() => add("g")}>
                    <Ball x={450} y={180} r={14} color={GREEN} label="+" />
                  </Tap>
                  <Tap label="Meter una bola roja" pressed={false} onTap={() => add("r")}>
                    <Ball x={450} y={218} r={14} color={RED} label="+" />
                  </Tap>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
