"use client";

import { Formula, Note } from "../primitives";
import { Leccion } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL } from "../uni-calc/dibujo";
import { T } from "../uni-inf/dibujo";
import { Bloque, Cable } from "../uni-inf/hardware";
import { CurvaDist } from "./distribucion";
import { tStudent } from "./distribuciones";
import { LEVEL } from "./tema6";
import { F05_DOUBTS } from "./tema6-dudas";
import { PvsAlfa } from "./tema6-piezas";

const T4 = tStudent(4);

function TFigure({ beat }: { beat: number }) {
  return (
    <CurvaDist label="t de Student con 4 grados de libertad y las dos colas" dist={T4} variable="T" lectura={false} desde={-7} hasta={7}
      zona={beat >= 1 ? { tipo: "colas", a: -5.66, b: 5.66 } : undefined} texto={beat >= 1 ? "p-valor ≈ 0,0048" : "r = 0,943; n = 6"} />
  );
}

function PFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Decisión comparando el p-valor con alfa">
      <PvsAlfa p={beat >= 1 ? 0.23 : 0.0048} texto={beat >= 1 ? "p = 0,23" : "p = 0,0048"}
        decide={beat >= 1 ? "no hay evidencia de relación lineal" : "hay relación lineal"} />
    </Hoja>
  );
}

function CausaFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Dos variables correlacionadas pueden depender de una tercera">
      <Bloque x={40} y={180} w={150} h={60} n="Helados" size={17} />
      <Bloque x={290} y={180} w={150} h={60} n="Ahogados" size={17} />
      <Cable x1={190} y1={210} x2={290} y2={210} />
      <T x={240} y={266} size={17} bold>correlacionados</T>
      {beat >= 1 && (
        <>
          <Bloque x={165} y={40} w={150} h={60} n="Calor" size={17} />
          <Cable x1={200} y1={100} x2={115} y2={180} />
          <Cable x1={280} y1={100} x2={365} y2={180} />
          <T x={240} y={305} size={17} color={CAL.p} bold>la causa común es el calor</T>
        </>
      )}
    </Hoja>
  );
}

export default function F05Pearson() {
  return (
    <Leccion id="est6-05" title="El test de correlación de Pearson" level={LEVEL} dudas={F05_DOUBTS} onReset={() => {}}
      teoria={[
        {
          titulo: "¿Es solo de la muestra?", eyebrow: "hipótesis sobre ρ",
          figura: (beat) => <TFigure beat={beat} />,
          textos: [
            <div key="a">
              <p>Un r distinto de 0 puede salir por azar. Se contrasta la correlación de la población, ρ.</p>
              <Formula tex={String.raw`H_0: \rho = 0; \quad H_1: \rho \ne 0`} />
            </div>,
            <p key="b">El estadístico usa r y el número de datos, y se compara con una t a dos colas. En la muestra de seis puntos sale t ≈ 5,66.</p>,
          ],
        },
        {
          titulo: "Leer el p-valor", eyebrow: "la conclusión",
          figura: (beat) => <PFigure beat={beat} />,
          textos: [
            <p key="a">Con p menor que α se rechaza H₀: <strong>hay relación lineal</strong>, así que las variables no son independientes.</p>,
            <div key="b">
              <p>Con p mayor que α no se rechaza: no hay evidencia de relación lineal. Con pocos datos puede pasar aun con r grande.</p>
              <Note>Requisito: las dos variables, normales (en rigor, normal bivariante).</Note>
            </div>,
          ],
        },
        {
          titulo: "Correlación no es causa", eyebrow: "lo que no se puede decir",
          figura: (beat) => <CausaFigure beat={beat} />,
          textos: [
            <p key="a">Dos variables pueden ir juntas sin que una provoque la otra.</p>,
            <div key="b">
              <p>A menudo hay una tercera detrás de las dos. Del test sale relación, nunca causalidad.</p>
              <Note tone="red">La respuesta correcta es «no se puede asegurar que haya causa», no «no hay causa».</Note>
            </div>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se decide", eyebrow: "Cómo se decide; criterio y proceso",
        lead: "Casi siempre se da el p-valor y se pide todo lo demás.", caption: "Nombra el test: correlación de Pearson.",
        steps: [
          { tex: String.raw`H_0: \rho = 0; \ H_1: \rho \ne 0`, reason: "Planteamos sobre la población y comprobamos que las dos son normales." },
          { tex: String.raw`t = \dfrac{r \sqrt{n - 2}}{\sqrt{1 - r^2}}; \quad gl = n - 2`, reason: "Es el estadístico que usa el programa." },
          { tex: String.raw`p < \alpha \Rightarrow \text{se rechaza } H_0`, reason: "Decidimos y lo escribimos con las variables del problema." },
        ],
      }}
    />
  );
}
