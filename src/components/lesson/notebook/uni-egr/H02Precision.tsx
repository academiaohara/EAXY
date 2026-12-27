"use client";

import { Note } from "../primitives";
import { LeccionLamina } from "./hojas";
import { LEVEL, PLACA2, PLACA2_INICIO, ch, cr, cv, type Item } from "./tema8";
import { H02_DOUBTS } from "./tema8-dudas";
import { Plano, useRetoOrdenes } from "./tema8-piezas";

const FIN: Item[] = [
  ...PLACA2[PLACA2.length - 1]!.items,
  ch([-60, -18], [60, -18], -42, "120"), cv([-48, -30], [-48, 30], -70, "60"), ch([-40, 0], [0, 0], 38, "40"), ch([0, 0], [40, 0], 38, "40"),
  cr([0, 0], 14, 145, "Ø28"), cr([40, 0], 7, 55, "2 × Ø14"), cr([-48, 18], 12, 120, "R12"),
];
const CAJA = [-84, -48, 84, 46] as const;

export default function H02Precision() {
  const uso = useRetoOrdenes("egr8-02");
  return (
    <LeccionLamina
      id="egr8-02" title="Dibujar con precisión y editar" level={LEVEL} dudas={H02_DOUBTS}
      problema={{
        titulo: "A ojo no se dibuja",
        texto: <p>En el examen las medidas tienen que ser exactas, porque luego se acotan solas: si la línea mide 119,7, la cota dirá 119,7. Esta placa se hace con siete órdenes y ningún cálculo.</p>,
        dibujos: [
          <Plano key="a" grupos={[FIN]} caja={CAJA} label="Placa acotada de 120 por 60" />,
          <Plano key="b" grupos={[PLACA2_INICIO]} caja={CAJA} label="Punto de partida: los dos ejes" />,
        ],
      }}
      verse={[{
        titulo: "Dar puntos exactos", eyebrow: "coordenadas y referencias",
        textos: [
          <p key="a"><strong>Absolutas</strong>: <em>x,y</em> desde el origen. <strong>Relativas</strong>: <em>@dx,dy</em> desde el último punto. <strong>Polares</strong>: <em>@distancia&lt;ángulo</em>.</p>,
          <p key="b">El decimal es el <strong>punto</strong>; la coma separa x de y. RECTANG con 0,0 y @120,60 hace el contorno de una vez.</p>,
          <p key="c">Para enganchar en un sitio exacto, activa la <strong>referencia a objetos</strong>: punto final, punto medio, centro, intersección y tangente.</p>,
          <Note key="d">Con ORTO las líneas salen horizontales o verticales y basta teclear la longitud.</Note>,
        ],
        figura: (beat) => (
          <Plano label="Contorno por coordenadas y centros por referencia" hasta={beat + 1} caja={[-20, -22, 140, 78]}
            grupos={[
              [{ k: "t", p: [0, -8], t: "0,0" }, { k: "c", o: [0, 0], r: 2, c: "Aristas" }],
              [{ k: "l", a: [0, 0], b: [120, 0], c: "Aristas" }, { k: "l", a: [120, 0], b: [120, 60], c: "Aristas" }, { k: "l", a: [120, 60], b: [0, 60], c: "Aristas" }, { k: "l", a: [0, 60], b: [0, 0], c: "Aristas" }, { k: "t", p: [120, 68], t: "@120,60" }],
              [{ k: "l", a: [0, 30], b: [120, 30], c: "Ejes" }, { k: "l", a: [60, 0], b: [60, 60], c: "Ejes" }, { k: "c", o: [60, 30], r: 14, c: "Aristas" }],
              [{ k: "t", p: [30, 40], t: "punto medio" }],
            ]} />
        ),
      }]}
      dibujar={{
        titulo: "Las órdenes que ahorran trabajo",
        pasos: [
          <p key="1"><strong>DESFASE</strong> copia una línea o un arco a una distancia. Sirve para situar ejes.</p>,
          <p key="2"><strong>SIMETRIA</strong> refleja lo dibujado respecto de un eje: dibuja media pieza y copia la otra.</p>,
          <p key="3"><strong>EMPALME</strong> redondea una esquina con el radio que le des. CHAFLAN la corta.</p>,
          <p key="4"><strong>RECORTA</strong> quita lo que sobra entre dos cortes, y ALARGA lleva una línea hasta otra.</p>,
          <p key="5"><strong>MATRIZ</strong> polar repite un agujero alrededor de un centro; <strong>SOMBREADO</strong> raya un contorno cerrado.</p>,
          <Note key="6" tone="red">Si SOMBREADO no encuentra el contorno, hay un hueco: dos líneas no se tocan.</Note>,
        ],
        figura: (beat) => <Plano grupos={[[PLACA2_INICIO, PLACA2[0]!.items, PLACA2[2]!.items, PLACA2[4]!.items, PLACA2[6]!.items, PLACA2[6]!.items][Math.min(beat + 1, 5)]!]} caja={CAJA} label="La placa según avanzan las órdenes" />,
      }}
      lamina={{
        titulo: "Construye la placa",
        lead: "Elige en cada paso la orden que consigue lo que se pide.",
        pista: "Si la orden no es la adecuada, el dibujo no avanza.",
        uso,
      }}
    />
  );
}
