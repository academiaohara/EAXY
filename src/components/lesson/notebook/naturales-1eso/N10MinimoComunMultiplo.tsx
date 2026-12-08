"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { Jump, lcm, LinePoint, Mark, NumberLine, PrimeChips } from "./shared";

const A = 6,
  B = 8;

type State = { t: number; checked: boolean };
const INITIAL: State = { t: 10, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { t: Math.round(num(s.t, 10, 0, 60)), checked: s.checked === true };
};


/** Reto: primer segundo (después de 0) en que los dos faros destellan a la vez. */
export function checkLighthouses(t: number) {
  const a = t % A === 0,
    b = t % B === 0;
  if (t === lcm(A, B))
    return { ok: true, message: "Conseguido: a los 24 s. m.c.m.(6, 8) = 24: el primer múltiplo común." };
  if (t === 0) return { ok: false, message: "En 0 salen juntos por primera vez. ¿Cuándo vuelven a coincidir?" };
  if (a && b) return { ok: false, message: `A los ${t} s coinciden, pero antes ya lo habían hecho. Busca el primero.` };
  if (a) return { ok: false, message: `A los ${t} s solo destella A (${t} es múltiplo de 6, no de 8).` };
  if (b) return { ok: false, message: `A los ${t} s solo destella B (${t} es múltiplo de 8, no de 6).` };
  return { ok: false, message: `A los ${t} s no destella ninguno.` };
}

