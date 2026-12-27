"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { enRango } from "../uni-alg/hojas";
import { ArrastreX, ArrastreY } from "../uni-calc/grafica";
import { CAL, Flecha, Hoja, Leccion, levelEmpresa, n, q as red, tinte } from "./dibujo";
import { Camisa, Eti, Grafico, Linea, T, Zona } from "./tema5-piezas";
import { INICIAL_4, R4, checkR4, costeTotal, puntoMuerto, type S4 } from "./tema5";
import { E04_DOUBTS } from "./tema5-dudas";

/** Empresa; Tema 5; 4. El punto muerto. */

const r = String.raw;
type State = S4 & { checked: boolean };
const INITIAL: State = { ...INICIAL_4, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return enRango(s.p, R4.pMin, R4.pMax, 0.5) && enRango(s.q, 0, R4.qMax, 50) ? { p: s.p, q: s.q, checked: s.checked === true } : INITIAL;
};

/** Ingresos y costes con el punto muerto y sus dos zonas. La usan también los ejercicios. */
export function PuntoMuertoFigure({ beat, cf = 600, cv = 2, p = 5, qMax = 400, yMax = 2100, xm, ym, margen = false }: { beat: number; cf?: number; cv?: number; p?: number; qMax?: number; yMax?: number; xm?: { v: number; label: string }[]; ym?: { v: number; label: string }[]; margen?: boolean }) {
  const q0 = cf / (p - cv);
  const I = (x: number) => p * x;
  const C = (x: number) => cf + cv * x;
  return (
    <Grafico label="Ingresos y costes: antes del punto muerto hay pérdidas y después, beneficio" vista={{ xMin: 0, xMax: qMax, yMin: 0, yMax }} xm={beat >= 2 ? (xm ?? [{ v: q0, label: "Q_0" }]) : []} ym={beat >= 1 ? (ym ?? [{ v: cf, label: "C_F" }]) : []}>
      {(e) => (
        <>
          {beat >= 2 && (
            <>
              <Zona e={e} r1={C} r2={I} de={0} hasta={q0} color={CAL.bad} />
              <Zona e={e} r1={I} r2={C} de={q0} hasta={qMax} color={CAL.ok} />
            </>
          )}
          {beat >= 1 && <Linea e={e} a={cf} b={cv} color={CAL.bad} width={3.4} />}
          <Linea e={e} a={0} b={p} color={CAL.f} width={3.4} />
          <Eti x={e.X(qMax * 0.72)} y={e.Y(I(qMax * 0.72)) - 14} anchor="end" color={CAL.f} size={18}>{margen ? "margen total = m · Q" : "ingresos = p · Q"}</Eti>
          {beat >= 1 && <Eti x={e.X(qMax)} y={e.Y(C(qMax * 0.8)) + 34} anchor="end" color={CAL.bad} size={18}>{margen ? "costes fijos = C_F" : "costes = C_F + c_v · Q"}</Eti>}
          {beat >= 2 && (
            <>
              <path d={`M ${red(e.X(q0))} ${red(e.Y(I(q0)))} V ${e.bottom}`} stroke={CAL.p} strokeWidth={1.8} strokeDasharray="6 5" />
              <circle cx={red(e.X(q0))} cy={red(e.Y(I(q0)))} r={6} fill={CAL.p} stroke="#fff" strokeWidth={1.5} />
              <Eti x={e.X(q0 * 0.5)} y={e.bottom + 44} color={CAL.bad} size={18}>pérdidas</Eti>
              <Eti x={e.X((q0 + qMax) / 2)} y={e.bottom + 44} color={CAL.ok} size={18}>beneficio</Eti>
            </>
          )}
        </>
      )}
    </Grafico>
  );
}

function MargenFigure({ beat }: { beat: number }) {
  // Puesto de camisetas: 60 € fijos, 15 € de precio y 5 € de coste variable.
  const lleno = beat === 0 ? 1 : 6;
  return (
    <Hoja label="Cada camiseta deja 10 euros de margen: con seis se cubren los 60 euros fijos">
      <Camisa x={62} y={62} s={2.6} />
      <T x={108} y={46} size={18} anchor="start">precio: 15 €</T>
      <T x={108} y={70} size={18} anchor="start">coste variable: 5 €</T>
      <T x={108} y={96} size={20} bold anchor="start" color={CAL.ok}>margen: 10 €</T>
      <Flecha x1={280} y1={72} x2={316} y2={72} width={2.6} color={CAL.ok} />
      <T x={396} y={24} size={18} bold color={CAL.g}>coste fijo: 60 €</T>
      {Array.from({ length: 6 }, (_, k) => {
        const y = 246 - k * 40;
        const si = k < lleno;
        return (
          <g key={k}>
            <rect x={336} y={y} width={120} height={40} fill={si ? tinte(CAL.ok) : "#fff"} stroke={si ? CAL.ok : CAL.g} strokeWidth={1.6} strokeDasharray={si ? undefined : "5 4"} />
            {si && <Camisa x={362} y={y + 20} s={1} />}
            {si && <T x={414} y={y + 26} size={18} bold color={CAL.ok}>10 €</T>}
          </g>
        );
      })}
      <rect x={336} y={46} width={120} height={240} fill="none" stroke={CAL.g} strokeWidth={2.6} />
      {beat >= 1 && (
        <>
          <T x={160} y={170} size={22} bold color={CAL.p}>60 : 10 = 6 camisetas</T>
          <T x={160} y={204} size={18}>con la 6.ª, ni gana ni pierde</T>
          <T x={160} y={230} size={18} bold color={CAL.ok}>la séptima ya gana 10 €</T>
        </>
      )}
    </Hoja>
  );
}

