"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { CAL, q } from "../uni-calc/dibujo";
import { ArrastreX, Curva, Grafica, Punto, Rotulo, type Ejes } from "../uni-calc/grafica";
import { Pulsador } from "../uni-inf/hardware";
import { T } from "../uni-myt/dibujo";
import { TablaIter, TrazoTelarana } from "./iterar";
import { GES, LEVEL, SEMILLAS, checkR4 } from "./tema2";
import { B04_DOUBTS } from "./tema2-dudas";

/** Métodos Numéricos; Tema 2; 4. Convergencia global del punto fijo. */

type State = { g: number; x0: number; checked: boolean };
const INITIAL: State = { g: 0, x0: 0.5, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return [0, 1, 2].includes(s.g!) && (SEMILLAS as readonly number[]).includes(s.x0!) ? { g: s.g!, x0: s.x0!, checked: s.checked === true } : INITIAL;
};

/** Cuadrado [a, b] × [a, b]. */
function Caja({ e, a, b }: { e: Ejes; a: number; b: number }) {
  return <rect x={q(e.X(a))} y={q(e.Y(b))} width={q(e.X(b) - e.X(a))} height={q(e.Y(a) - e.Y(b))} fill={CAL.okTint} fillOpacity={0.55} stroke={CAL.ok} strokeWidth={1.8} />;
}
const AB = [{ v: 1, label: "a" }, { v: 2, label: "b" }];
const CUADRO = { left: 112, right: 388, top: 16, bottom: 292 };

function CajaFigure({ beat }: { beat: number }) {
  const g = beat === 0 ? (x: number) => 1.35 + 0.35 * Math.sin(2.6 * (x - 1)) : (x: number) => 1.45 + 0.85 * Math.sin(2.6 * (x - 1));
  const xm = 1 + Math.PI / 5.2;
  return (
    <Grafica label={beat === 0 ? "La curva de g queda dentro del cuadrado de lado [a, b]" : "La curva de g se sale del cuadrado"} vista={{ xMin: 0.8, xMax: 2.45, yMin: 0.8, yMax: 2.45 }} area={CUADRO} xMarcas={AB} yMarcas={AB}>
      {(e) => (
        <>
          <Caja e={e} a={1} b={2} />
          <Curva e={e} f={g} from={1} to={2} width={3.4} color={beat ? CAL.bad : CAL.f} />
          {beat === 1 && <Punto e={e} x={xm} y={g(xm)} color={CAL.bad} r={6} />}
          <Rotulo e={e} x={xm} y={g(xm)} dy={-12} size={19} bold color={beat ? CAL.bad : CAL.f}>{beat ? "se sale" : "y = g(x)"}</Rotulo>
        </>
      )}
    </Grafica>
  );
}

function PendienteFigure({ beat }: { beat: number }) {
  const m = beat === 0 ? -0.6 : -1.25;
  const g = (x: number) => 0.5 + m * (x - 0.5);
  return (
    <Grafica label={beat === 0 ? "Pendiente menor que 1 en valor absoluto: la telaraña se cierra" : "Pendiente mayor que 1 en valor absoluto: la telaraña se abre"} vista={{ xMin: 0, xMax: 1, yMin: 0, yMax: 1 }} area={CUADRO} xMarcas={[]} yMarcas={[]}>
      {(e) => (
        <>
          <TrazoTelarana e={e} g={g} x0={beat ? 0.4 : 0.06} hasta={beat ? 6 : 8} />
          <Punto e={e} x={0.5} y={0.5} color={CAL.ok} r={6} />
          <Rotulo e={e} x={0.7} y={0.93} size={20} bold color={beat ? CAL.bad : CAL.ok}>{beat ? "se abre" : "se cierra"}</Rotulo>
        </>
      )}
    </Grafica>
  );
}

const G3 = (x: number) => (x * x + 1) / 4;
function ExtremosFigure({ beat }: { beat: number }) {
  const g = beat ? (x: number) => 4 - 1 / x : G3;
  return (
    <Grafica label={beat ? "Otra forma de despejar la misma ecuación: g se sale del cuadrado" : "g sube siempre: su mínimo y su máximo están en los extremos"} vista={{ xMin: 0, xMax: 1.4, yMin: beat ? -0.6 : 0, yMax: beat ? 3.4 : 1.4 }} area={{ left: 40, right: 270, top: 16, bottom: 288 }} xMarcas={[{ v: 1, label: "1" }]} yMarcas={beat ? [1, 2, 3].map((v) => ({ v, label: String(v) })) : [{ v: 0.25, label: "1/4" }, { v: 0.5, label: "1/2" }, { v: 1, label: "1" }]}
      overlay={() => (
        <g>
          <T x={376} y={52} size={18} bold color={beat ? CAL.bad : CAL.f}>{beat ? "g(x) = 4 − 1/x" : "g(x) = (x² + 1)/4"}</T>
          <TablaIter x={298} y={72} rh={32} size={16} resaltar={false} cols={[{ head: "x", w: 50 }, { head: "g(x)", w: 106 }]} filas={beat ? [["0", "no existe"], ["1", "3"]] : [["0", "1/4"], ["1", "1/2"]]} />
          <T x={376} y={202} size={18} bold color={beat ? CAL.bad : CAL.ok}>{beat ? "no sirve en [0, 1]" : "dentro de [0, 1]"}</T>
        </g>
      )}>
      {(e) => (
        <>
          <Caja e={e} a={0} b={1} />
          <Curva e={e} f={g} from={beat ? 0.2 : 0} to={1} width={3.4} color={beat ? CAL.bad : CAL.f} />
          {!beat && <Punto e={e} x={0} y={0.25} color={CAL.f} r={5.5} />}
          <Punto e={e} x={1} y={g(1)} color={beat ? CAL.bad : CAL.f} r={5.5} />
        </>
      )}
    </Grafica>
  );
}

