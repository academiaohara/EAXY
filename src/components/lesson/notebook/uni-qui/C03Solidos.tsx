"use client";

import { Fragment } from "react";
import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { Lienzo, T } from "../uni-myt/dibujo";
import { C03_DOUBTS } from "./tema3-dudas";
import { Celda, Fichas, validarFichas } from "./tema3-piezas";
import { LEVEL, R3, checkFichas } from "./tema3";

/** Química; Tema 3; 3. Tipos de sólido y celda unidad. */

const TIPOS = [
  { n: "iónico", que: "iones", ej: "NaCl", p: "duro y frágil; conduce fundido" },
  { n: "molecular", que: "moléculas", ej: "I₂, hielo", p: "blando; funde bajo; no conduce" },
  { n: "red covalente", que: "átomos en red", ej: "diamante, SiO₂", p: "muy duro; funde muy alto" },
  { n: "metálico", que: "cationes y electrones", ej: "Cu, Fe", p: "conduce; se deforma" },
] as const;

function TiposFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Tabla de los cuatro tipos de sólido con sus partículas y propiedades">
      {TIPOS.map((t, k) => {
        const y = 14 + k * 74;
        return (
          <g key={t.n}>
            <rect x={12} y={y} width={456} height={66} rx={8} fill={CAL.card} stroke={CAL.cardBorder} />
            <T x={26} y={y + 29} size={19} bold anchor="start" color={CAL.f}>{t.n}</T>
            <T x={26} y={y + 52} size={15} anchor="start" color={CAL.muted}>{t.que}</T>
            <T x={200} y={y + 29} size={17} anchor="start">{t.ej}</T>
            {beat >= 1 && <T x={200} y={y + 52} size={16} anchor="start" bold>{t.p}</T>}
          </g>
        );
      })}
    </Lienzo>
  );
}

function ConduceFigure({ beat }: { beat: number }) {
  const red = [0, 1, 2].flatMap((j) => [0, 1, 2, 3].map((i) => ({ i, j })));
  return (
    <Lienzo label="Iones fijos en el cristal y libres al fundir">
      {red.map(({ i, j }) => {
        const mas = (i + j) % 2 === 0;
        const dx = beat >= 1 ? [8, -8, 6, -6][(i + 2 * j) % 4]! : 0;
        const dy = beat >= 1 ? [-8, 8, -6, 8][(2 * i + j) % 4]! : 0;
        return (
          <g key={`${i}-${j}`}>
            <circle cx={150 + i * 60 + dx} cy={90 + j * 60 + dy} r={20} fill={mas ? CAL.badTint : CAL.fTint} stroke={mas ? CAL.bad : CAL.f} strokeWidth={2} />
            <T x={150 + i * 60 + dx} y={97 + j * 60 + dy} size={20} bold>{mas ? "+" : "−"}</T>
          </g>
        );
      })}
      <T x={240} y={40} size={19} bold>{beat >= 1 ? "fundido: los iones se mueven" : "sólido: iones fijos"}</T>
      <T x={240} y={286} size={19} bold color={beat >= 1 ? CAL.ok : CAL.bad}>{beat >= 1 ? "sí conduce" : "no conduce"}</T>
    </Lienzo>
  );
}

function CeldasFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Celdas cúbicas simple, centrada en el cuerpo y centrada en las caras">
      <Celda x={30} y={108} s={80} tipo="simple" nombre="simple" />
      {beat >= 1 && <Celda x={184} y={108} s={80} tipo="cuerpo" nombre="en el cuerpo" />}
      {beat >= 2 && <Celda x={340} y={108} s={80} tipo="caras" nombre="en las caras" />}
      <T x={86} y={262} size={19} bold color={CAL.f}>1 átomo</T>
      {beat >= 1 && <T x={240} y={262} size={19} bold color={CAL.bad}>2 átomos</T>}
      {beat >= 2 && <T x={396} y={262} size={19} bold color={CAL.g}>4 átomos</T>}
    </Lienzo>
  );
}

export default function C03Solidos() {
  const [state, setState] = useNotebookState("qca3-03", { v: R3.filas.map(() => 0), checked: false }, validarFichas(R3));
  const result = state.checked ? checkFichas(R3, state.v) : null;
  return (
    <Leccion
      id="qca3-03"
      title="Sólidos y celda unidad"
      level={LEVEL}
      dudas={C03_DOUBTS}
      onReset={() => setState({ v: R3.filas.map(() => 0), checked: false })}
      teoria={[
        {
          titulo: "Cuatro tipos de sólido",
          eyebrow: "qué partículas hay",
          textos: [
            <p key="a">Un sólido cristalino se clasifica por las partículas que forman su red.</p>,
            <p key="b">Lo que une esas partículas explica cómo se comporta: dureza, temperatura de fusión y conducción.</p>,
          ],
          figura: (beat) => <TiposFigure beat={beat} />,
        },
        {
          titulo: "La prueba de la corriente",
          eyebrow: "sólido iónico",
          textos: [
            <p key="a">Para conducir hacen falta cargas que se muevan. En el cristal iónico están sujetas.</p>,
            <Fragment key="b">
              <p>Al fundirlo o disolverlo en agua, los iones se sueltan y conduce.</p>
              <Note tone="red">Si no conduce ni sólido ni fundido, no es iónico.</Note>
            </Fragment>,
          ],
          figura: (beat) => <ConduceFigure beat={beat} />,
        },
        {
          titulo: "La celda unidad",
          eyebrow: "contar átomos",
          textos: [
            <p key="a">La <strong>celda unidad</strong> es el bloque que, repetido, forma el cristal. Un átomo de un vértice se comparte entre 8 celdas.</p>,
            <p key="b">Uno en el centro del cubo es entero de la celda.</p>,
            <p key="c">Uno en el centro de una cara se comparte entre 2.</p>,
          ],
          figura: (beat) => <CeldasFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: átomos de una celda",
        lead: "Se conoce dónde hay átomos en el cubo. Se pide cuántos pertenecen a la celda.",
        caption: "Pertenecer no es lo mismo que tocar: se cuenta solo la parte que queda dentro.",
        steps: [
          { tex: String.raw`N_{\text{vértices}} = 8 \cdot \dfrac{1}{8}`, reason: "Cada vértice se reparte entre 8 cubos." },
          { tex: String.raw`N_{\text{caras}} = 6 \cdot \dfrac{1}{2}`, reason: "Cada cara la comparten 2 cubos." },
          { tex: String.raw`N_{\text{centro}} = 1`, reason: "No se comparte." },
          { tex: String.raw`N = \dfrac{n_v}{8} + \dfrac{n_c}{2} + n_{int}`, reason: "Se suman las posiciones que tenga la celda." },
        ],
      }}
      reto={{
        titulo: "Reto: ¿qué sólido es?",
        lead: "Cuatro sólidos desconocidos. Asigna a cada uno su tipo según lo que se observa.",
        caption: "Pulsa cada ficha para cambiar el tipo.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <Fichas label="Reto: clasificar cuatro sólidos" reto={R3} valor={state.v} ok={result?.ok === true} onChange={(v) => setState({ v, checked: false })} />,
      }}
    />
  );
}
