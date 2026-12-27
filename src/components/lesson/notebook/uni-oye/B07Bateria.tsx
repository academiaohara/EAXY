"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { BotonSvg, CAL } from "../uni-calc/dibujo";
import { Lienzo, T } from "../uni-myt/dibujo";
import { OYE } from "./capas";
import { Condensador, Hilo, Interruptor, Pila } from "./circuito";
import { FACTORES, LEVEL, MAGNITUDES, R7, checkR7 } from "./tema2";
import { B07_DOUBTS } from "./tema2-dudas";

type State = { v: number[]; checked: boolean };
const INITIAL: State = { v: [...R7.inicial], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.v) && s.v.length === 5 && s.v.every((x) => enRango(x, 0, 2, 1));
  return { v: ok ? [...s.v!] : [...R7.inicial], checked: s.checked === true };
};

/** Pila, interruptor y condensador en una malla. */
function Malla({ abierto, dielectrico }: { abierto: boolean; dielectrico: boolean }) {
  return (
    <g>
      <Hilo puntos={[[100, 116], [100, 60], [176, 60]]} />
      <Interruptor x={200} y={60} abierto={abierto} />
      <Hilo puntos={[[224, 60], [360, 60], [360, 116]]} />
      <Condensador x={360} y={140} vertical dielectrico={dielectrico} texto="C" />
      <Hilo puntos={[[360, 164], [360, 214], [100, 214], [100, 164]]} />
      <Pila x={100} y={140} vertical />
      <T x={58} y={146} size={19} bold>ε</T>
    </g>
  );
}

function Tabla({ lineas }: { lineas: readonly string[] }) {
  return (
    <g>
      {lineas.map((l, i) => (
        <T key={l} x={240} y={252 + i * 30} size={19} bold color={i ? OYE.E : CAL.ink}>{l}</T>
      ))}
    </g>
  );
}

function SinFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Condensador desconectado de la pila">
      <Malla abierto={beat >= 1} dielectrico={beat >= 2} />
      <Tabla lineas={beat === 0 ? ["cargado: Q = Cε"] : beat === 1 ? ["desconectado: Q fija"] : ["C × ε_r", "V, E y U se dividen entre ε_r"]} />
    </Lienzo>
  );
}

function ConFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Condensador conectado a la pila">
      <Malla abierto={false} dielectrico={beat >= 1} />
      <Tabla lineas={beat === 0 ? ["conectado: V = ε"] : ["C, Q y U × ε_r", "V y E no cambian"]} />
    </Lienzo>
  );
}

function RepartoFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Un condensador cargado se une a otro">
      <Hilo puntos={beat >= 1 ? [[130, 96], [130, 60], [350, 60]] : [[130, 96], [130, 76]]} />
      <Hilo puntos={beat >= 1 ? [[130, 144], [130, 180], [350, 180]] : [[130, 144], [130, 164]]} />
      {beat === 0 && <Hilo puntos={[[350, 96], [350, 76]]} />}
      {beat === 0 && <Hilo puntos={[[350, 144], [350, 164]]} />}
      {beat >= 1 && <Hilo puntos={[[350, 60], [350, 96]]} />}
      {beat >= 1 && <Hilo puntos={[[350, 144], [350, 180]]} />}
      <Condensador x={130} y={120} vertical texto="C_1" />
      <Condensador x={350} y={120} vertical texto="C_2" />
      <T x={70} y={126} size={18} color={OYE.mas} bold>{beat === 0 ? "Q_0" : "Q_1"}</T>
      <T x={304} y={126} size={18} color={OYE.mas} bold>{beat === 0 ? "0" : "Q_2"}</T>
      <Tabla lineas={beat === 0 ? ["antes: solo C_1 tiene carga"] : ["Q_1 + Q_2 = Q_0", "la misma V en los dos"]} />
    </Lienzo>
  );
}

