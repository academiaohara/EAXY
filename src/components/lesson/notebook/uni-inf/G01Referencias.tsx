"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL } from "../uni-calc/dibujo";
import { Py, T } from "./dibujo";
import { conModo, copia, MODOS } from "./formulas";
import { Barra, Excel, Flecha, Renglon, vista } from "./hoja";
import { COMPRA, IVA, LEVEL_7, checkR1, formula1, hoja1, renglones, sale1 } from "./tema7";
import { G01_DOUBTS } from "./tema7-dudas";

/** Fundamentos de Informática · Tema 7 · 1. Celdas, fórmulas y referencias. */

type State = { m: number[]; checked: boolean };
const INITIAL: State = { m: [0, 0, 0], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return Array.isArray(s.m) && s.m.length === 3 && s.m.every((v) => Number.isInteger(v) && v >= 0 && v < MODOS) ? { m: s.m, checked: s.checked === true } : INITIAL;
};

const ANCHOS = [122, 86, 96, 122];

function CeldaFigure({ beat }: { beat: number }) {
  const hoja = beat === 0 ? COMPRA : { ...COMPRA, D2: "=B2*C2" };
  return (
    <Hoja label="Una hoja con productos, precios y unidades; la celda activa es la D2">
      <Barra x={14} y={12} w={452} celda={beat === 0 ? "B3" : "D2"} trozos={beat === 0 ? ["1,5"] : ["=", { t: "B2", color: CAL.f }, "*", { t: "C2", color: CAL.g }]} size={18} />
      <Excel x={14} y={62} anchos={ANCHOS} filas={5} rh={34} size={20} celda={vista(hoja)} activa={beat === 0 ? "B3" : "D2"} marcas={beat === 0 ? [] : [{ r: "B2", color: CAL.f }, { r: "C2", color: CAL.g }]} />
      <T x={240} y={296} size={21} bold color={beat === 0 ? CAL.ok : CAL.f}>{beat === 0 ? "columna B, fila 3: celda B3" : "se escribe la fórmula y se ve el resultado"}</T>
    </Hoja>
  );
}

function CopiaFigure({ beat }: { beat: number }) {
  const hoja = { ...COMPRA, D2: "=B2*C2", D3: copia("=B2*C2", 1), D4: copia("=B2*C2", 2) };
  return (
    <Hoja label="La fórmula de D2 copiada a D3 y D4: cada una usa los datos de su fila">
      <Barra x={14} y={12} w={452} celda="D4" trozos={["=B4*C4"]} size={18} />
      <Excel x={14} y={62} anchos={ANCHOS} filas={5} rh={34} size={20} celda={vista(hoja, { formulas: beat === 0 ? ["D2", "D3", "D4"] : [] })} activa="D2" />
      <Flecha d="M 472 140 V 208" x={472} y={208} giro={90} />
      <T x={240} y={296} size={21} bold color={CAL.p}>{beat === 0 ? "una fila abajo: todos los números suben 1" : "una fórmula escrita; tres importes calculados"}</T>
    </Hoja>
  );
}

const CUATRO = [
  { f: 0, d: "se mueven la columna y la fila" },
  { f: 1, d: "no se mueve nada: absoluta" },
  { f: 2, d: "la fila está fija" },
  { f: 3, d: "la columna está fija" },
];

function DolarFigure({ beat }: { beat: number }) {
  if (beat === 2)
    return (
      <Hoja label="Las cuatro formas de escribir la referencia B6">
        <T x={240} y={34} size={21} bold color={CAL.muted}>La tecla F4 las va cambiando</T>
        {CUATRO.map((c, k) => <Renglon key={c.f} y={52 + k * 64} h={52} n={conModo("B6", c.f)} d={c.d} mono corte={120} size={21} color={k === 1 ? CAL.ok : CAL.f} />)}
      </Hoja>
    );
  const f = beat === 0 ? "=B2*B6" : "=B2*$B$6";
  const hoja = { ...IVA, C2: f, C3: copia(f, 1), C4: copia(f, 2) };
  const formula = [2, 3, 4].map((k) => `C${k}`);
  return (
    <Hoja label={beat === 0 ? "Sin dólar, la celda del IVA también baja y se pierde" : "Con dólar, todas las filas usan B6"}>
      <Excel x={14} y={14} anchos={[112, 76, 116]} filas={7} rh={32} size={20} celda={vista(hoja, { formulas: formula })} marcas={beat === 0 ? [{ r: "B6", color: CAL.ok }, { r: "B7", color: CAL.bad, dashed: true }] : [{ r: "B6", color: CAL.ok }]} />
      <T x={404} y={57} size={20} bold color={CAL.muted}>se ve</T>
      {[2, 3, 4].map((k) => {
        const v = vista(hoja)(`C${k}`)!.t;
        const bien = beat === 1 || k === 2;
        return (
          <g key={k}>
            <rect x={358} y={38 + (k - 1) * 32} width={92} height={28} rx={6} fill={bien ? CAL.okTint : CAL.badTint} stroke={bien ? CAL.ok : CAL.bad} strokeWidth={1.4} />
            <T x={404} y={59 + (k - 1) * 32} size={20} bold color={bien ? CAL.ok : CAL.bad}>{v}</T>
          </g>
        );
      })}
      <T x={404} y={212} size={20} bold color={beat === 0 ? CAL.bad : CAL.ok}>{beat === 0 ? "B7 está vacía" : "B6, fija"}</T>
      <T x={240} y={296} size={21} bold color={beat === 0 ? CAL.bad : CAL.ok}>{beat === 0 ? "C3 multiplica por B7, y sale 0" : "B2 baja con la fórmula; $B$6, no"}</T>
    </Hoja>
  );
}

