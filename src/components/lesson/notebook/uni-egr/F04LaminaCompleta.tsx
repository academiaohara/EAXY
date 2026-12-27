"use client";

import { Fragment } from "react";
import { Note } from "../primitives";
import { useAcotar } from "./acotar";
import { LeccionLamina } from "./hojas";
import { HOJA_PALANCA, L4, LEVEL, PALANCA, PALANCA_AA, TOPE, cotasDe } from "./tema6";
import { F04_DOUBTS } from "./tema6-dudas";
import { PorPasos } from "./tema6-piezas";
import { Visor } from "./visor";
import { Vistas } from "./vistas";

const [CENTROS, OJOS, AGUJEROS, ALTURAS] = [["c80"], ["d40", "d20"], ["d22", "d10"], ["z30", "z10", "z16"]].map((ids) => cotasDe(L4, ids));

export default function F04LaminaCompleta() {
  const uso = useAcotar("egr6-04", L4);
  return (
    <LeccionLamina
      id="egr6-04" title="Lámina completa de una pieza" level={LEVEL} dudas={F04_DOUBTS}
      problema={{
        titulo: "De la pieza a la lámina",
        texto: <p>«Dibuja las vistas de la pieza, con los cortes necesarios, acótala e indica la escala.» Cuatro decisiones, en orden: vistas, corte, escala y cotas.</p>,
        dibujos: [
          <Visor key="3d" modelo={PALANCA} label="Palanca de dos ojos" h={320} />,
          <Vistas key="v" modelo={PALANCA} vistas={["alzado", "planta"]} nombres label="Alzado y planta de la palanca, sin cortar" w={480} h={350} />,
        ],
      }}
      verse={[
        {
          titulo: "Vistas y corte", eyebrow: "las menos posibles",
          textos: [
            <p key="a">La planta enseña los dos ojos redondos y el contorno. Es imprescindible.</p>,
            <p key="b">El alzado da las alturas. Con un corte por el plano de simetría, además, los agujeros quedan vistos.</p>,
          ],
          figura: (beat) => <Vistas modelo={PALANCA} vistas={["alzado", "planta"]} cortes={beat >= 1 ? [PALANCA_AA] : []} label="Elección de vistas y corte" w={560} h={400} />,
        },
        {
          titulo: "La escala", eyebrow: "papel entre realidad",
          textos: [
            <p key="a">Escala = medida en el dibujo : medida real. Basta una cota conocida y la regla.</p>,
            <Fragment key="b">
              <p>Si 80 reales miden 40 en la lámina, es 1:2. Las cotas siguen diciendo la medida real.</p>
              <Note>Normalizadas: 1:2, 1:5, 1:10; y 2:1, 5:1, 10:1. Si el enunciado manda otra, como 3:4, se usa esa.</Note>
            </Fragment>,
          ],
          figura: (beat) => <PorPasos d={HOJA_PALANCA} beat={beat} label="La cota conocida fija la escala" grupos={[[], CENTROS!]} />,
        },
      ]}
      dibujar={{
        titulo: "Cómo se hace la lámina",
        pasos: [
          <p key="1"><strong>1. Vistas y corte.</strong> Las mínimas que definan todo. Reserva sitio para las cotas.</p>,
          <p key="2"><strong>2. Situación.</strong> Distancias entre ejes.</p>,
          <p key="3"><strong>3. Tamaños.</strong> Diámetros de fuera y de dentro.</p>,
          <p key="4"><strong>4. Alturas.</strong> Desde la cara de apoyo. Luego, escribe la escala.</p>,
        ],
        figura: (beat) => <PorPasos d={HOJA_PALANCA} beat={beat} label="La palanca, acotada paso a paso" grupos={[[], CENTROS!, [...OJOS!, ...AGUJEROS!], ALTURAS!]} />,
      }}
      lamina={{
        titulo: "Acota la palanca",
        lead: "Las vistas ya están elegidas. Deja la lámina lista para entregar.",
        pista: "Los extremos redondos no llevan largo total.",
        uso,
      }}
      papel={{
        titulo: "Hazlo a mano: tope",
        enunciado: <p>En la lámina, el largo del tope mide 45 mm y su cota real es 90. Indica la escala, dibuja a tamaño natural alzado y planta y acótalos.</p>,
        dada: { modelo: TOPE, vistas: ["alzado", "planta"], h: 340 },
        solucion: {
          modelo: TOPE, vistas: ["alzado", "planta"], h: 360, margen: [96, 60], hueco: 80,
          cotas: [
            { vista: "alzado", t: "h", de: [0, 0], a: [90, 0], lado: "abajo" },
            { vista: "alzado", t: "h", de: [0, 40], a: [30, 40], lado: "arriba" },
            { vista: "alzado", t: "v", de: [0, 0], a: [0, 40], lado: "izq" },
            { vista: "alzado", t: "v", de: [90, 0], a: [90, 15], lado: "der" },
            { vista: "planta", t: "h", de: [0, 0], a: [65, 25], lado: "abajo" },
            { vista: "planta", t: "v", de: [0, 0], a: [0, 50], lado: "izq" },
            { vista: "planta", t: "diam", c: [65, 25], r: 7, ang: 35 },
          ],
        },
        capas: ["ejes", "contorno", "ocultas", "cotas"],
        resultado: "La lámina está a 45 : 90, es decir, 1:2. A tamaño natural se dibuja a 1:1.",
        lista: ["Están las tres medidas totales.", "El taladro se sitúa por su eje.", "Ninguna cadena queda cerrada.", "Las cotas van fuera y de menor a mayor.", "La escala está escrita."],
      }}
    />
  );
}
