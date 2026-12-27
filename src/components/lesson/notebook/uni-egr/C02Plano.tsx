"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { Reto, asaLinea, useRetoAsas } from "./acotado";
import { coma } from "./acotado-geo";
import { Diedrico } from "./diedrico";
import { linea, poli, punto } from "./diedrico-geo";
import { LeccionLamina } from "./hojas";
import { L2_DATOS, L2_PASOS, L2_VOL, LEVEL, P2R, checkR2 } from "./tema3";
import { C02_DOUBTS } from "./tema3-dudas";

const ASAS = [asaLinea("Punto D", P2R.A, P2R.B, 1, 10, (s) => `a ${coma(s)} m de A`)];

export default function C02Plano() {
  const reto = useRetoAsas("egr3-02", ASAS, checkR2);
  return (
    <LeccionLamina
      id="egr3-02" title="El plano por tres puntos" level={LEVEL} dudas={C02_DOUBTS}
      problema={{
        titulo: "Tres puntos y un terreno plano",
        texto: <p>«Representa el plano ABC, halla su pendiente y la cota de cualquier punto suyo.»</p>,
        dibujos: [
          <Diedrico key="p" els={L2_DATOS} label="Planta del triángulo ABC con sus cotas" />,
          <Diedrico key="v" els={L2_VOL} beat={1} label="El triángulo ABC inclinado en el espacio" />,
        ],
      }}
      verse={[{
        titulo: "Las horizontales del plano", eyebrow: "rectas de cota constante",
        textos: [
          <p key="a">En planta, el triángulo ABC no enseña su inclinación.</p>,
          <p key="b">Levantado cada vértice a su cota, el plano queda inclinado.</p>,
          <Fragment key="c">
            <p>Al cortarlo a alturas fijas salen las <strong>horizontales</strong>. Son paralelas entre sí.</p>
            <Note>La verde pasa por B: basta otro punto de cota 7 para dibujarla.</Note>
          </Fragment>,
        ],
        figura: (beat) => <Diedrico els={L2_VOL} beat={beat} label="El plano ABC y sus horizontales en el espacio" />,
      }]}
      dibujar={{
        titulo: "Cómo se representa el plano",
        pasos: [
          <p key="0"><strong>Datos.</strong> Ordena las cotas: A es la menor, C la mayor y B queda en medio.</p>,
          <p key="1"><strong>1. Gradúa AC.</strong> Une el menor con el mayor y halla D, con la cota de B.</p>,
          <p key="2"><strong>2. Primera horizontal.</strong> Une D con B.</p>,
          <p key="3"><strong>3. Las demás.</strong> Paralelas a BD por los puntos graduados de AC.</p>,
          <Fragment key="4">
            <p><strong>4. Máxima pendiente.</strong> Perpendicular a las horizontales, dibujada con dos líneas.</p>
            <Formula tex={String.raw`p = \dfrac{c_B - c_A}{d_A} ;\quad i = \dfrac{1}{p}`} />
            <Note tone="red">d es la distancia de A a la horizontal de B, medida en perpendicular.</Note>
          </Fragment>,
        ],
        figura: (beat) => <Diedrico els={L2_PASOS} beat={beat} label="Plano por tres puntos, paso a paso" />,
      }}
      lamina={{
        titulo: "Traza la horizontal que pasa por C",
        lead: "A tiene cota 3, B cota 13 y C cota 9. AB mide 50 m en planta. Lleva D por AB hasta que CD sea horizontal.",
        pista: "Arrastra D o usa las flechas. La línea morada es CD.",
        uso: {
          result: reto.result, onCheck: reto.onCheck, onReset: reto.onReset,
          hoja: <Reto reto={reto} label="Lámina: hallar la horizontal por C" caja={[[-5, -5], [55, 36]]}
            els={[poli([P2R.A, P2R.B, P2R.C], "dato", { cerrado: true }), punto(P2R.A, "A(3)", -8, 16), punto(P2R.B, "B(13)", 8, 16), punto(P2R.C, "C(9)", -6, -8), linea(P2R.C, reto.p[0]!, reto.result?.ok ? "res" : "traza")]} />,
        },
      }}
    />
  );
}
