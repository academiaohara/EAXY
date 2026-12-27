"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, Tx, enRango } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { BotonSvg, CAL, n } from "../uni-calc/dibujo";
import { b, Bloques, Diagrama, kden, paralelo } from "./bloques";
import { LEVEL, R3, checkR3 } from "./tema7";
import { G03_DOUBTS } from "./tema7-dudas";

/** Estadística; Tema 7; 3. Sistemas en paralelo y redundancia. */

const r = String.raw;
type State = { n: number; checked: boolean };
const INITIAL: State = { n: R3.inicial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return enRango(s.n, R3.min, R3.max, 1) ? { n: s.n, checked: s.checked === true } : INITIAL;
};

const TRES = paralelo(b("A"), b("B"), b("C"));
const DOS_DE_TRES = kden(2, b("A"), b("B"), b("C"));
const VALORES = paralelo(b("A", "A", "0,8"), b("B", "B", "0,8"), b("C", "C", "0,8"));

function VidaBarra({ x, y, w, color, texto }: { x: number; y: number; w: number; color: string; texto: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={26} rx={5} fill={color} />
      <Tx x={x + w / 2} y={y + 19} size={16} bold anchor="middle" color="#ffffff">{texto}</Tx>
    </g>
  );
}

function RedundanciaFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Vida del sistema con redundancia activa y con redundancia pasiva">
      <Tx x={30} y={40} size={19} bold anchor="start" color={CAL.ink}>activa: los dos encendidos</Tx>
      <VidaBarra x={30} y={54} w={150} color={CAL.f} texto="vida T_1" />
      <VidaBarra x={30} y={88} w={220} color={CAL.g} texto="vida T_2" />
      <path d="M 250 48 V 124" stroke={CAL.bad} strokeWidth={2.4} strokeDasharray="6 5" />
      <Tx x={260} y={106} size={18} bold anchor="start" color={CAL.bad}>máx(T_1; T_2)</Tx>
      {beat >= 1 && (
        <g>
          <Tx x={30} y={185} size={19} bold anchor="start" color={CAL.ink}>pasiva: el 2 espera apagado</Tx>
          <VidaBarra x={30} y={202} w={150} color={CAL.f} texto="vida T_1" />
          <VidaBarra x={180} y={202} w={220} color={CAL.g} texto="vida T_2" />
          <path d="M 400 196 V 238" stroke={CAL.bad} strokeWidth={2.4} strokeDasharray="6 5" />
          <Tx x={400} y={264} size={18} bold anchor="end" color={CAL.bad}>T_1 + T_2</Tx>
        </g>
      )}
    </Hoja>
  );
}

