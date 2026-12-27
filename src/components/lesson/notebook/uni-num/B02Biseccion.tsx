"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { BotonSvg, CAL, n, q } from "../uni-calc/dibujo";
import { Curva, Grafica, Punto, Rotulo } from "../uni-calc/grafica";
import { pulsable } from "../uni-inf/dibujo";
import { Lienzo, T } from "../uni-myt/dibujo";
import { IterarIntervalo } from "./iterar";
import { biseccion } from "./metodos";
import { LEVEL, R2, checkR2, cubo, intervalo } from "./tema2";
import { B02_DOUBTS } from "./tema2-dudas";

/** Métodos Numéricos; Tema 2; 2. Bisección. */

type State = { mitades: string; checked: boolean };
const INITIAL: State = { mitades: "", checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return typeof s.mitades === "string" && /^[ID]{0,3}$/.test(s.mitades) ? { mitades: s.mitades, checked: s.checked === true } : INITIAL;
};

const FILAS = biseccion(cubo, 1, 2, 4);
const PX = (x: number) => q(30 + (x - 1) * 330);
const DIVISOR = ["2", "4", "8", "16"];

function ErrorFigure({ beat }: { beat: number }) {
  return (
    <Lienzo label="Cada intervalo mide la mitad que el anterior y su punto medio dista de la raíz menos de medio intervalo">
      <T x={30} y={28} size={17} bold anchor="start">a</T>
      <T x={360} y={28} size={17} bold anchor="end">b</T>
      <line x1={PX(Math.cbrt(5))} y1={36} x2={PX(Math.cbrt(5))} y2={300} stroke={CAL.ok} strokeWidth={2} strokeDasharray="6 5" />
      <T x={PX(Math.cbrt(5))} y={28} size={17} bold color={CAL.ok}>c</T>
      {FILAS.map((r, k) => {
        const y = 70 + k * 64;
        return (
          <g key={r.n}>
            <line x1={PX(r.a)} y1={y} x2={PX(r.b)} y2={y} stroke={CAL.g} strokeWidth={5} />
            {[r.a, r.b].map((x) => <line key={x} x1={PX(x)} y1={y - 8} x2={PX(x)} y2={y + 8} stroke={CAL.g} strokeWidth={3} />)}
            {beat >= 1 && <line x1={PX(r.a)} y1={y} x2={PX(r.c)} y2={y} stroke={CAL.f} strokeWidth={6} />}
            <circle cx={PX(r.c)} cy={y} r={6} fill={CAL.p} />
            <T x={PX(r.a) - 8} y={y + 26} size={17} bold color={CAL.p} anchor="end">{`x_${r.n}`}</T>
            {beat >= 1 && <T x={466} y={y + 6} size={18} bold color={CAL.f} anchor="end">{`(b − a)/${DIVISOR[k]}`}</T>}
          </g>
        );
      })}
    </Lienzo>
  );
}

