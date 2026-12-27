"use client";

import { Fragment } from "react";
import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { BotonSvg, CAL } from "../uni-calc/dibujo";
import { Lienzo, T } from "../uni-myt/dibujo";
import { Dipolo, Molecula3D, forma } from "./geometria";
import { LEVEL, checkR6 } from "./tema2";
import { B06_DOUBTS } from "./tema2-dudas";

/** Química; Tema 2; 6. Geometría y polaridad. */
type State = { b: number; l: number; checked: boolean };
const INITIAL: State = { b: 2, l: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return enRango(s.b, 2, 6, 1) && enRango(s.l, 0, 2, 1) && forma(s.b, s.l) ? { b: s.b, l: s.l, checked: s.checked === true } : INITIAL;
};

function Cuatro({ beat }: { beat: number }) {
  const casos = [
    { x: 80, centro: "C", atomos: ["H", "H", "H", "H"], pares: 0, t: "CH₄", n: "tetraédrica" },
    { x: 240, centro: "N", atomos: ["H", "H", "H"], pares: 1, t: "NH₃", n: "piramidal" },
    { x: 400, centro: "O", atomos: ["H", "H"], pares: 2, t: "H₂O", n: "angular" },
  ];
  return (
    <Lienzo label="Metano, amoniaco y agua: cuatro zonas de electrones y tres formas">
      <T x={240} y={30} size={20} bold>4 zonas de electrones</T>
      {casos.slice(0, beat + 1).map((c) => (
        <g key={c.t}>
          <Molecula3D x={c.x} y={145} centro={c.centro} atomos={c.atomos} pares={c.pares} r={62} />
          <T x={c.x} y={258} size={21} bold>{c.t}</T>
          <T x={c.x} y={288} size={19} color={CAL.p}>{c.n}</T>
        </g>
      ))}
    </Lienzo>
  );
}

function Cinco({ beat }: { beat: number }) {
  return (
    <Lienzo label="Cinco y seis zonas: bipirámide, balancín y octaedro">
      <Molecula3D x={90} y={140} centro="P" atomos={["Cl", "Cl", "Cl", "Cl", "Cl"]} pares={0} r={68} />
      <T x={90} y={268} size={20} bold>PCl₅</T>
      <T x={90} y={296} size={17} color={CAL.p}>bipirámide trigonal</T>
      {beat >= 1 && (
        <g>
          <Molecula3D x={255} y={140} centro="S" atomos={["F", "F", "F", "F"]} pares={1} r={68} />
          <T x={245} y={268} size={20} bold>SF₄</T>
          <T x={245} y={296} size={17} color={CAL.p}>balancín</T>
        </g>
      )}
      {beat >= 2 && (
        <g>
          <Molecula3D x={400} y={140} centro="S" atomos={["F", "F", "F", "F", "F", "F"]} pares={0} r={68} />
          <T x={400} y={268} size={20} bold>SF₆</T>
          <T x={400} y={296} size={17} color={CAL.p}>octaédrica</T>
        </g>
      )}
    </Lienzo>
  );
}

function Polar({ beat }: { beat: number }) {
  return (
    <Lienzo label="En el CO2 los dipolos se anulan; en el agua se suman">
      <Molecula3D x={125} y={120} centro="C" atomos={["O", "O"]} pares={0} r={80} dobles={[0, 1]} />
      <Dipolo x1={118} y1={160} x2={55} y2={160} />
      <Dipolo x1={132} y1={160} x2={195} y2={160} />
      <T x={125} y={240} size={20} bold>CO₂: se anulan</T>
      <T x={125} y={270} size={20} color={CAL.muted}>apolar</T>
      {beat >= 1 && (
        <g>
          <Molecula3D x={345} y={110} centro="O" atomos={["H", "H"]} pares={2} r={70} />
          <Dipolo x1={430} y1={170} x2={430} y2={90} />
          <T x={345} y={240} size={20} bold>H₂O: se suman</T>
          <T x={345} y={270} size={20} color={CAL.bad}>polar</T>
        </g>
      )}
    </Lienzo>
  );
}

