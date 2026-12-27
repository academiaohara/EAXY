"use client";

import { Fragment } from "react";
import { Note } from "../primitives";
import { AbrirPieza, AntesDespues, PasosCorte } from "./figuras";
import { LeccionLamina } from "./hojas";
import { useLamina } from "./lamina";
import { BRIDA, BRIDA_AA, L1, LEVEL, SOPORTE, SOPORTE_AA } from "./tema5";
import { E01_DOUBTS } from "./tema5-dudas";
import { Visor } from "./visor";
import { Vistas } from "./vistas";

export default function E01CorteTotal() {
  const uso = useLamina("egr5-01", L1, { visor: true });
  return (
    <LeccionLamina
      id="egr5-01" title="Corte total" level={LEVEL} dudas={E01_DOUBTS}
      problema={{
        titulo: "Un alzado lleno de ocultas",
        texto: <p>«Dibuja la pieza con el corte que mejor la defina.» Gírala y busca sus agujeros: hay tres, y uno cambia de diámetro por dentro. En el alzado solo aparecen a trazos.</p>,
        dibujos: [
            <Vistas key="v" modelo={BRIDA} vistas={["alzado", "planta"]} nombres label="Alzado y planta de la brida, con sus líneas ocultas" w={480} h={350} />,
            <Visor key="3d" modelo={BRIDA} corte={BRIDA_AA} label="Brida ovalada" h={320} />,
        ],
      }}
      verse={[
        {
          titulo: "Por dónde se corta", eyebrow: "el plano A-A",
          textos: [
            <p key="a">El plano de corte pasa por los <strong>ejes de los agujeros</strong>. Así cada uno enseña su diámetro. Aquí, un solo plano pasa por los tres.</p>,
            <p key="b">Se retira la mitad que queda entre el plano y quien mira. Es imaginario: la planta se sigue dibujando entera.</p>,
            <Fragment key="c">
              <p>Se mira de frente lo que queda. Eso es el corte <strong>A-A</strong>.</p>
              <Note>En la planta: trazo y punto, extremos gruesos, flechas hacia donde se mira y la letra.</Note>
            </Fragment>,
          ],
          figura: (beat) => <AbrirPieza modelo={BRIDA} corte={BRIDA_AA} beat={beat} />,
        },
        {
          titulo: "Qué cambia en el alzado", eyebrow: "antes y después",
          textos: [
            <p key="a">Partimos del mismo alzado. Los agujeros están a trazos porque los tapa el material de delante.</p>,
            <p key="b">Al quitar ese material, las paredes de los agujeros quedan a la vista: pasan a <strong>línea gruesa</strong>. No queda ninguna oculta.</p>,
            <p key="c">Se raya a 45° <strong>solo lo que toca el plano</strong>. Los agujeros quedan en blanco.</p>,
            <Fragment key="d">
              <p>El borde del escalón cruza el agujero de lado a lado. Está detrás del plano, pero se ve.</p>
              <Note tone="red">Es la arista que más se olvida.</Note>
            </Fragment>,
          ],
          figura: (beat) => <AntesDespues modelo={BRIDA} corte={BRIDA_AA} beat={beat} />,
        },
      ]}
      dibujar={{
        titulo: "Cómo se dibuja un corte total",
        pasos: [
          <p key="1"><strong>1. Ejes y plano.</strong> Dibuja los ejes. En la planta, pasa el plano por las cruces y nómbralo.</p>,
          <p key="2"><strong>2. Contorno y agujeros.</strong> Lleva desde la planta las paredes de los agujeros y trázalas gruesas.</p>,
          <p key="3"><strong>3. El fondo.</strong> Añade lo que se ve detrás del plano, como el borde del escalón.</p>,
          <p key="4"><strong>4. Rayado.</strong> Línea fina a 45°, con la misma separación en toda la pieza.</p>,
          <p key="5"><strong>5. Nombre.</strong> Escribe A-A sobre el corte.</p>,
          <Note key="6" tone="red">Fallo 1: dejar ocultas dentro del corte.</Note>,
          <Note key="7" tone="red">Fallo 2: olvidar la arista del escalón.</Note>,
        ],
        figura: (beat) => (
          <PasosCorte modelo={BRIDA} vistas={["alzado", "planta"]} cortes={[BRIDA_AA]} beat={beat} label="Corte total de la brida, paso a paso"
            pasos={[
              { capas: { contorno: false, rayado: false }, titulo: false }, { capas: { rayado: false }, titulo: false },
              { capas: { rayado: false }, marca: "fondo", titulo: false }, { titulo: false }, {}, { marca: "ocultas" }, { marca: "sinFondo" },
            ]} />
        ),
      }}
      lamina={{
        titulo: "Da el corte a esta placa",
        lead: "Lleva el plano a su sitio en la planta. Después, deja el alzado como corte: cambia cada línea, borra las que sobren y raya.",
        pista: "Elige una herramienta y pulsa sobre la línea o la zona. El plano se arrastra o se mueve con las flechas.",
        uso,
      }}
      papel={{
        titulo: "Hazlo a mano: soporte",
        enunciado: <p>En la lámina, la base mide 40 mm y su cota dice 80. Halla la escala, dibuja a 1:1 la planta y el alzado en corte A-A, y acótalo.</p>,
        dada: { modelo: SOPORTE, vistas: ["alzado", "planta"], cotas: [{ vista: "planta", t: "h", de: [-40, -30], a: [40, -30] }], h: 330 },
        solucion: {
          modelo: SOPORTE, vistas: ["alzado", "planta"], cortes: [SOPORTE_AA], h: 340,
          cotas: [
            { vista: "alzado", t: "h", de: [-9, 60], a: [9, 60], lado: "arriba", pre: "Ø" },
            { vista: "alzado", t: "h", de: [-15, 0], a: [15, 0], lado: "abajo", pre: "Ø" },
            { vista: "alzado", t: "v", de: [-15, 0], a: [-15, 22], lado: "izq" },
            { vista: "alzado", t: "v", de: [40, 0], a: [40, 14], lado: "der" },
            { vista: "alzado", t: "v", de: [40, 0], a: [22, 60], lado: "der", nivel: 2 },
            { vista: "planta", t: "h", de: [-31, 0], a: [31, 0], lado: "abajo" },
            { vista: "planta", t: "h", de: [-40, -30], a: [40, -30], lado: "abajo", nivel: 2 },
            { vista: "planta", t: "v", de: [-40, -30], a: [-40, 30], lado: "izq" },
            { vista: "planta", t: "diam", c: [31, 0], r: 5, ang: 40, texto: "2 × Ø10" },
            { vista: "planta", t: "diam", c: [0, 0], r: 22, ang: 52, largo: 42 },
          ],
        },
        resultado: "Escala de la lámina: 40 : 80, es decir, 1:2. A tamaño natural, multiplica por 2 lo que mides.",
        lista: [
          "Planta y alzado están alineados.",
          "El plano pasa por los tres ejes y lleva flechas y letras.",
          "No queda ninguna línea oculta en el corte.",
          "Está la arista del escalón del agujero.",
          "Todo el rayado va igual y no invade los agujeros.",
          "Cada medida aparece una sola vez, y los diámetros llevan Ø.",
        ],
      }}
    />
  );
}
