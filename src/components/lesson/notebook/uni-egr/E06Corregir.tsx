"use client";

import { Note } from "../primitives";
import { PasosCorte } from "./figuras";
import { LeccionLamina } from "./hojas";
import { useLamina } from "./lamina";
import { L6, LEVEL, MALA, MALA_AA } from "./tema5";
import { E06_DOUBTS } from "./tema5-dudas";
import { Visor } from "./visor";
import { Vistas } from "./vistas";

export default function E06Corregir() {
  const uso = useLamina("egr5-06", L6, { visor: true });
  return (
    <LeccionLamina
      id="egr5-06" title="Corregir una pieza mal dibujada" level={LEVEL} dudas={E06_DOUBTS}
      problema={{
        titulo: "Un corte con errores",
        texto: <p>«La pieza está mal representada: corrígela.» Te dan un corte ya dibujado. Antes de tocar nada, mira la pieza y repasa una lista.</p>,
        dibujos: [
          <Vistas key="v" modelo={MALA} vistas={["alzado", "planta"]} nombres label="Alzado y planta del soporte sin cortar" w={480} h={350} />,
          <Visor key="3d" modelo={MALA} corte={MALA_AA} label="Soporte nervado" h={320} />,
        ],
      }}
      verse={[
        {
          titulo: "Los tres fallos que se repiten", eyebrow: "qué buscar",
          textos: [
            <p key="a"><strong>Ocultas dentro del corte.</strong> Sobran: lo que ocultaban ya se ve.</p>,
            <p key="b"><strong>Falta la arista del fondo</strong> de un cambio de diámetro.</p>,
            <p key="c"><strong>Nervios rayados.</strong> Van en blanco si el plano los corta a lo largo.</p>,
            <Note key="d">La cuarta imagen es la correcta.</Note>,
          ],
          figura: (beat) => (
            <PasosCorte modelo={MALA} vistas={["alzado", "planta"]} cortes={[MALA_AA]} beat={beat} label="Fallos típicos de un corte y su forma correcta"
              pasos={[{ marca: "ocultas" }, { marca: "sinFondo" }, { marca: "fondo" }, {}]} />
          ),
        },
      ]}
      dibujar={{
        titulo: "Lista de repaso",
        pasos: [
          <p key="1"><strong>1. Plano.</strong> ¿Pasa por los ejes y está indicado?</p>,
          <p key="2"><strong>2. Ocultas.</strong> En la vista cortada no queda ninguna.</p>,
          <p key="3"><strong>3. Aristas.</strong> Recorre cada agujero de arriba abajo: cada cambio de diámetro deja una línea.</p>,
          <p key="4"><strong>4. Rayado.</strong> Solo lo macizo; nervios en blanco; misma inclinación.</p>,
          <p key="5"><strong>5. Ejes.</strong> Todo agujero y toda forma redonda lleva el suyo.</p>,
        ],
        figura: (beat) => (
          <PasosCorte modelo={MALA} vistas={["alzado", "planta"]} cortes={[MALA_AA]} beat={beat} label="Repaso de un corte"
            pasos={[{ capas: { rayado: false } }, { marca: "ocultas" }, { marca: "fondo" }, {}, {}]} />
        ),
      }}
      lamina={{
        titulo: "Corrige este corte",
        lead: "El alzado tiene tres tipos de error. Cambia o borra las líneas que estén mal y arregla el rayado.",
        pista: "Elige una herramienta y pulsa sobre la línea o la zona.",
        uso,
      }}
    />
  );
}