export default function B07Bateria() {
  const [state, setState] = useNotebookState("oye2-07", INITIAL, validate);
  const result = state.checked ? checkR7(state.v) : null;
  const girar = (i: number) => setState((s) => ({ v: s.v.map((x, k) => (k === i ? (x + 1) % 3 : x)), checked: false }));
  return (
    <Leccion id="oye2-07" title="Con batería o sin ella" level={LEVEL} dudas={B07_DOUBTS} onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Sin batería", eyebrow: "la carga se queda",
          textos: [
            <p key="a">La pila carga el condensador.</p>,
            <p key="b">Al abrir el interruptor, la carga no puede salir: <strong>Q se conserva</strong>.</p>,
            <Fragment key="c">
              <p>Si ahora cambia C (dieléctrico, separación o chapa), lo demás sale de Q:</p>
              <Formula tex={String.raw`V = \dfrac{Q}{C}`} />
              <Formula tex={String.raw`U = \dfrac{Q^2}{2C}`} />
            </Fragment>,
          ],
          figura: (beat) => <SinFigure beat={beat} />,
        },
        {
          titulo: "Con batería", eyebrow: "la tensión se queda",
          textos: [
            <p key="a">Si sigue conectado, la pila mantiene <strong>V = ε</strong>.</p>,
            <Fragment key="b">
              <p>Al cambiar C, la pila da o recoge carga:</p>
              <Formula tex={String.raw`Q = C\,V`} />
              <Formula tex={String.raw`U = \tfrac12 CV^2`} />
              <Note tone="red">Antes de nada, pregúntate qué se queda fijo: Q o V.</Note>
            </Fragment>,
          ],
          figura: (beat) => <ConFigure beat={beat} />,
        },
        {
          titulo: "Volver a conectar", eyebrow: "reparto entre condensadores",
          textos: [
            <p key="a">Un condensador cargado y desconectado de la pila se une a otro descargado.</p>,
            <Fragment key="b">
              <p>Se conserva la carga y los dos acaban con la misma tensión:</p>
              <Formula tex={String.raw`V = \dfrac{Q_0}{C_1 + C_2}`} />
              <p>La energía final es menor: parte se pierde en los cables.</p>
            </Fragment>,
          ],
          figura: (beat) => <RepartoFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: antes y después",
        lead: "Se conoce el estado inicial y se cambia el condensador o sus conexiones.",
        caption: "La clave es decidir qué magnitud no cambia.",
        steps: [
          { tex: String.raw`Q_0 = C_0\,V_0`, reason: "Se describe el estado inicial." },
          { tex: String.raw`Q = Q_0 \quad \text{o} \quad V = V_0`, reason: "Sin pila se conserva Q; con pila, V." },
          { tex: String.raw`C_{nueva}`, reason: "Se calcula la capacidad después del cambio." },
          { tex: String.raw`V = \dfrac{Q}{C}, \quad U = \tfrac12 QV`, reason: "Salen las demás magnitudes." },
        ],
      }}
      reto={{
        titulo: "Reto: meter el dieléctrico sin pila",
        lead: <>El condensador está cargado y el interruptor, abierto. Se llena con un dieléctrico de <strong>εr = 2</strong>. ¿Por cuánto se multiplica cada magnitud?</>,
        caption: "Pulsa cada ficha hasta dejar su factor.", result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Lienzo label="Reto: factores al meter un dieléctrico" interactive>
            <Malla abierto dielectrico />
            {MAGNITUDES.map((m, i) => (
              <g key={m}>
                <T x={60 + i * 90} y={252} size={20} bold>{m}</T>
                <BotonSvg x={24 + i * 90} y={264} w={72} h={36} label={`Factor de ${m}: ${FACTORES[state.v[i]!]}`} text={FACTORES[state.v[i]!]!} onPress={() => girar(i)} />
              </g>
            ))}
          </Lienzo>
        ),
      }}
    />
  );
}
