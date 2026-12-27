"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL, q } from "../uni-calc/dibujo";
import { T, Tabla } from "../uni-inf/dibujo";
import { Encargos } from "../uni-inf/sistema";
import { CLASES, ENCARGOS_1, INICIAL_1, LEVEL, checkR1 } from "./tema1";
import { A01_DOUBTS } from "./tema1-dudas";
import { Barras, Ficha } from "./tema1-piezas";

/** Estadística; Tema 1; 1. Tipos de variable y su gráfico. */

type State = { v: string[]; checked: boolean };
const INITIAL: State = { v: INICIAL_1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.v) && s.v.length === 4 && s.v.every((x) => x === "?" || (CLASES as readonly string[]).includes(x));
  return ok ? { v: s.v!, checked: s.checked === true } : INITIAL;
};

export function ArbolFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Árbol de tipos de variable: cualitativa (nominal u ordinal) y cuantitativa (discreta o continua)">
      <path d="M 240 52 V 72 H 120 V 94 M 240 72 H 360 V 94" fill="none" stroke={CAL.axis} strokeWidth={1.6} />
      <Ficha cx={240} cy={34} w={140} n="variable" color={CAL.ink} tint={CAL.card} />
      <Ficha cx={120} cy={112} w={188} n="cualitativa" />
      <Ficha cx={360} cy={112} w={188} n="cuantitativa" color={CAL.p} tint={CAL.pTint} />
      {beat >= 1 && (
        <g>
          <path d="M 120 130 V 152 H 64 V 182 M 120 152 H 178 V 182" fill="none" stroke={CAL.axis} strokeWidth={1.6} />
          <Ficha cx={64} cy={207} w={104} n="nominal" sub="sin orden" />
          <Ficha cx={178} cy={207} w={104} n="ordinal" sub="con orden" />
          <T x={64} y={260} size={15}>color de pelo</T>
          <T x={178} y={260} size={15}>nota A, B, C, D</T>
        </g>
      )}
      {beat >= 2 && (
        <g>
          <path d="M 360 130 V 152 H 302 V 182 M 360 152 H 416 V 182" fill="none" stroke={CAL.axis} strokeWidth={1.6} />
          <Ficha cx={302} cy={207} w={104} n="discreta" sub="se cuenta" color={CAL.p} tint={CAL.pTint} />
          <Ficha cx={416} cy={207} w={104} n="continua" sub="se mide" color={CAL.p} tint={CAL.pTint} />
          <T x={302} y={260} size={15}>número de hijos</T>
          <T x={416} y={260} size={15}>peso en kg</T>
        </g>
      )}
    </Hoja>
  );
}

const sector = (cx: number, cy: number, r: number, a: number, b: number) => {
  const p = (t: number) => `${q(cx + r * Math.sin(2 * Math.PI * t))} ${q(cy - r * Math.cos(2 * Math.PI * t))}`;
  return `M ${cx} ${cy} L ${p(a)} A ${r} ${r} 0 ${b - a > 0.5 ? 1 : 0} 1 ${p(b)} Z`;
};

function GraficosFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Diagrama de barras, diagrama de sectores e histograma">
      <Barras x={18} base={190} paso={36} ancho={20} alto={110} datos={[5, 8, 4, 3]} rotulos={["0", "1", "2", "3"]} valores={false} />
      <T x={90} y={240} size={17} bold color={CAL.f}>barras</T>
      <T x={90} y={262} size={15}>separadas</T>
      {beat >= 1 && (
        <g>
          {[[0, 0.45, CAL.pTint], [0.45, 0.75, CAL.gTint], [0.75, 1, CAL.okTint]].map(([a, b, c]) => (
            <path key={String(a)} d={sector(240, 128, 62, a as number, b as number)} fill={c as string} stroke={CAL.ink} strokeWidth={1.5} />
          ))}
          <T x={240} y={240} size={17} bold color={CAL.p}>sectores</T>
          <T x={240} y={262} size={15}>pocas categorías</T>
        </g>
      )}
      {beat >= 2 && (
        <g>
          <Barras x={332} base={190} paso={26} ancho={26} alto={110} datos={[2, 5, 8, 4, 2]} color={CAL.g} tint={CAL.gTint} valores={false} />
          <T x={397} y={240} size={17} bold color={CAL.g}>histograma</T>
          <T x={397} y={262} size={15}>continuas; pegadas</T>
        </g>
      )}
    </Hoja>
  );
}

