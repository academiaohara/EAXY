"use client";

import { DraggablePoint, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Curva, Grafica } from "../uni-calc/grafica";
import { CAL, Flecha, Hoja, Icono, Leccion, T, levelEmpresa, q, tinte, type TipoIcono } from "./dibujo";
import { COSTE_5, INICIAL_5, MAXIMOS_5, checkR5, compran5 } from "./tema6";
import { F05_DOUBTS } from "./tema6-dudas";

/** Empresa; Tema 6; 5. El precio: suelo, techo, competencia y estrategias. */

type State = { p: number; checked: boolean };
const INITIAL: State = { p: INICIAL_5, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return Number.isInteger(s.p) && s.p! >= 1 && s.p! <= 30 ? { p: s.p!, checked: s.checked === true } : INITIAL;
};

function SueloTechoFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="El coste marca el precio mínimo; la demanda, el máximo; la competencia, la referencia">
      <rect x={96} y={236} width={360} height={66} fill={CAL.badTint} />
      <T x={276} y={284} size={20} color={CAL.bad}>aquí se pierde dinero</T>
      {beat >= 1 && (
        <>
          <rect x={96} y={24} width={360} height={50} fill={CAL.card} />
          <T x={276} y={52} size={20} color={CAL.muted}>aquí no compra nadie</T>
          <rect x={96} y={74} width={360} height={162} fill={CAL.okTint} />
          <path d="M 96 74 H 456" stroke={CAL.f} strokeWidth={3} />
          <T x={276} y={97} size={20} bold color={CAL.f}>demanda: precio máximo</T>
        </>
      )}
      <path d="M 96 236 H 456" stroke={CAL.bad} strokeWidth={3} />
      <T x={276} y={226} size={20} bold color={CAL.bad}>coste unitario: precio mínimo</T>
      {beat >= 2 && (
        <>
          <Icono t="etiqueta" x={170} y={152} s={1.1} />
          <Icono t="etiqueta" x={386} y={136} s={1.1} />
          <T x={278} y={140} size={20} bold color={CAL.g}>competencia:</T>
          <T x={278} y={163} size={20} bold color={CAL.g}>referencia</T>
        </>
      )}
      <Flecha x1={96} y1={304} x2={96} y2={14} width={2.4} />
      <T x={50} y={34} size={21} bold>precio</T>
    </Hoja>
  );
}

function NuevoFigure({ beat }: { beat: number }) {
  return (
    <Grafica
      label="Descremación: el precio empieza alto y baja. Penetración: empieza bajo"
      vista={{ xMin: 1e-6, xMax: 10, yMin: 0, yMax: 10 }}
      area={{ left: 28, right: 456, top: 26, bottom: 286 }}
      xMarcas={[]}
      yMarcas={[]}
      sinCuadricula
      xLabel=""
      yLabel=""
      overlay={(e) => (
        <>
          <T x={44} y={26} size={19} anchor="start" bold>precio</T>
          <T x={454} y={308} size={18} anchor="end" color={CAL.muted}>tiempo</T>
          <T x={q(e.X(3.1))} y={q(e.Y(8.1))} size={22} bold anchor="start" color={CAL.p}>descremación</T>
          <T x={q(e.X(3.1))} y={q(e.Y(7.2))} size={18} anchor="start" color={CAL.muted}>primero, quien paga más</T>
          {beat >= 1 && (
            <>
              <T x={q(e.X(5))} y={q(e.Y(1.5))} size={22} bold color={CAL.ok}>penetración</T>
              <T x={q(e.X(5))} y={q(e.Y(0.6))} size={18} color={CAL.muted}>muchos clientes cuanto antes</T>
            </>
          )}
        </>
      )}
    >
      {(e) => (
        <>
          <Curva e={e} f={(x) => (x < 2.5 ? 9 : x < 5 ? 6.6 : x < 7.5 ? 5.2 : 4.4)} from={0} to={10} color={CAL.p} width={3} />
          {beat >= 1 && <Curva e={e} f={(x) => 2.2 + 0.09 * x} from={0} to={10} color={CAL.ok} width={3} />}
        </>
      )}
    </Grafica>
  );
}

