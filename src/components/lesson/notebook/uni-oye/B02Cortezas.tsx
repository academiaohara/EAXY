"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { Lienzo, T } from "../uni-myt/dibujo";
import { Capas, OYE } from "./capas";
import { LEVEL, R2, checkR2, enQ, superficiesR2 } from "./tema2";
import { B02_DOUBTS } from "./tema2-dudas";
import { Contador } from "./tema2-piezas";

type State = { qb: number; checked: boolean };
const INITIAL: State = { qb: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { qb: enRango(s.qb, R2.min, R2.max, 1) ? s.qb : 0, checked: s.checked === true };
};

const CAPAS = [{ a: 1, tipo: "conductor" }, { de: 2, a: 3, tipo: "conductor" }] as const;
const RADIOS = [{ r: 1, texto: "R", ang: 205 }, { r: 2, texto: "2R", ang: 155 }, { r: 3, texto: "3R", ang: 125 }] as const;

function RepartoFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Esfera A dentro de la corteza B">
      <Capas cx={220} cy={160} escala={46} capas={CAPAS} radios={RADIOS}
        cargas={[
          { r: 1, signo: 1, n: 6, texto: "Q", ang: 0 },
          { r: 2, signo: beat >= 1 ? -1 : 0, lado: "fuera", n: 8, texto: beat >= 1 ? "−Q" : undefined, ang: 45 },
          { r: 3, signo: beat >= 2 ? -1 : 0, n: 14, texto: beat >= 2 ? "−2Q" : undefined, ang: 0 },
        ]} />
      <T x={430} y={50} size={17} bold>A: Q</T>
      <T x={430} y={76} size={17} bold>B: −3Q</T>
    </Lienzo>
  );
}

function RegionesFigure({ beat }: { beat: number }) {
  const r = [1.5, 2.5, 3.45][beat] ?? 1.5;
  const rotulos = ["encierra Q", "encierra Q − Q = 0", "encierra −2Q"];
  return (
    <Lienzo label="Superficies de Gauss en cada región">
      <Capas cx={240} cy={150} escala={38} capas={CAPAS}
        flechas={beat === 0 ? [{ r: 1.5, sentido: 1, n: 8, largo: 24 }] : beat === 2 ? [{ r: 3.45, sentido: -1, n: 8, largo: 28 }] : []}
        gauss={{ r }} />
      <T x={240} y={304} size={19} color={OYE.E} bold>{rotulos[beat] ?? ""}</T>
    </Lienzo>
  );
}

function SumaFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="El potencial suma la aportación de cada cara">
      <Capas cx={160} cy={160} escala={44} capas={CAPAS}
        cargas={[{ r: 1, signo: 1, n: 6 }, { r: 2, signo: -1, lado: "fuera", n: 8 }, { r: 3, signo: -1, n: 14 }]} />
      {beat === 0 && <circle cx={270} cy={160} r={7} fill="#7c3aed" />}
      {beat >= 1 && <circle cx={160} cy={116} r={7} fill="#7c3aed" />}
      <T x={398} y={80} size={17} bold>cara de radio 3R</T>
      <T x={398} y={142} size={17} bold>cara de radio 2R</T>
      <T x={398} y={204} size={17} bold>cara de radio R</T>
      <T x={398} y={106} size={18} color={OYE.menos}>k(−2Q)/(3R)</T>
      <T x={398} y={168} size={18} color={OYE.menos}>{beat === 0 ? "k(−Q)/(3R)" : "k(−Q)/(2R)"}</T>
      <T x={398} y={230} size={18} color={OYE.mas}>{beat === 0 ? "k(Q)/(3R)" : "kQ/R"}</T>
      <T x={398} y={286} size={19} bold>{beat === 0 ? "V_B = −2kQ/(3R)" : "V_A = −kQ/(6R)"}</T>
    </Lienzo>
  );
}

