"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { enRango } from "../uni-alg/hojas";
import { ArrastreX, Punto, Segmento } from "../uni-calc/grafica";
import { CAL, Hoja, Leccion, T, levelEmpresa, pulsable, tinte } from "./dibujo";
import { INICIAL_5, SUCESOS_5, cantidad, checkR5, equilibrio, renglones, type CurvaQ, type R5 } from "./tema1";
import { Caja, Guias, Linea, Mercado, Quiebra } from "./tema1-piezas";
import { A05_DOUBTS } from "./tema1-dudas";

/** Empresa; Tema 1; 5. Qué mueve cada curva y qué pasa con el equilibrio. */

type State = R5 & { checked: boolean };
const INITIAL: State = { ...INICIAL_5, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return Array.isArray(s.mov) && s.mov.length === SUCESOS_5.length && s.mov.every((m) => Array.isArray(m) && m.length === 2 && m.every((v) => enRango(v, -1, 1))) && enRango(s.k, 0, SUCESOS_5.length - 1) ? { mov: s.mov, k: s.k, checked: s.checked === true } : INITIAL;
};

const D: CurvaQ = { k: 120, m: -10 };
const O: CurvaQ = { k: -30, m: 20 };
const mueve = (c: CurvaQ, s: number): CurvaQ => ({ ...c, k: c.k + s });

function MoverseFigure({ beat }: { beat: number }) {
  const D2 = mueve(D, 40);
  return (
    <Mercado label="Al cambiar el precio se recorre la curva; al cambiar la renta se desplaza entera" qMax={175} pMax={13} marcasP={beat === 0 ? [4, 8] : [6]} marcasQ={beat === 0 ? [40, 80] : [60, 100]}>
      {(e) => (
        <>
          <Linea e={e} c={D} p0={0} p1={12} color={CAL.f} n="D" en={11} dx={18} dy={-2} />
          {beat === 0 && (
            <>
              <Guias e={e} x={80} p={4} />
              <Guias e={e} x={40} p={8} />
              <Punto e={e} x={80} y={4} color={CAL.f} r={6} />
              <Punto e={e} x={40} y={8} color={CAL.f} r={6} />
              <Quiebra pts={[[e.X(84), e.Y(4) - 24], [e.X(48), e.Y(8) - 12]]} color={CAL.p} />
              <T x={300} y={104} size={19} bold color={CAL.p}>sube su precio</T>
            </>
          )}
          {beat >= 1 && (
            <>
              <Linea e={e} c={D2} p0={0} p1={12.6} color={CAL.p} n="D′" en={11} dx={20} dy={-2} />
              <Guias e={e} x={100} p={6} />
              <Guias e={e} x={60} p={6} soloQ />
              <Punto e={e} x={60} y={6} color={CAL.f} r={6} />
              <Punto e={e} x={100} y={6} color={CAL.p} r={6} />
              <Quiebra pts={[[e.X(66), e.Y(6)], [e.X(96), e.Y(6)]]} color={CAL.p} width={3.4} />
              <T x={366} y={134} size={19} bold color={CAL.p}>sube la renta</T>
            </>
          )}
        </>
      )}
    </Mercado>
  );
}

/** Tabla de causas con una flecha ancha hacia la derecha o la izquierda. */
function Causas({ filas, y0 = 40, paso = 44 }: { filas: readonly (readonly [string, 1 | -1])[]; y0?: number; paso?: number }) {
  return (
    <g>
      {filas.map(([t, s], k) => {
        const y = y0 + k * paso;
        const c = s === 1 ? CAL.ok : CAL.bad;
        return (
          <g key={t}>
            <rect x={10} y={y} width={460} height={paso - 7} rx={8} fill={tinte(c)} stroke={c} strokeWidth={1.3} />
            <T x={24} y={y + paso / 2 + 3} size={19} anchor="start">{t}</T>
            <T x={398} y={y + paso / 2 + 3} size={18} bold anchor="end" color={c}>{s === 1 ? "derecha" : "izquierda"}</T>
            <Quiebra pts={s === 1 ? [[408, y + paso / 2 - 3], [456, y + paso / 2 - 3]] : [[456, y + paso / 2 - 3], [408, y + paso / 2 - 3]]} color={c} width={3.2} />
          </g>
        );
      })}
    </g>
  );
}

function CausasDemanda({ beat }: { beat: number }) {
  const filas = [
    ["Sube la renta (bien normal)", 1],
    ["Sube la renta (bien inferior)", -1],
    ["Se pone de moda", 1],
    ["Sube el precio de un sustitutivo", 1],
    ["Sube el precio de un complementario", -1],
  ] as const;
  return (
    <Hoja label="Lo que mueve la demanda a la derecha o a la izquierda">
      <T x={240} y={28} size={21} bold color={CAL.f}>La curva de demanda se va a la…</T>
      <Causas filas={filas.slice(0, beat === 0 ? 3 : 5)} y0={46} paso={52} />
    </Hoja>
  );
}

