"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Bloque, CAL, Flecha, Hoja, Icono, Leccion, Marco, Pulsador, T, levelEmpresa, pulsable, tinte } from "./dibujo";
import { COSTES_1, INICIAL_1, POR_HORA_1, checkR1, renglones, siguiente, type R1 } from "./tema1";
import { Tx } from "./tema1-piezas";
import { A01_DOUBTS } from "./tema1-dudas";

/** Empresa; Tema 1; 1. Escasez, elección y coste de oportunidad. */

type State = R1 & { checked: boolean };
const INITIAL: State = { ...INICIAL_1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return Array.isArray(s.sillas) && s.sillas.length === 8 && s.sillas.every((v) => typeof v === "boolean") && (COSTES_1 as readonly string[]).includes(s.coste ?? "") ? { sillas: s.sillas, coste: s.coste!, checked: s.checked === true } : INITIAL;
};

function EscasezFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Necesidades sin límite y recursos limitados: escasez, y por eso hay que elegir">
      <Icono t="carrito" x={92} y={34} />
      <Bloque x={14} y={64} w={156} h={62} n="Necesidades" sub="sin límite" color={CAL.p} size={19} subSize={17} />
      <Icono t="monedas" x={90} y={192} />
      <Bloque x={14} y={220} w={156} h={62} n="Recursos" sub="limitados" color={CAL.f} size={19} subSize={17} />
      {beat >= 1 && (
        <>
          <Flecha x1={170} y1={95} x2={222} y2={164} codo={196} horizontal />
          <Flecha x1={170} y1={251} x2={222} y2={180} codo={196} horizontal />
          <Bloque x={226} y={138} w={104} h={68} n="Escasez" color={CAL.bad} size={20} />
        </>
      )}
      {beat >= 2 && (
        <>
          <Flecha x1={332} y1={172} x2={364} y2={172} />
          <Bloque x={368} y={138} w={104} h={68} n="Elección" color={CAL.ok} size={20} />
        </>
      )}
    </Hoja>
  );
}

function FactoresFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Tierra, trabajo y capital entran en la producción y salen bienes y servicios">
      <Icono t="campo" x={52} y={36} n="tierra" size={18} />
      <Icono t="operario" x={52} y={124} n="trabajo" size={18} />
      <Icono t="maquina" x={52} y={212} n="capital" size={18} />
      <Flecha x1={98} y1={36} x2={180} y2={104} codo={136} horizontal />
      <Flecha x1={98} y1={124} x2={180} y2={124} />
      <Flecha x1={98} y1={212} x2={180} y2={144} codo={136} horizontal />
      <Icono t="fabrica" x={232} y={118} s={1.5} n="producción" size={18} />
      <Flecha x1={284} y1={124} x2={350} y2={124} />
      <Icono t="caja" x={406} y={118} s={1.4} n="bienes y servicios" size={18} />
      {beat >= 1 && ["¿Qué producir?", "¿Cómo?", "¿Para quién?"].map((n, k) => <Bloque key={n} x={14 + k * 156} y={270} w={140} h={42} n={n} color={CAL.p} size={18} />)}
    </Hoja>
  );
}

function CosteFigure({ beat }: { beat: number }) {
  const op = [
    { n: "Dar una clase", v: "40 €", t: "documento" },
    { n: "Repartir pedidos", v: "30 €", t: "caja" },
    { n: "Estudiar", v: "elegido", t: "bombilla" },
  ] as const;
  return (
    <Hoja label="Una tarde libre con tres opciones. Al estudiar se renuncia a la mejor de las otras dos: 40 euros">
      <T x={240} y={24} size={20} bold>Una tarde libre: solo cabe una</T>
      {op.map((o, k) => {
        const c = k === 2 ? CAL.ok : beat >= 1 && k === 0 ? CAL.bad : CAL.axis;
        return (
          <g key={o.n} opacity={beat >= 1 && k === 1 ? 0.45 : 1}>
            <rect x={12 + k * 156} y={40} width={144} height={132} rx={10} fill={tinte(c)} stroke={c} strokeWidth={1.8} />
            <Icono t={o.t} x={84 + k * 156} y={76} />
            <T x={84 + k * 156} y={126} size={18} bold color={c}>{o.n}</T>
            <T x={84 + k * 156} y={154} size={21} bold color={c}>{o.v}</T>
          </g>
        );
      })}
      {beat >= 1 && <T x={240} y={206} size={20} bold color={CAL.bad}>coste de oportunidad = 40 €, no 70 €</T>}
      {beat >= 2 && (
        <>
          <Bloque x={12} y={234} w={222} h={62} n="Consumidores" sub="buscan utilidad o bienestar" color={CAL.p} />
          <Bloque x={246} y={234} w={222} h={62} n="Empresas" sub="buscan beneficio" color={CAL.f} />
        </>
      )}
    </Hoja>
  );
}

