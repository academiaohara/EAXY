"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { CAL } from "../uni-calc/dibujo";
import { AreaEntre, Curva, Grafica } from "../uni-calc/grafica";
import { Boton } from "./boton";
import { LEGENDRE, checkLegendre, errorRecta } from "./tema-extra";
import { LEVEL } from "./tema4";
import { D10_DOUBTS } from "./tema4-dudas";

/** Métodos Numéricos; Tema 4; 10. Ajuste continuo con polinomios de Legendre. */

const VISTA = { xMin: -1.25, xMax: 1.25, yMin: -1.3, yMax: 1.3 };
const cubo = (x: number) => x ** 3;
const P = [() => 1, (x: number) => x, (x: number) => (3 * x * x - 1) / 2];
const coma = (v: number, d: number) => v.toFixed(d).replace(".", ",");

function Recta({ k, label }: { k: number; label: string }) {
  return (
    <Grafica label={label} vista={VISTA}>
      {(e) => (
        <>
          <AreaEntre e={e} f={cubo} g={(x) => k * x} a={-1} b={1} />
          <Curva e={e} f={cubo} />
          <Curva e={e} f={(x) => k * x} color={CAL.p} />
        </>
      )}
    </Grafica>
  );
}

function Base({ beat }: { beat: number }) {
  const colores = [CAL.f, CAL.g, CAL.p];
  return (
    <Grafica label="Los tres primeros polinomios de Legendre" vista={VISTA}>
      {(e) => <>{P.slice(0, beat + 1).map((p, k) => <Curva key={k} e={e} f={p} from={-1} to={1} color={colores[k]} />)}</>}
    </Grafica>
  );
}

type State = { k: number; checked: boolean };
const INITIAL: State = { k: LEGENDRE.inicial, checked: false };
const validate = (rawState: unknown): State => {
  const s = (rawState ?? {}) as Partial<State>;
  return typeof s.k === "number" && enRango(Math.round(s.k * 10), LEGENDRE.min * 10, LEGENDRE.max * 10) ? { k: s.k, checked: s.checked === true } : INITIAL;
};

export default function D10Legendre() {
  const [state, setState] = useNotebookState("num4-10", INITIAL, validate);
  const result = state.checked ? checkLegendre(state.k) : null;
  const mueve = (d: number) => setState({ k: Math.min(LEGENDRE.max, Math.max(LEGENDRE.min, Math.round((state.k + d) * 10) / 10)), checked: false });
  return (
    <Leccion id="num4-10" title="Ajuste continuo con Legendre" level={LEVEL} dudas={D10_DOUBTS} onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Ajustar una función entera", eyebrow: "norma integral",
          textos: [
            <p key="a">Ahora no hay puntos sueltos: se aproxima f en todo un intervalo.</p>,
            <Fragment key="b"><p>El error se mide con una integral:</p><Formula tex={String.raw`E = \int_{-1}^{1} \left( f(x) - p(x) \right)^2 dx`} /></Fragment>,
            <p key="c">Se busca el polinomio del grado pedido que la hace mínima.</p>,
          ],
          figura: (beat) => <Recta k={[0, 1, 0.6][beat]!} label="x³ y varias rectas, con la zona de error entre ellas" />,
        },
        {
          titulo: "Una base ortogonal", eyebrow: "Legendre",
          textos: [
            <Fragment key="a"><p>El primero es la constante:</p><Formula tex={String.raw`P_0 = 1`} /></Fragment>,
            <Fragment key="b"><p>El segundo es la recta:</p><Formula tex={String.raw`P_1 = x`} /></Fragment>,
            <Fragment key="c"><p>El tercero:</p><Formula tex={String.raw`P_2 = \dfrac{3x^2 - 1}{2}`} /><Note>La integral del producto de dos distintos vale 0.</Note></Fragment>,
          ],
          figura: (beat) => <Base beat={beat} />,
        },
        {
          titulo: "Cada coeficiente, por separado", eyebrow: "proyección",
          textos: [
            <Fragment key="a"><p>Como son ortogonales:</p><Formula tex={String.raw`a_j = \dfrac{2j + 1}{2} \int_{-1}^{1} f(x) P_j(x)\, dx`} /></Fragment>,
            <Fragment key="b"><p>El ajuste es la suma:</p><Formula tex={String.raw`p = a_0 P_0 + a_1 P_1 + a_2 P_2`} /></Fragment>,
            <Note key="c" tone="red">En otro intervalo [a, b], primero el cambio t = (2x − a − b)/(b − a).</Note>,
          ],
          figura: (beat) => <Recta k={beat >= 1 ? 0.6 : 0} label="La mejor recta para x³ es 0,6 por x" />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: el ajuste continuo", lead: "Te dan f, el intervalo y el grado.", caption: "La paridad ahorra cuentas: en una f par se anulan los coeficientes impares.",
        steps: [
          { tex: String.raw`t = \dfrac{2x - a - b}{b - a}`, reason: "Se lleva el intervalo a [−1, 1]." },
          { tex: String.raw`a_j = \dfrac{2j + 1}{2} \int_{-1}^{1} f P_j\, dt`, reason: "Una integral por cada polinomio." },
          { tex: String.raw`p(t) = \sum a_j P_j(t)`, reason: "Se suman y se agrupan." },
          { tex: String.raw`p(x) = p(t(x))`, reason: "Se deshace el cambio." },
        ],
      }}
      reto={{
        titulo: "Reto: la mejor recta",
        lead: "Aproxima x³ con una recta k·x. Busca la pendiente con el error más pequeño.",
        caption: "Mira cómo cambia el error al pulsar.", result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Grafica label="Reto: pendiente de la recta" interactive vista={VISTA} area={{ left: 40, right: 466, top: 16, bottom: 250 }}
            overlay={() => (
              <>
                <Boton x={50} y={280} texto="−" label="Bajar la pendiente" onPress={() => mueve(-LEGENDRE.paso)} />
                <text x={250} y={302} textAnchor="middle" fontSize={17} fontWeight={700} fill={CAL.ink}>{`k = ${coma(state.k, 1)}; E = ${coma(errorRecta(state.k), 4)}`}</text>
                <Boton x={380} y={280} texto="+" label="Subir la pendiente" onPress={() => mueve(LEGENDRE.paso)} />
              </>
            )}>
            {(e) => (
              <>
                <AreaEntre e={e} f={cubo} g={(x) => state.k * x} a={-1} b={1} />
                <Curva e={e} f={cubo} />
                <Curva e={e} f={(x) => state.k * x} color={result?.ok ? CAL.ok : CAL.p} />
              </>
            )}
          </Grafica>
        ),
      }}
    />
  );
}