function CausasOferta({ beat }: { beat: number }) {
  if (beat === 0)
    return (
      <Hoja label="Lo que mueve la oferta a la derecha o a la izquierda">
        <T x={240} y={28} size={21} bold color={CAL.g}>La curva de oferta se va a la…</T>
        <Causas filas={[["Bajan los costes o los salarios", 1], ["Mejora la tecnología", 1], ["Entran más empresas", 1], ["Sube la materia prima", -1]]} y0={52} paso={58} />
      </Hoja>
    );
  const O2 = mueve(O, -45);
  const a = equilibrio(D, O);
  const b = equilibrio(D, O2);
  return (
    <Mercado label="La oferta se va a la izquierda: el equilibrio pasa de 5 euros y 70 unidades a 6,5 euros y 55" qMax={150} pMax={13} marcasP={[a.p, b.p]} marcasQ={[b.q, a.q]}>
      {(e) => (
        <>
          <Linea e={e} c={D} p0={0} p1={12} color={CAL.f} n="D" en={11} dx={18} dy={-2} />
          <Linea e={e} c={O} p0={1.5} p1={8.75} color={CAL.g} n="O" dx={0} dy={-10} />
          <Linea e={e} c={O2} p0={3.75} p1={10.5} color={CAL.bad} n="O′" dx={0} dy={-10} />
          <Guias e={e} x={a.q} p={a.p} />
          <Guias e={e} x={b.q} p={b.p} color={CAL.bad} />
          <Punto e={e} x={a.q} y={a.p} color={CAL.ok} r={6} />
          <Punto e={e} x={b.q} y={b.p} color={CAL.bad} r={6} />
          <Quiebra pts={[[e.X(118), e.Y(8)], [e.X(94), e.Y(8)]]} color={CAL.bad} width={3.4} />
          <Caja x={180} y={18} w={130} lines={["P sube", "Q baja"]} color={CAL.bad} />
        </>
      )}
    </Mercado>
  );
}

