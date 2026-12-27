"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, Tx } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL } from "../uni-calc/dibujo";
import { T } from "../uni-inf/dibujo";
import { BarrasMasa, masasDe } from "./barras";
import { binomial } from "./distribuciones";
import { LEVEL, R3, checkR3 } from "./tema3";
import { C03_DOUBTS } from "./tema3-dudas";

/** Estadística; Tema 3; 3. Binomial. */

const r = String.raw;
type State = { sel: number[]; checked: boolean };
const INITIAL: State = { sel: [], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return Array.isArray(s.sel) && s.sel.every((v) => Number.isInteger(v) && v >= 0 && v <= R3.n) ? { sel: [...s.sel], checked: s.checked === true } : INITIAL;
};

const B5 = masasDe(binomial(5, 0.3), 0, 5);
const RETO = masasDe(binomial(R3.n, R3.p), 0, R3.n);

const ORDENES = Array.from({ length: 5 }, (_, a) => Array.from({ length: 4 - a }, (_, b) => [a, a + b + 1] as const)).flat();

function PruebasFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Cinco piezas, dos defectuosas: un orden concreto y los diez órdenes posibles">
      {[0, 1, 2, 3, 4].map((k) => {
        const malo = k === 0 || k === 3;
        const x = 80 + k * 80;
        return (
          <g key={k}>
            <circle cx={x} cy={42} r={23} fill={malo ? CAL.badTint : CAL.okTint} stroke={malo ? CAL.bad : CAL.ok} strokeWidth={2.2} />
            {malo && <path d={`M ${x - 9} 33 l 18 18 m 0 -18 l -18 18`} stroke={CAL.bad} strokeWidth={3} strokeLinecap="round" />}
            {beat >= 1 && <T x={x} y={90} size={20} bold color={malo ? CAL.bad : CAL.ok}>{malo ? "0,3" : "0,7"}</T>}
            {beat >= 1 && k < 4 && <T x={x + 40} y={90} size={20}>·</T>}
          </g>
        );
      })}
      {beat === 0 && <Tx x={240} y={104} size={19} anchor="middle" color={CAL.muted}>cinco piezas; la cruz marca las defectuosas</Tx>}
      {beat >= 2 && (
        <>
          <Tx x={240} y={134} size={19} bold anchor="middle" color={CAL.f}>dos defectuosas: 10 órdenes distintos</Tx>
          {ORDENES.map((par, i) => (
            <g key={i}>
              {[0, 1, 2, 3, 4].map((k) => (
                <circle key={k} cx={(i < 5 ? 74 : 294) + k * 28} cy={164 + (i % 5) * 32} r={9} fill={par[0] === k || par[1] === k ? CAL.bad : CAL.okTint} stroke={par[0] === k || par[1] === k ? CAL.bad : CAL.ok} strokeWidth={1.6} />
              ))}
            </g>
          ))}
        </>
      )}
    </Hoja>
  );
}

function MasaFigure({ beat }: { beat: number }) {
  return (
    <BarrasMasa label="Binomial de 5 pruebas y probabilidad 0,3" masas={B5} sel={beat === 0 ? [2] : []} eje="defectuosas" texto={beat === 0 ? "P(X = 2) ≈ 0,309" : "media 5 · 0,3 = 1,5"}>
      {({ X, base }) => beat >= 1 && <polygon points={`${X(1.5)},${base + 1} ${X(1.5) - 11},${base + 20} ${X(1.5) + 11},${base + 20}`} fill={CAL.p} />}
    </BarrasMasa>
  );
}

function AlMenosFigure({ beat }: { beat: number }) {
  return <BarrasMasa label="Al menos 2: todas las barras desde la 2, o 1 menos las dos primeras" masas={B5} sel={beat === 0 ? [2, 3, 4, 5] : [0, 1]} color={beat === 0 ? CAL.f : CAL.g} eje="defectuosas" texto={beat === 0 ? "al menos 2: cuatro sumandos" : "se restan dos: 1 − 0,528 = 0,472"} />;
}