const CASOS = [
  { t: "Situación de partida", cf: 600, cv: 2, p: 5 },
  { t: "Sube el precio: se adelanta", cf: 600, cv: 2, p: 6 },
  { t: "Suben los fijos: se retrasa", cf: 900, cv: 2, p: 5 },
] as const;
function MoverFigure({ beat }: { beat: number }) {
  const c = CASOS[beat]!;
  const base = CASOS[0];
  const q0 = puntoMuerto(c, c.p)!;
  const ini = puntoMuerto(base, base.p)!;
  return (
    <Grafico label={c.t} vista={{ xMin: 0, xMax: 420, yMin: 0, yMax: 2100 }} xm={[{ v: q0, label: String(q0) }, ...(beat > 0 ? [{ v: ini, label: String(ini) }] : [])]} ym={[{ v: c.cf, label: String(c.cf) }]}>
      {(e) => (
        <>
          {beat === 1 && <Linea e={e} a={0} b={base.p} color={CAL.f} width={2} dashed />}
          {beat === 2 && <Linea e={e} a={base.cf} b={base.cv} color={CAL.bad} width={2} dashed />}
          {beat > 0 && <path d={`M ${red(e.X(ini))} ${red(e.Y(base.p * ini))} V ${e.bottom}`} stroke={CAL.muted} strokeWidth={1.4} strokeDasharray="4 4" />}
          <Linea e={e} a={0} b={c.p} color={CAL.f} />
          <Linea e={e} a={c.cf} b={c.cv} color={CAL.bad} />
          <path d={`M ${red(e.X(q0))} ${red(e.Y(c.p * q0))} V ${e.bottom}`} stroke={CAL.p} strokeWidth={2} strokeDasharray="6 5" />
          <circle cx={red(e.X(q0))} cy={red(e.Y(c.p * q0))} r={6} fill={CAL.p} stroke="#fff" strokeWidth={1.5} />
          <Eti x={e.left + 24} y={e.top + 12} anchor="start" size={19} color={CAL.p}>{c.t}</Eti>
          <Eti x={(e.left + e.right) / 2} y={e.bottom + 46} size={18} color={CAL.muted}>{`${c.cf} : (${c.p} − ${c.cv}) = ${q0}`}</Eti>
        </>
      )}
    </Grafico>
  );
}

