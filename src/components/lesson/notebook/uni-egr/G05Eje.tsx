"use client";

import { Note } from "../primitives";
import { CAL } from "../uni-calc/dibujo";
import { LeccionLamina } from "./hojas";
import { useLamina } from "./lamina";
import { Rotulo } from "./linea";
import { cilindro, mas, pieza } from "./pieza";
import { EJE5, L5, LEVEL, SECCION } from "./tema7";
import { G05_DOUBTS } from "./tema7-dudas";
import { Visor } from "./visor";
import { Vistas } from "./vistas";

const DETALLE = pieza("Garganta", [mas(cilindro("x", [0, 0], 16, 15, 19)), mas(cilindro("x", [0, 0], 13, 19, 22)), mas(cilindro("x", [0, 0], 22, 22, 26))], { entera: true });
const S = SECCION(110);

function Alzado({ marca = false }: { marca?: boolean }) {
  return (
    <Vistas modelo={EJE5} vistas={["alzado"]} label="Alzado del eje" margen={[30, 50]}>
      {(m) => {
        const a = m.vistas.alzado!;
        return marca ? (
          <g>
            <circle cx={Math.round(a.X(20.5))} cy={Math.round(a.Y(7))} r={22} fill="none" stroke={CAL.p} strokeWidth={1.6} />
            <Rotulo x={Math.round(a.X(20.5))} y={Math.round(a.Y(7)) - 28} bold color={CAL.p}>B</Rotulo>
          </g>
        ) : null;
      }}
    </Vistas>
  );
}

export default function G05Eje() {
  const uso = useLamina("egr7-05", L5);
  return (
    <LeccionLamina
      id="egr7-05" title="Despiece de un eje" level={LEVEL} dudas={G05_DOUBTS}
      problema={{
        titulo: "Un eje con rosca, garganta y chavetero",
        texto: <p>El eje se dibuja entero y tumbado. Lo que el alzado no explica se saca aparte: una sección del chavetero y un detalle.</p>,
        dibujos: [<Alzado key="a" />, <Visor key="v" modelo={EJE5} label="Eje" az={20} el={15} h={330} />],
      }}
      verse={[
        {
          titulo: "La sección del chavetero", eyebrow: "cortar de través",
          textos: [
            <p key="a">El chavetero mira hacia ti: se ven su largo y su ancho, pero no su profundidad.</p>,
            <p key="b">Un plano perpendicular al eje, por la ranura, da la sección <strong>A-A</strong>. Aquí sí se raya el eje.</p>,
          ],
          figura: (beat) => (beat === 0 ? <Alzado /> : <Vistas modelo={EJE5} vistas={["alzado", "perfil"]} cortes={[S]} label="Alzado del eje y sección A-A por el chavetero" />),
        },
        {
          titulo: "El detalle ampliado", eyebrow: "la garganta",
          textos: [
            <p key="a">La <strong>garganta</strong> permite que la herramienta salga al roscar. Es tan estrecha que no cabe su cota: se rodea y se nombra.</p>,
            <div key="b">
              <p>Se repite aparte, ampliada, con su escala. Las cotas son las reales, no las del dibujo.</p>
              <Note>Detalle B (5:1): ancho 3 y diámetro 13.</Note>
            </div>,
          ],
          figura: (beat) => (beat === 0 ? <Alzado marca /> : (
            <Vistas modelo={DETALLE} vistas={["alzado"]} label="Detalle B de la garganta" margen={[90, 70]}
              cotas={[{ vista: "alzado", t: "h", de: [19, -8], a: [22, -11], lado: "abajo" }, { vista: "alzado", t: "v", de: [19, -6.5], a: [19, 6.5], lado: "izq", pre: "Ø" }]} />
          )),
        },
      ]}
      dibujar={{
        titulo: "Cómo se saca un eje",
        pasos: [
          <p key="1"><strong>1. Eje y escalones.</strong> De izquierda a derecha, cada diámetro con su longitud.</p>,
          <p key="2"><strong>2. Roscas.</strong> Fondo en línea fina y final de rosca en gruesa.</p>,
          <p key="3"><strong>3. Sección.</strong> Por cada chavetero o entrecaras, con su letra.</p>,
          <p key="4"><strong>4. Detalles</strong> de gargantas y redondeos pequeños.</p>,
          <Note key="5" tone="red">No rayes el eje en el alzado.</Note>,
        ],
        figura: (beat) => (beat < 2 ? <Alzado /> : beat === 2 ? <Vistas modelo={EJE5} vistas={["alzado", "perfil"]} cortes={[S]} label="Alzado y sección" /> : <Alzado marca />),
      }}
      lamina={{
        titulo: "Saca la sección A-A",
        lead: "Lleva el plano hasta el chavetero en el alzado y raya la sección.",
        pista: "El plano se arrastra o se mueve con las flechas.",
        uso,
      }}
    />
  );
}
