"use client";

import { Fragment } from "react";
import { Note } from "../primitives";
import { CAL } from "../uni-calc/dibujo";
import { LeccionLamina } from "./hojas";
import { ISO, bloque, circulo, type P3, type Proy, type Solido3 } from "./isometrica-datos";
import { Perspectiva, useRetoIso, type Aux } from "./isometrica";
import { TINTA } from "./linea";
import { LEVEL, P4C, P4R, RETO4, S4A, S4B, S4C, S4T } from "./tema4";
import { D04_DOUBTS } from "./tema4-dudas";
import { Vistas } from "./vistas";

const CAB: Proy = { tipo: "caballera", cy: 0.5, ang: 45 };
const EJES: Aux[] = [
  { pts: [[0, 0, 0], [80, 0, 0]], color: TINTA.eje, w: 2 },
  { pts: [[0, 0, 0], [0, 58, 0]], color: TINTA.eje, w: 2 },
  { pts: [[0, 0, 0], [0, 0, 60]], color: TINTA.eje, w: 2 },
];
const ROTULOS = [
  { p: [80, 0, 0] as P3, t: "X", dx: 12 }, { p: [0, 58, 0] as P3, t: "Y", dx: -12 }, { p: [0, 0, 60] as P3, t: "Z", dy: -8 },
];
const MARCO: Solido3 = { mas: [bloque(0, 84, 0, 62, 0, 62)] };
const ELIPSES: Aux[] = [
  { pts: circulo("y", [30, 20], 14, 0), color: CAL.f, w: 2.6 },
  { pts: circulo("x", [20, 20], 14, 0), color: CAL.ok, w: 2.6 },
  { pts: circulo("z", [30, 20], 14, 40), color: CAL.p, w: 2.6 },
];
const CAJA: Aux[] = [[0, 0], [45, 45]].flatMap(([z]): Aux[] => [{ pts: [[0, 0, z!], [60, 0, z!], [60, 40, z!], [0, 40, z!], [0, 0, z!]], dash: "4 3" }])
  .concat([[0, 0], [60, 0], [60, 40], [0, 40]].map(([x, y]): Aux => ({ pts: [[x!, y!, 0], [x!, y!, 45]], dash: "4 3" })));

export default function D04Perspectiva() {
  const uso = useRetoIso("egr4-04", RETO4, <Vistas modelo={P4R} vistas={["alzado", "perfil"]} label="Alzado y perfil de la escuadra del reto" w={340} h={250} cotas={[
    { vista: "alzado", t: "h", de: [0, 0], a: [50, 0], lado: "abajo" }, { vista: "alzado", t: "v", de: [0, 0], a: [0, 40], lado: "izq" },
    { vista: "perfil", t: "h", de: [-40, 0], a: [0, 0], lado: "abajo" }, { vista: "perfil", t: "h", de: [-40, 40], a: [-30, 40], lado: "arriba" },
    { vista: "alzado", t: "v", de: [50, 0], a: [50, 10], lado: "der" },
  ]} />);
  return (
    <LeccionLamina
      id="egr4-04" title="Isométrica y caballera" level={LEVEL} dudas={D04_DOUBTS}
      problema={{
        titulo: "De las vistas a la perspectiva",
        texto: <p>«A partir de las vistas acotadas, dibuja la pieza en perspectiva caballera y en isométrica. Elige en cada caso la posición más favorable.»</p>,
        dibujos: [
          <Vistas key="v" modelo={P4C} vistas={["alzado", "perfil"]} nombres label="Alzado y perfil de una escuadra taladrada" h={340} />,
          <Perspectiva key="i" marco={S4C} t={ISO} solido={S4C} label="La escuadra en isométrica" h={340} />,
        ],
      }}
      verse={[
        {
          titulo: "Los ejes de cada perspectiva", eyebrow: "isométrica y caballera",
          textos: [
            <p key="a"><strong>Isométrica</strong>: Z vertical; X e Y a 30° de la horizontal. Las medidas se toman tal cual sobre los tres ejes, si el enunciado dice que ignores la reducción.</p>,
            <p key="b"><strong>Caballera</strong>: X y Z forman 90° y el frente sale en verdadera forma. Solo el eje de fondo va inclinado.</p>,
            <Fragment key="c">
              <p>En caballera, los fondos se multiplican por el <strong>coeficiente de reducción</strong>. Con 0,5, un fondo de 40 se dibuja de 20.</p>
              <Note>El enunciado da el ángulo y el coeficiente.</Note>
            </Fragment>,
          ],
          figura: (beat) => (
            <Perspectiva marco={MARCO} t={beat === 0 ? ISO : CAB} solido={beat === 2 ? S4T : undefined} aux={EJES} rotulos={ROTULOS} label="Ejes de la isométrica y de la caballera" />
          ),
        },
        {
          titulo: "Qué le pasa a un círculo", eyebrow: "elipses",
          textos: [
            <p key="a">En isométrica, un círculo en cualquier cara es una <strong>elipse</strong>. Delante: su eje mayor es perpendicular al eje Y.</p>,
            <p key="b">En cada cara, el eje mayor es <strong>perpendicular al eje que no está en ella</strong>.</p>,
            <Fragment key="c">
              <p>En caballera, los círculos de la <strong>cara de delante</strong> siguen siendo círculos.</p>
              <Note tone="red">Posición favorable: pon de frente la cara con más curvas.</Note>
            </Fragment>,
          ],
          figura: (beat) => (
            <Perspectiva marco={S4T} t={beat === 2 ? CAB : ISO} solido={S4T} aux={beat === 0 ? ELIPSES.slice(0, 1) : beat === 1 ? ELIPSES : ELIPSES.slice(0, 1)} label="Círculos en las caras de un bloque" />
          ),
        },
      ]}
      dibujar={{
        titulo: "Cómo se construye",
        pasos: [
          <p key="1"><strong>1. Ejes</strong> y caja envolvente con trazo fino: ancho, fondo y alto totales.</p>,
          <p key="2"><strong>2. La base</strong>, midiendo solo en paralelo a los ejes.</p>,
          <p key="3"><strong>3. La pared</strong> del fondo, apoyada en la base.</p>,
          <p key="4"><strong>4. El agujero</strong>: sitúa el centro, dibuja la elipse y lo que asoma del círculo de detrás. Repasa en grueso.</p>,
        ],
        figura: (beat) => <Perspectiva marco={S4C} t={ISO} aux={beat < 3 ? CAJA : []} solido={[undefined, S4A, S4B, S4C][beat]} label="Construcción de la isométrica, paso a paso" />,
      }}
      lamina={{
        titulo: "Dibuja la isométrica",
        lead: "Trama de 10 mm, con las dos aristas de abajo ya puestas. Completa las aristas vistas y elige la elipse.",
        pista: "Pulsa el nudo inicial y el final de cada línea.",
        uso,
      }}
    />
  );
}
