"use client";

import { Fragment } from "react";
import { DraggablePoint, Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { Lienzo, T } from "../uni-myt/dibujo";
import { EM, Hilo } from "./espira";
import { LEVEL, R1, checkR1, num } from "./tema5";
import { E01_DOUBTS } from "./tema5-dudas";
import { Fl, Guia, Linea, Marca, Punto } from "./tema5-piezas";

type State = { x: number; y: number; checked: boolean };
const INITIAL: State = { x: R1.inicial.x, y: R1.inicial.y, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { x: enRango(s.x, -R1.xMax, R1.xMax, 1) ? s.x : INITIAL.x, y: enRango(s.y, -R1.yMax, R1.yMax, 1) ? s.y : INITIAL.y, checked: s.checked === true };
};

function ManoFigure({ beat }: { beat: number }) {
  const sale = beat < 2;
  return (
    <Lienzo label="Líneas de campo de un hilo visto de frente">
      {[50, 90, 130].map((r) => <Linea key={r} cx={240} cy={160} r={r} sale={sale} angulos={beat >= 1 ? [30, 150, 270] : []} />)}
      <Marca x={240} y={160} sale={sale} r={15} />
      <T x={286} y={166} size={19} bold color={EM.I}>I</T>
      <T x={392} y={50} size={17} bold color={EM.I}>{sale ? "I sale del papel" : "I entra en el papel"}</T>
      {beat >= 1 && <T x={392} y={286} size={17} bold color={EM.B}>{sale ? "B gira antihorario" : "B gira horario"}</T>}
    </Lienzo>
  );
}

function ModuloFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="El campo disminuye con la distancia">
      <Hilo x1={60} y1={290} x2={60} y2={40} label="I" lx={34} ly={60} />
      <Guia a={[60, 120]} b={[180, 120]} texto="d" />
      <Punto x={180} y={120} />
      <Marca x={180} y={160} sale={false} r={20} color={EM.B} />
      <T x={180} y={204} size={18} bold color={EM.B}>B</T>
      {beat >= 1 && (
        <g>
          <Guia a={[60, 240]} b={[360, 240]} texto="2,5 d" />
          <Punto x={360} y={240} />
          <Marca x={360} y={272} sale={false} r={9} color={EM.B} />
          <T x={400} y={278} size={18} bold color={EM.B}>0,4 B</T>
        </g>
      )}
    </Lienzo>
  );
}

function VectorFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Dirección del campo con el producto vectorial">
      <Marca x={120} y={230} sale r={14} />
      <T x={94} y={262} size={18} bold color={EM.I}>I</T>
      <Guia a={[120, 230]} b={[310, 120]} texto="d" dy={-10} />
      <Punto x={310} y={120} texto="P" />
      {beat >= 1 && <Fl x={132} y={223} dx={66} dy={-38} color={CAL.ink} label="u" />}
      {beat >= 2 && <Fl x={310} y={120} dx={-45} dy={-78} label="B" lx={244} />}
      <T x={390} y={250} size={18} bold>{beat === 0 ? "I sale del papel" : beat === 1 ? "u: del hilo a P" : "B ∥ k × u"}</T>
    </Lienzo>
  );
}

