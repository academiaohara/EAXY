"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { BotonSvg, CAL } from "../uni-calc/dibujo";
import { Lienzo, T } from "../uni-myt/dibujo";
import { OYE } from "./capas";
import { Corriente, Hilo, Nodo, Pila, Resistencia } from "./circuito";
import { LEVEL, R2, checkR2, type Montaje, type Union } from "./tema3";
import { C02_DOUBTS } from "./tema3-dudas";

type State = Montaje & { checked: boolean };
const INITIAL: State = { ...R2.inicial, checked: false };
const union = (v: unknown, d: Union): Union => (v === "serie" || v === "paralelo" ? v : d);
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { pareja: union(s.pareja, INITIAL.pareja), resto: union(s.resto, INITIAL.resto), checked: s.checked === true };
};

function SerieFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Dos resistencias en serie">
      <Hilo puntos={[[70, 100], [146, 100]]} />
      <Resistencia x={170} y={100} texto="R_1" />
      <Hilo puntos={[[194, 100], [286, 100]]} />
      <Resistencia x={310} y={100} texto="R_2" />
      <Hilo puntos={[[334, 100], [410, 100], [410, 220], [264, 220]]} />
      <Hilo puntos={[[216, 220], [70, 220], [70, 100]]} />
      <Pila x={240} y={220} texto="V" />
      <Corriente x={240} y={100} texto="I" />
      {beat >= 1 && (
        <g>
          <T x={170} y={140} size={18} bold>V_1 = I R_1</T>
          <T x={310} y={140} size={18} bold>V_2 = I R_2</T>
          <T x={240} y={286} size={19} bold>V = V_1 + V_2</T>
        </g>
      )}
    </Lienzo>
  );
}

function ParaleloFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Dos resistencias en paralelo">
      <Hilo puntos={[[196, 70], [80, 70], [80, 230], [196, 230]]} />
      <Hilo puntos={[[244, 70], [380, 70], [380, 230], [244, 230]]} />
      <Hilo puntos={[[80, 150], [196, 150]]} />
      <Hilo puntos={[[244, 150], [380, 150]]} />
      <Resistencia x={220} y={70} texto="R_1" />
      <Resistencia x={220} y={150} texto="R_2" />
      <Pila x={220} y={230} texto="V" />
      <Nodo x={80} y={150} /><Nodo x={380} y={150} />
      {beat >= 1 && (
        <g>
          <Corriente x={130} y={70} texto="I_1" />
          <Corriente x={130} y={150} texto="I_2" />
          <Corriente x={80} y={190} ang={90} texto="I" dx={-20} dy={6} />
          <T x={240} y={296} size={19} color={OYE.I} bold>I = I_1 + I_2</T>
        </g>
      )}
    </Lienzo>
  );
}

function PotenciaFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="La pila entrega potencia y la resistencia la disipa">
      <Hilo puntos={[[120, 90], [360, 90], [360, 136]]} />
      <Hilo puntos={[[360, 184], [360, 230], [120, 230], [120, 184]]} />
      <Hilo puntos={[[120, 136], [120, 90]]} />
      <Pila x={120} y={160} vertical />
      <Resistencia x={360} y={160} vertical texto="R" />
      <T x={84} y={166} size={18} bold>ε</T>
      <Corriente x={240} y={90} texto="I" />
      <T x={120} y={272} size={18} color={CAL.ok} bold>entrega ε I</T>
      {beat >= 1 && <T x={360} y={272} size={18} color={CAL.bad} bold>disipa I² R</T>}
    </Lienzo>
  );
}

