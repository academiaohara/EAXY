"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { CAL, n } from "../uni-calc/dibujo";
import { Curva, Rotulo, Vertical } from "../uni-calc/grafica";
import { CurvaDist } from "./distribucion";
import { exponencial, type Zona } from "./distribuciones";
import { LEVEL, R6, checkR6 } from "./tema3";
import { C06_DOUBTS } from "./tema3-dudas";

/** Estadística; Tema 3; 6. Exponencial. */

const r = String.raw;
type State = { t: number; checked: boolean };
const INITIAL: State = { t: R6.inicial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return enRango(s.t, R6.min, R6.max, R6.paso) ? { t: s.t, checked: s.checked === true } : INITIAL;
};

const E10 = exponencial(0.1);
const E5 = exponencial(1 / R6.media);
const T90 = E10.inv(0.9);

function EsperaFigure({ beat }: { beat: number }) {
  return (
    <CurvaDist label="Exponencial de media 10 minutos" dist={E10} variable="t" hasta={45}>
      {(e) => beat >= 1 && (
        <>
          <Vertical e={e} x={10} color={CAL.p} />
          <Rotulo e={e} x={10.8} y={0.082} size={20} bold anchor="start" color={CAL.p}>media 10 min</Rotulo>
          <Rotulo e={e} x={10.8} y={0.082} dy={26} size={20} bold anchor="start" color={CAL.p}>λ = 1/10 = 0,1</Rotulo>
        </>
      )}
    </CurvaDist>
  );
}

const ZONAS: Zona[] = [{ tipo: "izquierda", x: 5 }, { tipo: "derecha", x: 5 }, { tipo: "centro", a: 5, b: 15 }];

function DespejarFigure({ beat }: { beat: number }) {
  if (beat === 0) return <CurvaDist label="El tiempo que deja a su derecha un área de 0,1 es 23,03 minutos" dist={E10} variable="t" hasta={45} zona={{ tipo: "derecha", x: T90 }} texto="área 0,1; t ≈ 23,03" xMarcas={[10, 30, 40].map((v) => ({ v, label: String(v) }))} />;
  return (
    <CurvaDist label="Si ya han pasado 15 minutos, desde ahí la curva vuelve a empezar igual" dist={E10} variable="t" hasta={45}>
      {(e) => (
        <>
          <Vertical e={e} x={15} color={CAL.g} />
          <Curva e={e} f={(x) => E10.f(x - 15)} from={15} color={CAL.g} width={3} />
          <Rotulo e={e} x={18.5} y={0.09} size={19} bold anchor="start" color={CAL.g}>han pasado 15 min:</Rotulo>
          <Rotulo e={e} x={18.5} y={0.09} dy={24} size={19} bold anchor="start" color={CAL.g}>vuelve a empezar</Rotulo>
        </>
      )}
    </CurvaDist>
  );
}

export default function C06Exponencial() {
  const [state, setState] = useNotebookState("est3-06", INITIAL, validate);
  const result = state.checked ? checkR6(state.t) : null;
  return (
    <Leccion
      id="est3-06"
      title="Exponencial"
      level={LEVEL}
      dudas={C06_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "El tiempo hasta el próximo suceso",
          eyebrow: "esperas al azar",
          figura: (beat) => <EsperaFigure beat={beat} />,
          textos: [
            <Fragment key="a">
              <p>La <strong>exponencial</strong> mide el tiempo entre dos sucesos seguidos: averías, llamadas, llegadas. Lo más frecuente son las esperas cortas.</p>
              <Formula tex={r`f(t) = \lambda e^{-\lambda t}, \quad t \ge 0`} />
            </Fragment>,
            <Fragment key="b">
              <p>El enunciado suele dar la media, y λ es su <strong>inversa</strong>: cuántos sucesos hay por unidad de tiempo.</p>
              <Formula tex={r`\mu = \dfrac{1}{\lambda} \Rightarrow \lambda = \dfrac{1}{\mu}`} />
              <Note tone="red">Con media 10, λ es 0,1. Usar λ = 10 es el fallo más típico. Además, la desviación típica es igual a la media.</Note>
            </Fragment>,
          ],
        },
        {
          titulo: "Antes, después y entre",
          eyebrow: "tres probabilidades",
          figura: (beat) => <CurvaDist label="Área pedida en la exponencial de media 10" dist={E10} variable="T" hasta={45} zona={ZONAS[Math.min(beat, 2)]} color={[CAL.f, CAL.g, CAL.ok][Math.min(beat, 2)]} />,
          textos: [
            <Fragment key="a"><p>Hasta un tiempo t, la fórmula que suele venir en el examen:</p><Formula tex={r`P(T \le t) = 1 - e^{-\lambda t}`} /></Fragment>,
            <Fragment key="b"><p>Más de t: queda solo la exponencial.</p><Formula tex={r`P(T > t) = e^{-\lambda t}`} /></Fragment>,
            <Fragment key="c"><p>Entre a y b: lo que pasa de a menos lo que pasa de b.</p><Formula tex={r`P(a \le T \le b) = e^{-\lambda a} - e^{-\lambda b}`} /></Fragment>,
          ],
        },
        {
          titulo: "Despejar el tiempo",
          eyebrow: "el camino al revés",
          figura: (beat) => <DespejarFigure beat={beat} />,
          textos: [
            <Fragment key="a">
              <p>Si dan la probabilidad y piden t, se despeja con el logaritmo. ¿Qué tiempo se supera solo el 10 % de las veces?</p>
              <Formula tex={r`e^{-0{,}1 t} = 0{,}1 \Rightarrow t = -\dfrac{\ln 0{,}1}{0{,}1} \approx 23{,}03`} />
            </Fragment>,
            <Fragment key="b">
              <p>La exponencial <strong>no tiene memoria</strong>: haber esperado ya un rato no cambia lo que queda.</p>
              <Formula tex={r`P(T > s + t \mid T > s) = P(T > t)`} />
            </Fragment>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula",
        lead: "Se conoce la media del tiempo entre sucesos y se pide una probabilidad o un tiempo.",
        caption: "Tiempo y media, siempre en la misma unidad.",
        steps: [
          { tex: r`\lambda = \dfrac{1}{\mu}`, reason: "Pasa de la media al parámetro." },
          { tex: r`P(T \le t) = 1 - e^{-\lambda t}`, reason: "Menos de t." },
          { tex: r`P(a \le T \le b) = e^{-\lambda a} - e^{-\lambda b}`, reason: "Entre dos tiempos. El menor va delante y sale positivo." },
          { tex: r`e^{-\lambda t} = \alpha \Rightarrow t = -\dfrac{\ln \alpha}{\lambda} = -\mu \ln \alpha`, reason: "Si piden el tiempo que se supera con probabilidad α, iguala la cola a α y toma logaritmos." },
        ],
      }}
      reto={{
        titulo: "Reto: despeja en la curva",
        lead: "A un cajero llega un cliente cada 5 minutos de media. Coloca el tiempo t que cumple P(T > t) = 1/e² ≈ 0,1353.",
        caption: "Arrastra el punto por la curva.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <CurvaDist label="Reto: colocar un tiempo en la exponencial de media 5" dist={E5} variable="t" hasta={26} zona={{ tipo: "derecha", x: state.t }} texto={`t = ${n(state.t)} min`} paso={R6.paso} nombreLimite="Tiempo"
          color={result?.ok ? CAL.ok : CAL.f} onZona={(z) => "x" in z && setState({ t: Math.min(R6.max, Math.max(R6.min, z.x)), checked: false })} />,
      }}
    />
  );
}
