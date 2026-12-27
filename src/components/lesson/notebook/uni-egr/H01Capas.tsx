"use client";

import { Note } from "../primitives";
import { LeccionLamina } from "./hojas";
import { GRUPOS, LEVEL } from "./tema8";
import { H01_DOUBTS } from "./tema8-dudas";
import { Plano, TablaCapas, useRetoCapas } from "./tema8-piezas";

const SUELTO = GRUPOS.map((g) => g.items.map((i) => (i.k === "l" || i.k === "c" ? { ...i, c: "0" as const } : i)));
const BIEN = GRUPOS.map((g) => g.items.map((i) => (i.k === "l" || i.k === "c" ? { ...i, c: g.capa } : i)));
const CAJA = [-20, -26, 90, 100] as const;

export default function H01Capas() {
  const uso = useRetoCapas("egr8-01");
  return (
    <LeccionLamina
      id="egr8-01" title="Capas, tipos de línea y grosores" level={LEVEL} dudas={H01_DOUBTS}
      problema={{
        titulo: "Todo en la capa 0 no vale",
        texto: <p>El examen de CAD pide las vistas «utilizando las capas» que indica, cada una con su color, grosor y tipo de línea. A la izquierda, todo en la capa 0: no se distingue nada. A la derecha, cada línea en su capa.</p>,
        dibujos: [
          <Plano key="a" grupos={SUELTO} marcar={false} caja={CAJA} label="Planta y alzado con todas las líneas iguales" />,
          <Plano key="b" grupos={BIEN} marcar={false} caja={CAJA} label="Las mismas vistas con cada línea en su capa" />,
        ],
      }}
      verse={[{
        titulo: "Las cuatro capas del enunciado", eyebrow: "orden CAPA",
        textos: [
          <p key="a"><strong>Aristas</strong>: color 153, grosor 0,30 y línea continua. Son los bordes que se ven, los más gruesos.</p>,
          <p key="b"><strong>Ejes</strong>: color 252, grosor 0,15 y ACAD_ISO04W100, que es trazo largo y punto.</p>,
          <p key="c"><strong>Cotas</strong>: color blanco (7), grosor 0,15 y línea continua. En papel se imprime en negro.</p>,
          <p key="d"><strong>Aristas ocultas</strong>: color 252, grosor 0,15 y ACAD_ISO02W100, que es línea de trazos.</p>,
        ],
        figura: (beat) => <TablaCapas hasta={beat + 1} />,
      }]}
      dibujar={{
        titulo: "Cómo se preparan las capas",
        pasos: [
          <p key="1"><strong>1. CAPA.</strong> Abre el administrador de capas y crea una capa nueva por cada fila del enunciado, con su nombre tal cual.</p>,
          <p key="2"><strong>2. Color, tipo y grosor.</strong> En cada fila cambia las tres casillas. Los tipos a trazos se cargan antes con «Cargar».</p>,
          <p key="3"><strong>3. Cajetín y rayado.</strong> Crea la capa <strong>Cajetin</strong> en blanco. Para el rayado conviene otra capa fina: es línea de 0,15, no una arista.</p>,
          <p key="4"><strong>4. Dibuja en la capa actual</strong> que toca. Si una entidad quedó mal, selecciónala y cámbiale la capa.</p>,
          <Note key="5" tone="red">Deja color, tipo y grosor de cada entidad «PorCapa». Si no, cambiar la capa no la cambia.</Note>,
        ],
        figura: (beat) => <Plano grupos={[BIEN[0]!.concat(BIEN[3]!, BIEN[4]!), BIEN[2]!.concat(BIEN[5]!), BIEN[1]!, BIEN[6]!]} hasta={Math.min(beat + 1, 4)} caja={CAJA} label="Las vistas, capa a capa" />,
      }}
      lamina={{
        titulo: "Pon cada línea en su capa",
        lead: "Pulsa cada número hasta que la línea tome la capa correcta. El taco tiene un agujero pasante vertical.",
        pista: "Cada pulsación pasa a la capa siguiente.",
        uso,
      }}
    />
  );
}
