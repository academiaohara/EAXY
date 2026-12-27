"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL } from "../uni-calc/dibujo";
import { Entidad } from "./bd";
import { T, Tabla, pulsable } from "./dibujo";
import { CAMPOS_1, LEVEL_4, TABLAS_1, checkR1, renglones, tablas4 } from "./tema4";
import { D01_DOUBTS } from "./tema4-dudas";

/** Fundamentos de Informática · Tema 4 · 1. Tablas: cada dato, en un solo sitio. */

type State = { f: number[]; checked: boolean };
const INITIAL: State = { f: CAMPOS_1.map(() => -1), checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return Array.isArray(s.f) && s.f.length === CAMPOS_1.length && s.f.every((v) => Number.isInteger(v) && v >= -1 && v < 3) ? { f: s.f, checked: s.checked === true } : INITIAL;
};

function RepetidaFigure({ beat }: { beat: number }) {
  const nuevo = beat >= 1;
  return (
    <Hoja label="Una sola tabla con el teléfono del cliente repetido en cada pedido">
      <T x={240} y={42} size={19} bold color={CAL.f}>Pedidos</T>
      <Tabla
        x={30}
        y={58}
        rh={38}
        size={18}
        headSize={16}
        cols={[{ w: 90, head: "Fecha" }, { w: 90, head: "Cliente" }, { w: 120, head: "Teléfono" }, { w: 120, head: "Producto" }]}
        filas={[["3 mar", "Luis", nuevo ? "600 999" : "600 111", "Kiwis"], ["5 mar", "Pepa", "600 222", "Peras"], ["9 mar", "Luis", "600 111", "Peras"], ["9 mar", "Luis", nuevo ? "600 999" : "600 111", "Kiwis"]]}
        tono={(i, j) => (j !== 2 || i === 1 ? undefined : beat === 0 ? { fill: CAL.gTint, color: CAL.g } : i === 2 ? { fill: CAL.badTint, color: CAL.bad } : { fill: CAL.okTint, color: CAL.ok })}
      />
      <T x={240} y={288} size={19} bold color={nuevo ? CAL.bad : CAL.g}>{nuevo ? "¿Cuál es el teléfono de Luis?" : "el mismo teléfono, tres veces"}</T>
    </Hoja>
  );
}

function SeparadasFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Los clientes en una tabla y los pedidos en otra, unidos por el número de cliente">
      <T x={106} y={34} size={18} bold color={CAL.ok}>Clientes</T>
      <Tabla
        x={4}
        y={46}
        rh={36}
        size={17}
        headSize={14}
        cols={[{ w: 74, head: "IdCliente" }, { w: 60, head: "Nombre" }, { w: 76, head: "Teléfono" }]}
        filas={[["1", "Luis", "600 999"], ["2", "Pepa", "600 222"]]}
        tono={(i, j) => (j === 0 && beat >= 1 ? { fill: CAL.gTint, color: CAL.g } : j === 2 && i === 0 ? { fill: CAL.okTint, color: CAL.ok } : undefined)}
      />
      {beat >= 1 && (
        <>
          <T x={350} y={34} size={18} bold color={CAL.f}>Pedidos</T>
          <Tabla
            x={234}
            y={46}
            rh={36}
            size={17}
            headSize={14}
            cols={[{ w: 74, head: "Fecha" }, { w: 80, head: "IdCliente" }, { w: 78, head: "Producto" }]}
            filas={[["3 mar", "1", "Kiwis"], ["5 mar", "2", "Peras"], ["9 mar", "1", "Peras"], ["9 mar", "1", "Kiwis"]]}
            tono={(_, j) => (j === 1 ? { fill: CAL.pTint, color: CAL.p } : undefined)}
          />
        </>
      )}
      <T x={240} y={274} size={19} bold color={CAL.ok}>{beat >= 1 ? "el pedido solo guarda el número del cliente" : "el teléfono está en un solo sitio"}</T>
    </Hoja>
  );
}

function PalabrasFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Tabla Productos con una fila y una columna marcadas, y al lado su diseño">
      <T x={150} y={40} size={19} bold color={CAL.f}>Productos</T>
      <Tabla
        x={24}
        y={54}
        rh={38}
        size={18}
        headSize={15}
        cols={[{ w: 82, head: "IdProducto" }, { w: 94, head: "Nombre" }, { w: 76, head: "Precio" }]}
        filas={[["1", "Kiwis", "4,56"], ["2", "Peras", "3,14"], ["3", "Uvas", "2,90"]]}
        tono={(i, j) => (beat === 0 && i === 1 ? { fill: CAL.gTint, color: CAL.g } : beat === 1 && j === 2 ? { fill: CAL.okTint, color: CAL.ok } : undefined)}
      />
      <T x={150} y={244} size={19} bold color={beat === 0 ? CAL.g : beat === 1 ? CAL.ok : CAL.f}>{["una fila: un producto", "un campo: el precio de todos", "a la derecha, su diseño"][beat]}</T>
      {beat >= 2 && <Entidad n="Productos" x={312} y={66} w={152} campos={["IdProducto", "Nombre", "Precio"]} rh={30} size={19} />}
    </Hoja>
  );
}

