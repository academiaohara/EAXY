"use client";

import { Note } from "../primitives";
import { LeccionLamina } from "./hojas";
import { LEVEL, PIEZA3, UTIL } from "./tema8";
import { H03_DOUBTS } from "./tema8-dudas";
import { HojaA4, useRetoVentana } from "./tema8-piezas";

export default function H03Papel() {
  const uso = useRetoVentana("egr8-03");
  return (
    <LeccionLamina
      id="egr8-03" title="Espacio papel, ventana y escala" level={LEVEL} dudas={H03_DOUBTS}
      problema={{
        titulo: "La pieza no cabe en el A4",
        texto: <p>Las vistas ocupan {PIEZA3.ancho} × {PIEZA3.alto} mm. En Modelo se dibujan a tamaño natural; el A4 con márgenes y cajetín solo deja {UTIL.ancho} × {UTIL.alto} mm. La escala la pone la ventana, no el dibujo.</p>,
        dibujos: [
          <HojaA4 key="a" escala="1:1" paso={2} label="Las vistas a tamaño natural se salen de la hoja" />,
          <HojaA4 key="b" escala="1:2" paso={4} label="Las vistas a escala 1:2 caben y se acotan" />,
        ],
      }}
      verse={[{
        titulo: "Modelo y papel", eyebrow: "presentación Plano",
        textos: [
          <p key="a">En el <strong>espacio papel</strong> se prepara la presentación: impresora Microsoft Print to PDF.pc3, A4 vertical, márgenes y cajetín a tamaño real.</p>,
          <p key="b">Una <strong>ventana gráfica</strong> (VMULT) es un hueco en el papel que deja ver lo dibujado en Modelo.</p>,
          <p key="c">La ventana tiene su escala: con 1:2, cada 2 mm de la pieza ocupan 1 mm de papel. Fíjala y bloquea la ventana.</p>,
          <p key="d">Se acota <strong>en el papel</strong>, enganchando en las vistas. La cifra sigue siendo la medida real.</p>,
        ],
        figura: (beat) => <HojaA4 escala="1:2" marcoVentana={beat === 1 || beat === 2} paso={beat + 1} label="La presentación paso a paso" />,
      }]}
      dibujar={{
        titulo: "Cómo se calcula la escala",
        pasos: [
          <p key="1"><strong>1. Hueco útil.</strong> Ancho: 210 − 20 − 10 = 180. Alto: 297 − 10 − 10 − cajetín (40) = 237.</p>,
          <p key="2"><strong>2. Tamaño de las vistas</strong> en Modelo, de extremo a extremo y contando la separación.</p>,
          <p key="3"><strong>3. Prueba escalas normalizadas</strong> de mayor a menor: 2:1, 1:1, 1:2, 1:5. Multiplica ancho y alto.</p>,
          <p key="4"><strong>4. Quédate con la primera que quepa</strong> dejando sitio para las cotas.</p>,
          <p key="5"><strong>5. En la ventana:</strong> ZOOM 1/2xp (o la lista de escalas), y escribe 1:2 en el cajetín.</p>,
          <Note key="6" tone="red">No escales la pieza con ESCALA: las cotas saldrían mal.</Note>,
        ],
        figura: (beat) => <HojaA4 escala={beat < 2 ? "1:1" : "1:2"} paso={beat < 1 ? 1 : beat < 4 ? 2 : 4} label="Comprobación de la escala en la hoja" />,
      }}
      lamina={{
        titulo: "Deja la hoja lista para el PDF",
        lead: "Pulsa cada ficha: elige la escala de la ventana, escríbela en el cajetín y decide qué pasa con el marco.",
        pista: "La hoja cambia según eliges.",
        uso,
      }}
    />
  );
}
