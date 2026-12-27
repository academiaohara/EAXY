"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { Leccion } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { Lienzo, T } from "../uni-myt/dibujo";
import { LEVEL } from "./tema1";
import { A02_DOUBTS } from "./tema1-dudas";
import { Caja, Eje, Marca, Tramo, escala } from "./tema1-piezas";

/** Métodos Numéricos; Tema 1; 2. Error de una operación. */

function Suma({ beat }: { beat: number }) {
  const filas = [
    { y: 62, n: "A: a ± δ_a", w: 60 },
    { y: 142, n: "B: b ± δ_b", w: 36 },
  ];
  return (
    <Lienzo label="Al sumar dos datos, las holguras de los dos se suman">
      {filas.map((f) => (
        <g key={f.n}>
          <T x={24} y={f.y + 6} size={18} anchor="start" bold>{f.n}</T>
          <Tramo x0={300 - f.w} x1={300 + f.w} y={f.y} color={CAL.f} abierto={false} />
          <Marca x={300} y={f.y} />
        </g>
      ))}
      {beat >= 1 && (
        <>
          <path d="M 24 196 H 456" stroke={CAL.cardBorder} strokeWidth={1.6} />
          <T x={24} y={248} size={18} anchor="start" bold color={CAL.p}>A + B</T>
          <Tramo x0={204} x1={396} y={242} abierto={false} />
          <Marca x={300} y={242} />
          <T x={300} y={294} size={19} bold color={CAL.p}>holgura: δ_a + δ_b</T>
        </>
      )}
    </Lienzo>
  );
}

function Producto({ beat }: { beat: number }) {
  return (
    <Lienzo label="El producto es un área: al crecer los lados aparecen dos franjas y una esquina">
      <rect x={90} y={90} width={260} height={160} fill={CAL.fTint} stroke={CAL.f} strokeWidth={2} />
      <T x={220} y={178} size={24} bold color={CAL.f}>a · b</T>
      <T x={220} y={276} size={20} bold>a</T>
      <T x={70} y={178} size={20} bold>b</T>
      {beat >= 1 && (
        <>
          <rect x={90} y={52} width={260} height={38} fill={CAL.gTint} stroke={CAL.g} strokeWidth={1.8} />
          <rect x={350} y={90} width={44} height={160} fill={CAL.gTint} stroke={CAL.g} strokeWidth={1.8} />
          <rect x={350} y={52} width={44} height={38} fill={CAL.badTint} stroke={CAL.bad} strokeWidth={1.8} />
          <T x={220} y={78} size={19} bold color={CAL.g}>a · δ_b</T>
          <T x={372} y={276} size={19} bold color={CAL.g}>δ_a</T>
          <T x={70} y={78} size={19} bold color={CAL.g}>δ_b</T>
          <T x={402} y={176} size={19} bold anchor="start" color={CAL.g}>b · δ_a</T>
          <T x={402} y={76} size={17} anchor="start" color={CAL.bad}>δ_a·δ_b</T>
        </>
      )}
      <T x={240} y={308} size={18} bold color={CAL.p}>{beat >= 1 ? "el error es lo que sobresale" : "el producto es el área"}</T>
    </Lienzo>
  );
}

function Cociente({ beat }: { beat: number }) {
  const x = escala(0.98, 1.22);
  return (
    <Lienzo label="El cociente de 1,2 entre 1,1 puede ir de 1 a 25 partido por 21, y no queda centrado">
      <Caja x={24} y={24} w={204} texto="A ∈ [1,15; 1,25)" size={18} />
      <Caja x={252} y={24} w={204} texto="B ∈ [1,05; 1,15)" size={18} />
      {beat >= 1 && (
        <>
          <Caja x={24} y={88} w={204} texto="mín: 1,15 / 1,15" color={CAL.g} size={18} />
          <Caja x={252} y={88} w={204} texto="máx: 1,25 / 1,05" color={CAL.ok} size={18} />
        </>
      )}
      <Eje y={220} x={x} marcas={[{ v: 1, label: "1" }, { v: 12 / 11, label: "12/11" }, { v: 25 / 21, label: "25/21" }]} />
      <Marca x={x(12 / 11)} y={220} color={CAL.f} />
      {beat >= 1 && <Tramo x0={x(1)} x1={x(25 / 21)} y={220} />}
      {beat >= 1 && <Marca x={x(12 / 11)} y={220} color={CAL.f} />}
      {beat >= 2 && (
        <>
          <T x={x(1.045)} y={196} size={17} bold color={CAL.g}>1/11</T>
          <T x={x(1.14)} y={196} size={18} bold color={CAL.bad}>23/231</T>
          <T x={240} y={296} size={19} bold color={CAL.bad}>el lado derecho es el más largo: esa es la cota</T>
        </>
      )}
    </Lienzo>
  );
}

