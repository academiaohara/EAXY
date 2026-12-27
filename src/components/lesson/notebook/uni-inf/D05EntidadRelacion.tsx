"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL } from "../uni-calc/dibujo";
import { Caja, Enlace, Esquema, Ovalo, Rombo } from "./bd";
import { T } from "./dibujo";
import { INICIAL_5, LEVEL_4, checkR5, muchos5, renglones, tabla4, tablas4, type R5 } from "./tema4";
import { D05_DOUBTS } from "./tema4-dudas";

/** Fundamentos de Informática · Tema 4 · 5. Diagrama entidad-relación y paso a tablas. */

type State = R5 & { checked: boolean };
const INITIAL: State = { ...INICIAL_5, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return Array.isArray(s.ext) && s.ext.length === 6 && s.ext.every((v, k) => v === "1" || v === muchos5(k)) && Array.isArray(s.tabla) && s.tabla.length === 3 && s.tabla.every((v) => typeof v === "boolean")
    ? { ext: s.ext, tabla: s.tabla, checked: s.checked === true }
    : INITIAL;
};

function PiezasFigure({ beat }: { beat: number }) {
  const lineas = [[70, 60], [70, 240]] as const;
  return (
    <Hoja label="Diagrama con dos entidades, sus atributos y el rombo que las une">
      {beat >= 1 && (
        <g stroke={CAL.axis} strokeWidth={1.5}>
          {lineas.map(([x, y]) => <line key={y} x1={x} y1={y} x2={80} y2={150} />)}
          <line x1={400} y1={60} x2={400} y2={150} />
          <line x1={400} y1={240} x2={400} y2={150} />
        </g>
      )}
      {beat >= 2 && <Enlace p1={[142, 150]} p2={[338, 150]} />}
      <Caja x={80} y={150} n="Clientes" />
      <Caja x={400} y={150} n="Pedidos" />
      {beat >= 1 && (
        <>
          <Ovalo x={70} y={60} n="IdCliente" rx={52} clave />
          <Ovalo x={70} y={240} n="Nombre" rx={48} />
          <Ovalo x={400} y={60} n="IdPedido" rx={52} clave />
          <Ovalo x={400} y={240} n="Fecha" rx={48} />
        </>
      )}
      {beat >= 2 && <Rombo x={240} y={150} n="hace" a={52} h={34} />}
      <T x={240} y={300} size={19} bold color={[CAL.f, CAL.ink, CAL.ok][beat]}>{["rectángulo: entidad", "óvalo: atributo; el subrayado es la clave", "rombo: relación, con un verbo"][beat]}</T>
    </Hoja>
  );
}

function CardinalFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Dos relaciones con su cardinalidad: 1:n y n:m">
      <Enlace p1={[142, 74]} p2={[338, 74]} r={13} v1="1" v2="n" />
      <Caja x={80} y={74} n="Clientes" />
      <Caja x={400} y={74} n="Pedidos" />
      <Rombo x={240} y={74} n="hace" a={46} h={30} />
      <T x={240} y={138} size={19} bold color={CAL.f}>un cliente, varios pedidos: la n, junto a Pedidos</T>
      {beat >= 1 && (
        <>
          <Enlace p1={[142, 220]} p2={[338, 220]} r={13} v1="n" v2="m" />
          <Caja x={80} y={220} n="Pedidos" />
          <Caja x={400} y={220} n="Productos" />
          <Rombo x={240} y={220} n="lleva" a={46} h={30} />
          <Enlace p1={[240, 250]} p2={[240, 270]} vertical />
          <Ovalo x={240} y={286} n="Cantidad" rx={54} />
        </>
      )}
    </Hoja>
  );
}

function PasoFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="El mismo diagrama convertido en cuatro tablas">
      <Esquema
        size={17}
        r={10}
        tablas={[
          { n: "Clientes", x: 14, y: 20, w: 138, campos: ["*IdCliente", "Nombre"] },
          { n: "Pedidos", x: 14, y: 176, w: 138, campos: ["*IdPedido", "Fecha", ...(beat >= 1 ? ["#IdCliente"] : [])] },
          { n: "Productos", x: 330, y: 20, w: 138, campos: ["*IdProducto", "Nombre"] },
          ...(beat >= 2 ? [{ n: "Líneas", x: 330, y: 160, w: 138, color: CAL.p, campos: ["*IdLínea", "#IdPedido", "#IdProducto", "Cantidad"] }] : []),
        ]}
        relaciones={[...(beat >= 1 ? [{ t1: 0, t2: 1, v1: "1", v2: "n" }] : []), ...(beat >= 2 ? [{ t1: 1, t2: 3, v1: "1", v2: "n" }, { t1: 2, t2: 3, v1: "1", v2: "n" }] : [])]}
      />
    </Hoja>
  );
}

/** Extremos y rombos del reto: posición de cada pieza del diagrama. */
const RELACIONES_5 = [
  { n: "dirige", x: 240, y: 52, p1: [146, 52], p2: [330, 52], v: false, a: "Directores", b: "Películas" },
  { n: "proyecta", x: 396, y: 160, p1: [396, 74], p2: [396, 246], v: true, a: "Películas", b: "Salas" },
  { n: "tiene", x: 240, y: 268, p1: [146, 268], p2: [330, 268], v: false, a: "Cines", b: "Salas" },
] as const;

