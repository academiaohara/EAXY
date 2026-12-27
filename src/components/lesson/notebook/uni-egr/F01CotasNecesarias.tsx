"use client";

import { Fragment } from "react";
import { Note } from "../primitives";
import { useAcotar } from "./acotar";
import { cl, cd } from "./acotar-datos";
import { LeccionLamina } from "./hojas";
import { HOJA_TOPE, L1, LEVEL, TOPE } from "./tema6";
import { F01_DOUBTS } from "./tema6-dudas";
import { PorPasos } from "./tema6-piezas";
import { Visor } from "./visor";
import { Vistas } from "./vistas";

const TOTALES = [cl("alzado", "abajo", [0, 0], [90, 0]), cl("alzado", "izq", [0, 0], [0, 40]), cl("planta", "izq", [0, 0], [0, 50])];
const FORMA = [cl("alzado", "arriba", [0, 40], [30, 40]), cl("alzado", "der", [90, 0], [90, 15])];
const TALADRO = cd("planta", [65, 25], 14, 35);
const SITUACION = [cl("planta", "abajo", [0, 0], [65, 25])];
const CADENA = [cl("alzado", "arriba", [30, 40], [90, 15])];

export default function F01CotasNecesarias() {
  const uso = useAcotar("egr6-01", L1);
  return (
    <LeccionLamina
      id="egr6-01" title="Las cotas necesarias y ninguna más" level={LEVEL} dudas={F01_DOUBTS}
      problema={{
        titulo: "Acótala según normas",
        texto: <p>«Dibuja las vistas de la pieza y acótala.» Quien la fabrica no mide sobre el papel: solo lee tus cotas. Si falta una, no puede hacerla; si sobra una, puede contradecir a otra.</p>,
        dibujos: [
          <Vistas key="v" modelo={TOPE} vistas={["alzado", "planta"]} nombres label="Alzado y planta del tope, sin cotas" w={480} h={350} />,
          <Visor key="3d" modelo={TOPE} label="Tope escalonado con un taladro" h={320} />,
        ],
      }}
      verse={[
        {
          titulo: "Forma, situación y total", eyebrow: "tres preguntas",
          textos: [
            <p key="a"><strong>Totales.</strong> Largo, alto y fondo: cuánto material hace falta.</p>,
            <p key="b"><strong>Forma.</strong> Cuánto mide cada parte: el escalón, la base y el diámetro del taladro.</p>,
            <Fragment key="c">
              <p><strong>Situación.</strong> Dónde está cada parte. El taladro se sitúa por su eje, desde una cara de referencia.</p>
              <Note>En el fondo va centrado: el eje de simetría ya lo dice.</Note>
            </Fragment>,
          ],
          figura: (beat) => <PorPasos d={HOJA_TOPE} beat={beat} label="El tope, acotado en tres pasos" grupos={[TOTALES, [...FORMA, TALADRO], SITUACION]} />,
        },
        {
          titulo: "La cadena cerrada", eyebrow: "lo que sobra",
          textos: [
            <p key="a">Aquí está todo: 90 de largo, 30 de escalón, y el taladro situado a 65.</p>,
            <Fragment key="b">
              <p>Si añades 60, tienes 30 + 60 = 90: la misma información dos veces.</p>
              <Note tone="red">En una cadena de cotas se deja siempre un hueco sin acotar.</Note>
            </Fragment>,
          ],
          figura: (beat) => <PorPasos d={HOJA_TOPE} beat={beat} rojas={[1]} label="La cota que cierra la cadena" grupos={[[...TOTALES, ...FORMA, TALADRO, ...SITUACION], CADENA]} />,
        },
      ]}
      dibujar={{
        titulo: "Cómo se acota",
        pasos: [
          <p key="1"><strong>1. Totales.</strong> Una medida total en cada dirección: largo, alto y fondo.</p>,
          <p key="2"><strong>2. Forma.</strong> Parte por parte, sin acotar la que sale restando del total.</p>,
          <p key="3"><strong>3. Situación.</strong> Cada agujero por su eje, desde la misma cara de referencia.</p>,
          <p key="4"><strong>4. Repaso.</strong> Recorre cada dirección: ¿puedo calcular todo?, ¿hay algo dos veces?</p>,
        ],
        figura: (beat) => <PorPasos d={HOJA_TOPE} beat={beat} label="Procedimiento para acotar" grupos={[TOTALES, [...FORMA, TALADRO], SITUACION, []]} />,
      }}
      lamina={{
        titulo: "Acota el tope",
        lead: "Elige cada medida y di dónde va. En la lista hay medidas de sobra: no las pongas.",
        pista: "Pon las cotas que hacen falta y ninguna más.",
        uso,
      }}
    />
  );
}
