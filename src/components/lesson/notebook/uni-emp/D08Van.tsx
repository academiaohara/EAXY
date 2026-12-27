"use client";

import { useState } from "react";
import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { ArrastreX, Curva, Grafica } from "../uni-calc/grafica";
import { CAL, Hoja, Leccion, Pulsador, T, levelEmpresa, tinte } from "./dibujo";
import { Barra, Linea, R } from "./tema4-piezas";
import { DECISION_8, INICIAL_8, checkR8, mil, siguiente, van, type R8 } from "./tema4";
import { D08_DOUBTS } from "./tema4-dudas";

/** Empresa; Tema 4; 8. El VAN. */

type State = R8 & { checked: boolean };
const INITIAL: State = { ...INICIAL_8, checked: false };
const exponente = (v: unknown): v is number => Number.isInteger(v) && (v as number) >= 0 && (v as number) <= 3;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return exponente(s.e1) && exponente(s.e3) && (DECISION_8 as readonly string[]).includes(s.d!) ? { resta: s.resta === true, e1: s.e1, e3: s.e3, d: s.d!, checked: s.checked === true } : INITIAL;
};

function SumaFigure({ beat }: { beat: number }) {
  const xs = [80, 230, 380];
  return (
    <Hoja label="Invertir 1000 € y cobrar 600 € dos años: traídos a hoy al 10 % son 545 y 496 €">
      <Linea y={140} xs={xs} />
      <Barra x={80} y={168} h={-84} w={88} color={CAL.bad} />
      <T x={80} y={216} size={20} bold color={CAL.bad}>−1000 €</T>
      {[545, 496].map((v, k) => (
        <g key={v}>
          <Barra x={xs[k + 1]!} y={138} h={90} w={76} color={beat >= 1 ? CAL.muted : CAL.ok} hueca={beat >= 1} n="600 €" size={20} />
          {beat >= 1 && (
            <>
              <Barra x={xs[k + 1]!} y={138} h={v * 0.15} w={76} color={CAL.f} />
              <T x={xs[k + 1]!} y={108} size={20} bold color={CAL.f}>{`${v} €`}</T>
              <T x={xs[k + 1]!} y={186} size={18} color={CAL.muted}>{k ? "entre 1,1 y entre 1,1" : "entre 1,1"}</T>
            </>
          )}
        </g>
      ))}
      {beat >= 2 && (
        <>
          <rect x={148} y={212} width={308} height={64} rx={9} fill={CAL.okTint} stroke={CAL.ok} strokeWidth={1.7} />
          <T x={302} y={238} size={19}>545 + 496 − 1000</T>
          <T x={302} y={264} size={22} bold color={CAL.ok}>VAN = 41 €</T>
        </>
      )}
    </Hoja>
  );
}

function DecidirFigure({ beat }: { beat: number }) {
  const filas = [
    { t: "VAN > 0", d: "se acepta", s: "gana más que la alternativa", c: CAL.ok },
    { t: "VAN < 0", d: "se rechaza", s: "la alternativa da más", c: CAL.bad },
    { t: "VAN = 0", d: "da igual", s: "rinde justo la tasa i", c: CAL.g },
  ];
  return (
    <Hoja label="Con VAN positivo se acepta, con VAN negativo se rechaza y con VAN 0 es indiferente">
      {filas.slice(0, beat + 1).map((f, k) => (
        <g key={f.t}>
          <rect x={19} y={18 + k * 100} width={448} height={84} rx={10} fill="#dbe3ec" />
          <rect x={16} y={14 + k * 100} width={448} height={84} rx={10} fill={tinte(f.c)} stroke={f.c} strokeWidth={1.8} />
          <T x={98} y={65 + k * 100} size={26} bold color={f.c}>{f.t}</T>
          <T x={312} y={50 + k * 100} size={23} bold color={f.c}>{f.d}</T>
          <T x={312} y={78 + k * 100} size={19} color={CAL.muted}>{f.s}</T>
        </g>
      ))}
    </Hoja>
  );
}