function RetoFigure({ m, onChange }: { m: Montaje; onChange: (m: Montaje) => void }) {
  const otra = (u: Union): Union => (u === "serie" ? "paralelo" : "serie");
  const serie = m.pareja === "serie";
  const paralelo = m.resto === "paralelo";
  const y = paralelo ? 160 : 110;
  const x0 = paralelo ? 140 : 210;
  const x1 = paralelo ? 340 : 390;
  const medio = (x0 + x1) / 2;
  return (
    <Lienzo label="Reto: montaje de tres resistencias iguales" interactive>
      {paralelo ? (
        <g>
          <Hilo puntos={[[60, 110], [100, 110]]} />
          <Hilo puntos={[[216, 60], [100, 60], [100, 160], [140, 160]]} />
          <Resistencia x={240} y={60} texto="R_1" />
          <Hilo puntos={[[264, 60], [380, 60], [380, 160], [340, 160]]} />
          <Hilo puntos={[[380, 110], [420, 110]]} />
        </g>
      ) : (
        <g>
          <Hilo puntos={[[60, 110], [96, 110]]} />
          <Resistencia x={120} y={110} texto="R_1" />
          <Hilo puntos={[[144, 110], [210, 110]]} />
          <Hilo puntos={[[390, 110], [420, 110]]} />
        </g>
      )}
      {serie ? (
        <g>
          <Hilo puntos={[[x0, y], [medio - 62, y]]} />
          <Resistencia x={medio - 38} y={y} texto="R_2" />
          <Hilo puntos={[[medio - 14, y], [medio + 14, y]]} />
          <Resistencia x={medio + 38} y={y} texto="R_3" />
          <Hilo puntos={[[medio + 62, y], [x1, y]]} />
        </g>
      ) : (
        <g>
          <Hilo puntos={[[x0, y], [x0 + 30, y]]} />
          <Hilo puntos={[[medio - 24, y - 30], [x0 + 30, y - 30], [x0 + 30, y + 36], [medio - 24, y + 36]]} />
          <Resistencia x={medio} y={y - 30} />
          <Resistencia x={medio} y={y + 36} />
          <Hilo puntos={[[medio + 24, y - 30], [x1 - 30, y - 30], [x1 - 30, y + 36], [medio + 24, y + 36]]} />
          <Hilo puntos={[[x1 - 30, y], [x1, y]]} />
          <T x={medio + 46} y={y - 38} size={17} bold>R_2</T>
          <T x={medio + 46} y={y + 56} size={17} bold>R_3</T>
        </g>
      )}
      <Nodo x={60} y={110} nombre="A" /><Nodo x={420} y={110} nombre="B" />
      <T x={130} y={252} size={16} color={CAL.muted} bold>R_2 con R_3</T>
      <BotonSvg x={60} y={264} w={140} h={36} label={`Unión de R2 con R3: ${m.pareja}`} text={`en ${m.pareja}`} onPress={() => onChange({ ...m, pareja: otra(m.pareja) })} />
      <T x={350} y={252} size={16} color={CAL.muted} bold>R_1 con esa pareja</T>
      <BotonSvg x={280} y={264} w={140} h={36} label={`Unión de R1 con la pareja: ${m.resto}`} text={`en ${m.resto}`} onPress={() => onChange({ ...m, resto: otra(m.resto) })} />
    </Lienzo>
  );
}

export default function C02Potencia() {
  const [state, setState] = useNotebookState("oye3-02", INITIAL, validate);
  const result = state.checked ? checkR2(state) : null;
  return (
    <Leccion id="oye3-02" title="Series, paralelos y potencia" level={LEVEL} dudas={C02_DOUBTS} onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "En serie", eyebrow: "misma intensidad",
          textos: [
            <p key="a">Una detrás de otra, sin nudos en medio: por las dos pasa la misma I.</p>,
            <Fragment key="b">
              <p>Las tensiones se suman y las resistencias también:</p>
              <Formula tex={String.raw`R = R_1 + R_2`} />
            </Fragment>,
          ],
          figura: (beat) => <SerieFigure beat={beat} />,
        },
        {
          titulo: "En paralelo", eyebrow: "misma tensión",
          textos: [
            <p key="a">Las dos unen los mismos dos nudos: tienen la misma V.</p>,
            <Fragment key="b">
              <p>La corriente se reparte, más por la resistencia menor:</p>
              <Formula tex={String.raw`\dfrac{1}{R} = \dfrac{1}{R_1} + \dfrac{1}{R_2}`} />
              <Note tone="red">No olvides invertir al final.</Note>
            </Fragment>,
          ],
          figura: (beat) => <ParaleloFigure beat={beat} />,
        },
        {
          titulo: "Potencia y ley de Joule", eyebrow: "energía por segundo",
          textos: [
            <Fragment key="a">
              <p>Una pila ideal entrega cada segundo:</p>
              <Formula tex={String.raw`P = \varepsilon\,I`} />
            </Fragment>,
            <Fragment key="b">
              <p>Una resistencia la convierte en calor:</p>
              <Formula tex={String.raw`P = V I = I^2 R = \dfrac{V^2}{R}`} />
            </Fragment>,
          ],
          figura: (beat) => <PotenciaFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: reducir y deshacer",
        lead: "Se conocen las resistencias y la pila.",
        caption: "Redibuja el circuito en cada reducción.",
        steps: [
          { tex: String.raw`R_p = \dfrac{R_1 R_2}{R_1 + R_2}`, reason: "Se agrupa de dentro hacia fuera: en serie se suman; en paralelo, producto entre suma." },
          { tex: String.raw`I = \dfrac{\varepsilon}{R_{eq}}`, reason: "Corriente que da la pila." },
          { tex: String.raw`P_i = I_i^2 R_i`, reason: "Se deshace la reducción para hallar la corriente y la potencia de cada una." },
        ],
      }}
      reto={{
        titulo: "Reto: consigue 2R/3",
        lead: <>Las tres resistencias valen <strong>R</strong>. Elige las uniones para que entre A y B haya <strong>2R/3</strong>.</>,
        caption: "Pulsa cada ficha para cambiar la unión.", result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure m={state} onChange={(m) => setState({ pareja: m.pareja, resto: m.resto, checked: false })} />,
      }}
    />
  );
}
