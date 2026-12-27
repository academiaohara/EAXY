"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { Reto, asaLinea, useRetoAsas } from "./acotado";
import { coma } from "./acotado-geo";
import { Diedrico } from "./diedrico";
import { linea } from "./diedrico-geo";
import { LeccionLamina } from "./hojas";
import { L3R, L3_DATOS, L3_PASOS, L3_VOL, LEVEL, RETO3, checkR3 } from "./tema3";
import { C03_DOUBTS } from "./tema3-dudas";

const ASAS = [asaLinea("Punto Q", RETO3[0], RETO3[1], 1, 16, (s) => `a ${coma(s - 14)} m a lo largo de la horizontal 2`)];

export default function C03RectaEnPlano() {
  const reto = useRetoAsas("egr3-03", ASAS, checkR3);
  return (
    <LeccionLamina
      id="egr3-03" title="Una recta de pendiente dada en un plano" level={LEVEL} dudas={C03_DOUBTS}
      problema={{
        titulo: "Subir por la ladera sin pasarse",
        texto: <p>«Por P, traza en el plano una recta del 20 %.» Es el trazado de un camino o de una tubería sobre un terreno plano.</p>,
        dibujos: [
          <Diedrico key="p" els={L3_DATOS} label="Horizontales del plano y el punto P" />,
          <Diedrico key="v" els={L3_VOL} label="Plano inclinado con dos rectas del 20 % desde P" />,
        ],
      }}
      verse={[{
        titulo: "Menos pendiente, más camino", eyebrow: "en la ladera",
        textos: [
          <p key="a">Desde P se puede salir en muchas direcciones.</p>,
          <p key="b">De frente se sube lo máximo que permite el plano.</p>,
          <p key="c">En diagonal se sube más suave. Hay una salida a cada lado.</p>,
        ],
        figura: (beat) => <Diedrico els={L3_VOL} beat={beat} label="Direcciones de subida desde P" />,
      }]}
      dibujar={{
        titulo: "Cómo se traza",
        pasos: [
          <p key="0"><strong>Datos.</strong> Las horizontales del plano, cada metro de cota, y el punto P en la de cota 2.</p>,
          <Fragment key="1">
            <p><strong>1. Radio.</strong> Con centro en P, un arco del tamaño del intervalo de la recta pedida.</p>
            <Formula tex={String.raw`r = \dfrac{\Delta c}{p}`} />
          </Fragment>,
          <p key="2"><strong>2. Cortes.</strong> Donde el arco corta a la horizontal siguiente están los dos puntos posibles.</p>,
          <p key="3"><strong>3. Recta.</strong> Une P con uno y prolonga: en cada horizontal gana un metro.</p>,
          <Fragment key="4">
            <p><strong>4. La otra.</strong> El segundo corte da la segunda solución.</p>
            <Note tone="red">Si r es menor que la separación de las horizontales, no hay solución.</Note>
          </Fragment>,
        ],
        figura: (beat) => <Diedrico els={L3_PASOS} beat={beat} label="Recta del 20 % en un plano, paso a paso" />,
      }}
      lamina={{
        titulo: "Un camino del 10 %",
        lead: "Las horizontales están a 6 m una de otra. P tiene cota 1. Lleva Q por la horizontal 2 para que PQ suba un 10 %.",
        pista: "Arrastra Q o usa las flechas, de metro en metro. Hay dos soluciones.",
        uso: {
          result: reto.result, onCheck: reto.onCheck, onReset: reto.onReset,
          hoja: <Reto reto={reto} label="Lámina: recta del 10 % por P" caja={[[-19, -4], [19, 17]]}
            els={[...L3R, linea(L3R.find((e) => e.k === "p")!.a, reto.p[0]!, reto.result?.ok ? "res" : "traza")]} />,
        },
      }}
    />
  );
}
