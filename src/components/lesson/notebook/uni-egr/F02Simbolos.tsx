"use client";

import { Fragment } from "react";
import { Note } from "../primitives";
import { useAcotar } from "./acotar";
import { LeccionLamina } from "./hojas";
import { BRIDA6, BRIDA6_AA, HOJA_BRIDA, L2, LAMINAS, LEVEL, cotasDe } from "./tema6";
import { F02_DOUBTS } from "./tema6-dudas";
import { PorPasos } from "./tema6-piezas";
import { Visor } from "./visor";
import { Vistas } from "./vistas";

const DIAM = cotasDe(L2, ["d80", "d44", "d20"]);
const TALADROS = cotasDe(L2, ["D62", "t4"]);
const CHAFLAN = cotasDe(L2, ["ch"]);
const LARGOS = cotasDe(L2, ["x40", "x14"]);
/** El taco roscado de los ejercicios sirve también para enseñar la rosca. */
const TACO = LAMINAS[3]!;

export default function F02Simbolos() {
  const uso = useAcotar("egr6-02", L2);
  return (
    <LeccionLamina
      id="egr6-02" title="Diámetros, radios, taladros, roscas y chaflanes" level={LEVEL} dudas={F02_DOUBTS}
      problema={{
        titulo: "Una tapa llena de símbolos",
        texto: <p>«Acota la pieza.» Es de revolución y tiene un plato con cuatro taladros, un cuello con chaflán y un agujero. Cada forma se escribe con su símbolo.</p>,
        dibujos: [
          <Vistas key="v" modelo={BRIDA6} vistas={["alzado", "perfil"]} cortes={[BRIDA6_AA]} label="Alzado en corte y perfil de la tapa, sin cotas" w={480} h={350} />,
          <Visor key="3d" modelo={BRIDA6} corte={BRIDA6_AA} label="Tapa con cuello" h={320} />,
        ],
      }}
      verse={[
        {
          titulo: "El símbolo dice la forma", eyebrow: "Ø, R y 4 ×",
          textos: [
            <Fragment key="a">
              <p><strong>Ø</strong> delante del número: es un diámetro. Gracias a él, el alzado basta para saber que son redondos.</p>
              <Note>R se usa en arcos; una circunferencia completa va por Ø.</Note>
            </Fragment>,
            <p key="b">Los taladros iguales se acotan <strong>una vez</strong>: «4 × Ø9». Su posición, con el diámetro del círculo que pasa por sus centros.</p>,
            <p key="c">Un chaflán de 45° se escribe en una sola cota: <strong>2 × 45°</strong>, es decir, 2 mm de avance y 45° de ángulo.</p>,
            <p key="d">Quedan los largos: el total y el espesor del plato. El del cuello sale restando.</p>,
          ],
          figura: (beat) => <PorPasos d={HOJA_BRIDA} beat={beat} label="Los símbolos de acotación en la tapa" grupos={[DIAM, TALADROS, CHAFLAN, LARGOS]} />,
        },
        {
          titulo: "Las roscas", eyebrow: "M y profundidad",
          textos: [
            <p key="a">En corte, una rosca interior lleva la línea gruesa del agujero previo y una fina por fuera: su diámetro nominal.</p>,
            <p key="b">Se acota <strong>M</strong> y ese diámetro: M16. Nunca Ø16.</p>,
            <Fragment key="c">
              <p>Se añaden dos profundidades: la de la rosca y la del agujero.</p>
              <Note tone="red">La punta de 120° de la broca no se acota.</Note>
            </Fragment>,
          ],
          figura: (beat) => <PorPasos d={TACO} beat={beat} label="Rosca interior acotada" grupos={[[], TACO.pasos[1]!.cotas!, [...TACO.pasos[2]!.cotas!, ...TACO.pasos[3]!.cotas!]]} />,
        },
      ]}
      dibujar={{
        titulo: "Cómo se escribe cada forma",
        pasos: [
          <p key="1"><strong>Cilindro o agujero:</strong> Ø y el diámetro, mejor en la vista cortada.</p>,
          <p key="2"><strong>Taladros iguales:</strong> número × Ø, y el círculo de sus centros. Se ponen donde se ven redondos.</p>,
          <p key="3"><strong>Chaflán:</strong> avance × 45°. Con otro ángulo, avance y ángulo por separado.</p>,
          <p key="4"><strong>Arco:</strong> R y el radio. <strong>Rosca:</strong> M, diámetro y profundidad.</p>,
        ],
        figura: (beat) => <PorPasos d={HOJA_BRIDA} beat={beat} label="Cada forma con su símbolo" grupos={[DIAM, TALADROS, CHAFLAN, LARGOS]} />,
      }}
      lamina={{
        titulo: "Acota la tapa",
        lead: "Algunas medidas están escritas de dos maneras y solo una es correcta.",
        pista: "Fíjate en el símbolo y en el número de taladros.",
        uso,
      }}
    />
  );
}
