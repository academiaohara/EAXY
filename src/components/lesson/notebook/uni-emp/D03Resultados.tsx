"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Hoja, Icono, Leccion, Pulsador, T, Tabla, esLista, levelEmpresa } from "./dibujo";
import { Barra } from "./tema4-piezas";
import { CAJA_3, INICIAL_3, OPERACIONES_3, RESULTADO_3, checkR3, renglones, siguiente, type R3 } from "./tema4";
import { D03_DOUBTS } from "./tema4-dudas";

/** Empresa; Tema 4; 3. La cuenta de resultados. */

type State = R3 & { checked: boolean };
const INITIAL: State = { ...INICIAL_3, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return esLista(s.r, OPERACIONES_3.length, RESULTADO_3) && esLista(s.c, OPERACIONES_3.length, CAJA_3) ? { r: s.r, c: s.c, checked: s.checked === true } : INITIAL;
};

const FILAS = [
  ["Vendes a 60 días", "ingreso", "—"],
  ["El cliente te paga", "—", "cobro"],
  ["Pagas la nómina del mes", "gasto", "pago"],
  ["Compras una máquina", "—", "pago"],
  ["La máquina se desgasta", "gasto", "—"],
];
const TONO: Record<string, { fill: string; color: string }> = {
  ingreso: { fill: CAL.okTint, color: CAL.ok },
  cobro: { fill: CAL.okTint, color: CAL.ok },
  gasto: { fill: CAL.badTint, color: CAL.bad },
  pago: { fill: CAL.badTint, color: CAL.bad },
};

function DevengoFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Operaciones que mueven el resultado, la caja o los dos">
      <Icono t="grafico" x={294} y={34} s={0.9} />
      <Icono t="billetes" x={404} y={34} s={0.9} />
      <Tabla
        x={16}
        y={64}
        rh={40}
        size={18}
        headSize={18}
        cols={[{ w: 222, head: "Qué pasa" }, { w: 112, head: "Resultado" }, { w: 112, head: "Caja" }]}
        filas={FILAS.slice(0, [2, 3, 5][Math.min(beat, 2)])}
        tono={(i, j) => (j === 0 ? undefined : TONO[FILAS[i]![j]!])}
      />
    </Hoja>
  );
}

function ExistenciasFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="25 lámparas compradas: 20 vendidas y 5 en el almacén">
      {Array.from({ length: 25 }, (_, k) => {
        const vendida = beat >= 1 && k < 20;
        return (
          <g key={k} opacity={vendida ? 0.28 : 1}>
            <Icono t="bombilla" x={36 + (k % 5) * 42} y={34 + Math.floor(k / 5) * 54} s={0.85} />
          </g>
        );
      })}
      <T x={124} y={300} size={18} bold>25 compradas a 90 €</T>
      <T x={352} y={44} size={19} color={CAL.muted}>compras</T>
      <T x={352} y={70} size={23} bold color={CAL.f}>2250 €</T>
      {beat >= 1 && (
        <>
          <rect x={14} y={226} width={214} height={52} rx={8} fill="none" stroke={CAL.ok} strokeWidth={2} strokeDasharray="6 5" />
          <T x={352} y={112} size={19} color={CAL.muted}>quedan en el almacén</T>
          <T x={352} y={138} size={23} bold color={CAL.ok}>− 450 €</T>
        </>
      )}
      {beat >= 2 && (
        <>
          <path d="M 270 156 H 434" stroke={CAL.axis} strokeWidth={1.8} />
          <T x={352} y={182} size={19} color={CAL.muted}>consumidas</T>
          <T x={352} y={208} size={23} bold color={CAL.bad}>1800 €</T>
          <T x={352} y={254} size={18} color={CAL.muted}>vendidas a 150 €: 3000 €</T>
          <T x={352} y={282} size={20} bold color={CAL.ok}>se ganan 1200 €</T>
        </>
      )}
    </Hoja>
  );
}

const CASCADA = [
  { n: "Ingresos", de: 0, a: 100, c: CAL.f },
  { n: "Gastos", de: 100, a: 40, c: CAL.bad },
  { n: "BAIT", de: 0, a: 40, c: CAL.ok },
  { n: "Intereses", de: 40, a: 32, c: CAL.bad },
  { n: "BAT", de: 0, a: 32, c: CAL.ok },
  { n: "Impuesto", de: 32, a: 24, c: CAL.bad },
  { n: "B. neto", de: 0, a: 24, c: CAL.ok },
];

function CascadaFigure({ beat }: { beat: number }) {
  const X = (k: number) => 42 + k * 66;
  const Y = (v: number) => 276 - v * 2.35;
  const hasta = [3, 5, 7][Math.min(beat, 2)]!;
  return (
    <Hoja label="Del ingreso al beneficio neto: ingresos 100, BAIT 40, BAT 32 y beneficio neto 24">
      <path d="M 10 276 H 470" stroke={CAL.axis} strokeWidth={1.8} />
      {CASCADA.slice(0, hasta).map((b, k) => {
        const arriba = Math.max(b.de, b.a);
        return (
          <g key={b.n}>
            {k > 0 && <path d={`M ${X(k - 1) + 25} ${Y(b.de || b.a)} H ${X(k) - 25}`} stroke={CAL.muted} strokeWidth={1.3} strokeDasharray="4 4" />}
            <Barra x={X(k)} y={Y(Math.min(b.de, b.a))} h={Y(0) - Y(Math.abs(b.a - b.de))} w={50} color={b.c} />
            <T x={X(k)} y={Y(arriba) - 8} size={19} bold color={b.c}>{b.de ? `−${b.de - b.a}` : b.a}</T>
            <T x={X(k)} y={298} size={17} bold={b.c === CAL.ok} color={b.c === CAL.ok ? CAL.ok : CAL.ink}>{b.n}</T>
          </g>
        );
      })}
    </Hoja>
  );
}