const doble = (x: number) => (x - 1) ** 2;
const mixta = (x: number) => x * (x - 1) ** 2;
function DobleFigure({ beat }: { beat: number }) {
  const f = beat === 0 ? doble : mixta;
  return (
    <Grafica label={beat === 0 ? "En un cero doble la curva toca el eje sin cruzarlo" : "Con un cero simple y otro doble, el primer punto medio puede caer en el doble"}
      vista={{ xMin: -1.4, xMax: 3.4, yMin: -5, yMax: 13 }} xMarcas={beat ? [{ v: -1, label: "a" }, { v: 3, label: "b" }] : []} yMarcas={[]}>
      {(e) => (
        <>
          <Curva e={e} f={f} width={3} />
          <Punto e={e} x={1} y={0} color={CAL.bad} r={6.5} />
          <Rotulo e={e} x={1} y={0} dx={beat ? 30 : 0} dy={30} size={18} bold color={CAL.bad}>{beat ? "d, doble = punto medio" : "d, cero doble"}</Rotulo>
          {beat >= 1 && (
            <>
              <Punto e={e} x={0} y={0} color={CAL.ok} r={6.5} />
              <Rotulo e={e} x={0} y={0} dx={-38} dy={-14} size={18} bold color={CAL.ok}>c, simple</Rotulo>
              <Punto e={e} x={-1} y={f(-1)} color={CAL.g} />
              <Punto e={e} x={3} y={f(3)} color={CAL.g} />
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

function RetoFigure({ mitades, ok, onChange }: { mitades: string; ok: boolean; onChange: (m: string) => void }) {
  const [a, b] = intervalo(mitades);
  const c = (a + b) / 2;
  const hecho = mitades.length === 3;
  const puntos = [...new Set([1, 2, ...[1, 2, 3].flatMap((k) => (k <= mitades.length ? intervalo(mitades.slice(0, k)) : [])), ...(hecho ? [] : [c])])];
  return (
    <Grafica label="Reto: quedarse tres veces con la mitad que encierra la raíz" interactive vista={{ xMin: 0.92, xMax: 2.08, yMin: -2.4, yMax: 2.6 }} xMarcas={[]} yMarcas={[]} yLabel="f"
      overlay={(e) => (
        <g>
          {!hecho && ([["I", a, c, "izquierda"], ["D", c, b, "derecha"]] as const).map(([m, x0, x1, nombre]) => (
            <g key={m} {...pulsable(`Mitad ${nombre}: de ${n(x0, 3)} a ${n(x1, 3)}`, () => onChange(mitades + m))}>
              <rect x={q(e.X(x0) + 1.5)} y={236} width={q(e.X(x1) - e.X(x0) - 3)} height={40} rx={6} fill={CAL.pTint} stroke={CAL.p} strokeWidth={1.8} />
              <T x={(e.X(x0) + e.X(x1)) / 2} y={262} size={17} bold color={CAL.p}>{m === "I" ? "←" : "→"}</T>
            </g>
          ))}
          {hecho && <T x={253} y={262} size={18} bold color={ok ? CAL.ok : CAL.p}>{`intervalo: de ${n(a, 3)} a ${n(b, 3)}`}</T>}
          {mitades.length > 0 && <BotonSvg x={376} y={284} w={92} h={28} label="Deshacer la última elección" text="Deshacer" onPress={() => onChange(mitades.slice(0, -1))} />}
        </g>
      )}>
      {(e) => (
        <>
          <rect x={q(e.X(a))} y={e.top} width={q(e.X(b) - e.X(a))} height={214} fill={CAL.g} opacity={0.12} />
          {ok && <Curva e={e} f={R2.f} width={3} />}
          {puntos.map((x) => {
            const pos = R2.f(x) > 0;
            const color = pos ? CAL.ok : CAL.bad;
            return (
              <g key={x}>
                <line x1={q(e.X(x))} y1={q(e.Y(0))} x2={q(e.X(x))} y2={q(e.Y(R2.f(x)))} stroke={color} strokeWidth={2} strokeDasharray="5 4" />
                <Punto e={e} x={x} y={R2.f(x)} color={color} r={6.5} />
                {(x === a || x === b || (x === c && !hecho)) && <Rotulo e={e} x={x} y={0} dy={pos ? 20 : -9} size={16} bold>{n(x, 3)}</Rotulo>}
              </g>
            );
          })}
        </>
      )}
    </Grafica>
  );
}

export default function B02Biseccion() {
  const [state, setState] = useNotebookState("num2-02", INITIAL, validate);
  const result = state.checked ? checkR2(state.mitades) : null;
  return (
    <Leccion
      id="num2-02" title="Bisección" level={LEVEL} dudas={B02_DOUBTS} onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Partir por la mitad", eyebrow: "el método",
          textos: [
            <p key="a">f es continua y cambia de signo en [a, b]: ahí hay una raíz.</p>,
            <p key="b">Se toma el <strong>punto medio</strong> x₁ y se mira el signo de f. Aquí es negativo, como en a: la raíz está a la derecha.</p>,
            <p key="c">El punto medio sustituye al extremo que tiene su <strong>mismo signo</strong>, y se vuelve a partir.</p>,
            <p key="d">Cada fila de la tabla es un intervalo la mitad de largo, siempre con la raíz dentro.</p>,
          ],
          figura: (beat) => <IterarIntervalo label="Bisección: el intervalo que encierra la raíz se parte por la mitad" vista={{ xMin: 0.85, xMax: 2.15, yMin: -7.5, yMax: 4.5 }} f={cubo} a={1} b={2} pasos={3} hasta={beat} xMarcas={[]} />,
        },
        {
          titulo: "Cuánto error queda", eyebrow: "número de iteraciones",
          textos: [
            <p key="a">En cada fila, xₙ es el centro del intervalo y la raíz c está en algún lugar de él.</p>,
            <Fragment key="b">
              <p>Del centro a cualquier punto hay como mucho <strong>medio intervalo</strong>:</p>
              <Formula tex={String.raw`|x_n - c| \le \dfrac{b - a}{2^n}`} />
              <Note tone="green">La cota no depende de f: n se puede calcular antes de empezar.</Note>
            </Fragment>,
          ],
          figura: (beat) => <ErrorFigure beat={beat} />,
        },
        {
          titulo: "Ceros simples y dobles", eyebrow: "cuándo falla",
          textos: [
            <Fragment key="a">
              <p>Un cero d es <strong>simple</strong> si f′(d) ≠ 0. Es <strong>doble</strong> si f(d) = f′(d) = 0 y f″(d) ≠ 0.</p>
              <p>En un cero doble la curva toca el eje sin cruzarlo: no hay cambio de signo.</p>
            </Fragment>,
            <p key="b">Aun así, bisección puede acabar en él: basta con que un punto medio caiga justo en d. Entonces f vale 0 y el método se para.</p>,
          ],
          figura: (beat) => <DobleFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: bisección",
        lead: "Se conocen f, el intervalo [a, b] y la tolerancia ε.",
        caption: "Si n sale con decimales, se toma el entero siguiente.",
        steps: [
          { tex: String.raw`f(a) \cdot f(b) < 0`, reason: "Comprueba que f es continua y cambia de signo: el método se puede usar." },
          { tex: String.raw`x_n = \dfrac{a_n + b_n}{2}`, reason: "Punto medio del intervalo actual." },
          { tex: String.raw`f(a_n) \cdot f(x_n) < 0 \Rightarrow b_{n+1} = x_n`, reason: "Si el producto es negativo, la raíz está a la izquierda y b pasa a ser xₙ. Si es positivo, a pasa a ser xₙ." },
          { tex: String.raw`\dfrac{b - a}{2^n} < \varepsilon \Rightarrow n > \log_2 \dfrac{b - a}{\varepsilon}`, reason: "Iteraciones que garantizan la tolerancia. Con la calculadora, log₂ es ln dividido entre ln 2." },
        ],
      }}
      reto={{
        titulo: "Reto: quédate con la mitad buena",
        lead: "f es continua en [1, 2]. Solo ves su valor en algunos puntos. Elige tres veces la mitad que encierra la raíz.",
        caption: "Pulsa la flecha de una mitad. Verde: f positiva; rojo: f negativa.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure mitades={state.mitades} ok={result?.ok === true} onChange={(mitades) => setState({ mitades, checked: false })} />,
      }}
    />
  );
}
