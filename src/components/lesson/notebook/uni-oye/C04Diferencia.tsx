"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { BotonSvg, CAL } from "../uni-calc/dibujo";
import { Lienzo, T } from "../uni-myt/dibujo";
import { OYE } from "./capas";
import { Corriente, Hilo, Nodo, Pila, Resistencia } from "./circuito";
import { LEVEL, R4, checkR4, type Salto, type Saltos } from "./tema3";
import { C04_DOUBTS } from "./tema3-dudas";

type State = { s: Saltos; checked: boolean };
const INITIAL: State = { s: R4.inicial, checked: false };
const salto = (v: unknown): Salto => (v === "baja" ? "baja" : "sube");
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const a = Array.isArray(s.s) ? s.s : R4.inicial;
  return { s: [salto(a[0]), salto(a[1]), salto(a[2])], checked: s.checked === true };
};

function SaltosFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Saltos de potencial en una resistencia y en una pila">
      <T x={110} y={34} size={17} color={CAL.muted} bold>recorres →</T>
      <Hilo puntos={[[50, 90], [96, 90]]} /><Resistencia x={120} y={90} texto="R" /><Hilo puntos={[[144, 90], [190, 90]]} />
      <Corriente x={72} y={90} texto="I" />
      <T x={340} y={96} size={19} color={CAL.bad} bold>baja: −I R</T>
      {beat >= 1 && (
        <g>
          <Hilo puntos={[[50, 170], [96, 170]]} /><Resistencia x={120} y={170} texto="R" /><Hilo puntos={[[144, 170], [190, 170]]} />
          <Corriente x={72} y={170} ang={180} texto="I" />
          <T x={340} y={176} size={19} color={CAL.ok} bold>sube: +I R</T>
        </g>
      )}
      {beat >= 2 && (
        <g>
          <Hilo puntos={[[50, 260], [96, 260]]} /><Pila x={120} y={260} invertida texto="ε" /><Hilo puntos={[[144, 260], [190, 260]]} />
          <T x={340} y={266} size={19} color={CAL.ok} bold>de − a +: +ε</T>
        </g>
      )}
    </Lienzo>
  );
}

function CaminoFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Camino de A a B por una rama">
      <Hilo puntos={[[50, 120], [106, 120]]} />
      <Resistencia x={130} y={120} texto="R_1" />
      <Hilo puntos={[[154, 120], [216, 120]]} />
      <Pila x={240} y={120} invertida texto="ε" />
      <Hilo puntos={[[264, 120], [326, 120]]} />
      <Resistencia x={350} y={120} texto="R_2" />
      <Hilo puntos={[[374, 120], [430, 120]]} />
      <Nodo x={50} y={120} nombre="A" /><Nodo x={430} y={120} nombre="B" />
      <Corriente x={80} y={120} texto="I" /><Corriente x={300} y={120} texto="I" /><Corriente x={405} y={120} texto="I" />
      {beat >= 1 && (
        <g>
          <T x={130} y={168} size={18} color={CAL.bad} bold>−I R_1</T>
          <T x={240} y={168} size={18} color={CAL.ok} bold>+ε</T>
          <T x={350} y={168} size={18} color={CAL.bad} bold>−I R_2</T>
          <T x={240} y={226} size={19} bold>V_A − I R_1 + ε − I R_2 = V_B</T>
        </g>
      )}
    </Lienzo>
  );
}

function DosCaminosFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Dos caminos entre A y B">
      <Hilo puntos={[[80, 160], [80, 80], [216, 80]]} />
      <Hilo puntos={[[264, 80], [400, 80], [400, 160]]} />
      <Hilo puntos={[[80, 160], [80, 240], [216, 240]]} />
      <Hilo puntos={[[264, 240], [400, 240], [400, 160]]} />
      <Resistencia x={240} y={80} texto="R_1" />
      <Pila x={240} y={240} texto="ε" />
      <Nodo x={80} y={160} nombre="A" dx={-18} dy={6} /><Nodo x={400} y={160} nombre="B" dx={18} dy={6} />
      <path d="M 130 118 H 350 M 339 111 L 351 118 L 339 125" fill="none" stroke={CAL.p} strokeWidth={2.5} />
      <T x={240} y={142} size={17} color={CAL.p} bold>camino de arriba</T>
      {beat >= 1 && (
        <g>
          <path d="M 130 200 H 350 M 339 193 L 351 200 L 339 207" fill="none" stroke={OYE.E} strokeWidth={2.5} />
          <T x={240} y={188} size={17} color={OYE.E} bold>camino de abajo</T>
          <T x={240} y={300} size={19} bold>los dos dan el mismo V_B − V_A</T>
        </g>
      )}
    </Lienzo>
  );
}

