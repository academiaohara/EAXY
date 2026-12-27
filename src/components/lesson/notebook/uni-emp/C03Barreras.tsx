"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { ArrastreX, BandaX, Curva, Grafica, Horizontal, Punto, Segmento, type Marca } from "../uni-calc/grafica";
import { CAL, Flecha, Hoja, Icono, Leccion, Pulsador, T, levelEmpresa, n } from "./dibujo";
import { INICIAL_3, PLANTA_3, TIPOS_3, checkR3, costeMedio, siguiente, type R3 } from "./tema3";
import { C03_DOUBTS } from "./tema3-dudas";

/** Empresa; Tema 3; 3. Barreras de entrada y de salida. */

type State = R3 & { checked: boolean };
const INITIAL: State = { ...INICIAL_3, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Number.isInteger(s.q) && s.q! >= PLANTA_3.min && s.q! <= PLANTA_3.max && (TIPOS_3 as readonly string[]).includes(s.tipo as string);
  return ok ? { q: s.q!, tipo: s.tipo!, checked: s.checked === true } : INITIAL;
};

const LADRILLOS = ["concesión", "licencia", "patente"];

function MuroFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Una empresa quiere entrar en un sector y una barrera se lo impide">
      <Icono t="tienda" x={66} y={150} s={1.6} n="quiere entrar" size={19} />
      <Flecha x1={118} y1={150} x2={154} y2={150} color={CAL.bad} width={3} />
      {[0, 1, 2].map((k) => (
        <g key={k}>
          <rect x={162} y={74 + k * 56} width={132} height={52} rx={4} fill={CAL.badTint} stroke={CAL.bad} strokeWidth={1.8} />
          {beat >= 1 && <T x={228} y={107 + k * 56} size={21} bold color={CAL.bad}>{LADRILLOS[k]}</T>}
        </g>
      ))}
      <T x={228} y={56} size={20} bold color={CAL.bad}>barrera de entrada</T>
      <rect x={312} y={74} width={156} height={164} rx={12} fill={CAL.fTint} stroke={CAL.f} strokeWidth={1.8} />
      <T x={390} y={56} size={20} bold color={CAL.f}>sector</T>
      <Icono t="fabrica" x={390} y={116} s={1.2} />
      <Icono t="fabrica" x={390} y={186} s={1.2} />
      {beat >= 2 && <T x={240} y={282} size={20} bold color={CAL.bad}>ruta de autobús en exclusiva: nadie más puede hacerla</T>}
    </Hoja>
  );
}

const xMarcas: Marca[] = [5, 10, 15, 20].map((v) => ({ v, label: String(v) }));
const yMarcas: Marca[] = [8, 14, 20, 30].map((v) => ({ v, label: String(v) }));
const VISTA = { xMin: 0, xMax: 21, yMin: 0, yMax: 44 };
const AREA = { left: 40, right: 462, top: 22, bottom: 284 };

function EscalaFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Curva del coste por unidad: baja al aumentar la producción" vista={VISTA} area={AREA} xLabel="" yLabel="" xMarcas={[]} yMarcas={[]} overlay={() => (
      <>
        <T x={50} y={26} size={17} bold anchor="start">coste por unidad</T>
        <T x={462} y={306} size={17} bold anchor="end">cantidad producida</T>
        <T x={146} y={124} size={18} bold anchor="start" color={CAL.bad}>pequeña: caro</T>
        <T x={388} y={202} size={18} bold color={CAL.ok}>grande: barato</T>
        {beat >= 1 && <T x={256} y={62} size={18} bold anchor="start" color={CAL.muted}>+ marca; capital; tiendas</T>}
      </>
    )}>
      {(e) => (
        <>
          <Curva e={e} f={costeMedio} from={2} to={20.5} />
          <Punto e={e} x={3} y={costeMedio(3)} color={CAL.bad} r={7} />
          <Punto e={e} x={17} y={costeMedio(17)} color={CAL.ok} r={7} />
        </>
      )}
    </Grafica>
  );
}

function SalidaFigure({ beat }: { beat: number }) {
  const barra = (x: number, venta: number, color: string) => (
    <g>
      <rect x={x} y={78} width={70} height={150} fill={CAL.card} stroke="#94a3b8" strokeWidth={1.5} strokeDasharray="5 4" />
      <rect x={x} y={228 - venta * 1.5} width={70} height={venta * 1.5} fill={color} stroke="#334155" strokeWidth={1.4} />
      <T x={x + 35} y={68} size={17} color={CAL.muted}>costó 100</T>
      <T x={x + 35} y={venta > 30 ? 184 : 204} size={19} bold color={venta > 30 ? "#fff" : color}>{`vale ${venta}`}</T>
    </g>
  );
  return (
    <Hoja label="Valor de reventa de una furgoneta y de un horno de vidrio">
      <T x={240} y={28} size={20} bold>Si la empresa cierra y vende la máquina…</T>
      <Icono t="camion" x={62} y={150} s={1.4} n="furgoneta" size={18} />
      {barra(118, 70, CAL.ok)}
      {beat >= 1 && (
        <>
          <Icono t="maquina" x={288} y={150} s={1.3} n="horno de vidrio" size={18} />
          {barra(366, 10, CAL.bad)}
          <T x={350} y={262} size={19} bold color={CAL.bad}>activo específico</T>
        </>
      )}
      <T x={118} y={262} size={19} bold color={CAL.ok}>sirve a cualquiera</T>
      {beat >= 2 && <T x={240} y={304} size={20} bold color={CAL.bad}>barrera de salida: sigue, aunque gane poco</T>}
    </Hoja>
  );
}

