"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { Reto, asaRejilla, useRetoAsas } from "./acotado";
import { aleros } from "./acotado-geo";
import { Diedrico } from "./diedrico";
import { linea, texto } from "./diedrico-geo";
import { LeccionLamina } from "./hojas";
import { C4R, L4_DATOS, L4_PASOS, L4_VOL, LEVEL, checkR4 } from "./tema3";
import { C04_DOUBTS } from "./tema3-dudas";

const ASAS = [asaRejilla("Extremo izquierdo", [3, 3], 1, [0, 0], [24, 12]), asaRejilla("Extremo derecho", [20, 9], 1, [0, 0], [24, 12])];

/** Hueco a los lados para los rótulos de las pendientes. */
const CAJA4 = [[-4, 0], [22, 0]] as const;

export default function C04Cubierta() {
  const reto = useRetoAsas("egr3-04", ASAS, checkR4);
  const [a, b] = reto.p as [readonly [number, number], readonly [number, number]];
  const e = reto.result?.ok ? "res" : "traza";
  return (
    <LeccionLamina
      id="egr3-04" title="Cubierta de un edificio" level={LEVEL} dudas={C04_DOUBTS}
      problema={{
        titulo: "Cubrir una planta",
        texto: <p>«Con la planta de aleros y la pendiente de cada faldón, dibuja la cubierta.» Todos los aleros están a la misma cota.</p>,
        dibujos: [
          <Diedrico key="p" els={L4_DATOS} caja={CAJA4} label="Planta de aleros con las pendientes" />,
          <Diedrico key="v" els={L4_VOL} label="La cubierta en volumen" />,
        ],
      }}
      verse={[{
        titulo: "Cada alero sube un plano", eyebrow: "faldones que se cortan",
        textos: [
          <p key="a">De cada alero arranca un faldón. Aquí, el de la derecha sube el doble de rápido.</p>,
          <p key="b">Dos faldones se cortan en una arista. La arista une sus puntos de <strong>igual cota</strong>.</p>,
          <Note key="c">Saliente e inclinada: limatesa. Horizontal: cumbrera.</Note>,
        ],
        figura: () => <Diedrico els={L4_VOL} label="Faldones de la cubierta" />,
      }]}
      dibujar={{
        titulo: "Cómo se resuelve",
        pasos: [
          <p key="0"><strong>Datos.</strong> Aleros y pendientes.</p>,
          <Fragment key="1">
            <p><strong>1. Horizontales.</strong> Paralela a cada alero, a la distancia de su intervalo.</p>
            <Formula tex={String.raw`i = \dfrac{1}{p}`} />
          </Fragment>,
          <p key="2"><strong>2. Limatesas.</strong> Desde cada esquina, por el cruce de las dos horizontales de igual cota.</p>,
          <p key="3"><strong>3. Cumbrera.</strong> Une los puntos donde se encuentran las limatesas.</p>,
          <Fragment key="4">
            <p><strong>4. Cotas.</strong> La de un nudo es su distancia al alero por la pendiente.</p>
            <Formula tex={String.raw`c = p \cdot d`} />
            <Note tone="red">Con pendientes distintas la limatesa no es la bisectriz.</Note>
          </Fragment>,
        ],
        figura: (beat) => <Diedrico els={L4_PASOS} caja={CAJA4} beat={beat} label="Cubierta paso a paso" />,
      }}
      lamina={{
        titulo: "Coloca la cumbrera",
        lead: "Planta de 24 m por 12 m. Tres faldones tienen pendiente 1 y el de la derecha 0,5. Lleva los dos extremos de la cumbrera a su sitio.",
        pista: "Arrastra los puntos o usa las flechas, de metro en metro.",
        uso: {
          result: reto.result, onCheck: reto.onCheck, onReset: reto.onReset,
          hoja: <Reto reto={reto} label="Lámina: colocar la cumbrera" caja={[[-2, -2], [26, 14]]}
            els={[...aleros(C4R), linea([0, 0], a, e), linea([0, 12], a, e), linea([24, 0], b, e), linea([24, 12], b, e), linea(a, b, e),
              texto([12, 0], "p = 1", { dy: 18, size: 15 }), texto([12, 12], "p = 1", { dy: -8, size: 15 }), texto([0, 6], "p = 1", { dx: -8, anchor: "end", size: 15 }), texto([24, 6], "p = 0,5", { dx: 8, anchor: "start", size: 15 })]} />,
        },
      }}
    />
  );
}
