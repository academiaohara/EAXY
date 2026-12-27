"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL } from "../uni-calc/dibujo";
import { T } from "./dibujo";
import { Pulsador, tinte } from "./hardware";
import { Columnas, Excel, Flecha, Renglon, vista } from "./hoja";
import { CENTROS, INICIAL_5, LEVEL_7, MAXIMOS_5, checkR5, grafico5, renglones, siguiente, type Estado5 } from "./tema7";
import { G05_DOUBTS } from "./tema7-dudas";

/** Fundamentos de Informática · Tema 7 · 5. Gráficos de columnas. */

type State = Estado5 & { checked: boolean };
const INITIAL: State = { ...INICIAL_5, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const lista = (v: unknown, n: number): v is boolean[] => Array.isArray(v) && v.length === n && v.every((b) => typeof b === "boolean");
  return lista(s.cols, 4) && lista(s.filas, 5) && (MAXIMOS_5 as readonly string[]).includes(s.max!) ? { cols: s.cols, filas: s.filas, max: s.max!, checked: s.checked === true } : INITIAL;
};

const BUENO = grafico5({ cols: [true, false, true, true], filas: [true, true, true, true, false], max: "25000" });
const TITULO = "Hombres y mujeres por rama";
const LETRAS = ["A", "B", "C", "D"];

function RangoFigure({ beat }: { beat: number }) {
  return (
    <Hoja label={beat === 0 ? "Se seleccionan los nombres y las dos columnas de datos, con sus títulos" : "Cada parte de la selección va a un sitio del gráfico"}>
      <Excel x={64} y={8} anchos={[112, 70, 86, 86]} filas={5} rh={23} size={18} celda={vista(CENTROS)} marcas={beat === 0 ? [{ r: "A1:A4;C1:D4", color: CAL.p }] : [{ r: "A2:A4", color: CAL.ok }, { r: "C1:D1", color: CAL.g }, { r: "C2:D4", color: CAL.f }]} />
      {beat === 0 ? (
        <>
          <T x={240} y={200} size={22} bold color={CAL.p}>A1:A4 y C1:D4</T>
          <T x={240} y={232} size={20}>la segunda parte se marca con la tecla Ctrl</T>
          <T x={240} y={268} size={20} color={CAL.muted}>fuera: la columna Total y la fila Todas</T>
        </>
      ) : (
        <>
          <Renglon y={164} h={44} n="nombres de fila" d="debajo del eje X" color={CAL.ok} corte={190} size={20} />
          <Renglon y={214} h={44} n="títulos de columna" d="en la leyenda" color={CAL.g} corte={190} size={20} />
          <Renglon y={264} h={44} n="números" d="alto de cada columna" color={CAL.f} corte={190} size={20} />
        </>
      )}
    </Hoja>
  );
}

function PartesFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Las partes de un gráfico de columnas: título, ejes, líneas de cuadrícula y leyenda">
      <Columnas x={94} y={10} w={290} h={300} g={beat === 0 ? { ...BUENO, max: 20000 } : BUENO} titulo={TITULO} size={17} izq={56} />
      {beat === 0 ? (
        <>
          <T x={44} y={32} size={20} bold color={CAL.p}>título</T>
          <Flecha d="M 68 27 H 112" x={112} y={27} />
          <T x={44} y={130} size={20} bold color={CAL.p}>eje Y</T>
          <Flecha d="M 66 125 H 98" x={98} y={125} />
          <T x={432} y={84} size={20} bold color={CAL.p}>líneas de</T>
          <T x={432} y={106} size={20} bold color={CAL.p}>cuadrícula</T>
          <Flecha d="M 394 82 H 374" x={374} y={82} giro={180} />
          <T x={436} y={274} size={20} bold color={CAL.p}>eje X</T>
          <Flecha d="M 412 269 H 380" x={380} y={269} giro={180} />
          <T x={436} y={303} size={20} bold color={CAL.p}>leyenda</T>
          <Flecha d="M 402 298 H 326" x={326} y={298} giro={180} />
        </>
      ) : (
        <>
          <T x={44} y={62} size={20} bold color={CAL.ok}>máximo</T>
          <T x={44} y={84} size={20} bold color={CAL.ok}>25000</T>
          <Flecha d="M 74 54 H 98" x={98} y={54} color={CAL.ok} />
          <T x={430} y={92} size={19} bold color={CAL.g}>marcas</T>
          <T x={430} y={114} size={19} bold color={CAL.g}>cada 5000</T>
        </>
      )}
    </Hoja>
  );
}

const CAMBIOS = [
  { n: "título", d: "negrita; 12 puntos" },
  { n: "eje Y", d: "máximo; marcas hacia fuera" },
  { n: "cuadrícula", d: "color; 0,75 puntos" },
  { n: "serie", d: "color de sus columnas" },
  { n: "planos", d: "relleno del fondo y del lateral" },
];

function TresFigure({ beat }: { beat: number }) {
  if (beat === 0)
    return (
      <Hoja label="El mismo gráfico con columnas en 3D: aparecen los planos trasero y lateral">
        <Columnas x={14} y={10} w={452} h={300} g={BUENO} titulo={TITULO} tres size={18} izq={64} />
      </Hoja>
    );
  return (
    <Hoja label="Qué se cambia en cada parte del gráfico">
      <T x={240} y={32} size={21} bold color={CAL.muted}>Doble clic en la parte y se abre su formato</T>
      {CAMBIOS.map((c, k) => <Renglon key={c.n} y={46 + k * 53} h={45} n={c.n} d={c.d} corte={150} size={20} color={[CAL.p, CAL.ok, CAL.g, CAL.f, CAL.bad][k]} />)}
    </Hoja>
  );
}

