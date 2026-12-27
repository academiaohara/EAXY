"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { BotonSvg, CAL } from "../uni-calc/dibujo";
import { Lienzo, T } from "../uni-myt/dibujo";
import { Capas, OYE } from "./capas";
import { Condensador, Hilo, Nodo } from "./circuito";
import { LEVEL, R5, checkR5, type Montaje, type Union } from "./tema2";
import { B05_DOUBTS } from "./tema2-dudas";
import { CotaV, Placas } from "./tema2-piezas";

type State = Montaje & { checked: boolean };
const INITIAL: State = { ...R5.inicial, checked: false };
const union = (v: unknown, d: Union): Union => (v === "serie" || v === "paralelo" ? v : d);
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { pareja: union(s.pareja, INITIAL.pareja), resto: union(s.resto, INITIAL.resto), checked: s.checked === true };
};

function PlanoFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Condensador plano">
      <Placas x={90} y={100} w={260} h={110} franjas={[{ f: 1, tipo: "aire", campo: beat >= 1 ? 1.4 : 0 }]} />
      <T x={46} y={96} size={19} color={OYE.mas} bold>+Q</T>
      <T x={46} y={228} size={19} color={OYE.menos} bold>−Q</T>
      <CotaV x={382} y0={100} y1={210} texto="d" />
      <T x={220} y={46} size={18} bold>armaduras de área S</T>
      {beat >= 1 && <T x={310} y={162} size={19} color={OYE.E} bold>E = V/d</T>}
      {beat >= 2 && <T x={220} y={296} size={19} bold>C = ε_0 S/d</T>}
    </Lienzo>
  );
}

function CilindroFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Corte de un cable coaxial">
      <Capas cx={220} cy={160} escala={44} capas={[{ a: 1, tipo: "conductor" }, { de: 2.7, a: 3, tipo: "conductor" }]}
        radios={[{ r: 1, texto: "a", ang: 215 }, { r: 2.7, texto: "b", ang: 140 }]}
        cargas={[{ r: 1, signo: 1, n: 6 }, { r: 2.7, signo: beat >= 1 ? -1 : 0, lado: "fuera", n: 16 }]}
        flechas={beat >= 1 ? [{ r: 1.85, sentido: 1, n: 8, largo: 30 }] : []} />
      <T x={420} y={52} size={17} bold>por metro:</T>
      <T x={420} y={78} size={18} color={OYE.mas} bold>+λ y −λ</T>
    </Lienzo>
  );
}

function SerieParaleloFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Condensadores en serie y en paralelo">
      <T x={240} y={32} size={19} bold>En serie: la misma Q</T>
      <Hilo puntos={[[96, 80], [166, 80]]} />
      <Condensador x={190} y={80} texto="C_1" />
      <Hilo puntos={[[214, 80], [266, 80]]} />
      <Condensador x={290} y={80} texto="C_2" />
      <Hilo puntos={[[314, 80], [384, 80]]} />
      <Nodo x={96} y={80} nombre="A" /><Nodo x={384} y={80} nombre="B" />
      {beat >= 1 && (
        <g>
          <T x={240} y={158} size={19} bold>En paralelo: la misma V</T>
          <Hilo puntos={[[96, 236], [160, 236]]} />
          <Hilo puntos={[[216, 196], [160, 196], [160, 276], [216, 276]]} />
          <Condensador x={240} y={196} texto="" />
          <Condensador x={240} y={276} texto="" />
          <Hilo puntos={[[264, 196], [320, 196], [320, 276], [264, 276]]} />
          <Hilo puntos={[[320, 236], [384, 236]]} />
          <T x={240} y={226} size={17} bold>C_1</T>
          <T x={240} y={306} size={17} bold>C_2</T>
          <Nodo x={96} y={236} nombre="A" /><Nodo x={384} y={236} nombre="B" />
        </g>
      )}
    </Lienzo>
  );
}

function RetoFigure({ m, onChange }: { m: Montaje; onChange: (m: Montaje) => void }) {
  const otra = (u: Union): Union => (u === "serie" ? "paralelo" : "serie");
  const serie = m.pareja === "serie";
  const paralelo = m.resto === "paralelo";
  // La pareja C2, C3 ocupa de x = 190 a 390, a la altura y.
  const y = paralelo ? 160 : 110;
  const x0 = paralelo ? 140 : 210;
  const x1 = paralelo ? 340 : 390;
  const medio = (x0 + x1) / 2;
  const pareja = serie ? (
    <g>
      <Hilo puntos={[[x0, y], [medio - 62, y]]} />
      <Condensador x={medio - 38} y={y} texto="C_2" />
      <Hilo puntos={[[medio - 14, y], [medio + 14, y]]} />
      <Condensador x={medio + 38} y={y} texto="C_3" />
      <Hilo puntos={[[medio + 62, y], [x1, y]]} />
    </g>
  ) : (
    <g>
      <Hilo puntos={[[x0, y], [x0 + 30, y]]} />
      <Hilo puntos={[[medio - 24, y - 36], [x0 + 30, y - 36], [x0 + 30, y + 36], [medio - 24, y + 36]]} />
      <Condensador x={medio} y={y - 36} />
      <Condensador x={medio} y={y + 36} />
      <Hilo puntos={[[medio + 24, y - 36], [x1 - 30, y - 36], [x1 - 30, y + 36], [medio + 24, y + 36]]} />
      <Hilo puntos={[[x1 - 30, y], [x1, y]]} />
      <T x={medio + 46} y={y - 44} size={17} bold>C_2</T>
      <T x={medio + 46} y={y + 58} size={17} bold>C_3</T>
    </g>
  );
  return (
    <Lienzo label="Reto: montaje de tres condensadores iguales" interactive>
      {paralelo ? (
        <g>
          <Hilo puntos={[[60, 110], [100, 110]]} />
          <Hilo puntos={[[216, 60], [100, 60], [100, 160], [140, 160]]} />
          <Condensador x={240} y={60} texto="C_1" />
          <Hilo puntos={[[264, 60], [380, 60], [380, 160], [340, 160]]} />
          <Hilo puntos={[[380, 110], [420, 110]]} />
        </g>
      ) : (
        <g>
          <Hilo puntos={[[60, 110], [96, 110]]} />
          <Condensador x={120} y={110} texto="C_1" />
          <Hilo puntos={[[144, 110], [210, 110]]} />
          <Hilo puntos={[[390, 110], [420, 110]]} />
        </g>
      )}
      {pareja}
      <Nodo x={60} y={110} nombre="A" /><Nodo x={420} y={110} nombre="B" />
      <T x={130} y={252} size={16} color={CAL.muted} bold>C_2 con C_3</T>
      <BotonSvg x={60} y={264} w={140} h={36} label={`Unión de C2 con C3: ${m.pareja}`} text={`en ${m.pareja}`} onPress={() => onChange({ ...m, pareja: otra(m.pareja) })} />
      <T x={350} y={252} size={16} color={CAL.muted} bold>C_1 con esa pareja</T>
      <BotonSvg x={280} y={264} w={140} h={36} label={`Unión de C1 con la pareja: ${m.resto}`} text={`en ${m.resto}`} onPress={() => onChange({ ...m, resto: otra(m.resto) })} />
    </Lienzo>
  );
}

