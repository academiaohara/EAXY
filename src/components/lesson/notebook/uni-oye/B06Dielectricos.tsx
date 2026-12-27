"use client";

import { Fragment } from "react";
import { DraggablePoint, Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { q } from "../uni-calc/dibujo";
import { Lienzo, T } from "../uni-myt/dibujo";
import { OYE } from "./capas";
import { LEVEL, R6, checkR6 } from "./tema2";
import { B06_DOUBTS } from "./tema2-dudas";
import { CotaV, Placas } from "./tema2-piezas";

type State = { x: number; checked: boolean };
const INITIAL: State = { x: R6.inicial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { x: enRango(s.x, 0, 7, 1) ? s.x : R6.inicial, checked: s.checked === true };
};

function DielectricoFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Condensador relleno de dieléctrico">
      <Placas x={90} y={100} w={260} h={120} franjas={[{ f: 1, tipo: beat >= 1 ? "diel" : "aire", campo: beat >= 2 ? 0.55 : 1.2 }]} />
      {beat >= 1 && <T x={292} y={166} size={19} bold>ε_r</T>}
      <T x={220} y={46} size={19} bold>{beat >= 1 ? "C = ε_r C_0" : "C_0 = ε_0 S/d"}</T>
      {beat >= 2 && <T x={220} y={290} size={18} color={OYE.E} bold>a igual carga, menos campo</T>}
    </Lienzo>
  );
}

function CapasFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Dos dieléctricos en capas">
      <Placas x={90} y={80} w={260} h={160} franjas={[
        { f: 0.4, tipo: "diel", campo: beat >= 1 ? 1 : 0, texto: "ε_1" },
        { f: 0.6, tipo: "diel", tinte: "#a5f3fc", campo: beat >= 1 ? 0.45 : 0, texto: "ε_2" },
      ]} />
      <CotaV x={382} y0={80} y1={144} texto="d_1" />
      <CotaV x={382} y0={144} y1={240} texto="d_2" />
      {beat >= 2 && <T x={220} y={296} size={19} bold>como dos condensadores en serie</T>}
      {beat >= 1 && <T x={220} y={36} size={18} color={OYE.E} bold>E_1 ≠ E_2</T>}
    </Lienzo>
  );
}

function ChapaFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Chapa metálica dentro del condensador">
      <Placas x={90} y={80} w={260} h={160} franjas={[
        { f: 0.3, tipo: "aire", campo: 1 },
        { f: 0.4, tipo: "metal", texto: "E = 0" },
        { f: 0.3, tipo: "aire", campo: 1 },
      ]} />
      <CotaV x={382} y0={128} y1={192} texto="x" />
      {beat >= 1 && <T x={220} y={36} size={18} bold>queda d − x de hueco</T>}
      {beat >= 1 && <T x={220} y={296} size={19} bold>C = ε_0 S/(d − x)</T>}
    </Lienzo>
  );
}

const TOP = 80;
const ALTO = 160;

