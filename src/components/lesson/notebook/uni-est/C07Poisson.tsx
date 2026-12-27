"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { CAL, n } from "../uni-calc/dibujo";
import { T } from "../uni-inf/dibujo";
import { Pulsador } from "../uni-inf/hardware";
import { BarrasMasa, masasDe } from "./barras";
import { poisson } from "./distribuciones";
import { LEVEL, R7, checkR7 } from "./tema3";
import { C07_DOUBTS } from "./tema3-dudas";
import { Sucesos } from "./tema3-piezas";

/** Estadística; Tema 3; 7. Poisson y su relación con la exponencial. */

const r = String.raw;
type State = { lambda: number; sel: number[]; checked: boolean };
const INITIAL: State = { lambda: R7.opciones[0]!, sel: [], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return R7.opciones.includes(s.lambda!) && Array.isArray(s.sel) && s.sel.every((v) => Number.isInteger(v) && v >= 0 && v <= 8) ? { lambda: s.lambda!, sel: [...s.sel], checked: s.checked === true } : INITIAL;
};

const P2 = masasDe(poisson(2), 0, 8);
const P4 = masasDe(poisson(4), 0, 8);

function PoissonFigure({ beat }: { beat: number }) {
  return (
    <BarrasMasa label="Poisson de media 2" masas={P2} sel={beat === 0 ? [3] : [0, 1]} color={beat === 0 ? CAL.f : CAL.g} eje="averías" texto={beat === 0 ? "P(X = 3) ≈ 0,18" : "al menos 2: 1 − 0,406 = 0,594"}>
      {() => beat === 0 && <T x={466} y={62} size={18} anchor="end" color={CAL.muted}>media 2; sigue sin fin</T>}
    </BarrasMasa>
  );
}

function IntervaloFigure({ beat }: { beat: number }) {
  return beat === 0
    ? <BarrasMasa key="a" label="En 30 minutos, Poisson de media 2" masas={P2} pMax={0.28} eje="averías" texto="en 30 min: media 2" valores={false} />
    : <BarrasMasa key="b" label="En 60 minutos, Poisson de media 4" masas={P4} pMax={0.28} eje="averías" texto="en 60 min: media 4" valores={false} color={CAL.p} />;
}

export default function C07Poisson() {
  const [state, setState] = useNotebookState("est3-07", INITIAL, validate);
  const result = state.checked ? checkR7(state.lambda, state.sel) : null;
  return (
    <Leccion
      id="est3-07"
      title="Poisson y su relación con la exponencial"
      level={LEVEL}
      dudas={C07_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Dos preguntas, un mismo proceso",
          eyebrow: "medir o contar",
          figura: (beat) => <Sucesos beat={beat} />,
          textos: [
            <p key="a">Las averías llegan al azar, una a una, con un ritmo medio constante. Sobre ellas caben dos preguntas.</p>,
            <p key="b"><strong>¿Cuánto tarda la siguiente?</strong> Es un tiempo, una variable continua: exponencial.</p>,
            <Fragment key="c">
              <p><strong>¿Cuántas hay en un intervalo?</strong> Es un recuento, una variable discreta: Poisson.</p>
              <Note>Si el tiempo entre sucesos es exponencial, el número de sucesos es de Poisson, y al revés.</Note>
            </Fragment>,
          ],
        },
        {
          titulo: "Contar con Poisson",
          eyebrow: "número de sucesos",
          figura: (beat) => <PoissonFigure beat={beat} />,
          textos: [
            <Fragment key="a">
              <p>El único dato es λ, el número <strong>medio</strong> de sucesos en ese intervalo:</p>
              <Formula tex={r`P(X = k) = \dfrac{\lambda^k}{k!}\, e^{-\lambda}`} />
              <Formula tex={r`P(X = 3) = \dfrac{2^3}{3!}\, e^{-2} \approx 0{,}18`} />
            </Fragment>,
            <Fragment key="b">
              <p>No hay máximo: «2 o más» tiene infinitos sumandos. Se calcula siempre por el complementario.</p>
              <Formula tex={r`P(X \ge 2) = 1 - e^{-\lambda}(1 + \lambda)`} />
              <Note>La media es λ y la varianza, también λ.</Note>
            </Fragment>,
          ],
        },
        {
          titulo: "Cambiar de intervalo",
          eyebrow: "del tiempo medio a la media de sucesos",
          figura: (beat) => <IntervaloFigure beat={beat} />,
          textos: [
            <Fragment key="a">
              <p>Hay una avería cada 15 minutos de media. En 30 minutos se esperan 30 / 15 = 2.</p>
              <Formula tex={r`\lambda = \dfrac{\text{duración}}{\text{tiempo medio}}`} />
            </Fragment>,
            <Fragment key="b">
              <p>En una hora se esperan 4: el doble de tiempo, el doble de sucesos. Las barras se desplazan a la derecha.</p>
              <Note tone="red">λ depende del intervalo. Recalcúlala siempre que cambie el tiempo.</Note>
            </Fragment>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula",
        lead: "Se conoce el tiempo medio entre sucesos y se pregunta cuántos ocurren en un intervalo.",
        caption: "Si preguntan por un tiempo, exponencial. Si preguntan por un número, Poisson.",
        steps: [
          { tex: r`\lambda = \dfrac{t}{\mu}`, reason: "Divide la duración del intervalo entre el tiempo medio. Sale el número medio de sucesos." },
          { tex: r`P(X = k) = \dfrac{\lambda^k}{k!}\, e^{-\lambda}`, reason: "Escribe la fórmula con esa media." },
          { tex: r`P(X \ge k) = 1 - P(X \le k - 1)`, reason: "Para k o más, resta a 1 los valores menores que k." },
          { tex: r`P(X \le 2) = e^{-\lambda}\left(1 + \lambda + \dfrac{\lambda^2}{2}\right)`, reason: "Saca factor común la exponencial: haces una sola potencia." },
        ],
      }}
      reto={{
        titulo: "Reto: del tiempo al recuento",
        lead: "Llega un aviso cada 10 minutos de media. Se quiere la probabilidad de recibir al menos 3 en 20 minutos. Elige la media y marca las barras que se restan a 1.",
        caption: "Pulsa la ficha para cambiar la media y pulsa las barras.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <BarrasMasa label="Reto: Poisson con la media que se elige y barras que se marcan" masas={masasDe(poisson(state.lambda), 0, 8)} pMax={Math.max(0.28, poisson(state.lambda).P(Math.floor(Math.min(8, state.lambda))))} valores={false} sel={state.sel} onSel={(sel) => setState((s) => ({ ...s, sel, checked: false }))} color={result?.ok ? CAL.ok : CAL.f} eje="avisos">
            {() => (
              <>
                <T x={356} y={36} size={19} bold anchor="end">media en 20 min:</T>
                <Pulsador x={368} y={14} w={92} h={34} size={20} texto={n(state.lambda)} label="Media elegida" ok={result?.ok} onPress={() => setState((s) => ({ ...s, lambda: R7.opciones[(R7.opciones.indexOf(s.lambda) + 1) % R7.opciones.length]!, checked: false }))} />
              </>
            )}
          </BarrasMasa>
        ),
      }}
    />
  );
}
