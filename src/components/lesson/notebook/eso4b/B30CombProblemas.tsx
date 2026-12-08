"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Tap, toggle } from "../eso4a/probabilidad-dibujo";
import { checkRegalos } from "./comb";

export { checkRegalos };

const GIFTS = ["Bicicleta", "Patines", "Chándal"];
const PEOPLE = 6;

type State = { crossed: number[][]; checked: boolean };
const start = () => GIFTS.map(() => [] as number[]);
const INITIAL: State = { crossed: start(), checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const crossed = start().map((_, g) => {
    const c = s.crossed?.[g];
    return Array.isArray(c) ? [...new Set(c.filter((v): v is number => Number.isInteger(v) && v >= 0 && v < PEOPLE))] : [];
  });
  return { crossed, checked: s.checked === true };
};

/** Muñeco sencillo; tachado si `off`. */
function Body({ x, y, off, color }: { x: number; y: number; off: boolean; color: string }) {
  return (
    <g pointerEvents="none" opacity={off ? 0.35 : 1}>
      <circle cx={x} cy={y - 10} r={7} fill={`${color}33`} stroke={color} strokeWidth={1.6} />
      <path d={`M${x - 10},${y + 14} q0,-16 10,-16 q10,0 10,16 z`} fill={`${color}33`} stroke={color} strokeWidth={1.6} />
      {off && <line x1={x - 13} y1={y + 14} x2={x + 13} y2={y - 18} stroke={C.secant} strokeWidth={2.6} />}
    </g>
  );
}