export default function B06Dielectricos() {
  const [state, setState] = useNotebookState("oye2-06", INITIAL, validate);
  const result = state.checked ? checkR6(state.x) : null;
  const yCara = TOP + ((8 - state.x) / 8) * ALTO;
  return (
    <Leccion id="oye2-06" title="Dieléctricos y chapas" level={LEVEL} dudas={B06_DOUBTS} onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "El dieléctrico multiplica C", eyebrow: "permitividad relativa",
          textos: [
            <Fragment key="a">
              <p>Con vacío o aire entre las armaduras:</p>
              <Formula tex={String.raw`C_0 = \dfrac{\varepsilon_0\,S}{d}`} />
            </Fragment>,
            <Fragment key="b">
              <p>Al rellenar el hueco con un material de permitividad relativa εr:</p>
              <Formula tex={String.raw`C = \varepsilon_r\,C_0`} />
            </Fragment>,
            <Fragment key="c">
              <p>El campo dentro del material, con la misma carga, se divide entre εr:</p>
              <Formula tex={String.raw`E = \dfrac{\sigma}{\varepsilon_0\,\varepsilon_r}`} />
            </Fragment>,
          ],
          figura: (beat) => <DielectricoFigure beat={beat} />,
        },
        {
          titulo: "Capas una sobre otra", eyebrow: "en serie",
          textos: [
            <p key="a">Dos materiales en capas paralelas a las armaduras.</p>,
            <Fragment key="b">
              <p>La carga es la misma, pero el campo cambia de una capa a otra:</p>
              <Formula tex={String.raw`V = E_1 d_1 + E_2 d_2`} />
            </Fragment>,
            <Fragment key="c">
              <p>Sumando tensiones sale:</p>
              <Formula tex={String.raw`C = \dfrac{\varepsilon_0 S}{d_1/\varepsilon_1 + d_2/\varepsilon_2}`} />
              <Note tone="red">Si cada material ocupa parte del área, de armadura a armadura, van en paralelo.</Note>
            </Fragment>,
          ],
          figura: (beat) => <CapasFigure beat={beat} />,
        },
        {
          titulo: "Una chapa metálica", eyebrow: "dentro no hay campo",
          textos: [
            <p key="a">Se mete una chapa conductora de grosor x, paralela a las armaduras. Dentro de ella E = 0.</p>,
            <Fragment key="b">
              <p>Solo cae tensión en el aire que queda, así que:</p>
              <Formula tex={String.raw`C = \dfrac{\varepsilon_0\,S}{d - x}`} />
              <p>No importa a qué altura esté.</p>
            </Fragment>,
          ],
          figura: (beat) => <ChapaFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: un condensador por capas",
        lead: "Se conocen el área, el grosor y el material de cada capa.",
        caption: "Una chapa metálica es una capa que no suma tensión.",
        steps: [
          { tex: String.raw`C = \dfrac{\varepsilon_0\,S}{\sum d_i/\varepsilon_{i}}`, reason: "Las capas van en serie." },
          { tex: String.raw`Q = C\,V`, reason: "La carga es la misma en todas las capas." },
          { tex: String.raw`E_i = \dfrac{Q}{\varepsilon_0\,\varepsilon_i\,S}`, reason: "El campo de cada capa; en el metal, cero." },
          { tex: String.raw`U = \tfrac12 Q V`, reason: "La energía almacenada." },
        ],
      }}
      reto={{
        titulo: "Reto: cuadruplica la capacidad",
        lead: <>El condensador de aire tiene capacidad C₀. Ajusta el grosor de la chapa metálica para que pase a <strong>4C₀</strong>.</>,
        caption: "Arrastra la cara superior de la chapa.", result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Lienzo label="Reto: grosor de la chapa metálica" interactive>
            <Placas x={90} y={TOP} w={260} h={ALTO} signos={false} franjas={[
              { f: (8 - state.x) / 8, tipo: "aire" },
              { f: state.x / 8, tipo: "metal" },
            ]} />
            {[1, 2, 3, 4, 5, 6, 7].map((i) => (
              <line key={i} x1={356} y1={TOP + (i * ALTO) / 8} x2={364} y2={TOP + (i * ALTO) / 8} stroke={OYE.metalBorde} strokeWidth={1.4} />
            ))}
            <CotaV x={382} y0={TOP} y1={TOP + ALTO} texto="d" />
            <T x={220} y={296} size={18} bold>chapa metálica</T>
            <DraggablePoint x={220} y={q(yCara)} label={`Grosor de la chapa: ${state.x} octavos de d`} step={ALTO / 8}
              onMove={(_, my) => {
                const x = Math.min(7, Math.max(0, 8 - Math.round(((my - TOP) / ALTO) * 8)));
                if (x !== state.x) setState({ x, checked: false });
              }} />
          </Lienzo>
        ),
      }}
    />
  );
}