export default function B02Cortezas() {
  const [state, setState] = useNotebookState("oye2-02", INITIAL, validate);
  const result = state.checked ? checkR2(state.qb) : null;
  const signo = (v: number): 1 | -1 | 0 => (v > 0 ? 1 : v < 0 ? -1 : 0);
  const sup = superficiesR2(state.qb);
  return (
    <Leccion id="oye2-02" title="Cortezas concéntricas" level={LEVEL} dudas={B02_DOUBTS} onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "De dentro afuera", eyebrow: "reparto de cargas",
          textos: [
            <p key="a">La esfera A tiene carga Q y la corteza B, −3Q. La carga de A está en su superficie.</p>,
            <p key="b">La cara interior de B compensa lo que tiene dentro: −Q.</p>,
            <Fragment key="c">
              <p>El resto de la carga de B va a la cara exterior:</p>
              <Formula tex={String.raw`-3Q - (-Q) = -2Q`} />
            </Fragment>,
          ],
          figura: (beat) => <RepartoFigure beat={beat} />,
        },
        {
          titulo: "El campo por regiones", eyebrow: "Gauss",
          textos: [
            <Fragment key="a">
              <p>Entre A y B, la Gauss encierra Q:</p>
              <Formula tex={String.raw`E = \dfrac{kQ}{r^2}`} />
            </Fragment>,
            <p key="b">Dentro del metal de B, el campo es nulo. También lo es dentro de A.</p>,
            <Fragment key="c">
              <p>Fuera de todo, cuenta la carga total, −2Q. El campo apunta hacia dentro:</p>
              <Formula tex={String.raw`E = -\dfrac{2kQ}{r^2}`} />
            </Fragment>,
          ],
          figura: (beat) => <RegionesFigure beat={beat} />,
        },
        {
          titulo: "El potencial", eyebrow: "sumar las caras",
          textos: [
            <Fragment key="a">
              <p>Cada cara esférica de carga q y radio a aporta kq/a si el punto está dentro de ella, y kq/r si está fuera.</p>
              <p>En B (r = 3R) se suman las tres.</p>
            </Fragment>,
            <Fragment key="b">
              <p>En A (r = R) cambian los denominadores de las caras que la rodean.</p>
              <Note tone="red">Campo nulo en el metal no significa potencial nulo.</Note>
            </Fragment>,
          ],
          figura: (beat) => <SumaFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: cortezas concéntricas",
        lead: "Se conocen los radios y la carga de cada conductor. Se piden las cargas de cada cara, E y V.",
        caption: "Se reparte de dentro afuera y el potencial se suma cara a cara.",
        steps: [
          { tex: String.raw`q_{int} = -\sum q_{dentro}`, reason: "La cara interior anula el campo en el metal." },
          { tex: String.raw`q_{ext} = Q_{cond} - q_{int}`, reason: "Se conserva la carga del conductor." },
          { tex: String.raw`E(r) = \dfrac{k\,q_{enc}}{r^2}`, reason: "Gauss en cada región; en el metal, cero." },
          { tex: String.raw`V(r) = \sum \dfrac{k\,q_i}{\max(r,\,a_i)}`, reason: "Cada cara divide entre el mayor de los dos radios." },
        ],
      }}
      reto={{
        titulo: "Reto: potencial nulo en la esfera",
        lead: <>La esfera A tiene <strong>+2q</strong>. Elige la carga total de la corteza B para que el <strong>potencial de A</strong> sea cero.</>,
        caption: "Las caras de B se reparten solas.", result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Lienzo label="Reto: carga de la corteza para que V de la esfera sea cero" interactive>
            <Capas cx={150} cy={160} escala={44} capas={CAPAS} radios={RADIOS}
              cargas={[
                { r: 1, signo: 1, n: 6, texto: enQ(R2.qa), ang: 0 },
                { r: 2, signo: -1, lado: "fuera", n: 8, texto: enQ(sup[1]!.q), ang: 45 },
                { r: 3, signo: signo(sup[2]!.q), n: 14, texto: enQ(sup[2]!.q), ang: 0 },
              ]} />
            <Contador y={126} titulo="carga total de B" valor={state.qb} texto={enQ(state.qb)} min={R2.min} max={R2.max} onChange={(qb) => setState({ qb, checked: false })} />
          </Lienzo>
        ),
      }}
    />
  );
}
