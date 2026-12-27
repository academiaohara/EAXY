"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { Leccion } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { Flecha } from "../uni-emp/dibujo";
import { Lienzo, T } from "../uni-myt/dibujo";
import { LEVEL } from "./tema6";
import { F05_DOUBTS } from "./tema6-dudas";

/** Métodos Numéricos; Tema 6; 5. Sistemas y orden superior. */

function Caja({ x, y, w = 110, texto, color = CAL.f, tinte = CAL.fTint }: { x: number; y: number; w?: number; texto: string; color?: string; tinte?: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={46} rx={8} fill={tinte} stroke={color} strokeWidth={2} />
      <T x={x + w / 2} y={y + 29} size={18} bold>{texto}</T>
    </g>
  );
}

function CambioFigure({ beat }: { beat: number }) {
  const filas = [["y", "u₁", "u₁′ = u₂"], ["y′", "u₂", "u₂′ = u₃"], ["y″", "u₃", "u₃′ = y‴"]] as const;
  return (
    <Lienzo label="Cada derivada recibe un nombre nuevo y queda un sistema de primer orden">
      {filas.map(([de, a, ec], k) => {
        const y = 50 + k * 80;
        return (
          <g key={a}>
            <Caja x={24} y={y} w={90} texto={de} />
            <Flecha x1={118} y1={y + 23} x2={168} y2={y + 23} color={CAL.ink} />
            <Caja x={172} y={y} w={90} texto={a} color={CAL.p} tinte={CAL.pTint} />
            {beat >= 1 && <Caja x={300} y={y} w={156} texto={ec} color={k === 2 && beat >= 2 ? CAL.bad : CAL.ok} tinte={k === 2 && beat >= 2 ? CAL.badTint : CAL.okTint} />}
          </g>
        );
      })}
      {beat >= 2 && <T x={378} y={290} size={16} bold color={CAL.bad}>sale de la ecuación</T>}
    </Lienzo>
  );
}

function VectorFigure({ beat }: { beat: number }) {
  const col = (x: number, nombre: string, color: string, tinte: string) => (
    <g>
      <T x={x + 40} y={60} size={20} bold color={color}>{nombre}</T>
      {["x", "y", "z"].map((v, i) => <Caja key={v} x={x} y={76 + i * 54} w={80} texto={v} color={color} tinte={tinte} />)}
    </g>
  );
  return (
    <Lienzo label="El mismo paso, componente a componente y a la vez">
      {col(20, "uₙ", CAL.f, CAL.fTint)}
      {beat >= 1 && (
        <>
          <Flecha x1={104} y1={153} x2={142} y2={153} color={CAL.ink} />
          {col(146, "K₁", CAL.g, CAL.gTint)}
          <Flecha x1={230} y1={153} x2={250} y2={153} color={CAL.ink} />
          {col(254, "K₂", CAL.bad, CAL.badTint)}
        </>
      )}
      {beat >= 2 && (
        <>
          <Flecha x1={338} y1={153} x2={376} y2={153} color={CAL.ink} />
          {col(380, "uₙ₊₁", CAL.p, CAL.pTint)}
        </>
      )}
    </Lienzo>
  );
}

function VariantesFigure({ beat }: { beat: number }) {
  const linea = (y: number, nombre: string, sel: boolean, mitad: boolean) => (
    <g opacity={sel ? 1 : 0.3}>
      <T x={30} y={y - 44} size={19} bold anchor="start">{nombre}</T>
      <line x1={60} y1={y} x2={420} y2={y} stroke={CAL.ink} strokeWidth={2} />
      {([[60, "tₙ"], [420, "tₙ + h"]] as const).map(([x, t]) => (
        <g key={t}>
          <line x1={x} y1={y - 8} x2={x} y2={y + 8} stroke={CAL.ink} strokeWidth={2.5} />
          <T x={x} y={y + 30} size={17}>{t}</T>
        </g>
      ))}
      <circle cx={60} cy={y} r={9} fill={CAL.g} />
      <T x={60} y={y - 16} size={18} bold color={CAL.g}>K₁</T>
      <circle cx={mitad ? 240 : 420} cy={y} r={9} fill={CAL.bad} />
      <T x={mitad ? 240 : 420} y={y - 16} size={18} bold color={CAL.bad}>K₂</T>
      {mitad && <T x={240} y={y + 30} size={17}>tₙ + h/2</T>}
    </g>
  );
  return (
    <Lienzo label="Dónde se calcula la segunda pendiente en cada variante">
      {linea(100, "Punto medio", true, true)}
      {linea(240, "Heun", beat >= 1, false)}
    </Lienzo>
  );
}

export default function F05Sistemas() {
  return (
    <Leccion
      id="num6-05" title="Sistemas y orden superior" level={LEVEL} dudas={F05_DOUBTS} onReset={() => {}}
      teoria={[
        {
          titulo: "Bajar el orden", eyebrow: "cambio de variables",
          textos: [
            <p key="a">Los métodos solo saben avanzar primeras derivadas. A y, y′ e y″ se les pone nombre.</p>,
            <p key="b">Cada nombre deriva en el siguiente.</p>,
            <p key="c">La última ecuación es la original, despejando la derivada más alta. Los datos iniciales son el primer vector.</p>,
          ],
          figura: (beat) => <CambioFigure beat={beat} />,
        },
        {
          titulo: "Un paso con vectores", eyebrow: "todo a la vez",
          textos: [
            <Fragment key="a">
              <p>Un sistema se escribe con un vector:</p>
              <Formula tex={String.raw`u' = F(t, u)`} />
            </Fragment>,
            <p key="b">Cada pendiente es un vector: se calculan <strong>todas</strong> sus componentes antes de mover nada.</p>,
            <p key="c">Después avanzan juntas.</p>,
          ],
          figura: (beat) => <VectorFigure beat={beat} />,
        },
        {
          titulo: "Las dos variantes", eyebrow: "dónde va K₂",
          textos: [
            <Fragment key="a">
              <p>Punto medio:</p>
              <Formula tex={String.raw`K_2 = h F\left( t_n + \dfrac{h}{2}, u_n + \dfrac{K_1}{2} \right)`} />
              <Formula tex={String.raw`u_{n+1} = u_n + K_2`} />
            </Fragment>,
            <Fragment key="b">
              <p>Heun:</p>
              <Formula tex={String.raw`K_2 = h F(t_n + h, u_n + K_1)`} />
              <Formula tex={String.raw`u_{n+1} = u_n + \dfrac{K_1 + K_2}{2}`} />
              <Note tone="red">A los dos se les llama Runge-Kutta de orden 2.</Note>
            </Fragment>,
          ],
          figura: (beat) => <VariantesFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: un sistema",
        lead: "Se conocen la ecuación o el sistema, los datos iniciales y el método.",
        caption: "Para llegar más lejos se repite con el vector nuevo y el tiempo nuevo.",
        steps: [
          { tex: String.raw`u = (y, y', y'')`, reason: "Si la ecuación es de orden superior, primero se pasa a sistema." },
          { tex: String.raw`K_1 = h F(t_n, u_n)`, reason: "Todas las componentes con los valores actuales." },
          { tex: String.raw`K_2 = h F(t_a, u_a)`, reason: "En el tiempo y el punto auxiliares que diga el método." },
          { tex: String.raw`u_{n+1} = u_n + \Delta u`, reason: "Δu es K₂ en el punto medio y la media de K₁ y K₂ en Heun." },
        ],
      }}
    />
  );
}
