"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { CAL, q } from "../uni-calc/dibujo";
import { Leccion } from "../uni-alg/hojas";
import { Lienzo, T } from "../uni-myt/dibujo";
import { ArcoCargado, Elemento, HiloCargado, PuntoCampo, Vector } from "./campo";
import { OYE, polar } from "./capas";
import { LEVEL } from "./tema1";
import { A03_DOUBTS } from "./tema1-dudas";

function ArcoFigure({ beat }: { beat: number }) {
  const O = [240, 250] as const;
  const a = polar(O[0], O[1], 150, 130);
  const b = polar(O[0], O[1], 150, 50);
  const u = q(Math.cos((50 * Math.PI) / 180) * 80);
  const v = q(Math.sin((50 * Math.PI) / 180) * 80);
  return (
    <Lienzo label="Arco cargado: dos trozos simétricos crean campos en O cuyas componentes horizontales se anulan">
      <ArcoCargado cx={O[0]} cy={O[1]} r={150} desde={30} hasta={150} n={7} />
      <line x1={O[0]} y1={O[1]} x2={a[0]} y2={a[1]} stroke={CAL.muted} strokeWidth={1.4} strokeDasharray="5 5" />
      <Elemento x={a[0]} y={a[1]} dx={-18} dy={-12} />
      <Vector x={O[0]} y={O[1]} vx={u} vy={-v} texto="dE" dx={20} dy={4} />
      {beat >= 1 && (
        <>
          <line x1={O[0]} y1={O[1]} x2={b[0]} y2={b[1]} stroke={CAL.muted} strokeWidth={1.4} strokeDasharray="5 5" />
          <Elemento x={b[0]} y={b[1]} dx={20} dy={-12} />
          <Vector x={O[0]} y={O[1]} vx={-u} vy={-v} texto="dE′" dx={-22} dy={4} />
        </>
      )}
      <PuntoCampo x={O[0]} y={O[1]} nombre="O" dx={0} dy={-14} />
      <T x={240} y={50} size={19} color={CAL.muted}>{beat ? "queda solo la vertical" : ""}</T>
    </Lienzo>
  );
}

function PotencialFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Todos los trozos de un arco están a la misma distancia del centro">
      <ArcoCargado cx={240} cy={240} r={150} desde={30} hasta={150} n={7} />
      {(beat ? [45, 90, 135] : [70]).map((ang) => {
        const p = polar(240, 240, 150, ang);
        const t = polar(240, 240, 75, ang);
        return (
          <g key={ang}>
            <line x1={240} y1={240} x2={p[0]} y2={p[1]} stroke={CAL.ink} strokeWidth={1.4} />
            <T x={t[0] + 12} y={t[1]} size={18} bold>R</T>
          </g>
        );
      })}
      <PuntoCampo x={240} y={240} nombre="O" dx={0} dy={28} />
      <T x={240} y={302} size={20} bold color={CAL.f}>{beat ? "V = kQ/R" : ""}</T>
    </Lienzo>
  );
}

function TramoFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Tramo recto radial: cada trozo está a una distancia distinta de O">
      <HiloCargado a={[220, 180]} b={[420, 180]} n={6} />
      <PuntoCampo x={60} y={180} nombre="O" dx={-16} dy={6} />
      <line x1={60} y1={180} x2={220} y2={180} stroke={CAL.muted} strokeWidth={1.4} strokeDasharray="5 5" />
      <Elemento x={320} y={180} />
      <line x1={60} y1={222} x2={320} y2={222} stroke={CAL.p} strokeWidth={1.8} />
      <T x={190} y={246} size={20} bold color={CAL.p}>r</T>
      <T x={220} y={152} size={18} bold>a</T>
      <T x={420} y={152} size={18} bold>b</T>
      {beat >= 1 && <T x={240} y={298} size={20} bold color={CAL.f}>V = kλ ln(b/a)</T>}
      <T x={320} y={96} size={18} color={OYE.mas}>dq = λ dr</T>
    </Lienzo>
  );
}

export default function A03Continuas() {
  return (
    <Leccion
      id="oye1-03"
      title="Hilos, anillos y arcos"
      level={LEVEL}
      dudas={A03_DOUBTS}
      onReset={() => {}}
      teoria={[
        {
          titulo: "Trocear y usar la simetría",
          eyebrow: "campo",
          textos: [
            <Fragment key={0}>
              <p>La carga está repartida: se corta en trozos dq, y cada uno actúa como carga puntual.</p>
              <Formula tex={String.raw`dq = \lambda\,dl \qquad dE = k\,\dfrac{dq}{r^2}`} />
            </Fragment>,
            <Fragment key={1}>
              <p>Cada trozo tiene un simétrico. Antes de integrar, tacha la componente que se anula y suma solo la otra.</p>
              <Formula tex={String.raw`E = \int dE\,\cos\theta`} />
            </Fragment>,
          ],
          figura: (beat) => <ArcoFigure beat={beat} />,
        },
        {
          titulo: "Potencial en el centro",
          eyebrow: "arcos y anillos",
          textos: [
            <p key={0}>En un arco, el centro está a la misma distancia R de todos los trozos.</p>,
            <Fragment key={1}>
              <p>Así que no hay nada que integrar: solo cuenta la carga total.</p>
              <Formula tex={String.raw`V = k\,\dfrac{Q}{R}`} />
              <Note tone="blue">En el eje de un anillo, a distancia x, la distancia común es la raíz de R² + x².</Note>
            </Fragment>,
          ],
          figura: (beat) => <PotencialFigure beat={beat} />,
        },
        {
          titulo: "Tramos rectos hacia el punto",
          eyebrow: "aquí sí se integra",
          textos: [
            <p key={0}>Si el tramo apunta al centro, cada trozo está a una distancia distinta.</p>,
            <Fragment key={1}>
              <Formula tex={String.raw`V = k\int_a^b \dfrac{\lambda\,dr}{r} = k\lambda \ln\dfrac{b}{a}`} />
            </Fragment>,
          ],
          figura: (beat) => <TramoFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: una carga repartida",
        lead: <>Se conoce la forma y la densidad λ (o la carga total). Se pide V o E en un centro o en un eje.</>,
        caption: "La carga total dividida entre la longitud del arco da λ.",
        steps: [
          { tex: String.raw`dq = \lambda\,dl`, reason: "Un trozo de hilo o de arco; en un arco, dl = R dθ." },
          { tex: String.raw`V = k\int \dfrac{dq}{r}`, reason: "El potencial: se suma sin más, pieza a pieza." },
          { tex: String.raw`E_u = k\int \dfrac{dq}{r^2}\cos\theta`, reason: "El campo: solo la componente que sobrevive." },
        ],
      }}
    />
  );
}
