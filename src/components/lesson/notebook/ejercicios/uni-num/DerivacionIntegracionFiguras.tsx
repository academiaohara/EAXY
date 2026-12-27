"use client";

/** Figuras de los ejercicios del Tema 5 de Métodos Numéricos. */
import type { ExerciseFigure } from "../ExerciseSheet";
import { CAL, n } from "../../uni-calc/dibujo";
import { Curva, Grafica, Punto, Recta, Rotulo, Segmento } from "../../uni-calc/grafica";
import { Tabla } from "../../uni-inf/dibujo";
import { Lienzo, T } from "../../uni-myt/dibujo";
import { GraficaAreas } from "../../uni-num/areas";
import { centrada } from "../../uni-num/metodos-5";

export const Y_PEND = [0, 2, 2, 0];
export const X_COS = [0, 0.25, 0.5, 0.75, 1];
export const Y_COS = [1, 0.9689, 0.8776, 0.7317, 0.5403];

const liso = () => ({ fill: CAL.card, color: CAL.ink });
const xy = (x: number, y: number) => ({ x, y });

function Pendientes({ beat }: { beat: number }) {
  const p = Y_PEND.map((y, x) => xy(x, y));
  const cuerda = (e: Parameters<typeof Curva>[0]["e"], i: number, color: string) => <Segmento e={e} a={[p[i - 1]!.x, p[i - 1]!.y]} b={[p[i + 1]!.x, p[i + 1]!.y]} color={color} width={3} />;
  return (
    <Grafica label="Los cuatro datos y las cuerdas centradas" vista={{ xMin: -0.4, xMax: 3.5, yMin: -0.6, yMax: 3 }} xLabel="x" yLabel="y"
      xMarcas={[1, 2, 3].map((v) => ({ v, label: String(v) }))} yMarcas={[{ v: 2, label: "2" }]}>
      {(e) => {
        return (
          <>
            {beat >= 2 && cuerda(e, 1, CAL.g)}
            {beat >= 3 && cuerda(e, 2, CAL.p)}
            {p.map((q) => <Punto key={q.x} e={e} x={q.x} y={q.y} color={CAL.ink} r={6} />)}
            {beat >= 2 && <Rotulo e={e} x={1} y={2.7} size={18} bold anchor="middle" color={CAL.g}>en 1: pendiente 1</Rotulo>}
            {beat >= 3 && <Rotulo e={e} x={2.6} y={2.7} size={18} bold anchor="middle" color={CAL.p}>en 2: pendiente −1</Rotulo>}
          </>
        );
      }}
    </Grafica>
  );
}

function TablaCoseno({ marca, titulo, pie }: { marca: number[]; titulo: string; pie?: string }) {
  return (
    <Lienzo label="Tabla de valores de la función">
      <T x={240} y={34} size={19} bold>{titulo}</T>
      <Tabla x={120} y={54} cols={[{ w: 110, head: "x" }, { w: 130, head: "f(x)" }]} rh={38} size={19} headSize={16}
        filas={X_COS.map((x, i) => [n(x), n(Y_COS[i]!, 4)])} tono={(i) => (marca.includes(i) ? { fill: CAL.gTint, color: CAL.ink } : liso())} />
      {pie && <T x={240} y={300} size={18} bold color={CAL.g}>{pie}</T>}
    </Lienzo>
  );
}
const Coseno: ExerciseFigure = ({ beat }) => <TablaCoseno titulo="Datos; h = 0,25" marca={beat >= 1 ? [1, 2, 3] : []} pie={beat >= 1 ? "centradas en x = 0,5" : undefined} />;
const CosenoArea: ExerciseFigure = ({ beat }) => (
  <TablaCoseno titulo={beat >= 4 ? "Simpson: pesos 1, 4, 2, 4, 1" : beat >= 2 ? "Trapecio: pesos 1, 2, 2, 2, 1" : "Datos en [0, 1]"} marca={beat >= 4 ? [1, 3] : beat >= 2 ? [1, 2, 3] : []}
    pie={beat >= 4 ? "marcados: los que llevan 4" : beat >= 2 ? "marcados: los que llevan 2" : undefined} />
);