function RetoFigure({ s, onToggle }: { s: Saltos; onToggle: (k: number) => void }) {
  const nombres = ["R_1", "pila", "R_2"];
  return (
    <Lienzo label="Reto: signo de cada salto de A a B" interactive>
      <Hilo puntos={[[40, 120], [106, 120]]} />
      <Resistencia x={130} y={120} texto="R_1" />
      <Hilo puntos={[[154, 120], [216, 120]]} />
      <Pila x={240} y={120} invertida texto="ε" />
      <Hilo puntos={[[264, 120], [326, 120]]} />
      <Resistencia x={350} y={120} texto="R_2" />
      <Hilo puntos={[[374, 120], [440, 120]]} />
      <Hilo puntos={[[185, 120], [185, 50]]} /><Hilo puntos={[[300, 120], [300, 50]]} />
      <Nodo x={185} y={120} /><Nodo x={300} y={120} />
      <Nodo x={40} y={120} nombre="A" /><Nodo x={440} y={120} nombre="B" />
      <Corriente x={72} y={120} texto="I_1" />
      <Corriente x={405} y={120} ang={180} texto="I_2" />
      <T x={243} y={46} size={16} color={CAL.muted} bold>a otras ramas</T>
      <path d="M 70 172 H 410 M 399 165 L 411 172 L 399 179" fill="none" stroke={CAL.p} strokeWidth={2.5} />
      <T x={240} y={200} size={17} color={CAL.p} bold>recorres de A a B</T>
      {[130, 240, 350].map((x, k) => (
        <BotonSvg key={x} x={x - 46} y={232} w={92} h={40} label={`Salto en ${["R1", "la pila", "R2"][k]}: ${s[k]}`} text={s[k] === "sube" ? "sube" : "baja"} onPress={() => onToggle(k)} />
      ))}
      {[130, 240, 350].map((x, k) => <T key={x} x={x} y={294} size={16} color={CAL.muted} bold>{nombres[k]}</T>)}
    </Lienzo>
  );
}

export default function C04Diferencia() {
  const [state, setState] = useNotebookState("oye3-04", INITIAL, validate);
  const result = state.checked ? checkR4(state.s) : null;
  return (
    <Leccion id="oye3-04" title="Diferencia de potencial entre dos puntos" level={LEVEL} dudas={C04_DOUBTS} onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Los tres saltos", eyebrow: "signos al recorrer",
          textos: [
            <p key="a">Resistencia recorrida a favor de la corriente: el potencial baja.</p>,
            <p key="b">En contra de la corriente: sube.</p>,
            <p key="c">Pila: de − a + sube ε; de + a − baja ε. La corriente no influye.</p>,
          ],
          figura: (beat) => <SaltosFigure beat={beat} />,
        },
        {
          titulo: "Recorrer un camino", eyebrow: "de A hasta B",
          textos: [
            <p key="a">Elige un camino de A a B y sigue siempre el mismo sentido.</p>,
            <Fragment key="b">
              <p>Parte de V<sub>A</sub>, añade cada salto y llegas a V<sub>B</sub>:</p>
              <Formula tex={String.raw`V_A + \sum \Delta V = V_B`} />
              <Note tone="red">Una resistencia sin corriente no tiene salto.</Note>
            </Fragment>,
          ],
          figura: (beat) => <CaminoFigure beat={beat} />,
        },
        {
          titulo: "Comprobar por otro camino", eyebrow: "el resultado no depende del recorrido",
          textos: [
            <p key="a">Entre dos puntos, la diferencia de potencial es una sola.</p>,
            <Fragment key="b">
              <p>Calcúlala por otra rama. Si no coincide, hay un signo mal:</p>
              <Formula tex={String.raw`V_{AB} = V_A - V_B`} />
            </Fragment>,
          ],
          figura: (beat) => <DosCaminosFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: V entre A y B",
        lead: <>Se pide V<sub>A</sub> − V<sub>B</sub> en un circuito en régimen estacionario.</>,
        caption: "Primero las corrientes; después el paseo.",
        steps: [
          { tex: String.raw`I = \dfrac{\sum \varepsilon}{\sum R}`, reason: "Corrientes de las mallas que están cerradas." },
          { tex: String.raw`V_B + \sum \Delta V = V_A`, reason: "Se camina de B a A sumando saltos." },
          { tex: String.raw`\Delta V = \pm I R, \quad \Delta V = \pm \varepsilon`, reason: "Cada signo según el sentido del recorrido." },
          { tex: String.raw`V_A - V_B > 0 \Rightarrow V_A > V_B`, reason: "El signo dice qué punto está más alto." },
        ],
      }}
      reto={{
        titulo: "Reto: pon los signos",
        lead: <>Vas de <strong>A a B</strong>. Marca si el potencial sube o baja en cada elemento.</>,
        caption: "Pulsa cada ficha para cambiarla.", result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure s={state.s} onToggle={(k) => setState((st) => ({ s: st.s.map((v, j) => (j === k ? (v === "sube" ? "baja" : "sube") : v)) as unknown as Saltos, checked: false }))} />,
      }}
    />
  );
}