export default function D03Resultados() {
  const [state, setState] = useNotebookState("emp4-03", INITIAL, validate);
  const result = state.checked ? checkR3(state) : null;
  const cambia = (campo: "r" | "c", k: number) =>
    setState((s) => ({ ...s, [campo]: s[campo].map((v, i) => (i === k ? siguiente((campo === "r" ? RESULTADO_3 : CAJA_3) as readonly string[], v) : v)), checked: false }));
  return (
    <Leccion
      id="emp4-03"
      title="La cuenta de resultados"
      level={levelEmpresa(4)}
      dudas={D03_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Ganar no es cobrar",
          eyebrow: "ingreso y cobro; gasto y pago",
          figura: (beat) => <DevengoFigure beat={beat} />,
          textos: [
            <p key="a">Hay <strong>ingreso</strong> cuando se vende y <strong>cobro</strong> cuando entra el dinero. En una venta a 60 días, el ingreso es de hoy y el cobro llega dos meses después.</p>,
            <p key="b">Hay <strong>gasto</strong> cuando se consume algo y <strong>pago</strong> cuando sale el dinero. Pagar la nómina del mes que termina es las dos cosas a la vez. Lo preguntan en el examen.</p>,
            <div key="c">
              <p>Una máquina se paga al comprarla, pero se gasta poco a poco. La parte de cada año es la <strong>amortización</strong>: un gasto sin pago.</p>
              <Note>Por eso una empresa con beneficios puede quedarse sin dinero en la caja.</Note>
            </div>,
          ],
        },
        {
          titulo: "Las existencias cuentan",
          eyebrow: "comprar no es consumir",
          figura: (beat) => <ExistenciasFigure beat={beat} />,
          textos: [
            <p key="a">Una tienda compra 25 lámparas a 90 €. Son 2250 € de compras.</p>,
            <p key="b">Vende 20. Las otras 5 siguen en el almacén y valen 450 €: no se han consumido.</p>,
            <div key="c">
              <p>El coste de lo vendido es 1800 €, no 2250 €. En general, a las compras se les <strong>suman</strong> las existencias iniciales y se les <strong>restan</strong> las finales.</p>
              <Note tone="red">Si un enunciado da las existencias finales y no las iniciales, el beneficio no se puede calcular.</Note>
            </div>,
          ],
        },
        {
          titulo: "Del BAIT al beneficio neto",
          eyebrow: "quién cobra primero",
          figura: (beat) => <CascadaFigure beat={beat} />,
          textos: [
            <p key="a">Ingresos menos gastos de la actividad: es el <strong>BAIT</strong>, beneficio antes de intereses e impuestos. También se escribe BAII.</p>,
            <p key="b">Se pagan los <strong>intereses</strong> de las deudas y queda el <strong>BAT</strong>, beneficio antes de impuestos.</p>,
            <p key="c">Sobre el BAT se calcula el <strong>impuesto de sociedades</strong>, en general el 25 %. Lo que queda es el <strong>beneficio neto</strong>, que va a dividendos o a reservas.</p>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula",
        lead: "De una lista de saldos se saca el resultado del año.",
        caption: "La caja, las deudas, el capital y los equipos son del balance: no entran en esta cuenta.",
        steps: [
          { tex: renglones("ventas; compras; salarios; alquileres; amortización…"), reason: "Separamos los ingresos y los gastos del año, y apartamos lo que es del balance." },
          { tex: String.raw`\text{consumo} = \text{compras} + E_{\text{iniciales}} - E_{\text{finales}}`, reason: "Corregimos las compras con la variación de existencias." },
          { tex: String.raw`BAIT = \text{ingresos} - \text{consumo} - \text{otros gastos}`, reason: "Restamos los gastos de la actividad, sin los intereses." },
          { tex: String.raw`BAT = BAIT - \text{intereses}`, reason: "Quitamos lo que cobran los prestamistas." },
          { tex: String.raw`BN = BAT - t \cdot BAT`, reason: "Restamos el impuesto, con t el tipo impositivo. Si el BAT es negativo, no hay impuesto que pagar este año." },
        ],
      }}
      reto={{
        titulo: "Reto: ¿resultado o caja?",
        lead: "Marca qué provoca cada operación este año en el resultado y en la caja.",
        caption: "Pulsa cada ficha para cambiarla. «Nada» también puede ser la respuesta.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: cinco operaciones con su efecto en el resultado y en la caja" interactive>
            <T x={314} y={24} size={18} bold>Resultado</T>
            <T x={420} y={24} size={18} bold>Caja</T>
            {OPERACIONES_3.map((o, k) => {
              const y = 34 + k * 56;
              return (
                <g key={o.t}>
                  <rect x={8} y={y} width={464} height={48} rx={8} fill="#fff" stroke="#cbd5e1" strokeWidth={1.3} />
                  <T x={18} y={y + 30} size={17} anchor="start">{o.t}</T>
                  <Pulsador x={266} y={y + 7} w={96} h={34} size={18} texto={state.r[k]!} label={`${o.t}; resultado`} ok={result?.ok} onPress={() => cambia("r", k)} />
                  <Pulsador x={372} y={y + 7} w={92} h={34} size={18} texto={state.c[k]!} label={`${o.t}; caja`} ok={result?.ok} onPress={() => cambia("c", k)} />
                </g>
              );
            })}
          </Hoja>
        ),
      }}
    />
  );
}
