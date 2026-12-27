"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL } from "../uni-calc/dibujo";
import { Rejilla } from "./bd";
import { Py, T, Tabla } from "./dibujo";
import { CRIT_PRECIO, CRIT_STOCK, JUGUETES, LEVEL_4, checkR7, renglones, sale7 } from "./tema4";
import { D07_DOUBTS } from "./tema4-dudas";

/** Fundamentos de Informática · Tema 4 · 7. Consultas: criterios, varias tablas y totales. */

type State = { r: number[]; checked: boolean };
const INITIAL: State = { r: [0, 0, 0, 0], checked: false };
const TOPE = [CRIT_STOCK.length, CRIT_PRECIO.length, CRIT_STOCK.length, CRIT_PRECIO.length];
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return Array.isArray(s.r) && s.r.length === 4 && s.r.every((v, k) => Number.isInteger(v) && v >= 0 && v < TOPE[k]!) ? { r: s.r, checked: s.checked === true } : INITIAL;
};

const SI = { fill: CAL.okTint, color: CAL.ok };
const FILAS = JUGUETES.map((j) => [j.nombre, String(j.stock), `${j.precio} €`]);

function UnaFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Tabla de juguetes, la rejilla de la consulta y su resultado">
      <Tabla x={14} y={28} rh={33} size={17} headSize={15} cols={[{ w: 80, head: "Nombre" }, { w: 60, head: "Stock" }, { w: 64, head: "Precio" }]} filas={FILAS} tono={(i) => (beat >= 1 && JUGUETES[i]!.stock > 100 ? SI : undefined)} />
      <Rejilla x={236} y={28} campos={["Nombre", "Stock"]} filas={beat >= 1 ? [["Criterios", "", ">100"]] : []} w={80} />
      {beat >= 2 && (
        <>
          <T x={350} y={160} size={18} bold color={CAL.ok}>resultado</T>
          <Tabla x={280} y={172} rh={33} size={17} headSize={15} cols={[{ w: 80, head: "Nombre" }, { w: 60, head: "Stock" }]} filas={FILAS.filter((_, i) => JUGUETES[i]!.stock > 100).map((f) => f.slice(0, 2))} tono={() => SI} />
        </>
      )}
    </Hoja>
  );
}

function CriteriosFigure({ beat }: { beat: number }) {
  const pasa = [(s: number, p: number) => s > 150 && p < 10, (s: number, p: number) => s > 150 || p < 10][beat]!;
  return (
    <Hoja label="Dos criterios en la misma fila se unen con Y; en filas distintas, con O">
      <Rejilla x={60} y={20} campos={["Nombre", "Stock", "Precio"]} filas={beat === 0 ? [["Criterios", "", ">150", "<10"], ["o", "", "", ""]] : [["Criterios", "", ">150", ""], ["o", "", "", "<10"]]} w={90} />
      <Tabla x={138} y={130} rh={29} size={17} headSize={15} cols={[{ w: 80, head: "Nombre" }, { w: 60, head: "Stock" }, { w: 64, head: "Precio" }]} filas={FILAS} tono={(i) => (pasa(JUGUETES[i]!.stock, JUGUETES[i]!.precio) ? SI : undefined)} />
      <T x={420} y={210} size={20} bold color={CAL.ok}>{["sale 1", "salen 4"][beat]}</T>
    </Hoja>
  );
}

function TotalesFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Ventas unidas con sus vendedores y la suma de cada uno">
      <Tabla
        x={20}
        y={30}
        rh={34}
        size={18}
        headSize={15}
        cols={[{ w: 86, head: "Vendedor" }, { w: 80, head: "Juguete" }, { w: 78, head: "Cantidad" }]}
        filas={[["Ana", "Puzle", "30"], ["Ana", "Robot", "10"], ["Leo", "Puzle", "25"], ["Ana", "Puzle", "5"]]}
        tono={(i, j) => (j === 2 ? undefined : beat >= 1 ? (i === 2 ? { fill: CAL.pTint, color: CAL.p } : { fill: CAL.fTint, color: CAL.f }) : j === 0 ? { fill: CAL.fTint, color: CAL.f } : { fill: CAL.gTint, color: CAL.g })}
      />
      {beat === 0 && <T x={142} y={236} size={18} color={CAL.muted}>nombres de dos tablas y ventas de otra</T>}
      {beat >= 1 && (
        <>
          <Rejilla x={20} y={222} campos={["Vendedor", "Cantidad"]} filas={[["Total", "Agrupar por", "Suma"]]} w={96} />
          <T x={390} y={60} size={18} bold color={CAL.ok}>resultado</T>
          <Tabla x={304} y={72} rh={34} size={18} headSize={15} cols={[{ w: 86, head: "Vendedor" }, { w: 76, head: "Suma" }]} filas={[["Ana", "45"], ["Leo", "25"]]} tono={(i) => (i === 0 ? { fill: CAL.fTint, color: CAL.f } : { fill: CAL.pTint, color: CAL.p })} />
        </>
      )}
    </Hoja>
  );
}