export default function A05Desplazamientos() {
  const [state, setState] = useNotebookState("emp1-05", INITIAL, validate);
  const result = state.checked ? checkR5(state.mov) : null;
  const [d, o] = state.mov[state.k]!;
  const D2 = mueve(D, 30 * d);
  const O2 = mueve(O, 30 * o);
  const eq = equilibrio(D2, O2);
  const mueveCurva = (c: 0 | 1, v: number) => setState((s) => ({ ...s, mov: s.mov.map((m, i) => (i === s.k ? (c === 0 ? [v, m[1]] : [m[0], v]) : m)), checked: false }));
  return (
    <Leccion
      id="emp1-05"
      title="Desplazamientos de las curvas"
      level={levelEmpresa(1)}
      dudas={A05_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Recorrer la curva o moverla",
          eyebrow: "la confusión más común",
          figura: (beat) => <MoverseFigure beat={beat} />,
          textos: [
            <p key="a">Si cambia el <strong>precio del propio producto</strong>, la curva no se toca: se pasa de un punto a otro de la misma curva.</p>,
            <p key="b">Si cambia <strong>otra cosa</strong>, como la renta, a cada precio se compra otra cantidad. La curva entera se <strong>desplaza</strong>: a la derecha si se compra más, a la izquierda si se compra menos.</p>,
          ],
        },
        {
          titulo: "Qué mueve la demanda",
          eyebrow: "renta, gustos y otros precios",
          figura: (beat) => <CausasDemanda beat={beat} />,
          textos: [
            <div key="a">
              <p>Con más renta se compran más <strong>bienes normales</strong>, como cenas fuera, y menos <strong>inferiores</strong>, como la marca más barata de pasta.</p>
              <Note>«Inferior» no es un insulto: solo dice que se compra menos cuando hay más dinero.</Note>
            </div>,
            <div key="b">
              <p>Dos productos son <strong>sustitutivos</strong> si uno reemplaza al otro (azúcar y edulcorante), y <strong>complementarios</strong> si se usan juntos (impresora y tinta).</p>
              <Note>Si en la función el precio del otro lleva signo +, es sustitutivo; si lleva −, complementario.</Note>
            </div>,
          ],
        },
        {
          titulo: "Qué mueve la oferta",
          eyebrow: "costes y tecnología; nuevo equilibrio",
          figura: (beat) => <CausasOferta beat={beat} />,
          textos: [
            <p key="a">La oferta cambia con lo que cuesta producir: factores productivos, tecnología y número de empresas.</p>,
            <p key="b">Al moverse una curva cambia el corte. Si sube la harina, la oferta va a la izquierda: el pan se vende <strong>más caro</strong> y se vende <strong>menos</strong>.</p>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se hace: analizar una noticia",
        lead: "«¿Qué ocurrirá con el precio y la cantidad de equilibrio?» Se contesta moviendo una curva en un dibujo rápido.",
        caption: "Si solo se mueve una curva, se sabe qué pasa con P y con Q.",
        steps: [
          { tex: renglones("¿afecta a quien compra o a quien vende?"), reason: "Elegimos la curva: compradores, demanda; costes de los vendedores, oferta." },
          { tex: renglones("más cantidad al mismo precio: derecha", "menos cantidad al mismo precio: izquierda"), reason: "Decidimos hacia dónde se mueve." },
          { tex: renglones("demanda a la derecha: P sube; Q sube"), reason: "Si es la demanda, precio y cantidad van en el mismo sentido. A la izquierda, los dos bajan." },
          { tex: renglones("oferta a la derecha: P baja; Q sube"), reason: "Si es la oferta, van en sentido contrario. A la izquierda, P sube y Q baja." },
          { tex: renglones("se mueven las dos: P o Q queda sin decidir"), reason: "Con dos cambios a la vez, comparamos los efectos: uno se suma y el otro depende de cuál sea mayor." },
        ],
      }}
      reto={{
        titulo: "Reto: cuatro noticias del café",
        lead: "En cada noticia cambia una sola curva del mercado de tazas de café. Muévela hacia el lado correcto.",
        caption: "Pulsa los números para pasar de una noticia a otra y arrastra los puntos a los lados.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Mercado label={`Reto: noticia ${state.k + 1}, ${SUCESOS_5[state.k]!.t}`} qMax={175} pMax={11} area={{ left: 46, right: 448, top: 100, bottom: 294 }} interactive>
            {(e) => (
              <>
                {SUCESOS_5.map((s, k) => {
                  const c = result?.ok ? CAL.ok : k === state.k ? CAL.p : CAL.axis;
                  const hecho = state.mov[k]!.some((v) => v !== 0);
                  return (
                    <g key={s.t} {...pulsable(`Noticia ${k + 1}`, () => setState((v) => ({ ...v, k })))}>
                      <circle cx={150 + k * 60} cy={24} r={17} fill={k === state.k ? c : hecho ? tinte(CAL.p) : "#fff"} stroke={c} strokeWidth={1.7} />
                      <T x={150 + k * 60} y={31} size={20} bold color={k === state.k ? "#fff" : c}>{k + 1}</T>
                    </g>
                  );
                })}
                <T x={240} y={70} size={21} bold>{SUCESOS_5[state.k]!.t}</T>
                {d !== 0 && <Linea e={e} c={D} p0={0.5} p1={10} color={CAL.f} dashed width={2} opacity={0.5} />}
                {o !== 0 && <Linea e={e} c={O} p0={1.5} p1={9} color={CAL.g} dashed width={2} opacity={0.5} />}
                <Linea e={e} c={D2} p0={Math.max(0.5, (D2.k - 170) / 10)} p1={Math.min(10, D2.k / 10)} color={CAL.f} n="Demanda" en={Math.min(9.4, D2.k / 10 - 0.6)} dx={46} dy={-6} />
                <Linea e={e} c={O2} p0={Math.max(0, -O2.k / 20)} p1={(165 - O2.k) / 20 > 10 ? 10 : (165 - O2.k) / 20} color={CAL.g} />
                <T x={e.X(cantidad(O2, 7.6)) + 44} y={e.Y(7.6) + 24} size={18} bold color={CAL.g}>Oferta</T>
                <Punto e={e} x={eq.q} y={eq.p} color={CAL.ok} r={5} />
                <Segmento e={e} a={[0, eq.p]} b={[eq.q, eq.p]} color={CAL.ok} width={1.5} dashed />
                <ArrastreX e={e} x={90 + 30 * d} f={() => 3} min={60} max={120} paso={30} color={CAL.f} label={`Curva de demanda: ${d === 0 ? "quieta" : d > 0 ? "derecha" : "izquierda"}`} onChange={(x) => mueveCurva(0, (x - 90) / 30)} />
                <ArrastreX e={e} x={90 + 30 * o} f={() => 6} min={60} max={120} paso={30} color={CAL.g} label={`Curva de oferta: ${o === 0 ? "quieta" : o > 0 ? "derecha" : "izquierda"}`} onChange={(x) => mueveCurva(1, (x - 90) / 30)} />
              </>
            )}
          </Mercado>
        ),
      }}
    />
  );
}