export default function C03Binomial() {
  const [state, setState] = useNotebookState("est3-03", INITIAL, validate);
  const result = state.checked ? checkR3(state.sel) : null;
  return (
    <Leccion
      id="est3-03"
      title="Binomial"
      level={LEVEL}
      dudas={C03_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Cuándo es binomial",
          eyebrow: "contar éxitos",
          figura: (beat) => <PruebasFigure beat={beat} />,
          textos: [
            <Fragment key="a">
              <p>Se repite n veces la misma prueba y se cuenta cuántas veces ocurre algo. Debe cumplirse:</p>
              <p>Cada prueba tiene <strong>dos resultados</strong>, la probabilidad p es <strong>siempre la misma</strong> y las pruebas son <strong>independientes</strong>.</p>
            </Fragment>,
            <Fragment key="b">
              <p>Con p = 0,3, la probabilidad de este orden concreto es un producto:</p>
              <Formula tex={r`0{,}3^2 \cdot 0{,}7^3`} />
            </Fragment>,
            <Fragment key="c">
              <p>Pero dos defectuosas pueden salir en 10 órdenes, todos igual de probables. El número combinatorio los cuenta:</p>
              <Formula tex={r`\binom{5}{2} = \dfrac{5!}{2! \cdot 3!} = 10`} />
            </Fragment>,
          ],
        },
        {
          titulo: "La fórmula y su media",
          eyebrow: "probabilidad de cada valor",
          figura: (beat) => <MasaFigure beat={beat} />,
          textos: [
            <Fragment key="a">
              <p>Órdenes por probabilidad de cada uno:</p>
              <Formula tex={r`P(X = k) = \binom{n}{k} p^k (1 - p)^{n - k}`} />
              <Formula tex={r`10 \cdot 0{,}3^2 \cdot 0{,}7^3 \approx 0{,}309`} />
            </Fragment>,
            <Fragment key="b">
              <p>La media y la desviación no necesitan tabla:</p>
              <Formula tex={r`\mu = np, \qquad \sigma = \sqrt{np(1 - p)}`} />
            </Fragment>,
          ],
        },
        {
          titulo: "Al menos y como mucho",
          eyebrow: "el complementario",
          figura: (beat) => <AlMenosFigure beat={beat} />,
          textos: [
            <p key="a"><strong>Al menos 2</strong> es 2 o más: hay que sumar muchas barras. <strong>Como mucho 2</strong> es 0, 1 o 2.</p>,
            <Fragment key="b">
              <p>Si faltan pocas barras, sale antes restándolas a 1:</p>
              <Formula tex={r`P(X \ge 2) = 1 - P(X \le 1)`} />
              <Note tone="red">Lo contrario de «2 o más» es «0 o 1». El 2 no se resta.</Note>
            </Fragment>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula",
        lead: "El enunciado repite una prueba n veces y pregunta por el número de éxitos.",
        caption: "Escribe siempre la distribución antes de operar: es parte de la respuesta.",
        steps: [
          { tex: r`X \sim B(n;\, p)`, reason: "Di qué cuenta X y justifica: mismas pruebas, independientes y con la misma p." },
          { tex: r`X \ge k \Rightarrow 1 - P(X \le k - 1)`, reason: "Traduce la frase a valores de X. Si faltan pocos, usa el complementario." },
          { tex: r`\binom{n}{k} = \dfrac{n!}{k!\,(n - k)!}`, reason: "Cuenta los órdenes. Con k = 0 vale 1 y con k = 1 vale n." },
          { tex: r`P(X = k) = \binom{n}{k} p^k (1 - p)^{n - k}`, reason: "Calcula cada valor y suma los que hagan falta." },
        ],
      }}
      reto={{
        titulo: "Reto: marca los valores",
        lead: "Se prueban 6 circuitos y cada uno falla con probabilidad 0,4. Marca los valores que cuentan en «fallan más de 1 y como mucho 4».",
        caption: "Pulsa las barras.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <BarrasMasa label="Reto: barras de una binomial de 6 pruebas y probabilidad 0,4" masas={RETO} sel={state.sel} onSel={(sel) => setState({ sel, checked: false })} color={result?.ok ? CAL.ok : CAL.f} eje="fallos" lectura />,
      }}
    />
  );
}
