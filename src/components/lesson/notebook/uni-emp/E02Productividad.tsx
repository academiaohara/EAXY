"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { ArrastreY, ejes } from "../uni-calc/grafica";
import { enRango } from "../uni-alg/hojas";
import { CAL, Flecha, Hoja, Leccion, Tabla, levelEmpresa, n } from "./dibujo";
import { Barra, T } from "./tema5-piezas";
import { R2, checkR2 } from "./tema5";
import { E02_DOUBTS } from "./tema5-dudas";

/** Empresa; Tema 5; 2. Productividad. */

const r = String.raw;
type State = { v: number; checked: boolean };
const INITIAL: State = { v: R2.inicial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return enRango(s.v, R2.min, R2.max, R2.paso) ? { v: s.v, checked: s.checked === true } : INITIAL;
};

/** Pizzería: 600 € de pizzas con 400 € de factores. */
const FACTORES = [
  { v: 200, n: "personal: 200", color: CAL.f },
  { v: 120, n: "ingredientes: 120", color: CAL.p },
  { v: 80, n: "local y luz: 80", color: CAL.g },
];

function TotalFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="600 euros de producción con 400 euros de factores: 1,5 por cada euro">
      <path d="M 14 270 H 466" stroke={CAL.axis} strokeWidth={1.6} />
      <Barra x={20} base={270} w={150} u={0.36} size={17} trozos={FACTORES} />
      <T x={95} y={294} size={18} bold>factores: 400 €</T>
      <Barra x={196} base={270} w={110} u={0.36} size={18} trozos={[{ v: 600, n: "pizzas", color: CAL.ok }]} />
      <T x={251} y={294} size={18} bold color={CAL.ok}>600 €</T>
      {beat >= 1 && (
        <>
          <rect x={328} y={90} width={140} height={124} rx={10} fill={CAL.okTint} stroke={CAL.ok} strokeWidth={1.7} />
          <T x={398} y={120} size={19} bold>600</T>
          <path d="M 366 128 H 430" stroke={CAL.ink} strokeWidth={1.8} />
          <T x={398} y={148} size={19} bold>400</T>
          <T x={398} y={180} size={24} bold color={CAL.ok}>= 1,5</T>
          <T x={398} y={203} size={16} color={CAL.muted}>por cada euro</T>
        </>
      )}
    </Hoja>
  );
}

function ParcialFigure({ beat }: { beat: number }) {
  const filas = [
    ["Todos", "400 €", "1,5"],
    ["Personal", "200 €", "3"],
    ["Ingredientes", "120 €", "5"],
    ["Local y luz", "80 €", "7,5"],
  ];
  return (
    <Hoja label="Productividad total y productividades parciales de una pizzería">
      <T x={240} y={34} size={20} bold color={CAL.ok}>Producción: 600 € en los cuatro casos</T>
      <Tabla
        x={30}
        y={54}
        rh={42}
        size={19}
        headSize={17}
        cols={[{ w: 150, head: "Factor" }, { w: 120, head: "Coste" }, { w: 150, head: "Productividad" }]}
        filas={filas.slice(0, beat >= 1 ? 4 : 2)}
        tono={(i, j) => (j !== 2 ? undefined : i === 0 ? { fill: CAL.okTint, color: CAL.ok } : { fill: CAL.fTint, color: CAL.f })}
      />
      {beat >= 1 && <T x={240} y={294} size={18} color={CAL.muted}>una total y una parcial por cada factor</T>}
    </Hoja>
  );
}

function PreciosFigure({ beat }: { beat: number }) {
  const mes = (x: number, titulo: string, f: number, p: number, res: string, color: string, sub: string) => (
    <g>
      <T x={x + 65} y={24} size={18} bold>{titulo}</T>
      <Barra x={x} base={226} w={60} u={0.18} size={17} trozos={[{ v: f, n: String(f), color: CAL.bad }]} />
      <Barra x={x + 70} base={226} w={60} u={0.18} size={17} trozos={[{ v: p, n: String(p), color: CAL.ok }]} />
      <T x={x + 65} y={254} size={21} bold color={color}>{res}</T>
      <T x={x + 65} y={280} size={16} color={CAL.muted}>{sub}</T>
    </g>
  );
  return (
    <Hoja label="El segundo mes se produce el doble con el doble de factores, a precios constantes y a precios del mes">
      <path d="M 10 226 H 470" stroke={CAL.axis} strokeWidth={1.6} />
      {mes(12, "Mes 1", 400, 500, "1,25", CAL.ink, "partida")}
      {beat >= 1 && mes(174, "Mes 2", 800, 1000, "1,25", CAL.ok, "precios del mes 1")}
      {beat >= 2 && mes(336, "Mes 2", 1000, 1000, "1", CAL.bad, "precios del mes 2")}
      <rect x={128} y={296} width={14} height={14} fill={CAL.badTint} stroke={CAL.bad} strokeWidth={1.5} />
      <T x={148} y={309} size={16} anchor="start">factores (€)</T>
      <rect x={252} y={296} width={14} height={14} fill={CAL.okTint} stroke={CAL.ok} strokeWidth={1.5} />
      <T x={272} y={309} size={16} anchor="start">producción (€)</T>
    </Hoja>
  );
}

const e = ejes({ xMin: 0, xMax: 10, yMin: 0, yMax: 1200 }, { left: 58, right: 466, top: 34, bottom: 274 });

