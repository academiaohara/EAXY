"use client";

import { Note } from "../primitives";
import { LeccionLamina } from "./hojas";
import { useLamina } from "./lamina";
import { AA, BASE_R, CHAPA, L2, LEVEL, M10, UNION } from "./tema7";
import { G02_DOUBTS } from "./tema7-dudas";
import { Visor } from "./visor";
import { Vistas } from "./vistas";

const BASE_CHAPA = [BASE_R, CHAPA];

function Macho() {
  return <Vistas modelo={M10} vistas={["alzado", "planta"]} label="Rosca exterior: tornillo en alzado y planta" />;
}
function Hembra({ cotas = false }: { cotas?: boolean }) {
  return (
    <Vistas modelo={BASE_R} vistas={["alzado", "planta"]} cortes={[AA]} label="Agujero ciego roscado, en corte y en planta" titulo={false}
      cotas={cotas ? [
        { vista: "alzado", t: "h", de: [-5, 30], a: [5, 30], lado: "arriba", texto: "M10" },
        { vista: "alzado", t: "v", de: [-24, 10], a: [-24, 30], lado: "izq" },
        { vista: "alzado", t: "v", de: [-24, 5], a: [-24, 30], lado: "izq", nivel: 2 },
      ] : []} />
  );
}
const Union = ({ rayado = true }: { rayado?: boolean }) => (
  <Vistas modelo={UNION} vistas={["alzado"]} cortes={[AA]} capas={{ rayado }} titulo={false} label="Unión atornillada en corte" />
);

export default function G02Roscas() {
  const uso = useLamina("egr7-02", L2);
  return (
    <LeccionLamina
      id="egr7-02" title="Roscas y uniones atornilladas" level={LEVEL} dudas={G02_DOUBTS}
      problema={{
        titulo: "Una chapa sujeta con un tornillo M10",
        texto: <p>Casi todos los conjuntos llevan roscas. No se dibuja la hélice: se dibujan dos líneas, una gruesa y una fina.</p>,
        dibujos: [<Union key="u" />, <Visor key="v" modelo={UNION} corte={AA} label="Unión atornillada" h={330} />],
      }}
      verse={[
        {
          titulo: "Macho, hembra y unión", eyebrow: "qué línea es gruesa",
          textos: [
            <p key="a"><strong>Macho:</strong> contorno exterior grueso y fondo de rosca fino, por dentro. En planta, el fino es un arco de tres cuartos.</p>,
            <p key="b"><strong>Hembra:</strong> el taladro, grueso; el diámetro de la rosca, fino y por fuera.</p>,
            <p key="c"><strong>Unión:</strong> donde hay tornillo dentro, se ve el tornillo. Él tapa a la hembra.</p>,
          ],
          figura: (beat) => (beat === 0 ? <Macho /> : beat === 1 ? <Hembra /> : <Union />),
        },
        {
          titulo: "El agujero ciego", eyebrow: "broca y rosca",
          textos: [
            <p key="a">Primero se taladra y luego se rosca. La broca deja una punta de <strong>120°</strong>.</p>,
            <p key="b">La rosca acaba antes que el agujero: el macho de roscar necesita sitio. Se acotan el diámetro M, la rosca útil y la profundidad.</p>,
          ],
          figura: (beat) => <Hembra cotas={beat === 1} />,
        },
      ]}
      dibujar={{
        titulo: "Cómo se dibuja una unión",
        pasos: [
          <p key="1"><strong>1. La pieza roscada.</strong> Eje, taladro grueso, rosca fina y punta a 120°.</p>,
          <p key="2"><strong>2. La pieza pasante.</strong> Encima, con un agujero algo mayor que el tornillo: se ven dos líneas.</p>,
          <p key="3"><strong>3. Arandela y tornillo.</strong> Enteros. El tornillo no llega al final de la rosca hembra.</p>,
          <p key="4"><strong>4. Rayado.</strong> Cada pieza con el suyo.</p>,
          <Note key="5" tone="red">Fallo típico: dibujar el agujero de la chapa igual que el tornillo. Hay holgura.</Note>,
        ],
        figura: (beat) => (beat === 0 ? <Hembra /> : beat === 1 ? <Vistas modelo={BASE_CHAPA} vistas={["alzado"]} cortes={[AA]} titulo={false} label="Base y chapa en corte" /> : <Union rayado={beat >= 3} />),
      }}
      lamina={{
        titulo: "Raya la unión",
        lead: "El contorno ya está. Raya solo lo que de verdad se corta.",
        pista: "Cada zona se raya pulsándola.",
        uso,
      }}
    />
  );
}
