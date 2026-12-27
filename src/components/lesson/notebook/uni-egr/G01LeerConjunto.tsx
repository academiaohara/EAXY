"use client";

import { Note } from "../primitives";
import { ListaPiezas } from "./conjunto";
import { LeccionLamina } from "./hojas";
import { useLamina } from "./lamina";
import { AA, L1, LEVEL, TENSOR } from "./tema7";
import { G01_DOUBTS } from "./tema7-dudas";
import { Tensor } from "./tema7-piezas";
import { Visor } from "./visor";

export const LISTA_TENSOR = [
  [1, "Soporte", 1, "Fundición"], [2, "Eje", 1, "Acero"], [3, "Casquillo", 1, "Bronce"],
  [4, "Polea", 1, "Fundición"], [5, "Arandela", 1, "Normalizada"], [6, "Tuerca M12", 1, "Normalizada"],
] as const;

export default function G01LeerConjunto() {
  const uso = useLamina("egr7-01", L1);
  return (
    <LeccionLamina
      id="egr7-01" title="Leer un conjunto" level={LEVEL} dudas={G01_DOUBTS}
      problema={{
        titulo: "Seis piezas en un solo dibujo",
        texto: <p>«Del conjunto dado, dibuja el despiece de la marca indicada.» Antes de dibujar nada hay que saber dónde empieza y dónde acaba cada pieza.</p>,
        dibujos: [<Tensor key="t" />, <Visor key="v" modelo={TENSOR} corte={AA} label="Polea tensora" h={330} />],
      }}
      verse={[
        {
          titulo: "El rayado separa las piezas", eyebrow: "una pieza, un rayado",
          textos: [
            <p key="a">El <strong>soporte</strong> (1) sale arriba y abajo del agujero. Mismo rayado: es una sola pieza.</p>,
            <p key="b">El <strong>casquillo</strong> (3) lo toca, pero cambia la inclinación o la separación del rayado: es otra.</p>,
            <p key="c">La <strong>polea</strong> (4) rodea al casquillo. Sus dos zonas, con su propio rayado, son la misma pieza.</p>,
          ],
          figura: (beat) => <Tensor solo={[0, 2, 3][beat]} />,
        },
        {
          titulo: "Lo que no se raya", eyebrow: "piezas enteras",
          textos: [
            <p key="a">El <strong>eje</strong> (2) va en blanco: a lo largo no se corta.</p>,
            <p key="b">Tampoco la <strong>arandela</strong> (5) ni la <strong>tuerca</strong> (6).</p>,
            <div key="c">
              <p>La lista de piezas dice cuántas hay de cada una y cuáles se compran hechas.</p>
              <ListaPiezas filas={LISTA_TENSOR} />
            </div>,
          ],
          figura: (beat) => <Tensor solo={[1, 4, 5][beat]} />,
        },
      ]}
      dibujar={{
        titulo: "Cómo se lee un conjunto",
        pasos: [
          <p key="1"><strong>1. Qué es.</strong> Mira el título y la lista: para qué sirve el aparato.</p>,
          <p key="2"><strong>2. La pieza base.</strong> Localiza la que está fija y sostiene al resto.</p>,
          <p key="3"><strong>3. Pieza a pieza.</strong> Sigue cada rayado hasta cerrar su contorno.</p>,
          <p key="4"><strong>4. Qué se mueve.</strong> Di qué gira o desliza y sobre qué.</p>,
          <p key="5"><strong>5. Montaje.</strong> Enumera el orden: eje, casquillo, polea, arandela y tuerca.</p>,
          <Note key="6" tone="red">Un hueco blanco dentro de una zona rayada es un agujero, no otra pieza.</Note>,
        ],
        figura: (beat) => <Tensor marcas={beat < 2 ? beat : 6} solo={[undefined, 0, 3, 3, 1, 5][beat]} />,
      }}
      lamina={{
        titulo: "Aísla la polea",
        lead: "Raya todas las zonas que son de la polea (marca 4) y ninguna más.",
        pista: "Elige «rayar» y pulsa sobre cada zona.",
        uso,
      }}
    />
  );
}
