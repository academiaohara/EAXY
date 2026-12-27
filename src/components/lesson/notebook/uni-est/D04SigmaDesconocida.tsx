"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { Leccion } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { Curva, Rotulo } from "../uni-calc/grafica";
import { CurvaDist } from "./distribucion";
import { normal, tStudent } from "./distribuciones";
import { LEVEL } from "./tema4";
import { D04_DOUBTS } from "./tema4-dudas";

/** Estadística; Tema 4; 4. Intervalo para la media con σ desconocida. */

const r = String.raw;
const Z = normal();
const T5 = tStudent(5);
const T21 = tStudent(21);

function ColasFigure({ beat }: { beat: number }) {
  return (
    <CurvaDist label="La t de Student tiene las colas más altas que la normal" dist={Z} variable="t" desde={-4} hasta={4} color={CAL.f}>
      {(e) => (
        <>
          <Rotulo e={e} x={0.8} y={0.34} size={19} bold anchor="start" color={CAL.f}>normal</Rotulo>
          {beat >= 1 && <Curva e={e} f={T5.f} color={CAL.g} width={3} />}
          {beat >= 1 && <Rotulo e={e} x={1.9} y={0.15} size={19} bold anchor="start" color={CAL.g}>t con 5 g. l.</Rotulo>}
        </>
      )}
    </CurvaDist>
  );
}

function GradosFigure({ beat }: { beat: number }) {
  const b = T21.inv(0.95);
  return (
    <CurvaDist label="El 90 % central de la t con 21 grados de libertad" dist={T21} variable="t" zona={{ tipo: "centro", a: -b, b }}
      texto={beat === 0 ? "n = 22; 90 %" : "21 g. l.; área 0,95"} xMarcas={beat >= 1 ? [{ v: -b, label: "−1,7207" }, { v: b, label: "1,7207" }] : []}>
      {(e) => (
        <>
          <Rotulo e={e} x={-2.7} y={0.08} size={18} bold color={CAL.g}>5 %</Rotulo>
          <Rotulo e={e} x={2.7} y={0.08} size={18} bold color={CAL.g}>5 %</Rotulo>
        </>
      )}
    </CurvaDist>
  );
}

export default function D04SigmaDesconocida() {
  return (
    <Leccion id="est4-04" title="Intervalo para la media con σ desconocida" level={LEVEL} dudas={D04_DOUBTS} onReset={() => {}}
      teoria={[
        {
          titulo: "La t de Student", eyebrow: "colas más altas",
          figura: (beat) => <ColasFigure beat={beat} />,
          textos: [
            <p key="a">Casi nunca se conoce σ. Se sustituye por la cuasidesviación S de la muestra, que también varía.</p>,
            <Fragment key="b">
              <p>Esa duda extra se paga con la <strong>t de Student</strong>: colas más altas y, por tanto, intervalos más anchos.</p>
              <Note>Cuanto mayor es n, más se parece la t a la normal.</Note>
            </Fragment>,
          ],
        },
        {
          titulo: "Elegir el valor", eyebrow: "grados de libertad",
          figura: (beat) => <GradosFigure beat={beat} />,
          textos: [
            <p key="a">Con 22 datos al 90 %, sobra un 10 %: un 5 % en cada cola.</p>,
            <Fragment key="b">
              <p>Los grados de libertad son n − 1 = 21 y el área acumulada, 0,95.</p>
              <Formula tex={r`P(t_{21} < 1{,}7207) = 0{,}95`} />
              <Note tone="red">El enunciado suele dar también valores que no sirven, como el de 22 grados de libertad.</Note>
            </Fragment>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula", lead: "Solo tienes datos de la muestra: media, S y n.", caption: "Antes de empezar, di que la población es normal (o que n es grande).",
        steps: [
          { tex: r`gl = n - 1`, reason: "Grados de libertad." },
          { tex: r`P(t_{n-1} < t) = 1 - \dfrac{\alpha}{2}`, reason: "Elige el dato con esos grados de libertad y esa área." },
          { tex: r`E = t\,\dfrac{S}{\sqrt n}`, reason: "Error con la desviación de la muestra." },
          { tex: r`IC = \left[\bar x - E;\ \bar x + E\right]`, reason: "Escribe el intervalo y qué significa." },
        ],
      }}
    />
  );
}