export default function D05EntidadRelacion() {
  const [state, setState] = useNotebookState("inf4-05", INITIAL, validate);
  const result = state.checked ? checkR5(state) : null;
  const ext = (k: number) => () => setState((s) => ({ ...s, ext: s.ext.map((v, i) => (i === k ? (v === "1" ? muchos5(k) : "1") : v)), checked: false }));
  return (
    <Leccion
      id="inf4-05"
      title="Diagrama entidad-relación"
      level={LEVEL_4}
      dudas={D05_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Las tres piezas",
          eyebrow: "rectángulo, óvalo y rombo",
          figura: (beat) => <PiezasFigure beat={beat} />,
          textos: [
            <p key="a">El diagrama <strong>E-R</strong> dibuja el problema antes de pensar en tablas. Cada cosa de la que se guardan datos es una <strong>entidad</strong>.</p>,
            <p key="b">Sus datos son los <strong>atributos</strong>. La clave principal se subraya.</p>,
            <div key="c">
              <p>Un <strong>rombo</strong> con un verbo une dos entidades: un cliente hace pedidos.</p>
              <Note>Si hay muchos atributos, se pueden escribir en una lista al lado. Lo que puntúa es que estén todos y que se vea la clave.</Note>
            </div>,
          ],
        },
        {
          titulo: "Cardinalidad",
          eyebrow: "1, n y m sobre las líneas",
          figura: (beat) => <CardinalFigure beat={beat} />,
          textos: [
            <p key="a">En cada extremo se pone cuántos de ese lado corresponden a <strong>uno</strong> del otro. Un cliente hace varios pedidos: la n va junto a Pedidos.</p>,
            <p key="b">Con varios en los dos lados se escribe n y m. Un dato que depende de los dos, como la cantidad, cuelga del rombo.</p>,
          ],
        },
        {
          titulo: "Del diagrama a las tablas",
          eyebrow: "tres reglas",
          figura: (beat) => <PasoFigure beat={beat} />,
          textos: [
            <p key="a"><strong>1.</strong> Cada entidad es una tabla, con sus atributos y su clave.</p>,
            <p key="b"><strong>2.</strong> Cada relación 1:n es una clave ajena en el lado n. No crea ninguna tabla.</p>,
            <div key="c">
              <p><strong>3.</strong> Cada relación n:m es una tabla nueva, con las dos claves ajenas y los atributos del rombo.</p>
              <Note>Para saber cuántas tablas salen: entidades más relaciones n:m.</Note>
            </div>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se hace: pasar un diagrama a tablas",
        lead: "Entidades: Médicos (nombre), Pacientes (nombre) y Plantas (número). Un médico trabaja en una planta y en cada planta hay varios. Un médico trata a varios pacientes y un paciente tiene varios médicos; se guarda la fecha.",
        caption: "Entidades, 1:n y n:m, siempre en ese orden.",
        steps: [
          { tex: renglones("3 entidades + 1 relación n:m = 4 tablas"), reason: "Contamos cuántas tablas van a salir." },
          { tex: tablas4(["Plantas", "*IdPlanta", "Número"], ["Médicos", "*IdMédico", "Nombre"], ["Pacientes", "*IdPaciente", "Nombre"]), reason: "Escribimos una tabla por entidad." },
          { tex: tabla4("Médicos", "*IdMédico", "Nombre", "#IdPlanta"), reason: "Resolvemos la 1:n: la clave de la planta va en Médicos, el lado n." },
          { tex: tabla4("Consultas", "*IdConsulta", "#IdMédico", "#IdPaciente", "Fecha"), reason: "Resolvemos la n:m: una tabla nueva con las dos claves y la fecha." },
        ],
      }}
      reto={{
        titulo: "Reto: la cartelera",
        lead: "Un director dirige varias películas y cada una tiene un director. Una película se proyecta en varias salas y en una sala, varias películas. Un cine tiene varias salas y cada sala es de un cine. Pon los extremos y marca la relación que se convierte en tabla.",
        caption: "Pulsa los círculos para cambiarlos y un rombo para marcarlo.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: diagrama de directores, películas, salas y cines sin cardinalidades" interactive>
            {RELACIONES_5.map((rel, k) => (
              <Enlace
                key={rel.n}
                p1={rel.p1}
                p2={rel.p2}
                vertical={rel.v}
                r={14}
                v1={state.ext[2 * k]}
                v2={state.ext[2 * k + 1]}
                on1={ext(2 * k)}
                on2={ext(2 * k + 1)}
                label1={`${rel.a}, en «${rel.n}»`}
                label2={`${rel.b}, en «${rel.n}»`}
              />
            ))}
            <Caja x={80} y={52} n="Directores" w={132} />
            <Caja x={396} y={52} n="Películas" w={132} />
            <Caja x={80} y={268} n="Cines" w={132} />
            <Caja x={396} y={268} n="Salas" w={132} />
            {RELACIONES_5.map((rel, k) => (
              <Rombo
                key={rel.n}
                x={rel.x}
                y={rel.y}
                n={rel.n}
                a={k === 1 ? 60 : 50}
                h={30}
                lleno={state.tabla[k]}
                label={`Relación ${rel.n}: ${state.tabla[k] ? "es una tabla" : "sin tabla"}`}
                onPress={() => setState((s) => ({ ...s, tabla: s.tabla.map((v, i) => (i === k ? !v : v)), checked: false }))}
              />
            ))}
            {state.tabla.some(Boolean) && <T x={170} y={166} size={18} bold color={CAL.ok}>en verde: necesita tabla</T>}
          </Hoja>
        ),
      }}
    />
  );
}