export default function E02Productividad() {
  const [state, setState] = useNotebookState("emp5-02", INITIAL, validate);
  const result = state.checked ? checkR2(state.v) : null;
  const c = result?.ok ? CAL.ok : CAL.p;
  const u = 0.2;
  return (
    <Leccion
      id="emp5-02"
      title="Productividad"
      level={levelEmpresa(5)}
      dudas={E02_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Cuánto sale de cada euro que entra",
          eyebrow: "productividad total",
          figura: (beat) => <TotalFigure beat={beat} />,
          textos: [
            <p key="a">Una pizzería gasta 400 € en un día entre personal, ingredientes, local y luz, y produce pizzas por valor de 600 €.</p>,
            <div key="b">
              <p>La <strong>productividad total</strong> divide lo producido entre <strong>todos</strong> los factores: 1,5 € de pizza por cada euro gastado.</p>
              <Note>Producir más no es ser más productivo: hay que mirar también lo que se ha gastado.</Note>
            </div>,
          ],
        },
        {
          titulo: "Total y parcial",
          eyebrow: "todos los factores o solo uno",
          figura: (beat) => <ParcialFigure beat={beat} />,
          textos: [
            <p key="a">La <strong>productividad parcial</strong> divide la misma producción entre <strong>un solo factor</strong>. La más usada es la de la mano de obra.</p>,
            <div key="b">
              <p>Sirve para localizar el problema: si la total baja, las parciales dicen qué factor la arrastra.</p>
              <Note tone="red">Las parciales no se suman para obtener la total: 3 + 5 + 7,5 no es 1,5.</Note>
            </div>,
          ],
        },
        {
          titulo: "Comparar dos periodos",
          eyebrow: "cuidado con los precios",
          figura: (beat) => <PreciosFigure beat={beat} />,
          textos: [
            <p key="a">Una alfarería produce 500 € de jarrones con 400 € de factores. Su productividad es 1,25.</p>,
            <p key="b">El segundo mes fabrica el doble con el doble de horas y de arcilla. Con los <strong>precios del primer mes</strong>, constantes, la productividad <strong>no cambia</strong>.</p>,
            <div key="c">
              <p>Pero han subido los salarios y la arcilla. Con los <strong>precios de cada mes</strong>, corrientes, <strong>baja</strong> a 1.</p>
              <Note tone="red">Sale en el examen. Lee qué precios se piden. Si la tabla da un precio por mes y no dice nada más, se usa el de cada mes.</Note>
            </div>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula la productividad",
        lead: "Todo en euros: cada cantidad se multiplica por su precio o su coste. Después se divide.",
        caption: "La tasa dice cuánto ha mejorado o empeorado.",
        steps: [
          { tex: r`\text{producción} = p \cdot Q`, reason: "Ponemos valor a lo producido: unidades por su precio." },
          { tex: r`P_T = \dfrac{\text{producción}}{\text{suma de los factores}}`, reason: "Sumamos el coste de todos los factores y dividimos." },
          { tex: r`P_{MO} = \dfrac{\text{producción}}{\text{mano de obra}}`, reason: "Para una parcial, abajo va un solo factor." },
          { tex: r`\text{variación} = \left(\dfrac{P_1}{P_0} - 1\right) \cdot 100`, reason: "Comparamos dos periodos: el cociente es el índice. Si la variación es negativa, ha empeorado." },
        ],
      }}
      reto={{
        titulo: "Reto: un 20 % más productiva",
        lead: "En enero, una pizzería produce 600 € con 400 € de factores. En febrero gasta 500 €. ¿Cuánto tiene que producir para que su productividad sea un 20 % mayor?",
        caption: "Arrastra el borde de la barra de febrero.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: barras de factores y producción de enero y febrero" interactive>
            {[300, 600, 900, 1200].map((v) => (
              <g key={v}>
                <path d={`M 58 ${e.Y(v)} H 466`} stroke={CAL.grid} strokeWidth={1} />
                <T x={52} y={e.Y(v) + 5} size={16} anchor="end" color={CAL.muted}>{v}</T>
              </g>
            ))}
            <Flecha x1={58} y1={274} x2={58} y2={14} width={1.6} />
            <T x={68} y={26} size={17} bold anchor="start">€</T>
            <path d="M 58 274 H 466" stroke={CAL.axis} strokeWidth={1.6} />
            <Barra x={80} base={274} w={72} u={u} trozos={[{ v: 400, n: "400", color: CAL.bad }]} />
            <Barra x={160} base={274} w={72} u={u} trozos={[{ v: 600, n: "600", color: CAL.ok }]} />
            <Barra x={280} base={274} w={72} u={u} trozos={[{ v: 500, n: "500", color: CAL.bad }]} />
            <Barra x={360} base={274} w={72} u={u} trozos={[{ v: state.v, n: n(state.v), color: c }]} />
            <T x={156} y={296} size={18} bold>enero</T>
            <T x={356} y={296} size={18} bold>febrero</T>
            <T x={280} y={24} size={16} color={CAL.muted}>naranja: factores; al lado, producción</T>
            <ArrastreY e={e} x={(396 - 58) / 40.8} y={state.v} min={R2.min} max={R2.max} paso={R2.paso} color={c} label={`Producción de febrero: ${state.v} €`} onChange={(v) => setState({ v, checked: false })} />
          </Hoja>
        ),
      }}
    />
  );
}