export default function N10MinimoComunMultiplo() {
  const [state, setState] = useNotebookState("n1e-10", INITIAL, validate);
  const result = state.checked ? checkLighthouses(state.t) : null;

  const pages: NotebookPage[] = [
    {
      title: "Cuándo vuelven a coincidir",
      beats: 3,
      tutor: {
        say: ["Cada autobús salta por sus múltiplos. Coinciden en los múltiplos comunes; el primero es el m.c.m."],
        doubts: [
          {
            id: "cero",
            label: "¿Y el 0?",
            message: "Todos coinciden en 0, por eso el m.c.m. es el menor múltiplo común distinto de 0.",
          },
        ],
      },
    },
    {
      title: "Con factores primos",
      beats: 3,
      tutor: {
        say: ["Se descomponen los números y se toman todos los primos, cada uno con su mayor exponente."],
        doubts: [
          {
            id: "solo",
            label: "¿Y un primo que está solo en uno?",
            message: "También entra: el m.c.m. tiene que ser múltiplo de los dos.",
          },
        ],
      },
    },
    {
      title: "Dos casos sin cuentas",
      beats: 2,
      tutor: {
        say: ["Si uno es múltiplo del otro, el m.c.m. es el mayor. Si no comparten primos, es el producto."],
        doubts: [
          {
            id: "control",
            label: "¿Cómo compruebo el resultado?",
            message: "El m.c.m. nunca es menor que el mayor de los números.",
          },
        ],
      },
    },
    {
      title: "Reto: dos faros",
      done: result?.ok === true,
      tutor: {
        say: ["El faro A destella cada 6 s y el B cada 8 s. Arrastra T hasta la primera vez que vuelven a destellar juntos."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Mueve T despacio y mira cuándo aparecen a la vez una marca azul y una naranja.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n1e-10"
      title="Mínimo común múltiplo"
      level="1.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · múltiplos comunes">Cuándo vuelven a coincidir</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Dos autobuses salen a la vez: uno cada 4 min y otro cada 6 min.</p>
                  <Reveal at={0} beat={beat}>
                    <p>El primero sale en los múltiplos de 4: 4, 8, 12, 16, 20, 24…</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El segundo, en los de 6: 6, 12, 18, 24…</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="\text{m.c.m.}(4, 6) = 12" />
                    <Note tone="green">Coinciden a los 12 min, y luego a los 24, 36… Todos son múltiplos del m.c.m.</Note>
                  </Reveal>
                </div>
                <div>
                  <NumberLine label="Saltos de 4" min={0} max={26} tick={1} every={2} height={150} y={100}>
                    {(line) => (
                      <>
                        {[0, 4, 8, 12, 16, 20].map((a) => (
                          <Jump key={a} line={line} from={a} to={a + 4} color={C.curve} />
                        ))}
                        {beat >= 2 && [12, 24].map((v) => <Mark key={v} line={line} at={v} color={C.tangent} />)}
                      </>
                    )}
                  </NumberLine>
                  {beat >= 1 && (
                    <NumberLine label="Saltos de 6" min={0} max={26} tick={1} every={2} height={150} y={100}>
                      {(line) => (
                        <>
                          {[0, 6, 12, 18].map((a) => (
                            <Jump key={a} line={line} from={a} to={a + 6} color={C.secant} />
                          ))}
                          {beat >= 2 && [12, 24].map((v) => <Mark key={v} line={line} at={v} color={C.tangent} />)}
                        </>
                      )}
                    </NumberLine>
                  )}
                  <p className="nb-caption">Azul: cada 4 min. Naranja: cada 6 min. Verde: salen juntos.</p>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · el mayor exponente">Con factores primos</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">m.c.m.(12, 18)</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="12 = 2^2 \cdot 3 \qquad 18 = 2 \cdot 3^2" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Se toma cada primo con su mayor exponente: 2² (de 12) y 3² (de 18).</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="\text{m.c.m.}(12, 18) = 2^2 \cdot 3^2 = 36" />
                    <Note tone="green">36 contiene las fichas de 12 y las de 18: es múltiplo de los dos.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Fichas de primos de 12, 18 y su m.c.m.">
                    <PrimeChips x={130} y={60} primes={[2, 2, 3]} label="12" dim={beat >= 1 ? [2] : []} />
                    <PrimeChips x={130} y={120} primes={[2, 3, 3]} label="18" dim={beat >= 1 ? [0] : []} />
                    {beat >= 2 && (
                      <>
                        <line x1={110} x2={330} y1={160} y2={160} stroke={C.muted} />
                        <PrimeChips x={130} y={200} primes={[2, 2, 3, 3]} label="m.c.m." />
                        <text x={300} y={206} fontSize={22} fontWeight={600} fill={C.tangent}>
                          = 36
                        </text>
                      </>
                    )}
                  </svg>
                  <p className="nb-caption">Atenuadas: las fichas que ya están en el otro número.</p>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · atajos">Dos casos sin cuentas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      <strong>Uno es múltiplo del otro:</strong> el m.c.m. es el mayor.
                    </p>
                    <Formula tex="\text{m.c.m.}(4, 12) = 12" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      <strong>No comparten primos:</strong> el m.c.m. es el producto.
                    </p>
                    <Formula tex="\text{m.c.m.}(5, 7) = 5 \cdot 7 = 35" />
                    <Note tone="green">Comprobación: el m.c.m. nunca es menor que el mayor de los números.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Fichas de primos de los dos casos">
                    <PrimeChips x={130} y={40} primes={[2, 2]} label="4" />
                    <PrimeChips x={130} y={86} primes={[2, 2, 3]} label="12" />
                    <text x={300} y={92} fontSize={16} fill={C.muted}>
                      ya contiene al 4
                    </text>
                    {beat >= 1 && (
                      <>
                        <PrimeChips x={130} y={180} primes={[5]} label="5" />
                        <PrimeChips x={130} y={226} primes={[7]} label="7" />
                        <PrimeChips x={130} y={286} primes={[5, 7]} label="m.c.m." />
                        <text x={230} y={292} fontSize={20} fontWeight={600} fill={C.tangent}>
                          = 35
                        </text>
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        const t = state.t;
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Dos faros</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  A destella cada 6 s y B cada 8 s. Acaban de destellar juntos. Arrastra T hasta la siguiente vez que
                  coinciden.
                </p>
                <p className="nb-caption">Al mover T aparecen los destellos que ya han ocurrido.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <NumberLine label="Reto: destellos de dos faros" min={0} max={60} tick={1} every={6} height={240} y={130}>
                  {(line) => (
                    <>
                      {Array.from({ length: Math.floor(t / A) + 1 }, (_, k) => (
                        <circle key={`a${k}`} cx={line.x(k * A)} cy={line.y - 26} r={6} fill={C.curve} />
                      ))}
                      {Array.from({ length: Math.floor(t / B) + 1 }, (_, k) => (
                        <rect key={`b${k}`} x={line.x(k * B) - 6} y={line.y + 44} width={12} height={12} fill={C.secant} />
                      ))}
                      <text x={line.x(0) - 8} y={line.y - 22} textAnchor="end" fontSize={14} fill={C.curve}>
                        A
                      </text>
                      <text x={line.x(0) - 8} y={line.y + 55} textAnchor="end" fontSize={14} fill={C.secant}>
                        B
                      </text>
                      <line x1={line.x(t)} x2={line.x(t)} y1={line.y - 50} y2={line.y + 70} stroke={solved ? C.tangent : C.point} strokeDasharray="4 4" />
                      <text
                        x={line.x(t)}
                        y={line.y - 58}
                        textAnchor={t >= 54 ? "end" : t <= 6 ? "start" : "middle"}
                        fontSize={15}
                        fontWeight={600}
                        fill={solved ? C.tangent : C.point}
                      >
                        T = {t} s
                      </text>
                      <LinePoint line={line} at={t} name="T" step={1} onMove={(v) => setState((s) => ({ ...s, t: v, checked: false }))} />
                    </>
                  )}
                </NumberLine>
                <p className="nb-caption">Círculos azules: destellos de A. Cuadrados naranjas: destellos de B.</p>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