export default function E04PuntoMuerto() {
  const [state, setState] = useNotebookState("emp5-04", INITIAL, validate);
  const result = state.checked ? checkR4(state) : null;
  const { p, q } = state;
  const { cf, cv } = R4.costes;
  const q0 = puntoMuerto(R4.costes, p)!;
  const C = (x: number) => costeTotal(R4.costes, x);
  const I = (x: number) => p * x;
  const tope = 390;
  return (
    <Leccion
      id="emp5-04"
      title="El punto muerto"
      level={levelEmpresa(5)}
      dudas={E04_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Donde se cruzan ingresos y costes",
          eyebrow: "ni gana ni pierde",
          figura: (beat) => <PuntoMuertoFigure beat={beat} />,
          textos: [
            <p key="a">Los <strong>ingresos</strong> son el precio por las unidades vendidas. Salen de cero: sin ventas no entra dinero.</p>,
            <p key="b">Los <strong>costes</strong> empiezan más arriba, en el coste fijo, pero suben más despacio: c<sub>v</sub> es menor que el precio.</p>,
            <p key="c">Se cruzan en el <strong>punto muerto</strong> o umbral de rentabilidad, Q<sub>0</sub>. A la izquierda hay <strong>pérdidas</strong>; a la derecha, <strong>beneficio</strong>.</p>,
          ],
        },
        {
          titulo: "Cada venta tapa un trozo del coste fijo",
          eyebrow: "el margen unitario",
          figura: (beat) => <MargenFigure beat={beat} />,
          textos: [
            <p key="a">Un puesto vende camisetas a 15 €, y cada una le cuesta 5 €. Le quedan 10 €: es el <strong>margen unitario</strong>, p − c<sub>v</sub>. El puesto cuesta 60 € al día.</p>,
            <div key="b">
              <p>Hacen falta seis márgenes para pagar el puesto. El punto muerto es el <strong>coste fijo entre el margen</strong>.</p>
              <Note tone="red">Si el precio no supera a c<sub>v</sub>, no hay punto muerto: cada venta no aporta nada, o aumenta la pérdida.</Note>
            </div>,
          ],
        },
        {
          titulo: "Qué mueve el punto muerto",
          eyebrow: "precio, costes y margen",
          figura: (beat) => <MoverFigure beat={beat} />,
          textos: [
            <p key="a">Con 600 € fijos, un precio de 5 € y 2 € de coste variable, hay que vender 200 unidades.</p>,
            <p key="b">Si <strong>sube el precio</strong>, crece el margen y basta con vender menos. Bajar c<sub>v</sub> tiene el mismo efecto.</p>,
            <div key="c">
              <p>Si <strong>suben los costes fijos</strong>, hay que vender más para cubrirlos.</p>
              <Note tone="green">En el punto muerto, el coste medio es igual al precio: el beneficio es cero. Lo pregunta el examen.</Note>
            </div>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula el punto muerto",
        lead: "Se iguala el beneficio a cero y se despeja la cantidad.",
        caption: "Con tres datos se saca el cuarto: también sirve para hallar el precio o el coste variable.",
        steps: [
          { tex: r`B = p \cdot Q - (C_F + c_v \cdot Q)`, reason: "El beneficio son los ingresos menos los costes." },
          { tex: r`B = 0 \Rightarrow p \cdot Q_0 = C_F + c_v \cdot Q_0`, reason: "En el punto muerto son iguales." },
          { tex: r`Q_0 = \dfrac{C_F}{p - c_v}`, reason: "Agrupamos lo que lleva la cantidad y despejamos." },
          { tex: r`c_v = p - \dfrac{C_F}{Q_0}`, reason: "Si nos dan el punto muerto y falta el coste variable, despejamos este." },
          { tex: r`C_{Me}(Q_0) = p`, reason: "Con beneficio cero, cada unidad cuesta lo mismo que se cobra por ella." },
        ],
      }}
      reto={{
        titulo: "Reto: mueve los ingresos",
        lead: "Los costes ya están dibujados: 600 € fijos y 2 € por unidad. Consigue que el punto muerto sea de 200 unidades. Después, lleva las ventas a donde el beneficio sea de 300 €.",
        caption: "Arrastra el punto de la recta azul, que cambia el precio, y la marca de ventas del eje.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Grafico
            label="Reto: recta de ingresos que se mueve y marca de ventas"
            vista={{ xMin: 0, xMax: 410, yMin: 0, yMax: 1920 }}
            xm={[100, 200, 300, 400].map((v) => ({ v, label: String(v) }))}
            ym={[300, 600, 900, 1200, 1500, 1800].map((v) => ({ v, label: String(v) }))}
            rejilla
            interactive
          >
            {(e) => (
              <>
                <Zona e={e} r1={C} r2={I} de={0} hasta={Math.min(q0, tope)} color={CAL.bad} />
                <Zona e={e} r1={I} r2={C} de={q0} hasta={Math.min(tope, 1920 / p)} color={CAL.ok} />
                <Linea e={e} a={cf} b={cv} hasta={tope} color={CAL.bad} />
                <Linea e={e} a={0} b={p} hasta={tope} color={CAL.f} />
                {q > 0 && <path d={`M ${red(e.X(q))} ${e.bottom} V ${red(e.Y(Math.min(1920, Math.max(I(q), C(q)))))}`} stroke={CAL.p} strokeWidth={2} strokeDasharray="6 5" />}
                {q > 0 && I(q) <= 1920 && <path d={`M ${red(e.X(q))} ${red(e.Y(I(q)))} V ${red(e.Y(C(q)))}`} stroke={CAL.p} strokeWidth={5} />}
                <Eti x={e.left + 22} y={e.top + 14} anchor="start" size={18} color={CAL.f}>{`precio: ${n(p)} €`}</Eti>
                <Eti x={e.right} y={e.bottom - 14} anchor="end" size={18} color={CAL.p}>{`ventas: ${q}`}</Eti>
                <ArrastreY e={{ ...e, unY: (py) => e.unY(py) / 250, Y: (v) => e.Y(v * 250) }} x={250} y={p} min={R4.pMin} max={R4.pMax} paso={0.5} color={CAL.f} label={`Precio: ${n(p)} €`} onChange={(v) => setState((s) => ({ ...s, p: v, checked: false }))} />
                <ArrastreX e={e} x={q} f={() => 0} min={0} max={R4.qMax} paso={50} label={`Ventas: ${q} unidades`} onChange={(v) => setState((s) => ({ ...s, q: v, checked: false }))} />
              </>
            )}
          </Grafico>
        ),
      }}
    />
  );
}
