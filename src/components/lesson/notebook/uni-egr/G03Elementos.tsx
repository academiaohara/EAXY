"use client";

import { Note } from "../primitives";
import { Elemento, useFichas, type Diana, type TipoElemento } from "./conjunto";
import { LeccionLamina } from "./hojas";
import { AA, FICHAS3, LEVEL, MONTAJE } from "./tema7";
import { G03_DOUBTS } from "./tema7-dudas";
import { Montado } from "./tema7-piezas";
import { Visor } from "./visor";

const NOMBRE: Record<string, string> = {
  rodamiento: "Rodamiento", lengueta: "Lengüeta", anillo: "Anillo elástico", arandela: "Arandela", reten: "Retén", engrasador: "Engrasador",
};
const hueco = (tipo: TipoElemento, k: number, porque: string): Diana => ({
  titulo: `Elemento ${k}`, figura: <Elemento tipo={tipo} label={`Dibujo del elemento ${k}`} />, buena: NOMBRE[tipo]!, porque,
});
export const DIANAS3: readonly Diana[] = [
  hueco("reten", 1, "El que lleva un aspa en un recuadro es el retén: cierra el paso de la grasa."),
  hueco("rodamiento", 2, "Dos aros rayados y una bola entera: rodamiento."),
  hueco("engrasador", 3, "La boquilla con una bola en la punta, roscada en la pieza, es el engrasador."),
  hueco("anillo", 4, "La chapa fina metida en una ranura del eje es un anillo elástico."),
  hueco("lengueta", 5, "El prisma encajado entre eje y cubo es la lengüeta."),
  hueco("arandela", 6, "La pieza plana bajo la tuerca es la arandela."),
];

function Catalogo({ tipos }: { tipos: readonly TipoElemento[] }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.8em", alignContent: "center", flex: 1 }}>
      {tipos.map((t) => (
        <figure key={t} style={{ margin: 0, textAlign: "center" }}>
          <Elemento tipo={t} label={NOMBRE[t] ?? t} />
          <figcaption style={{ fontSize: "0.85em" }}>{NOMBRE[t]}</figcaption>
        </figure>
      ))}
    </div>
  );
}

export default function G03Elementos() {
  const uso = useFichas("egr7-03", { fichas: FICHAS3, dianas: DIANAS3, bien: "Eso es: los seis elementos reconocidos por su dibujo." });
  return (
    <LeccionLamina
      id="egr7-03" title="Elementos normalizados" level={LEVEL} dudas={G03_DOUBTS}
      problema={{
        titulo: "Piezas que no se dibujan: se compran",
        texto: <p>En el conjunto hay elementos de catálogo. Hay que reconocerlos para no meterlos en la pieza que te piden.</p>,
        dibujos: [<Montado key="m" marcas={6} />, <Visor key="v" modelo={MONTAJE} corte={AA} label="Montaje con rodamiento" h={330} />],
      }}
      verse={[
        {
          titulo: "Cómo se ven", eyebrow: "seis dibujos",
          textos: [
            <p key="a"><strong>Rodamiento:</strong> dos aros rayados con bolas. <strong>Lengüeta:</strong> prisma que impide que el cubo gire sobre el eje.</p>,
            <p key="b"><strong>Anillo elástico:</strong> entra en una ranura y frena el desplazamiento. <strong>Arandela:</strong> reparte el apriete.</p>,
            <p key="c"><strong>Retén:</strong> junta que impide que salga la grasa. <strong>Engrasador:</strong> boquilla para meterla.</p>,
          ],
          figura: (beat) => <Catalogo tipos={([["rodamiento", "lengueta"], ["rodamiento", "lengueta", "anillo", "arandela"], ["rodamiento", "lengueta", "anillo", "arandela", "reten", "engrasador"]] as const)[beat]!} />,
        },
        {
          titulo: "Montados en un eje", eyebrow: "qué sujeta cada uno",
          textos: [
            <p key="a">El <strong>rodamiento</strong> deja girar el eje dentro del alojamiento.</p>,
            <p key="b">El <strong>anillo</strong> le impide salirse; por el otro lado lo para el resalte del eje.</p>,
            <p key="c">La <strong>lengüeta</strong>, mitad en el eje y mitad en el cubo, hace que giren juntos.</p>,
          ],
          figura: (beat) => <Montado tono={[[2, 3, 4, 5], [6], [8]][beat]!} />,
        },
      ]}
      dibujar={{
        titulo: "Cómo se reconoce",
        pasos: [
          <p key="1"><strong>1. Mira la lista.</strong> Si trae norma o designación, es un elemento comprado.</p>,
          <p key="2"><strong>2. Mira si está rayado.</strong> Tornillos, arandelas, lengüetas, pasadores y bolas van enteros.</p>,
          <p key="3"><strong>3. Mira dónde está.</strong> Entre eje y cubo, en una ranura o bajo una tuerca.</p>,
          <p key="4"><strong>4. En el despiece</strong> no se dibuja, pero sí su alojamiento: ranura, chavetero o agujero.</p>,
          <Note key="5" tone="red">El hueco del elemento es parte de tu pieza.</Note>,
        ],
        figura: (beat) => <Montado marcas={beat === 0 ? 6 : 0} tono={[[], [4, 5, 6, 8], [6, 8], [0, 7]][Math.min(beat, 3)]} />,
      }}
      lamina={{ titulo: "Pon nombre a cada elemento", lead: "Elige una ficha y colócala bajo su dibujo.", pista: "Primero la ficha, luego el hueco.", uso }}
    />
  );
}
