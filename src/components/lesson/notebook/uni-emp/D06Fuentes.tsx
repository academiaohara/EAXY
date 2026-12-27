"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Bloque, CAL, Hoja, Icono, Leccion, T, Tabla, levelEmpresa, pulsable, tinte } from "./dibujo";
import { FUENTES_6, NECESIDADES_6, checkR6, renglones } from "./tema4";
import { D06_DOUBTS } from "./tema4-dudas";

/** Empresa; Tema 4; 6. Fuentes de financiación. */

type State = { f: number[]; sel: number; checked: boolean };
const INITIAL: State = { f: NECESIDADES_6.map(() => -1), sel: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.f) && s.f.length === NECESIDADES_6.length && s.f.every((v) => Number.isInteger(v) && v >= -1 && v < FUENTES_6.length);
  return ok ? { f: s.f!, sel: Number.isInteger(s.sel) && s.sel! >= 0 && s.sel! < NECESIDADES_6.length ? s.sel! : 0, checked: s.checked === true } : INITIAL;
};

function OrigenFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Fuentes propias y ajenas, internas y externas">
      <T x={58} y={108} size={20} bold color={CAL.ok}>Propia</T>
      <T x={58} y={130} size={17} color={CAL.muted}>no se devuelve</T>
      <T x={58} y={234} size={20} bold color={CAL.g}>Ajena</T>
      <T x={58} y={256} size={17} color={CAL.muted}>se devuelve</T>
      {beat >= 1 && (
        <>
          <T x={206} y={36} size={20} bold color={CAL.f}>Interna</T>
          <T x={378} y={36} size={20} bold color={CAL.f}>Externa</T>
        </>
      )}
      <Bloque x={124} y={56} w={164} h={112} n="Reservas" sub="beneficio no repartido" color={CAL.ok} size={21} subSize={16} />
      <Bloque x={298} y={56} w={164} h={112} n="Capital" sub="lo ponen los socios" color={CAL.ok} size={21} subSize={16} />
      <rect x={124} y={184} width={164} height={112} rx={7} fill="none" stroke={CAL.muted} strokeWidth={1.4} strokeDasharray="6 5" />
      <T x={206} y={246} size={18} color={CAL.muted}>no hay</T>
      <Bloque x={298} y={184} w={164} h={112} n="Deudas" sub="bancos; proveedores" color={CAL.g} size={21} subSize={16} />
    </Hoja>
  );
}

function LargoFigure({ beat }: { beat: number }) {
  const deposito = (x: number, titulo: string, usado: number, color: string, pie: string) => (
    <g>
      <T x={x} y={24} size={20} bold color={color}>{titulo}</T>
      <rect x={x - 70} y={36} width={140} height={120} rx={5} fill="#fff" stroke={CAL.axis} strokeWidth={1.7} />
      <rect x={x - 69} y={36 + 120 * (1 - usado)} width={138} height={120 * usado - 1} fill={tinte(color)} stroke={color} strokeWidth={1.6} />
      <T x={x} y={36 + 120 * (1 - usado / 2) + 6} size={19} bold color={color}>{usado === 1 ? "60 000 €" : "usa 20 000 €"}</T>
      {usado < 1 && <T x={x} y={82} size={18} color={CAL.muted}>límite: 60 000 €</T>}
      <T x={x} y={178} size={18}>{pie}</T>
    </g>
  );
  return (
    <Hoja label="Un préstamo cobra intereses por todo lo prestado; un crédito, solo por lo que se usa">
      {deposito(120, "Préstamo", 1, CAL.g, "intereses por todo")}
      {beat >= 1 && deposito(360, "Crédito", 1 / 3, CAL.p, "intereses por lo usado")}
      {beat >= 2 && (
        <>
          <path d="M 20 194 H 460" stroke={CAL.grid} strokeWidth={1.6} />
          <Icono t="camion" x={120} y={232} n="Leasing" size={19} color={CAL.f} />
          <T x={120} y={298} size={17} color={CAL.muted}>alquiler con opción de compra</T>
          <Icono t="documento" x={360} y={232} n="Obligaciones" size={19} color={CAL.f} />
          <T x={360} y={298} size={17} color={CAL.muted}>muchos prestamistas a la vez</T>
        </>
      )}
    </Hoja>
  );
}

