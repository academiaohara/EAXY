"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Flecha, Hoja, Leccion, Ordenar, T, levelEmpresa } from "./dibujo";
import { Barra, Linea, R } from "./tema4-piezas";
import { COBROS_7, INICIAL_7, checkR7, rotulo7 } from "./tema4";
import { D07_DOUBTS } from "./tema4-dudas";

/** Empresa; Tema 4; 7. El valor del dinero en el tiempo. */

type State = { orden: number[]; checked: boolean };
const INITIAL: State = { orden: INICIAL_7, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return Array.isArray(s.orden) && [...s.orden].sort().join() === INICIAL_7.join() ? { orden: s.orden, checked: s.checked === true } : INITIAL;
};

const XS = [66, 180, 294, 408];

function CapitalizarFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="1000 € al 10 % se convierten en 1100, 1210 y 1331 € en tres años">
      <Linea y={270} xs={XS} />
      {[1000, 1100, 1210, 1331].slice(0, beat >= 1 ? 4 : 2).map((v, k) => (
        <g key={v}>
          <rect x={XS[k]! - 32} y={270 - 140} width={64} height={140} fill={CAL.fTint} stroke={CAL.f} strokeWidth={1.7} />
          {k > 0 && <rect x={XS[k]! - 32} y={130 - (v - 1000) * 0.2} width={64} height={(v - 1000) * 0.2} fill={CAL.okTint} stroke={CAL.ok} strokeWidth={1.7} />}
          <T x={XS[k]!} y={130 - (v - 1000) * 0.2 - 9} size={20} bold color={k ? CAL.ok : CAL.f}>{`${v} €`}</T>
          {k > 0 && (
            <>
              <Flecha x1={XS[k - 1]! + 38} y1={200} x2={XS[k]! - 38} y2={200} color={CAL.ok} />
              <T x={(XS[k - 1]! + XS[k]!) / 2} y={190} size={18} bold color={CAL.ok}>× 1,1</T>
            </>
          )}
        </g>
      ))}
    </Hoja>
  );
}

function DescontarFigure({ beat }: { beat: number }) {
  const hoy = [1000, 909, 826, 751];
  return (
    <Hoja label="1000 € valen hoy menos cuanto más tarden en llegar: 909, 826 y 751 €">
      <Linea y={270} xs={XS} rotulos={["hoy", "en 1 año", "en 2 años", "en 3 años"]} />
      {hoy.slice(0, beat >= 1 ? 4 : 2).map((v, k) => (
        <g key={v}>
          <Barra x={XS[k]!} y={270} h={180} w={64} color={CAL.muted} hueca />
          <Barra x={XS[k]!} y={270} h={v * 0.18} w={64} color={CAL.f} />
          <T x={XS[k]!} y={80} size={18} color={CAL.muted}>1000 €</T>
          <T x={XS[k]!} y={196} size={18} bold color={CAL.f}>{`${v} €`}</T>
        </g>
      ))}
      <T x={240} y={42} size={20} bold color={CAL.f}>Lo que valen hoy, con una tasa del 10 %</T>
    </Hoja>
  );
}

function FlujosFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Una inversión: desembolso inicial hoy y un flujo de caja al final de cada año">
      <Linea y={186} xs={XS} />
      <Barra x={XS[0]!} y={214} h={-66} w={62} color={CAL.bad} />
      <T x={XS[0]!} y={253} size={21} bold color={CAL.bad}>−A</T>
      <T x={XS[0]!} y={304} size={17}>desembolso</T>
      {beat >= 1 && XS.slice(1).map((x, k) => (
        <g key={x}>
          <Barra x={x} y={184} h={[62, 78, 94][k]!} w={62} color={CAL.ok} />
          <R x={x} y={184 - [62, 78, 94][k]! / 2 + 7} size={21} bold color={CAL.ok}>{`Q_${k + 1}`}</R>
        </g>
      ))}
      {beat >= 1 && <T x={294} y={40} size={19} bold color={CAL.ok}>flujo = cobros − pagos</T>}
      {beat >= 2 && (
        <>
          <T x={294} y={254} size={18}>horizonte: 3 años</T>
          <Flecha x1={150} y1={232} x2={438} y2={232} doble color={CAL.muted} />
          <T x={294} y={286} size={18}>tasa i: lo que se deja de ganar</T>
        </>
      )}
    </Hoja>
  );
}

