"use client";

import { Fragment } from "react";
import { Note } from "../primitives";
import { AntesDespues, PasosCorte } from "./figuras";
import { LeccionLamina } from "./hojas";
import { useLamina } from "./lamina";
import { APOYO, APOYO_AA, CASQ_EJE, CASQ_EJE_AA, L4, LEVEL } from "./tema5";
import { E04_DOUBTS } from "./tema5-dudas";
import { Visor } from "./visor";
import { Vistas } from "./vistas";

export default function E04NoSeCorta() {
  const uso = useLamina("egr5-04", L4, { visor: true });
  return (
    <LeccionLamina
      id="egr5-04" title="Lo que no se corta" level={LEVEL} dudas={E04_DOUBTS}
      problema={{
        titulo: "El plano pasa por un nervio",
        texto: <p>«Dibuja el alzado en corte.» El plano que pasa por el agujero atraviesa también los dos nervios. Si los rayas, el apoyo parece un bloque macizo.</p>,
        dibujos: [
          <Vistas key="v" modelo={APOYO} vistas={["alzado", "planta"]} nombres label="Alzado y planta del apoyo con nervios" w={480} h={350} />,
          <Visor key="3d" modelo={APOYO} corte={APOYO_AA} label="Apoyo con nervios" h={320} />,
        ],
      }}
      verse={[
        {
          titulo: "Los nervios no se rayan", eyebrow: "cortados a lo largo",
          textos: [
            <p key="a">Un nervio es una pared delgada que refuerza. Parte del mismo alzado sin cortar.</p>,
            <p key="b">Al cortar, el agujero pasa a línea vista.</p>,
            <p key="c">Se raya el material macizo, pero <strong>el nervio queda en blanco</strong>, separado por sus aristas.</p>,
            <Fragment key="d">
              <p>Así se sigue viendo que es una pared fina y no parte del cilindro.</p>
              <Note>Si el plano lo cruzara de través, sí se rayaría.</Note>
            </Fragment>,
          ],
          figura: (beat) => <AntesDespues modelo={APOYO} corte={APOYO_AA} beat={beat} />,
        },
        {
          titulo: "Ejes, tornillos y chavetas", eyebrow: "piezas enteras",
          textos: [
            <p key="a">Un casquillo con su eje dentro, en un conjunto.</p>,
            <p key="b">El plano pasa por los dos, pero el eje es macizo y cortarlo no enseña nada: se dibuja <strong>entero</strong>.</p>,
            <Fragment key="c">
              <p>Solo se raya el casquillo. Igual con tornillos, tuercas, arandelas, chavetas, remaches y bolas.</p>
              <Note tone="red">Tampoco se rayan los radios de una rueda ni los dientes de un engranaje.</Note>
            </Fragment>,
          ],
          figura: (beat) => (
            <PasosCorte modelo={CASQ_EJE} vistas={["alzado", "perfil"]} cortes={[CASQ_EJE_AA]} beat={beat} label="Casquillo cortado con su eje entero"
              pasos={[{ capas: { rayado: false, corte: false } }, { capas: { rayado: false } }, {}]} />
          ),
        },
      ]}
      dibujar={{
        titulo: "Cómo se decide qué se raya",
        pasos: [
          <p key="1"><strong>1. Localiza en la planta</strong> nervios, ejes y tornillos que toque el plano.</p>,
          <p key="2"><strong>2. Dibuja todas las aristas</strong> del corte, incluidas las que separan el nervio.</p>,
          <p key="3"><strong>3. Raya las zonas macizas.</strong></p>,
          <p key="4"><strong>4. Deja en blanco</strong> el nervio cortado a lo largo y las piezas macizas normalizadas.</p>,
          <Note key="5" tone="red">Es el error que se busca en los ejercicios de corregir.</Note>,
        ],
        figura: (beat) => (
          <PasosCorte modelo={APOYO} vistas={["alzado", "planta"]} cortes={[APOYO_AA]} beat={beat} label="Corte de un apoyo con nervios, paso a paso"
            pasos={[{ capas: { contorno: false, rayado: false } }, { capas: { rayado: false } }, {}, {}, {}]} />
        ),
      }}
      lamina={{
        titulo: "Raya esta escuadra",
        lead: "El alzado ya está cortado por el eje del agujero. Raya solo lo que deba llevar rayado.",
        pista: "Pulsa sobre cada zona que se raya. Vuelve a pulsar para quitarla.",
        uso,
      }}
    />
  );
}
