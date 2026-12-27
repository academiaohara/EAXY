"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { Reto, asaLinea, useRetoAsas } from "./acotado";
import { coma } from "./acotado-geo";
import { Diedrico } from "./diedrico";
import { linea, punto } from "./diedrico-geo";
import { LeccionLamina } from "./hojas";
import { L5R, L5_DATOS, L5_PASOS, L5_VOL, LEVEL, RETO5, checkR5 } from "./tema3";
import { C05_DOUBTS } from "./tema3-dudas";

const ASAS = [asaLinea("Punto abatido (P)", RETO5[0], RETO5[1], 1, 3, (s) => `a ${coma(s)} m del alero`)];

export default function C05Patio() {
  const reto = useRetoAsas("egr3-05", ASAS, checkR5);
  const p = reto.p[0]!;
  const e = reto.result?.ok ? "res" : "traza";
  return (
    <LeccionLamina
      id="egr3-05" title="Cubierta con patio y verdadera forma" level={LEVEL} dudas={C05_DOUBTS}
      problema={{
        titulo: "Un patio en medio",
        texto: <p>«Resuelve la cubierta y halla la verdadera forma de un faldón.» El agua cae a la calle y también al patio.</p>,
        dibujos: [
          <Diedrico key="p" els={L5_DATOS} label="Planta con patio interior" />,
          <Diedrico key="v" els={L5_VOL} label="La cubierta con patio en volumen" />,
        ],
      }}
      verse={[{
        titulo: "Dos familias de faldones", eyebrow: "a la calle y al patio",
        textos: [
          <p key="a">Los azules bajan hacia fuera y los amarillos hacia el patio.</p>,
          <p key="b">En las esquinas de fuera salen <strong>limatesas</strong>. En las del patio, <strong>limahoyas</strong>.</p>,
          <Note key="c">Donde la crujía es más ancha, la cumbrera sube más.</Note>,
        ],
        figura: () => <Diedrico els={L5_VOL} label="Faldones exteriores e interiores" />,
      }]}
      dibujar={{
        titulo: "Cómo se resuelve y se abate",
        pasos: [
          <p key="0"><strong>Datos.</strong> Aleros de fuera y del patio.</p>,
          <p key="1"><strong>1. Horizontales.</strong> Las de fuera avanzan hacia dentro; las del patio, hacia fuera.</p>,
          <p key="2"><strong>2. Limas.</strong> Desde cada esquina, por los cruces de igual cota.</p>,
          <p key="3"><strong>3. Cumbreras y cotas.</strong> Se unen los nudos y se anota la cota de cada uno.</p>,
          <Fragment key="4">
            <p><strong>4. Verdadera forma.</strong> Cada vértice se aleja del alero, en perpendicular, su distancia real.</p>
            <Formula tex={String.raw`D = \sqrt{d^2 + c^2}`} />
            <Note tone="red">El alero no se mueve: es la charnela del giro.</Note>
          </Fragment>,
        ],
        figura: (beat) => <Diedrico els={L5_PASOS} beat={beat} label="Cubierta con patio y abatimiento, paso a paso" />,
      }}
      lamina={{
        titulo: "Abate el faldón",
        lead: "P está a 8 m en planta del alero y tiene cota 6. Lleva (P) a su sitio en la verdadera forma del faldón.",
        pista: "Arrastra el punto o usa las flechas. Se mueve por la perpendicular al alero.",
        uso: {
          result: reto.result, onCheck: reto.onCheck, onReset: reto.onReset,
          hoja: <Reto reto={reto} label="Lámina: verdadera forma del faldón" caja={[[-6, -17], [36, 10]]}
            els={[...L5R, linea([0, 0], [8, p[1]], e), linea([8, p[1]], p, e), linea(p, [30, 0], e), punto([8, p[1]], "(Q)", -8, 14)]} />,
        },
      }}
    />
  );
}
