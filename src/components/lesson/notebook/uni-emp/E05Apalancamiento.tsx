"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { enRango } from "../uni-alg/hojas";
import { ArrastreX, ejes } from "../uni-calc/grafica";
import { CAL, Flecha, Hoja, Leccion, Pulsador, esLista, levelEmpresa, q as red, tinte } from "./dibujo";
import { Eti, Grafico, Linea, T, Zona } from "./tema5-piezas";
import { INICIAL_5, LIM_5, OPCIONES_5, PROCESOS_5, checkR5, siguiente, type S5 } from "./tema5";
import { E05_DOUBTS } from "./tema5-dudas";

/** Empresa; Tema 5; 5. Apalancamiento operativo y elección del proceso. */

const r = String.raw;
type State = S5 & { checked: boolean };
const INITIAL: State = { ...INICIAL_5, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = (v: unknown) => enRango(v, LIM_5.min, LIM_5.max, LIM_5.paso);
  return ok(s.a) && ok(s.b) && esLista(s.z, 3, OPCIONES_5) ? { a: s.a!, b: s.b!, z: s.z, checked: s.checked === true } : INITIAL;
};

function PalancaFigure({ beat }: { beat: number }) {
  // El brazo corto está a 100 px del apoyo y el largo, a 200: el doble de recorrido.
  const g = beat >= 1 ? 26 : 0;
  const [px, py] = [170, 196];
  return (
    <Hoja label="Palanca: un 10 % en las ventas mueve un 20 % el beneficio">
      <path d={`M ${px} ${py + 4} L ${px - 34} 268 H ${px + 34} Z`} fill="#e2e8f0" stroke="#334155" strokeWidth={1.8} strokeLinejoin="round" />
      <path d="M 14 268 H 466" stroke={CAL.axis} strokeWidth={1.8} />
      {beat >= 1 && <path d={`M ${px - 104} ${py} H ${px + 208}`} stroke={CAL.muted} strokeWidth={1.6} strokeDasharray="6 5" />}
      <path d={`M ${px - 104} ${py + g} L ${px + 208} ${py - 2 * g}`} stroke="#334155" strokeWidth={11} strokeLinecap="round" />
      <path d={`M ${px - 104} ${py + g} L ${px + 208} ${py - 2 * g}`} stroke="#94a3b8" strokeWidth={8} strokeLinecap="round" />
      <circle cx={px} cy={py} r={7} fill="#fff" stroke="#334155" strokeWidth={1.8} />
      <T x={px} y={292} size={18} bold color={CAL.g}>costes fijos</T>
      <T x={66} y={beat >= 1 ? 146 : 170} size={20} bold color={CAL.f}>ventas</T>
      {beat >= 1 && <T x={66} y={172} size={24} bold color={CAL.f}>+10 %</T>}
      <T x={px + 200} y={beat >= 1 ? 82 : 170} size={20} bold color={CAL.ok}>beneficio</T>
      {beat >= 1 && <T x={px + 200} y={112} size={26} bold color={CAL.ok}>+20 %</T>}
      {beat >= 1 && <Flecha x1={424} y1={192} x2={424} y2={136} width={2.6} color={CAL.ok} />}
      {beat >= 1 && <T x={240} y={36} size={22} bold color={CAL.p}>A_o = 20 : 10 = 2</T>}
    </Hoja>
  );
}