const FICHAS: readonly { n: string; t: TipoIcono; a: string; b: string }[] = [
  { n: "paquete", t: "caja", a: "menú completo,", b: "más barato" },
  { n: "cautivo", t: "documento", a: "impresora barata,", b: "tinta cara" },
  { n: "líder en pérdidas", t: "carrito", a: "leche muy barata", b: "para que entres" },
  { n: "descuento", t: "almacen", a: "por cantidad", b: "o pagar pronto" },
  { n: "discriminación", t: "familia", a: "entrada joven, 5 €;", b: "adulto, 8 €" },
  { n: "psicológico", t: "etiqueta", a: "9,99 €", b: "en vez de 10 €" },
];

function FichasFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Seis estrategias de precio con un ejemplo de cada una">
      {FICHAS.slice(0, beat >= 1 ? 6 : 3).map((f, k) => {
        const x = 6 + (k % 3) * 158;
        const y = 8 + Math.floor(k / 3) * 156;
        const c = k < 3 ? CAL.f : CAL.p;
        return (
          <g key={f.n}>
            <rect x={x} y={y} width={152} height={148} rx={9} fill={tinte(c)} stroke={c} strokeWidth={1.6} />
            <T x={x + 76} y={y + 24} size={20} bold color={c}>{f.n}</T>
            <Icono t={f.t} x={x + 76} y={y + 65} s={1.1} />
            <T x={x + 76} y={y + 115} size={18}>{f.a}</T>
            <T x={x + 76} y={y + 135} size={18}>{f.b}</T>
          </g>
        );
      })}
    </Hoja>
  );
}

const Y5 = (p: number) => q(296 - 8.6 * p);

