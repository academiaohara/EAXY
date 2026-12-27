"use client";

import { Fragment } from "react";
import { Note } from "../primitives";
import { Dos, PasosCorte } from "./figuras";
import { LeccionLamina } from "./hojas";
import { useLamina } from "./lamina";
import { CASQUILLO, CASQUILLO_MC, L2, LEVEL, MANGUITO, MANGUITO_MC, TACO, TACO_CP } from "./tema5";
import { E02_DOUBTS } from "./tema5-dudas";
import { Visor } from "./visor";
import { Vistas } from "./vistas";

export default function E02MedioCorte() {
  const uso = useLamina("egr5-02", L2, { visor: true });
  return (
    <LeccionLamina
      id="egr5-02" title="Medio corte y corte parcial" level={LEVEL} dudas={E02_DOUBTS}
      problema={{
        titulo: "Dentro y fuera en una sola vista",
        texto: <p>«Representa el manguito con el menor número de vistas.» La pieza es simétrica: las dos mitades del alzado repiten la misma información.</p>,
        dibujos: [
          <Vistas key="v" modelo={MANGUITO} vistas={["alzado", "planta"]} nombres label="Alzado y planta del manguito, con ocultas" w={480} h={350} />,
          <Visor key="3d" modelo={MANGUITO} corte={MANGUITO_MC} label="Manguito con plato" h={320} />,
        ],
      }}
      verse={[
        {
          titulo: "Medio corte", eyebrow: "piezas simétricas",
          textos: [
            <p key="a">El manguito es igual a los dos lados del eje.</p>,
            <p key="b">Se corta <strong>solo una mitad</strong>: con eje vertical, la derecha. La separación entre las dos es el propio eje, a trazo y punto, nunca una línea gruesa.</p>,
            <Fragment key="c">
              <p>La mitad izquierda queda por fuera y <strong>sin ocultas</strong>: el interior ya se ve a la derecha.</p>
              <Note>No lleva letras ni traza: se entiende solo.</Note>
            </Fragment>,
          ],
          figura: (beat) => beat === 0
            ? <Vistas modelo={MANGUITO} vistas={["alzado", "planta"]} label="Manguito sin cortar" />
            : <PasosCorte modelo={MANGUITO} vistas={["alzado", "planta"]} cortes={[MANGUITO_MC]} beat={beat - 1} label="Medio corte del manguito" pasos={[{ capas: { rayado: false } }, {}]} />,
        },
        {
          titulo: "Corte parcial", eyebrow: "un detalle suelto",
          textos: [
            <p key="a">Para un solo agujero no merece la pena cortar toda la pieza.</p>,
            <p key="b">Se rompe solo la zona que interesa. El límite es una <strong>línea fina irregular</strong>, a mano alzada.</p>,
            <Fragment key="c">
              <p>Dentro de la rotura se raya. Fuera, la pieza sigue vista por fuera.</p>
              <Note tone="red">La línea de rotura no puede coincidir con una arista.</Note>
            </Fragment>,
          ],
          figura: (beat) => (
            <Dos>
              <Vistas modelo={TACO} vistas={["alzado", "planta"]} label="Taco sin cortar, con el agujero ciego oculto" w={480} h={220} />
              <PasosCorte modelo={TACO} vistas={["alzado", "planta"]} cortes={[TACO_CP]} beat={beat} label="Corte parcial del taco" w={480} h={220}
                pasos={[{ capas: { rayado: false, corte: false, ocultas: true } }, { capas: { rayado: false } }, {}]} />
            </Dos>
          ),
        },
      ]}
      dibujar={{
        titulo: "Cómo se dibuja un medio corte",
        pasos: [
          <p key="1"><strong>1. Comprueba la simetría.</strong> Mira la planta: a los dos lados del eje hay lo mismo.</p>,
          <p key="2"><strong>2. El eje.</strong> Trázalo primero: separa la mitad vista de la cortada.</p>,
          <p key="3"><strong>3. Mitad derecha.</strong> Paredes del agujero y escalones, en grueso.</p>,
          <p key="4"><strong>4. Mitad izquierda.</strong> Solo el contorno exterior, sin ocultas.</p>,
          <p key="5"><strong>5. Raya</strong> a 45° lo cortado.</p>,
          <Note key="6" tone="red">Fallo típico: una línea gruesa sobre el eje.</Note>,
        ],
        figura: (beat) => (
          <PasosCorte modelo={CASQUILLO} vistas={["alzado", "planta"]} cortes={[CASQUILLO_MC]} beat={beat} label="Medio corte de un casquillo, paso a paso"
            pasos={[{ capas: { contorno: false, rayado: false, ejes: false, ocultas: false } }, { capas: { contorno: false, rayado: false, ocultas: false } }, { capas: { rayado: false }, marca: "fondo" }, { capas: { rayado: false } }, {}, {}]} />
        ),
      }}
      lamina={{
        titulo: "Deja este casquillo a medio corte",
        lead: "Corta solo la mitad derecha del alzado: cambia las líneas, borra las que sobren y raya.",
        pista: "Elige una herramienta y pulsa sobre la línea o la zona.",
        uso,
      }}
      papel={{
        titulo: "Hazlo a mano",
        enunciado: <p>Dibuja el taco con un corte parcial que enseñe el agujero ciego, con su punta de 120°.</p>,
        dada: { modelo: TACO, vistas: ["alzado", "planta"], cotas: [
          { vista: "alzado", t: "h", de: [0, 0], a: [100, 0], lado: "abajo" }, { vista: "alzado", t: "v", de: [0, 0], a: [0, 40], lado: "izq" },
          { vista: "planta", t: "h", de: [0, 0], a: [25, 20], lado: "abajo" }, { vista: "planta", t: "diam", c: [25, 20], r: 8, ang: 40 },
        ], h: 330 },
        solucion: { modelo: TACO, vistas: ["alzado", "planta"], cortes: [TACO_CP], h: 330 },
        lista: ["La rotura es fina e irregular.", "El fondo del agujero acaba en punta de 120°.", "Solo se raya dentro de la rotura.", "No quedan ocultas del agujero."],
      }}
    />
  );
}
