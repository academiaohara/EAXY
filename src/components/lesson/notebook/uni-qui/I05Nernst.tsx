"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { BotonSvg, CAL, n } from "../uni-calc/dibujo";
import { FlechaPx, Lienzo, T } from "../uni-myt/dibujo";
import { PilaSvg } from "./pila";
import { LEVEL, R5, checkR5, eNiCo, nernst } from "./tema9";
import { I05_DOUBTS } from "./tema9-dudas";

/** Química; Tema 9; 5. Ecuación de Nernst. */

type State = { ni: number; co: number; checked: boolean };
const INITIAL: State = { ni: 0, co: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { ni: enRango(s.ni, R5.min, R5.max) ? s.ni : 0, co: enRango(s.co, R5.min, R5.max) ? s.co : 0, checked: s.checked === true };
};
const CONC = ["0,001", "0,01", "0,1", "1"];
const conc = (k: number) => CONC[k - R5.min]!;
const NI = { metal: "Ni", color: "#94a3b8" };
const CO = { metal: "Co", color: "#818cf8" };

function QFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Pila de cinc y cobre: con menos iones de cobre el voltímetro marca menos">
      <PilaSvg
        izq={{ metal: "Zn", color: "#a1a1aa", especies: "Zn²⁺ 1 M" }}
        der={{ metal: "Cu", color: "#d97706", especies: beat >= 1 ? "Cu²⁺ 0,001 M" : "Cu²⁺ 1 M" }}
        flujo={1}
        voltios={beat >= 1 ? "1,01 V" : "1,10 V"}
      />
    </Lienzo>
  );
}

function InvierteFigure({ beat }: { beat: number }) {
  const inv = beat >= 1;
  return (
    <Lienzo label="Pila de níquel y cobalto: al diluir el níquel los electrones cambian de sentido">
      <PilaSvg
        izq={{ ...NI, especies: inv ? "Ni²⁺ 0,001 M" : "Ni²⁺ 1 M" }}
        der={{ ...CO, especies: inv ? "Co²⁺ 0,5 M" : "Co²⁺ 1 M" }}
        flujo={inv ? 1 : -1}
        voltios={inv ? "0,03 V" : "0,05 V"}
      />
    </Lienzo>
  );
}

const yph = (e: number) => 280 - (e - 1) * 600;
function PhFigure({ beat }: { beat: number }) {
  const x = (ph: number) => 70 + ph * 95;
  const e = (ph: number) => 1.33 - 0.0592 * ph;
  return (
    <Lienzo label="El potencial baja en línea recta al subir el pH">
      <path d="M 70 20 V 280 H 460" fill="none" stroke={CAL.axis} strokeWidth={1.8} />
      <T x={40} y={30} size={17}>E (V)</T>
      <T x={452} y={308} size={17} anchor="end">pH</T>
      {[0, 1, 2, 3].map((v) => (
        <T key={v} x={x(v)} y={300} size={15} color={CAL.muted}>{v}</T>
      ))}
      {["1,1", "1,2", "1,3"].map((t, k) => (
        <T key={t} x={58} y={yph(1.1 + k / 10) + 5} size={15} anchor="end" color={CAL.muted}>{t}</T>
      ))}
      <path d={`M ${x(0)} ${yph(e(0))} L ${x(4)} ${yph(e(4))}`} stroke={CAL.f} strokeWidth={3} />
      {beat >= 1 && (
        <g>
          <path d={`M ${x(0)} ${yph(1.2)} H ${x(0.13 / 0.0592)} V 280`} fill="none" stroke={CAL.p} strokeWidth={2.2} strokeDasharray="6 5" />
          <circle cx={x(0.13 / 0.0592)} cy={yph(1.2)} r={7} fill={CAL.p} />
          <T x={x(0.13 / 0.0592) + 14} y={yph(1.2) - 10} size={18} bold anchor="start" color={CAL.p}>E = 1,2 V da pH ≈ 2,2</T>
        </g>
      )}
    </Lienzo>
  );
}