export default function C03Barreras() {
  const [state, setState] = useNotebookState("emp3-03", INITIAL, validate);
  const result = state.checked ? checkR3(state) : null;
  const cm = costeMedio(state.q);
  const pierde = cm > PLANTA_3.precio;
  return (
    <Leccion
      id="emp3-03"
      title="Barreras de entrada y de salida"
      level={levelEmpresa(3)}
      dudas={C03_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Barreras de entrada legales",
          eyebrow: "la ley no deja entrar",
          figura: (beat) => <MuroFigure beat={beat} />,
          textos: [
            <p key="a">Una <strong>barrera de entrada</strong> impide o dificulta que lleguen competidores nuevos. Protege a los que ya están dentro.</p>,
            <p key="b">Algunas son legales. La <strong>patente</strong> da la exclusiva de un invento durante 20 años. La <strong>licencia</strong> es el permiso para ejercer una actividad. La <strong>concesión</strong> encarga a una empresa un servicio público.</p>,
            <Note key="c" tone="red">Cae en el examen: si una empresa de autobuses renueva la concesión exclusiva de una ruta, para las demás eso es una barrera de entrada.</Note>,
          ],
        },
        {
          titulo: "Barreras de entrada económicas",
          eyebrow: "se puede entrar, pero no compensa",
          figura: (beat) => <EscalaFigure beat={beat} />,
          textos: [
            <p key="a">Hay <strong>economías de escala</strong> cuando el coste por unidad baja al producir más, porque los costes fijos se reparten. Quien empieza produce poco, y cada unidad le sale más cara.</p>,
            <p key="b">También frenan la inversión inicial, una <strong>marca</strong> conocida, no tener sitio en las tiendas y la reacción esperada: si las de dentro bajan el precio, entrar deja de interesar.</p>,
          ],
        },
        {
          titulo: "Barreras de salida",
          eyebrow: "dentro y sin poder marcharse",
          figura: (beat) => <SalidaFigure beat={beat} />,
          textos: [
            <p key="a">Una <strong>barrera de salida</strong> dificulta dejar el sector. Al cerrar, una furgoneta se vende bien: le vale a cualquiera.</p>,
            <p key="b">Un horno de vidrio solo sirve para hacer vidrio. Es un <strong>activo específico</strong>: usarlo en otra actividad le hace perder casi todo su valor.</p>,
            <p key="c">Por eso la empresa sigue produciendo aunque gane poco, y la rivalidad del sector sube. Pasa lo mismo si las indemnizaciones por cerrar son muy altas.</p>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: la escala mínima para entrar",
        lead: "Un sector vende a un precio dado. ¿Cuántas unidades tiene que producir una empresa nueva para no perder dinero?",
        caption: "Cuanto mayor es esa cantidad, más alta es la barrera.",
        steps: [
          { tex: String.raw`C_{me} = \dfrac{C_f}{Q} + C_{vu}`, reason: "Escribimos el coste por unidad: la parte de los costes fijos que le toca y el coste variable unitario." },
          { tex: String.raw`C_{me} = P`, reason: "Igualamos al precio del mercado: en ese punto ni gana ni pierde." },
          { tex: String.raw`\dfrac{C_f}{Q} = P - C_{vu}`, reason: "Pasamos al otro lado el coste variable unitario." },
          { tex: String.raw`Q = \dfrac{C_f}{P - C_{vu}}`, reason: "Despejamos la cantidad. Por debajo de ella, cada unidad cuesta más de lo que se cobra." },
        ],
      }}
      reto={{
        titulo: "Reto: ¿cuánto hay que producir para entrar?",
        lead: "El precio del mercado es 14 €. Lleva el punto a la cantidad mínima con la que una fábrica nueva no pierde dinero. Después, di qué tipo de barrera es.",
        caption: "Arrastra el punto por la curva, o usa las flechas del teclado, y pulsa el recuadro.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Grafica
            label="Reto: coste por unidad según la cantidad, y precio del mercado"
            vista={VISTA}
            area={AREA}
            xLabel=""
            yLabel=""
            xMarcas={xMarcas}
            yMarcas={yMarcas}
            interactive
            overlay={() => (
              <>
                <T x={50} y={26} size={16} bold anchor="start">€ por unidad</T>
                <T x={462} y={316} size={16} bold anchor="end">miles de unidades al año</T>
                <T x={456} y={194} size={17} bold anchor="end" color={CAL.ok}>precio 14 €</T>
                <T x={456} y={62} size={18} bold anchor="end" color={pierde ? CAL.bad : CAL.ok}>{`cada unidad cuesta ${n(cm)} €`}</T>
                <T x={296} y={102} size={18} bold anchor="end">tipo de barrera:</T>
                <Pulsador x={308} y={80} w={148} h={34} texto={state.tipo} label="Tipo de barrera" ok={result?.ok} size={19} onPress={() => setState((s) => ({ ...s, tipo: siguiente(TIPOS_3 as readonly string[], s.tipo), checked: false }))} />
              </>
            )}
          >
            {(e) => (
              <>
                {pierde && <BandaX e={e} x0={0} x1={state.q} color={CAL.bad} opacity={0.08} />}
                <Horizontal e={e} y={PLANTA_3.precio} color={CAL.ok} width={2.2} />
                <Curva e={e} f={costeMedio} from={2} to={20.5} />
                <Segmento e={e} a={[state.q, 0]} b={[state.q, cm]} color={CAL.p} dashed />
                <ArrastreX e={e} x={state.q} f={costeMedio} label={`Cantidad: ${state.q} mil unidades`} min={PLANTA_3.min} max={PLANTA_3.max} paso={1} color={result?.ok ? CAL.ok : CAL.p} onChange={(x) => setState((s) => ({ ...s, q: Math.round(x), checked: false }))} />
              </>
            )}
          </Grafica>
        ),
      }}
    />
  );
}
