"use client";

import { Note } from "../primitives";
import { Leccion } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL } from "../uni-calc/dibujo";
import { Flecha } from "../uni-emp/dibujo";
import { LEVEL } from "./tema1";
import { A02_DOUBTS } from "./tema1-dudas";
import { Atomo, Caja, Q } from "./tema1-piezas";

/** Química; Tema 1; 2. Mol, masa molar y composición. */

function PuentesFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="De gramos a moles se divide entre la masa molar; de moles a partículas se multiplica por el número de Avogadro">
      <Caja x={12} y={120} w={116} h={70} color={CAL.f} />
      <Q x={70} y={162} size={21} bold>gramos</Q>
      <Caja x={182} y={120} w={116} h={70} color={CAL.p} fill={CAL.pTint} />
      <Q x={240} y={162} size={22} bold>moles</Q>
      <Flecha x1={132} y1={138} x2={178} y2={138} color={CAL.ink} />
      <Q x={155} y={108} size={20} bold>: M</Q>
      <Flecha x1={178} y1={174} x2={132} y2={174} color={CAL.ink} />
      <Q x={155} y={212} size={20} bold>· M</Q>
      {beat >= 1 && (
        <g>
          <Caja x={352} y={120} w={116} h={70} color={CAL.g} />
          <Q x={410} y={162} size={20} bold>partículas</Q>
          <Flecha x1={302} y1={138} x2={348} y2={138} color={CAL.ink} />
          <Q x={325} y={108} size={20} bold>· N_A</Q>
          <Flecha x1={348} y1={174} x2={302} y2={174} color={CAL.ink} />
          <Q x={325} y={212} size={20} bold>: N_A</Q>
          <Q x={240} y={274} size={20}>N_A = 6,022 · 10²³ partículas por mol</Q>
        </g>
      )}
    </Hoja>
  );
}

function MasaFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="La molécula de H2SO4 tiene dos hidrógenos, un azufre y cuatro oxígenos: 98 gramos por mol">
      {[60, 100].map((x) => <Atomo key={x} x={x} y={90} el="H" r={17} />)}
      <Atomo x={188} y={90} el="S" r={25} />
      {[268, 318, 368, 418].map((x) => <Atomo key={x} x={x} y={90} el="O" r={22} />)}
      <Q x={80} y={158} size={21} bold>2 · 1</Q>
      <Q x={188} y={158} size={21} bold>1 · 32</Q>
      <Q x={343} y={158} size={21} bold>4 · 16</Q>
      {beat >= 1 && (
        <g>
          <path d="M 40 182 H 440" stroke={CAL.axis} strokeWidth={2} />
          <Q x={240} y={222} size={24} bold>2 + 32 + 64 = 98</Q>
          <Q x={240} y={266} size={22} color={CAL.p} bold>M(H2SO4) = 98 g/mol</Q>
        </g>
      )}
    </Hoja>
  );
}

function ComposicionFigure({ beat }: { beat: number }) {
  const trozos = [["H", 2, "2,0 %", "#cbd5e1"], ["S", 32, "32,7 %", "#facc15"], ["O", 64, "65,3 %", "#f87171"]] as const;
  let x = 24;
  return (
    <Hoja label="Barra de 98 gramos de H2SO4 repartida entre hidrógeno, azufre y oxígeno">
      <Q x={240} y={46} size={21} bold>98 g de H2SO4</Q>
      {trozos.map(([el, m, pc, color]) => {
        const w = (m / 98) * 432;
        const x0 = x;
        x += w;
        const centro = el === "H" ? x0 + 20 : x0 + w / 2;
        const arriba = el === "H";
        return (
          <g key={el}>
            <rect x={x0} y={70} width={w} height={70} fill={color} stroke="#334155" strokeWidth={1.6} />
            <Q x={centro} y={arriba ? 36 : 172} size={20} bold>{`${el}: ${m} g`}</Q>
            {beat >= 1 && <Q x={centro} y={arriba ? 60 : 204} size={20} color={CAL.p} bold>{pc}</Q>}
          </g>
        );
      })}
      {beat >= 2 && <Q x={240} y={272} size={20}>en 10 g de ácido: 10 · 0,653 = 6,53 g de O</Q>}
    </Hoja>
  );
}

export default function A02Mol() {
  return (
    <Leccion
      id="qca1-02"
      title="Mol, masa molar y composición"
      level={LEVEL}
      dudas={A02_DOUBTS}
      onReset={() => {}}
      teoria={[
        {
          titulo: "El mol",
          eyebrow: "contar pesando",
          figura: (beat) => <PuentesFigure beat={beat} />,
          textos: [
            <p key="a">Un <strong>mol</strong> es una cantidad fija de partículas. Su masa en gramos es la <strong>masa molar</strong>, M: de gramos a moles se divide entre M.</p>,
            <p key="b">Si piden moléculas o átomos, se multiplica por el número de Avogadro.</p>,
          ],
        },
        {
          titulo: "La masa molar",
          eyebrow: "sumar átomos",
          figura: (beat) => <MasaFigure beat={beat} />,
          textos: [
            <p key="a">Cuenta los átomos de cada elemento en la fórmula y multiplica por su masa atómica.</p>,
            <p key="b">La suma es la masa molar, en g/mol.</p>,
          ],
        },
        {
          titulo: "Composición en masa",
          eyebrow: "qué parte es cada elemento",
          figura: (beat) => <ComposicionFigure beat={beat} />,
          textos: [
            <p key="a">De cada 98 g de ácido sulfúrico, 2 son de H, 32 de S y 64 de O.</p>,
            <p key="b">El <strong>porcentaje en masa</strong> es la parte dividida entre el total, por 100. No depende de cuánta muestra haya.</p>,
            <div key="c">
              <p>Con el porcentaje se halla la masa de un elemento en cualquier muestra.</p>
              <Note>El porcentaje va en masa, no en número de átomos: el H son 2 de 7 átomos y solo un 2 % de la masa.</Note>
            </div>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula",
        lead: "Se pasa siempre por los moles.",
        caption: "Guarda al menos tres o cuatro cifras en los pasos intermedios.",
        steps: [
          { tex: String.raw`M = \sum k_E \cdot M_E`, reason: "Masa molar: cada subíndice por su masa atómica, y se suma." },
          { tex: String.raw`n = \dfrac{m}{M}`, reason: "Pasamos a moles; si piden partículas, multiplicamos por el número de Avogadro." },
          { tex: String.raw`\%E = \dfrac{k_E \cdot M_E}{M} \cdot 100`, reason: "Porcentaje en masa; la masa del elemento en la muestra es la muestra por ese porcentaje entre 100." },
        ],
      }}
    />
  );
}