export default function A02Operaciones() {
  return (
    <Leccion
      id="num1-02"
      title="Error de una operación"
      level={LEVEL}
      dudas={A02_DOUBTS}
      onReset={() => {}}
      teoria={[
        {
          titulo: "Suma y resta: se suman las cotas",
          eyebrow: "cada dato es un intervalo",
          figura: (beat) => <Suma beat={beat} />,
          textos: [
            <p key="a">Cada dato aproximado es un intervalo: el valor exacto A está a lo sumo a δ<sub>a</sub> de a, y B a δ<sub>b</sub> de b.</p>,
            <Fragment key="b">
              <p>En el peor caso los dos fallos empujan hacia el mismo lado, así que las holguras <strong>se suman</strong>, también al restar.</p>
              <Formula tex={String.raw`|(A \pm B) - (a \pm b)| \le \delta_a + \delta_b`} />
            </Fragment>,
          ],
        },
        {
          titulo: "Producto: se suman los relativos",
          eyebrow: "el producto como área",
          figura: (beat) => <Producto beat={beat} />,
          textos: [
            <p key="a">El producto de dos datos positivos es el área de un rectángulo de lados a y b.</p>,
            <Fragment key="b">
              <p>Si los lados crecen en δ<sub>a</sub> y δ<sub>b</sub>, sobresalen dos franjas y una esquina diminuta.</p>
              <Formula tex={String.raw`|AB - ab| \le a\,\delta_b + b\,\delta_a + \delta_a \delta_b`} />
              <Note>Despreciando la esquina, el error relativo del producto es, como mucho, la suma de los relativos de los factores.</Note>
            </Fragment>,
          ],
        },
        {
          titulo: "Cociente: mira los dos extremos",
          eyebrow: "el peor caso",
          figura: (beat) => <Cociente beat={beat} />,
          textos: [
            <p key="a">Con datos positivos, A/B se hace grande si A es grande y B pequeño. Ejemplo: a = 1,2 y b = 1,1 redondeados.</p>,
            <p key="b">Se calculan el menor y el mayor cociente posibles.</p>,
            <Fragment key="c">
              <p>El valor a/b <strong>no queda en el centro</strong>. La cota es la mayor de las dos distancias.</p>
              <Formula tex={String.raw`e \le \max\left\{\dfrac{a}{b} - m,\; M - \dfrac{a}{b}\right\}`} />
            </Fragment>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: cota de un cociente",
        lead: "Datos positivos a y b obtenidos por redondeo. Cada uno es un intervalo de semiancho δ. Piden las cotas del error de a/b.",
        caption: "En el relativo se divide entre el menor valor posible del cociente, m, no entre a/b.",
        steps: [
          { tex: String.raw`m = \dfrac{a - \delta_a}{b + \delta_b}; \quad M = \dfrac{a + \delta_a}{b - \delta_b}`, reason: "Menor: numerador pequeño y denominador grande. Mayor: al revés." },
          { tex: String.raw`e \le \max\left\{\dfrac{a}{b} - m,\; M - \dfrac{a}{b}\right\}`, reason: "El peor de los dos lados." },
          { tex: String.raw`e_r = \dfrac{e}{|A/B|} \le \dfrac{e}{m}`, reason: "El denominador más pequeño da una cota segura." },
        ],
      }}
    />
  );
}