function CortoFigure({ beat }: { beat: number }) {
  const filas = [["Crédito comercial", "el proveedor", "el proveedor"], ["Descuento", "el banco", "la empresa"], ["Factoring", "el factor", "el factor"]];
  return (
    <Hoja label="Quién pone el dinero y quién corre el riesgo en el crédito comercial, el descuento y el factoring">
      <Icono t="tienda" x={66} y={38} n="cliente" size={17} />
      <Icono t="documento" x={240} y={38} n="factura a 60 días" size={17} />
      <Icono t="fabrica" x={414} y={38} n="empresa" size={17} />
      <path d="M 106 38 H 212 M 268 38 H 374" stroke={CAL.muted} strokeWidth={1.8} strokeDasharray="6 5" />
      <Tabla
        x={14}
        y={106}
        rh={46}
        size={19}
        headSize={18}
        cols={[{ w: 162, head: "Fuente" }, { w: 138, head: "Pone el dinero" }, { w: 152, head: "Pierde si no pagan" }]}
        filas={filas.slice(0, beat + 1)}
        tono={(i, j) => (j === 2 ? { fill: CAL.badTint, color: CAL.bad } : j === 1 ? { fill: CAL.okTint, color: CAL.ok } : undefined)}
      />
    </Hoja>
  );
}

