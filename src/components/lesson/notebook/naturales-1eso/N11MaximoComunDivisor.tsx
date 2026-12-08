"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { gcd, PrimeChips } from "./shared";

const BAR_A = 18,
  BAR_B = 30;

type State = { len: number; checked: boolean };
const INITIAL: State = { len: 4, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { len: Math.round(num(s.len, 4, 1, BAR_A)), checked: s.checked === true };
};

/** Reto: trozos iguales, sin sobrantes y lo más largos posible, de dos barras de 18 y 30 cm. */
export function checkCut(len: number) {
  const ra = BAR_A % len,
    rb = BAR_B % len;
  if (len === gcd(BAR_A, BAR_B))
    return { ok: true, message: "Conseguido: trozos de 6 cm. m.c.d.(18, 30) = 6: salen 3 + 5 = 8 trozos." };
  if (ra && rb) return { ok: false, message: `Con trozos de ${len} cm sobran ${ra} cm en la barra de 18 y ${rb} cm en la de 30.` };
  if (ra) return { ok: false, message: `Con trozos de ${len} cm sobran ${ra} cm en la barra de 18.` };
  if (rb) return { ok: false, message: `Con trozos de ${len} cm sobran ${rb} cm en la barra de 30.` };
  return { ok: false, message: `Trozos de ${len} cm no dejan sobrantes, pero se pueden hacer más largos.` };
}

/** Barra de `total` unidades cortada cada `piece`; lo que no llega a un trozo se marca en rojo. */
function Bar({ x, y, total, piece, u, label }: { x: number; y: number; total: number; piece: number; u: number; label: string }) {
  const full = Math.floor(total / piece);
  const rest = total - full * piece;
  return (
    <g>
      <text x={x - 10} y={y + 22} textAnchor="end" fontSize={15} fill={C.ink}>
        {label}
      </text>
      {Array.from({ length: full }, (_, k) => (
        <rect key={k} x={x + k * piece * u} y={y} width={piece * u} height={32} fill={k % 2 ? "#1d5bbf33" : "#1d5bbf1c"} stroke={C.curve} />
      ))}
      {rest > 0 && <rect x={x + full * piece * u} y={y} width={rest * u} height={32} fill="#b34e4930" stroke={C.derivative} strokeDasharray="4 3" />}
    </g>
  );
}