export default function B06Geometria() {
  const [state, setState] = useNotebookState("qca2-06", INITIAL, validate);
  const result = state.checked ? checkR6(state.b, state.l) : null;
  const f = forma(state.b, state.l);
  return (
    <Leccion
      id="qca2-06"
      title="Geometría y polaridad"
      level={LEVEL}
      dudas={B06_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Las zonas se repelen",
          eyebrow: "RPECV",
          textos: [
            <p key="a">Los pares del átomo central se colocan lo más lejos posible. Con 2 zonas, 180°; con 3, 120°; con 4, 109,5°.</p>,
            <p key="b">Un par libre ocupa una zona, pero no se ve: la forma la dan los átomos.</p>,
            <p key="c">Los pares libres empujan más y cierran el ángulo: 109,5° en CH₄, 107° en NH₃, 104,5° en H₂O.</p>,
          ],
          figura: (beat) => <Cuatro beat={beat} />,
        },
        {
          titulo: "Cinco y seis zonas",
          eyebrow: "octeto ampliado",
          textos: [
            <p key="a">Con 5 zonas: bipirámide trigonal. Cuña: hacia ti; trazos: hacia atrás.</p>,
            <p key="b">Si una es un par libre, va en el plano del medio (posición ecuatorial): forma de balancín.</p>,
            <p key="c">Con 6 zonas sin pares libres: octaedro.</p>,
          ],
          figura: (beat) => <Cinco beat={beat} />,
        },
        {
          titulo: "Polaridad",
          eyebrow: "sumar los dipolos",
          textos: [
            <p key="a">Cada enlace entre átomos distintos tiene un dipolo. Si por simetría se anulan, la molécula es apolar.</p>,
            <Fragment key="b">
              <p>Si no se anulan, es polar.</p>
              <Note tone="red">Enlaces polares no implican molécula polar: CO₂, CCl₄ y SF₆ son apolares.</Note>
            </Fragment>,
          ],
          figura: (beat) => <Polar beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: forma y polaridad",
        lead: "Se parte del Lewis; se pide la geometría y si es polar.",
        caption: "Justifica: notación AXE, forma y suma de dipolos.",
        steps: [
          { tex: String.raw`AB_{m}E_{n}`, reason: "m átomos unidos y n pares libres en el central." },
          { tex: String.raw`m+n = 2,\,3,\,4,\,5,\,6`, reason: "Fija la disposición: lineal, trigonal, tetraédrica, bipirámide u octaedro." },
          { tex: String.raw`\text{forma} = \text{solo los } m \text{ átomos}`, reason: "Los pares libres no se nombran." },
          { tex: String.raw`\vec{\mu} = \sum \vec{\mu}_{i}`, reason: "Si la suma es cero, apolar; si no, polar." },
        ],
      }}
      reto={{
        titulo: "Reto: la forma del SF₄",
        lead: "Elige cuántos átomos rodean al S y cuántos pares libres tiene.",
        caption: "La figura cambia con cada pulsación.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Lienzo label="Reto: geometría del SF4" interactive>
            <Molecula3D x={240} y={120} centro="S" atomos={Array.from({ length: state.b }, () => "F")} pares={state.l} r={82} />
            <T x={240} y={238} size={20} bold color={CAL.p}>{f ? f.nombre : "no se estudia"}</T>
            <BotonSvg x={60} y={264} w={170} h={36} label="Átomos unidos" text={`átomos: ${state.b}`} onPress={() => setState((s) => ({ b: s.b >= (s.l === 2 ? 3 : s.l === 1 ? 4 : 6) ? 2 : s.b + 1, l: s.l, checked: false }))} />
            <BotonSvg x={250} y={264} w={170} h={36} label="Pares libres" text={`pares libres: ${state.l}`} onPress={() => setState((s) => { const l = (s.l + 1) % 3; return { b: forma(s.b, l) ? s.b : 2, l, checked: false }; })} />
          </Lienzo>
        ),
      }}
    />
  );
}
