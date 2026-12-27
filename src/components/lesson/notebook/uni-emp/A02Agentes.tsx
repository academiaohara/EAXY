"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Bloque, CAL, Flecha, Hoja, Icono, Leccion, Marco, Pulsador, T, Tabla, esLista, levelEmpresa } from "./dibujo";
import { FLUJOS_2, HUECOS_2, NADA, checkR2, renglones, siguiente } from "./tema1";
import { Quiebra } from "./tema1-piezas";
import { A02_DOUBTS } from "./tema1-dudas";

/** Empresa; Tema 1; 2. Agentes económicos, flujo circular de la renta y sistemas económicos. */

type State = { f: string[]; checked: boolean };
const INITIAL: State = { f: HUECOS_2.map(() => NADA), checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return esLista(s.f, HUECOS_2.length, FLUJOS_2) ? { f: s.f, checked: s.checked === true } : INITIAL;
};

function AgentesFigure({ beat }: { beat: number }) {
  const a = [
    { n: "Familias", t: "familia", l: ["consumen y", "trabajan"], b: "su bienestar", c: CAL.p },
    { n: "Empresas", t: "fabrica", l: ["producen", "y venden"], b: "beneficio", c: CAL.f },
    { n: "Sector público", t: "estado", l: ["regula y da", "servicios"], b: "bienestar social", c: CAL.ok },
  ] as const;
  return (
    <Hoja label="Los tres agentes económicos: familias, empresas y sector público, y lo que busca cada uno">
      {a.map((v, k) => (
        <Marco key={v.n} x={8 + k * 157} y={14} w={150} h={194} n={v.n} color={v.c} size={20}>
          <Icono t={v.t} x={83 + k * 157} y={88} s={1.5} />
          {v.l.map((l, i) => <T key={l} x={83 + k * 157} y={160 + i * 24} size={19}>{l}</T>)}
        </Marco>
      ))}
      {beat >= 1 && a.map((v, k) => <Bloque key={v.n} x={8 + k * 157} y={230} w={150} h={64} n={v.b} sub="es lo que busca" color={v.c} size={19} />)}
    </Hoja>
  );
}

export function FlujoFigure({ beat }: { beat: number }) {
  const real = CAL.f;
  const dinero = CAL.g;
  return (
    <Hoja label="Flujo circular de la renta: bienes y factores en un sentido, dinero en el contrario">
      <Icono t="familia" x={56} y={158} s={1.1} n="Familias" size={19} />
      <Icono t="fabrica" x={424} y={158} s={1.1} n="Empresas" size={19} />
      <Bloque x={150} y={10} w={180} h={48} n="Mercado de bienes" size={18} color={CAL.axis} />
      <Bloque x={150} y={258} w={180} h={48} n="Mercado de factores" size={18} color={CAL.axis} />
      <Quiebra pts={[[444, 124], [444, 22], [336, 22]]} color={real} />
      <Quiebra pts={[[146, 22], [36, 22], [36, 124]]} color={real} />
      <Quiebra pts={[[36, 214], [36, 298], [146, 298]]} color={real} />
      <Quiebra pts={[[336, 298], [444, 298], [444, 214]]} color={real} />
      <T x={92} y={16} size={17} bold color={real}>bienes</T>
      <T x={390} y={16} size={17} bold color={real}>bienes</T>
      <T x={92} y={315} size={17} bold color={real}>trabajo</T>
      <T x={390} y={315} size={17} bold color={real}>trabajo</T>
      {beat >= 1 && (
        <>
          <Quiebra pts={[[70, 124], [70, 46], [146, 46]]} color={dinero} dashed />
          <Quiebra pts={[[336, 46], [410, 46], [410, 124]]} color={dinero} dashed />
          <Quiebra pts={[[410, 214], [410, 274], [336, 274]]} color={dinero} dashed />
          <Quiebra pts={[[146, 274], [70, 274], [70, 214]]} color={dinero} dashed />
          <T x={108} y={66} size={17} bold color={dinero}>pagos</T>
          <T x={370} y={66} size={17} bold color={dinero}>ingresos</T>
          <T x={108} y={264} size={17} bold color={dinero}>salario</T>
          <T x={372} y={264} size={17} bold color={dinero}>salarios</T>
        </>
      )}
      {beat >= 2 && (
        <>
          <Icono t="estado" x={240} y={156} s={1.2} n="Estado" size={19} color={CAL.ok} />
          <Flecha x1={102} y1={160} x2={194} y2={160} color={CAL.ok} doble />
          <Flecha x1={286} y1={160} x2={378} y2={160} color={CAL.ok} doble />
          <T x={148} y={148} size={16} color={CAL.ok}>impuestos</T>
          <T x={332} y={148} size={16} color={CAL.ok}>servicios</T>
        </>
      )}
    </Hoja>
  );
}

function SistemasFigure({ beat }: { beat: number }) {
  const tinta = [undefined, { fill: CAL.fTint, color: CAL.f }, { fill: CAL.badTint, color: CAL.bad }, { fill: CAL.okTint, color: CAL.ok }];
  return (
    <Hoja label="Economía de mercado, planificada y mixta: quién decide, de quién son los factores y cómo son los precios">
      <Tabla
        x={7}
        y={34}
        rh={62}
        size={17}
        headSize={18}
        hasta={beat + 2}
        cols={[{ w: 84, head: "" }, { w: 110, head: "De mercado" }, { w: 112, head: "Planificada" }, { w: 160, head: "Mixta" }]}
        filas={[["Decide", "el mercado", "el Estado", "mercado y Estado"], ["Propiedad", "privada", "pública", "privada y pública"], ["Precios", "libres", "fijados", "libres, con normas"]]}
        tono={(_, j) => tinta[j]}
      />
    </Hoja>
  );
}

