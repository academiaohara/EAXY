"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Flecha, Hoja, Icono, Leccion, Marco, T, levelEmpresa, pulsable, tinte, type TipoIcono } from "./dibujo";
import { LADOS_1, TAREAS_1, checkR1, renglones } from "./tema6";
import { F01_DOUBTS } from "./tema6-dudas";

/** Empresa; Tema 6; 1. El sistema de marketing: qué es, qué no es y sus dos mitades. */

type State = { l: number[]; checked: boolean };
const INITIAL: State = { l: TAREAS_1.map(() => 0), checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return Array.isArray(s.l) && s.l.length === TAREAS_1.length && s.l.every((v) => [0, 1, 2].includes(v)) ? { l: s.l, checked: s.checked === true } : INITIAL;
};

const TRABAJOS: readonly [TipoIcono, string][] = [["lupa", "averigua"], ["caja", "diseña"], ["etiqueta", "pone precio"], ["camion", "reparte"], ["megafono", "comunica"]];

function PuenteFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="El marketing une la empresa con sus clientes">
      <Icono t="fabrica" x={70} y={86} s={1.6} n="empresa" size={20} />
      <Icono t="familia" x={410} y={86} s={1.6} n="clientes" size={20} />
      <T x={240} y={36} size={19} bold color={CAL.p}>necesidades</T>
      <Flecha x1={342} y1={46} x2={138} y2={46} color={CAL.p} />
      <T x={240} y={82} size={19} bold color={CAL.f}>productos</T>
      <Flecha x1={138} y1={92} x2={342} y2={92} color={CAL.f} />
      <T x={240} y={128} size={19} bold color={CAL.ok}>cobros</T>
      <Flecha x1={342} y1={138} x2={138} y2={138} color={CAL.ok} />
      {beat >= 1 && (
        <>
          <rect x={10} y={182} width={460} height={124} rx={10} fill={CAL.card} stroke={CAL.cardBorder} strokeWidth={1.5} />
          <T x={240} y={206} size={18} bold>lo que hace el marketing</T>
          {TRABAJOS.map(([t, n], k) => <Icono key={t} t={t} x={56 + k * 92} y={244} s={0.95} n={n} size={18} />)}
        </>
      )}
    </Hoja>
  );
}

function BarrasFigure({ beat }: { beat: number }) {
  const barra = (x0: number, x1: number, y: number, n: string, color: string) => (
    <g key={n}>
      <rect x={x0} y={y} width={x1 - x0} height={44} rx={8} fill={tinte(color)} stroke={color} strokeWidth={1.8} />
      <T x={(x0 + x1) / 2} y={y + 29} size={21} bold color={color}>{n}</T>
    </g>
  );
  return (
    <Hoja label="El marketing empieza antes que las ventas y la publicidad, y acaba después">
      {([["lupa", "necesidad"], ["caja", "producto"], ["monedas", "venta"], ["persona", "posventa"]] as const).map(([t, n], k) => (
        <g key={n}>
          <Icono t={t} x={72 + k * 112} y={34} s={0.95} n={n} size={18} />
          {k > 0 && <path d={`M ${16 + k * 112} 88 V 276`} stroke={CAL.grid} strokeWidth={1.5} strokeDasharray="5 5" />}
        </g>
      ))}
      {barra(20, 460, 98, "marketing", CAL.f)}
      {barra(244, 348, 158, "ventas", CAL.ok)}
      {beat >= 1 && barra(180, 348, 218, "publicidad", CAL.g)}
      <Flecha x1={20} y1={286} x2={460} y2={286} />
      <T x={452} y={308} size={17} anchor="end" color={CAL.muted}>tiempo</T>
    </Hoja>
  );
}

function DosMitadesFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Marketing estratégico: analizar. Marketing operativo: decidir el marketing mix">
      <Marco x={10} y={14} w={196} h={236} n="Estratégico" color={CAL.p} size={21}>
        <Icono t="lupa" x={108} y={92} s={1.35} />
        <T x={108} y={156} size={19}>estudiar el entorno</T>
        <T x={108} y={184} size={19}>detectar necesidades</T>
        <T x={108} y={212} size={19}>elegir a quién vender</T>
      </Marco>
      <T x={108} y={284} size={20} bold color={CAL.p}>antes: analizar</T>
      {beat >= 1 && (
        <>
          <Flecha x1={212} y1={132} x2={250} y2={132} width={3} />
          <Marco x={256} y={14} w={214} h={236} n="Operativo" color={CAL.f} size={21}>
            <Icono t="caja" x={306} y={80} s={1.05} n="producto" size={18} />
            <Icono t="etiqueta" x={412} y={80} s={1.05} n="precio" size={18} />
            <Icono t="camion" x={306} y={182} s={1.05} n="distribución" size={17} />
            <Icono t="megafono" x={412} y={182} s={1.05} n="comunicación" size={17} />
          </Marco>
          <T x={363} y={284} size={20} bold color={CAL.f}>después: decidir</T>
        </>
      )}
    </Hoja>
  );
}

