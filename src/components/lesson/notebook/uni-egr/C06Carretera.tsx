"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { Reto, asaLinea, useRetoAsas } from "./acotado";
import { coma } from "./acotado-geo";
import { Diedrico } from "./diedrico";
import { LeccionLamina } from "./hojas";
import { L6R, L6_DATOS, L6_PASOS, L6_VOL, LEVEL, RETO6, checkR6 } from "./tema3";
import { C06_DOUBTS } from "./tema3-dudas";

const ASAS = [
  asaLinea("Punto de desmonte", RETO6.norte[0], RETO6.norte[1], 1, 40, (s) => `${coma(s)} m en la horizontal 290`),
  asaLinea("Punto de terraplén", RETO6.sur[0], RETO6.sur[1], 1, 40, (s) => `${coma(s)} m en la horizontal 270`),
];

export default function C06Carretera() {
  const reto = useRetoAsas("egr3-06", ASAS, checkR6);
  return (
    <LeccionLamina
      id="egr3-06" title="Carretera: desmonte, terraplén y perfil" level={LEVEL} dudas={C06_DOUBTS}
      problema={{
        titulo: "Meter una calzada en el monte",
        texto: <p>«Dibuja los desmontes y terraplenes de una carretera horizontal de 8 m, cota 280, y el perfil por su eje.» Los taludes tienen pendiente 1,25.</p>,
        dibujos: [
          <Diedrico key="p" els={L6_DATOS} label="Curvas de nivel y eje de la carretera" />,
          <Diedrico key="v" els={L6_VOL} label="Sección en desmonte y sección en terraplén" />,
        ],
      }}
      verse={[{
        titulo: "Excavar o rellenar", eyebrow: "dos secciones",
        textos: [
          <p key="a">La calzada es horizontal. El terreno, no.</p>,
          <p key="b">Terreno por encima: se corta un <strong>talud de desmonte</strong> que sube desde el borde.</p>,
          <p key="c">Terreno por debajo: se rellena con un <strong>talud de terraplén</strong> que baja desde el borde.</p>,
        ],
        figura: (beat) => <Diedrico els={L6_VOL} beat={beat} label="Desmonte y terraplén en sección" />,
      }]}
      dibujar={{
        titulo: "Cómo se traza",
        pasos: [
          <p key="0"><strong>Datos.</strong> Curvas cada 5 m, calzada a cota 280.</p>,
          <p key="1"><strong>1. Puntos de paso.</strong> La curva 280 corta a los bordes donde se pasa de excavar a rellenar.</p>,
          <Fragment key="2">
            <p><strong>2. Horizontales del talud.</strong> Paralelas al borde, una por cada curva.</p>
            <Formula tex={String.raw`i = \dfrac{e}{p}`} />
            <p>e es la equidistancia: aquí salen cada 4 m.</p>
          </Fragment>,
          <p key="3"><strong>3. Cortes.</strong> Cada horizontal con la curva de su misma cota.</p>,
          <p key="4"><strong>4. Pie del talud.</strong> Une los puntos de cada lado.</p>,
          <Fragment key="5">
            <p><strong>5. Perfil.</strong> Distancias del eje en horizontal y cotas en vertical.</p>
            <Note tone="red">En un tramo curvo las horizontales son arcos con el mismo centro.</Note>
          </Fragment>,
        ],
        figura: (beat) => <Diedrico els={L6_PASOS} beat={beat} h={360} label="Carretera paso a paso" />,
      }}
      lamina={{
        titulo: "Marca dónde toca el terreno",
        lead: "Calzada a cota 280. Las líneas azules son las horizontales 290 del desmonte y 270 del terraplén. Lleva cada punto a su corte.",
        pista: "Arrastra cada punto por su horizontal o usa las flechas.",
        uso: {
          result: reto.result, onCheck: reto.onCheck, onReset: reto.onReset,
          hoja: <Reto reto={reto} label="Lámina: cortes de los taludes con el terreno" caja={[[-12, -20], [86, 20]]} els={L6R} />,
        },
      }}
    />
  );
}
