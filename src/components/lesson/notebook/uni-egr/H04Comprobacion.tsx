"use client";

import { Note } from "../primitives";
import { LeccionLamina } from "./hojas";
import { LEVEL } from "./tema8";
import { H04_DOUBTS } from "./tema8-dudas";
import { HojaA4, TablaCapas, useRetoOrden } from "./tema8-piezas";

export default function H04Comprobacion() {
  const uso = useRetoOrden("egr8-04");
  return (
    <LeccionLamina
      id="egr8-04" title="Lista de comprobación del examen" level={LEVEL} dudas={H04_DOUBTS}
      problema={{
        titulo: "Once pasos y dos archivos",
        texto: <p>El examen práctico es un plano completo: de la plantilla acadiso.dwt al archivo DWG y su PDF. Se pierden puntos por olvidos, no por cosas difíciles. Conviene seguir siempre la misma lista.</p>,
        dibujos: [<TablaCapas key="a" />, <HojaA4 key="b" escala="1:2" label="Plano terminado en A4" />],
      }}
      verse={[{
        titulo: "Los once pasos", eyebrow: "del enunciado al PDF",
        textos: [
          <p key="a"><strong>1 a 4.</strong> Plantilla acadiso.dwt; presentación «Plano» con Microsoft Print to PDF.pc3 en A4 vertical; márgenes y cajetín en la capa Cajetin, con la escala visible.</p>,
          <p key="b"><strong>5 y 6.</strong> Vistas en Modelo, cada línea en su capa; crea un estilo de cota.</p>,
          <p key="c"><strong>7 y 8.</strong> Acotar en el papel y ventanas con escala normalizada, anotada en el cajetín.</p>,
          <p key="d"><strong>9 a 11.</strong> Guarda Vistas_NOMBRE_APELLIDOS.dwg, crea el PDF sin marcos ni rejilla y sube los dos.</p>,
        ],
        figura: (beat) => <HojaA4 escala="1:2" paso={[1, 2, 4, 4][beat]!} label="El plano según avanzan los pasos" />,
      }]}
      dibujar={{
        titulo: "Cómo trabajar en el examen",
        pasos: [
          <p key="1"><strong>Primero, guarda</strong> con el nombre pedido. Después, Ctrl+S cada poco.</p>,
          <p key="2"><strong>Abre la ventana antes de acotar.</strong> Aunque el enunciado nombre antes las cotas, sin ventana no hay nada que acotar en el papel.</p>,
          <p key="3"><strong>Estilo de cota</strong> (ACOESTIL): texto de 3,5 mm y flechas de 3 mm, en la capa Cotas.</p>,
          <p key="4"><strong>Marco de la ventana</strong>: ponlo en una capa que no se imprima.</p>,
          <p key="5"><strong>Antes de entregar</strong>, abre el PDF: líneas, cotas, escala del cajetín y nada fuera de los márgenes.</p>,
          <Note key="6" tone="red">El cajetín no se acota: las medidas que da el enunciado solo sirven para dibujarlo.</Note>,
        ],
        figura: (beat) => <HojaA4 escala="1:2" marcoVentana={beat === 1 || beat === 2} paso={beat < 1 ? 2 : beat < 2 ? 3 : 4} label="Revisión del plano" />,
      }}
      lamina={{
        titulo: "Ordena el trabajo",
        lead: "Coloca los cinco bloques en un orden que se pueda hacer. Con las flechas intercambias dos filas.",
        pista: "Piensa qué necesita cada bloque para poder empezar.",
        uso,
      }}
    />
  );
}
