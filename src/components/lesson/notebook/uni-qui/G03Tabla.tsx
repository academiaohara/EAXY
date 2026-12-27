"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { Lienzo, T } from "../uni-myt/dibujo";
import { TablaEq } from "./equilibrio";
import { FICHAS, LEVEL, R3, checkR3 } from "./tema7";
import { G03_DOUBTS } from "./tema7-dudas";

/** Química; Tema 7; 3. La tabla de equilibrio. */

type State = { c: number[]; checked: boolean };
const INITIAL: State = { c: [...R3.inicial], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.c) && s.c.length === 3 && s.c.every((v) => enRango(v, 0, FICHAS.length - 1));
  return { c: ok ? (s.c as number[]) : [...R3.inicial], checked: s.checked === true };
};

const ESP = ["H₂", "I₂", "HI"] as const;

function FilasFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Tabla de inicio, cambio y equilibrio">
      <T x={240} y={46} size={22} bold>H₂ + I₂ ⇌ 2 HI</T>
      <TablaEq y={70} rh={46} unidad="mol" especies={ESP} inicio={["a", "b", "0"]} cambio={["−x", "−x", "+2x"]} equilibrio={["a − x", "b − x", "2x"]} filas={beat + 1} />
      {beat >= 1 && <T x={240} y={290} size={18}>el cambio sigue los coeficientes: 1, 1 y 2</T>}
    </Lienzo>
  );
}

function RaizFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Última fila metida en la constante">
      <TablaEq y={16} unidad="mol" especies={ESP} inicio={["a", "a", "0"]} cambio={["−x", "−x", "+2x"]} equilibrio={["a − x", "a − x", "2x"]} />
      <T x={240} y={214} size={21} bold>{"Kc = (2x/V)² / ((a − x)/V)²"}</T>
      {beat >= 1 && (<>
        <T x={240} y={252} size={21} bold>{"Kc = (2x)² / (a − x)²"}</T>
        <T x={240} y={292} size={20}>{"se saca la raíz: √Kc = 2x / (a − x)"}</T>
      </>)}
    </Lienzo>
  );
}

function PresionFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Tabla en presiones">
      <T x={240} y={38} size={21} bold>N₂O₄ ⇌ 2 NO₂</T>
      <TablaEq y={60} rh={44} unidad="atm" especies={["N₂O₄", "NO₂"]} inicio={["P₀", "0"]} cambio={["−p", "+2p"]} equilibrio={["P₀ − p", "2p"]} />
      <T x={240} y={272} size={19}>{beat ? "si conoces una presión final, de ahí sale p" : "P total = (P₀ − p) + 2p = P₀ + p"}</T>
    </Lienzo>
  );
}

export default function G03Tabla() {
  const [state, setState] = useNotebookState("qca7-03", INITIAL, validate);
  const result = state.checked ? checkR3(state.c) : null;
  return (
    <Leccion id="qca7-03" title="La tabla de equilibrio" level={LEVEL} dudas={G03_DOUBTS} onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Inicio, cambio y equilibrio", eyebrow: "la tabla",
          textos: [
            <p key="a">En la primera fila se escribe lo que se introduce en el recipiente.</p>,
            <p key="b">En la segunda, lo que cambia: se escribe con una sola incógnita, x, y los coeficientes.</p>,
            <p key="c">La tercera es la suma: es la única que puede ir en la constante.</p>,
          ],
          figura: (beat) => <FilasFigure beat={beat} />,
        },
        {
          titulo: "Sacar x", eyebrow: "resolver",
          textos: [
            <Fragment key="a"><p>Los moles de la última fila se dividen entre V y se meten en Kc.</p></Fragment>,
            <Fragment key="b"><p>Si queda un cuadrado perfecto, se saca la raíz. Si no, ecuación de segundo grado.</p><Note tone="red">Descarta la raíz que deje una cantidad negativa.</Note></Fragment>,
          ],
          figura: (beat) => <RaizFigure beat={beat} />,
        },
        {
          titulo: "La misma tabla en atm", eyebrow: "presiones",
          textos: [
            <Fragment key="a"><p>A volumen y temperatura constantes, se puede trabajar con presiones parciales y Kp.</p><Formula tex={String.raw`P_X = \dfrac{n_X RT}{V}`} /></Fragment>,
            <p key="b">Muchas veces no hace falta la constante para hallar x: basta una presión de equilibrio.</p>,
          ],
          figura: (beat) => <PresionFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: el equilibrio", lead: "Te dan las cantidades iniciales y K, o un dato del equilibrio.", caption: "Comprueba el final: metido en la expresión debe devolver K.",
        steps: [
          { tex: String.raw`n_{eq} = n_0 \pm \nu x`, reason: "Se monta la tabla; el signo lo da el sentido." },
          { tex: String.raw`K_c = \dfrac{\left(n_C/V\right)^c}{\left(n_A/V\right)^a}`, reason: "Solo la última fila, dividida entre V." },
          { tex: String.raw`x = \dfrac{-B \pm \sqrt{B^2 - 4AC}}{2A}`, reason: "Si sale de segundo grado." },
          { tex: String.raw`P_X = [X] RT`, reason: "Se responde lo que piden: moles, mol/L o atm." },
        ],
      }}
      reto={{
        titulo: "Reto: rellena el cambio",
        lead: "Se mezclan N₂ y H₂, sin NH₃. Pon las fichas de la fila del cambio.",
        caption: "Pulsa cada casilla morada para pasar de ficha.", result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Lienzo label="Reto: fila del cambio de la síntesis de amoniaco" interactive>
            <T x={240} y={50} size={22} bold>N₂ + 3 H₂ ⇌ 2 NH₃</T>
            <TablaEq y={80} rh={48} unidad="mol" especies={["N₂", "H₂", "NH₃"]} inicio={["a", "b", "0"]}
              cambio={state.c.map((v) => FICHAS[v]!)} equilibrio={["", "", ""]} ok={result?.ok}
              pulsa={{ label: (i) => `Cambio de ${["N₂", "H₂", "NH₃"][i]}: ${FICHAS[state.c[i]!]}`, onPress: (i) => setState((s) => ({ c: s.c.map((v, k) => (k === i ? (v + 1) % FICHAS.length : v)), checked: false })) }} />
          </Lienzo>
        ),
      }}
    />
  );
}