export const MAQUINA = [-10000, 4000, 4000, 4000, 4000] as const;

function TasaFigure({ beat }: { beat: number }) {
  const [i, setI] = useState(5);
  const f = (x: number) => van(MAQUINA, x / 100) / 1000;
  const v = van(MAQUINA, i / 100);
  const c = v > 0 ? CAL.ok : CAL.bad;
  return (
    <Grafica
      label="El VAN de una máquina baja al subir la tasa; el punto se arrastra por la curva"
      interactive
      vista={{ xMin: 0, xMax: 42, yMin: -4, yMax: 7 }}
      xLabel="tasa (%)"
      yLabel="VAN (miles de €)"
      overlay={(e) => (
        <>
          <ArrastreX e={e} x={i} f={f} min={0} max={40} paso={1} color={c} label={`Tasa: ${i} %`} onChange={setI} />
          <rect x={258} y={34} width={190} height={62} rx={9} fill={tinte(c)} stroke={c} strokeWidth={1.6} />
          <T x={353} y={59} size={19}>{`tasa del ${i} %`}</T>
          <T x={353} y={84} size={21} bold color={c}>{`VAN ≈ ${mil(v)} €`}</T>
        </>
      )}
    >
      {(e) => (
        <>
          <Curva e={e} f={f} to={40} width={3} />
          {beat >= 1 && (
            <>
              <T x={e.X(9)} y={e.Y(0.55)} size={18} bold color={CAL.ok}>se acepta</T>
              <T x={e.X(33)} y={e.Y(-3.2)} size={18} bold color={CAL.bad}>se rechaza</T>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

export default function D08Van() {
  const [state, setState] = useNotebookState("emp4-08", INITIAL, validate);
  const result = state.checked ? checkR8(state) : null;
  const pon = (v: Partial<R8>) => setState((s) => ({ ...s, ...v, checked: false }));
  const xs = [58, 186, 314, 428];
  const ink = CAL.ink;
  const termino = (x: number, e: number, campo: "e1" | "e3", anio: number) => (
    <g>
      <T x={x} y={208} size={23} bold color={ink}>60</T>
      <path d={`M ${x - 48} 218 H ${x + 48}`} stroke={ink} strokeWidth={2} />
      <T x={x - 14} y={250} size={23} bold color={ink}>1,1</T>
      <Pulsador x={x + 8} y={222} w={34} h={28} size={19} texto={String(e)} label={`Exponente del flujo del año ${anio}`} ok={result?.ok} onPress={() => pon({ [campo]: (e + 1) % 4 })} />
    </g>
  );
  return (
    <Leccion
      id="emp4-08"
      title="El VAN"
      level={levelEmpresa(4)}
      dudas={D08_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Traer todo a hoy y sumar",
          eyebrow: "valor actual neto",
          figura: (beat) => <SumaFigure beat={beat} />,
          textos: [
            <p key="a">Pagas 1000 € por una máquina expendedora y te da 600 € al año durante dos años. ¿Se ganan 200 €? No son euros del mismo momento.</p>,
            <p key="b">Con una tasa del 10 %, los 600 € del primer año valen hoy 545 €, y los del segundo, 496 €.</p>,
            <p key="c">El <strong>VAN</strong> suma los flujos ya actualizados y resta el desembolso. Quedan 41 € de hoy: eso es lo que gana la empresa por encima del 10 %.</p>,
          ],
        },
        {
          titulo: "Decidir con el signo",
          eyebrow: "aceptar o rechazar",
          figura: (beat) => <DecidirFigure beat={beat} />,
          textos: [
            <p key="a"><strong>VAN positivo:</strong> la inversión rinde más que la tasa de descuento. Se acepta.</p>,
            <p key="b"><strong>VAN negativo:</strong> aunque se cobre más de lo que se pagó, otra inversión da más. Si el banco paga el 5 %, invertir 100 € para cobrar 104 en un año no interesa.</p>,
            <div key="c">
              <p><strong>VAN = 0:</strong> se recupera lo invertido y se gana justo la tasa. Hacerla o no da igual.</p>
              <Note>Algunos apuntes ponen «se rechaza», porque no aporta valor. No se pierde dinero: solo no se gana nada extra.</Note>
            </div>,
          ],
        },
        {
          titulo: "Cuanto más alta la tasa, menor el VAN",
          eyebrow: "arrastra el punto",
          figura: (beat) => <TasaFigure beat={beat} />,
          textos: [
            <p key="a">Una máquina cuesta 10 000 € y da 4000 € al año durante cuatro años. Arrastra el punto: si el dinero se puede colocar mejor en otra parte, los cobros futuros valen menos hoy.</p>,
            <div key="b">
              <p>Hacia el 22 % el VAN cambia de signo. La misma máquina interesa con una tasa del 8 % y no interesa con una del 30 %.</p>
              <Note>Si hay que elegir una entre varias inversiones, se toma la de mayor VAN.</Note>
            </div>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula",
        lead: "Se conocen el desembolso A, los flujos de caja y la tasa i.",
        caption: "El exponente es el año en que llega el dinero. Un año sin flujo no aporta nada, pero cuenta.",
        steps: [
          { tex: String.raw`Q_t = \text{cobros}_t - \text{pagos}_t`, reason: "Calculamos el flujo de caja de cada año." },
          { tex: String.raw`VAN = -A + \dfrac{Q_1}{1 + i} + \dfrac{Q_2}{(1 + i)^2} + \cdots + \dfrac{Q_n}{(1 + i)^n}`, reason: "Actualizamos cada flujo con su año, los sumamos y restamos el desembolso." },
          { tex: String.raw`VAN > 0`, reason: "Miramos el signo: si es positivo, aceptamos la inversión." },
          { tex: String.raw`VAN_A > VAN_B`, reason: "Entre dos inversiones que interesan, elegimos la de mayor VAN." },
        ],
      }}
      reto={{
        titulo: "Reto: monta el VAN",
        lead: "Una inversión cuesta 100 y da 60 al cabo de un año, nada el segundo y 60 el tercero, en miles de euros. La tasa es del 10 %. ¿Interesa?",
        caption: "Pulsa el signo, los exponentes y la decisión para cambiarlos.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: montar el VAN de una inversión de 100 que da 60 el año 1 y 60 el año 3" interactive>
            <Linea y={98} xs={xs} />
            <T x={xs[0]!} y={80} size={20} bold color={CAL.bad}>paga 100</T>
            <Barra x={xs[1]!} y={96} h={44} w={50} color={CAL.ok} n="60" size={20} />
            <T x={xs[2]!} y={84} size={20} bold color={CAL.muted}>0</T>
            <Barra x={xs[3]!} y={96} h={44} w={50} color={CAL.ok} n="60" size={20} />
            <rect x={8} y={146} width={464} height={122} rx={10} fill="#fff" stroke="#cbd5e1" strokeWidth={1.4} />
            <T x={24} y={172} size={19} bold anchor="start" color={CAL.f}>VAN =</T>
            <Pulsador x={30} y={204} w={36} h={32} size={24} texto={state.resta ? "−" : "+"} label="Signo del desembolso" ok={result?.ok} onPress={() => pon({ resta: !state.resta })} />
            <T x={90} y={228} size={23} bold color={ink}>100</T>
            <T x={136} y={228} size={23} bold color={ink}>+</T>
            {termino(214, state.e1, "e1", 1)}
            <T x={292} y={228} size={23} bold color={ink}>+</T>
            {termino(374, state.e3, "e3", 3)}
            <R x={130} y={302} size={20} bold>La inversión</R>
            <Pulsador x={192} y={280} w={150} h={34} size={20} texto={state.d} label="Decisión" ok={result?.ok} onPress={() => pon({ d: siguiente(DECISION_8 as readonly string[], state.d) })} />
          </Hoja>
        ),
      }}
    />
  );
}