export default function F05Precio() {
  const [state, setState] = useNotebookState("emp6-05", INITIAL, validate);
  const result = state.checked ? checkR5(state.p) : null;
  const c = result?.ok ? CAL.ok : CAL.p;
  const margen = state.p - COSTE_5;
  return (
    <Leccion
      id="emp6-05"
      title="El precio"
      level={levelEmpresa(6)}
      dudas={F05_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Un suelo y un techo",
          eyebrow: "coste, demanda y competencia",
          figura: (beat) => <SueloTechoFigure beat={beat} />,
          textos: [
            <p key="a">El precio es lo único del marketing mix que trae ingresos; lo demás son gastos. Su <strong>mínimo</strong> lo da el <strong>coste</strong> de cada unidad: por debajo se pierde dinero, y el beneficio va encima.</p>,
            <p key="b">El <strong>máximo</strong> lo da la <strong>demanda</strong>: lo que el cliente está dispuesto a pagar.</p>,
            <p key="c">Entre los dos, se mira a la <strong>competencia</strong>. Se puede cobrar lo mismo que ella, o más si el producto ofrece algo que el cliente nota.</p>,
          ],
        },
        {
          titulo: "Un producto nuevo",
          eyebrow: "empezar alto o empezar bajo",
          figura: (beat) => <NuevoFigure beat={beat} />,
          textos: [
            <div key="a">
              <p><strong>Descremación:</strong> se sale con un precio alto y se va bajando. Funciona con productos muy innovadores, como un móvil plegable.</p>
              <Note>En algunos apuntes se llama precio de selección.</Note>
            </div>,
            <p key="b"><strong>Penetración:</strong> se sale con un precio bajo para llegar rápido a mucha gente. Es lo que hace una plataforma de vídeo que acaba de abrir.</p>,
          ],
        },
        {
          titulo: "Seis estrategias que se confunden",
          eyebrow: "líneas de productos y ajustes",
          figura: (beat) => <FichasFigure beat={beat} />,
          textos: [
            <div key="a">
              <p>Cuando se venden varios productos: <strong>paquete</strong>, todo junto por menos; <strong>cautivo</strong>, barato lo principal y caro el complemento que necesita; <strong>líder en pérdidas</strong>, un gancho para que compres lo demás.</p>
            </div>,
            <div key="b">
              <p>Para ajustar el precio: <strong>descuentos</strong> por volumen o pronto pago; <strong>discriminación</strong>, precios distintos según el cliente o el momento; y precios <strong>psicológicos</strong>.</p>
              <Note>Un precio alto también es psicológico si se pone para transmitir calidad.</Note>
            </div>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: el precio desde el coste",
        lead: "Se conocen los costes fijos, el coste variable de cada unidad y el margen que se quiere ganar.",
        caption: "Lee bien si el margen es sobre el coste o sobre el precio: no da lo mismo.",
        steps: [
          { tex: String.raw`C_u = \frac{CF}{Q} + CV_u`, reason: "Repartimos los costes fijos entre las unidades y sumamos el coste variable de una." },
          { tex: String.raw`P = C_u \cdot (1 + m)`, reason: "Si el margen m es sobre el coste, se lo añadimos multiplicando." },
          { tex: String.raw`P = \frac{C_u}{1 - m}`, reason: "Si el margen m es sobre el precio de venta, dividimos." },
          { tex: String.raw`C_u \le P \le \text{precio máximo}`, reason: "Comprobamos que el cliente lo pagaría, y lo comparamos con el de la competencia." },
        ],
      }}
      reto={{
        titulo: "Reto: el precio que más gana",
        lead: "Cada barra es un cliente, con lo máximo que pagaría. Fabricar una unidad cuesta 10 €. Busca el precio con más beneficio en total.",
        caption: "Arrastra la línea del precio. Compran los clientes cuya barra llega hasta ella.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: ocho clientes, el coste y una línea de precio que se arrastra" interactive>
            <path d="M 14 296 H 466" stroke={CAL.axis} strokeWidth={1.6} />
            {MAXIMOS_5.map((m, k) => {
              const compra = m >= state.p;
              const color = compra ? CAL.ok : "#94a3b8";
              const x = 20 + k * 49;
              return (
                <g key={k}>
                  <rect x={x} y={Y5(m)} width={40} height={296 - Y5(m)} rx={4} fill={compra ? CAL.okTint : "#f1f5f9"} stroke={color} strokeWidth={1.6} />
                  <Gente5 x={x + 20} color={color} />
                  <T x={x + 20} y={Y5(m) - 6} size={18} bold color={compra ? CAL.ok : CAL.muted}>{m} €</T>
                </g>
              );
            })}
            <path d={`M 14 ${Y5(COSTE_5)} H 418`} stroke={CAL.bad} strokeWidth={2} strokeDasharray="7 5" />
            <T x={422} y={Y5(COSTE_5) + 22} size={18} bold anchor="start" color={CAL.bad}>coste</T>
            <path d={`M 14 ${Y5(state.p)} H 446`} stroke={c} strokeWidth={2.6} />
            <DraggablePoint
              x={446}
              y={Y5(state.p)}
              label={`Precio: ${state.p} €`}
              color={c}
              step={8.6}
              onMove={(_, y) => {
                const p = Math.min(30, Math.max(1, Math.round((296 - y) / 8.6)));
                if (p !== state.p) setState({ p, checked: false });
              }}
            />
            <rect x={236} y={6} width={238} height={62} rx={9} fill={tinte(c)} stroke={c} strokeWidth={1.4} />
            <T x={355} y={30} size={20} bold color={c}>precio {state.p} €; compran {compran5(state.p)}</T>
            <T x={355} y={55} size={20} color={c}>margen por unidad: {String(margen).replace("-", "−")} €</T>
          </Hoja>
        ),
      }}
    />
  );
}

/** Persona al pie de su barra. */
function Gente5({ x, color }: { x: number; color: string }) {
  return (
    <g transform={`translate(${x} 280) scale(1.2)`} fill={color}>
      <path d="M -6 10 V 5 A 6 6 0 0 1 6 5 V 10 Z" />
      <circle cx={0} cy={-5} r={4} />
    </g>
  );
}
