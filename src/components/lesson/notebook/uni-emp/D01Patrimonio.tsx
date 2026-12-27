"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Balance, CAL, Flecha, Hoja, Icono, Leccion, Marco, T, levelEmpresa, pulsable, tinte } from "./dibujo";
import { MASAS_1, PARTIDAS_1, checkR1, renglones } from "./tema4";
import { D01_DOUBTS } from "./tema4-dudas";

/** Empresa; Tema 4; 1. El patrimonio y sus masas. */

type State = { m: number[]; sel: number; checked: boolean };
const INITIAL: State = { m: PARTIDAS_1.map(() => -1), sel: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.m) && s.m.length === PARTIDAS_1.length && s.m.every((v) => Number.isInteger(v) && v >= -1 && v < MASAS_1.length);
  return ok ? { m: s.m!, sel: Number.isInteger(s.sel) && s.sel! >= 0 && s.sel! < PARTIDAS_1.length ? s.sel! : 0, checked: s.checked === true } : INITIAL;
};

function PatrimonioFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Balance de un taller de bicicletas: a la izquierda lo que tiene, a la derecha quién lo pagó">
      <Balance
        activo={[{ n: "Local", sub: "60 000 €", peso: 60 }, { n: "Herramientas", sub: "25 000 €", peso: 25 }, { n: "Dinero; 15 000 €", peso: 15 }]}
        financiacion={
          beat === 0
            ? [{ n: "¿Quién lo pagó?", peso: 1, color: CAL.muted }]
            : [
                beat >= 2 ? { n: "Socios", sub: "60 000 €", peso: 60, color: CAL.ok } : { n: "¿Y el resto?", peso: 60, color: CAL.muted },
                { n: "Banco", sub: "40 000 €", peso: 40, color: CAL.g },
              ]
        }
        size={20}
        subSize={17}
      />
    </Hoja>
  );
}

function PlazoFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Activo no corriente: más de un año. Activo corriente: menos de un año">
      <Marco x={14} y={14} w={452} h={138} n="No corriente; más de un año" color={CAL.f} size={20}>
        <Icono t="tienda" x={72} y={84} n="local" size={18} />
        <Icono t="maquina" x={184} y={84} n="máquinas" size={18} />
        <Icono t="camion" x={296} y={84} n="furgoneta" size={18} />
        <Icono t="documento" x={408} y={84} n="patentes" size={18} />
      </Marco>
      {beat >= 1 && (
        <Marco x={14} y={168} w={452} h={138} n="Corriente; menos de un año" color={CAL.ok} size={20}>
          <Icono t="caja" x={92} y={238} n="existencias" size={18} />
          <Icono t="persona" x={240} y={238} n="clientes que deben" size={18} />
          <Icono t="billetes" x={388} y={238} n="caja y banco" size={18} />
        </Marco>
      )}
    </Hoja>
  );
}

function OrigenFigure({ beat }: { beat: number }) {
  const fila = (y: number, n: string, sub: string, color: string) => (
    <g>
      <rect x={67} y={y + 4} width={316} height={82} rx={7} fill="#dbe3ec" />
      <rect x={64} y={y} width={316} height={82} rx={7} fill={tinte(color)} stroke={color} strokeWidth={1.7} />
      <T x={222} y={y + 36} size={21} bold color={color}>{n}</T>
      <T x={222} y={y + 62} size={18} color={CAL.muted}>{sub}</T>
    </g>
  );
  return (
    <Hoja label="Patrimonio neto, pasivo no corriente y pasivo corriente, según cuándo hay que devolverlos">
      {fila(18, "Patrimonio neto", "capital; reservas; resultado", CAL.ok)}
      <T x={394} y={64} size={17} bold anchor="start" color={CAL.ok}>nunca</T>
      {beat >= 1 && (
        <>
          {fila(118, "Pasivo no corriente", "préstamo a 5 años", CAL.g)}
          <T x={394} y={164} size={17} bold anchor="start" color={CAL.g}>años</T>
        </>
      )}
      {beat >= 2 && (
        <>
          {fila(218, "Pasivo corriente", "proveedores; nómina pendiente", CAL.bad)}
          <T x={394} y={264} size={17} bold anchor="start" color={CAL.bad}>meses</T>
          <Flecha x1={36} y1={24} x2={36} y2={296} width={3} />
        </>
      )}
    </Hoja>
  );
}

/** Sitio de cada masa en el balance del reto. */
const SITIOS = [
  { x: 10, y: 8, h: 96, c: CAL.f },
  { x: 10, y: 104, h: 96, c: CAL.f },
  { x: 240, y: 8, h: 64, c: CAL.f },
  { x: 240, y: 72, h: 64, c: CAL.f },
  { x: 240, y: 136, h: 64, c: CAL.f },
] as const;

