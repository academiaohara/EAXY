"use client";

import { Fragment } from "react";
import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { Lienzo, T } from "../uni-myt/dibujo";
import { C01_DOUBTS } from "./tema3-dudas";
import { Fichas, Molecula, validarFichas, type Atomo } from "./tema3-piezas";
import { LEVEL, R1, checkFichas } from "./tema3";

/** Química; Tema 3; 1. Fuerzas intermoleculares. */

const AGUA: readonly Atomo[] = [{ dx: 0, dy: 0, s: "O", r: 24, fill: "#fecaca" }, { dx: -30, dy: 32, s: "H", r: 15 }, { dx: 30, dy: 32, s: "H", r: 15 }];
const HF: readonly Atomo[] = [{ dx: 0, dy: 0, s: "F", r: 24, fill: "#bbf7d0" }, { dx: 46, dy: 0, s: "H", r: 16 }];
const PUNTOS = (d: string, color: string) => <path d={d} stroke={color} strokeWidth={3} strokeDasharray="3 7" fill="none" />;

function DosTiposFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Dos moléculas de agua: enlaces dentro de cada una y una fuerza entre las dos">
      <Molecula x={140} y={110} atomos={AGUA} />
      <Molecula x={340} y={200} atomos={AGUA} />
      <T x={140} y={56} size={18} bold>enlace (dentro)</T>
      {beat >= 1 && (
        <>
          {PUNTOS("M184 150 L322 184", CAL.p)}
          <T x={300} y={130} size={18} bold color={CAL.p}>fuerza intermolecular</T>
          <T x={240} y={290} size={17} color={CAL.muted}>al hervir se vence solo esta</T>
        </>
      )}
    </Lienzo>
  );
}

function Nube({ x, polo }: { x: number; polo: boolean }) {
  return (
    <g>
      <ellipse cx={x} cy={150} rx={88} ry={62} fill={CAL.fTint} stroke={CAL.f} strokeWidth={2} />
      <circle cx={x + (polo ? 14 : 0)} cy={150} r={11} fill={CAL.bad} />
      {polo && (
        <>
          <T x={x - 56} y={157} size={24} bold color={CAL.f}>δ−</T>
          <T x={x + 58} y={157} size={24} bold color={CAL.bad}>δ+</T>
        </>
      )}
    </g>
  );
}

function LondonFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Fuerzas de London: un dipolo instantáneo induce otro en la molécula vecina">
      <Nube x={132} polo={beat >= 1} />
      <Nube x={348} polo={beat >= 2} />
      {beat >= 2 && PUNTOS("M222 150 L258 150", CAL.p)}
      <T x={240} y={56} size={18} bold>{beat === 0 ? "dos moléculas apolares" : beat === 1 ? "en un instante, una se descompensa" : "la vecina se polariza y se atraen"}</T>
      <T x={240} y={266} size={17} color={CAL.muted}>cuantos más electrones, más se deforma la nube</T>
    </Lienzo>
  );
}

function PuenteFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Puentes de hidrógeno entre moléculas de fluoruro de hidrógeno">
      <Molecula x={70} y={150} atomos={HF} />
      <Molecula x={220} y={150} atomos={HF} />
      <Molecula x={370} y={150} atomos={HF} />
      {beat >= 1 && (
        <>
          {PUNTOS("M136 150 L192 150", CAL.p)}
          {PUNTOS("M286 150 L342 150", CAL.p)}
          <T x={240} y={214} size={18} bold color={CAL.p}>puente de hidrógeno</T>
        </>
      )}
      <T x={240} y={78} size={18} bold>H unido a F, O o N</T>
    </Lienzo>
  );
}

export default function C01Fuerzas() {
  const [state, setState] = useNotebookState("qca3-01", { v: R1.filas.map(() => 0), checked: false }, validarFichas(R1));
  const result = state.checked ? checkFichas(R1, state.v) : null;
  return (
    <Leccion
      id="qca3-01"
      title="Fuerzas intermoleculares"
      level={LEVEL}
      dudas={C01_DOUBTS}
      onReset={() => setState({ v: R1.filas.map(() => 0), checked: false })}
      teoria={[
        {
          titulo: "Entre moléculas",
          eyebrow: "no son enlaces",
          textos: [
            <p key="a">Dentro de una molécula, los átomos van unidos por <strong>enlaces</strong>.</p>,
            <Fragment key="b">
              <p>Entre una molécula y otra hay fuerzas mucho más débiles. Son las que se vencen al fundir o hervir una sustancia molecular.</p>
              <Note tone="red">Hervir agua no rompe los enlaces O-H.</Note>
            </Fragment>,
          ],
          figura: (beat) => <DosTiposFigure beat={beat} />,
        },
        {
          titulo: "London",
          eyebrow: "las tienen todas",
          textos: [
            <p key="a">Una molécula apolar no tiene polos fijos.</p>,
            <p key="b">Sus electrones se mueven y, por un instante, se acumulan en un lado: aparece un dipolo.</p>,
            <Fragment key="c">
              <p>Ese dipolo provoca otro en la vecina. Son las <strong>fuerzas de London</strong> (dispersión).</p>
              <Note tone="blue">Crecen con el número de electrones: es la polarizabilidad.</Note>
            </Fragment>,
          ],
          figura: (beat) => <LondonFigure beat={beat} />,
        },
        {
          titulo: "Dipolos y puentes de H",
          eyebrow: "moléculas polares",
          textos: [
            <p key="a">Una molécula <strong>polar</strong> suma a London la atracción <strong>dipolo-dipolo</strong>.</p>,
            <Fragment key="b">
              <p>Si el H está unido a F, O o N, la atracción con el F, O o N de la vecina es especialmente fuerte: <strong>puente de hidrógeno</strong>.</p>
              <Note tone="red">Que haya H no basta: en CH₄ no hay puentes.</Note>
            </Fragment>,
          ],
          figura: (beat) => <PuenteFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se decide: qué fuerzas hay",
        eyebrow: "Cómo se decide; criterio y proceso",
        lead: "Se conoce la fórmula. Se pide qué fuerzas actúan entre sus moléculas.",
        caption: "Se nombran todas las que hay, no solo la más fuerte.",
        steps: [
          { tex: String.raw`\text{Lewis} \to \text{geometría} \to \text{¿polar?}`, reason: "Sin la forma no se sabe si los dipolos se anulan." },
          { tex: String.raw`\text{apolar} \Rightarrow \text{London}`, reason: "Es la única que tiene." },
          { tex: String.raw`\text{polar} \Rightarrow \text{London} + \text{dipolo-dipolo}`, reason: "Se suman, no se sustituyen." },
          { tex: String.raw`\text{H unido a F, O, N} \Rightarrow \text{además, puente de H}`, reason: "Se comprueba a qué átomo está unido el H." },
        ],
      }}
      reto={{
        titulo: "Reto: ¿hasta dónde llega cada una?",
        lead: "Elige para cada sustancia la fuerza más intensa que hay entre sus moléculas.",
        caption: "Pulsa cada ficha para cambiarla.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <Fichas label="Reto: la fuerza más intensa de cada sustancia" reto={R1} valor={state.v} ok={result?.ok === true} onChange={(v) => setState({ v, checked: false })} />,
      }}
    />
  );
}