export default function D07Tiempo() {
  const [state, setState] = useNotebookState("emp4-07", INITIAL, validate);
  const result = state.checked ? checkR7(state.orden) : null;
  return (
    <Leccion
      id="emp4-07"
      title="El valor del dinero en el tiempo"
      level={levelEmpresa(4)}
      dudas={D07_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Capitalizar: de hoy al futuro",
          eyebrow: "interés sobre interés",
          figura: (beat) => <CapitalizarFigure beat={beat} />,
          textos: [
            <p key="a">Mejor 1000 € hoy que dentro de un año: hoy se pueden invertir. Al 10 %, en un año son 1100 €.</p>,
            <div key="b">
              <p>El segundo año también rinden los intereses del primero: 1210 €, no 1200. Llevar una cantidad al futuro es <strong>capitalizar</strong>.</p>
              <Note>Cada año se multiplica por 1 + i.</Note>
            </div>,
          ],
        },
        {
          titulo: "Descontar: del futuro a hoy",
          eyebrow: "el mismo camino, al revés",
          figura: (beat) => <DescontarFigure beat={beat} />,
          textos: [
            <p key="a">Te prometen 1000 € para dentro de un año. Con 909 € de hoy, invertidos al 10 %, tendrías lo mismo: ese es su valor actual.</p>,
            <p key="b">Llevar una cantidad futura a hoy es <strong>descontar</strong> o actualizar. Cada año de espera divide entre 1 + i. Cuanto más tarda el dinero, menos vale hoy.</p>,
          ],
        },
        {
          titulo: "Los datos de una inversión",
          eyebrow: "flujos de caja en una línea de tiempo",
          figura: (beat) => <FlujosFigure beat={beat} />,
          textos: [
            <p key="a">El <strong>desembolso inicial</strong> (A) es lo que se paga al principio para poner en marcha la inversión.</p>,
            <p key="b">El <strong>flujo de caja</strong> de cada año (Q) son los cobros menos los pagos de ese año. Cuenta el dinero que se mueve, no los ingresos y gastos.</p>,
            <p key="c">El <strong>horizonte temporal</strong> es el número de años que dura. La <strong>tasa de descuento</strong> (i) es lo que daría ese dinero en otra parte, o lo que cuesta conseguirlo.</p>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula",
        lead: "Para sumar o comparar cantidades de años distintos, primero se llevan todas al mismo momento.",
        caption: "i va en tanto por uno, y n cuenta los años que separan las dos fechas.",
        steps: [
          { tex: String.raw`Q_t = \text{cobros}_t - \text{pagos}_t`, reason: "Calculamos el flujo de caja de cada año." },
          { tex: String.raw`C_n = C_0 \cdot (1 + i)^n`, reason: "Capitalizamos: multiplicamos una vez por cada año." },
          { tex: String.raw`C_0 = \dfrac{C_n}{(1 + i)^n}`, reason: "Descontamos: dividimos una vez por cada año." },
        ],
      }}
      reto={{
        titulo: "Reto: ¿qué cobro vale más?",
        lead: "Te ofrecen cinco cobros. Con una tasa del 10 %, ordénalos de mayor a menor valor de hoy.",
        caption: "Pulsa las flechas para intercambiar dos filas. Descuenta: entre 1,1 por cada año.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: ordenar cinco cobros por su valor actual" interactive>
            <Ordenar filas={COBROS_7.map(rotulo7)} orden={state.orden} ok={result?.ok} onCambia={(orden) => setState({ orden, checked: false })} />
          </Hoja>
        ),
      }}
    />
  );
}
