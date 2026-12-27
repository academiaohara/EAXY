"use client";

import { Fragment } from "react";
import { Note } from "../primitives";
import { PasosCorte } from "./figuras";
import { LeccionLamina } from "./hojas";
import { useLamina } from "./lamina";
import { BRIDA3, BRIDA3_AA, DOS_PLANOS, DOS_PLANOS_AA, L3, LEVEL } from "./tema5";
import { E03_DOUBTS } from "./tema5-dudas";
import { Visor } from "./visor";
import { Vistas } from "./vistas";

export default function E03PlanosGirado() {
  const uso = useLamina("egr5-03", L3, { visor: true });
  return (
    <LeccionLamina
      id="egr5-03" title="Corte por varios planos y corte girado" level={LEVEL} dudas={E03_DOUBTS}
      problema={{
        titulo: "Los agujeros no están en línea",
        texto: <p>«Dale el corte que mejor la defina.» En la planta, los dos agujeros están a distinta profundidad: ningún plano recto pasa por los dos ejes.</p>,
        dibujos: [
          <Vistas key="v" modelo={DOS_PLANOS} vistas={["alzado", "planta"]} nombres label="Alzado y planta de la placa" w={480} h={350} />,
          <Visor key="3d" modelo={DOS_PLANOS} corte={DOS_PLANOS_AA} label="Placa con dos agujeros" h={320} />,
        ],
      }}
      verse={[
        {
          titulo: "Planos paralelos", eyebrow: "corte quebrado",
          textos: [
            <p key="a">El plano avanza hasta pasar el primer agujero y <strong>salta</strong> hasta el segundo.</p>,
            <p key="b">En la planta se marca la traza quebrada, con trazo grueso en los extremos y en los quiebros, flechas y letras.</p>,
            <Fragment key="c">
              <p>En el alzado los dos agujeros salen juntos, como si fuera un solo plano.</p>
              <Note tone="red">El salto no dibuja ninguna línea en el corte.</Note>
            </Fragment>,
          ],
          figura: (beat) => beat === 0
            ? <Vistas modelo={DOS_PLANOS} vistas={["alzado", "planta"]} label="Placa sin cortar" />
            : <PasosCorte modelo={DOS_PLANOS} vistas={["alzado", "planta"]} cortes={[DOS_PLANOS_AA]} beat={beat - 1} label="Corte por dos planos paralelos" pasos={[{ capas: { rayado: false } }, {}]} />,
        },
        {
          titulo: "Corte girado", eyebrow: "piezas de revolución",
          textos: [
            <p key="a">Tres taladros a 120°. Un plano vertical solo corta el de arriba: abajo no pasa por ninguno.</p>,
            <p key="b">El segundo plano sale del eje y busca otro taladro. Aquí forma 60° con la vertical inferior.</p>,
            <Fragment key="c">
              <p>Esa parte <strong>se gira</strong> hasta el plano del dibujo. El taladro aparece abajo, a su distancia real del eje.</p>
              <Note>Así el alzado enseña el diámetro de la circunferencia de taladros.</Note>
            </Fragment>,
          ],
          figura: (beat) => beat === 0
            ? <Vistas modelo={BRIDA3} vistas={["alzado", "perfil"]} label="Brida sin cortar" />
            : <PasosCorte modelo={BRIDA3} vistas={["alzado", "perfil"]} cortes={[BRIDA3_AA]} beat={beat - 1} label="Corte girado de una brida de tres taladros" pasos={[{ capas: { rayado: false } }, {}]} />,
        },
      ]}
      dibujar={{
        titulo: "Cómo se dibuja",
        pasos: [
          <p key="1"><strong>1. Marca los ejes</strong> que tiene que enseñar el corte.</p>,
          <p key="2"><strong>2. Traza el plano</strong> por ellos. Quiebra solo donde haya material, nunca por un agujero.</p>,
          <p key="3"><strong>3. Dibuja la vista cortada</strong> como si los tramos fueran uno solo.</p>,
          <p key="4"><strong>4. Raya</strong> igual en todos los tramos: es la misma pieza.</p>,
          <p key="5"><strong>5. Escribe A-A</strong> en la traza y sobre el corte.</p>,
          <Note key="6" tone="red">Si el corte es girado, no proyectes el taladro tal como se ve: primero gíralo.</Note>,
        ],
        figura: (beat) => (
          <PasosCorte modelo={DOS_PLANOS} vistas={["alzado", "planta"]} cortes={[DOS_PLANOS_AA]} beat={beat} label="Corte quebrado paso a paso"
            pasos={[{ capas: { contorno: false, rayado: false, corte: false }, titulo: false }, { capas: { contorno: false, rayado: false }, titulo: false }, { capas: { rayado: false }, titulo: false }, { titulo: false }, {}, {}]} />
        ),
      }}
      lamina={{
        titulo: "Elige el corte de esta base",
        lead: "Elige el corte que enseñe los dos agujeros. Después cambia las líneas del alzado y raya.",
        pista: "Primero el botón del corte; luego una herramienta y pulsa sobre la línea o la zona.",
        uso,
      }}
      papel={{
        titulo: "Hazlo a mano",
        enunciado: <p>Dibuja la brida con un corte girado: alzado A-A y perfil con la traza. Los tres taladros van a 120°.</p>,
        dada: { modelo: BRIDA3, vistas: ["alzado", "perfil"], cotas: [
          { vista: "alzado", t: "h", de: [0, -50], a: [44, -26], lado: "abajo" }, { vista: "alzado", t: "v", de: [0, -50], a: [0, 50], lado: "izq", pre: "Ø" },
        ], h: 330 },
        solucion: { modelo: BRIDA3, vistas: ["alzado", "perfil"], cortes: [BRIDA3_AA], h: 330 },
        lista: ["La traza del perfil quiebra en el eje.", "El corte enseña un taladro arriba y otro abajo.", "Los dos taladros están a la misma distancia del eje.", "Todo el rayado va igual."],
      }}
    />
  );
}
