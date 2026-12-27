"use client";

import { Fragment } from "react";
import { Note } from "../primitives";
import { Dos, PasosCorte } from "./figuras";
import { LeccionLamina } from "./hojas";
import { PlanoCorte } from "./linea";
import { useLamina } from "./lamina";
import { EJE_CH, EJE_CP, EJE_SEC, L5, LEVEL, SECCION } from "./tema5";
import { E05_DOUBTS } from "./tema5-dudas";
import { Detalle } from "./tema5-piezas";
import { Visor } from "./visor";
import { Vistas } from "./vistas";

export default function E05SeccionDetalle() {
  const uso = useLamina("egr5-05", L5, { visor: true });
  return (
    <LeccionLamina
      id="egr5-05" title="Sección y detalle ampliado" level={LEVEL} dudas={E05_DOUBTS}
      problema={{
        titulo: "Un chavetero y una ranura pequeña",
        texto: <p>«Representa el eje de forma que quede definido.» El alzado no dice cuánto se hunde el chavetero, y la ranura es tan pequeña que no admite cotas.</p>,
        dibujos: [
          <Vistas key="v" modelo={EJE_CH} vistas={["alzado", "planta"]} ocultas={false} label="Alzado y planta del eje" w={480} h={330} />,
          <Visor key="3d" modelo={EJE_CH} label="Eje con chavetero" h={320} />,
        ],
      }}
      verse={[
        {
          titulo: "Sección desplazada", eyebrow: "solo la cara cortada",
          textos: [
            <p key="a">El eje no se corta entero: se dibuja su exterior.</p>,
            <p key="b">Un plano A-A cruza el chavetero. Aparte, en línea con el plano o con su nombre, se dibuja <strong>solo la cara cortada</strong>.</p>,
            <Fragment key="c">
              <p>De ella salen el ancho y el fondo del chavetero.</p>
              <Note>Si se dibuja girada sobre la propia vista, se llama sección abatida y va en línea fina.</Note>
            </Fragment>,
          ],
          figura: (beat) => (
            <Dos>
              <Vistas modelo={EJE_CH} vistas={["alzado"]} ocultas={false} label="Alzado del eje con el plano A-A" w={480} h={200}>
                {(mt) => <PlanoCorte pts={[[mt.vistas.alzado!.X(60), mt.vistas.alzado!.Y(27)], [mt.vistas.alzado!.X(60), mt.vistas.alzado!.Y(-27)]]} dir={[1, 0]} letra="A" />}
              </Vistas>
              <Vistas modelo={SECCION} vistas={["perfil"]} cortes={beat >= 1 ? [EJE_SEC] : []} capas={{ rayado: beat >= 2 }} label="Sección A-A del chavetero" w={480} h={220} />
            </Dos>
          ),
        },
        {
          titulo: "Detalle ampliado", eyebrow: "a otra escala",
          textos: [
            <p key="a">La ranura mide 4 mm de ancho y 3 de fondo en un eje de 140.</p>,
            <p key="b">Se rodea con un círculo fino y se nombra con una letra.</p>,
            <Fragment key="c">
              <p>Al lado se dibuja ampliada, con su letra y su escala: <strong>B (5:1)</strong>. Las cotas siguen siendo las reales.</p>
              <Note tone="red">Una cota nunca cambia porque cambie la escala.</Note>
            </Fragment>,
          ],
          figura: (beat) => (
            <Dos>
              <Vistas modelo={EJE_CH} vistas={["alzado"]} ocultas={false} label="Alzado del eje con la ranura señalada" w={480} h={200}>
                {(mt) => beat >= 1 && (
                  <g>
                    <circle cx={mt.vistas.alzado!.X(98)} cy={mt.vistas.alzado!.Y(18.5)} r={16} fill="none" stroke="#334155" strokeWidth={1.2} />
                    <text x={mt.vistas.alzado!.X(98) + 18} y={mt.vistas.alzado!.Y(18.5) - 14} fontSize={17} fontWeight={700} fill="#334155">B</text>
                  </g>
                )}
              </Vistas>
              {beat >= 2 ? <Detalle modelo={EJE_CH} c={[98, 18]} r={7} rotulo="Detalle B (5:1)" /> : <span />}
            </Dos>
          ),
        },
      ]}
      dibujar={{
        titulo: "Cómo se representa un eje",
        pasos: [
          <p key="1"><strong>1. Alzado entero</strong>, con el chavetero de frente o en lo alto.</p>,
          <p key="2"><strong>2. Rotura local</strong> si quieres enseñar el fondo del chavetero en el alzado.</p>,
          <p key="3"><strong>3. Sección A-A</strong> por el chavetero: ancho y fondo.</p>,
          <p key="4"><strong>4. Raya</strong> la cara cortada.</p>,
          <p key="5"><strong>5. Detalle</strong> ampliado de lo que no se pueda acotar.</p>,
          <Note key="6" tone="red">Fallo típico: cortar el eje entero a lo largo.</Note>,
        ],
        figura: (beat) => (
          <PasosCorte modelo={EJE_CH} vistas={["alzado", "perfil"]} cortes={[EJE_CP, EJE_SEC]} beat={beat} label="Eje con rotura local y sección del chavetero"
            pasos={[{ capas: { rayado: false, corte: false } }, { capas: { rayado: false, corte: false } }, { capas: { rayado: false } }, {}, {}, {}]} />
        ),
      }}
      lamina={{
        titulo: "Corta por el chavetero",
        lead: "Lleva el plano al chavetero en el alzado. Después deja el perfil como corte: cambia las líneas y raya.",
        pista: "El plano se arrastra o se mueve con las flechas. Luego elige una herramienta.",
        uso,
      }}
    />
  );
}
