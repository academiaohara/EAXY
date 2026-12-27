"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { Lienzo, T } from "../uni-myt/dibujo";
import { Capas, OYE, Pastilla } from "./capas";
import { LEVEL, R1, checkR1, enQ } from "./tema2";
import { B01_DOUBTS } from "./tema2-dudas";
import { Contador } from "./tema2-piezas";

type State = { int: number; ext: number; checked: boolean };
const INITIAL: State = { int: 0, ext: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { int: enRango(s.int, R1.min, R1.max, 1) ? s.int : 0, ext: enRango(s.ext, R1.min, R1.max, 1) ? s.ext : 0, checked: s.checked === true };
};

function DentroFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Esfera conductora cargada en equilibrio">
      <Capas cx={240} cy={160} escala={50} capas={[{ a: 2, tipo: "conductor" }]} cargas={[{ r: 2, signo: 1, n: 14 }]}
        flechas={beat >= 2 ? [{ r: 2.5, sentido: 1, n: 8, largo: 34 }] : []} />
      {beat >= 1 && <Pastilla x={240} y={132} texto="E = 0" color={OYE.E} size={20} />}
      {beat >= 1 && <Pastilla x={240} y={192} texto="V constante" size={18} />}
      {beat >= 2 && <T x={420} y={36} size={18} color={OYE.E} bold>E = σ/ε_0</T>}
    </Lienzo>
  );
}

function HuecoFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Corteza conductora con una carga en el hueco">
      <Capas cx={240} cy={160} escala={44} capas={[{ de: 2, a: 3, tipo: "conductor" }]} centro={1}
        gauss={beat === 1 || beat === 2 ? { r: 2.5 } : undefined}
        cargas={[
          { r: 2, signo: beat >= 2 ? -1 : 0, lado: "fuera", n: 10 },
          { r: 3, signo: beat >= 3 ? 1 : 0, n: 16 },
        ]} />
      <T x={240} y={140} size={18} color={OYE.mas} bold>+q</T>
      {beat >= 1 && beat <= 2 && <T x={78} y={50} size={17} bold>Gauss en el metal</T>}
      {beat >= 2 && <T x={72} y={292} size={18} color={OYE.menos} bold>cara int.: −q</T>}
      {beat >= 3 && <T x={408} y={292} size={18} color={OYE.mas} bold>cara ext.: +q</T>}
    </Lienzo>
  );
}

export default function B01Equilibrio() {
  const [state, setState] = useNotebookState("oye2-01", INITIAL, validate);
  const result = state.checked ? checkR1(state.int, state.ext) : null;
  const set = (p: Partial<State>) => setState((s) => ({ ...s, ...p, checked: false }));
  const signo = (v: number): 1 | -1 | 0 => (v > 0 ? 1 : v < 0 ? -1 : 0);
  return (
    <Leccion id="oye2-01" title="El conductor en equilibrio" level={LEVEL} dudas={B01_DOUBTS} onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Dentro del metal", eyebrow: "las tres reglas",
          textos: [
            <p key="a">En un conductor las cargas se mueven. En equilibrio ya no se mueven más, y toda la carga sobrante está en la <strong>superficie</strong>.</p>,
            <Fragment key="b">
              <p>Si quedara campo dentro, las cargas seguirían moviéndose. Por tanto:</p>
              <Formula tex={String.raw`\vec E = 0 \quad \Rightarrow \quad V = \text{constante}`} />
            </Fragment>,
            <Fragment key="c">
              <p>Justo fuera, el campo es perpendicular a la superficie:</p>
              <Formula tex={String.raw`E = \dfrac{\sigma}{\varepsilon_0}`} />
            </Fragment>,
          ],
          figura: (beat) => <DentroFigure beat={beat} />,
        },
        {
          titulo: "Con un hueco cargado", eyebrow: "carga en cada cara",
          textos: [
            <p key="a">Una corteza conductora sin carga neta tiene una carga +q en su hueco.</p>,
            <p key="b">Tomamos una superficie de Gauss dentro del metal. Allí E = 0, así que no hay flujo.</p>,
            <Fragment key="c">
              <p>Luego encierra carga total cero: la cara interior tiene <strong>−q</strong>.</p>
              <Formula tex={String.raw`q + q_{int} = 0`} />
            </Fragment>,
            <Fragment key="d">
              <p>La corteza no tiene carga neta, así que la cara exterior tiene <strong>+q</strong>.</p>
              <Note tone="red">Si la corteza tiene carga Q, la cara exterior tiene Q + q.</Note>
            </Fragment>,
          ],
          figura: (beat) => <HuecoFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: la carga de cada cara",
        lead: "Se conocen la carga del hueco, q, y la carga total del conductor, Q.",
        caption: "Primero la cara interior; la exterior sale por diferencia.",
        steps: [
          { tex: String.raw`E_{metal} = 0`, reason: "Se toma una Gauss dentro del metal." },
          { tex: String.raw`q_{int} = -q`, reason: "La Gauss debe encerrar carga nula." },
          { tex: String.raw`q_{ext} = Q - q_{int} = Q + q`, reason: "Las dos caras suman la carga del conductor." },
          { tex: String.raw`E_{fuera} = \dfrac{k\,q_{ext}}{r^2}`, reason: "Fuera de una esfera, como una carga puntual." },
        ],
      }}
      reto={{
        titulo: "Reto: reparte la carga",
        lead: <>En el hueco hay <strong>+2q</strong>. La corteza conductora tiene en total <strong>+q</strong>. Pon la carga de cada cara.</>,
        caption: "Usa los botones − y +.", result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Lienzo label="Reto: cargas en las caras de una corteza" interactive>
            <Capas cx={150} cy={160} escala={44} capas={[{ de: 2, a: 3, tipo: "conductor" }]} centro={1}
              cargas={[
                { r: 2, signo: signo(state.int), lado: "fuera", n: Math.abs(state.int) * 3 },
                { r: 3, signo: signo(state.ext), n: Math.abs(state.ext) * 4 },
              ]} />
            <T x={150} y={140} size={18} color={OYE.mas} bold>+2q</T>
            <Contador y={80} titulo="cara interior" valor={state.int} texto={enQ(state.int)} min={R1.min} max={R1.max} onChange={(int) => set({ int })} />
            <Contador y={180} titulo="cara exterior" valor={state.ext} texto={enQ(state.ext)} min={R1.min} max={R1.max} onChange={(ext) => set({ ext })} />
          </Lienzo>
        ),
      }}
    />
  );
}
