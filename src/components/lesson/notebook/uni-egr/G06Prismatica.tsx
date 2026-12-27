"use client";

import { Note } from "../primitives";
import { AbrirPieza, AntesDespues, PasosCorte } from "./figuras";
import { LeccionLamina } from "./hojas";
import { useLamina } from "./lamina";
import { CENTRO, L6, LEVEL, MORDAZA } from "./tema7";
import { G06_DOUBTS } from "./tema7-dudas";
import { Visor } from "./visor";
import { Vistas } from "./vistas";

export default function G06Prismatica() {
  const uso = useLamina("egr7-06", L6, { visor: true });
  return (
    <LeccionLamina
      id="egr7-06" title="Despiece de una pieza prismática" level={LEVEL} dudas={G06_DOUBTS}
      problema={{
        titulo: "La base de una mordaza",
        texto: <p>Bases y mordazas no son de revolución: piden dos o tres vistas, un corte bien elegido y, a veces, un corte parcial.</p>,
        dibujos: [<Vistas key="v" modelo={MORDAZA} vistas={["alzado", "planta"]} nombres label="Alzado y planta de la base" w={480} h={340} />, <Visor key="3d" modelo={MORDAZA} corte={CENTRO} label="Base de mordaza" h={340} />],
      }}
      verse={[
        {
          titulo: "Dónde cortar", eyebrow: "el plano del husillo",
          textos: [
            <p key="a">La rosca del husillo es lo más difícil de leer: el plano va por su eje.</p>,
            <p key="b">Se retira la mitad de delante.</p>,
            <p key="c">Lo que queda enseña el agujero roscado y los dos apoyos.</p>,
          ],
          figura: (beat) => <AbrirPieza modelo={MORDAZA} corte={CENTRO} beat={beat} />,
        },
        {
          titulo: "El alzado, antes y después", eyebrow: "qué cambia",
          textos: [
            <p key="a">Sin cortar, todo lo interesante está a trazos.</p>,
            <p key="b">La rosca pasa a verse.</p>,
            <p key="c">Se raya la L y el apoyo, que son una sola pieza.</p>,
            <p key="d">Los taladros de la base no los toca el plano: quedan definidos en la planta.</p>,
          ],
          figura: (beat) => <AntesDespues modelo={MORDAZA} corte={CENTRO} beat={beat} />,
        },
      ]}
      dibujar={{
        titulo: "Cómo se saca una pieza prismática",
        pasos: [
          <p key="1"><strong>1. Posición.</strong> La de trabajo, con la forma más clara en el alzado.</p>,
          <p key="2"><strong>2. Contorno.</strong> Quita las piezas vecinas y cierra las líneas que tapaban.</p>,
          <p key="3"><strong>3. Planta y corte.</strong> Alineados. El plano, por lo más difícil.</p>,
          <p key="4"><strong>4. Rayado y cotas.</strong> Un solo rayado en toda la pieza.</p>,
          <Note key="5" tone="red">Fallo típico: dejar el hueco donde iba el husillo sin su rosca.</Note>,
        ],
        figura: (beat) => (
          <PasosCorte modelo={MORDAZA} vistas={["alzado", "planta"]} cortes={[CENTRO]} beat={beat} label="Despiece de la base paso a paso"
            pasos={[{ capas: { contorno: false, rayado: false } }, { capas: { rayado: false }, titulo: false }, { capas: { rayado: false } }, {}, {}]} />
        ),
      }}
      lamina={{
        titulo: "Elige el corte y dibújalo",
        lead: "Elige el plano; después cambia las líneas del alzado y raya.",
        pista: "Puedes girar la pieza para buscar los agujeros.",
        uso,
      }}
    />
  );
}
