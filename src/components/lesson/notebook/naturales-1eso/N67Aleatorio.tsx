"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { Ball, DieFace } from "./azar";

/** Cinco casillas de la escala, de imposible a seguro. */
const SLOTS = ["imposible", "poco probable", "tan probable como no", "muy probable", "seguro"];
const SX = (k: number) => 80 + k * 82;

export const ITEMS = [
  { id: "A", text: "Sacar un 7 al tirar un dado.", slot: 0, why: "Un dado normal no tiene 7: es imposible." },
  { id: "B", text: "Que salga cara al lanzar una moneda.", slot: 2, why: "Cara y cruz tienen las mismas opciones." },
  { id: "C", text: "Sacar un número menor que 7 con un dado.", slot: 4, why: "Todas las caras son menores que 7: es seguro." },
  { id: "D", text: "Sacar un 6 con un dado.", slot: 1, why: "Solo una de las seis caras sirve: es poco probable." },
  { id: "E", text: "Sacar más de 1 con un dado.", slot: 3, why: "Cinco de las seis caras sirven: es muy probable." },
];

type State = { at: number[]; checked: boolean };
const INITIAL: State = { at: [2, 0, 1, 4, 2], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const at = Array.isArray(s.at) && s.at.length === ITEMS.length ? s.at.map((v, i) => Math.round(num(v, INITIAL.at[i]!, 0, 4))) : INITIAL.at;
  return { at, checked: s.checked === true };
};

/** Reto: colocar cada suceso en la escala de probabilidad. */
export function checkScale(at: number[]) {
  const i = at.findIndex((k, j) => k !== ITEMS[j]!.slot);
  if (i < 0) return { ok: true, message: "Conseguido: cada suceso está en su sitio, de imposible a seguro." };
  const it = ITEMS[i]!;
  return { ok: false, message: `${it.id} no es «${SLOTS[at[i]!]}». ${it.why}` };
}

/** Bolsa de `total` bolas: `red` rojas y el resto azules. */
function Bag({ cx, cy, red, total = 5 }: { cx: number; cy: number; red: number; total?: number }) {
  const pos: [number, number][] = [
    [-16, 10],
    [0, 10],
    [16, 10],
    [-8, -6],
    [8, -6],
  ];
  return (
    <g>
      <path d={`M${cx - 32},${cy - 22} Q${cx - 36},${cy + 30} ${cx},${cy + 30} Q${cx + 36},${cy + 30} ${cx + 32},${cy - 22} Z`} fill="#fffef7" stroke={C.muted} strokeWidth={1.6} />
      {pos.slice(0, total).map(([dx, dy], i) => (
        <Ball key={i} x={cx + dx} y={cy + dy} r={7.5} color={i < red ? C.derivative : C.curve} />
      ))}
    </g>
  );
}