export default function B04Global() {
  const [state, setState] = useNotebookState("num2-04", INITIAL, validate);
  const result = state.checked ? checkR4(state.g) : null;
  const actual = GES[state.g]!;
  return (
    <Leccion
      id="num2-04" title="Convergencia global" level={LEVEL} dudas={B04_DOUBTS} onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "g no se sale del intervalo", eyebrow: "primera condición",
          textos: [
            <Fragment key="a">
              <p>Para poder iterar siempre, g(x) tiene que caer <strong>dentro de [a, b]</strong> para toda x de [a, b].</p>
              <p>En el dibujo: la curva no sale del cuadrado.</p>
            </Fragment>,
            <p key="b">Si en algún punto se sale, la iterada siguiente puede escapar y ya no se asegura nada.</p>,
          ],
          figura: (beat) => <CajaFigure beat={beat} />,
        },
        {
          titulo: "La pendiente, menor que 1", eyebrow: "segunda condición",
          textos: [
            <Fragment key="a">
              <p>g tiene que <strong>acercar</strong> los puntos. Eso ocurre si su pendiente no pasa de una constante L menor que 1:</p>
              <Formula tex={String.raw`|g'(x)| \le L < 1`} />
            </Fragment>,
            <Fragment key="b">
              <p>Si la pendiente es mayor que 1 en valor absoluto, cada vuelta es más grande y la telaraña se abre.</p>
              <Note tone="green">Con las dos condiciones en [a, b], hay un único punto fijo y la iteración converge a él <strong>desde cualquier semilla</strong> de [a, b].</Note>
            </Fragment>,
          ],
          figura: (beat) => <PendienteFigure beat={beat} />,
        },
        {
          titulo: "Comprobarlo con números", eyebrow: "máximo y mínimo de g",
          textos: [
            <Fragment key="a">
              <p>Ecuación x² − 4x + 1 = 0 en [0, 1]. Se despeja la x de −4x. Como g′(x) = x/2 ≥ 0, g sube siempre: basta con mirar los <strong>extremos</strong>.</p>
              <Formula tex={String.raw`|g'(x)| = \dfrac{x}{2} \le \dfrac{1}{2} < 1`} />
              <Note tone="blue">Si g′ se anula dentro del intervalo, calcula también g en ese punto.</Note>
            </Fragment>,
            <p key="b">La misma ecuación, dividida entre x, da otra g. Tiene la misma raíz, pero en x = 1 vale 3: <strong>no cumple</strong> las condiciones en [0, 1].</p>,
          ],
          figura: (beat) => <ExtremosFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: convergencia global",
        lead: "Te dan f y un intervalo [a, b], y piden una g que converja con cualquier semilla.",
        caption: "Si una g falla, prueba a despejar otra x. No hace falta que la raíz se vea a simple vista.",
        steps: [
          { tex: String.raw`f(x) = 0 \Leftrightarrow x = g(x)`, reason: "Despeja una x. Suele servir la que lleva el coeficiente más grande." },
          { tex: String.raw`g'(x) = 0`, reason: "Busca los puntos donde g′ se anula: dicen si g sube o baja." },
          { tex: String.raw`a \le \min g \le \max g \le b`, reason: "Calcula g en los extremos y en esos puntos: todos los valores caen en [a, b]." },
          { tex: String.raw`|g'(x)| \le L < 1`, reason: "Acota |g′| en todo [a, b]. L es su máximo." },
          { tex: String.raw`x_n \to c \text{ para toda } x_0 \in [a, b]`, reason: "Conclusión: un único punto fijo y convergencia desde cualquier semilla." },
        ],
      }}
      reto={{
        titulo: "Reto: elige la g que converge",
        lead: "Las tres funciones salen de x³ + x − 1 = 0. Quédate con la que converge desde cualquier semilla de [0, 1].",
        caption: "Pulsa la ficha para cambiar de g y arrastra la semilla.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Grafica label="Reto: telaraña de la función elegida" interactive vista={{ xMin: 0, xMax: 1.15, yMin: -0.12, yMax: 1.12 }} area={{ left: 40, right: 290, top: 16, bottom: 292 }} xMarcas={[{ v: 1, label: "1" }]} yMarcas={[{ v: 1, label: "1" }]}
            overlay={(e) => (
              <g>
                <T x={390} y={60} size={16} color={CAL.muted}>Función elegida</T>
                <Pulsador x={308} y={74} w={164} h={44} texto={actual.n} label={`Función: ${actual.n}`} size={15} ok={result?.ok} onPress={() => setState((s) => ({ ...s, g: (s.g + 1) % 3, checked: false }))} />
                <T x={390} y={156} size={16} color={CAL.muted}>Semilla</T>
                <T x={390} y={184} size={22} bold color={CAL.p}>{String(state.x0).replace(".", ",")}</T>
                <ArrastreX e={e} x={state.x0} f={() => 0} min={0} max={1} paso={0.25} label={`Semilla: ${String(state.x0).replace(".", ",")}`} onChange={(x0) => setState((s) => ({ ...s, x0, checked: false }))} />
              </g>
            )}>
            {(e) => (
              <>
                <Caja e={e} a={0} b={1} />
                <TrazoTelarana e={e} g={actual.g} x0={state.x0} hasta={9} semilla="" />
              </>
            )}
          </Grafica>
        ),
      }}
    />
  );
}
