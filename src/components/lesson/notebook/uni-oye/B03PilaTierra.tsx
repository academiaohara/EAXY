"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { Lienzo, T } from "../uni-myt/dibujo";
import { Capas, OYE } from "./capas";
import { LEVEL, R3, checkR3, enQ, superficiesR3 } from "./tema2";
import { B03_DOUBTS } from "./tema2-dudas";
import { Contador } from "./tema2-piezas";

type State = { qa: number; checked: boolean };
const INITIAL: State = { qa: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { qa: enRango(s.qa, R3.min, R3.max, 1) ? s.qa : 0, checked: s.checked === true };
};

const CAPAS = [{ a: 1, tipo: "conductor" }, { de: 2, a: 3, tipo: "conductor" }] as const;

function ConexionFigure({ beat }: { beat: number }) {
  const rotulos = [["aislado", "se conoce la carga: Q"], ["a tierra", "se conoce el potencial: V = 0"], ["con una pila", "se conoce el potencial: V = ε"]] as const;
  const [titulo, dato] = rotulos[beat] ?? rotulos[0];
  return (
    <Lienzo label={`Conductor ${titulo}`}>
      <Capas cx={200} cy={130} escala={44} capas={[{ a: 2, tipo: "conductor" }]}
        cargas={beat === 0 ? [{ r: 2, signo: 1, n: 12 }] : []}
        conexiones={beat === 1 ? [{ r: 2, ang: 0, tipo: "tierra" }] : beat === 2 ? [{ r: 2, ang: 0, tipo: "pila", texto: "ε", positivo: true }] : []} />
      <T x={200} y={260} size={20} bold>{titulo}</T>
      <T x={200} y={292} size={19} color={OYE.E} bold>{dato}</T>
    </Lienzo>
  );
}

function HiloFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Esfera y corteza unidas con un hilo">
      <Capas cx={240} cy={160} escala={46} capas={CAPAS} hilos={beat >= 1 ? [{ de: 1, a: 2, ang: 90 }] : []}
        cargas={[
          { r: 1, signo: beat === 0 ? 1 : 0, n: 6, texto: beat === 0 ? "Q_1" : undefined, ang: 0 },
          { r: 2, signo: beat === 0 ? -1 : 0, lado: "fuera", n: 8, texto: beat === 0 ? "−Q_1" : undefined, ang: 0 },
          { r: 3, signo: 1, n: 16, texto: beat >= 2 ? "Q_1 + Q_2" : undefined, ang: -90 },
        ]} />
      {beat >= 1 && <T x={420} y={60} size={18} color={OYE.E} bold>mismo V</T>}
    </Lienzo>
  );
}

export default function B03PilaTierra() {
  const [state, setState] = useNotebookState("oye2-03", INITIAL, validate);
  const result = state.checked ? checkR3(state.qa) : null;
  const signo = (v: number): 1 | -1 | 0 => (v > 0 ? 1 : v < 0 ? -1 : 0);
  const sup = superficiesR3(state.qa);
  return (
    <Leccion id="oye2-03" title="Pila, tierra y cable" level={LEVEL} dudas={B03_DOUBTS} onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Qué se conserva y qué se fija", eyebrow: "leer cada paso",
          textos: [
            <p key="a">Un conductor <strong>aislado</strong> no puede ganar ni perder carga. Su potencial puede cambiar.</p>,
            <Fragment key="b">
              <p><strong>A tierra</strong>, el potencial queda en cero y la carga la que haga falta.</p>
              <Note tone="red">A tierra no significa sin carga.</Note>
            </Fragment>,
            <p key="c">Con una <strong>pila</strong> entre el conductor y tierra, el potencial es ε (o −ε si va al borne negativo). Al desconectarla, se queda la carga que tenga.</p>,
          ],
          figura: (beat) => <ConexionFigure beat={beat} />,
        },
        {
          titulo: "Unir con un hilo", eyebrow: "un solo conductor",
          textos: [
            <p key="a">Antes de unirlos, cada conductor tiene su carga, Q₁ y Q₂.</p>,
            <Fragment key="b">
              <p>Con el hilo forman un solo conductor: mismo potencial.</p>
              <Formula tex={String.raw`V_1 = V_2`} />
            </Fragment>,
            <Fragment key="c">
              <p>Si uno está dentro del otro, toda la carga pasa a la cara <strong>más exterior</strong>.</p>
              <Formula tex={String.raw`q_{ext} = Q_1 + Q_2`} />
            </Fragment>,
          ],
          figura: (beat) => <HiloFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: un problema encadenado",
        lead: "El enunciado cambia las conexiones paso a paso. Se resuelve cada estado por separado.",
        caption: "La carga de un conductor aislado pasa de un estado al siguiente.",
        steps: [
          { tex: String.raw`Q_{ini} = Q_{fin}`, reason: "Una ecuación por cada conductor aislado; las caras interiores salen de la regla anterior." },
          { tex: String.raw`V = 0 \quad \text{o} \quad V = \pm\varepsilon`, reason: "Una ecuación por cada conductor a tierra o con pila." },
          { tex: String.raw`V = \sum \dfrac{k\,q_i}{\max(r,\,a_i)}`, reason: "El potencial se escribe con las cargas de todas las caras." },
          { tex: String.raw`V_1 = V_2`, reason: "Si hay un hilo, además se suman sus cargas." },
        ],
      }}
      reto={{
        titulo: "Reto: la esfera a tierra",
        lead: <>La corteza está aislada y tiene <strong>+5q</strong> en total. Se conecta la esfera a tierra. ¿Qué carga toma la esfera? Los radios son R, 2R y 3R.</>,
        caption: "Ajusta la carga de la esfera.", result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Lienzo label="Reto: carga de una esfera conectada a tierra" interactive>
            <Capas cx={150} cy={160} escala={44} capas={CAPAS} conexiones={[{ r: 1, ang: -90, tipo: "tierra", hasta: 136 }]}
              cargas={[
                { r: 1, signo: signo(sup[0]!.q), n: 6, texto: enQ(sup[0]!.q), ang: 90 },
                { r: 2, signo: signo(sup[1]!.q), lado: "fuera", n: 8, texto: enQ(sup[1]!.q), ang: 45 },
                { r: 3, signo: signo(sup[2]!.q), n: 14, texto: enQ(sup[2]!.q), ang: 0 },
              ]} />
            <Contador y={126} titulo="carga de la esfera" valor={state.qa} texto={enQ(state.qa)} min={R3.min} max={R3.max} onChange={(qa) => setState({ qa, checked: false })} />
          </Lienzo>
        ),
      }}
    />
  );
}
