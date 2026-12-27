"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { Leccion } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { Lienzo, T } from "../uni-myt/dibujo";
import { LEVEL } from "./tema2";
import { B01_DOUBTS } from "./tema2-dudas";

/** Química; Tema 2; 1. Partículas, orbitales y números cuánticos. */
function Simbolo({ beat }: { beat: number }) {
  return (
    <Lienzo label="Átomo X con número másico 50, número atómico 24 y carga 2 más">
      <T x={235} y={150} size={96} bold>X</T>
      <T x={170} y={90} size={34} bold anchor="end" color={CAL.f}>50</T>
      <T x={170} y={158} size={34} bold anchor="end" color={CAL.ok}>24</T>
      <T x={300} y={90} size={34} bold anchor="start" color={CAL.bad}>2+</T>
      <T x={24} y={215} size={20} anchor="start" color={CAL.ok}>protones = Z = 24</T>
      {beat >= 1 && <T x={24} y={252} size={20} anchor="start" color={CAL.f}>neutrones = A − Z = 50 − 24 = 26</T>}
      {beat >= 2 && <T x={24} y={289} size={20} anchor="start" color={CAL.bad}>electrones = Z − carga = 24 − 2 = 22</T>}
    </Lienzo>
  );
}

const FILAS = [["n = 1", "1s"], ["n = 2", "2s", "2p"], ["n = 3", "3s", "3p", "3d"]];
function Subcapas({ beat }: { beat: number }) {
  return (
    <Lienzo label="Subcapas que existen en las tres primeras capas">
      {beat >= 1 && ["l = 0", "l = 1", "l = 2"].map((t, i) => <T key={t} x={170 + i * 100} y={50} size={18} color={CAL.muted}>{t}</T>)}
      {FILAS.map((f, k) => (
        <g key={f[0]}>
          <T x={60} y={108 + k * 70} size={20} bold>{f[0]!}</T>
          {f.slice(1).map((s, i) => (
            <g key={s}>
              <rect x={130 + i * 100} y={78 + k * 70} width={80} height={46} rx={6} fill={CAL.fTint} stroke={CAL.f} strokeWidth={2} />
              <T x={170 + i * 100} y={108 + k * 70} size={22} bold>{s}</T>
            </g>
          ))}
        </g>
      ))}
      {beat >= 2 && <T x={320} y={120} size={18} bold color={CAL.bad}>no existe 1p (l &lt; n)</T>}
    </Lienzo>
  );
}

const CAJAS = [["s", 1, 2], ["p", 3, 6], ["d", 5, 10]] as const;
function Orbitales({ beat }: { beat: number }) {
  return (
    <Lienzo label="Orbitales de las subcapas s, p y d">
      {CAJAS.map(([s, n, e], k) => (
        <g key={s}>
          <T x={60} y={82 + k * 90} size={26} bold>{s}</T>
          {Array.from({ length: n }, (_, i) => (
            <g key={i}>
              <rect x={100 + i * 50} y={52 + k * 90} width={44} height={44} rx={5} fill={CAL.card} stroke={CAL.ink} strokeWidth={1.6} />
              {beat >= 1 && <T x={122 + i * 50} y={82 + k * 90} size={20} color={CAL.p}>↑↓</T>}
            </g>
          ))}
          {beat >= 1 && <T x={420} y={82 + k * 90} size={20} bold color={CAL.p}>{`${e} e⁻`}</T>}
        </g>
      ))}
    </Lienzo>
  );
}

export default function B01Numeros() {
  return (
    <Leccion
      id="qca2-01"
      title="Partículas, orbitales y números cuánticos"
      level={LEVEL}
      dudas={B01_DOUBTS}
      onReset={() => {}}
      teoria={[
        {
          titulo: "Leer el símbolo",
          eyebrow: "Z, A y carga",
          textos: [
            <p key="a">El número de abajo es <strong>Z</strong>: los protones. Define el elemento.</p>,
            <p key="b">El de arriba es <strong>A</strong>: protones más neutrones.</p>,
            <p key="c">La carga dice cuántos electrones faltan (positiva) o sobran (negativa).</p>,
          ],
          figura: (beat) => <Simbolo beat={beat} />,
        },
        {
          titulo: "Qué subcapas existen",
          eyebrow: "números n y l",
          textos: [
            <p key="a">El número <strong>n</strong> es la capa: 1, 2, 3…</p>,
            <p key="b">El número <strong>l</strong> es la forma del orbital: s (0), p (1), d (2).</p>,
            <p key="c">l va de 0 a n − 1. Por eso no existen 1p ni 2d.</p>,
          ],
          figura: (beat) => <Subcapas beat={beat} />,
        },
        {
          titulo: "Cuántos orbitales",
          eyebrow: "número m",
          textos: [
            <Fragment key="a">
              <p>El número <strong>m</strong> va de −l a +l: hay un orbital por cada valor.</p>
              <Formula tex={String.raw`\text{orbitales} = 2l+1`} />
            </Fragment>,
            <Fragment key="b">
              <p>En cada orbital caben dos electrones.</p>
              <Note tone="red">5p tiene 3 orbitales, no 5. El 5 es la capa.</Note>
            </Fragment>,
          ],
          figura: (beat) => <Orbitales beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se decide: ¿existe (n, l, m)?",
        eyebrow: "Cómo se decide; criterio y proceso",
        lead: "Se comprueban las condiciones en orden.",
        caption: "Si falla una, ese estado no existe.",
        steps: [
          { tex: String.raw`n \ge 1`, reason: "La capa es un entero positivo." },
          { tex: String.raw`0 \le l \le n-1`, reason: "La subcapa depende de la capa." },
          { tex: String.raw`-l \le m \le l`, reason: "Cada valor de m es un orbital." },
          { tex: String.raw`n + l`, reason: "A menor suma, menor energía; si empatan, gana la n menor." },
        ],
      }}
    />
  );
}
