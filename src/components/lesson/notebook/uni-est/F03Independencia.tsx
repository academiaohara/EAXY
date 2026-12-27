"use client";

import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL } from "../uni-calc/dibujo";
import { T } from "../uni-inf/dibujo";
import { TablaContingencia } from "./contingencia";
import { CurvaDist } from "./distribucion";
import { chi2 } from "./distribuciones";
import { LEVEL, R3, checkR3, esperadas, totales } from "./tema6";
import { F03_DOUBTS } from "./tema6-dudas";

type State = { sel: number[]; checked: boolean };
const INITIAL: State = { sel: [], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const sel = Array.isArray(s.sel) && s.sel.length <= 2 && s.sel.every((j) => [0, 1, 2, 3].includes(j)) ? s.sel : [];
  return { sel, checked: s.checked === true };
};

const CHI4 = chi2(4);
const E = esperadas(R3.obs);
const COL = [...R3.columnas];

function HipotesisFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Hipótesis del test de independencia">
      <rect x={40} y={50} width={400} height={80} rx={8} fill={CAL.okTint} stroke={CAL.ok} />
      <T x={240} y={84} size={22} bold color={CAL.ok}>H₀: son independientes</T>
      <T x={240} y={112} size={17}>las diferencias son cosa del azar</T>
      {beat >= 1 && (
        <>
          <rect x={40} y={170} width={400} height={80} rx={8} fill={CAL.badTint} stroke={CAL.bad} />
          <T x={240} y={204} size={22} bold color={CAL.bad}>H₁: hay relación</T>
          <T x={240} y={232} size={17}>las diferencias son demasiado grandes</T>
        </>
      )}
    </Hoja>
  );
}

function ColaFigure({ beat }: { beat: number }) {
  return (
    <CurvaDist label="Distribución chi cuadrado con 4 grados de libertad y su región de rechazo" dist={CHI4} variable="χ²" lectura={false}
      zona={beat >= 1 ? { tipo: "derecha", x: 9.488 } : undefined} texto={beat >= 1 ? "rechazo: χ² > 9,488" : "χ² con 4 grados de libertad"} />
  );
}

function CondicionFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Tabla de esperadas con casillas menores que 5 y la misma tabla tras unir columnas">
      <TablaContingencia x={20} y={50} labelW={90} cw={88} rh={32} titulo="Esperadas" filas={["Grupo 1", "Grupo 2"]} columnas={COL}
        valores={[[3.6, 14.4, 18, 24], [2.4, 9.6, 12, 16]]} tono={(_, j) => (j === 0 ? { fill: CAL.badTint, color: CAL.bad } : undefined)} />
      <T x={240} y={166} size={17} color={CAL.bad} bold>2 de 8 casillas no llegan a 5: un 25 %</T>
      {beat >= 1 && (
        <TablaContingencia x={64} y={200} labelW={90} cw={88} rh={32} filas={["Grupo 1", "Grupo 2"]} columnas={["Poco o nada", "A menudo", "Siempre"]} size={14}
          valores={[[18, 18, 24], [12, 12, 16]]} tono={(_, j) => (j === 0 ? { fill: CAL.okTint, color: CAL.ok } : undefined)} />
      )}
    </Hoja>
  );
}

export default function F03Independencia() {
  const [state, setState] = useNotebookState("est6-03", INITIAL, validate);
  const result = state.checked ? checkR3(state.sel) : null;
  const t = totales(R3.obs);
  return (
    <Leccion id="est6-03" title="El test de independencia" level={LEVEL} dudas={F03_DOUBTS} onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Las dos hipótesis", eyebrow: "de la muestra a la población",
          figura: (beat) => <HipotesisFigure beat={beat} />,
          textos: [
            <p key="a">El <strong>test χ² de independencia</strong> decide si dos variables cualitativas están relacionadas en la población. La hipótesis nula es siempre la independencia.</p>,
            <p key="b">La alternativa es que hay relación. Se escriben con palabras y con el nombre de las variables.</p>,
          ],
        },
        {
          titulo: "Cuándo se rechaza", eyebrow: "la cola derecha",
          figura: (beat) => <ColaFigure beat={beat} />,
          textos: [
            <div key="a">
              <p>Si H₀ es cierta, el estadístico sigue una χ² con estos grados de libertad:</p>
              <Formula tex={String.raw`gl = (f - 1)(c - 1)`} />
            </div>,
            <div key="b">
              <p>Se rechaza cuando χ² es <strong>grande</strong>: mayor que el valor crítico, o p-valor menor que α. Aquí, una tabla 3×3 y α = 0,05.</p>
              <Note tone="red">Si no se rechaza, se escribe «no se rechaza H₀», no «se acepta».</Note>
            </div>,
          ],
        },
        {
          titulo: "La condición de las esperadas", eyebrow: "cuándo vale el test",
          figura: (beat) => <CondicionFigure beat={beat} />,
          textos: [
            <p key="a">La aproximación exige que las <strong>esperadas</strong> no sean pequeñas. Si más del 20 % de las casillas no llega a 5, el test no vale así.</p>,
            <div key="b">
              <p>Se unen categorías parecidas y se repite todo: tabla, χ² y grados de libertad.</p>
              <Note>Al unir columnas, se suman las observadas y las esperadas.</Note>
            </div>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se decide", eyebrow: "Cómo se decide; criterio y proceso",
        lead: "El esquema completo que se escribe en el examen.", caption: "Termina siempre con una frase sobre las variables del problema.",
        steps: [
          { tex: String.raw`H_0: \text{independientes}; \quad H_1: \text{relacionadas}`, reason: "Planteamos las hipótesis." },
          { tex: String.raw`E_{ij} \ge 5`, reason: "Revisamos las esperadas y, si hace falta, unimos categorías." },
          { tex: String.raw`\chi^2 = \sum \dfrac{(O - E)^2}{E}; \quad gl = (f - 1)(c - 1)`, reason: "Calculamos el estadístico y los grados de libertad de la tabla final." },
          { tex: String.raw`\chi^2 > \chi^2_{1 - \alpha} \Rightarrow \text{se rechaza } H_0`, reason: "Comparamos con el valor crítico, o el p-valor con α." },
        ],
      }}
      reto={{
        titulo: "Reto: ¿qué columnas unes?",
        lead: "La tabla muestra las esperadas. Elige las dos columnas que hay que unir para poder hacer el test.",
        caption: "Pulsa las cabeceras de dos columnas.", result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: elegir las columnas que se unen" interactive>
            <TablaContingencia x={10} y={90} labelW={90} cw={74} rh={40} titulo="Esperadas" filas={["Grupo 1", "Grupo 2"]} columnas={COL} size={15}
              valores={E} totalFila={t.filas} columnasMarcadas={state.sel}
              tono={(_, j) => (state.sel.includes(j) ? { fill: result?.ok ? CAL.okTint : CAL.pTint } : undefined)}
              onColumna={(j) => ({
                label: `Columna ${COL[j]}: ${state.sel.includes(j) ? "marcada" : "sin marcar"}`,
                onPress: () => setState((s) => ({ sel: s.sel.includes(j) ? s.sel.filter((k) => k !== j) : [...s.sel, j].slice(-2), checked: false })),
              })} />
          </Hoja>
        ),
      }}
    />
  );
}
