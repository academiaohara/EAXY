"use client";

import { DraggablePoint, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Balance, CAL, Hoja, Leccion, T, levelEmpresa } from "./dibujo";
import { Columna, Llave } from "./tema4-piezas";
import { AC_2, INICIAL_2, checkR2, masas2, type R2 } from "./tema4";
import { D02_DOUBTS } from "./tema4-dudas";

/** Empresa; Tema 4; 2. El balance y el fondo de maniobra. */

type State = R2 & { checked: boolean };
const INITIAL: State = { ...INICIAL_2, checked: false };
const enPaso = (v: unknown): v is number => typeof v === "number" && v % 5 === 0;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return enPaso(s.a) && enPaso(s.b) && s.a >= 10 && s.b >= s.a + 10 && s.b <= 90 ? { a: s.a, b: s.b, checked: s.checked === true } : INITIAL;
};

function CuadraFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Un balance que cuadra: el patrimonio neto se obtiene por diferencia">
      <Balance
        y={36}
        h={236}
        size={19}
        subSize={17}
        activo={[{ n: "No corriente", sub: "120 000 €", peso: 120 }, { n: "Corriente", sub: "80 000 €", peso: 80 }]}
        financiacion={[
          beat >= 1 ? { n: "Patrimonio neto", sub: "110 000 €", peso: 110, color: CAL.ok } : { n: "Patrimonio neto: ?", peso: 110, color: CAL.muted },
          { n: "Pasivo", sub: "90 000 €", peso: 90, color: CAL.g },
        ]}
      />
      <T x={140} y={300} size={19} bold>200 000 €</T>
      <T x={340} y={300} size={19} bold color={beat >= 1 ? CAL.ink : CAL.muted}>200 000 €</T>
    </Hoja>
  );
}

function FondoFigure({ beat }: { beat: number }) {
  const px = 2.2;
  const par = (x: number, pn: number, pnc: number, pc: number) => (
    <>
      <Columna x={x} y={50} w={66} px={px} size={18} trozos={[{ n: "ANC", v: 60 }, { n: "AC", v: 40 }]} />
      <Columna x={x + 66} y={50} w={66} px={px} size={18} trozos={[{ n: "PN", v: pn, color: CAL.ok }, { n: "PNC", v: pnc, color: CAL.g }, { n: "PC", v: pc, color: CAL.bad }]} />
    </>
  );
  return (
    <Hoja label="Fondo de maniobra positivo y negativo, comparando activo corriente y pasivo corriente">
      <T x={70} y={34} size={18} bold>con margen</T>
      {par(4, 50, 30, 20)}
      {beat >= 1 && <Llave x={140} y0={50 + 60 * px} y1={50 + 80 * px}>FM = 20</Llave>}
      {beat >= 2 && (
        <>
          <T x={302} y={34} size={18} bold>en apuros</T>
          {par(236, 30, 15, 55)}
          <Llave x={372} y0={50 + 45 * px} y1={50 + 60 * px} color={CAL.bad}>FM = −15</Llave>
        </>
      )}
      <T x={240} y={300} size={17} color={CAL.muted}>miles de euros</T>
    </Hoja>
  );
}

function RatiosFigure({ beat }: { beat: number }) {
  const barra = (y: number, n: string, v: number, c: string) => (
    <g>
      <T x={126} y={y + 23} size={18} anchor="end">{n}</T>
      <rect x={139} y={y + 4} width={v * 2} height={32} fill="#dbe3ec" />
      <rect x={136} y={y} width={v * 2} height={32} fill={c === CAL.f ? CAL.fTint : c === CAL.bad ? CAL.badTint : c === CAL.ok ? CAL.okTint : CAL.gTint} stroke={c} strokeWidth={1.6} />
      <T x={136 + v} y={y + 23} size={18} bold color={c}>{v}</T>
    </g>
  );
  return (
    <Hoja label="Ratio de liquidez, activo corriente entre pasivo corriente, y ratio de endeudamiento, pasivo entre patrimonio neto">
      <T x={20} y={34} size={20} bold anchor="start" color={CAL.f}>Liquidez</T>
      {barra(46, "act. corriente", 40, CAL.f)}
      {barra(90, "pas. corriente", 20, CAL.bad)}
      <T x={404} y={94} size={30} bold color={CAL.f}>2</T>
      <T x={404} y={118} size={17} color={CAL.muted}>mejor si pasa de 1</T>
      {beat >= 1 && (
        <>
          <path d="M 20 150 H 460" stroke={CAL.grid} strokeWidth={1.5} />
          <T x={20} y={184} size={20} bold anchor="start" color={CAL.g}>Endeudamiento</T>
          {barra(198, "pasivo", 50, CAL.g)}
          {barra(242, "patrim. neto", 50, CAL.ok)}
          <T x={404} y={246} size={30} bold color={CAL.g}>1</T>
          <T x={404} y={270} size={17} color={CAL.muted}>a medias</T>
        </>
      )}
    </Hoja>
  );
}

const Y0 = 36;
const PX = 2.5;

