"use client";

import { Fragment } from "react";
import { Note } from "../primitives";
import { PasosCorte } from "./figuras";
import { LeccionLamina } from "./hojas";
import { ISO, bloque, type Solido3 } from "./isometrica-datos";
import { Perspectiva } from "./isometrica";
import { useLamina } from "./lamina";
import { TINTA } from "./linea";
import { L2, LEVEL, P2P, P2T, S2T } from "./tema4";
import { D02_DOUBTS } from "./tema4-dudas";
import { Diedro } from "./tema4-piezas";
import { Pieza3D, Visor } from "./visor";
import { Vistas } from "./vistas";

const TRES = ["alzado", "planta", "perfil"] as const;
/** Paso 1 del croquis: solo el hueco de cada vista, con sus medidas totales. */
const Huecos = () => (
  <Vistas modelo={P2T} vistas={TRES} nombres capas={{ contorno: false, ocultas: false, ejes: false }} label="Los tres rectángulos que reservan el sitio de cada vista">
    {(m) => TRES.map((n) => {
      const v = m.vistas[n]!;
      return <rect key={n} x={v.X(v.u0)} y={v.Y(v.v1)} width={v.X(v.u1) - v.X(v.u0)} height={v.Y(v.v0) - v.Y(v.v1)} fill="none" stroke={TINTA.rayado} strokeWidth={1.2} strokeDasharray="6 4" />;
    })}
  </Vistas>
);

const BLOQUES: Solido3[] = [
  { mas: [S2T.mas[0]!] },
  { mas: S2T.mas },
  { mas: S2T.mas, menos: [bloque(28, 40, 0, 45, 0, 5)], agujeros: S2T.agujeros },
];

export default function D02Isometrico() {
  const uso = useLamina("egr4-02", L2, { visor: true });
  return (
    <LeccionLamina
      id="egr4-02" title="Vistas desde el isométrico" level={LEVEL} dudas={D02_DOUBTS}
      problema={{
        titulo: "De la pieza en perspectiva a las vistas",
        texto: <p>«Te dan el dibujo isométrico de una pieza. Croquiza alzado, planta y perfil, <strong>con todas las líneas ocultas</strong>.» Las cotas orientan sobre las proporciones.</p>,
        dibujos: [
          <Perspectiva key="i" marco={S2T} t={ISO} solido={S2T} label="Isométrico de una escuadra con ranura y agujero" />,
          <Visor key="3d" modelo={P2T} label="Escuadra con ranura" />,
        ],
      }}
      verse={[
        {
          titulo: "Se parte en bloques", eyebrow: "antes de dibujar",
          textos: [
            <p key="a">Busca el bloque mayor. Aquí, la <strong>base</strong>. Mira sus tres medidas: ancho, fondo y alto.</p>,
            <p key="b">Añade lo que sobresale: la <strong>pared</strong> de la izquierda, con una cara inclinada.</p>,
            <p key="c">Y quita lo que falta: el <strong>agujero</strong> y la <strong>ranura</strong> de debajo. Cada uno tendrá sus líneas en las tres vistas.</p>,
          ],
          figura: (beat) => <Perspectiva marco={S2T} t={ISO} solido={BLOQUES[beat] ?? BLOQUES[2]} label="La pieza, bloque a bloque" />,
        },
        {
          titulo: "Lo que no se ve, a trazos", eyebrow: "ocultas y ejes",
          textos: [
            <p key="a">Primero, las aristas que ves desde cada lado, con <strong>línea gruesa</strong>.</p>,
            <p key="b">Después, las que quedan detrás: <strong>trazos finos</strong>. El agujero y la ranura aparecen así en las vistas donde no se asoman.</p>,
            <Fragment key="c">
              <p>Por último, los <strong>ejes</strong> de todo lo redondo: trazo y punto.</p>
              <Note tone="red">Si una línea vista cae encima de una oculta, se dibuja la vista.</Note>
            </Fragment>,
          ],
          figura: (beat) => <Diedro modelo={P2T} label="Vistas sin ocultas, con ocultas y con ejes" ocultas={beat >= 1} ejes={beat >= 2} />,
        },
      ]}
      dibujar={{
        titulo: "Cómo se dibuja el croquis",
        pasos: [
          <p key="1"><strong>1. Elige el alzado</strong> y reserva el sitio: tres rectángulos con las medidas totales.</p>,
          <p key="2"><strong>2. Contornos vistos</strong>, bloque a bloque y a la vez en las tres vistas.</p>,
          <p key="3"><strong>3. Ocultas</strong>: recorre cada agujero, ranura y cara de detrás.</p>,
          <p key="4"><strong>4. Ejes</strong> y repaso: compara vista por vista con la perspectiva.</p>,
        ],
        figura: (beat) => beat === 0 ? <Huecos /> : (
          <PasosCorte modelo={P2T} vistas={TRES} cortes={[]} beat={beat - 1} label="El croquis, paso a paso"
            pasos={[{ capas: { ocultas: false, ejes: false } }, { capas: { ejes: false } }, {}]} />
        ),
      }}
      lamina={{
        titulo: "Dibuja la planta",
        lead: "Gira la pieza y dibuja su planta: contorno, agujero, líneas ocultas y ejes. El alzado marca los anchos.",
        pista: "Elige una herramienta y marca el principio y el final de cada línea sobre la cuadrícula.",
        uso,
      }}
      papel={{
        titulo: "Hazlo a mano: apoyo inclinado",
        enunciado: <p>Mira la pieza y croquiza a escala 1:1 el alzado, la planta y el perfil, con todas las ocultas. Medidas totales: 90 × 50 × 45; la base mide 10 de alto.</p>,
        dada: { modelo: P2P, vistas: [], h: 320, children: () => <Pieza3D modelo={P2P} az={45} el={35.264} h={320} /> },
        solucion: { modelo: P2P, vistas: ["alzado", "planta", "perfil"], h: 340 },
        capas: ["contorno", "ocultas", "ejes"],
        resultado: "La pared inclinada se ve como una sola cara en el alzado; en planta y perfil marca dos aristas.",
        lista: [
          "Las tres vistas están alineadas y en su sitio.",
          "El rebaje de la base aparece en las tres.",
          "El agujero tiene su círculo en el alzado y sus dos generatrices ocultas en planta y perfil.",
          "Todo lo redondo lleva eje.",
        ],
      }}
    />
  );
}