const reciproca = (x: number) => 1 / x;
const Reciproca: ExerciseFigure = ({ beat }) => (
  <GraficaAreas label="La función 1 partido por x entre 1 y 2" f={reciproca} vista={{ xMin: 0.8, xMax: 2.25, yMin: 0, yMax: 1.3 }} a={1} b={2} n={2} desde={0.85}
    modo={beat >= 3 ? "simpson" : beat >= 2 ? "trapecio" : undefined} xMarcas={[{ v: 1, label: "1" }, { v: 1.5, label: "1,5" }, { v: 2, label: "2" }]}
    yMarcas={[{ v: 0.5, label: "0,5" }, { v: 1, label: "1" }]}>
    {(e) => <Rotulo e={e} x={1.6} y={1.1} size={20} bold anchor="middle" color={beat >= 2 ? CAL.g : CAL.f}>{beat >= 3 ? "Simpson simple" : beat >= 2 ? "dos trapecios" : "y = 1/x"}</Rotulo>}
  </GraficaAreas>
);

const subida = (x: number) => 0.5 + 0.35 * (x - 0.4) ** 2;
const Izquierdo: ExerciseFigure = ({ beat }) => (
  <GraficaAreas label="Regla del extremo izquierdo compuesta" f={subida} vista={{ xMin: -0.2, xMax: 3.8, yMin: 0, yMax: 4.2 }} a={0.4} b={3.4} n={beat >= 1 ? 4 : 1} modo="izquierdo"
    xMarcas={beat >= 1 ? [0, 1, 2, 3, 4].map((i) => ({ v: 0.4 + i * 0.75, label: `x${"₀₁₂₃₄"[i]}` })) : [{ v: 0.4, label: "a" }, { v: 3.4, label: "b" }]}>
    {(e) => <Rotulo e={e} x={1.7} y={3.8} size={20} bold anchor="middle" color={CAL.g}>{beat >= 1 ? "un rectángulo por trozo" : "regla simple"}</Rotulo>}
  </GraficaAreas>
);

const sinc = (x: number) => (Math.abs(x) < 1e-9 ? 1 : Math.sin(x) / x);
const Seno: ExerciseFigure = ({ beat }) => (
  <GraficaAreas label="Seno de x partido por x entre 0 y 2 pi" f={sinc} vista={{ xMin: -0.4, xMax: 6.9, yMin: -0.4, yMax: 1.35 }} a={0} b={2 * Math.PI} n={4} desde={0} hasta={2 * Math.PI}
    modo={beat >= 4 ? "simpson" : beat >= 2 ? "medio" : undefined}
    xMarcas={[1, 2, 3, 4].map((i) => ({ v: (i * Math.PI) / 2, label: ["π/2", "π", "3π/2", "2π"][i - 1]! }))} yMarcas={[{ v: 1, label: "1" }]}>
    {(e) => <Rotulo e={e} x={3.9} y={1.15} size={20} bold anchor="middle" color={beat >= 2 ? CAL.g : CAL.f}>{beat >= 4 ? "Simpson; n = 4" : beat >= 2 ? "punto medio; n = 4" : "y = sen x / x"}</Rotulo>}
  </GraficaAreas>
);

const g2 = (x: number) => Math.exp(-x) * (x * x - 4 * x + 3);
const Segunda: ExerciseFigure = ({ beat }) => (
  <Grafica label="La segunda derivada de g en el intervalo de menos 1 a 1" vista={{ xMin: -1.3, xMax: 1.35, yMin: -2, yMax: 26 }} xLabel="x" yLabel="g″"
    xMarcas={[{ v: -1, label: "−1" }, { v: 1, label: "1" }]} yMarcas={beat >= 2 ? [{ v: 21.75, label: "8e" }] : []}>
    {(e) => (
      <>
        <Curva e={e} f={g2} width={3} from={-1} to={1} />
        {beat >= 2 && <Punto e={e} x={-1} y={g2(-1)} color={CAL.bad} r={7} />}
        <Rotulo e={e} x={0.45} y={18} size={18} bold anchor="middle" color={beat >= 2 ? CAL.bad : CAL.f}>{beat >= 2 ? "máximo en x = −1" : "g″(x); decrece"}</Rotulo>
      </>
    )}
  </Grafica>
);

