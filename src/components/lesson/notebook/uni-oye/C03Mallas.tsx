"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { BotonSvg, CAL } from "../uni-calc/dibujo";
import { Lienzo, T } from "../uni-myt/dibujo";
import { OYE } from "./capas";
import { Corriente, Hilo, Nodo, Pila, Resistencia } from "./circuito";
import { LEVEL, R3, checkR3, corrienteMalla, type Sentidos } from "./tema3";
import { C03_DOUBTS } from "./tema3-dudas";

type State = { s: Sentidos; checked: boolean };
const INITIAL: State = { s: R3.inicial, checked: false };
const sentido = (v: unknown) => (v === -1 ? -1 : 1);
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const a = Array.isArray(s.s) ? s.s : R3.inicial;
  return { s: [sentido(a[0]), sentido(a[1]), sentido(a[2])], checked: s.checked === true };
};

function PilaRealFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Pila con resistencia interna conectada a una resistencia">
      <rect x={90} y={188} width={230} height={76} rx={10} fill={CAL.fTint} stroke={CAL.muted} strokeDasharray="6 5" />
      <Hilo puntos={[[136, 230], [70, 230], [70, 90], [216, 90]]} />
      <Hilo puntos={[[184, 230], [236, 230]]} />
      <Hilo puntos={[[284, 230], [400, 230], [400, 90], [264, 90]]} />
      <Pila x={160} y={230} texto="ε" />
      <Resistencia x={260} y={230} texto="r" />
      <Resistencia x={240} y={90} texto="R" />
      <T x={205} y={286} size={17} bold>pila real</T>
      <Corriente x={70} y={150} ang={90} texto="I" dx={20} dy={6} />
      <Nodo x={70} y={160} /><Nodo x={400} y={160} />
      {beat >= 1 && <T x={240} y={152} size={18} bold>V = ε − I r = I R</T>}
    </Lienzo>
  );
}

function MallaFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Una sola malla con dos pilas enfrentadas">
      <Hilo puntos={[[136, 80], [80, 80], [80, 240], [216, 240]]} />
      <Hilo puntos={[[184, 80], [296, 80]]} />
      <Hilo puntos={[[344, 80], [400, 80], [400, 240], [264, 240]]} />
      <Pila x={160} y={80} invertida texto="ε_1" />
      <Pila x={320} y={80} texto="ε_2" />
      <Resistencia x={240} y={240} texto="R" />
      {beat >= 1 && (
        <g>
          <Corriente x={240} y={80} texto="I" />
          <T x={240} y={150} size={18} color={OYE.I} bold>flecha elegida: horaria</T>
          <T x={240} y={180} size={18} bold>ε_1 a favor; ε_2 en contra</T>
        </g>
      )}
      <T x={240} y={300} size={18} bold>{beat >= 2 ? "I = (ε_1 − ε_2) / R" : "¿hacia dónde gira?"}</T>
    </Lienzo>
  );
}

function KirchhoffFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Circuito de dos mallas">
      <Hilo puntos={[[70, 126], [70, 70], [136, 70]]} />
      <Hilo puntos={[[184, 70], [296, 70]]} />
      <Hilo puntos={[[344, 70], [410, 70], [410, 126]]} />
      <Hilo puntos={[[70, 174], [70, 250], [410, 250], [410, 174]]} />
      <Hilo puntos={[[240, 70], [240, 126]]} />
      <Hilo puntos={[[240, 174], [240, 250]]} />
      <Pila x={70} y={150} vertical /><T x={42} y={156} size={18} bold>ε_1</T>
      <Pila x={410} y={150} vertical /><T x={442} y={156} size={18} bold>ε_2</T>
      <Resistencia x={160} y={70} texto="R_1" />
      <Resistencia x={320} y={70} texto="R_2" />
      <Resistencia x={240} y={150} vertical texto="R_3" />
      <Nodo x={240} y={70} nombre="N" />
      <Corriente x={108} y={70} texto="I_1" />
      <Corriente x={372} y={70} ang={180} texto="I_2" />
      <Corriente x={240} y={210} ang={-90} texto="I_3" dx={24} dy={6} />
      {beat >= 1 && <T x={240} y={30} size={18} color={OYE.I} bold>nudo: I_1 + I_2 = I_3</T>}
      {beat >= 2 && <T x={155} y={290} size={18} bold>malla 1</T>}
      {beat >= 2 && <T x={325} y={290} size={18} bold>malla 2</T>}
    </Lienzo>
  );
}