export default function N67Aleatorio() {
  const [state, setState] = useNotebookState("n1e-67", INITIAL, validate);
  const result = state.checked ? checkScale(state.at) : null;

  const pages: NotebookPage[] = [
    {
      title: "¿Qué es la probabilidad?",
      beats: 3,
      tutor: {
        say: ["La probabilidad mide la confianza en que algo ocurra cuando no podemos estar seguros."],
        doubts: [
          {
            id: "uso",
            label: "¿Para qué se usa?",
            message: "Nació con los juegos de azar, pero hoy se usa en seguros, medicina, control de calidad y previsiones del tiempo.",
          },
        ],
      },
    },
    {
      title: "Determinista o aleatorio",
      beats: 2,
      tutor: {
        say: ["Si el resultado se puede saber antes de hacerlo, el experimento es determinista; si no, es aleatorio."],
        doubts: [
          {
            id: "repetir",
            label: "¿Y si lo repito igual?",
            message: "Un experimento aleatorio puede dar otro resultado aunque se repita en las mismas condiciones.",
          },
        ],
      },
    },
    {
      title: "Reto: la escala",
      done: result?.ok === true,
      tutor: {
        say: ["Arrastra cada suceso a su sitio en la escala, de imposible a seguro."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Cuenta cuántas caras del dado cumplen la condición: ninguna, una, cinco o las seis.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n1e-67"
      title="Experimento aleatorio y determinista"
      level="1.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const shown = beat === 0 ? [0, 4] : beat === 1 ? [0, 2, 4] : [0, 1, 2, 3, 4];
          return (
            <>
              <PageHeading eyebrow="Explicar · de imposible a seguro">¿Qué es la probabilidad?</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Se saca una bola sin mirar. Si todas son azules, sacar roja es imposible; si todas son rojas, es seguro.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con la mitad de cada color, sacar roja es tan probable como no sacarla.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Entre medias: poco probable con una roja, muy probable con cuatro.</p>
                    <Note tone="green">La probabilidad se mide de 0 (imposible) a 1 (seguro).</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Escala de probabilidad con bolsas de bolas rojas y azules">
                    <line x1={SX(0)} x2={SX(4)} y1={220} y2={220} stroke={C.ink} strokeWidth={2} />
                    {SLOTS.map((name, k) =>
                      shown.includes(k) ? (
                        <g key={name}>
                          <Bag cx={SX(k)} cy={140} red={[0, 1, 2, 4, 5][k]!} total={k === 2 ? 4 : 5} />
                          <line x1={SX(k)} x2={SX(k)} y1={212} y2={228} stroke={C.ink} strokeWidth={2} />
                          <text x={SX(k)} y={250} textAnchor="middle" fontSize={12} fill={C.ink}>
                            {name.split(" ").slice(0, 2).join(" ")}
                          </text>
                          {name.split(" ").length > 2 && (
                            <text x={SX(k)} y={266} textAnchor="middle" fontSize={12} fill={C.ink}>
                              {name.split(" ").slice(2).join(" ")}
                            </text>
                          )}
                        </g>
                      ) : null,
                    )}
                    <text x={SX(0)} y={290} textAnchor="middle" fontSize={14} fill={C.muted}>
                      0
                    </text>
                    <text x={SX(4)} y={290} textAnchor="middle" fontSize={14} fill={C.muted}>
                      1
                    </text>
                  </svg>
                  {beat >= 1 && <p className="nb-caption">En la mitad, una bolsa de 4 bolas: 2 rojas y 2 azules.</p>}
                </div>
              </div>
            </>
          );
        }
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · se puede predecir o no">Determinista o aleatorio</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      <strong>Determinista:</strong> se sabe el resultado antes de hacerlo. Al soltar una piedra, cae. El agua a 100 °C hierve.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      <strong>Aleatorio:</strong> no se puede predecir, aunque se repita igual. Al tirar un dado puede salir cualquier cara.
                    </p>
                    <Note tone="green">Del azar se habla con «es probable», «es poco probable», «es imposible».</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Una piedra que siempre cae y un dado que puede dar cualquier cara">
                    <circle cx={110} cy={70} r={22} fill={`${C.muted}88`} stroke={C.ink} strokeWidth={1.6} />
                    <line x1={110} x2={110} y1={100} y2={230} stroke={C.ink} strokeWidth={2} strokeDasharray="6 4" />
                    <path d="M100,226 L110,246 L120,226 Z" fill={C.ink} />
                    <line x1={50} x2={170} y1={260} y2={260} stroke={C.ink} strokeWidth={2} />
                    <text x={110} y={292} textAnchor="middle" fontSize={14} fill={C.ink}>
                      siempre cae
                    </text>
                    {beat >= 1 && (
                      <>
                        {[1, 3, 5, 2, 6, 4].map((n, i) => (
                          <DieFace key={n} x={250 + (i % 3) * 66} y={90 + Math.floor(i / 3) * 70} s={50} n={n} />
                        ))}
                        <text x={349} y={292} textAnchor="middle" fontSize={14} fill={C.ink}>
                          ¿cuál saldrá?
                        </text>
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">La escala</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Arrastra cada suceso a su casilla de la escala.</p>
                <ul>
                  {ITEMS.map((it) => (
                    <li key={it.id}>
                      <strong>{it.id}</strong>: {it.text}
                    </li>
                  ))}
                </ul>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: escala de probabilidad con cinco sucesos">
                  {SLOTS.map((name, k) => {
                    const words = name.split(" ");
                    return (
                      <g key={name} pointerEvents="none">
                        <line x1={SX(k)} x2={SX(k)} y1={70} y2={300} stroke="#bed0e3" />
                        <text x={SX(k)} y={24} textAnchor="middle" fontSize={11} fill={C.ink}>
                          {words.slice(0, 2).join(" ")}
                        </text>
                        <text x={SX(k)} y={38} textAnchor="middle" fontSize={11} fill={C.ink}>
                          {words.slice(2).join(" ")}
                        </text>
                      </g>
                    );
                  })}
                  {ITEMS.map((it, i) => {
                    const y = 90 + i * 48;
                    const k = state.at[i]!;
                    return (
                      <g key={it.id}>
                        <line x1={SX(0)} x2={SX(4)} y1={y} y2={y} stroke={C.muted} strokeDasharray="4 4" pointerEvents="none" />
                        <text x={SX(k) + 14} y={y - 10} fontSize={14} fontWeight={600} fill={solved ? C.tangent : C.point} pointerEvents="none">
                          {it.id}
                        </text>
                        <DraggablePoint
                          x={SX(k)}
                          y={y}
                          label={`Suceso ${it.id}`}
                          color={solved ? C.tangent : C.point}
                          step={82}
                          onMove={(mx) => setState((s) => ({ at: s.at.map((v, j) => (j === i ? Math.max(0, Math.min(4, Math.round((mx - SX(0)) / 82))) : v)), checked: false }))}
                        />
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