export default function F01Sistema() {
  const [state, setState] = useNotebookState("emp6-01", INITIAL, validate);
  const result = state.checked ? checkR1(state.l) : null;
  return (
    <Leccion
      id="emp6-01"
      title="El sistema de marketing"
      level={levelEmpresa(6)}
      dudas={F01_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Un puente con el cliente",
          eyebrow: "qué es el marketing",
          figura: (beat) => <PuenteFigure beat={beat} />,
          textos: [
            <p key="a">El <strong>marketing</strong>, o comercialización, conecta la producción con el cliente. Parte de lo que este necesita y acaba convirtiendo los productos en cobros.</p>,
            <p key="b">Piensa en una fábrica de mochilas. Antes de coser ninguna, alguien averigua qué se busca; después se diseña, se le pone precio, se lleva a las tiendas y se da a conocer.</p>,
          ],
        },
        {
          titulo: "Ni ventas ni publicidad",
          eyebrow: "dos confusiones frecuentes",
          figura: (beat) => <BarrasFigure beat={beat} />,
          textos: [
            <p key="a"><strong>Vender</strong> pone el acento en el vendedor: dar salida a lo que ya está hecho. El <strong>marketing</strong> lo pone en el comprador. Incluye las ventas, pero empieza antes y acaba después.</p>,
            <div key="b">
              <p>La <strong>publicidad</strong> es solo una de sus herramientas de comunicación.</p>
              <Note>Un buen anuncio no arregla un producto que nadie necesita.</Note>
            </div>,
          ],
        },
        {
          titulo: "Estratégico y operativo",
          eyebrow: "primero analizar, después decidir",
          figura: (beat) => <DosMitadesFigure beat={beat} />,
          textos: [
            <p key="a">El <strong>marketing estratégico</strong> estudia el entorno y el mercado, detecta necesidades y orienta a la empresa hacia los clientes que puede atender.</p>,
            <div key="b">
              <p>El <strong>marketing operativo</strong> toma decisiones concretas: el <strong>marketing mix</strong>. Son cuatro: producto, precio, distribución y comunicación.</p>
              <Note>Las cuatro tienen que encajar. Un perfume de lujo no se vende a 3 € en una gasolinera.</Note>
            </div>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se hace: un plan de marketing",
        lead: "Una empresa quiere sacar un producto nuevo. Estos son los pasos, en orden.",
        caption: "Los dos primeros son estratégicos; los dos siguientes, operativos.",
        steps: [
          { tex: renglones("mercado: clientes, rivales, entorno"), reason: "Estudiamos el mercado y buscamos una necesidad mal atendida." },
          { tex: renglones("segmento y posición"), reason: "Elegimos a qué clientes nos dirigimos y cómo queremos que nos vean." },
          { tex: renglones("producto; precio; distribución; comunicación"), reason: "Decidimos el marketing mix para esos clientes." },
          { tex: renglones("ventas y opiniones: vuelta a empezar"), reason: "Medimos el resultado y corregimos lo que falle." },
        ],
      }}
      reto={{
        titulo: "Reto: antes o después",
        lead: "Una marca de bicicletas prepara un modelo nuevo. Lleva cada tarea a su lado: marketing estratégico u operativo.",
        caption: "Pulsa una tarea para moverla: izquierda, derecha y centro.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: seis tareas entre el marketing estratégico y el operativo" interactive>
            <rect x={4} y={4} width={232} height={312} rx={10} fill={CAL.pTint} opacity={0.6} />
            <rect x={244} y={4} width={232} height={312} rx={10} fill={CAL.fTint} opacity={0.8} />
            <T x={112} y={32} size={22} bold color={CAL.p}>estratégico</T>
            <T x={368} y={32} size={22} bold color={CAL.f}>operativo</T>
            {TAREAS_1.map((t, k) => {
              const l = state.l[k]!;
              const c = result?.ok ? CAL.ok : l === 0 ? CAL.muted : l === 1 ? CAL.p : CAL.f;
              const x = [140, 12, 268][l]!;
              const y = 46 + k * 45;
              return (
                <g key={t.t} {...pulsable(`${t.t}: ${LADOS_1[l]}`, () => setState((s) => ({ l: s.l.map((v, i) => (i === k ? (v + 1) % 3 : v)), checked: false })))}>
                  <rect x={x} y={y} width={200} height={37} rx={8} fill="#fff" stroke={c} strokeWidth={1.8} strokeDasharray={l === 0 ? "6 5" : undefined} />
                  <T x={x + 100} y={y + 25} size={18} bold color={c}>{t.t}</T>
                </g>
              );
            })}
          </Hoja>
        ),
      }}
    />
  );
}