export default function G05Graficos() {
  const [state, setState] = useNotebookState("inf7-05", INITIAL, validate);
  const result = state.checked ? checkR5(state) : null;
  const alterna = (clave: "cols" | "filas", k: number) => () => setState((s) => ({ ...s, [clave]: s[clave].map((v, i) => (i === k ? !v : v)), checked: false }));
  const marcada = (r: string) => state.cols[LETRAS.indexOf(r[0]!)]! && state.filas[Number(r[1]) - 1]!;
  const g = grafico5(state);
  return (
    <Leccion
      id="inf7-05"
      title="Gráficos de columnas"
      level={LEVEL_7}
      dudas={G05_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Qué se selecciona",
          eyebrow: "del rango al gráfico",
          figura: (beat) => <RangoFigure beat={beat} />,
          textos: [
            <p key="a">El gráfico sale de lo que se selecciona <strong>antes</strong> de insertarlo. Se marcan los datos que se comparan, con sus títulos de fila y de columna.</p>,
            <p key="b">Cada columna de números es una <strong>serie</strong>, con su color. Cada fila es una <strong>categoría</strong>, con su grupo de columnas.</p>,
          ],
        },
        {
          titulo: "Las partes del gráfico",
          eyebrow: "título, ejes y leyenda",
          figura: (beat) => <PartesFigure beat={beat} />,
          textos: [
            <p key="a">El <strong>título</strong> dice qué se compara. La <strong>leyenda</strong> dice qué serie es cada color. Las líneas de cuadrícula ayudan a leer la altura.</p>,
            <p key="b">El tope del eje Y lo elige el programa. Si el enunciado pide otro, se escribe en <strong>Formato del eje; Máximo</strong>.</p>,
          ],
        },
        {
          titulo: "Copiar el aspecto de un modelo",
          eyebrow: "columnas en 3D y formato",
          figura: (beat) => <TresFigure beat={beat} />,
          textos: [
            <p key="a">Se elige <strong>Columna 3D agrupada</strong> al insertar. Los datos son los mismos; solo cambia el dibujo, que gana un plano trasero y otro lateral.</p>,
            <div key="b">
              <p>En el laboratorio se da un modelo impreso. Se repasa parte por parte y se copia cada formato.</p>
              <Note>Cada detalle puntúa por separado: aunque falle uno, haz los demás.</Note>
            </div>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se hace: un gráfico según un modelo",
        lead: "«Inserta un gráfico de columnas que compare…», con un modelo impreso.",
        caption: "Si las series y las categorías salen cambiadas, se arregla con el botón Cambiar entre filas y columnas.",
        steps: [
          { tex: renglones("nombres + series, con títulos"), reason: "Se selecciona solo lo que se compara. Lo que no está junto se añade con Ctrl." },
          { tex: renglones("Insertar; columna 3D agrupada"), reason: "Agrupada: las series, una al lado de otra." },
          { tex: renglones("leyenda y eje X"), reason: "Se comprueba que salen nombres, y no «Serie1» ni 1, 2, 3." },
          { tex: renglones("título; eje; cuadrícula; colores"), reason: "Se recorre el enunciado y se marca cada detalle hecho." },
        ],
      }}
      reto={{
        titulo: "Reto: elige el rango del gráfico",
        lead: "El gráfico tiene que comparar hombres y mujeres en las tres ramas, con sus nombres, y con el eje Y hasta 25000.",
        caption: "Pulsa las letras y los números de la hoja para marcar columnas y filas enteras. La ficha cambia el máximo del eje.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: elegir columnas, filas y máximo del eje; el gráfico cambia a la vez" interactive>
            <Excel
              x={8}
              y={6}
              anchos={[98, 62, 76, 76]}
              filas={5}
              rh={22}
              size={17.5}
              celda={vista(CENTROS, { tono: (r) => (marcada(r) ? { fill: CAL.fTint } : { color: "#94a3b8" }) })}
              colOn={(k) => state.cols[k]!}
              filaOn={(k) => state.filas[k]!}
              onCol={(k) => ({ label: `Columna ${LETRAS[k]}: ${state.cols[k] ? "marcada" : "sin marcar"}`, onPress: alterna("cols", k) })}
              onFila={(k) => ({ label: `Fila ${k + 1}: ${state.filas[k] ? "marcada" : "sin marcar"}`, onPress: alterna("filas", k) })}
            />
            <T x={412} y={44} size={17} color={CAL.muted}>máximo del eje Y</T>
            <Pulsador x={356} y={54} w={112} h={36} size={19} texto={state.max} label="Máximo del eje Y" ok={result?.ok} onPress={() => setState((s) => ({ ...s, max: siguiente(MAXIMOS_5 as readonly string[], s.max), checked: false }))} />
            {g.series.length && g.categorias.length ? (
              <Columnas x={8} y={144} w={464} h={172} g={g} size={16} izq={58} />
            ) : (
              <>
                <rect x={8} y={144} width={464} height={172} rx={6} fill={tinte(CAL.bad)} stroke={CAL.bad} strokeWidth={1.4} strokeDasharray="6 5" />
                <T x={240} y={236} size={21} bold color={CAL.bad}>sin datos marcados no hay gráfico</T>
              </>
            )}
          </Hoja>
        ),
      }}
    />
  );
}