const eb = ejes({ xMin: 0, xMax: 600, yMin: -3000, yMax: 3000 }, { left: 40, right: 440, top: 24, bottom: 292 });
function RiesgoFigure({ beat }: { beat: number }) {
  const y0 = red(eb.Y(0));
  return (
    <Hoja label="Beneficio de dos empresas según sus ventas: la de más costes fijos gana y pierde más deprisa">
      <Flecha x1={40} y1={292} x2={40} y2={10} width={1.6} />
      <Flecha x1={40} y1={y0} x2={462} y2={y0} width={1.6} />
      <T x={50} y={24} size={17} bold anchor="start">beneficio</T>
      <T x={466} y={y0 + 22} size={17} bold anchor="end">ventas</T>
      <Linea e={eb} a={-1000} b={5} hasta={560} color={CAL.ok} />
      <T x={eb.X(556)} y={red(eb.Y(1100))} size={18} bold color={CAL.ok}>B</T>
      <Linea e={eb} a={-3000} b={10} hasta={560} color={CAL.bad} />
      <T x={eb.X(530)} y={red(eb.Y(2620))} size={18} bold color={CAL.bad}>A</T>
      <T x={red(eb.X(16))} y={red(eb.Y(120))} size={16} anchor="start" color={CAL.ok}>B: pocos fijos</T>
      <T x={red(eb.X(135))} y={red(eb.Y(-2300))} size={16} anchor="start" color={CAL.bad}>A: muchos fijos</T>
      {beat >= 1 && (
        <>
          <path d={`M ${red(eb.X(400))} ${red(eb.Y(1000))} V ${y0}`} stroke={CAL.p} strokeWidth={1.8} strokeDasharray="5 4" />
          <circle cx={red(eb.X(400))} cy={red(eb.Y(1000))} r={6} fill={CAL.p} stroke="#fff" strokeWidth={1.5} />
          <T x={red(eb.X(400))} y={y0 + 22} size={17} bold color={CAL.p}>400</T>
          <rect x={262} y={204} width={200} height={76} rx={9} fill={CAL.pTint} stroke={CAL.p} strokeWidth={1.4} />
          <T x={362} y={226} size={17} bold color={CAL.p}>con 400 ventas</T>
          <T x={362} y={248} size={17} color={CAL.bad}>A: A_o = 4000 : 1000 = 4</T>
          <T x={362} y={270} size={17} color={CAL.ok}>B: A_o = 2000 : 1000 = 2</T>
        </>
      )}
    </Hoja>
  );
}

/** Dos rectas de coste total que se cortan: proceso con pocos fijos y con muchos. La usan también los ejercicios. */
export function ProcesosFigure({ beat, a, b, qc, qMax, yMax, na = "A", nb = "B", rot }: { beat: number; a: { cf: number; cv: number }; b: { cf: number; cv: number }; qc: number; qMax: number; yMax: number; na?: string; nb?: string; rot?: string }) {
  const f = (c: { cf: number; cv: number }) => (x: number) => c.cf + c.cv * x;
  return (
    <Grafico label={`Coste total de ${na} y de ${nb}: a partir del corte conviene ${nb}`} vista={{ xMin: 0, xMax: qMax, yMin: 0, yMax }} xm={beat >= 1 ? [{ v: qc, label: rot ?? "Q*" }] : []} ym={[...(a.cf > 0 ? [{ v: a.cf, label: `C_{F${na.length === 1 ? na : "1"}}` }] : []), { v: b.cf, label: na.length === 1 ? `C_{F${nb}}` : "C_F" }]}>
      {(e) => (
        <>
          {beat >= 1 && (
            <>
              <Zona e={e} r1={f(b)} r2={f(a)} de={0} hasta={qc} color={CAL.f} />
              <Zona e={e} r1={f(a)} r2={f(b)} de={qc} hasta={Math.min(qMax, (yMax - a.cf) / a.cv)} color={CAL.g} />
              <Eti x={e.X(qc / 2)} y={e.bottom + 44} color={CAL.f} size={18}>{`mejor ${na}`}</Eti>
              <Eti x={e.X((qc + qMax) / 2)} y={e.bottom + 44} color={CAL.g} size={18}>{`mejor ${nb}`}</Eti>
              <path d={`M ${red(e.X(qc))} ${red(e.Y(f(a)(qc)))} V ${e.bottom}`} stroke={CAL.p} strokeWidth={1.8} strokeDasharray="6 5" />
            </>
          )}
          <Linea e={e} a={a.cf} b={a.cv} color={CAL.f} />
          <Linea e={e} a={b.cf} b={b.cv} color={CAL.g} />
          {beat >= 1 && <circle cx={red(e.X(qc))} cy={red(e.Y(f(a)(qc)))} r={6} fill={CAL.p} stroke="#fff" strokeWidth={1.5} />}
          <Eti x={e.X(Math.min(qMax, (yMax - a.cf) / a.cv)) - 34} y={e.Y(Math.min(yMax, f(a)(qMax))) + 2} anchor="end" color={CAL.f} size={19}>{na}</Eti>
          <Eti x={e.X(qMax)} y={e.Y(f(b)(qMax)) + 26} anchor="end" color={CAL.g} size={19}>{nb}</Eti>
        </>
      )}
    </Grafico>
  );
}