export default function D01Patrimonio() {
  const [state, setState] = useNotebookState("emp4-01", INITIAL, validate);
  const result = state.checked ? checkR1(state.m) : null;
  const coloca = (masa: number) =>
    setState((s) => {
      const m = s.m.map((v, k) => (k === s.sel ? masa : v));
      const libre = m.indexOf(-1);
      return { m, sel: libre < 0 ? s.sel : libre, checked: false };
    });
  return (
    <Leccion
      id="emp4-01"
      title="El patrimonio y sus masas"
      level={levelEmpresa(4)}
      dudas={D01_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Lo que tiene y quién lo pagó",
          eyebrow: "activo, pasivo y patrimonio neto",
          figura: (beat) => <PatrimonioFigure beat={beat} />,
          textos: [
            <p key="a">El <strong>activo</strong> son los bienes y los derechos de cobro de la empresa: en qué está invertido el dinero. Este taller de bicicletas tiene 100 000 €.</p>,
            <p key="b">El <strong>pasivo</strong> es lo que debe. El banco puso 40 000 € y habrá que devolvérselos.</p>,
            <div key="c">
              <p>El <strong>patrimonio neto</strong> es el resto: lo que quedaría para los socios después de pagar las deudas.</p>
              <Note>Activo = patrimonio neto + pasivo. Todo euro invertido ha salido de algún sitio.</Note>
            </div>,
          ],
        },
        {
          titulo: "El activo, según el plazo",
          eyebrow: "la frontera es un año",
          figura: (beat) => <PlazoFigure beat={beat} />,
          textos: [
            <p key="a">El <strong>activo no corriente</strong> se queda más de un año. Puede ser material, como un local; intangible, como una patente, o financiero, como un préstamo a largo plazo a un empleado.</p>,
            <div key="b">
              <p>El <strong>activo corriente</strong> se convierte en dinero en menos de un año: existencias, facturas por cobrar y dinero.</p>
              <Note tone="red">Un cliente que debe es activo. Un proveedor al que se debe es pasivo. Es el error más repetido.</Note>
            </div>,
          ],
        },
        {
          titulo: "De dónde sale el dinero",
          eyebrow: "ordenado por cuándo hay que devolverlo",
          figura: (beat) => <OrigenFigure beat={beat} />,
          textos: [
            <p key="a">El patrimonio neto no se devuelve. Son el <strong>capital</strong> que pusieron los socios, las <strong>reservas</strong>, que son beneficios no repartidos, y el resultado del año.</p>,
            <p key="b">El <strong>pasivo no corriente</strong> son deudas a más de un año. Con el patrimonio neto forma los <strong>capitales permanentes</strong>.</p>,
            <p key="c">El <strong>pasivo corriente</strong> son deudas que vencen en menos de un año: proveedores, nóminas pendientes, impuestos por pagar.</p>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se hace: clasificar una partida",
        lead: "Te dan una lista de partidas y hay que ordenarlas por masas. Con tres preguntas basta.",
        caption: "Compras, ventas, salarios y alquileres no van en el balance: son gastos e ingresos del año.",
        steps: [
          { tex: renglones("¿balance o resultado?"), reason: "Apartamos los gastos y los ingresos, como ventas o alquileres: van a la cuenta de resultados." },
          { tex: renglones("tiene o le deben: activo", "debe: pasivo", "es de los socios: patrimonio neto"), reason: "Decidimos el lado del balance." },
          { tex: renglones("más de un año: no corriente", "menos de un año: corriente"), reason: "Miramos el plazo, tanto en el activo como en el pasivo." },
        ],
      }}
      reto={{
        titulo: "Reto: cada partida en su masa",
        lead: "Coloca las ocho partidas en el balance de una empresa de reparto.",
        caption: "Pulsa una partida de abajo y, después, la masa a la que va. Para moverla, vuelve a pulsarla.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: colocar ocho partidas en las cinco masas del balance" interactive>
            <rect x={13} y={12} width={460} height={192} fill="#dbe3ec" />
            {SITIOS.map((s, k) => {
              const dentro = PARTIDAS_1.filter((_, i) => state.m[i] === k).map((p) => p.n);
              const c = result?.ok ? CAL.ok : s.c;
              return (
                <g key={k} {...pulsable(`Masa «${MASAS_1[k]}»`, () => coloca(k))}>
                  <rect x={s.x} y={s.y} width={230} height={s.h} fill={tinte(c)} stroke={c} strokeWidth={1.6} />
                  <T x={s.x + 115} y={s.y + 20} size={18} bold color={c}>{MASAS_1[k]}</T>
                  {[0, 1, 2].map((r) => dentro.length > r * 3 && <T key={r} x={s.x + 115} y={s.y + 38 + r * 15 + (s.h > 90 ? 6 : 0)} size={16}>{dentro.slice(r * 3, r * 3 + 3).join("; ")}</T>)}
                </g>
              );
            })}
            {PARTIDAS_1.map((p, k) => {
              const puesta = state.m[k]! >= 0;
              const activa = state.sel === k;
              const c = result?.ok ? CAL.ok : puesta && !activa ? CAL.muted : CAL.p;
              const x = 10 + (k % 4) * 110;
              const w = k % 4 === 3 ? 130 : 104;
              const y = 218 + Math.floor(k / 4) * 48;
              return (
                <g key={p.n} {...pulsable(`Partida «${p.n}»: ${puesta ? MASAS_1[state.m[k]!] : "sin colocar"}`, () => setState((s) => ({ ...s, sel: k, checked: false })))}>
                  <rect x={x} y={y} width={w} height={40} rx={7} fill={activa ? CAL.pTint : "#fff"} stroke={c} strokeWidth={activa ? 2.8 : 1.5} strokeDasharray={puesta ? undefined : "5 4"} />
                  <T x={x + w / 2} y={y + 26} size={16} bold color={c}>{p.n}</T>
                </g>
              );
            })}
          </Hoja>
        ),
      }}
    />
  );
}
