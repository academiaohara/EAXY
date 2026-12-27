"use client";

import { Formula, Note } from "../primitives";
import { PasosCorte } from "./figuras";
import { LeccionLamina } from "./hojas";
import { useLamina } from "./lamina";
import { AA, L4, LEVEL, RUEDA_1, TAPA } from "./tema7";
import { G04_DOUBTS } from "./tema7-dudas";
import { RuedaCortada, RuedaDeLado } from "./tema7-piezas";
import { Visor } from "./visor";
import { Vistas } from "./vistas";

export default function G04Revolucion() {
  const uso = useLamina("egr7-04", L4, { lado: <RuedaDeLado /> });
  return (
    <LeccionLamina
      id="egr7-04" title="Despiece de una pieza de revolución" level={LEVEL} dudas={G04_DOUBTS}
      problema={{
        titulo: "Saca la rueda dentada",
        texto: <p>Ruedas, poleas, tapas y casquillos caen en todos los despieces. Se resuelven igual: un alzado cortado y, si hay taladros, la vista de lado.</p>,
        dibujos: [<Vistas key="v" modelo={RUEDA_1} vistas={["alzado", "perfil"]} nombres label="Alzado y perfil de la rueda, sin cortar" w={480} h={330} />, <Visor key="3d" modelo={RUEDA_1} corte={AA} label="Rueda" h={330} />],
      }}
      verse={[
        {
          titulo: "Los dientes no se rayan", eyebrow: "rueda dentada",
          textos: [
            <p key="a">El plano pasa por el eje. Se raya el cuerpo de la rueda.</p>,
            <p key="b">Los <strong>dientes</strong>, desde el diámetro de fondo hasta el exterior, quedan en blanco.</p>,
            <div key="c">
              <p>El <strong>primitivo</strong> va a trazo y punto, en las dos vistas. Con módulo m y z dientes:</p>
              <Formula tex={String.raw`d_p = m\,z \quad d_e = m\,(z+2) \quad d_f = m\,(z-2{,}5)`} />
            </div>,
          ],
          figura: (beat) => <RuedaCortada rayado primitiva={beat === 2} />,
        },
      ]}
      dibujar={{
        titulo: "Cómo se saca una pieza de revolución",
        pasos: [
          <p key="1"><strong>1. Eje.</strong> Trázalo primero, con el mismo sentido que en el conjunto.</p>,
          <p key="2"><strong>2. Contorno.</strong> Sigue su rayado y completa lo que tapaban otras piezas.</p>,
          <p key="3"><strong>3. Agujeros.</strong> Los que solo se ven de lado exigen la segunda vista.</p>,
          <p key="4"><strong>4. Rayado y primitivo.</strong> Después, las cotas: los diámetros, sobre el corte.</p>,
          <Note key="5" tone="red">No copies nada de las piezas vecinas: ni el vástago ni los tornillos son de tu pieza.</Note>,
        ],
        figura: (beat) => (
          <PasosCorte modelo={TAPA} vistas={["alzado", "perfil"]} cortes={[AA]} beat={beat} label="Despiece de una tapa paso a paso"
            pasos={[{ capas: { contorno: false, rayado: false } }, { capas: { rayado: false, ejes: true }, titulo: false }, { capas: { rayado: false } }, {}, {}]} />
        ),
      }}
      lamina={{
        titulo: "Corta la rueda",
        lead: "El alzado está sin cortar. Conviértelo en corte: líneas y rayado. Los dientes, como manda la norma.",
        pista: "A la derecha tienes la vista de lado.",
        uso,
      }}
      papel={{
        titulo: "Hazlo a mano: una tapa",
        enunciado: <p>Dibuja a 1:1 la tapa en alzado cortado y vista de lado, y acótala.</p>,
        dada: { modelo: TAPA, vistas: ["alzado", "perfil"] },
        solucion: {
          modelo: TAPA, vistas: ["alzado", "perfil"], cortes: [AA], h: 360,
          cotas: [
            { vista: "alzado", t: "v", de: [0, -15], a: [0, 15], lado: "izq", pre: "Ø" },
            { vista: "alzado", t: "v", de: [0, -40], a: [0, 40], lado: "izq", nivel: 2, pre: "Ø" },
            { vista: "alzado", t: "v", de: [26, -9], a: [26, 9], lado: "der", pre: "Ø" },
            { vista: "alzado", t: "v", de: [26, -22], a: [26, 22], lado: "der", nivel: 2, pre: "Ø" },
            { vista: "alzado", t: "h", de: [0, -40], a: [10, -40], lado: "abajo" },
            { vista: "alzado", t: "h", de: [0, -40], a: [26, -22], lado: "abajo", nivel: 2 },
            { vista: "alzado", t: "h", de: [0, 40], a: [8, 15], lado: "arriba" },
            { vista: "perfil", t: "diam", c: [-31, 0], r: 4.5, ang: 130, texto: "4 × Ø9" },
            { vista: "perfil", t: "diam", c: [0, 0], r: 31, ang: 45, largo: 40 },
          ],
        },
        lista: ["El eje está en las dos vistas.", "El alojamiento de la boca izquierda lleva diámetro y profundidad.", "Los taladros están repartidos en un círculo acotado.", "Ninguna cota repetida."],
      }}
    />
  );
}