const CAJAS = [10, 168, 326] as const;

export default function D01Tablas() {
  const [state, setState] = useNotebookState("inf4-01", INITIAL, validate);
  const result = state.checked ? checkR1(state.f) : null;
  const pulsa = (k: number) => setState((s) => ({ f: s.f.map((v, i) => (i === k ? (v === 2 ? 0 : v + 1) : v)), checked: false }));
  const ficha = (k: number, x: number, y: number) => (
    <g key={k} {...pulsable(`${CAMPOS_1[k]}: ${state.f[k]! < 0 ? "sin colocar" : TABLAS_1[state.f[k]!]}`, () => pulsa(k))}>
      <rect x={x} y={y} width={124} height={27} rx={7} fill={result?.ok ? CAL.okTint : CAL.pTint} stroke={result?.ok ? CAL.ok : CAL.p} strokeWidth={1.5} />
      <T x={x + 62} y={y + 19} size={18} bold color={result?.ok ? CAL.ok : CAL.p}>{CAMPOS_1[k]}</T>
    </g>
  );
  return (
    <Leccion
      id="inf4-01"
      title="Tablas: cada dato, en un solo sitio"
      level={LEVEL_4}
      dudas={D01_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "El problema de repetir",
          eyebrow: "una sola tabla para todo",
          figura: (beat) => <RepetidaFigure beat={beat} />,
          textos: [
            <p key="a">Una tienda apunta sus pedidos en una sola tabla. Cada vez que Luis compra, se vuelve a escribir su teléfono.</p>,
            <div key="b">
              <p>Luis cambia de número y alguien olvida corregir una fila. Ahora hay dos teléfonos y no se sabe cuál es el bueno.</p>
              <Note tone="red">Guardar lo mismo en varios sitios se llama redundancia. Un buen diseño la evita.</Note>
            </div>,
          ],
        },
        {
          titulo: "Cada cosa, en su tabla",
          eyebrow: "clientes por un lado, pedidos por otro",
          figura: (beat) => <SeparadasFigure beat={beat} />,
          textos: [
            <p key="a">El teléfono es del <strong>cliente</strong>, no del pedido. Se crea una tabla de clientes y cada uno se escribe una vez.</p>,
            <p key="b">Cada cliente recibe un número. El pedido guarda solo ese número, y con él se llega al nombre y al teléfono.</p>,
          ],
        },
        {
          titulo: "Fila, campo y tabla",
          eyebrow: "las palabras del examen",
          figura: (beat) => <PalabrasFigure beat={beat} />,
          textos: [
            <p key="a">Una <strong>fila</strong>, o registro, es una cosa concreta: un producto, un cliente, un pedido.</p>,
            <p key="b">Un <strong>campo</strong>, o atributo, es una columna: el mismo dato para todas las filas y siempre del mismo tipo.</p>,
            <div key="c">
              <p>Para diseñar no hacen falta las filas: basta el nombre de la tabla y la lista de sus campos.</p>
              <Note>La base de datos es la información. El programa que la guarda y la consulta (Access, MySQL, Oracle) es el gestor, o SGBD.</Note>
            </div>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se hace: del enunciado a las tablas",
        lead: "«Un taller guarda el nombre y el teléfono de sus clientes, y la matrícula y el modelo de sus coches.» ¿Qué tablas hacen falta?",
        caption: "Las cosas de las que se guardan datos son tablas; los datos son campos.",
        steps: [
          { tex: renglones("clientes; coches"), reason: "Buscamos de qué cosas se guardan datos: esas son las tablas." },
          { tex: renglones("cliente: nombre; teléfono", "coche: matrícula; modelo"), reason: "Ponemos cada dato junto a la cosa que describe." },
          { tex: tablas4(["Clientes", "IdCliente", "Nombre", "Teléfono"], ["Coches", "IdCoche", "Matrícula", "Modelo"]), reason: "Añadimos a cada tabla un campo que identifique sus filas." },
        ],
      }}
      reto={{
        titulo: "Reto: reparte los campos",
        lead: "Una tienda ha apuntado seis datos en una sola tabla. Coloca cada uno en la tabla que le corresponde para que nada se repita.",
        caption: "Pulsa un campo para pasarlo a la tabla siguiente.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: seis campos para repartir en tres tablas" interactive>
            {state.f.map((v, k) => (v < 0 ? ficha(k, 20 + (k % 3) * 158, 14 + Math.floor(k / 3) * 36) : null))}
            {TABLAS_1.map((n, t) => (
              <g key={n}>
                <rect x={CAJAS[t]} y={96} width={144} height={214} rx={8} fill={CAL.card} stroke={CAL.f} strokeWidth={1.6} />
                <path d={`M ${CAJAS[t]!} 128 V 104 q 0 -8 8 -8 h 128 q 8 0 8 8 V 128 Z`} fill={CAL.f} />
                <T x={CAJAS[t]! + 72} y={118} size={19} bold color="#fff">{n}</T>
                {state.f.flatMap((v, k) => (v === t ? [k] : [])).map((k, i) => ficha(k, CAJAS[t]! + 10, 133 + i * 29.5))}
              </g>
            ))}
          </Hoja>
        ),
      }}
    />
  );
}
