"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { BotonSvg, CAL } from "../uni-calc/dibujo";
import { T } from "../uni-inf/dibujo";
import { TablaContingencia } from "./contingencia";
import { LEVEL, R1, checkR1 } from "./tema6";
import { F01_DOUBTS } from "./tema6-dudas";

type State = { v: number; checked: boolean };
const INITIAL: State = { v: R1.inicial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { v: enRango(s.v, R1.min, R1.max, 1) ? (s.v as number) : R1.inicial, checked: s.checked === true };
};

const BASE = { filas: ["Tienda A", "Tienda B"], columnas: ["Devuelto", "Se queda"], x: 70, y: 46, labelW: 110, cw: 100, rh: 40 } as const;

function CruceFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Tabla de contingencia de 200 pedidos según la tienda y si se devuelven">
      <TablaContingencia {...BASE} titulo="200 pedidos (observadas)" valores={[[18, 102], [22, 58]]}
        totalFila={beat >= 1 ? [120, 80] : undefined} totalColumna={beat >= 1 ? [40, 160] : undefined} total={200}
        tono={(i, j) => (beat === 0 && i === 0 && j === 0 ? { fill: CAL.okTint, color: CAL.ok } : undefined)} />
      {beat === 0 && <T x={240} y={250} size={18} color={CAL.ok} bold>18 pedidos de A que se devolvieron</T>}
      {beat >= 1 && <T x={240} y={272} size={18} bold>Los totales de fila y columna son los márgenes</T>}
    </Hoja>
  );
}

function ArmarFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Cómo se completa la tabla a partir de las frases del enunciado">
      <TablaContingencia {...BASE} titulo="Del texto a la tabla"
        valores={beat >= 1 ? [[18, 102], [22, 58]] : [[18, "?"], ["?", "?"]]}
        totalFila={[120, beat >= 1 ? 80 : "?"]} totalColumna={[40, beat >= 1 ? 160 : "?"]} total={200}
        tono={(i, j) => (beat >= 1 && !(i === 0 && j === 0) ? { color: CAL.p } : undefined)} />
      <T x={240} y={240} size={17}>Enunciado: 200 pedidos; 120 de A;</T>
      <T x={240} y={264} size={17}>40 devueltos, y 18 de ellos de A.</T>
      {beat >= 1 && <T x={240} y={300} size={17} bold color={CAL.p}>lo que falta se saca restando</T>}
    </Hoja>
  );
}

function EsperadaFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Frecuencias esperadas si la devolución no dependiera de la tienda">
      <TablaContingencia {...BASE} titulo="Si la tienda no influyera (esperadas)"
        valores={[[24, beat >= 1 ? 96 : ""], [beat >= 1 ? 16 : "", beat >= 1 ? 64 : ""]]}
        totalFila={[120, 80]} totalColumna={[40, 160]} total={200}
        tono={(i, j) => (i === 0 && j === 0 ? { fill: CAL.okTint, color: CAL.ok } : undefined)} />
      <T x={240} y={244} size={19} bold color={CAL.ok}>E = 120 · 40 / 200 = 24</T>
      <T x={240} y={276} size={17}>devuelven 40 de cada 200: un 20 %</T>
      {beat >= 1 && <T x={240} y={302} size={17}>cada tienda tiene ese mismo 20 %</T>}
    </Hoja>
  );
}

export default function F01Contingencia() {
  const [state, setState] = useNotebookState("est6-01", INITIAL, validate);
  const result = state.checked ? checkR1(state.v) : null;
  const v = state.v;
  const mover = (d: number) => setState((s) => ({ v: Math.min(R1.max, Math.max(R1.min, s.v + d)), checked: false }));
  return (
    <Leccion id="est6-01" title="Tablas de contingencia" level={LEVEL} dudas={F01_DOUBTS} onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Dos variables cruzadas", eyebrow: "tabla observada",
          figura: (beat) => <CruceFigure beat={beat} />,
          textos: [
            <p key="a">Cuando a cada individuo se le anotan <strong>dos variables cualitativas</strong>, se cuentan en una tabla: una en las filas y otra en las columnas.</p>,
            <p key="b">Las sumas de cada fila y de cada columna son los <strong>totales marginales</strong>. La pregunta del tema: ¿influye una variable en la otra?</p>,
          ],
        },
        {
          titulo: "Del enunciado a la tabla", eyebrow: "completar huecos",
          figura: (beat) => <ArmarFigure beat={beat} />,
          textos: [
            <p key="a">El examen no da la tabla hecha: da un texto. Primero coloca cada número en su sitio, casilla o total.</p>,
            <div key="b">
              <p>Las casillas que no se dicen se sacan restando a los totales.</p>
              <Note tone="red">Distingue «40 devueltos» (total de columna) de «18 devueltos de A» (casilla).</Note>
            </div>,
          ],
        },
        {
          titulo: "Las frecuencias esperadas", eyebrow: "lo que habría sin relación",
          figura: (beat) => <EsperadaFigure beat={beat} />,
          textos: [
            <p key="a">La <strong>esperada</strong> es lo que habría en la casilla si las dos variables fueran independientes. En A entran 120 pedidos y se devuelve un 20 %: tocan 24.</p>,
            <p key="b">Cada casilla es el total de su fila por el de su columna, entre el total. La tabla esperada conserva los márgenes.</p>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula", lead: "Del texto del problema a las dos tablas.", caption: "Las esperadas no se redondean a enteros.",
        steps: [
          { tex: String.raw`n_{i\cdot}; \quad n_{\cdot j}; \quad n`, reason: "Colocamos cada dato en la tabla y sumamos filas y columnas." },
          { tex: String.raw`E_{ij} = \dfrac{n_{i\cdot} \, n_{\cdot j}}{n}`, reason: "Fila por columna entre el total." },
          { tex: String.raw`\sum_j E_{ij} = n_{i\cdot}`, reason: "Comprobamos que los márgenes no han cambiado." },
        ],
      }}
      reto={{
        titulo: "Reto: un reparto sin relación",
        lead: "La mañana fabrica 90 piezas y la tarde 60; hay 30 defectuosas. Reparte las casillas como si el turno no influyera.",
        caption: "Pulsa los botones: las otras tres casillas se ajustan a los totales.", result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: tabla esperada de dos turnos" interactive>
            <TablaContingencia x={70} y={40} labelW={110} cw={100} rh={40} filas={["Mañana", "Tarde"]} columnas={["Defectuosa", "Correcta"]}
              valores={[[v, R1.filas[0] - v], [R1.columnas[0] - v, R1.filas[1] - (R1.columnas[0] - v)]]}
              totalFila={[...R1.filas]} totalColumna={[...R1.columnas]} total={R1.total}
              tono={(i, j) => (i === 0 && j === 0 ? { fill: result?.ok ? CAL.okTint : CAL.pTint, color: result?.ok ? CAL.ok : CAL.p } : undefined)} />
            <T x={240} y={228} size={17}>mañana y defectuosa</T>
            {[[-5, "−5"], [-1, "−1"], [1, "+1"], [5, "+5"]].map(([d, t], k) => (
              <BotonSvg key={t} x={122 + 62 * k} y={240} w={52} h={34} label={`Cambiar la casilla en ${t}`} text={String(t)} onPress={() => mover(d as number)} />
            ))}
          </Hoja>
        ),
      }}
    />
  );
}
