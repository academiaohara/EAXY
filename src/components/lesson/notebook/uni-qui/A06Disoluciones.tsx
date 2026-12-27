"use client";

import { DraggablePoint, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL } from "../uni-calc/dibujo";
import { Flecha } from "../uni-emp/dibujo";
import { LEVEL, R6, checkR6 } from "./tema1";
import { A06_DOUBTS } from "./tema1-dudas";
import { Caja, Matraz, Q } from "./tema1-piezas";

/** Química; Tema 1; 6. Disoluciones: molaridad y dilución. */

type State = { v: number; checked: boolean };
const INITIAL: State = { v: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return enRango(s.v, 0, R6.max, R6.paso) ? { v: s.v!, checked: s.checked === true } : INITIAL;
};

function MolaridadFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Una disolución: soluto repartido en el disolvente; si está saturada queda sólido en el fondo">
      <Matraz x={60} y={50} w={150} h={200} nivel={0.75} puntos={beat >= 1 ? 18 : 9} fondo={beat >= 1 ? 8 : 0} />
      <Q x={135} y={286} size={19} bold>{beat >= 1 ? "saturada" : "disolución"}</Q>
      <Q x={350} y={110} size={24} bold>M = n / V</Q>
      <Q x={350} y={144} size={18}>mol de soluto</Q>
      <Q x={350} y={170} size={18}>por litro de disolución</Q>
      {beat >= 1 && <Q x={350} y={232} size={18} color={CAL.p} bold>no admite más soluto</Q>}
      {beat >= 1 && <Q x={350} y={258} size={18} color={CAL.p} bold>a esa temperatura</Q>}
    </Hoja>
  );
}

function ComercialFigure({ beat }: { beat: number }) {
  const paso = (y: number, texto: string, cuenta: string) => (
    <g>
      <Caja x={90} y={y} w={300} h={52} color={CAL.f} />
      <Q x={240} y={y + 22} size={19} bold>{texto}</Q>
      <Q x={240} y={y + 43} size={16} color={CAL.muted}>{cuenta}</Q>
    </g>
  );
  return (
    <Hoja label="De un litro de ácido comercial: masa de disolución con la densidad, masa de soluto con el porcentaje y moles con la masa molar">
      {paso(8, "1 L de HNO3 comercial", "d = 1,39 g/mL; 65 %")}
      <Flecha x1={240} y1={64} x2={240} y2={84} color={CAL.ink} />
      {paso(88, "1390 g de disolución", "· densidad")}
      {beat >= 1 && (
        <g>
          <Flecha x1={240} y1={144} x2={240} y2={164} color={CAL.ink} />
          {paso(168, "903,5 g de HNO3", "· 0,65")}
        </g>
      )}
      {beat >= 2 && (
        <g>
          <Flecha x1={240} y1={224} x2={240} y2={244} color={CAL.ink} />
          {paso(248, "14,3 mol; es decir, 14,3 M", ": 63 g/mol")}
        </g>
      )}
    </Hoja>
  );
}

function DiluirFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Al diluir se añade agua: el volumen crece y el número de moléculas de soluto no cambia">
      <Matraz x={60} y={60} w={90} h={190} nivel={0.3} puntos={10} />
      <Q x={105} y={282} size={19} bold>M1; V1</Q>
      {beat >= 1 && (
        <g>
          <Flecha x1={170} y1={160} x2={262} y2={160} color={CAL.f} />
          <Q x={216} y={146} size={18} color={CAL.f} bold>+ agua</Q>
          <Matraz x={284} y={60} w={150} h={190} nivel={0.85} puntos={10} />
          <Q x={359} y={282} size={19} bold>M2; V2</Q>
        </g>
      )}
      {beat >= 2 && <Q x={240} y={36} size={22} bold color={CAL.p}>los mismos moles: M1 · V1 = M2 · V2</Q>}
    </Hoja>
  );
}

const Y0 = 280;
const PX = 9.2;