export default function G01Referencias() {
  const [state, setState] = useNotebookState("inf7-01", INITIAL, validate);
  const result = state.checked ? checkR1(state.m) : null;
  const hoja = hoja1(state.m);
  const NOMBRES = ["Precio", "Unidades", "Cambio"];
  const partes = formula1(state.m).slice(1).split("*");
  return (
    <Leccion
      id="inf7-01"
      title="Celdas, fórmulas y referencias"
      level={LEVEL_7}
      dudas={G01_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Una celda, un dato o una fórmula",
          eyebrow: "la hoja y la barra de fórmulas",
          figura: (beat) => <CeldaFigure beat={beat} />,
          textos: [
            <p key="a">Cada <strong>celda</strong> se nombra con la letra de su columna y el número de su fila. La barra de arriba dice qué celda está activa y qué contiene.</p>,
            <p key="b">Una <strong>fórmula</strong> empieza por <Py>=</Py> y usa los nombres de las celdas. Si cambia el precio de B2, el importe se recalcula solo.</p>,
          ],
        },
        {
          titulo: "Copiar una fórmula",
          eyebrow: "referencias relativas",
          figura: (beat) => <CopiaFigure beat={beat} />,
          textos: [
            <p key="a">Se arrastra el cuadradito verde de D2. Al copiar, las referencias se mueven lo mismo que la fórmula: <Py>B2</Py> pasa a <Py>B3</Py> y a <Py>B4</Py>. Son <strong>relativas</strong>.</p>,
            <div key="b">
              <p>Así, cada fila usa sus propios datos.</p>
              <Note>Hacia la derecha cambian las letras: <Py>B2</Py> pasa a <Py>C2</Py>.</Note>
            </div>,
          ],
        },
        {
          titulo: "El dólar fija la referencia",
          eyebrow: "referencias absolutas",
          figura: (beat) => <DolarFigure beat={beat} />,
          textos: [
            <p key="a">El IVA está en una sola celda, B6. Al copiar, la referencia también baja, y la segunda fila ya no lo encuentra.</p>,
            <p key="b">Con <Py>$B$6</Py>, la referencia es <strong>absoluta</strong>: no se mueve al copiar.</p>,
            <p key="c">Cada <Py>$</Py> fija lo que tiene detrás: la letra o el número. Al copiar solo hacia abajo, basta con fijar el número.</p>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: una fórmula para toda la columna",
        lead: "Se escribe una sola fórmula, la de la primera fila de datos, pensando en cómo se va a copiar.",
        caption: "Si una celda sale a 0 o con un error al copiar, casi siempre falta un dólar.",
        steps: [
          { tex: renglones("=dato*dato"), reason: "Se escribe la fórmula de la primera fila con nombres de celda, no con números." },
          { tex: renglones("dato de cada fila: B2"), reason: "Lo que cambia de una fila a otra se deja relativo." },
          { tex: renglones("dato común: $B$6"), reason: "Lo que es igual para todas se fija con el dólar." },
          { tex: renglones("copiar y mirar la última"), reason: "Se abre la última celda: tiene que usar los datos de su fila y la celda común." },
        ],
      }}
      reto={{
        titulo: "Reto: que la fórmula se pueda copiar",
        lead: "El importe en libras es precio por unidades por el cambio de B6. Pon los dólares en la fórmula de D2 para que salga bien al copiarla hasta D4.",
        caption: "Pulsa cada referencia para cambiar sus dólares. La fórmula se copia sola a D3 y D4.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label={`Reto: la fórmula ${formula1(state.m)} copiada de D2 a D4`} interactive>
            <Barra
              x={14}
              y={10}
              w={452}
              celda="D2"
              size={19}
              ok={result?.ok}
              trozos={["=", ...partes.flatMap((p, k) => [
                ...(k ? ["*"] : []),
                { t: p, label: NOMBRES[k], onPress: () => setState((s) => ({ m: s.m.map((v, i) => (i === k ? (v + 1) % MODOS : v)), checked: false })) },
              ])]}
            />
            <Excel
              x={14}
              y={54}
              anchos={ANCHOS}
              filas={6}
              rh={30}
              size={20}
              celda={vista(hoja, { tono: (r) => (/^D[234]$/.test(r) ? { bold: true, color: sale1(hoja, Number(r[1])) ? CAL.ok : CAL.bad, fill: sale1(hoja, Number(r[1])) ? CAL.okTint : CAL.badTint } : undefined) })}
              activa="D2"
              marcas={[{ r: "B6", color: CAL.g }]}
            />
            {[3, 4].map((f, k) => <T key={f} x={240} y={284 + k * 27} size={20}>{`D${f} ha quedado: ${hoja[`D${f}`]}`}</T>)}
          </Hoja>
        ),
      }}
    />
  );
}
