"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { Reto, asaLinea, useRetoAsas } from "./acotado";
import { coma } from "./acotado-geo";
import { Diedrico } from "./diedrico";
import { linea, punto, texto } from "./diedrico-geo";
import { LeccionLamina } from "./hojas";
import { A1R, B1R, L1_DATOS, L1_PASOS, L1_VOL, LEVEL, RETO1, checkR1 } from "./tema3";
import { C01_DOUBTS } from "./tema3-dudas";

const ASAS = [asaLinea("Punto P", A1R, B1R, RETO1.paso, RETO1.inicial, (s) => `a ${coma(s)} m de A`)];

export default function C01Recta() {
  const reto = useRetoAsas("egr3-01", ASAS, checkR1);
  return (
    <LeccionLamina
      id="egr3-01" title="La recta: pendiente e intervalo" level={LEVEL} dudas={C01_DOUBTS}
      problema={{
        titulo: "Una recta con dos cotas",
        texto: <p>«Gradúa la recta AB, halla su pendiente y su longitud real.» Solo tienes la planta y la cota de cada extremo.</p>,
        dibujos: [
          <Diedrico key="p" els={L1_DATOS} label="Planta de la recta AB con sus cotas" />,
          <Diedrico key="v" els={L1_VOL} beat={1} label="La recta AB en el espacio sobre su proyección" />,
        ],
      }}
      verse={[{
        titulo: "La planta y la altura", eyebrow: "qué es la cota",
        textos: [
          <p key="a">Abajo está la <strong>proyección</strong> de la recta: lo que se ve desde arriba.</p>,
          <p key="b">Cada punto está levantado su <strong>cota</strong>. La recta de verdad es la verde.</p>,
          <Fragment key="c">
            <p>De A a B se suben 4 m mientras se avanzan 10 m en planta. Eso es la pendiente.</p>
            <Formula tex={String.raw`p = \dfrac{4}{10} = 0{,}4 = 40\,\%`} />
          </Fragment>,
        ],
        figura: (beat) => <Diedrico els={L1_VOL} beat={beat} label="Recta en el espacio: cotas y pendiente" />,
      }]}
      dibujar={{
        titulo: "Cómo se gradúa una recta",
        pasos: [
          <p key="0"><strong>Datos.</strong> La planta AB y las dos cotas.</p>,
          <p key="1"><strong>1. Abatir.</strong> Traza perpendiculares a AB en sus extremos y lleva en ellas cada cota.</p>,
          <p key="2"><strong>2. Longitud real.</strong> Une (A) con (B). Es la recta vista de lado, sin deformar.</p>,
          <p key="3"><strong>3. Graduar.</strong> Marca en la planta los puntos de cota entera.</p>,
          <Fragment key="4">
            <p><strong>4. Intervalo.</strong> La planta entre dos cotas seguidas.</p>
            <Formula tex={String.raw`p = \dfrac{\Delta c}{d} ;\quad i = \dfrac{1}{p} ;\quad L = \sqrt{d^2 + \Delta c^2}`} />
            <Note tone="red">El intervalo va en planta, nunca sobre la recta abatida.</Note>
          </Fragment>,
        ],
        figura: (beat) => <Diedrico els={L1_PASOS} beat={beat} label="Graduar la recta AB paso a paso" />,
      }}
      lamina={{
        titulo: "Encuentra el punto de cota 9",
        lead: "A tiene cota 3 y B cota 11. Están a 40 m en planta. Lleva P al punto de la recta que tiene cota 9.",
        pista: "Arrastra P o muévelo con las flechas, de metro en metro.",
        uso: {
          result: reto.result, onCheck: reto.onCheck, onReset: reto.onReset,
          hoja: <Reto reto={reto} label="Lámina: situar el punto de cota 9 en la recta AB" caja={[[-4, -4], [36, 28]]}
            els={[linea(A1R, B1R), punto(A1R, "A(3)", -8, 16), punto(B1R, "B(11)", 8, -4), texto([22, 6], "AB = 40 m en planta", { size: 15 })]} />,
        },
      }}
    />
  );
}