function RetoFigure({ s, onFlip }: { s: Sentidos; onFlip: (k: number) => void }) {
  const i = corrienteMalla(s);
  // Recorrido horario: arriba hacia la derecha, derecha hacia abajo, abajo hacia la izquierda.
  return (
    <Lienzo label="Reto: orientar tres pilas" interactive>
      <Hilo puntos={[[136, 70], [80, 70], [80, 230], [216, 230]]} />
      <Hilo puntos={[[184, 70], [296, 70]]} />
      <Hilo puntos={[[344, 70], [400, 70], [400, 126]]} />
      <Hilo puntos={[[400, 174], [400, 230], [264, 230]]} />
      {/* Empuja en horario cuando el positivo queda por delante según el recorrido. */}
      <Pila x={160} y={70} invertida={s[0] > 0} texto="12 V" />
      <Pila x={320} y={70} invertida={s[1] > 0} texto="6 V" />
      <Pila x={400} y={150} vertical invertida={s[2] > 0} />
      <T x={446} y={156} size={17} bold>3 V</T>
      <Resistencia x={240} y={230} texto="3 Ω" />
      <T x={240} y={150} size={19} color={OYE.I} bold>pide: 1 A en sentido horario</T>
      <path d="M 196 112 H 284 M 274 105 L 286 112 L 274 119" fill="none" stroke={OYE.I} strokeWidth={2.5} />
      {[{ x: 110, t: "12 V" }, { x: 240, t: "6 V" }, { x: 370, t: "3 V" }].map((b, k) => (
        <BotonSvg key={b.t} x={b.x - 56} y={270} w={112} h={36} label={`Girar la pila de ${b.t}: ${s[k]! > 0 ? "horario" : "antihorario"}`} text={`girar ${b.t}`} onPress={() => onFlip(k)} />
      ))}
      <desc>{`Intensidad actual ${Math.abs(i)} A`}</desc>
    </Lienzo>
  );
}

export default function C03Mallas() {
  const [state, setState] = useNotebookState("oye3-03", INITIAL, validate);
  const result = state.checked ? checkR3(state.s) : null;
  return (
    <Leccion id="oye3-03" title="Pilas y mallas" level={LEVEL} dudas={C03_DOUBTS} onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "La pila real", eyebrow: "fem y resistencia interna",
          textos: [
            <p key="a">Una pila sube el potencial una cantidad ε, de su borne − (placa corta) al + (placa larga). La real tiene además una resistencia interna r.</p>,
            <Fragment key="b">
              <p>Entre sus bornes, dando corriente, queda menos que ε:</p>
              <Formula tex={String.raw`V = \varepsilon - I\,r`} />
              <Note tone="blue">Un voltímetro ideal marca esa V y no toma corriente.</Note>
            </Fragment>,
          ],
          figura: (beat) => <PilaRealFigure beat={beat} />,
        },
        {
          titulo: "Una sola malla", eyebrow: "ley de Ohm generalizada",
          textos: [
            <p key="a">Con varias pilas en el mismo lazo, unas empujan la corriente y otras se oponen.</p>,
            <p key="b">Dibuja una flecha, la que quieras, y marca qué pilas van a favor (salen por su +).</p>,
            <Fragment key="c">
              <p>Suma las fem con su signo y divide entre toda la resistencia del lazo:</p>
              <Formula tex={String.raw`I = \dfrac{\sum \varepsilon}{\sum R}`} />
              <Note tone="red">Si sale negativa, la corriente va al revés.</Note>
            </Fragment>,
          ],
          figura: (beat) => <MallaFigure beat={beat} />,
        },
        {
          titulo: "Varias mallas", eyebrow: "leyes de Kirchhoff",
          textos: [
            <p key="a">Pon una corriente con su flecha en cada rama.</p>,
            <Fragment key="b">
              <p>En un nudo, lo que entra sale:</p>
              <Formula tex={String.raw`\sum I_{\text{entra}} = \sum I_{\text{sale}}`} />
            </Fragment>,
            <Fragment key="c">
              <p>Al dar la vuelta completa a una malla, los saltos de potencial suman cero:</p>
              <Formula tex={String.raw`\sum \varepsilon = \sum I R`} />
            </Fragment>,
          ],
          figura: (beat) => <KirchhoffFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: intensidades",
        lead: "Se conocen las pilas y las resistencias.",
        caption: "No cambies las flechas a mitad del problema.",
        steps: [
          { tex: String.raw`I_1,\; I_2,\; I_3`, reason: "Una flecha por rama, antes de escribir nada." },
          { tex: String.raw`I_1 + I_2 = I_3`, reason: "Un nudo menos que los que haya." },
          { tex: String.raw`\varepsilon_1 = I_1 R_1 + I_3 R_3`, reason: "Una ecuación por malla: fem a favor, positiva; caída a favor de la flecha, positiva." },
          { tex: String.raw`I < 0 \Rightarrow \text{sentido contrario}`, reason: "Se resuelve y se dice el sentido real." },
        ],
      }}
      reto={{
        titulo: "Reto: deja pasar 1 A",
        lead: <>Gira las pilas para que por la malla circule <strong>1 A en sentido horario</strong>.</>,
        caption: "La placa larga es el borne +.", result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure s={state.s} onFlip={(k) => setState((st) => ({ s: st.s.map((v, j) => (j === k ? -v : v)) as unknown as Sentidos, checked: false }))} />,
      }}
    />
  );
}
