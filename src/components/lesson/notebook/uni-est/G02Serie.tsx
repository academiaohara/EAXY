"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, Tx, enRango } from "../uni-alg/hojas";
import { BotonSvg, CAL, n } from "../uni-calc/dibujo";
import { b, Bloques, Diagrama, serie } from "./bloques";
import { Hoja } from "../uni-alg/matriz";
import { LEVEL, R2, checkR2 } from "./tema7";
import { G02_DOUBTS } from "./tema7-dudas";

/** Estadística; Tema 7; 2. Sistemas en serie. */

const r = String.raw;
type State = { n: number; checked: boolean };
const INITIAL: State = { n: R2.inicial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return enRango(s.n, R2.min, R2.max, 1) ? { n: s.n, checked: s.checked === true } : INITIAL;
};

const TRES = serie(b("A"), b("B"), b("C"));
const VALORES = serie(b("A", "A", "0,99"), b("B", "B", "0,9"), b("C", "C", "0,95"));

function ProductoFigure({ beat }: { beat: number }) {
  return (
    <Diagrama label="Tres bloques en serie con sus fiabilidades" sistema={VALORES} cy={130} marcados={beat >= 1 ? ["B"] : []}>
      <Tx x={240} y={230} size={21} bold anchor="middle" color={CAL.ink}>0,99 · 0,9 · 0,95 ≈ 0,8465</Tx>
      {beat >= 1 && <Tx x={240} y={266} size={19} anchor="middle" color={CAL.g}>menos que el peor de los tres (0,9)</Tx>}
    </Diagrama>
  );
}

function TasasFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Tres componentes exponenciales en serie equivalen a uno cuya tasa es la suma">
      <Bloques sistema={serie(b("1", "1", "λ_1"), b("2", "2", "λ_2"), b("3", "3", "λ_3"))} cy={95} />
      {beat >= 1 && (
        <>
          <Tx x={240} y={176} size={24} bold anchor="middle" color={CAL.muted}>≡</Tx>
          <Bloques sistema={b("s", "sistema", "λ_1 + λ_2 + λ_3")} cy={232} bw={170} />
        </>
      )}
    </Hoja>
  );
}

export default function G02Serie() {
  const [state, setState] = useNotebookState("est7-02", INITIAL, validate);
  const result = state.checked ? checkR2(state.n) : null;
  const R = R2.r ** state.n;
  const poner = (k: number) => setState({ n: Math.min(R2.max, Math.max(R2.min, k)), checked: false });
  const cadena = serie(...Array.from({ length: state.n }, (_, i) => b(String(i + 1))));
  return (
    <Leccion
      id="est7-02"
      title="Sistemas en serie"
      level={LEVEL}
      dudas={G02_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Hacen falta todos",
          eyebrow: "un solo camino",
          figura: (beat) => <Diagrama label="Serie de tres bloques: si uno falla no queda camino" sistema={TRES} caidos={beat >= 1 ? ["B"] : []} estado />,
          textos: [
            <p key="a">Un sistema está en <strong>serie</strong> si funciona solo cuando funcionan todos sus componentes. En el diagrama hay un único camino de la entrada a la salida.</p>,
            <p key="b">Basta que falle uno para cortar el camino. La salida se pone en rojo: el sistema ha caído.</p>,
          ],
        },
        {
          titulo: "Se multiplica",
          eyebrow: "fiabilidad en serie",
          figura: (beat) => <ProductoFigure beat={beat} />,
          textos: [
            <Fragment key="a">
              <p>Con componentes independientes, que funcionen todos es el producto de sus fiabilidades.</p>
              <Formula tex={r`R_S = R_1 \cdot R_2 \cdots R_n`} />
            </Fragment>,
            <Fragment key="b">
              <p>La serie es peor que su peor pieza. Cuantas más piezas, menos fiable.</p>
              <Note tone="red">«Falla si falla cualquiera» es serie. La probabilidad de fallo es 1 menos el producto, no la suma de los fallos.</Note>
            </Fragment>,
          ],
        },
        {
          titulo: "Con vidas exponenciales",
          eyebrow: "se suman las tasas",
          figura: (beat) => <TasasFigure beat={beat} />,
          textos: [
            <Fragment key="a">
              <p>Si cada vida es exponencial, al multiplicar las potencias de e se suman los exponentes.</p>
              <Formula tex={r`R_S(t) = e^{-\lambda_1 t} \cdot e^{-\lambda_2 t} \cdot e^{-\lambda_3 t}`} />
            </Fragment>,
            <Fragment key="b">
              <p>La serie entera vuelve a ser exponencial, con la suma de las tasas.</p>
              <Formula tex={r`R_S(t) = e^{-(\lambda_1 + \lambda_2 + \lambda_3) t}`} />
            </Fragment>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula",
        lead: "El sistema necesita todos sus componentes y se conoce cada fiabilidad.",
        caption: "Todas las R, evaluadas en el instante que toca.",
        steps: [
          { tex: r`S = C_1 \cap C_2 \cap \ldots \cap C_n`, reason: "Se escribe el suceso: funciona el 1 y el 2 y todos los demás." },
          { tex: r`R_S = \prod R_i`, reason: "Por independencia, se multiplica." },
          { tex: r`R_S = R^n`, reason: "Si son n iguales, es una potencia." },
          { tex: r`P(\bar S) = 1 - R_S`, reason: "Si piden que falle, el complementario." },
        ],
      }}
      reto={{
        titulo: "Reto: ¿cuántos caben?",
        lead: "Cada componente tiene fiabilidad 0,98. Forma la serie más larga que aún tenga fiabilidad 0,9 o más.",
        caption: "Añade o quita componentes.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: alargar una serie sin bajar de 0,9" interactive>
            <Bloques sistema={cadena} bw={34} cy={105} />
            <Tx x={240} y={185} size={22} bold anchor="middle" color={R >= R2.minimo ? CAL.ok : CAL.bad}>{`${state.n} en serie: R ≈ ${n(R, 4)}`}</Tx>
            <Tx x={240} y={214} size={18} anchor="middle" color={CAL.muted}>se pide R ≥ 0,9</Tx>
            <BotonSvg x={100} y={245} w={130} h={44} label="Quitar un componente" text="− quitar" onPress={() => poner(state.n - 1)} disabled={state.n <= R2.min} />
            <BotonSvg x={250} y={245} w={130} h={44} label="Añadir un componente" text="+ añadir" onPress={() => poner(state.n + 1)} disabled={state.n >= R2.max} />
          </Hoja>
        ),
      }}
    />
  );
}
