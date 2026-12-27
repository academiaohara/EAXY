"use client";

import { Note } from "../primitives";
import { CAL } from "../uni-calc/dibujo";
import { Ajuste, ListaPiezas, Rugosidad, useFichas, type Diana } from "./conjunto";
import { LISTA_TENSOR } from "./G01LeerConjunto";
import { LeccionLamina } from "./hojas";
import { Rotulo, TINTA, useRayado } from "./linea";
import { FICHAS7, ISO, LEVEL } from "./tema7";
import { G07_DOUBTS } from "./tema7-dudas";

const EJES = [["H7/g6", ISO.g6, "eje g6"], ["H7/h6", ISO.h6, "eje h6"], ["H7/p6", ISO.p6, "eje p6"]] as const;
const Zonas = ({ k }: { k: number }) => (
  <Ajuste titulo={`Ø25 ${EJES[k]![0]}`} label={`Zonas de tolerancia del ajuste ${EJES[k]![0]}`} agujero={{ nombre: "agujero H7", ...ISO.H7 }} eje={{ nombre: EJES[k]![2], ...EJES[k]![1] }} />
);

/** Casquillo en corte; `cara` resalta una superficie: 0 = exterior a presión, 1 = interior, 2 = testa libre. */
function Casquillo({ cara, eje = false, signos = false, label }: { cara?: number; eje?: boolean; signos?: boolean; label: string }) {
  const ray = useRayado();
  const marca = { stroke: CAL.bad, strokeWidth: 6, fill: "none" };
  return (
    <svg viewBox="0 0 240 180" role="img" aria-label={label} style={{ width: "100%", height: signos ? "100%" : "5.2em", background: TINTA.papel }}>
      {ray.defs}
      {[35, 115].map((y) => <rect key={y} x={60} y={y} width={120} height={30} fill={ray.relleno(0)} stroke={CAL.ink} strokeWidth={2} />)}
      <path d="M60 65 V115 M180 65 V115" stroke={CAL.ink} strokeWidth={2} />
      {eje && <rect x={30} y={66} width={180} height={48} fill={TINTA.papel} stroke={CAL.ink} strokeWidth={2} />}
      <line x1={20} y1={90} x2={220} y2={90} stroke={CAL.ink} strokeWidth={1} strokeDasharray="14 4 3 4" />
      {cara === 0 && <path d="M60 35 H180 M60 145 H180" {...marca} />}
      {cara === 1 && <path d="M60 65 H180 M60 115 H180" {...marca} />}
      {cara === 2 && <path d="M180 35 V65 M180 115 V145" {...marca} />}
      {signos && (<g><Rugosidad x={90} y={65} ra="0,8" color={CAL.f} /><Rugosidad x={100} y={35} ra="1,6" color={CAL.g} /></g>)}
      {signos && <Rotulo x={120} y={172} size={14}>se dibujan sobre la superficie</Rotulo>}
    </svg>
  );
}

const diana = (titulo: string, figura: React.ReactNode, buena: string, porque: string): Diana => ({ titulo, figura, buena, porque });
export const DIANAS7: readonly Diana[] = [
  diana("Ajuste: el eje gira dentro", <Casquillo cara={1} eje label="Eje que gira en un casquillo" />, "H7/g6", "Si gira, necesita holgura segura: g6."),
  diana("Ajuste: casquillo a presión", <Casquillo cara={0} label="Casquillo que se mete a presión" />, "H7/p6", "Si no debe moverse, hace falta apriete: p6."),
  diana("Ajuste: centrar y quitar a mano", <Casquillo cara={1} eje label="Pieza de centrado desmontable" />, "H7/h6", "Para centrar y desmontar a mano: h6, holgura mínima cero."),
  diana("Acabado: interior donde gira", <Casquillo cara={1} label="Superficie interior del casquillo" />, "Ra 0,8", "Donde hay roce con movimiento se pide acabado fino."),
  diana("Acabado: testa que no toca nada", <Casquillo cara={2} label="Cara lateral libre del casquillo" />, "Ra 6,3", "Una cara libre no necesita acabado fino."),
];

export default function G07Ajustes() {
  const uso = useFichas("egr7-07", { fichas: FICHAS7, dianas: DIANAS7, bien: "Eso es: holgura donde se mueve, apriete donde no, y acabado fino solo donde hace falta." });
  return (
    <LeccionLamina
      id="egr7-07" title="Ajustes, rugosidad y lista de piezas" level={LEVEL} dudas={G07_DOUBTS}
      problema={{
        titulo: "¿Qué quiere decir Ø25 H7/g6?",
        texto: <p>La solución de un despiece suele llevar el ajuste en los diámetros que encajan y un signo de acabado en las caras que rozan.</p>,
        dibujos: [<Zonas key="z" k={0} />, <Casquillo key="c" signos label="Casquillo con signos de rugosidad" />],
      }}
      verse={[
        {
          titulo: "Holgura o apriete", eyebrow: "zonas de tolerancia",
          textos: [
            <p key="a"><strong>H7/g6:</strong> el eje siempre es menor que el agujero. Holgura: gira.</p>,
            <p key="b"><strong>H7/h6:</strong> pueden quedar iguales. Desliza y centra.</p>,
            <p key="c"><strong>H7/p6:</strong> el eje siempre es mayor. Apriete: entra a presión.</p>,
          ],
          figura: (beat) => <Zonas k={beat} />,
        },
        {
          titulo: "Acabado y lista de piezas", eyebrow: "lo que se anota",
          textos: [
            <p key="a"><strong>Ra</strong> mide la rugosidad en micras. En planos antiguos: N6 es Ra 0,8 y N7 es Ra 1,6.</p>,
            <div key="b">
              <p>La lista de piezas da marca, nombre, cantidad y material o norma.</p>
              <ListaPiezas filas={LISTA_TENSOR} />
            </div>,
          ],
          figura: () => <Casquillo signos label="Casquillo con signos de rugosidad" />,
        },
      ]}
      dibujar={{
        titulo: "Cómo se decide",
        pasos: [
          <p key="1"><strong>1. ¿Dos piezas encajan?</strong> Ese diámetro lleva ajuste, con la misma medida nominal en las dos.</p>,
          <p key="2"><strong>2. ¿Se mueven?</strong> Holgura (g6); si solo centran, h6; si no deben moverse, p6.</p>,
          <p key="3"><strong>3. Acabado.</strong> Fino donde hay roce o junta; basto en caras libres.</p>,
          <Note key="4" tone="red">En el despiece, el agujero lleva solo H7 y el eje solo g6.</Note>,
        ],
        figura: (beat) => (beat === 0 ? <Casquillo cara={1} eje label="Diámetro que encaja" /> : beat === 1 ? <Zonas k={0} /> : <Casquillo signos label="Acabados" />),
      }}
      lamina={{ titulo: "Pon el ajuste y el acabado", lead: "La línea roja marca la superficie de la que se habla. Coloca una ficha en cada caso.", pista: "Primero la ficha, luego el hueco.", uso }}
    />
  );
}