export default function A01Escasez() {
  const [state, setState] = useNotebookState("emp1-01", INITIAL, validate);
  const result = state.checked ? checkR1(state) : null;
  const h = state.sillas.filter(Boolean).length;
  return (
    <Leccion
      id="emp1-01"
      title="Escasez y coste de oportunidad"
      level={levelEmpresa(1)}
      dudas={A01_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "No hay para todo",
          eyebrow: "de qué trata la economía",
          figura: (beat) => <EscasezFigure beat={beat} />,
          textos: [
            <p key="a">Siempre se puede querer algo más, pero el dinero, el tiempo y los materiales se acaban.</p>,
            <p key="b">Esa diferencia es la <strong>escasez</strong>. Le pasa a una familia, a una empresa y a un país rico.</p>,
            <div key="c">
              <p>Como los recursos sirven para varias cosas, hay que <strong>elegir</strong>. La <strong>economía</strong> estudia cómo se asignan los recursos escasos para cubrir necesidades.</p>
              <Note>La microeconomía mira a familias, empresas y un mercado concreto. La macroeconomía, al país entero: paro, inflación, crecimiento.</Note>
            </div>,
          ],
        },
        {
          titulo: "Factores productivos y tres preguntas",
          eyebrow: "lo que entra y lo que sale",
          figura: (beat) => <FactoresFigure beat={beat} />,
          textos: [
            <div key="a">
              <p>Producir es combinar <strong>factores productivos</strong> para obtener bienes y servicios: <strong>tierra</strong> (recursos naturales), <strong>trabajo</strong> y <strong>capital</strong>.</p>
              <Note>Capital productivo son las máquinas y los edificios. El dinero para comprarlos es capital financiero.</Note>
            </div>,
            <p key="b">Toda sociedad responde a tres preguntas: <strong>qué</strong> producir y cuánto, <strong>cómo</strong> hacerlo y <strong>para quién</strong>.</p>,
          ],
        },
        {
          titulo: "El coste de oportunidad",
          eyebrow: "pregunta de examen",
          figura: (beat) => <CosteFigure beat={beat} />,
          textos: [
            <p key="a">Elegir una opción es dejar las demás. Si estudias esta tarde, no das la clase ni repartes pedidos.</p>,
            <p key="b">El <strong>coste de oportunidad</strong> es el valor de la <strong>mejor</strong> alternativa a la que se renuncia. Solo una: en una tarde no cabían las dos.</p>,
            <div key="c">
              <p>Los consumidores deciden buscando su <strong>utilidad</strong>; las empresas, su <strong>beneficio</strong>.</p>
              <Note tone="red">Los dos asumen siempre un coste de oportunidad, aunque no paguen nada.</Note>
            </div>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: el coste de oportunidad",
        lead: "Sirve para una decisión de una persona o de una empresa. Lo que se obtiene con la opción elegida no entra en el coste.",
        caption: "Es el valor de una sola alternativa: la mejor de las descartadas.",
        steps: [
          { tex: renglones("opciones: A; B; C"), reason: "Escribimos todas las opciones posibles con ese recurso." },
          { tex: renglones("elegida: A", "descartadas: B; C"), reason: "Separamos la elegida de las demás." },
          { tex: renglones("valor de B; valor de C"), reason: "Valoramos cada descartada en la misma unidad: euros, horas o unidades de producto." },
          { tex: String.raw`\text{coste de oportunidad} = \text{el mayor de los dos}`, reason: "Nos quedamos con la mejor. No se suman." },
          { tex: renglones("compensa si A vale más que ese coste"), reason: "Comparamos: la elección es buena si vale más que lo que se deja." },
        ],
      }}
      reto={{
        titulo: "Reto: ocho horas de taller",
        lead: "En una hora salen 3 sillas o 2 mesas. Sirve un pedido de 15 sillas y dedica el resto del día a mesas. Después, elige el coste de oportunidad del pedido.",
        caption: "Pulsa cada hora para cambiar lo que se fabrica, y la ficha de abajo.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: ocho horas de taller para repartir entre sillas y mesas" interactive>
            <T x={240} y={22} size={19} bold>Las ocho horas del taller</T>
            {state.sillas.map((v, k) => {
              const c = v ? CAL.f : CAL.g;
              const x = 12 + (k % 4) * 116;
              const y = 34 + Math.floor(k / 4) * 62;
              return (
                <g key={k} {...pulsable(`Hora ${k + 1}: ${v ? "sillas" : "mesas"}`, () => setState((s) => ({ ...s, sillas: s.sillas.map((u, i) => (i === k ? !u : u)), checked: false })))}>
                  <rect x={x} y={y} width={108} height={52} rx={8} fill={tinte(c)} stroke={c} strokeWidth={1.7} />
                  <T x={x + 54} y={y + 21} size={16} color={CAL.muted}>{`hora ${k + 1}`}</T>
                  <T x={x + 54} y={y + 43} size={20} bold color={c}>{v ? "sillas" : "mesas"}</T>
                </g>
              );
            })}
            <Marco x={12} y={166} w={222} h={66} n="Sillas" color={CAL.f}><T x={123} y={222} size={22} bold color={CAL.f}>{`${h * POR_HORA_1.sillas} de 15`}</T></Marco>
            <Marco x={246} y={166} w={222} h={66} n="Mesas" color={CAL.g}><T x={357} y={222} size={22} bold color={CAL.g}>{(8 - h) * POR_HORA_1.mesas}</T></Marco>
            <Tx x={14} y={280} size={19} anchor="start">El pedido cuesta renunciar a…</Tx>
            <Pulsador x={270} y={254} w={198} h={42} size={20} texto={state.coste} label="Coste de oportunidad" ok={result?.ok} onPress={() => setState((s) => ({ ...s, coste: siguiente(COSTES_1 as readonly string[], s.coste), checked: false }))} />
          </Hoja>
        ),
      }}
    />
  );
}