export default function D07Consultas() {
  const [state, setState] = useNotebookState("inf4-07", INITIAL, validate);
  const result = state.checked ? checkR7(state.r) : null;
  const pulsa = (k: number) => () => setState((s) => ({ r: s.r.map((v, i) => (i === k ? (v + 1) % TOPE[k]! : v)), checked: false }));
  const texto = (k: number) => (k % 2 === 0 ? CRIT_STOCK : CRIT_PRECIO)[state.r[k]!]!;
  return (
    <Leccion
      id="inf4-07"
      title="Consultas"
      level={LEVEL_4}
      dudas={D07_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Preguntar a una tabla",
          eyebrow: "qué campos y qué filas",
          figura: (beat) => <UnaFigure beat={beat} />,
          textos: [
            <p key="a">Una <strong>consulta</strong> saca de la base de datos solo lo que interesa. Primero se eligen los campos que se quieren ver.</p>,
            <p key="b">Después, qué filas: en <strong>Criterios</strong> se escribe la condición, debajo de su campo.</p>,
            <p key="c">El resultado es otra tabla. Los datos originales no cambian.</p>,
          ],
        },
        {
          titulo: "Y en la misma fila, O en otra",
          eyebrow: "unir criterios",
          figura: (beat) => <CriteriosFigure beat={beat} />,
          textos: [
            <p key="a">Los criterios de la <strong>misma fila</strong> se tienen que cumplir todos: stock mayor que 150 <strong>y</strong> precio menor que 10.</p>,
            <div key="b">
              <p>En <strong>filas distintas</strong>, basta con cumplir una. Es el «o bien» del enunciado.</p>
              <Note>Para un intervalo sobre un mismo campo, todo va en una casilla: <Py>{">100 Y <=200"}</Py>.</Note>
            </div>,
          ],
        },
        {
          titulo: "Varias tablas y totales",
          eyebrow: "agrupar y sumar",
          figura: (beat) => <TotalesFigure beat={beat} />,
          textos: [
            <p key="a">Se pueden pedir campos de varias tablas. El gestor sigue las claves ajenas y pone en cada venta el nombre de su vendedor y de su juguete.</p>,
            <div key="b">
              <p>«Para cada vendedor, la suma»: se <strong>agrupa</strong> por vendedor y se suma la cantidad. Sale una fila por grupo.</p>
              <Note>Un informe es una consulta preparada para imprimir. Al agrupar por vendedor, su nombre sale una sola vez.</Note>
            </div>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se hace: montar una consulta",
        lead: "«Nombre de los vendedores y fecha de sus ventas de más de 20 unidades, de la más antigua a la más reciente.»",
        caption: "Tablas, campos, criterios y orden.",
        steps: [
          { tex: renglones("Vendedores; Ventas"), reason: "Buscamos en qué tablas están los datos." },
          { tex: renglones("Nombre; Fecha; Cantidad"), reason: "Elegimos los campos: los que se piden y el de la condición." },
          { tex: renglones("Criterios de Cantidad: >20"), reason: "Escribimos la condición debajo de su campo." },
          { tex: renglones("Orden de Fecha: Ascendente"), reason: "Ordenamos: de la más antigua a la más reciente es ascendente." },
        ],
      }}
      reto={{
        titulo: "Reto: monta los criterios",
        lead: "Se buscan los juguetes con un stock mayor que 100 y menor o igual que 200, o bien con un precio menor que 5 €.",
        caption: "Pulsa las cuatro casillas moradas para elegir su criterio. En verde, los juguetes que salen.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: rejilla con cuatro casillas de criterios y la tabla de juguetes" interactive>
            <Rejilla
              x={14}
              y={16}
              campos={["Stock", "Precio"]}
              filas={[["Criterios", texto(0), texto(1)], ["o", texto(2), texto(3)]]}
              w={[190, 160]}
              rh={34}
              color={result?.ok ? CAL.ok : CAL.p}
              onCell={(i, j) => ({ label: `${j === 0 ? "Stock" : "Precio"}, fila ${i + 1}: ${texto(2 * i + j) || "vacío"}`, onPress: pulsa(2 * i + j) })}
            />
            <Tabla x={138} y={134} rh={29} size={17} headSize={15} cols={[{ w: 80, head: "Nombre" }, { w: 60, head: "Stock" }, { w: 64, head: "Precio" }]} filas={FILAS} tono={(i) => (sale7(state.r, JUGUETES[i]!) ? SI : undefined)} />
          </Hoja>
        ),
      }}
    />
  );
}