const COLOR: Record<string, string> = { comprar: CAL.f, taller: CAL.ok, robot: CAL.g };

export default function E05Apalancamiento() {
  const [state, setState] = useNotebookState("emp5-05", INITIAL, validate);
  const result = state.checked ? checkR5(state) : null;
  const { a, b, z } = state;
  return (
    <Leccion
      id="emp5-05"
      title="Apalancamiento operativo y elegir proceso"
      level={levelEmpresa(5)}
      dudas={E05_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "La palanca de los costes fijos",
          eyebrow: "apalancamiento operativo",
          figura: (beat) => <PalancaFigure beat={beat} />,
          textos: [
            <p key="a">Los costes fijos ya están pagados aunque se venda más. Por eso el beneficio se mueve <strong>más que las ventas</strong>, como el brazo largo de una palanca.</p>,
            <div key="b">
              <p>El <strong>apalancamiento operativo</strong>, A<sub>o</sub>, dice cuántas veces más. Con A<sub>o</sub> = 2, un 10 % más de ventas da un 20 % más de beneficio.</p>
              <Note tone="red">Funciona igual hacia abajo: si las ventas caen un 50 %, el beneficio cae un 100 % y se queda en cero.</Note>
            </div>,
          ],
        },
        {
          titulo: "Más fijos, más riesgo",
          eyebrow: "dos empresas con el mismo beneficio",
          figura: (beat) => <RiesgoFigure beat={beat} />,
          textos: [
            <p key="a">A tiene mucha maquinaria: 3000 € fijos y 10 € de margen. B trabaja casi a mano: 1000 € fijos y 5 € de margen. La recta de A es más empinada: gana más y también pierde más.</p>,
            <div key="b">
              <p>Con 400 ventas, las dos ganan 1000 €. Pero A tiene un apalancamiento de 4 y B, de 2: A es más <strong>arriesgada</strong> y B, más <strong>flexible</strong>.</p>
              <Note>Con los mismos costes fijos, A<sub>o</sub> baja al alejarse del punto muerto: cuanto más se vende, menos riesgo.</Note>
            </div>,
          ],
        },
        {
          titulo: "Elegir entre dos procesos",
          eyebrow: "también: fabricar o comprar",
          figura: (beat) => <ProcesosFigure beat={beat} a={{ cf: 300, cv: 5 }} b={{ cf: 1500, cv: 2 }} qc={400} qMax={800} yMax={4400} />,
          textos: [
            <p key="a">Dos procesos hacen el mismo producto. A tiene pocos costes fijos y mucho coste variable; B, al revés.</p>,
            <div key="b">
              <p>Donde se cortan, <strong>cuestan lo mismo</strong>. Con menos unidades conviene el de menor coste fijo; con más, el de menor coste variable.</p>
              <Note>Fabricar o comprar es el mismo problema: comprar no tiene coste fijo, así que su recta sale de cero.</Note>
            </div>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula el apalancamiento y cuándo cambiar",
        lead: "El apalancamiento sale del margen total y del beneficio. El cambio de proceso, de igualar dos costes totales.",
        caption: "Si el precio de venta es distinto en cada proceso, se igualan los beneficios en vez de los costes.",
        steps: [
          { tex: r`A_o = \dfrac{\%\,\Delta B}{\%\,\Delta Q} = \dfrac{(p - c_v)\,Q}{(p - c_v)\,Q - C_F}`, reason: "Arriba, el margen de todas las ventas; abajo, el beneficio." },
          { tex: r`\%\,\Delta B = A_o \cdot \%\,\Delta Q`, reason: "Con él pasamos de la variación de las ventas a la del beneficio." },
          { tex: r`C_{FA} + c_{vA} \cdot Q = C_{FB} + c_{vB} \cdot Q`, reason: "Para comparar procesos, igualamos sus costes totales." },
          { tex: r`Q^{*} = \dfrac{C_{FB} - C_{FA}}{c_{vA} - c_{vB}}`, reason: "Despejamos: lo que B cuesta de más en fijos, entre lo que ahorra por unidad." },
        ],
      }}
      reto={{
        titulo: "Reto: comprar, taller o robot",
        lead: "Una pieza se puede comprar a 10 €, hacer en un taller (600 € fijos y 4 € cada una) o en un robot (1800 € fijos y 1 € cada una). Elige lo más barato en cada tramo de cantidad.",
        caption: "Arrastra las dos rayas a los cortes y pulsa las tres fichas de arriba.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Grafico
            label="Reto: tres rectas de coste total y dos rayas que separan tres tramos"
            vista={{ xMin: 0, xMax: 600, yMin: 0, yMax: 3000 }}
            area={{ left: 56, right: 456, top: 76, bottom: 286 }}
            xm={[100, 200, 300, 400, 500].map((v) => ({ v, label: String(v) }))}
            ym={[600, 1200, 1800, 2400].map((v) => ({ v, label: String(v) }))}
            rejilla
            interactive
          >
            {(e) => {
              const [x1, x2] = [Math.min(a, b), Math.max(a, b)];
              return (
                <>
                  {[[0, x1], [x1, x2], [x2, 600]].map(([u, v], k) => <rect key={k} x={red(e.X(u!))} y={e.top} width={red(e.X(v!) - e.X(u!))} height={e.bottom - e.top} fill={COLOR[z[k]!] ? tinte(COLOR[z[k]!]!) : "none"} opacity={0.75} />)}
                  {PROCESOS_5.map((p) => <Linea key={p.n} e={e} a={p.cf} b={p.cv} color={COLOR[p.n]!} />)}
                  <Eti x={e.X(302)} y={e.Y(2780)} size={16} anchor="start" color={CAL.f}>comprar</Eti>
                  <Eti x={e.X(255)} y={e.Y(1360)} anchor="start" color={CAL.ok}>taller</Eti>
                  <Eti x={e.X(20)} y={e.Y(1960)} anchor="start" color={CAL.g}>robot</Eti>
                  {[a, b].map((v, k) => <path key={k} d={`M ${red(e.X(v))} ${e.bottom} V ${e.top}`} stroke={CAL.p} strokeWidth={2.2} strokeDasharray="7 5" />)}
                  {z.map((v, k) => <Pulsador key={k} x={56 + k * 136} y={8} w={128} h={36} texto={v} label={["Pocas unidades", "Cantidad media", "Muchas unidades"][k]!} ok={result?.ok === true} onPress={() => setState((s) => ({ ...s, z: s.z.map((o, i) => (i === k ? siguiente(OPCIONES_5 as readonly string[], o) : o)), checked: false }))} />)}
                  <ArrastreX e={e} x={a} f={() => 300} min={LIM_5.min} max={LIM_5.max} paso={LIM_5.paso} label={`Primera raya: ${a} unidades`} onChange={(v) => v < b && setState((s) => ({ ...s, a: v, checked: false }))} />
                  <ArrastreX e={e} x={b} f={() => 300} min={LIM_5.min} max={LIM_5.max} paso={LIM_5.paso} label={`Segunda raya: ${b} unidades`} onChange={(v) => v > a && setState((s) => ({ ...s, b: v, checked: false }))} />
                </>
              );
            }}
          </Grafico>
        ),
      }}
    />
  );
}