function MedidasFigure({ beat }: { beat: number }) {
  const si = (desde: number) => (beat >= desde ? "sí" : "");
  return (
    <Hoja label="Qué medida de posición tiene sentido con cada tipo de variable">
      <Tabla
        x={24} y={50} rh={50} size={20} headSize={18}
        cols={[{ w: 168, head: "variable" }, { w: 88, head: "moda" }, { w: 88, head: "mediana" }, { w: 88, head: "media" }]}
        filas={[
          ["nominal", "sí", "no", "no"],
          ["ordinal", si(1), si(1), beat >= 1 ? "no" : ""],
          ["cuantitativa", si(2), si(2), si(2)],
        ]}
        tono={(i, j) => (j > 0 && ((i === 0 && j === 1) || (i === 1 && beat >= 1 && j < 3) || (i === 2 && beat >= 2)) ? { fill: CAL.okTint, color: CAL.ok } : { fill: "#fff", color: CAL.ink })}
      />
    </Hoja>
  );
}

export default function A01Variables() {
  const [state, setState] = useNotebookState("est1-01", INITIAL, validate);
  const result = state.checked ? checkR1(state.v) : null;
  return (
    <Leccion
      id="est1-01"
      title="Tipos de variable y su gráfico"
      level={LEVEL}
      dudas={A01_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Qué tipo de variable es", eyebrow: "lo primero que se decide",
          figura: (beat) => <ArbolFigure beat={beat} />,
          textos: [
            <p key="a">La <strong>variable</strong> es lo que se anota de cada individuo. Es <strong>cualitativa</strong> si es una categoría y <strong>cuantitativa</strong> si es una cantidad.</p>,
            <p key="b">Cualitativa: <strong>ordinal</strong> si las categorías tienen un orden natural y <strong>nominal</strong> si no lo tienen.</p>,
            <p key="c">Cuantitativa: <strong>discreta</strong> si toma valores sueltos (se cuenta) y <strong>continua</strong> si entre dos valores siempre cabe otro (se mide).</p>,
          ],
        },
        {
          titulo: "Qué gráfico le toca", eyebrow: "según el tipo",
          figura: (beat) => <GraficosFigure beat={beat} />,
          textos: [
            <p key="a">Cualitativas y discretas con pocos valores: <strong>diagrama de barras</strong>, con las barras separadas.</p>,
            <p key="b">Los <strong>sectores</strong> valen para cualitativas con pocas categorías. Comparan peor que las barras.</p>,
            <div key="c">
              <p>Continuas: <strong>histograma</strong> (barras pegadas, una por intervalo) o diagrama de caja.</p>
              <Note tone="red">En el examen se pide el gráfico y el porqué: nombra el tipo de variable.</Note>
            </div>,
          ],
        },
        {
          titulo: "Qué medida tiene sentido", eyebrow: "moda, mediana, media",
          figura: (beat) => <MedidasFigure beat={beat} />,
          textos: [
            <p key="a">Con una nominal solo se puede decir cuál es la categoría que más se repite: la <strong>moda</strong>.</p>,
            <p key="b">Con una ordinal se puede además ordenar y buscar la del centro: la <strong>mediana</strong>.</p>,
            <p key="c">Con una cuantitativa valen las tres, porque sumar y dividir tiene sentido.</p>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se decide", eyebrow: "Cómo se decide; criterio y proceso",
        lead: "Cuatro preguntas, en este orden.",
        caption: "La respuesta completa es: variable, tipo, medida y gráfico.",
        steps: [
          { tex: String.raw`\text{¿Qué se anota de cada individuo?}`, reason: "Esa es la variable; se dice con sus unidades." },
          { tex: String.raw`\text{¿Cantidad o categoría?}`, reason: "Si hacer la media no significa nada, es cualitativa." },
          { tex: String.raw`\text{¿Se cuenta o se mide? ¿Hay orden?}`, reason: "Discreta o continua; ordinal o nominal." },
          { tex: String.raw`\text{Medida y gráfico que le corresponden}`, reason: "Y se justifica con el tipo de variable." },
        ],
      }}
      reto={{
        titulo: "Reto: clasifica", lead: "Pulsa cada ficha hasta poner el tipo de cada variable.", caption: "Nominal, ordinal, discreta o continua.", result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: clasificar cuatro variables" interactive>
            <Encargos encargos={ENCARGOS_1} clases={CLASES} valor={state.v} ok={result?.ok} onCambia={(v) => setState({ v, checked: false })} />
          </Hoja>
        ),
      }}
    />
  );
}
