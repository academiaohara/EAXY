"use client";

import { Formula, M, Note } from "../primitives";
import { useNotebookState } from "../state";
import { BotonSvg, CAL, Lectura, n } from "../uni-calc/dibujo";
import { Curva, Grafica, Punto, Rotulo } from "../uni-calc/grafica";
import { type Cx } from "./plano";
import { Hoja } from "./matriz";
import { Exp, Leccion, PlanoUnidad, Trayectoria, Tx, enRango } from "./hojas";
import { E08_DOUBTS } from "./tema5-dudas";
import { R8, checkR8, onda } from "./tema5";

/** Álgebra Lineal · Tema 5 · 8. Sistemas Y′ = AY con valores propios complejos: soluciones reales. */

type State = { a: number; b: number; checked: boolean };
const INITIAL: State = { a: R8.a, b: R8.b, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = enRango(s.a, R8.aMin, R8.aMax, R8.aPaso) && enRango(s.b, R8.bMin, R8.bMax);
  return { a: ok ? s.a! : R8.a, b: ok ? s.b! : R8.b, checked: s.checked === true };
};

const caja = (x: number, y: number, w: number, color: string, fill: string) => <rect x={x} y={y} width={w} height={48} rx={10} fill={fill} stroke={color} strokeWidth={1.6} />;

function ParteFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="De la solución compleja salen dos soluciones reales: su parte real y su parte imaginaria">
      <Tx x={240} y={36} anchor="middle" size={14} color={CAL.muted}>λ = a + bi con vector propio complejo v</Tx>
      {caja(130, 54, 220, CAL.p, CAL.pTint)}
      <Tx x={240} y={86} anchor="middle" size={18} color={CAL.p}><Exp antes="Φ(x) = " exponente="λx" despues=" v" /></Tx>
      <Tx x={240} y={130} anchor="middle" size={14} color={CAL.muted}>solución compleja</Tx>
      {beat >= 1 && (
        <>
          <line x1={190} y1={144} x2={130} y2={186} stroke={CAL.f} strokeWidth={1.8} />
          <line x1={290} y1={144} x2={350} y2={186} stroke={CAL.g} strokeWidth={1.8} />
          {caja(40, 190, 180, CAL.f, CAL.fTint)}
          {caja(260, 190, 180, CAL.g, CAL.gTint)}
          <Tx x={130} y={221} anchor="middle" size={17} color={CAL.f}>parte real de Φ</Tx>
          <Tx x={350} y={221} anchor="middle" size={17} color={CAL.g}>parte imag. de Φ</Tx>
          <Tx x={240} y={276} anchor="middle" size={15} color={CAL.ok} bold>dos soluciones reales independientes</Tx>
        </>
      )}
    </Hoja>
  );
}

const giro = (a: number) => (t: number): Cx => [1.8 * Math.exp(a * t) * Math.cos(t), 1.8 * Math.exp(a * t) * Math.sin(t)];

function EspiralFigure({ beat }: { beat: number }) {
  return (
    <PlanoUnidad label="Con λ = a ± bi la solución gira: en círculo si a = 0 y en espiral hacia el origen si a es negativo" centro={[0.4, 0]} alto={4.8} ejes={["y₁", "y₂"]}>
      {(e) => (
        <>
          <Trayectoria e={e} f={giro(0)} desde={0} hasta={2 * Math.PI} flecha={2.2} color={CAL.f} />
          <Punto e={e} x={1.8} y={0} color={CAL.p} r={5} />
          <Rotulo e={e} x={1.8} y={0} dx={10} dy={-10} color={CAL.p} anchor="start">Y(0)</Rotulo>
          <Rotulo e={e} x={1.27} y={1.27} dx={14} dy={-6} color={CAL.f} anchor="start">a = 0: se repite</Rotulo>
          {beat >= 1 && (
            <>
              <Trayectoria e={e} f={giro(-0.22)} desde={0} hasta={16} flecha={2.6} color={CAL.g} />
              <Rotulo e={e} x={1.3} y={-1.3} dx={14} dy={16} color={CAL.g} anchor="start">a negativo: va al 0</Rotulo>
            </>
          )}
        </>
      )}
    </PlanoUnidad>
  );
}

function OndaFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Cada componente es una onda cuya altura sigue la exponencial de la parte real" vista={{ xMin: -0.3, xMax: 6.3, yMin: -1.4, yMax: 1.4 }}>
      {(e) => (
        <>
          <Curva e={e} f={onda(-0.35, 3)} from={0} />
          <Rotulo e={e} x={2.1} y={0.5} dx={8} dy={-16} color={CAL.f} anchor="start">b marca la frecuencia</Rotulo>
          {beat >= 1 && (
            <>
              <Curva e={e} f={(x) => Math.exp(-0.35 * x)} from={0} color={CAL.g} dashed width={1.8} />
              <Curva e={e} f={(x) => -Math.exp(-0.35 * x)} from={0} color={CAL.g} dashed width={1.8} />
              <Rotulo e={e} x={1} y={0.95} dx={10} dy={-6} color={CAL.g} anchor="start">a marca la altura</Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

function RetoFigure({ a, b, solved, onChange }: { a: number; b: number; solved: boolean; onChange: (a: number, b: number) => void }) {
  return (
    <Grafica
      label="Reto: ajustar la parte real a y la parte imaginaria b de λ hasta que la onda coincida con la dada"
      vista={{ xMin: -0.3, xMax: 6.3, yMin: -1.7, yMax: 1.9 }}
      interactive
      overlay={() => (
        <g>
          <rect x={64} y={8} width={404} height={38} rx={8} fill="#fffef7" />
          <BotonSvg x={76} y={14} w={30} label="Disminuir a" text="−" disabled={a <= R8.aMin} onPress={() => onChange(a - R8.aPaso, b)} />
          <Tx x={150} y={33} anchor="middle" size={16} bold color={CAL.p}>{`a = ${n(a)}`}</Tx>
          <BotonSvg x={194} y={14} w={30} label="Aumentar a" text="+" disabled={a >= R8.aMax} onPress={() => onChange(a + R8.aPaso, b)} />
          <BotonSvg x={260} y={14} w={30} label="Disminuir b" text="−" color={CAL.g} disabled={b <= R8.bMin} onPress={() => onChange(a, b - 1)} />
          <Tx x={324} y={33} anchor="middle" size={16} bold color={CAL.g}>{`b = ${n(b)}`}</Tx>
          <BotonSvg x={358} y={14} w={30} label="Aumentar b" text="+" color={CAL.g} disabled={b >= R8.bMax} onPress={() => onChange(a, b + 1)} />
          <Lectura x={330} y={262} w={138} lines={[a === 0 ? `λ = ± ${b === 1 ? "" : n(b)}i` : `λ = ${n(a)} ± ${b === 1 ? "" : n(b)}i`]} tone={solved ? "ok" : "neutral"} />
        </g>
      )}
    >
      {(e) => (
        <>
          <Curva e={e} f={onda(R8.a0, R8.b0)} from={0} color={CAL.muted} width={7} opacity={0.35} />
          <Curva e={e} f={onda(a, b)} from={0} color={solved ? CAL.ok : CAL.p} />
        </>
      )}
    </Grafica>
  );
}

export default function E08SistemasComplejos() {
  const [state, setState] = useNotebookState("alg5-08", INITIAL, validate);
  const result = state.checked ? checkR8(state.a, state.b) : null;
  return (
    <Leccion
      id="alg5-08"
      title="Sistemas con valores propios complejos"
      dudas={E08_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Dos soluciones reales de una compleja",
          eyebrow: "lo que cae siempre en el examen",
          textos: [
            <>
              <p>Con λ = a + bi y su vector propio v, la fórmula de siempre da una solución compleja. Se separa con la fórmula de Euler:</p>
              <Formula tex={String.raw`e^{(a + bi)x} = e^{ax}(\cos bx + i \operatorname{sen} bx)`} />
            </>,
            <>
              <p>Como A es real, la parte real y la parte imaginaria de esa solución también son soluciones, y son independientes.</p>
              <Note tone="blue">El conjugado a − bi no aporta nada nuevo: daría las mismas dos. Cada par de conjugados cuenta por dos soluciones.</Note>
            </>,
          ],
          figura: (beat) => <ParteFigure beat={beat} />,
        },
        {
          titulo: "Las dos fórmulas",
          eyebrow: "separar el vector en dos",
          textos: [
            <>
              <p>
                Se escribe el vector propio como <M tex="v = p + qi" />, con p y q reales, y se multiplica:
              </p>
              <Formula tex={String.raw`Y_1 = e^{ax}(p \cos bx - q \operatorname{sen} bx)`} />
              <Formula tex={String.raw`Y_2 = e^{ax}(q \cos bx + p \operatorname{sen} bx)`} />
            </>,
            <>
              <p>La primera es la parte real y la segunda, la imaginaria. El signo menos sale de i² = −1.</p>
              <Note tone="blue">En el plano, la solución gira alrededor del origen. Si a es negativo se acerca; si es positivo, se aleja.</Note>
            </>,
          ],
          figura: (beat) => <EspiralFigure beat={beat} />,
        },
        {
          titulo: "Solución general real",
          eyebrow: "juntar valores reales y complejos",
          textos: [
            <>
              <p>Cada valor propio real da una exponencial por su vector, y cada par conjugado, las dos ondas anteriores. En orden 3, con un valor real λ₁ y un par:</p>
              <Formula tex={String.raw`Y = C_1 e^{\lambda_1 x} v_1 + C_2 Y_1 + C_3 Y_2`} />
            </>,
            <>
              <p>La parte real a decide si las ondas crecen o se apagan, y la parte imaginaria b, lo rápido que oscilan.</p>
              <Note tone="blue">Las constantes son reales y se hallan con la condición inicial, igual que antes.</Note>
            </>,
          ],
          figura: (beat) => <OndaFigure beat={beat} />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: un sistema de orden 3",
        lead: (
          <>
            Halla la solución general real de <M tex="Y' = \begin{pmatrix} -1 & 1 & -1 \\ 0 & 0 & 1 \\ 1 & -1 & 1 \end{pmatrix} Y" />.
          </>
        ),
        caption: "Del par conjugado solo se usa uno de los dos valores propios.",
        steps: [
          { tex: String.raw`p(\lambda) = -\lambda(\lambda^2 + 1) \Rightarrow \lambda = 0,\ \lambda = \pm i`, reason: "Calculamos los valores propios: uno real y un par conjugado." },
          { tex: String.raw`S(0) = \langle (1, 1, 0) \rangle,\quad S(i) = \langle (-i, 1, i) \rangle`, reason: "Resolvemos los sistemas de A y de A − iI." },
          { tex: String.raw`v = \begin{pmatrix} 0 \\ 1 \\ 0 \end{pmatrix} + i \begin{pmatrix} -1 \\ 0 \\ 1 \end{pmatrix}`, reason: "Separamos el vector propio complejo en p + qi." },
          { tex: String.raw`Y_1 = \begin{pmatrix} \operatorname{sen} x \\ \cos x \\ -\operatorname{sen} x \end{pmatrix},\quad Y_2 = \begin{pmatrix} -\cos x \\ \operatorname{sen} x \\ \cos x \end{pmatrix}`, reason: "Aplicamos las dos fórmulas con a = 0 y b = 1." },
          { tex: String.raw`Y = C_1 \begin{pmatrix} 1 \\ 1 \\ 0 \end{pmatrix} + C_2 Y_1 + C_3 Y_2`, reason: "Combinamos las tres soluciones: la del valor propio 0 es constante." },
        ],
      }}
      reto={{
        titulo: "Reto: leer λ en la onda",
        lead: (
          <>
            La curva gris es <M tex="y = e^{ax}\cos bx" /> con valores propios <M tex="a \pm bi" />. Cambia a y b hasta que la tuya quede encima.
          </>
        ),
        caption: "Empieza por b, que decide dónde corta la onda al eje, y sigue con a.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: <RetoFigure a={state.a} b={state.b} solved={result?.ok === true} onChange={(a, b) => setState({ a, b, checked: false })} />,
      }}
    />
  );
}