export default function N11MaximoComunDivisor() {
  const [state, setState] = useNotebookState("n1e-11", INITIAL, validate);
  const result = state.checked ? checkCut(state.len) : null;

  const pages: NotebookPage[] = [
    {
      title: "Trozos iguales, lo más largos posible",
      beats: 3,
      tutor: {
        say: ["Para cortar dos cintas en trozos iguales sin sobrantes, el trozo tiene que ser divisor de las dos longitudes."],
        doubts: [
          {
            id: "maximo",
            label: "¿Por qué el máximo?",
            message: "Cualquier divisor común sirve; se busca el mayor para que los trozos sean lo más largos posible.",
          },
        ],
      },
    },
    {
      title: "Con factores primos",
      beats: 3,
      tutor: {
        say: ["Se toman solo los primos comunes, cada uno con su menor exponente."],
        doubts: [
          {
            id: "ninguno",
            label: "¿Y si no hay primos comunes?",
            message: "Entonces el m.c.d. es 1: los números son primos entre sí, como 8 y 15.",
          },
        ],
      },
    },
    {
      title: "¿m.c.m. o m.c.d.?",
      beats: 2,
      tutor: {
        say: ["m.c.m.: ¿cuándo vuelven a coincidir? m.c.d.: ¿en cuánto se reparte o se corta?"],
        doubts: [
          {
            id: "control",
            label: "¿Cómo compruebo?",
            message: "El m.c.d. nunca supera al menor de los números; el m.c.m. nunca es menor que el mayor.",
          },
        ],
      },
    },
    {
      title: "Reto: corta las dos barras",
      done: result?.ok === true,
      tutor: {
        say: ["Arrastra la marca del primer corte. Los trozos tienen que ser iguales, sin sobrantes y lo más largos posible."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "El trozo tiene que dividir a 18 y a 30. ¿Cuál es el mayor que divide a los dos?",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n1e-11"
      title="Máximo común divisor"
      level="1.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const piece = beat === 0 ? 6 : 12;
          return (
            <>
              <PageHeading eyebrow="Explicar · divisores comunes">Trozos iguales, lo más largos posible</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Dos cintas de 24 m y 36 m se cortan en trozos iguales, sin que sobre nada.</p>
                  <Reveal at={0} beat={beat}>
                    <p>Trozos de 6 m sirven: 6 divide a 24 y a 36. Pero son cortos.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Los divisores comunes de 24 y 36 son 1, 2, 3, 4, 6 y 12. El mayor es 12.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="\text{m.c.d.}(24, 36) = 12" />
                    <Note tone="green">Salen 2 + 3 = 5 trozos de 12 m.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Dos cintas de 24 y 36 cortadas en trozos iguales">
                    <Bar x={70} y={90} total={24} piece={piece} u={10.5} label="24 m" />
                    <Bar x={70} y={170} total={36} piece={piece} u={10.5} label="36 m" />
                    <text x={260} y={260} textAnchor="middle" fontSize={16} fill={C.muted}>
                      trozos de {piece} m
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · el menor exponente">Con factores primos</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">m.c.d.(24, 36)</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="24 = 2^3 \cdot 3 \qquad 36 = 2^2 \cdot 3^2" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Solo los primos comunes, con el menor exponente: 2² y 3.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="\text{m.c.d.}(24, 36) = 2^2 \cdot 3 = 12" />
                    <Note tone="green">Son las fichas que están en los dos números a la vez.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Fichas de primos de 24, 36 y su m.c.d.">
                    <PrimeChips x={130} y={60} primes={[2, 2, 2, 3]} label="24" dim={beat >= 1 ? [2] : []} />
                    <PrimeChips x={130} y={120} primes={[2, 2, 3, 3]} label="36" dim={beat >= 1 ? [3] : []} />
                    {beat >= 2 && (
                      <>
                        <line x1={110} x2={330} y1={160} y2={160} stroke={C.muted} />
                        <PrimeChips x={130} y={200} primes={[2, 2, 3]} label="m.c.d." />
                        <text x={260} y={206} fontSize={22} fontWeight={600} fill={C.tangent}>
                          = 12
                        </text>
                      </>
                    )}
                  </svg>
                  <p className="nb-caption">Atenuadas: las fichas que no tiene el otro número.</p>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · elegir">¿m.c.m. o m.c.d.?</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      <strong>m.c.m.:</strong> ciclos que vuelven a coincidir (autobuses, luces, turnos). Pregunta{" "}
                      <em>cuándo</em>. Es mayor o igual que el mayor.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      <strong>m.c.d.:</strong> repartir o cortar en partes iguales lo más grandes posible. Pregunta{" "}
                      <em>cuánto mide</em> cada parte. Es menor o igual que el menor.
                    </p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Saltos que coinciden y barras que se cortan">
                    <text x={30} y={40} fontSize={16} fontWeight={600} fill={C.ink}>
                      m.c.m.(4, 6) = 12
                    </text>
                    {[0, 4, 8].map((a) => (
                      <path key={a} d={`M${40 + a * 30},110 Q${40 + (a + 2) * 30},60 ${40 + (a + 4) * 30},110`} fill="none" stroke={C.curve} strokeWidth={2} />
                    ))}
                    {[0, 6].map((a) => (
                      <path key={a} d={`M${40 + a * 30},110 Q${40 + (a + 3) * 30},160 ${40 + (a + 6) * 30},110`} fill="none" stroke={C.secant} strokeWidth={2} />
                    ))}
                    <line x1={30} x2={430} y1={110} y2={110} stroke={C.ink} />
                    <circle cx={40 + 12 * 30} cy={110} r={6} fill={C.tangent} />
                    {beat >= 1 && (
                      <>
                        <text x={30} y={210} fontSize={16} fontWeight={600} fill={C.ink}>
                          m.c.d.(24, 36) = 12
                        </text>
                        <Bar x={40} y={230} total={24} piece={12} u={9} label="" />
                        <Bar x={40} y={270} total={36} piece={12} u={9} label="" />
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        const len = state.len;
        const u = 12;
        const x0 = 70;
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Corta las dos barras</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Dos barras de 18 cm y 30 cm. Arrastra la marca M para elegir la longitud de cada trozo: iguales, sin
                  sobrantes y lo más largos posible.
                </p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: barras de 18 y 30 cm">
                  <Bar x={x0} y={90} total={BAR_A} piece={len} u={u} label="18 cm" />
                  <Bar x={x0} y={170} total={BAR_B} piece={len} u={u} label="30 cm" />
                  <line x1={x0 + len * u} x2={x0 + len * u} y1={60} y2={210} stroke={solved ? C.tangent : C.point} strokeDasharray="4 4" />
                  <text x={x0 + len * u} y={50} textAnchor="middle" fontSize={15} fontWeight={600} fill={solved ? C.tangent : C.point}>
                    trozo de {len} cm
                  </text>
                  <text x={x0 + len * u + 16} y={79} fontSize={14} fontWeight={600} fill={C.point} pointerEvents="none">
                    M
                  </text>
                  <DraggablePoint
                    x={x0 + len * u}
                    y={74}
                    label="M"
                    color={C.point}
                    step={u}
                    onMove={(px) => {
                      const v = Math.max(1, Math.min(BAR_A, Math.round((px - x0) / u)));
                      setState((s) => ({ ...s, len: v, checked: false }));
                    }}
                  />
                </svg>
                <p className="nb-caption">Rojo discontinuo: lo que sobra al final de una barra.</p>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