export default function B05Condensador() {
  const [state, setState] = useNotebookState("oye2-05", INITIAL, validate);
  const result = state.checked ? checkR5(state) : null;
  return (
    <Leccion id="oye2-05" title="Condensadores en serie y en paralelo" level={LEVEL} dudas={B05_DOUBTS} onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "El condensador plano", eyebrow: "carga, campo y capacidad",
          textos: [
            <Fragment key="a">
              <p>Dos armaduras con cargas opuestas. La capacidad dice cuánta carga admiten por voltio:</p>
              <Formula tex={String.raw`C = \dfrac{Q}{V}`} />
            </Fragment>,
            <Fragment key="b">
              <p>Entre ellas el campo es uniforme, de + a −. Una carga q siente:</p>
              <Formula tex={String.raw`\vec F = q\,\vec E, \quad E = \dfrac{V}{d}`} />
            </Fragment>,
            <Fragment key="c">
              <p>La capacidad solo depende de la geometría y del material:</p>
              <Formula tex={String.raw`C = \dfrac{\varepsilon_0\,S}{d}`} />
            </Fragment>,
          ],
          figura: (beat) => <PlanoFigure beat={beat} />,
        },
        {
          titulo: "El condensador cilíndrico", eyebrow: "cable coaxial",
          textos: [
            <p key="a">Un alambre de radio a dentro de una funda de radio b. Por cada metro, el alambre tiene carga λ.</p>,
            <Fragment key="b">
              <p>Entre ambos el campo es radial. Integrándolo sale la diferencia de potencial:</p>
              <Formula tex={String.raw`V = \dfrac{\lambda}{2\pi\varepsilon_0}\ln\dfrac{b}{a}`} />
              <Formula tex={String.raw`\dfrac{C}{L} = \dfrac{2\pi\varepsilon_0}{\ln(b/a)}`} />
            </Fragment>,
          ],
          figura: (beat) => <CilindroFigure beat={beat} />,
        },
        {
          titulo: "Serie, paralelo y energía", eyebrow: "montajes",
          textos: [
            <Fragment key="a">
              <p>En serie comparten carga y las tensiones se suman:</p>
              <Formula tex={String.raw`\dfrac{1}{C} = \dfrac{1}{C_1} + \dfrac{1}{C_2}`} />
            </Fragment>,
            <Fragment key="b">
              <p>En paralelo comparten tensión y las cargas se suman:</p>
              <Formula tex={String.raw`C = C_1 + C_2`} />
              <p>Cada condensador guarda la energía:</p>
              <Formula tex={String.raw`U = \tfrac12 CV^2 = \dfrac{Q^2}{2C}`} />
              <Note tone="red">Van al revés que las resistencias.</Note>
            </Fragment>,
          ],
          figura: (beat) => <SerieParaleloFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: Q, V y U de cada uno",
        lead: "Se conocen las capacidades y la tensión de la batería.",
        caption: "Primero el equivalente; después se deshace el camino.",
        steps: [
          { tex: String.raw`Q = C_{eq}\,V`, reason: "Se reduce el montaje y sale la carga de la batería." },
          { tex: String.raw`V_i = \dfrac{Q}{C_i} \quad \text{(serie)}`, reason: "En serie, cada uno tiene esa Q." },
          { tex: String.raw`Q_i = C_i\,V \quad \text{(paralelo)}`, reason: "En paralelo, cada rama tiene esa V." },
          { tex: String.raw`U = \tfrac12 C_{eq} V^2`, reason: "La energía total es la del equivalente." },
        ],
      }}
      reto={{
        titulo: "Reto: consigue 3C/2",
        lead: <>Los tres condensadores valen <strong>C</strong>. Elige las uniones para que entre A y B haya <strong>3C/2</strong>.</>,
        caption: "Pulsa cada ficha para cambiar la unión.", result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure m={state} onChange={(m) => setState({ pareja: m.pareja, resto: m.resto, checked: false })} />,
      }}
    />
  );
}