export default function D02Balance() {
  const [state, setState] = useNotebookState("emp4-02", INITIAL, validate);
  const result = state.checked ? checkR2(state) : null;
  const { pn, pnc, pc } = masas2(state);
  const aPaso = (py: number) => Math.round((py - Y0) / PX / 5) * 5;
  const mueve = (campo: "a" | "b") => (_: number, py: number) => {
    const v = campo === "a" ? Math.min(state.b - 10, Math.max(10, aPaso(py))) : Math.min(90, Math.max(state.a + 10, aPaso(py)));
    if (v !== state[campo]) setState((s) => ({ ...s, [campo]: v, checked: false }));
  };
  const c = (v: string) => (result?.ok ? CAL.ok : v);
  return (
    <Leccion
      id="emp4-02"
      title="El balance y el fondo de maniobra"
      level={levelEmpresa(4)}
      dudas={D02_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Un balance siempre cuadra",
          eyebrow: "los dos lados suman lo mismo",
          figura: (beat) => <CuadraFigure beat={beat} />,
          textos: [
            <p key="a">El <strong>balance</strong> es una foto del patrimonio en un día concreto. A la izquierda, el activo; a la derecha, cómo se ha financiado.</p>,
            <div key="b">
              <p>Los dos lados suman lo mismo. Si falta una partida, sale por diferencia: 200 000 − 90 000 = 110 000 € de patrimonio neto.</p>
              <Note>Cuando el enunciado no da el capital, se calcula así: patrimonio neto menos reservas y menos resultado.</Note>
            </div>,
          ],
        },
        {
          titulo: "El fondo de maniobra",
          eyebrow: "¿llega para pagar lo de este año?",
          figura: (beat) => <FondoFigure beat={beat} />,
          textos: [
            <p key="a">Lo que se debe a corto plazo se paga con lo que se cobra a corto plazo. Por eso se comparan el activo corriente (AC) y el pasivo corriente (PC).</p>,
            <p key="b">El <strong>fondo de maniobra</strong> es la diferencia: FM = AC − PC. También es la parte del activo corriente pagada con dinero a largo plazo.</p>,
            <p key="c">Si es <strong>negativo</strong>, parte de lo que se queda años se ha pagado con deudas que vencen en meses. Un cliente que se retrase puede dejar la empresa sin dinero.</p>,
          ],
        },
        {
          titulo: "Dos ratios",
          eyebrow: "liquidez y endeudamiento",
          figura: (beat) => <RatiosFigure beat={beat} />,
          textos: [
            <p key="a">El <strong>ratio de liquidez</strong> es AC entre PC. Mayor que 1 dice lo mismo que un fondo de maniobra positivo, pero permite comparar empresas de distinto tamaño.</p>,
            <div key="b">
              <p>El <strong>ratio de endeudamiento</strong> es pasivo entre patrimonio neto. Con 1, por cada euro de los socios hay otro prestado.</p>
              <Note>Que convenga estar por debajo de 1 es una guía, no una ley. Un supermercado cobra al momento y paga a 60 días: puede vivir con un fondo de maniobra negativo.</Note>
            </div>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula",
        lead: "Hay que elaborar un balance y decir si la empresa puede pagar sus deudas.",
        caption: "Si los dos totales no coinciden, falta una partida o hay alguna en el lado equivocado.",
        steps: [
          { tex: String.raw`A = ANC + AC`, reason: "Sumamos el activo no corriente y el corriente." },
          { tex: String.raw`P = PNC + PC`, reason: "Sumamos las deudas a largo y a corto plazo." },
          { tex: String.raw`PN = A - P`, reason: "Obtenemos el patrimonio neto por diferencia, o comprobamos que cuadra." },
          { tex: String.raw`FM = AC - PC`, reason: "Restamos lo corriente de los dos lados: si sale positivo, hay margen a corto plazo." },
          { tex: String.raw`\text{liquidez} = \dfrac{AC}{PC} \qquad \text{endeudamiento} = \dfrac{P}{PN}`, reason: "Dividimos para comparar con otras empresas." },
        ],
      }}
      reto={{
        titulo: "Reto: financia la empresa",
        lead: "El activo es 100 y el corriente, 40. Reparte la financiación para que el fondo de maniobra sea 15 y el ratio de endeudamiento, 1.",
        caption: "Arrastra los dos puntos: cada uno mueve la línea entre dos masas.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: balance con dos fronteras que se arrastran en la columna de la financiación" interactive>
            <T x={130} y={24} size={18} bold>Activo</T>
            <T x={320} y={24} size={18} bold>Patrimonio neto y pasivo</T>
            <Columna x={40} y={Y0} w={180} px={PX} size={18} trozos={[{ n: `No corriente; ${100 - AC_2}`, v: 100 - AC_2 }, { n: `Corriente; ${AC_2}`, v: AC_2 }]} />
            <Columna x={220} y={Y0} w={200} px={PX} size={18} trozos={[{ n: `Patrimonio neto; ${pn}`, v: pn, color: CAL.ok }, { n: `Pasivo no corriente; ${pnc}`, v: pnc, color: c(CAL.g) }, { n: `Pasivo corriente; ${pc}`, v: pc, color: c(CAL.bad) }]} />
            <DraggablePoint x={420} y={Y0 + state.a * PX} label={`Final del patrimonio neto: ${state.a}`} step={5 * PX} onMove={mueve("a")} />
            <DraggablePoint x={420} y={Y0 + state.b * PX} label={`Comienzo del pasivo corriente: ${state.b}`} step={5 * PX} onMove={mueve("b")} />
          </Hoja>
        ),
      }}
    />
  );
}