const cuarta = (x: number) => 1 + x ** 4;
const Cuarta: ExerciseFigure = ({ beat }) => (
  <GraficaAreas label="Uno más x a la cuarta entre 1 y 4" f={cuarta} vista={{ xMin: 0.5, xMax: 4.4, yMin: 0, yMax: 290 }} a={1} b={4} n={4} desde={1} hasta={4}
    modo={beat >= 3 ? "simpson" : undefined} xMarcas={[0, 1, 2, 3, 4].map((i) => ({ v: 1 + 0.75 * i, label: n(1 + 0.75 * i) }))} yMarcas={[{ v: 100, label: "100" }, { v: 200, label: "200" }]}>
    {(e) => <Rotulo e={e} x={2.2} y={250} size={20} bold anchor="middle" color={beat >= 3 ? CAL.g : CAL.f}>{beat >= 3 ? "Simpson; 5 nodos" : "y = 1 + x⁴"}</Rotulo>}
  </GraficaAreas>
);
const GaussCuarta: ExerciseFigure = ({ beat }) => (
  <GraficaAreas label="Gauss de dos nodos para uno más x a la cuarta" f={cuarta} vista={{ xMin: 0.5, xMax: 4.4, yMin: -90, yMax: 290 }} a={1} b={4} desde={1} hasta={4}
    modo={beat >= 4 ? "gauss" : undefined} xMarcas={[{ v: 1, label: "1" }, { v: 4, label: "4" }]} yMarcas={[{ v: 100, label: "100" }, { v: 200, label: "200" }]}>
    {(e) => (
      <>
        {beat >= 2 && beat < 4 && [1.634, 3.366].map((x) => <Punto key={x} e={e} x={x} y={cuarta(x)} color={CAL.g} r={6} />)}
        <Rotulo e={e} x={2.2} y={250} size={20} bold anchor="middle" color={beat >= 2 ? CAL.g : CAL.f}>{beat >= 2 ? "nodos 1,634 y 3,366" : "y = 1 + x⁴"}</Rotulo>
      </>
    )}
  </GraficaAreas>
);

const Cotes: ExerciseFigure = ({ beat }) => {
  const x = (t: number) => 240 + t * 180;
  return (
    <Lienzo label="Cuatro nodos equiespaciados en el intervalo de menos 1 a 1">
      <T x={240} y={50} size={19} bold>Cuatro nodos equiespaciados</T>
      <line x1={40} y1={170} x2={440} y2={170} stroke={CAL.axis} strokeWidth={2} />
      {[-1, -1 / 3, 1 / 3, 1].map((t, i) => (
        <g key={i}>
          <circle cx={x(t)} cy={170} r={7} fill={CAL.f} />
          <T x={x(t)} y={206} size={18}>{["−1", "−1/3", "1/3", "1"][i]!}</T>
          <T x={x(t)} y={138} size={20} bold color={CAL.g}>{beat >= 3 ? ["1/4", "3/4", "3/4", "1/4"][i]! : ["ω_1", "ω_2", "ω_3", "ω_4"][i]!}</T>
        </g>
      ))}
    </Lienzo>
  );
};