export default function A02Agentes() {
  const [state, setState] = useNotebookState("emp1-02", INITIAL, validate);
  const result = state.checked ? checkR2(state.f) : null;
  const fila = (k: number, y: number, haciaDerecha: boolean) => (
    <g key={k}>
      <Flecha x1={haciaDerecha ? 100 : 140} y1={y + 21} x2={haciaDerecha ? 136 : 104} y2={y + 21} width={2.6} />
      <Flecha x1={haciaDerecha ? 340 : 380} y1={y + 21} x2={haciaDerecha ? 376 : 344} y2={y + 21} width={2.6} />
      <Pulsador x={142} y={y} w={196} h={42} size={19} texto={state.f[k]!} label={`Mercado de ${HUECOS_2[k]}`} ok={result?.ok} onPress={() => setState((s) => ({ f: s.f.map((v, i) => (i === k ? siguiente(FLUJOS_2 as readonly string[], v) : v)), checked: false }))} />
    </g>
  );
  return (
    <Leccion
      id="emp1-02"
      title="Agentes, flujo circular y sistemas"
      level={levelEmpresa(1)}
      dudas={A02_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Tres agentes que deciden",
          eyebrow: "quién participa",
          figura: (beat) => <AgentesFigure beat={beat} />,
          textos: [
            <div key="a">
              <p>Un <strong>agente económico</strong> es quien toma decisiones de producir, consumir o repartir.</p>
              <Note>«Familia» es también una persona que vive sola. En los libros se llaman economías domésticas.</Note>
            </div>,
            <p key="b">Cada uno busca algo distinto: las familias, su bienestar; las empresas, el máximo <strong>beneficio</strong>, que es ingresos menos costes; el sector público, el bienestar de todos.</p>,
          ],
        },
        {
          titulo: "El flujo circular de la renta",
          eyebrow: "cómo se mueve el dinero",
          figura: (beat) => <FlujoFigure beat={beat} />,
          textos: [
            <p key="a">En el <strong>mercado de bienes</strong>, las empresas venden a las familias. En el <strong>mercado de factores</strong>, las familias venden su trabajo a las empresas.</p>,
            <p key="b">El dinero va siempre <strong>al revés</strong> que lo que se entrega. Tu salario sale de una empresa, y al comprar el pan vuelve a otra.</p>,
            <p key="c">El <strong>Estado</strong> cobra impuestos a los dos y les devuelve servicios, como carreteras o sanidad.</p>,
          ],
        },
        {
          titulo: "Tres sistemas económicos",
          eyebrow: "quién contesta a qué, cómo y para quién",
          figura: (beat) => <SistemasFigure beat={beat} />,
          textos: [
            <p key="a">En la <strong>economía de mercado</strong>, o capitalista, deciden empresas y consumidores, guiados por los precios.</p>,
            <p key="b">En la <strong>planificada</strong> decide el Estado: es dueño de casi todos los factores y fija cantidades y precios.</p>,
            <div key="c">
              <p>La <strong>mixta</strong> parte del mercado, y el Estado interviene para asegurar un bienestar mínimo: salario mínimo, pensiones, sanidad.</p>
              <Note>Los dos extremos casi no existen puros. Los países de nuestro entorno son economías mixtas.</Note>
            </div>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se hace: seguir una operación en el flujo",
        lead: "Cualquier compra o contrato se puede colocar en el esquema con cuatro preguntas.",
        caption: "Cada operación tiene dos flujos: uno real y otro de dinero.",
        steps: [
          { tex: renglones("¿quién entrega? ¿quién recibe?"), reason: "Identificamos los dos agentes." },
          { tex: renglones("producto: mercado de bienes", "trabajo, local o capital: mercado de factores"), reason: "Miramos qué se entrega: eso dice el mercado." },
          { tex: renglones("flujo real: de quien entrega a quien recibe"), reason: "Dibujamos la flecha de lo que se entrega." },
          { tex: renglones("dinero: en sentido contrario"), reason: "Añadimos el pago, que vuelve a quien ha entregado." },
        ],
      }}
      reto={{
        titulo: "Reto: pon nombre a los cuatro flujos",
        lead: "Ahora las empresas están a la izquierda. Mira hacia dónde va cada flecha y en qué mercado está, y pon lo que viaja por ella.",
        caption: "Pulsa un hueco para cambiar su nombre.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: cuatro flujos sin nombre entre empresas y familias" interactive>
            <Marco x={6} y={10} w={92} h={300} n="Empresas" color={CAL.f}><Icono t="fabrica" x={52} y={160} s={1.2} /></Marco>
            <Marco x={382} y={10} w={92} h={300} n="Familias" color={CAL.p}><Icono t="familia" x={428} y={160} s={1.2} /></Marco>
            <T x={240} y={30} size={19} bold>Mercado de bienes</T>
            {fila(0, 42, true)}
            {fila(1, 98, false)}
            <path d="M 112 160 H 368" stroke="#cbd5e1" strokeWidth={1.4} strokeDasharray="5 5" />
            <T x={240} y={190} size={19} bold>Mercado de factores</T>
            {fila(2, 202, false)}
            {fila(3, 258, true)}
          </Hoja>
        ),
      }}
    />
  );
}
