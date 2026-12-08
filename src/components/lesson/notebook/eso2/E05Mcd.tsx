"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { gcd, PrimeChips } from "../naturales-1eso/shared";

const W = 60,
  H = 84,
  K = 3,
  X0 = 150,
  Y0 = 30;

type State = { s: number; checked: boolean };
const INITIAL: State = { s: 7, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { s: Math.round(num(s.s, 7, 1, 30)), checked: s.checked === true };
};

/** Reto: baldosas cuadradas lo más grandes posible para un suelo de 60 × 84 cm. */
export function checkTiles(s: number) {
  const fitsW = W % s === 0,
    fitsH = H % s === 0;
  if (!fitsW || !fitsH) {
    const side = !fitsW && !fitsH ? "en los dos lados" : !fitsW ? "en el lado de 60 cm" : "en el lado de 84 cm";
    return { ok: false, message: `Con baldosas de ${s} cm no encajan: sobra un trozo ${side}.` };
  }
  if (s < gcd(W, H)) return { ok: false, message: `Las baldosas de ${s} cm encajan, pero se pueden hacer más grandes.` };
  return { ok: true, message: "Conseguido: 12 cm. m.c.d.(60, 84) = 2² · 3 = 12: 5 baldosas por 7, sin cortar ninguna." };
}