export default function A06Disoluciones() {
  const [state, setState] = useNotebookState("qca1-06", INITIAL, validate);
  const result = state.checked ? checkR6(state.v) : null;
  const y = Y0 - state.v * PX;
  const pon = (v: number) => setState({ v: Math.min(R6.max, Math.max(0, Math.round(v / R6.paso) * R6.paso)), checked: false });
  return (
    <Leccion
      id="qca1-06"
      title="Disoluciones: molaridad y dilución"
      level={LEVEL}
      dudas={A06_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Molaridad",
          eyebrow: "concentración",
          figura: (beat) => <MolaridadFigure beat={beat} />,
          textos: [
            <p key="a">La <strong>molaridad</strong> son los moles de soluto en cada litro de <strong>disolución</strong>, no de agua.</p>,
            <div key="b">
              <p>Una disolución <strong>saturada</strong> ya no disuelve más a esa temperatura.</p>
              <Note>Al calentar, la solubilidad de la mayoría de los sólidos aumenta y sí admite más.</Note>
            </div>,
          ],
        },
        {
          titulo: "El ácido comercial",
          eyebrow: "densidad y porcentaje en masa",
          figura: (beat) => <ComercialFigure beat={beat} />,
          textos: [
            <p key="a">El bote trae densidad y porcentaje en masa. Toma 1 L: la densidad dice cuánto pesa.</p>,
            <p key="b">El porcentaje dice qué parte de esa masa es soluto.</p>,
            <p key="c">Los moles que hay en ese litro son la molaridad.</p>,
          ],
        },
        {
          titulo: "Diluir",
          eyebrow: "añadir agua",
          figura: (beat) => <DiluirFigure beat={beat} />,
          textos: [
            <p key="a">Se toma un volumen V₁ de la disolución concentrada con una pipeta.</p>,
            <p key="b">Se completa con agua hasta el volumen final V₂.</p>,
            <div key="c">
              <p>El agua no aporta soluto: los moles son los mismos.</p>
              <Note tone="red">Con ácidos, se echa el ácido sobre el agua, nunca al revés.</Note>
            </div>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: preparar una disolución",
        lead: "Se quiere un volumen V de molaridad c a partir de un reactivo de densidad d y porcentaje en masa conocidos.",
        caption: "Con un sólido puro basta con el primer paso: se pesan esos gramos.",
        steps: [
          { tex: String.raw`m = c \cdot V \cdot M`, reason: "Gramos de soluto puro que debe tener la disolución final." },
          { tex: String.raw`V_1 = \dfrac{100 \cdot m}{\% \cdot d}`, reason: "Volumen de reactivo comercial que contiene esos gramos." },
          { tex: String.raw`c_1 V_1 = c \cdot V`, reason: "Si ya conocemos la molaridad del concentrado, diluimos directamente." },
        ],
      }}
      reto={{
        titulo: "Reto: carga la pipeta",
        lead: "Tienes HCl 12 M y quieres 250 mL de HCl 0,6 M. Llena la pipeta con el volumen justo.",
        caption: "Arrastra el nivel de la pipeta, o usa las flechas.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: pipeta graduada y matraz aforado" interactive>
            <rect x={90} y={y} width={44} height={Y0 - y} fill={result?.ok ? CAL.okTint : CAL.pTint} />
            <path d={`M 90 36 V ${Y0} L 106 ${Y0 + 24} H 118 L 134 ${Y0} V 36`} fill="none" stroke="#334155" strokeWidth={2.2} />
            {[0, 5, 10, 15, 20, 25].map((v) => (
              <g key={v}>
                <path d={`M 76 ${Y0 - v * PX} H 90`} stroke="#334155" strokeWidth={1.8} />
                <Q x={70} y={Y0 - v * PX + 6} size={17} anchor="end">{String(v)}</Q>
              </g>
            ))}
            <Q x={112} y={24} size={17}>mL; HCl 12 M</Q>
            <DraggablePoint x={134} y={y} label={`Volumen de la pipeta: ${String(state.v).replace(".", ",")} mL`} color={result?.ok ? CAL.ok : CAL.p} step={R6.paso * PX} onMove={(_, ny) => pon((Y0 - ny) / PX)} />
            <Q x={158} y={y + 7} size={21} bold anchor="start" color={CAL.p}>{`${String(state.v).replace(".", ",")} mL`}</Q>
            <path d="M 345 60 V 140 C 280 170 280 290 345 290 H 385 C 450 290 450 170 385 140 V 60" fill="none" stroke="#334155" strokeWidth={2.4} />
            <path d="M 336 100 H 394" stroke={CAL.bad} strokeWidth={2.4} />
            <Q x={402} y={106} size={17} anchor="start" color={CAL.bad}>aforo</Q>
            <Q x={365} y={226} size={20} bold>250 mL</Q>
            <Q x={365} y={254} size={20} bold>0,6 M</Q>
          </Hoja>
        ),
      }}
    />
  );
}
