"use client";

import { Fragment } from "react";
import { Note } from "../primitives";
import { useAcotar } from "./acotar";
import { cl } from "./acotar-datos";
import { LeccionLamina } from "./hojas";
import { APOYO, APOYO_AA, HOJA_APOYO, L3, LEVEL, cotasDe } from "./tema6";
import { F03_DOUBTS } from "./tema6-dudas";
import { PorPasos } from "./tema6-piezas";
import { Visor } from "./visor";
import { Vistas } from "./vistas";

const FUERA = cotasDe(L3, ["x100", "z45"]);
const CORTE = cotasDe(L3, ["d36", "d20", "z12"]);
const PLANTA = [...cotasDe(L3, ["x76", "d10"]), cl("planta", "izq", [-50, -30], [-50, 30])];
const MAL = [cl("alzado", "der", [24, 0], [24, 12], { en: 24 })];

export default function F03DondePonerlas() {
  const uso = useAcotar("egr6-03", L3);
  return (
    <LeccionLamina
      id="egr6-03" title="Dónde poner cada cota" level={LEVEL} dudas={F03_DOUBTS}
      problema={{
        titulo: "Las medidas bien; el sitio, no",
        texto: <p>Una cota correcta mal colocada también resta puntos. Este apoyo tiene un cilindro, un agujero y dos taladros: decide en qué vista y a qué lado va cada medida.</p>,
        dibujos: [
          <Vistas key="v" modelo={APOYO} vistas={["alzado", "planta"]} cortes={[APOYO_AA]} label="Alzado en corte y planta del apoyo, sin cotas" w={480} h={350} />,
          <Visor key="3d" modelo={APOYO} corte={APOYO_AA} label="Apoyo" h={320} />,
        ],
      }}
      verse={[
        {
          titulo: "Cada cota en su vista", eyebrow: "donde se ve la forma",
          textos: [
            <p key="a">Las cotas van <strong>fuera</strong> de la vista. La pequeña, cerca; la total, más lejos.</p>,
            <p key="b">El corte enseña agujeros y alturas con línea vista: allí van diámetros y alturas.</p>,
            <p key="c">La planta enseña los círculos: allí van los taladros, su separación y el fondo.</p>,
          ],
          figura: (beat) => <PorPasos d={HOJA_APOYO} beat={beat} label="El apoyo, acotado vista por vista" grupos={[FUERA, CORTE, PLANTA]} />,
        },
        {
          titulo: "Lo que no se hace", eyebrow: "tres fallos",
          textos: [
            <Fragment key="a">
              <p>Acotar sobre líneas ocultas. Si algo solo se ve a trazos, falta un corte.</p>
            </Fragment>,
            <Fragment key="b">
              <p>Meter la cota dentro de la pieza, cruzando el rayado.</p>
              <Note tone="red">La línea roja es un 12 bien medido y mal puesto.</Note>
            </Fragment>,
            <p key="c">Cruzar cotas entre sí. Ordenándolas de menor a mayor desde la vista no se cruzan.</p>,
          ],
          figura: (beat) => <PorPasos d={HOJA_APOYO} beat={Math.min(beat, 1)} rojas={[1]} label="Una cota metida dentro de la pieza" grupos={[FUERA, MAL]} />,
        },
      ]}
      dibujar={{
        titulo: "Cómo se colocan",
        pasos: [
          <p key="1"><strong>1. Referencias.</strong> Elige una cara o un eje en cada dirección y mide desde ahí.</p>,
          <p key="2"><strong>2. Vista.</strong> Pon cada cota donde la forma se ve de verdad y con línea vista.</p>,
          <p key="3"><strong>3. Orden.</strong> Fuera de la vista, de menor a mayor, con la misma separación.</p>,
          <p key="4"><strong>4. Reparto.</strong> Las que comparten las dos vistas pueden ir entre ellas, una sola vez.</p>,
        ],
        figura: (beat) => <PorPasos d={HOJA_APOYO} beat={beat} label="Cómo se colocan las cotas" grupos={[FUERA, CORTE, PLANTA, []]} />,
      }}
      lamina={{
        titulo: "Coloca las cotas del apoyo",
        lead: "Casi todas las medidas admiten varios sitios. Alguno está mal.",
        pista: "Piensa en qué vista se ve mejor cada forma.",
        uso,
      }}
    />
  );
}
