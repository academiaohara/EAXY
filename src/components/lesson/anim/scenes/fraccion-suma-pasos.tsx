import { Canvas, Fade, Txt } from "@/components/lesson/anim/primitives";
import { MANIM } from "@/components/lesson/anim/palette";
import { Frac } from "@/components/lesson/anim/fraction";
import { gcd, lcm } from "@/components/lesson/anim/poly";
import type { AnimBuild } from "@/components/lesson/anim/types";

/**
 * Suma o resta de dos fracciones resuelta paso a paso, tal como se escribe en la libreta: se busca el denominador común (m.c.m.),
 * cada fracción se pasa a ese denominador, se juntan sobre una sola raya y se operan los numeradores (y se simplifica si se puede).
 * Pensada como solución animada de un ejercicio: `a/b ± c/d`.
 */
export function buildFraccionSumaPasos(params: { a?: number; b?: number; c?: number; d?: number; op?: "+" | "-" }): AnimBuild {
  const a = params.a ?? 1;
  const b = Math.max(1, params.b ?? 2);
  const c = params.c ?? 1;
  const d = Math.max(1, params.d ?? 5);
  const op = params.op ?? "+";
  const signo = op === "+" ? "+" : "−";
  const m = lcm([b, d]);
  const k1 = m / b;
  const k2 = m / d;
  const n1 = a * k1;
  const n2 = c * k2;
  const res = op === "+" ? n1 + n2 : n1 - n2;
  const g = gcd(Math.abs(res), m) || 1;
  const simplifica = g > 1;
  const mismo = b === d;
  const tex = (n: number, den: number) => `\\dfrac{${n}}{${den}}`;
  const opTex = op === "+" ? "+" : "-";
  const X1 = 300;
  const X2 = 500;
  const Y1 = 70;
  const Y2 = 215;
  const Y3 = 350;
  const S = 44;

  return {
    label: `${a}/${b} ${signo} ${c}/${d} paso a paso: denominador común ${m}, resultado ${res / g}/${m / g}`,
    captions: [
      mismo
        ? `Las dos fracciones tienen **el mismo denominador**, $${b}$: ya se pueden ${op === "+" ? "sumar" : "restar"}.`
        : `Los denominadores son **distintos** ($${b}$ y $${d}$): así no se pueden ${op === "+" ? "sumar" : "restar"}, porque los trozos no son del mismo tamaño.`,
      mismo ? `El denominador común es el propio $${m}$.` : `Buscamos un **denominador común**: el $\\text{m.c.m.}(${b}, ${d}) = ${m}$.`,
      mismo
        ? `No hay que cambiar ninguna fracción.`
        : `Pasamos cada fracción a denominador $${m}$ multiplicando **arriba y abajo por lo mismo**: $${tex(a, b)} = ${tex(n1, m)}$ y $${tex(c, d)} = ${tex(n2, m)}$.`,
      `Con el mismo denominador se **juntan sobre una sola raya** y se ${op === "+" ? "suman" : "restan"} solo los **numeradores**: $${n1} ${opTex} ${n2} = ${res}$.`,
      simplifica
        ? `Queda $${tex(res, m)}$, que se puede **simplificar** dividiendo entre $${g}$: $${tex(res / g, m / g)}$.`
        : `Resultado: $${tex(res, m)}$. No se puede simplificar más.`,
    ],
    beatMs: 5200,
    render: (beat) => (
      <Canvas>
        {/* Fila 1: la operación tal como viene */}
        <Frac x={X1} y={Y1} n={a} d={b} size={S} dColor={beat >= 1 && beat <= 2 ? MANIM.yellow : undefined} />
        <Txt x={400} y={Y1 + 14} size={S}>
          {signo}
        </Txt>
        <Frac x={X2} y={Y1} n={c} d={d} size={S} dColor={beat >= 1 && beat <= 2 ? MANIM.yellow : undefined} />
        <Fade show={beat === 1} dy={8}>
          <Txt x={660} y={Y1 + 12} size={24} color={MANIM.yellow}>{`m.c.m. = ${m}`}</Txt>
        </Fade>

        {/* Entre filas: por cuánto se multiplica cada una */}
        <Fade show={beat >= 2 && !mismo} dy={-8}>
          <Txt x={X1} y={Y2 - 62} size={22} color={MANIM.orange}>{`↓ ×${k1}`}</Txt>
          <Txt x={X2} y={Y2 - 62} size={22} color={MANIM.orange}>{`↓ ×${k2}`}</Txt>
        </Fade>

        {/* Fila 2: las dos con el denominador común */}
        <Fade show={beat >= 2} dy={10}>
          <Frac x={X1} y={Y2} n={n1} d={m} size={S} dColor={MANIM.yellow} nColor={beat >= 3 ? MANIM.blue : undefined} />
          <Txt x={400} y={Y2 + 14} size={S}>
            {signo}
          </Txt>
          <Frac x={X2} y={Y2} n={n2} d={m} size={S} dColor={MANIM.yellow} nColor={beat >= 3 ? MANIM.blue : undefined} />
        </Fade>

        {/* Fila 3: una sola raya y el resultado */}
        <Fade show={beat >= 3} dy={10}>
          <Txt x={170} y={Y3 + 14} size={S}>
            =
          </Txt>
          <Frac x={290} y={Y3} n={`${n1} ${signo} ${n2}`} d={m} size={S} nColor={MANIM.blue} dColor={MANIM.yellow} />
        </Fade>
        <Fade show={beat >= 4} dx={-10}>
          <Txt x={420} y={Y3 + 14} size={S}>
            =
          </Txt>
          <Frac x={490} y={Y3} n={res} d={m} size={S} color={simplifica ? MANIM.ink : MANIM.green} />
          {simplifica ? (
            <>
              <Txt x={560} y={Y3 + 14} size={S}>
                =
              </Txt>
              <Frac x={630} y={Y3} n={res / g} d={m / g} size={S} color={MANIM.green} />
            </>
          ) : null}
        </Fade>
      </Canvas>
    ),
  };
}
