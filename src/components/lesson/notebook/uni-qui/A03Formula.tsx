"use client";

import { useNotebookState } from "../state";
import { Note } from "../primitives";
import { Leccion, enRango } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL } from "../uni-calc/dibujo";
import { Flecha } from "../uni-emp/dibujo";
import { LEVEL, R3, checkR3 } from "./tema1";
import { A03_DOUBTS } from "./tema1-dudas";
import { Atomo, Caja, Contador, Q } from "./tema1-piezas";

/** Química; Tema 1; 3. Fórmula empírica y molecular. */

type State = { c: number; h: number; o: number; checked: boolean };
const INITIAL: State = { c: 1, h: 1, o: 1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return [s.c, s.h, s.o].every((v) => enRango(v, R3.min, R3.max, 1)) ? { c: s.c!, h: s.h!, o: s.o!, checked: s.checked === true } : INITIAL;
};

function ProporcionFigure({ beat }: { beat: number }) {
  const molecula = (x: number, y: number, n: number) => (
    <g>
      {Array.from({ length: n }, (_, k) => (
        <g key={k}>
          <Atomo x={x + k * 34} y={y} el="C" r={16} />
          <Atomo x={x + k * 34} y={y - 30} el="H" r={13} />
          <Atomo x={x + k * 34} y={y + 30} el="H" r={13} />
        </g>
      ))}
    </g>
  );
  return (
    <Hoja label="CH2 es la proporción más simple de C2H4 y de C4H8">
      {molecula(62, 100, 1)}
      <Q x={62} y={182} size={22} bold color={CAL.p}>CH2</Q>
      <Q x={62} y={208} size={17}>empírica</Q>
      {beat >= 1 && (
        <g>
          {molecula(184, 100, 2)}
          <Q x={201} y={182} size={22} bold>C2H4</Q>
          <Q x={201} y={208} size={17}>2 veces</Q>
          {molecula(320, 100, 4)}
          <Q x={371} y={182} size={22} bold>C4H8</Q>
          <Q x={371} y={208} size={17}>4 veces</Q>
          <Q x={240} y={272} size={20}>1 átomo de C por cada 2 de H en las tres</Q>
        </g>
      )}
    </Hoja>
  );
}

function TablaFigure({ beat }: { beat: number }) {
  const filas = [["C", "40,0", "3,33", "1"], ["H", "6,7", "6,7", "2"], ["O", "53,3", "3,33", "1"]];
  const cabeceras = ["elemento", "g en 100 g", "moles", ": 3,33"];
  return (
    <Hoja label="Tabla que pasa de porcentajes a moles y divide entre el menor">
      {cabeceras.map((c, j) => (j <= beat + 1 ? <Q key={c} x={72 + j * 112} y={52} size={18} bold color={CAL.f}>{c}</Q> : null))}
      <path d="M 24 68 H 456" stroke={CAL.axis} strokeWidth={1.8} />
      {filas.map((f, i) => f.map((v, j) => (j <= beat + 1 ? <Q key={`${i}-${j}`} x={72 + j * 112} y={108 + i * 46} size={21} bold={j === 3} color={j === 3 ? CAL.p : CAL.ink}>{v}</Q> : null)))}
      {beat >= 2 && <Q x={240} y={274} size={24} bold color={CAL.ok}>C : H : O = 1 : 2 : 1; CH2O</Q>}
    </Hoja>
  );
}

function CombustionFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="En la combustión todo el carbono acaba en el CO2 y todo el hidrógeno en el agua; el oxígeno sale por diferencia">
      <Caja x={14} y={110} w={130} h={76} color={CAL.g} />
      <Q x={79} y={142} size={19} bold>muestra</Q>
      <Q x={79} y={170} size={20}>C, H, O</Q>
      <Q x={186} y={96} size={18}>+ O2</Q>
      <Flecha x1={150} y1={148} x2={226} y2={148} color={CAL.bad} />
      <Caja x={232} y={54} w={110} h={70} color={CAL.f} />
      <Q x={287} y={98} size={22} bold>CO2</Q>
      <Caja x={232} y={172} w={110} h={70} color={CAL.f} />
      <Q x={287} y={216} size={22} bold>H2O</Q>
      {beat >= 1 && (
        <g>
          <Flecha x1={346} y1={89} x2={392} y2={89} color={CAL.ink} />
          <Q x={434} y={96} size={21} bold color={CAL.p}>C</Q>
          <Flecha x1={346} y1={207} x2={392} y2={207} color={CAL.ink} />
          <Q x={434} y={214} size={21} bold color={CAL.p}>H</Q>
        </g>
      )}
      {beat >= 2 && <Q x={240} y={286} size={21} bold>m(O) = m(muestra) − m(C) − m(H)</Q>}
    </Hoja>
  );
}