export default function E05Mcd() {
  const [state, setState] = useNotebookState("n2e-05", INITIAL, validate);
  const result = state.checked ? checkTiles(state.s) : null;

  const pages: NotebookPage[] = [
    {
      title: "Divisores comunes",
      beats: 2,
      tutor: { say: ["Hay que cortar dos cintas de 20 y 30 m en trozos iguales, sin que sobre nada y lo más largos posible."], doubts: [{ id: "uno", label: "¿Siempre hay alguno?", message: "Sí: el 1 divide a todos. Por eso el m.c.d. vale como mínimo 1." }] },
    },
    {
      title: "Con factores primos",
      beats: 2,
      tutor: { say: ["El m.c.d. lleva solo los primos comunes, cada uno con su menor exponente."], doubts: [{ id: "por", label: "¿Por qué el menor?", message: "Porque tiene que caber dentro de cada número: si uno tiene 2² y otro 2³, solo caben 2²." }] },
    },
    {
      title: "Cuando uno es múltiplo del otro",
      beats: 1,
      tutor: { say: ["Si un número es múltiplo del otro, el m.c.d. es el menor."], doubts: [{ id: "ej", label: "¿Un ejemplo?", message: "m.c.d.(8, 24) = 8, porque 8 divide a 24." }] },
    },
    {
      title: "Reto: baldosas para el suelo",
      done: result?.ok === true,
      tutor: { say: ["Ajusta el tamaño de la baldosa: cuadrada, sin cortar ninguna y lo más grande posible."], doubts: [{ id: "pista", label: "Dame una pista", message: "El lado de la baldosa tiene que dividir a 60 y a 84. De esos, el mayor." }] },
    },
  ];

  return (
    <Notebook lessonId="n2e-05" title="Máximo común divisor" level="2.º de ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0) {
          const k = 12;
          const bar = (y: number, len: number, piece: number, color: string) =>
            Array.from({ length: len / piece }, (_, i) => <rect key={`${y}-${i}`} x={40 + i * piece * k} y={y} width={piece * k} height={30} fill={`${color}44`} stroke={color} strokeWidth={1.6} />);
          const piece = beat === 0 ? 5 : 10;
          return (
            <>
              <PageHeading eyebrow="Explicar · trozos iguales">Divisores comunes</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Trozos de 5 m: caben en las dos cintas sin que sobre nada. 5 es divisor común de 20 y 30.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Los divisores comunes son 1, 2, 5 y 10. El mayor es el <strong>máximo común divisor</strong>:</p>
                    <Formula tex="\text{m.c.d.}(20, 30) = 10" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Dos cintas cortadas en trozos iguales">
                    <text x={40} y={90} fontSize={14} fill={C.ink}>
                      20 m
                    </text>
                    {bar(100, 20, piece, C.curve)}
                    <text x={40} y={180} fontSize={14} fill={C.ink}>
                      30 m
                    </text>
                    {bar(190, 30, piece, C.secant)}
                    <text x={40} y={270} fontSize={15} fill={C.ink}>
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
                  <Reveal at={0} beat={beat}>
                    <Formula tex="60 = 2^2 \cdot 3 \cdot 5 \qquad 84 = 2^2 \cdot 3 \cdot 7" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Solo valen las fichas que están en los dos: dos doses y un tres. El 5 y el 7 se quedan fuera.</p>
                    <Formula tex="\text{m.c.d.}(60, 84) = 2^2 \cdot 3 = 12" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Fichas de 60, de 84 y de su máximo común divisor">
                    <PrimeChips x={140} y={70} primes={[2, 2, 3, 5]} dim={beat >= 1 ? [3] : []} label="60" />
                    <PrimeChips x={140} y={140} primes={[2, 2, 3, 7]} dim={beat >= 1 ? [3] : []} label="84" />
                    {beat >= 1 && <PrimeChips x={140} y={230} primes={[2, 2, 3]} label="m.c.d." />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · un atajo">Cuando uno es múltiplo del otro</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>8 = 2³ cabe entero dentro de 24 = 2³ · 3.</p>
                  <Formula tex="\text{m.c.d.}(8, 24) = 8" />
                  <Note tone="green">Si un número es múltiplo del otro, el m.c.d. es el menor de los dos.</Note>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Fichas de 8 y de 24">
                    <PrimeChips x={140} y={100} primes={[2, 2, 2]} label="8" />
                    <PrimeChips x={140} y={180} primes={[2, 2, 2, 3]} label="24" />
                  </svg>
                </div>
              </div>
            </>
          );
        const s = state.s;
        const solved = result?.ok === true;
        const nx = Math.floor(W / s),
          ny = Math.floor(H / s);
        const color = solved ? C.tangent : C.curve;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Reto: baldosas para el suelo</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un suelo de 60 × 84 cm se cubre con baldosas cuadradas iguales, sin cortar ninguna y lo más grandes posible. Arrastra la esquina de la baldosa.</p>
                <p className="nb-caption">Rojo: lo que quedaría sin cubrir.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((st) => ({ ...st, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: suelo cubierto con baldosas cuadradas">
                  <rect x={X0} y={Y0} width={W * K} height={H * K} fill={`${C.derivative}33`} stroke={C.ink} strokeWidth={2} pointerEvents="none" />
                  <rect x={X0} y={Y0} width={nx * s * K} height={ny * s * K} fill="#fffef7" pointerEvents="none" />
                  {Array.from({ length: nx + 1 }, (_, i) => (
                    <line key={`v${i}`} x1={X0 + i * s * K} x2={X0 + i * s * K} y1={Y0} y2={Y0 + ny * s * K} stroke={color} strokeWidth={1.2} pointerEvents="none" />
                  ))}
                  {Array.from({ length: ny + 1 }, (_, j) => (
                    <line key={`h${j}`} x1={X0} x2={X0 + nx * s * K} y1={Y0 + j * s * K} y2={Y0 + j * s * K} stroke={color} strokeWidth={1.2} pointerEvents="none" />
                  ))}
                  <rect x={X0} y={Y0} width={s * K} height={s * K} fill={`${color}55`} stroke={color} strokeWidth={2.4} pointerEvents="none" />
                  <text x={X0 + (W * K) / 2} y={Y0 + H * K + 22} textAnchor="middle" fontSize={14} fill={C.ink}>
                    60 cm
                  </text>
                  <text x={X0 - 10} y={Y0 + (H * K) / 2} textAnchor="end" fontSize={14} fill={C.ink}>
                    84 cm
                  </text>
                  <text x={X0 + W * K + 12} y={Y0 + 16} fontSize={14} fill={color}>
                    baldosa de {s} cm
                  </text>
                  <DraggablePoint
                    x={X0 + s * K}
                    y={Y0 + s * K}
                    label="Esquina de la baldosa"
                    color={C.point}
                    step={K}
                    onMove={(mx, my) => setState(() => ({ s: Math.max(1, Math.min(30, Math.round((mx - X0 + (my - Y0)) / 2 / K))), checked: false }))}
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
