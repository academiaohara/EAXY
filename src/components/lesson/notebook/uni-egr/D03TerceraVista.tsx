"use client";

import { Fragment } from "react";
import { Note } from "../primitives";
import { LeccionLamina } from "./hojas";
import { useLamina } from "./lamina";
import { L3, LEVEL, P3P, P3T } from "./tema4";
import { D03_DOUBTS } from "./tema4-dudas";
import { Diedro } from "./tema4-piezas";
import { Visor } from "./visor";

const DOS = ["alzado", "planta"] as const;

export default function D03TerceraVista() {
  const uso = useLamina("egr4-03", L3);
  return (
    <LeccionLamina
      id="egr4-03" title="Tercera vista a partir de dos" level={LEVEL} dudas={D03_DOUBTS}
      problema={{
        titulo: "Falta una vista",
        texto: <p>«Con el alzado y la planta, dibuja el perfil izquierdo.» No hace falta imaginar toda la pieza de golpe: el perfil se <strong>construye</strong> con las alturas de una vista y los fondos de la otra.</p>,
        dibujos: [
          <Diedro key="d" modelo={P3T} label="Alzado y planta, con el perfil por dibujar" ver={DOS} />,
          <Visor key="3d" modelo={P3T} label="Peana en L" h={340} />,
        ],
      }}
      verse={[
        {
          titulo: "La recta a 45°", eyebrow: "llevar los fondos",
          textos: [
            <p key="a">Pasa en horizontal cada <strong>altura</strong> del alzado hacia el sitio del perfil.</p>,
            <p key="b">Lleva cada <strong>fondo</strong> de la planta hasta una recta a 45°, y allí súbelo.</p>,
            <p key="c">Donde se cruzan las guías están los vértices. Se unen solo los que son de la misma cara.</p>,
          ],
          figura: (beat) => (
            <Diedro modelo={P3T} label="Construcción del perfil con la recta a 45 grados" ver={beat >= 2 ? undefined : DOS} nombres={false}
              alturas={[0, 12, 45]} fondos={beat >= 1 ? [0, 20, 25, 50] : undefined} />
          ),
        },
        {
          titulo: "Vista u oculta", eyebrow: "qué tapa a qué",
          textos: [
            <p key="a">El perfil izquierdo se mira <strong>desde la izquierda</strong>. Lo primero que encuentras es lo que está más a la izquierda en el alzado.</p>,
            <Fragment key="b">
              <p>El rebaje está a la derecha de la pieza: queda detrás, así que sus aristas van <strong>a trazos</strong>, salvo las que coinciden con el contorno.</p>
              <Note>Comprueba en el alzado qué hay delante de cada arista, mirando de izquierda a derecha.</Note>
            </Fragment>,
          ],
          figura: (beat) => <Diedro modelo={P3T} label="El perfil, sin y con las líneas ocultas" ocultas={beat >= 1} nombres={false} />,
        },
      ]}
      dibujar={{
        titulo: "Cómo se saca la tercera vista",
        pasos: [
          <p key="1"><strong>1. Lee las dos vistas</strong> y empareja cada línea de una con la de la otra.</p>,
          <p key="2"><strong>2. Alturas</strong>: horizontales desde el alzado.</p>,
          <p key="3"><strong>3. Fondos</strong>: desde la planta a la recta a 45° y hacia arriba.</p>,
          <p key="4"><strong>4. Une</strong> por caras y decide qué es visto y qué oculto.</p>,
        ],
        figura: (beat) => (
          <Diedro modelo={P3T} label="La tercera vista, paso a paso" ver={beat >= 3 ? undefined : DOS} alturas={beat >= 1 ? [0, 12, 45] : undefined} fondos={beat >= 2 ? [0, 20, 25, 50] : undefined} />
        ),
      }}
      lamina={{
        titulo: "Dibuja el perfil izquierdo",
        lead: "Delante hay un escalón plano y después una rampa que sube hasta lo alto. Saca el perfil, con las ocultas.",
        pista: "Sin pieza en 3D, como en el examen. Marca el principio y el final de cada línea.",
        uso,
      }}
      papel={{
        titulo: "Hazlo a mano: tope con rampa",
        enunciado: <p>Copia el alzado y la planta a escala 1:1 y añade el perfil izquierdo. La pieza mide 70 × 60 × 45; delante tiene una rampa que sube de 15 a 25 de altura en 40 de fondo.</p>,
        dada: { modelo: P3P, vistas: ["alzado", "planta"], h: 340 },
        solucion: { modelo: P3P, vistas: ["alzado", "planta", "perfil"], h: 340 },
        capas: ["contorno", "ocultas"],
        lista: [
          "La recta a 45° pasa las medidas de planta a perfil sin cambiarlas.",
          "La parte delantera, la baja, queda a la derecha del perfil.",
          "El hueco de la izquierda se ve entero: sus aristas van con línea vista.",
          "No falta ninguna arista de la rampa.",
        ],
      }}
    />
  );
}
