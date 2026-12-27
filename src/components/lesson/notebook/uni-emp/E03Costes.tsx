"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { enRango } from "../uni-alg/hojas";
import { ArrastreY, ejes } from "../uni-calc/grafica";
import { CAL, Hoja, Icono, Leccion, Tabla, levelEmpresa, tinte } from "./dibujo";
import { Barra, Cuadrante, Eti, Grafico, Linea, T } from "./tema5-piezas";
import { INICIAL_3, R3, checkR3, type S3 } from "./tema5";
import { E03_DOUBTS } from "./tema5-dudas";

/** Empresa; Tema 5; 3. Los costes: fijos y variables; total, medio y marginal. */

const r = String.raw;
type State = S3 & { checked: boolean };
const INITIAL: State = { ...INICIAL_3, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return enRango(s.a, 0, R3.max, R3.paso) && enRango(s.b, 0, R3.max, R3.paso) ? { a: s.a, b: s.b, checked: s.checked === true } : INITIAL;
};

const izq = ejes({ xMin: 0, xMax: 10, yMin: 0, yMax: 10 }, { left: 24, right: 206, top: 60, bottom: 176 });
const der = ejes({ xMin: 0, xMax: 10, yMin: 0, yMax: 10 }, { left: 268, right: 450, top: 60, bottom: 176 });

function FijosFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="El coste fijo no cambia con la cantidad; el variable crece con ella">
      <T x={124} y={24} size={20} bold color={CAL.g}>Fijo: el alquiler</T>
      <Cuadrante e={izq}>{(e) => <Linea e={e} a={6} b={0} color={CAL.g} width={4} />}</Cuadrante>
      {beat >= 1 && (
        <>
          <T x={366} y={24} size={20} bold color={CAL.p}>Variable: la harina</T>
          <Cuadrante e={der}>{(e) => <Linea e={e} a={0} b={0.9} color={CAL.p} width={4} />}</Cuadrante>
        </>
      )}
      {beat >= 2 && (
        <>
          <path d="M 14 212 H 466" stroke={CAL.cardBorder} strokeWidth={1.5} />
          <Icono t="maquina" x={44} y={260} />
          <T x={84} y={248} size={19} bold anchor="start" color={CAL.f}>Directo</T>
          <T x={84} y={270} size={16} anchor="start">se asigna a un producto:</T>
          <T x={84} y={290} size={16} anchor="start">harina, panadero</T>
          <Icono t="oficina" x={278} y={260} />
          <T x={312} y={248} size={19} bold anchor="start" color={CAL.muted}>Indirecto</T>
          <T x={312} y={270} size={16} anchor="start">es de toda la empresa:</T>
          <T x={312} y={290} size={16} anchor="start">oficina, limpieza</T>
        </>
      )}
    </Hoja>
  );
}

/** Pan: 1200 € fijos y 1 € de harina por hogaza. */
const TIRADAS = [200, 400, 800, 1200];
function MedioFigure({ beat }: { beat: number }) {
  if (beat === 0)
    return (
      <Grafico label="Coste total: arranca en el coste fijo y crece con el variable" vista={{ xMin: 0, xMax: 1200, yMin: 0, yMax: 2700 }} ym={[{ v: 1200, label: "C_F" }]}>
        {(e) => (
          <>
            <Linea e={e} a={1200} b={0} color={CAL.g} dashed />
            <Linea e={e} a={1200} b={1} color={CAL.bad} width={3.6} />
            <path d={`M ${e.X(1000)} ${e.Y(1200)} V ${e.Y(2200)}`} stroke={CAL.p} strokeWidth={2} strokeDasharray="5 4" />
            <Eti x={e.X(975)} y={e.Y(1560)} color={CAL.p} anchor="end">c_v · Q</Eti>
            <Eti x={e.X(500)} y={e.Y(600)} color={CAL.g}>coste fijo</Eti>
            <Eti x={e.X(560)} y={e.Y(2230)} color={CAL.bad} size={20}>C_T = C_F + c_v · Q</Eti>
          </>
        )}
      </Grafico>
    );
  return (
    <Hoja label="Coste medio de una hogaza según la tirada: 7, 4, 2,5 y 2 euros">
      <T x={240} y={26} size={19} bold>Lo que cuesta una hogaza</T>
      <path d="M 30 258 H 462" stroke={CAL.axis} strokeWidth={1.6} />
      {TIRADAS.map((q, k) => {
        const fijo = 1200 / q;
        const x = 54 + k * 104;
        return (
          <g key={q}>
            <Barra x={x} base={258} w={62} u={27} size={17} trozos={[{ v: 1, n: "1", color: CAL.p }, { v: fijo, n: String(fijo).replace(".", ","), color: CAL.g }]} />
            <T x={x + 31} y={258 - (1 + fijo) * 27 - 8} size={19} bold color={CAL.bad}>{`${String(1 + fijo).replace(".", ",")} €`}</T>
            <T x={x + 31} y={280} size={17} color={CAL.muted}>{q}</T>
          </g>
        );
      })}
      <T x={240} y={306} size={17} color={CAL.muted}>hogazas al mes; en amarillo, la parte fija</T>
    </Hoja>
  );
}

function MarginalFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Coste marginal: lo que sube el coste total al fabricar una unidad más">
      <T x={240} y={30} size={19} bold>Tartas de encargo; horno y local: 50 €</T>
      <Tabla
        x={36}
        y={46}
        rh={40}
        size={20}
        headSize={18}
        hasta={beat >= 1 ? 4 : 3}
        cols={[{ w: 72, head: "Tartas" }, { w: 116, head: "Total" }, { w: 106, head: "Medio" }, { w: 116, head: "Marginal" }]}
        filas={[["0", "50 €", "", ""], ["1", "62 €", "62 €", "12 €"], ["2", "72 €", "36 €", "10 €"], ["3", "81 €", "27 €", "9 €"], ["4", "92 €", "23 €", "11 €"]]}
        tono={(_, j) => (j === 3 ? { fill: CAL.pTint, color: CAL.p } : j === 1 ? { fill: CAL.badTint, color: CAL.bad } : undefined)}
      />
      {beat >= 1 && <T x={240} y={306} size={18} bold color={CAL.p}>la 4.ª tarta cuesta 92 − 81 = 11 €</T>}
    </Hoja>
  );
}

export default function E03Costes() {
  const [state, setState] = useNotebookState("emp5-03", INITIAL, validate);
  const result = state.checked ? checkR3(state) : null;
  const c = result?.ok ? CAL.ok : CAL.bad;
  return (
    <Leccion
      id="emp5-03"
      title="Los costes"
      level={levelEmpresa(5)}
      dudas={E03_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Fijos y variables",
          eyebrow: "¿cambia si produzco más?",
          figura: (beat) => <FijosFigure beat={beat} />,
          textos: [
            <p key="a">El <strong>coste fijo</strong>, C<sub>F</sub>, no depende de cuánto se produce. Una panadería paga el alquiler aunque no haga ni una barra.</p>,
            <p key="b">El <strong>coste variable</strong> crece con la producción: el doble de pan, el doble de harina. El de cada unidad se llama c<sub>v</sub>.</p>,
            <div key="c">
              <p>Hay otra clasificación, distinta: <strong>directo</strong> si se sabe a qué producto corresponde e <strong>indirecto</strong> si es de toda la empresa.</p>
              <Note tone="red">No son sinónimos. El sueldo fijo de un panadero es un coste fijo y directo.</Note>
            </div>,
          ],
        },
        {
          titulo: "Coste total y coste medio",
          eyebrow: "repartir lo fijo",
          figura: (beat) => <MedioFigure beat={beat} />,
          textos: [
            <p key="a">El <strong>coste total</strong> suma los dos. Su recta no sale de cero, sino del coste fijo.</p>,
            <div key="b">
              <p>El <strong>coste medio</strong>, o unitario, es el total entre las unidades. Baja al producir más, porque el mismo alquiler se reparte entre más hogazas.</p>
              <Note>Por eso una tirada grande sale más barata por unidad: son las economías de escala.</Note>
            </div>,
          ],
        },
        {
          titulo: "El coste marginal",
          eyebrow: "el coste de una más",
          figura: (beat) => <MarginalFigure beat={beat} />,
          textos: [
            <p key="a">Una pastelería anota el coste total según las tartas que hace. El medio sale de dividir cada total entre su número de tartas.</p>,
            <div key="b">
              <p>El <strong>coste marginal</strong> es lo que sube el coste total al hacer <strong>una unidad más</strong>. Ayuda a decidir si compensa aceptar otro encargo.</p>
              <Note>Si c<sub>v</sub> es constante, el marginal vale siempre c<sub>v</sub>: una unidad más solo gasta su material.</Note>
            </div>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula cada coste",
        lead: "Se separa primero lo fijo de lo variable. Lo demás sale del coste total.",
        caption: "El medio divide el total; el marginal resta dos totales.",
        steps: [
          { tex: r`C_V = c_v \cdot Q`, reason: "El variable total es el de una unidad por la cantidad." },
          { tex: r`C_T = C_F + c_v \cdot Q`, reason: "Le sumamos el fijo." },
          { tex: r`C_{Me} = \dfrac{C_T}{Q} = \dfrac{C_F}{Q} + c_v`, reason: "Dividimos entre la cantidad: solo la parte fija se reparte." },
          { tex: r`C_{Mg} = \dfrac{\Delta C_T}{\Delta Q}`, reason: "Restamos dos costes totales y dividimos entre lo que ha crecido la cantidad." },
        ],
      }}
      reto={{
        titulo: "Reto: dibuja el coste total",
        lead: "Un taller de camisetas paga 200 € de alquiler al mes y gasta 3 € de material en cada una. Coloca su recta de coste total.",
        caption: "Arrastra los dos extremos: sin producir y con 100 camisetas.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Grafico
            label="Reto: recta del coste total de 0 a 100 camisetas"
            vista={{ xMin: 0, xMax: 110, yMin: 0, yMax: 620 }}
            xm={[{ v: 50, label: "50" }, { v: 100, label: "100" }]}
            ym={[100, 200, 300, 400, 500, 600].map((v) => ({ v, label: String(v) }))}
            rejilla
            interactive
          >
            {(e) => (
              <>
                <path d={`M ${e.X(0)} ${e.Y(state.a)} L ${e.X(100)} ${e.Y(state.b)}`} stroke={c} strokeWidth={3.6} strokeLinecap="round" />
                <g transform={`translate(${e.right - 100} ${e.bottom - 40})`}>
                  <rect width={92} height={30} rx={7} fill={tinte(c)} stroke={c} strokeWidth={1.4} />
                  <T x={46} y={21} size={18} bold color={c}>C_T</T>
                </g>
                <ArrastreY e={e} x={0} y={state.a} min={0} max={R3.max} paso={R3.paso} color={c} label={`Coste sin producir: ${state.a} €`} onChange={(a) => setState((s) => ({ ...s, a, checked: false }))} />
                <ArrastreY e={e} x={100} y={state.b} min={0} max={R3.max} paso={R3.paso} color={c} label={`Coste con 100 camisetas: ${state.b} €`} onChange={(b) => setState((s) => ({ ...s, b, checked: false }))} />
              </>
            )}
          </Grafico>
        ),
      }}
    />
  );
}