export default function A03Formula() {
  const [state, setState] = useNotebookState("qca1-03", INITIAL, validate);
  const result = state.checked ? checkR3(state.c, state.h, state.o) : null;
  const pon = (parte: Partial<State>) => setState((s) => ({ ...s, ...parte, checked: false }));
  return (
    <Leccion
      id="qca1-03"
      title="Fórmula empírica y molecular"
      level={LEVEL}
      dudas={A03_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Dos fórmulas distintas",
          eyebrow: "proporción y molécula",
          figura: (beat) => <ProporcionFigure beat={beat} />,
          textos: [
            <p key="a">La fórmula <strong>empírica</strong> da la proporción más simple entre átomos.</p>,
            <p key="b">La <strong>molecular</strong> dice cuántos hay de verdad: es la empírica repetida un número entero de veces.</p>,
          ],
        },
        {
          titulo: "Del porcentaje a la fórmula",
          eyebrow: "dividir entre el menor",
          figura: (beat) => <TablaFigure beat={beat} />,
          textos: [
            <p key="a">Con porcentajes, supón 100 g de compuesto: cada % son gramos.</p>,
            <p key="b">Pasa cada elemento a moles dividiendo entre su masa atómica.</p>,
            <p key="c">Divide todo entre el número de moles más pequeño.</p>,
          ],
        },
        {
          titulo: "Con una combustión",
          eyebrow: "qué va al CO2 y qué al agua",
          figura: (beat) => <CombustionFigure beat={beat} />,
          textos: [
            <p key="a">Se quema una muestra y se pesan el CO₂ y el agua que salen.</p>,
            <p key="b">Cada mol de CO₂ lleva 1 mol de C. Cada mol de H₂O lleva <strong>2</strong> moles de H.</p>,
            <div key="c">
              <p>El oxígeno se saca restando a la masa de la muestra.</p>
              <Note tone="red">El olvido típico: no multiplicar por 2 los moles de agua.</Note>
            </div>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula",
        lead: "De las masas o los porcentajes a las dos fórmulas.",
        caption: "No redondees 1,5 ni 1,33: multiplica todo por 2 o por 3.",
        steps: [
          { tex: String.raw`n_H = 2 \cdot n_{\mathrm{H_2O}}`, reason: "Combustión: un C por cada CO2 y dos H por cada agua. Con porcentajes, dividimos cada uno entre su masa atómica." },
          { tex: String.raw`m_O = m - m_C - m_H`, reason: "El oxígeno sale por diferencia. Después dividimos todos los moles entre el menor." },
          { tex: String.raw`k = \dfrac{M}{M_{emp}}`, reason: "La molecular es la empírica con sus subíndices multiplicados por k." },
        ],
      }}
      reto={{
        titulo: "Reto: monta la fórmula",
        lead: "Un análisis da 0,06 mol de C; 0,16 mol de H y 0,02 mol de O. Monta la fórmula empírica.",
        caption: "Sube y baja cada subíndice.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: subíndices de C, H y O" interactive>
            <Q x={240} y={66} size={44} bold color={result?.ok ? CAL.ok : CAL.ink}>{`C${state.c > 1 ? state.c : ""}H${state.h > 1 ? state.h : ""}O${state.o > 1 ? state.o : ""}`}</Q>
            {(["C", "H", "O"] as const).map((el, k) => {
              const x = 90 + k * 150;
              const clave = el === "C" ? "c" : el === "H" ? "h" : "o";
              return (
                <g key={el}>
                  <Atomo x={x} y={130} el={el} r={24} />
                  <Q x={x} y={188} size={19}>{`${String(R3.moles[el]).replace(".", ",")} mol`}</Q>
                  <Contador x={x} y={214} nombre={el === "C" ? "carbono" : el === "H" ? "hidrógeno" : "oxígeno"} valor={state[clave]} min={R3.min} max={R3.max} onChange={(v) => pon({ [clave]: v })} />
                </g>
              );
            })}
          </Hoja>
        ),
      }}
    />
  );
}