export default function B30CombProblemas() {
  const [state, setState] = useNotebookState("n4b-30", INITIAL, validate);
  const available = state.crossed.map((c) => PEOPLE - c.length);
  const result = state.checked ? checkRegalos(available) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Cómo elegir el modelo",
      beats: 3,
      tutor: {
        say: ["Dos preguntas bastan: ¿importa el orden? y ¿se pueden repetir los elementos?"],
        doubts: [{ id: "todos", label: "¿Y las permutaciones?", message: "Son el caso de variaciones en que se usan todos los elementos." }],
      },
    },
    {
      title: "Polos en la heladería",
      beats: 3,
      tutor: {
        say: ["Cada chico es un lugar distinto de la tira, y dos chicos pueden pedir el mismo polo."],
        doubts: [{ id: "orden", label: "¿Por qué importa el orden?", message: "Que Juan tome fresa y Luis limón no es lo mismo que al revés." }],
      },
    },
    {
      title: "Entradas iguales",
      beats: 3,
      tutor: {
        say: ["Si las entradas son iguales, solo importa a quién le tocan: es elegir un grupo."],
        doubts: [{ id: "fijos", label: "¿Y los jugadores fijos?", message: "No cuentan: solo se eligen los 3 que faltan entre los 8 que quedan." }],
      },
    },
    {
      title: "Reto: tres regalos distintos",
      done: solved,
      tutor: {
        say: ["Se reparten bicicleta, patines y chándal entre 6 personas, uno como mucho por persona. En cada columna, tacha a quien ya no puede recibir ese regalo."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Supón que la bicicleta ya está dada. ¿Cuántas personas quedan para los patines?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="n4b-30" title="¿Qué modelo uso?" level="4.º de ESO B" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · dos preguntas">Cómo elegir el modelo</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Antes de calcular, pregunta:</p>
                  <Reveal at={0} beat={beat}>
                    <p>¿Importa el orden? Si no importa, son combinaciones.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si importa: ¿se pueden repetir? Sí → VR; no → V (o P si entran todos).</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">Reordenar las letras de «pelícano» es P₈; elegir 5 jugadores de 10, C₁₀,₅.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Esquema para elegir el modelo">
                    <rect x={160} y={20} width={160} height={44} rx={8} fill={`${C.curve}18`} stroke={C.curve} />
                    <text x={240} y={47} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.curve}>
                      ¿Importa el orden?
                    </text>
                    {beat >= 0 && (
                      <>
                        <line x1={200} y1={64} x2={110} y2={130} stroke={C.muted} />
                        <text x={140} y={95} fontSize={12} fill={C.muted}>
                          no
                        </text>
                        <rect x={40} y={130} width={140} height={44} rx={8} fill={`${C.tangent}22`} stroke={C.tangent} />
                        <text x={110} y={157} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.tangent}>
                          Combinaciones
                        </text>
                      </>
                    )}
                    {beat >= 1 && (
                      <>
                        <line x1={280} y1={64} x2={360} y2={130} stroke={C.muted} />
                        <text x={330} y={95} fontSize={12} fill={C.muted}>
                          sí
                        </text>
                        <rect x={280} y={130} width={160} height={44} rx={8} fill={`${C.curve}18`} stroke={C.curve} />
                        <text x={360} y={157} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.curve}>
                          ¿Se repiten?
                        </text>
                        <line x1={320} y1={174} x2={290} y2={240} stroke={C.muted} />
                        <line x1={400} y1={174} x2={420} y2={240} stroke={C.muted} />
                        <text x={292} y={210} fontSize={12} fill={C.muted}>
                          sí
                        </text>
                        <text x={418} y={210} fontSize={12} fill={C.muted}>
                          no
                        </text>
                        <rect x={240} y={240} width={100} height={44} rx={8} fill={`${C.point}22`} stroke={C.point} />
                        <text x={290} y={267} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.point}>
                          VR
                        </text>
                        <rect x={360} y={240} width={110} height={44} rx={8} fill={`${C.point}22`} stroke={C.point} />
                        <text x={415} y={267} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.point}>
                          V  o  P
                        </text>
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · con repetición">Polos en la heladería</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Tres chicos compran un polo cada uno entre 6 clases; pueden coincidir.</p>
                  <Reveal at={0} beat={beat}>
                    <p>Importa quién toma cada polo y se pueden repetir.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="VR_{6,3} = 6^3 = 216" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Cada chico tiene siempre las 6 clases disponibles.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tres chicos con seis polos cada uno">
                    {[0, 1, 2].map((g) => (
                      <g key={g}>
                        <Body x={100 + g * 140} y={60} off={false} color={C.curve} />
                        {Array.from({ length: 6 }, (_, k) => (
                          <rect key={k} x={80 + g * 140 + (k % 2) * 24} y={100 + Math.floor(k / 2) * 50} width={14} height={34} rx={7} fill={["#e74c3c", "#f1c40f", "#2ecc71", "#9b59b6", "#e67e22", "#3498db"][k]} opacity={beat >= 2 ? 1 : 0.7} />
                        ))}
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
              <PageHeading eyebrow="Explicar · sin orden">Entradas iguales</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">3 entradas iguales entre 6 amigos, como mucho una por persona.</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="C_{6,3} = \dfrac{6 \cdot 5 \cdot 4}{3!} = 20" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Equipos de 5 entre 10 jugadores con 2 fijos: se eligen 3 de los 8 restantes.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="C_{8,3} = \dfrac{8 \cdot 7 \cdot 6}{3!} = 56" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Seis amigos y tres entradas iguales">
                    {Array.from({ length: 6 }, (_, i) => (
                      <Body key={i} x={60 + i * 72} y={150} off={false} color={i % 2 ? C.point : C.curve} />
                    ))}
                    {[0, 1, 2].map((k) => (
                      <g key={k}>
                        <rect x={150 + k * 70} y={210} width={56} height={30} rx={4} fill={`${C.secant}33`} stroke={C.secant} strokeDasharray="4 2" />
                        <text x={178 + k * 70} y={230} textAnchor="middle" fontSize={11} fontWeight={700} fill={C.secant}>
                          entrada
                        </text>
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );

        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Tres regalos distintos</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Se reparten <strong>bicicleta, patines y chándal</strong> entre 6 personas, y a nadie le puede tocar más de uno. En cada columna, toca para <strong>tachar</strong> a quien ya no puede recibir ese regalo, suponiendo dados los anteriores.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: candidatos para cada regalo" data-notebook-interactive="true">
                  {GIFTS.map((g, col) => (
                    <g key={g}>
                      <text x={90 + col * 150} y={24} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.ink} pointerEvents="none">
                        {g}
                      </text>
                      {Array.from({ length: PEOPLE }, (_, p) => {
                        const x = 65 + col * 150 + (p % 2) * 50;
                        const y = 70 + Math.floor(p / 2) * 70;
                        const off = state.crossed[col].includes(p);
                        return (
                          <Tap
                            key={p}
                            label={`${g}, persona ${p + 1}`}
                            pressed={off}
                            onTap={() => setState((s) => ({ crossed: s.crossed.map((c, k) => (k === col ? toggle(c, p) : c)), checked: false }))}
                          >
                            <rect x={x - 20} y={y - 26} width={40} height={46} fill="transparent" />
                            <Body x={x} y={y} off={off} color={[C.curve, C.point, C.tangent][col]} />
                          </Tap>
                        );
                      })}
                      <text x={90 + col * 150} y={300} textAnchor="middle" fontSize={20} fontWeight={700} fill={[C.curve, C.point, C.tangent][col]} pointerEvents="none">
                        {available[col]}
                      </text>
                      {col < 2 && (
                        <text x={165 + col * 150} y={300} textAnchor="middle" fontSize={20} fill={C.muted} pointerEvents="none">
                          ·
                        </text>
                      )}
                    </g>
                  ))}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