export default function D06Fuentes() {
  const [state, setState] = useNotebookState("emp4-06", INITIAL, validate);
  const result = state.checked ? checkR6(state.f) : null;
  const une = (fuente: number) =>
    setState((s) => {
      const f = s.f.map((v, k) => (k === s.sel ? fuente : v));
      const libre = f.indexOf(-1);
      return { f, sel: libre < 0 ? s.sel : libre, checked: false };
    });
  const Y = (k: number) => 10 + k * 61;
  return (
    <Leccion
      id="emp4-06"
      title="Fuentes de financiación"
      level={levelEmpresa(4)}
      dudas={D06_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Dos preguntas para clasificarlas",
          eyebrow: "propia o ajena; interna o externa",
          figura: (beat) => <OrigenFigure beat={beat} />,
          textos: [
            <p key="a">¿Hay que devolverlo? Si no, es financiación <strong>propia</strong>: capital y reservas. Si sí, es <strong>ajena</strong>: las deudas.</p>,
            <div key="b">
              <p>¿De dónde salió? Las reservas las genera la propia empresa: son financiación <strong>interna</strong>. El resto viene de fuera, también el capital.</p>
              <Note>Una sociedad guarda cada año el 10 % del beneficio como reserva legal, hasta que esta llega al 20 % del capital.</Note>
            </div>,
          ],
        },
        {
          titulo: "A largo plazo",
          eyebrow: "préstamo, crédito, leasing y obligaciones",
          figura: (beat) => <LargoFigure beat={beat} />,
          textos: [
            <p key="a">En un <strong>préstamo</strong>, el banco entrega todo el dinero al principio. Se pagan intereses por todo lo prestado que quede por devolver.</p>,
            <p key="b">En un <strong>crédito</strong>, el banco pone un límite. Se saca lo que hace falta y se pagan intereses solo por eso. A cambio, el tipo suele ser más alto.</p>,
            <p key="c">En el <strong>leasing</strong> se alquila un bien y al final se puede comprar. Las <strong>obligaciones</strong> reparten un préstamo grande entre muchos inversores: cobran un interés fijado, mientras que el dividendo de una acción no es seguro.</p>,
          ],
        },
        {
          titulo: "A corto plazo",
          eyebrow: "¿quién corre el riesgo?",
          figura: (beat) => <CortoFigure beat={beat} />,
          textos: [
            <p key="a"><strong>Crédito comercial</strong>: el proveedor entrega ya y cobra dentro de 60 días. Parece gratis, pero se pierde el descuento por pagar al contado.</p>,
            <p key="b"><strong>Descuento</strong>: el banco adelanta el importe de las facturas y se queda intereses y comisiones. Si el cliente no paga, el banco se lo reclama a la empresa.</p>,
            <div key="c">
              <p><strong>Factoring</strong>: la empresa vende sus facturas a otra, el factor, que las cobra y asume el impago.</p>
              <Note>También existe el factoring «con recurso», en el que el riesgo sigue en la empresa. En la asignatura se estudia el otro.</Note>
            </div>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se hace: elegir la fuente",
        lead: "Una empresa necesita dinero para algo concreto. Hay que proponer una fuente y justificarla.",
        caption: "Regla de fondo: lo que se va a usar años no se paga con deudas que vencen en meses.",
        steps: [
          { tex: renglones("¿para cuánto tiempo?"), reason: "Ajustamos el plazo: lo no corriente, con capitales permanentes; lo corriente, con deuda a corto." },
          { tex: renglones("importe conocido: préstamo", "importe que cambia: crédito"), reason: "Si es del banco, miramos si se necesita todo de golpe o a ratos." },
          { tex: renglones("¿basta con usarlo? leasing"), reason: "Si es un equipo que quizá no interese comprar, pensamos en alquilarlo." },
          { tex: renglones("facturas por cobrar: descuento o factoring"), reason: "Si ya se ha vendido y falta cobrar, adelantamos el cobro y decidimos quién asume el impago." },
        ],
      }}
      reto={{
        titulo: "Reto: a cada necesidad, su fuente",
        lead: "Une las cinco necesidades de esta empresa con la fuente que mejor les va.",
        caption: "Pulsa una necesidad y, después, una fuente. La línea se puede cambiar.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: unir cinco necesidades con cinco fuentes de financiación" interactive>
            {state.f.map((f, k) => f >= 0 && <path key={k} d={`M 206 ${Y(k) + 26} C 254 ${Y(k) + 26} 264 ${Y(f) + 26} 312 ${Y(f) + 26}`} fill="none" stroke={result?.ok ? CAL.ok : CAL.p} strokeWidth={2.6} />)}
            {NECESIDADES_6.map((e, k) => {
              const activa = state.sel === k && !result?.ok;
              const c = result?.ok ? CAL.ok : activa ? CAL.p : CAL.axis;
              return (
                <g key={k} {...pulsable(`Necesidad «${e.t.join(" ")}»: ${state.f[k]! >= 0 ? FUENTES_6[state.f[k]!] : "sin unir"}`, () => setState((s) => ({ ...s, sel: k, checked: false })))}>
                  <rect x={8} y={Y(k)} width={198} height={52} rx={8} fill={activa ? CAL.pTint : "#fff"} stroke={c} strokeWidth={activa ? 2.8 : 1.5} />
                  <T x={107} y={Y(k) + 22} size={17}>{e.t[0]}</T>
                  <T x={107} y={Y(k) + 42} size={17}>{e.t[1]}</T>
                  <circle cx={206} cy={Y(k) + 26} r={4.5} fill={c} />
                </g>
              );
            })}
            {FUENTES_6.map((t, k) => (
              <g key={t} {...pulsable(`Fuente «${t}»`, () => une(k))}>
                <rect x={312} y={Y(k)} width={160} height={52} rx={8} fill={result?.ok ? CAL.okTint : CAL.fTint} stroke={result?.ok ? CAL.ok : CAL.f} strokeWidth={1.7} />
                <T x={392} y={Y(k) + 33} size={19} bold color={result?.ok ? CAL.ok : CAL.f}>{t}</T>
                <circle cx={312} cy={Y(k) + 26} r={4.5} fill={result?.ok ? CAL.ok : CAL.f} />
              </g>
            ))}
          </Hoja>
        ),
      }}
    />
  );
}
