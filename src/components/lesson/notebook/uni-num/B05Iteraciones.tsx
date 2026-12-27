"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { Leccion } from "../uni-alg/hojas";
import { CAL, q } from "../uni-calc/dibujo";
import { Grafica, Horizontal, Rotulo } from "../uni-calc/grafica";
import { Lienzo, T } from "../uni-myt/dibujo";
import { iteracionesPuntoFijo } from "./metodos";
import { LEVEL } from "./tema2";
import { B05_DOUBTS } from "./tema2-dudas";

/** Métodos Numéricos; Tema 2; 5. Cuántas iteraciones hacen falta. */

const ERRORES = ["|x_0 − c|", "|x_1 − c| ≤ L · |x_0 − c|", "|x_2 − c| ≤ L² · |x_0 − c|"];
function EncogeFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="El error se multiplica como mucho por L en cada iteración">
      {ERRORES.slice(0, beat + 1).map((t, k) => (
        <g key={k}>
          <T x={36} y={52 + k * 96} size={19} bold anchor="start" color={k === beat ? CAL.p : CAL.ink}>{t}</T>
          <rect x={36} y={64 + k * 96} width={q(400 * 0.6 ** k)} height={26} rx={4} fill={k === beat ? CAL.pTint : CAL.fTint} stroke={k === beat ? CAL.p : CAL.f} strokeWidth={2} />
        </g>
      ))}
    </Lienzo>
  );
}

function CotaFigure({ beat }: { beat: number }) {
  const nMin = iteracionesPuntoFijo(0.6, 0.4, 0.1);
  return (
    <Grafica label="La cota baja con n; se busca la primera por debajo de la tolerancia" vista={{ xMin: 0, xMax: 8, yMin: 0, yMax: 0.72 }} xLabel="n" yLabel="cota" xMarcas={[1, 2, 3, 4, 5, 6, 7].map((v) => ({ v, label: String(v) }))} yMarcas={[]}>
      {(e) => (
        <>
          {[1, 2, 3, 4, 5, 6, 7].map((k) => {
            const h = 0.6 ** k;
            const si = beat >= 1 && k >= nMin;
            return <rect key={k} x={q(e.X(k) - 14)} y={q(e.Y(h))} width={28} height={q(e.Y(0) - e.Y(h))} fill={si ? CAL.okTint : CAL.fTint} stroke={si ? CAL.ok : CAL.f} strokeWidth={2} />;
          })}
          {beat >= 1 && (
            <>
              <Horizontal e={e} y={0.1} />
              <Rotulo e={e} x={7.9} y={0.1} dy={-10} size={18} bold color={CAL.bad} anchor="end">tolerancia ε</Rotulo>
              <Rotulo e={e} x={nMin} y={0.27} size={18} bold color={CAL.ok}>primera n que vale</Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

const CASOS = [0.3, 0.6, 0.9].map((L) => ({ L, n: iteracionesPuntoFijo(L, 0.1, 1e-4) }));
function ComparaFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Cuanto más cerca de 1 está L, más iteraciones hacen falta">
      <T x={36} y={36} size={18} bold anchor="start">Iteraciones para un error menor que 0,0001</T>
      {CASOS.slice(0, beat + 2).map(({ L, n }, k) => (
        <g key={L}>
          <T x={36} y={92 + k * 76} size={19} bold anchor="start" color={k === 2 ? CAL.bad : CAL.f}>{`L = ${String(L).replace(".", ",")}`}</T>
          <rect x={120} y={70 + k * 76} width={q(n * 3.3)} height={32} rx={4} fill={k === 2 ? CAL.badTint : CAL.fTint} stroke={k === 2 ? CAL.bad : CAL.f} strokeWidth={2} />
          <T x={130 + n * 3.3} y={93 + k * 76} size={20} bold anchor="start">{String(n)}</T>
        </g>
      ))}
    </Lienzo>
  );
}

export default function B05Iteraciones() {
  return (
    <Leccion
      id="num2-05" title="Cuántas iteraciones" level={LEVEL} dudas={B05_DOUBTS} onReset={() => undefined}
      teoria={[
        {
          titulo: "Cada paso encoge el error", eyebrow: "el papel de L",
          textos: [
            <p key="a">g cumple las dos condiciones de convergencia global en [a, b], con |g′| ≤ L. El error de la semilla es la distancia de x₀ a c.</p>,
            <p key="b">Al aplicar g, el error queda multiplicado, como mucho, por L.</p>,
            <Fragment key="c">
              <p>Otra vez por L en cada paso. Tras n iteraciones:</p>
              <Formula tex={String.raw`|x_n - c| \le L^n \cdot |x_0 - c|`} />
            </Fragment>,
          ],
          figura: (beat) => <EncogeFigure beat={beat} />,
        },
        {
          titulo: "Una cota que se puede calcular", eyebrow: "cota del error",
          textos: [
            <Fragment key="a">
              <p>c no se conoce, pero el primer salto sí. La cota que se usa en el examen es:</p>
              <Formula tex={String.raw`|x_n - c| \le \dfrac{L^n}{1 - L} \cdot |x_1 - x_0|`} />
            </Fragment>,
            <p key="b">Se busca la primera n cuya cota baja de la tolerancia. Con <strong>una sola iteración</strong> hecha a mano ya se sabe cuántas harán falta.</p>,
          ],
          figura: (beat) => <CotaFigure beat={beat} />,
        },
        {
          titulo: "Una L pequeña ahorra trabajo", eyebrow: "elegir bien L",
          textos: [
            <p key="a">Con el mismo primer salto, 0,1, una L mayor pide más iteraciones.</p>,
            <Fragment key="b">
              <p>Cerca de 1 el número se dispara.</p>
              <Note tone="red">Usa el máximo de |g′| en tu intervalo, no en otro más grande: una L exagerada cambia el resultado.</Note>
            </Fragment>,
          ],
          figura: (beat) => <ComparaFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: número de iteraciones",
        lead: "Se conocen g, el intervalo, la semilla x₀ y la tolerancia ε.",
        caption: "ln L es negativo: al dividir entre él, cambia el sentido de la desigualdad.",
        steps: [
          { tex: String.raw`L = \max |g'(x)| < 1`, reason: "El máximo de |g′| en [a, b]." },
          { tex: String.raw`x_1 = g(x_0)`, reason: "Haz la primera iteración y calcula el salto |x₁ − x₀|." },
          { tex: String.raw`\dfrac{L^n}{1 - L} \cdot |x_1 - x_0| < \varepsilon`, reason: "Exige que la cota sea menor que la tolerancia." },
          { tex: String.raw`n > \dfrac{\ln \dfrac{\varepsilon (1 - L)}{|x_1 - x_0|}}{\ln L}`, reason: "Despeja n con logaritmos y toma el entero siguiente." },
        ],
      }}
    />
  );
}
