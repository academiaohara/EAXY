"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, Tx } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL, n } from "../uni-calc/dibujo";
import { Rotulo } from "../uni-calc/grafica";
import { CurvaDist } from "./distribucion";
import { normal } from "./distribuciones";
import { LEVEL, R3, checkR3 } from "./tema4";
import { Barra, escalaX } from "./tema4-piezas";
import { D03_DOUBTS } from "./tema4-dudas";

/** Estadística; Tema 4; 3. Intervalo para la media con σ conocida. */

const r = String.raw;
type State = { b: number; checked: boolean };
const INITIAL: State = { b: R3.inicial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return typeof s.b === "number" && s.b >= 0 && s.b <= 4 ? { b: s.b, checked: s.checked === true } : INITIAL;
};
const Z = normal();
const X = escalaX(112, 128);

/* n = 36; σ = 10; media 120: error 1,96 · 10/6 = 3,27. */
function ConstruirFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Intervalo alrededor de la media muestral 120: se resta y se suma el error">
      <path d={`M ${X(112)} 160 H ${X(128)}`} stroke={CAL.axis} strokeWidth={1.6} />
      <circle cx={X(120)} cy={160} r={8} fill={CAL.f} />
      <Tx x={X(120)} y={128} size={20} bold anchor="middle" color={CAL.f}>media 120</Tx>
      {beat >= 1 && <Barra X={X} y={160} lo={116.73} hi={123.27} izq="116,73" der="123,27" />}
      {beat >= 1 && <Tx x={(X(120) + X(123.27)) / 2} y={232} size={18} anchor="middle" color={CAL.g}>error 3,27</Tx>}
      {beat >= 1 && <path d={`M ${X(120)} 212 H ${X(123.27)}`} stroke={CAL.g} strokeWidth={3} />}
    </Hoja>
  );
}

function CriticoFigure({ beat }: { beat: number }) {
  const b = 1.959964;
  return (
    <CurvaDist label="El 95 % central de la normal queda entre menos 1,96 y 1,96" dist={Z} variable="Z" zona={{ tipo: "centro", a: -b, b }}
      texto={beat === 0 ? "95 % en el centro" : "P(Z ≤ 1,96) = 0,975"} xMarcas={beat >= 1 ? [{ v: -1.96, label: "−1,96" }, { v: 1.96, label: "1,96" }] : []}>
      {(e) => beat >= 1 ? (
        <>
          <Rotulo e={e} x={-2.7} y={0.09} size={18} bold color={CAL.g}>2,5 %</Rotulo>
          <Rotulo e={e} x={2.7} y={0.09} size={18} bold color={CAL.g}>2,5 %</Rotulo>
        </>
      ) : null}
    </CurvaDist>
  );
}

function AnchuraFigure({ beat }: { beat: number }) {
  const filas = [
    { nombre: "n = 36; 95 %", e: 3.27, color: CAL.f },
    { nombre: "99 %: más ancho", e: 4.29, color: CAL.g },
    { nombre: "n = 144: más estrecho", e: 1.63, color: CAL.ok },
  ];
  return (
    <Hoja label="Anchura del intervalo según la confianza y el tamaño de la muestra">
      {filas.slice(0, beat + 1).map((f, i) => (
        <g key={f.nombre}>
          <Barra X={X} y={74 + i * 96} lo={120 - f.e} hi={120 + f.e} color={f.color} />
          <Tx x={240} y={48 + i * 96} size={19} bold anchor="middle" color={f.color}>{f.nombre}</Tx>
        </g>
      ))}
    </Hoja>
  );
}

export default function D03SigmaConocida() {
  const [state, setState] = useNotebookState("est4-03", INITIAL, validate);
  const result = state.checked ? checkR3(state.b) : null;
  return (
    <Leccion id="est4-03" title="Intervalo para la media con σ conocida" level={LEVEL} dudas={D03_DOUBTS} onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Estimación ± error", eyebrow: "el intervalo",
          figura: (beat) => <ConstruirFigure beat={beat} />,
          textos: [
            <p key="a">Una sola cifra (120) no dice cuánto puede fallar. Un <strong>intervalo de confianza</strong> añade ese margen.</p>,
            <Fragment key="b">
              <p>Se resta y se suma el error a la media de la muestra. Aquí σ = 10 y n = 36, al 95 %.</p>
              <Formula tex={r`\bar x \pm z\,\dfrac{\sigma}{\sqrt n} = 120 \pm 1{,}96 \cdot \dfrac{10}{6}`} />
            </Fragment>,
          ],
        },
        {
          titulo: "El valor crítico", eyebrow: "de la confianza a z",
          figura: (beat) => <CriticoFigure beat={beat} />,
          textos: [
            <p key="a">La <strong>confianza</strong> 1 − α es el área central. Con 95 %, α = 0,05.</p>,
            <Fragment key="b">
              <p>Lo que sobra se reparte en dos colas, así que el dato que se busca acumula 1 − α/2.</p>
              <Formula tex={r`P(Z \le z_{1-\alpha/2}) = 1 - \dfrac{\alpha}{2}`} />
              <Note>80 %: 1,2816. 90 %: 1,6449. 95 %: 1,96. 99 %: 2,5758.</Note>
            </Fragment>,
          ],
        },
        {
          titulo: "Más ancho o más estrecho", eyebrow: "anchura",
          figura: (beat) => <AnchuraFigure beat={beat} />,
          textos: [
            <p key="a">La anchura es dos veces el error. Este es el intervalo de partida.</p>,
            <p key="b">Con <strong>más confianza</strong> o <strong>más varianza</strong>, el intervalo se ensancha.</p>,
            <p key="c">Con <strong>más muestra</strong>, se estrecha. Multiplicar n por 4 deja la mitad de anchura.</p>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula", lead: "Conoces σ de la población, n y la media de la muestra; piden un intervalo.", caption: "Si α sube, la confianza baja y el intervalo se acorta.",
        steps: [
          { tex: r`1 - \dfrac{\alpha}{2}`, reason: "Área acumulada que hay que buscar entre los datos." },
          { tex: r`E = z_{1-\alpha/2}\,\dfrac{\sigma}{\sqrt n}`, reason: "Error: crítico por error típico." },
          { tex: r`IC = \left[\bar x - E;\ \bar x + E\right]`, reason: "Resta y suma el error." },
          { tex: r`\mu \in IC`, reason: "Escribe la conclusión: con esa confianza, la media de la población está en el intervalo." },
        ],
      }}
      reto={{
        titulo: "Reto: el valor crítico del 80 %", lead: "Mueve los límites hasta que el centro de la normal tenga la confianza del 80 %.",
        caption: "Arrastra un punto; el otro se mueve igual.", result, onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <CurvaDist label="Reto: dejar el 80 % en el centro de la normal" dist={Z} variable="Z" zona={{ tipo: "centro", a: -state.b, b: state.b }} simetrica pasoArea={0.05}
            texto={`límites: ±${n(state.b, 4)}`} color={result?.ok ? CAL.ok : CAL.f} onZona={(z) => "a" in z && setState({ b: z.b, checked: false })} />
        ),
      }}
    />
  );
}