export default function G03Paralelo() {
  const [state, setState] = useNotebookState("est7-03", INITIAL, validate);
  const result = state.checked ? checkR3(state.n) : null;
  const R = 1 - (1 - R3.r) ** state.n;
  const poner = (k: number) => setState({ n: Math.min(R3.max, Math.max(R3.min, k)), checked: false });
  const grupo = paralelo(...Array.from({ length: state.n }, (_, i) => b(String(i + 1), String(i + 1), "0,6")));
  return (
    <Leccion
      id="est7-03"
      title="Sistemas en paralelo"
      level={LEVEL}
      dudas={G03_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Basta con uno",
          eyebrow: "varios caminos",
          figura: (beat) => <Diagrama label="Componentes en paralelo: queda camino mientras funcione alguno" sistema={beat >= 2 ? DOS_DE_TRES : TRES} caidos={beat >= 1 ? ["A", "B"] : []} bw={90} estado />,
          textos: [
            <p key="a">Un sistema está en <strong>paralelo</strong> si funciona cuando funciona al menos uno. Cada componente es un camino distinto.</p>,
            <p key="b">Aunque fallen dos, la señal pasa por el tercero. Solo cae si fallan todos.</p>,
            <Fragment key="c">
              <p>Si el sistema necesita k de los n, ya no vale: con dos averiados, «2 de 3» cae.</p>
              <Formula tex={r`R = \sum_{i=k}^{n} \binom{n}{i} p^i (1-p)^{n-i}`} />
              <p>Sirve con componentes iguales, de fiabilidad p.</p>
            </Fragment>,
          ],
        },
        {
          titulo: "Uno menos que fallen todos",
          eyebrow: "fiabilidad en paralelo",
          figura: (beat) => (
            <Diagrama label="Tres bloques de fiabilidad 0,8 en paralelo" sistema={VALORES} bw={90} cy={125}>
              {beat >= 0 && <Tx x={240} y={250} size={21} bold anchor="middle" color={CAL.bad}>fallan los tres: 0,2³ = 0,008</Tx>}
              {beat >= 1 && <Tx x={240} y={286} size={21} bold anchor="middle" color={CAL.ok}>funciona: 1 − 0,008 = 0,992</Tx>}
            </Diagrama>
          ),
          textos: [
            <Fragment key="a">
              <p>Lo fácil es calcular que <strong>fallen todos</strong>: se multiplican las probabilidades de fallo.</p>
              <Formula tex={r`P(\bar S) = (1-R_1)(1-R_2) \cdots (1-R_n)`} />
            </Fragment>,
            <Fragment key="b">
              <p>La fiabilidad es el complementario. Sale mayor que la de cualquiera de ellos.</p>
              <Formula tex={r`R_P = 1 - \prod (1 - R_i)`} />
            </Fragment>,
          ],
        },
        {
          titulo: "Redundancia activa o pasiva",
          eyebrow: "copias de reserva",
          figura: (beat) => <RedundanciaFigure beat={beat} />,
          textos: [
            <Fragment key="a">
              <p>En la redundancia <strong>activa</strong> todas las copias trabajan a la vez. El sistema dura lo que la última en caer. Es el paralelo de la fórmula.</p>
            </Fragment>,
            <Fragment key="b">
              <p>En la <strong>pasiva</strong> la reserva arranca cuando falla la otra. Las vidas se suman.</p>
              <Note>Con las mismas piezas y un cambio que no falla, la pasiva da mayor fiabilidad que la activa.</Note>
            </Fragment>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula",
        lead: "Basta que funcione un componente. Se pide la fiabilidad o cuántas copias hacen falta.",
        caption: "Al despejar n, redondea hacia arriba.",
        steps: [
          { tex: r`R_P = 1 - \prod (1 - R_i)`, reason: "Uno menos la probabilidad de que fallen todos." },
          { tex: r`R_P = 1 - (1 - R)^n`, reason: "Con n copias iguales." },
          { tex: r`(1 - R)^n \le 1 - R_0`, reason: "Para llegar al menos a una fiabilidad pedida." },
          { tex: r`n \ge \dfrac{\ln (1 - R_0)}{\ln (1 - R)}`, reason: "Se toman logaritmos. El de abajo es negativo y cambia el sentido." },
        ],
      }}
      reto={{
        titulo: "Reto: las copias justas",
        lead: "Cada bomba tiene fiabilidad 0,6. Pon en paralelo las mínimas para que el grupo llegue a 0,97.",
        caption: "Añade o quita copias.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: añadir copias en paralelo hasta 0,97" interactive>
            <Bloques sistema={grupo} bw={90} bh={38} cx={170} cy={140} />
            <Tx x={362} y={110} size={18} anchor="middle" color={CAL.muted}>se pide R ≥ 0,97</Tx>
            <Tx x={362} y={144} size={22} bold anchor="middle" color={R >= R3.minimo ? CAL.ok : CAL.bad}>{`R ≈ ${n(R, 4)}`}</Tx>
            <BotonSvg x={300} y={170} w={130} h={42} label="Añadir una copia" text="+ añadir" onPress={() => poner(state.n + 1)} disabled={state.n >= R3.max} />
            <BotonSvg x={300} y={220} w={130} h={42} label="Quitar una copia" text="− quitar" onPress={() => poner(state.n - 1)} disabled={state.n <= R3.min} />
          </Hoja>
        ),
      }}
    />
  );
}