const peso = (x: number) => Math.exp(-x) * (1 + x * x);
const Peso: ExerciseFigure = ({ beat }) => (
  <Grafica label="El integrando y los dos nodos simétricos" vista={{ xMin: -1.35, xMax: 1.35, yMin: -0.6, yMax: 6.2 }} xLabel="x" yLabel="y"
    xMarcas={[{ v: -1, label: "−1" }, { v: 1, label: "1" }]} yMarcas={[{ v: 1, label: "1" }, { v: 5, label: "5" }]}>
    {(e) => (
      <>
        <Curva e={e} f={peso} width={3} from={-1} to={1} />
        {beat >= 3 && [-0.632456, 0.632456].map((x) => (
          <g key={x}>
            <Segmento e={e} a={[x, 0]} b={[x, peso(x)]} color={CAL.g} dashed />
            <Punto e={e} x={x} y={peso(x)} color={CAL.g} r={6} />
          </g>
        ))}
        <Rotulo e={e} x={0.65} y={4} size={20} bold anchor="middle" color={CAL.f}>g(x)</Rotulo>
      </>
    )}
  </Grafica>
);

const parabola = (x: number) => x * x;
const Triple: ExerciseFigure = ({ beat }) => (
  <Grafica label="x al cuadrado entre 0 y 3 con los nodos llevados" vista={{ xMin: -0.4, xMax: 3.4, yMin: -1, yMax: 10.5 }} xLabel="x" yLabel="y"
    xMarcas={[1, 2, 3].map((v) => ({ v, label: String(v) }))} yMarcas={[{ v: 4, label: "4" }, { v: 9, label: "9" }]}>
    {(e) => (
      <>
        <Curva e={e} f={parabola} width={3} from={0} to={3} />
        {beat >= 3 && [1, 2].map((x) => (
          <g key={x}>
            <Segmento e={e} a={[x, 0]} b={[x, x * x]} color={CAL.g} dashed />
            <Punto e={e} x={x} y={x * x} color={CAL.g} r={6} />
          </g>
        ))}
        <Rotulo e={e} x={1.2} y={9} size={20} bold anchor="middle" color={beat >= 3 ? CAL.g : CAL.f}>{beat >= 3 ? "nodos en 1 y 2" : "y = x²"}</Rotulo>
      </>
    )}
  </Grafica>
);

const curvaTres = (x: number) => 0.6 + 0.5 * x + 0.25 * x * x;
const Atras: ExerciseFigure = ({ beat }) => (
  <Grafica label="Tres puntos a la izquierda de c y la pendiente en c" vista={{ xMin: 0, xMax: 3.8, yMin: 0, yMax: 5 }} xLabel="x" yLabel="f" yMarcas={[]}
    xMarcas={[{ v: 1, label: "c − 2h" }, { v: 2, label: "c − h" }, { v: 3, label: "c" }]}>
    {(e) => (
      <>
        <Curva e={e} f={curvaTres} width={3} />
        {beat >= 3 && <Recta e={e} x0={3} y0={curvaTres(3)} m={centrada(curvaTres, 3, 0.001)} color={CAL.ok} />}
        {[1, 2, 3].map((x) => <Punto key={x} e={e} x={x} y={curvaTres(x)} color={CAL.ink} r={6} />)}
        {beat >= 3 && <Rotulo e={e} x={1.2} y={4.4} size={18} bold anchor="middle" color={CAL.ok}>f′(c)</Rotulo>}
      </>
    )}
  </Grafica>
);

export const FIGURAS: Record<string, ExerciseFigure> = {
  "Pendientes en una tabla corta": Pendientes,
  "Dos derivadas del coseno tabulado": Coseno,
  "Fórmula hacia atrás con tres puntos": Atras,
  "Área de 1/x con dos reglas": Reciproca,
  "Extremo izquierdo compuesto": Izquierdo,
  "Área con los datos del coseno": CosenoArea,
  "Punto medio y Simpson para sen x / x": Seno,
  "Intervalos para una exponencial": Segunda,
  "Simpson con cinco nodos y n mínimo": Cuarta,
  "Newton-Cotes de cuatro nodos": Cotes,
  "Cuadratura con peso 1 + x²": Peso,
  "Pesos en [0, 1] y salto a [0, 3]": Triple,
  "Gauss con dos nodos en [1, 4]": GaussCuarta,
};
