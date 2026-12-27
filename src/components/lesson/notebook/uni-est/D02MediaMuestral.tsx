"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { Leccion, Tx } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL } from "../uni-calc/dibujo";
import { Curva, Rotulo } from "../uni-calc/grafica";
import { CurvaDist } from "./distribucion";
import { normal } from "./distribuciones";
import { LEVEL } from "./tema4";
import { Caja } from "./tema4-piezas";
import { D02_DOUBTS } from "./tema4-dudas";

/** Estadística; Tema 4; 2. La media muestral y su distribución. */

const r = String.raw;
const UNO = normal(50, 8);
const CUATRO = normal(50, 4);
const DIECISEIS = normal(50, 2);
const MARCAS = [34, 42, 50, 58, 66].map((v) => ({ v, label: String(v) }));

function MediasFigure({ beat }: { beat: number }) {
  return (
    <CurvaDist label="La distribución de la media se estrecha al crecer la muestra" dist={DIECISEIS} variable="x" desde={28} hasta={72} xMarcas={MARCAS} color={beat >= 2 ? CAL.ok : "transparent"}>
      {(e) => (
        <>
          <Curva e={e} f={UNO.f} color={CAL.f} width={3} />
          <Rotulo e={e} x={60} y={0.04} size={19} bold anchor="start" color={CAL.f}>un dato; σ = 8</Rotulo>
          {beat >= 1 && <Curva e={e} f={CUATRO.f} color={CAL.g} width={3} />}
          {beat >= 1 && <Rotulo e={e} x={55} y={0.085} size={19} bold anchor="start" color={CAL.g}>media de 4; σ = 4</Rotulo>}
          {beat >= 2 && <Rotulo e={e} x={52.6} y={0.18} size={19} bold anchor="start" color={CAL.ok}>media de 16; σ = 2</Rotulo>}
        </>
      )}
    </CurvaDist>
  );
}

function ElegirFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Si se conoce la desviación de la población se usa la normal; si no, la t de Student">
      <Caja x={130} y={20} w={220} h={62} titulo="¿Se conoce σ?" color={CAL.ink} fill="#fffef7" />
      <path d="M 180 82 L 122 150" stroke={CAL.f} strokeWidth={2.6} />
      <Tx x={124} y={110} size={18} bold anchor="end" color={CAL.f}>sí</Tx>
      <Caja x={22} y={150} w={200} h={72} titulo="normal Z" sub="con σ" />
      {beat >= 1 && (
        <g>
          <path d="M 300 82 L 358 150" stroke={CAL.g} strokeWidth={2.6} />
          <Tx x={356} y={110} size={18} bold anchor="start" color={CAL.g}>no</Tx>
          <Caja x={258} y={150} w={200} h={72} titulo="t de Student" sub="con S; n − 1 g. l." color={CAL.g} fill={CAL.gTint} />
          <Tx x={240} y={272} size={18} anchor="middle" color={CAL.muted}>población normal, o muestra grande</Tx>
        </g>
      )}
    </Hoja>
  );
}

export default function D02MediaMuestral() {
  return (
    <Leccion id="est4-02" title="La media muestral y su distribución" level={LEVEL} dudas={D02_DOUBTS} onReset={() => {}}
      teoria={[
        {
          titulo: "Promediar estrecha la curva", eyebrow: "error típico",
          figura: (beat) => <MediasFigure beat={beat} />,
          textos: [
            <p key="a">Un dato suelto de una población N(50; 8) puede caer bastante lejos de 50.</p>,
            <Fragment key="b">
              <p>La media de 4 datos cambia menos: su desviación se divide entre la raíz de n.</p>
              <Formula tex={r`\bar X \sim N\left(\mu;\ \dfrac{\sigma}{\sqrt n}\right)`} />
            </Fragment>,
            <Fragment key="c">
              <p>Con 16 datos, la mitad otra vez. El cociente σ/√n se llama <strong>error típico</strong> de la media.</p>
              <Note>Para reducirlo a la mitad hace falta cuatro veces más muestra.</Note>
            </Fragment>,
          ],
        },
        {
          titulo: "¿Z o t?", eyebrow: "qué tabla usar",
          figura: (beat) => <ElegirFigure beat={beat} />,
          textos: [
            <Fragment key="a">
              <p>Si el enunciado da la desviación <strong>de la población</strong>, la media se tipifica con la normal.</p>
              <Formula tex={r`Z = \dfrac{\bar X - \mu}{\sigma / \sqrt n}`} />
            </Fragment>,
            <Fragment key="b">
              <p>Si solo hay la cuasidesviación S <strong>de la muestra</strong>, se usa la t de Student.</p>
              <Formula tex={r`T = \dfrac{\bar X - \mu}{S / \sqrt n} \sim t_{n-1}`} />
              <Note tone="red">Con población no normal hace falta una muestra grande (n ≥ 30).</Note>
            </Fragment>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula", lead: "Piden la probabilidad de que la media de una muestra caiga en un tramo.", caption: "El fallo típico es tipificar con σ en vez de con σ/√n.",
        steps: [
          { tex: r`\sigma_{\bar X} = \dfrac{\sigma}{\sqrt n}`, reason: "Calcula la desviación de la media." },
          { tex: r`z = \dfrac{\bar x - \mu}{\sigma / \sqrt n}`, reason: "Tipifica con esa desviación." },
          { tex: r`P(-z \le Z \le z) = 2\,P(Z \le z) - 1`, reason: "Si piden quedar cerca de μ, es la zona central." },
        ],
      }}
    />
  );
}
