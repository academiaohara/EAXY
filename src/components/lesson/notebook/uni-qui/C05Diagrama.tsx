"use client";

import { Fragment } from "react";
import { DraggablePoint, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { FlechaPx, Lienzo, T } from "../uni-myt/dibujo";
import { DiagramaPT, PT } from "./diagrama-pt";
import { C05_DOUBTS } from "./tema3-dudas";
import { LEVEL, R5, checkR5, type Punto } from "./tema3";

/** Química; Tema 3; 5. Diagrama de fases. */

type State = { p: Punto; checked: boolean };
const INITIAL: State = { p: R5.inicial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.p) && s.p.length === 2 && enRango(s.p[0], R5.x.min, R5.x.max, R5.paso) && enRango(s.p[1], R5.y.min, R5.y.max, R5.paso);
  return { p: ok ? s.p! : R5.inicial, checked: s.checked === true };
};

function MapaFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Diagrama de fases con sus tres zonas, el punto triple y el punto crítico">
      <DiagramaPT supercritico={beat >= 1}
        marcas={beat >= 1 ? [{ en: PT.triple, nombre: "triple" }, { en: PT.critico, nombre: "crítico", dy: 22 }] : []} />
    </Lienzo>
  );
}

function DibujarFigure({ beat }: { beat: number }) {
  const marcas = [
    { en: PT.triple, t: "T_t", p: "p_t" },
    { en: PT.critico, t: "T_c", p: "p_c" },
    { en: PT.ebullicion, t: "T_eb", p: "1 atm" },
  ];
  return (
    <Lienzo label="Construcción del diagrama: primero los puntos y luego las tres curvas">
      <DiagramaPT curvas={beat >= 1 ? 3 : 0} zonas={beat >= 1} marcas={marcas} />
    </Lienzo>
  );
}

function CaminosFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Calentar a presión constante y bajar la presión a temperatura constante">
      <DiagramaPT />
      <FlechaPx x1={96} y1={168} x2={420} y2={168} color={CAL.g} width={4} />
      <T x={400} y={194} size={16} bold color={CAL.g}>calentar</T>
      {beat >= 1 && (
        <>
          <FlechaPx x1={160} y1={180} x2={160} y2={266} color={CAL.ok} width={4} />
          <T x={122} y={214} size={16} bold color={CAL.ok}>bajar p</T>
        </>
      )}
    </Lienzo>
  );
}

export default function C05Diagrama() {
  const [state, setState] = useNotebookState("qca3-05", INITIAL, validate);
  const result = state.checked ? checkR5(state.p) : null;
  const [x, y] = state.p;
  const color = result?.ok ? CAL.ok : CAL.p;
  const limitar = (v: number, min: number, max: number) => Math.min(max, Math.max(min, Math.round(v / R5.paso) * R5.paso));
  return (
    <Leccion
      id="qca3-05"
      title="Diagrama de fases"
      level={LEVEL}
      dudas={C05_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Un mapa de estados",
          eyebrow: "presión y temperatura",
          textos: [
            <p key="a">Cada punto es una presión y una temperatura. La zona dice en qué fase está la sustancia; las líneas, dónde conviven dos.</p>,
            <Fragment key="b">
              <p><strong>Punto triple</strong>: conviven sólido, líquido y gas. <strong>Punto crítico</strong>: donde acaba la curva líquido-gas; más allá no se distinguen líquido y gas (fluido supercrítico).</p>
            </Fragment>,
          ],
          figura: (beat) => <MapaFigure beat={beat} />,
        },
        {
          titulo: "Cómo se dibuja",
          eyebrow: "con los datos del enunciado",
          textos: [
            <p key="a">Primero se colocan los puntos, en su orden de temperatura y de presión. No hace falta escala.</p>,
            <Fragment key="b">
              <p>Después, las tres curvas desde el punto triple. La de fusión es casi vertical y pasa por el punto de fusión normal.</p>
              <Note tone="red">Sólido más denso que el líquido: se inclina a la derecha. En el agua, a la izquierda.</Note>
            </Fragment>,
          ],
          figura: (beat) => <DibujarFigure beat={beat} />,
        },
        {
          titulo: "Moverse por el mapa",
          eyebrow: "leer un cambio",
          textos: [
            <p key="a">A presión constante se avanza en <strong>horizontal</strong>. Cada línea cruzada es un cambio de fase: fusión y ebullición.</p>,
            <p key="b">A temperatura constante se avanza en <strong>vertical</strong>. Aquí, al bajar la presión, el sólido pasa directo a gas: sublima.</p>,
          ],
          figura: (beat) => <CaminosFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se dibuja: un diagrama de examen",
        eyebrow: "Cómo se dibuja; orden de trabajo",
        lead: "Se conocen los puntos triple, crítico y de cambio de fase normal. Se pide el diagrama, con p en vertical y T en horizontal, y leerlo.",
        caption: "Para saber la fase de un punto, compara con las curvas a su misma temperatura.",
        steps: [
          { tex: String.raw`p_t < 1\,\text{atm} \Rightarrow \text{funde y hierve}; \quad p_t > 1\,\text{atm} \Rightarrow \text{sublima}`, reason: "Decide dónde va la línea de 1 atm." },
          { tex: String.raw`\rho_s > \rho_l \Rightarrow \text{fusión hacia la derecha}`, reason: "Al apretar se favorece la fase densa." },
          { tex: String.raw`\text{curvas: s-g}, \; \text{s-l}, \; \text{l-g}`, reason: "Las tres salen del punto triple." },
          { tex: String.raw`\text{p constante: horizontal}; \quad \text{T constante: vertical}`, reason: "Así se contestan los apartados de lectura." },
        ],
      }}
      reto={{
        titulo: "Reto: de sólido a vapor",
        lead: <>El punto A es sólido. Llévalo a <strong>vapor sin cambiar la temperatura</strong>.</>,
        caption: "Arrastra A por el diagrama.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Lienzo label="Reto: llevar un sólido a vapor a temperatura constante" interactive>
            <DiagramaPT />
            <path d={`M${R5.inicial[0]} ${R5.inicial[1]} V276`} stroke={CAL.muted} strokeWidth={1.4} strokeDasharray="4 4" />
            <T x={x + 14} y={y - 8} size={18} bold color={color} anchor="start">A</T>
            <DraggablePoint x={x} y={y} label={`Punto A: columna ${x}, altura ${y}`} color={color} step={R5.paso}
              onMove={(mx, my) => {
                const p: Punto = [limitar(mx, R5.x.min, R5.x.max), limitar(my, R5.y.min, R5.y.max)];
                if (p[0] !== x || p[1] !== y) setState({ p, checked: false });
              }} />
          </Lienzo>
        ),
      }}
    />
  );
}