export default function I05Nernst() {
  const [state, setState] = useNotebookState("qca9-05", INITIAL, validate);
  const result = state.checked ? checkR5(state.ni, state.co) : null;
  const e = eNiCo(state.ni, state.co);
  const eNi = nernst(R5.eNi, 2, 10 ** -state.ni);
  const eCo = nernst(R5.eCo, 2, 10 ** -state.co);
  const pon = (campo: "ni" | "co", v: number) => setState({ ...state, [campo]: v, checked: false });
  const botones = (campo: "ni" | "co", x: number, ion: string) => (
    <g>
      <BotonSvg x={x - 74} y={262} w={34} h={32} text="−" label={`Menos ${ion}`} disabled={state[campo] <= R5.min} onPress={() => pon(campo, state[campo] - 1)} />
      <T x={x} y={284} size={18} bold color={CAL.p}>{conc(state[campo])} M</T>
      <BotonSvg x={x + 40} y={262} w={34} h={32} text="+" label={`Más ${ion}`} disabled={state[campo] >= R5.max} onPress={() => pon(campo, state[campo] + 1)} />
      <T x={x} y={312} size={16}>{ion}</T>
    </g>
  );
  const Y = (v: number) => 40 + (-0.2 - v) * 1000;
  return (
    <Leccion
      id="qca9-05"
      title="Ecuación de Nernst"
      level={LEVEL}
      dudas={I05_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Fuera de las condiciones estándar",
          eyebrow: "concentraciones",
          textos: [
            <Fragment key="a">
              <p>E° vale con todo a 1 M y 1 atm. Con otras cantidades se corrige con Q, productos entre reactivos.</p>
              <Formula tex={String.raw`E = E^\circ - \dfrac{0{,}0592}{n}\log Q`} />
            </Fragment>,
            <p key="b">Aquí falta reactivo (Cu<sup>2+</sup>): Q sube y el voltaje baja.</p>,
          ],
          figura: (beat) => <QFigure beat={beat} />,
        },
        {
          titulo: "Cuando la pila se invierte",
          eyebrow: "potenciales muy juntos",
          textos: [
            <p key="a">En condiciones estándar el Ni es el cátodo (−0,23 V frente a −0,28 V).</p>,
            <Fragment key="b">
              <p>Con muy poco Ni<sup>2+</sup> su potencial cae a −0,32 V y queda por debajo: los electrones cambian de sentido.</p>
              <Note tone="red">Calcula E de cada electrodo; el mayor es el cátodo.</Note>
            </Fragment>,
          ],
          figura: (beat) => <InvierteFigure beat={beat} />,
        },
        {
          titulo: "Despejar una concentración o el pH",
          eyebrow: "al revés",
          textos: [
            <p key="a">Si en la reacción hay H<sup>+</sup>, E depende del pH.</p>,
            <p key="b">Dado el E que se quiere, se despeja el logaritmo y de él la concentración.</p>,
          ],
          figura: (beat) => <PhFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: Nernst",
        lead: "Se conocen E° y las concentraciones; se pide E, el sentido o una incógnita.",
        caption: "Sólidos y agua no entran en Q; los gases entran en atm.",
        steps: [
          { tex: String.raw`Q = \dfrac{[C]^c\,[D]^d}{[A]^a\,[B]^b}`, reason: "De la global ajustada (que da también n): cada concentración, a su coeficiente." },
          { tex: String.raw`E = E^\circ - \dfrac{RT}{nF}\ln Q`, reason: "A 298 K queda 0,0592 entre n por el logaritmo decimal." },
          { tex: String.raw`E \lt 0 \Rightarrow \text{se invierte}`, reason: "Se intercambian ánodo y cátodo." },
          { tex: String.raw`\log Q = \dfrac{n\,(E^\circ - E)}{0{,}0592}`, reason: "Para despejar una concentración o el pH." },
        ],
      }}
      reto={{
        titulo: "Reto: invierte la pila",
        lead: "Ahora el níquel es el cátodo. Cambia las concentraciones hasta que los electrones vayan al revés.",
        caption: "E° del Ni: −0,23 V; E° del Co: −0,28 V.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Lienzo label="Reto: cambiar concentraciones hasta invertir la pila" interactive>
            {[
              { x: 120, v: eNi, nombre: "Ni", color: "#64748b" },
              { x: 360, v: eCo, nombre: "Co", color: "#6366f1" },
            ].map((b) => (
              <g key={b.nombre}>
                <path d={`M ${b.x - 70} ${Y(b.v)} H ${b.x + 70}`} stroke={b.color} strokeWidth={6} />
                <T x={b.x} y={Y(b.v) - 10} size={18} bold color={b.color}>E({b.nombre}) = {n(b.v, 3)} V</T>
              </g>
            ))}
            <T x={240} y={230} size={19} bold color={e < 0 ? CAL.ok : CAL.ink}>{e > 0 ? "electrones: del Co al Ni" : "electrones: del Ni al Co"}</T>
            {e > 0 ? <FlechaPx x1={330} y1={248} x2={150} y2={248} color={CAL.p} width={3} /> : <FlechaPx x1={150} y1={248} x2={330} y2={248} color={CAL.p} width={3} />}
            {botones("ni", 120, "Ni²⁺")}
            {botones("co", 360, "Co²⁺")}
          </Lienzo>
        ),
      }}
    />
  );
}