const U = 62;
export default function E01Hilo() {
  const [state, setState] = useNotebookState("oye5-01", INITIAL, validate);
  const result = state.checked ? checkR1(state.x, state.y) : null;
  const px = 240 + state.x * U;
  const py = 160 - state.y * U;
  const d2 = state.x * state.x + state.y * state.y;
  return (
    <Leccion id="oye5-01" title="El campo de un hilo recto" level={LEVEL} dudas={E01_DOUBTS} onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Círculos alrededor", eyebrow: "regla de la mano derecha",
          textos: [
            <p key="a">Una corriente crea un campo magnético a su alrededor. Aquí el hilo se ve de frente.</p>,
            <p key="b">Pulgar de la mano derecha con la corriente: los dedos giran como B.</p>,
            <p key="c">Si la corriente entra en el papel, el campo gira al revés.</p>,
          ],
          figura: (beat) => <ManoFigure beat={beat} />,
        },
        {
          titulo: "Cuánto vale", eyebrow: "módulo",
          textos: [
            <Fragment key="a">
              <p>Para un hilo muy largo, a una distancia d:</p>
              <Formula tex={String.raw`B = \dfrac{\mu_0 I}{2\pi d}`} />
            </Fragment>,
            <Fragment key="b">
              <p>B va como 1/d: a 2,5 veces la distancia queda el 40 %.</p>
              <Note tone="purple">μ₀ = 4π·10⁻⁷ T·m/A, así que μ₀/2π = 2·10⁻⁷.</Note>
            </Fragment>,
          ],
          figura: (beat) => <ModuloFigure beat={beat} />,
        },
        {
          titulo: "Como vector", eyebrow: "componentes",
          textos: [
            <p key="a">En el examen se pide el vector B en un punto P.</p>,
            <p key="b">Se toma el vector unitario u que va del hilo a P, en perpendicular al hilo.</p>,
            <Fragment key="c">
              <p>Si la corriente va según el eje z:</p>
              <Formula tex={String.raw`\vec B = \dfrac{\mu_0 I}{2\pi d}\,(\hat k \times \hat u)`} />
              <Note tone="red">Si la corriente va hacia −z, cambia el signo.</Note>
            </Fragment>,
          ],
          figura: (beat) => <VectorFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: el campo de un hilo",
        lead: "Se conocen la corriente, la recta del hilo y el punto. Se pide el vector B.",
        caption: "Usa siempre la distancia perpendicular al hilo.",
        steps: [
          { tex: String.raw`d = \sqrt{\Delta x^2 + \Delta y^2}`, reason: "Distancia del hilo al punto, en el plano perpendicular al hilo." },
          { tex: String.raw`\hat u = \dfrac{(\Delta x,\ \Delta y)}{d}`, reason: "Unitario que va del hilo al punto." },
          { tex: String.raw`\hat k \times \hat i = \hat j \; ; \quad \hat k \times \hat j = -\hat i`, reason: "Con esto se obtiene la dirección de B." },
          { tex: String.raw`\vec B = \dfrac{\mu_0 I}{2\pi d}\,(\hat k \times \hat u)`, reason: "Módulo por dirección." },
        ],
      }}
      reto={{
        titulo: "Reto: la mitad y hacia abajo",
        lead: <>La corriente sale del papel. Coloca P donde B valga la <strong>mitad que en A</strong> y apunte <strong>hacia abajo</strong>.</>,
        caption: "Arrastra P por la rejilla.", result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Lienzo label="Reto: colocar P junto a un hilo" interactive>
            {[-3, -2, -1, 0, 1, 2, 3].map((i) => <line key={`x${i}`} x1={240 + i * U} y1={36} x2={240 + i * U} y2={284} stroke={CAL.grid} />)}
            {[-2, -1, 0, 1, 2].map((j) => <line key={`y${j}`} x1={54} y1={160 - j * U} x2={426} y2={160 - j * U} stroke={CAL.grid} />)}
            <Marca x={240} y={160} sale r={13} />
            <Punto x={302} y={160} texto="A" />
            <Fl x={302} y={160} dx={0} dy={-60} label="B_A" lx={330} />
            {d2 > 0 && <Fl x={px} y={py} dx={(-state.y * 60) / d2} dy={(-state.x * 60) / d2} color={CAL.p} />}
            <DraggablePoint x={px} y={py} label={`Punto P: x = ${num(state.x)}; y = ${num(state.y)}`} step={U}
              onMove={(x, y) => setState({ x: Math.max(-R1.xMax, Math.min(R1.xMax, Math.round((x - 240) / U))), y: Math.max(-R1.yMax, Math.min(R1.yMax, Math.round((160 - y) / U))), checked: false })} />
            <T x={px - 18} y={py - 12} size={18} bold color={CAL.p}>P</T>
          </Lienzo>
        ),
      }}
    />
  );
}
