"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { ArrastreX, BandaX, Curva, Grafica, Punto, Vertical } from "../uni-calc/grafica";
import { MAQUINA } from "./D08Van";
import { CAL, Hoja, Leccion, Pulsador, T, levelEmpresa } from "./dibujo";
import { Barra, R } from "./tema4-piezas";
import { ELEGIR_9, INICIAL_9, PROYECTOS_9, checkR9, siguiente, van, type R9 } from "./tema4";
import { D09_DOUBTS } from "./tema4-dudas";

/** Empresa; Tema 4; 9. TIR y plazo de recuperación. */

type State = R9 & { checked: boolean };
const INITIAL: State = { ...INICIAL_9, checked: false };
const tasa = (v: unknown): v is number => Number.isInteger(v) && (v as number) >= 0 && (v as number) <= 38;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return tasa(s.tirB) && tasa(s.corte) && (ELEGIR_9 as readonly string[]).includes(s.d!) ? { tirB: s.tirB, corte: s.corte, d: s.d!, checked: s.checked === true } : INITIAL;
};

const curva = (flujos: readonly number[], escala = 1) => (x: number) => van(flujos, x / 100) / escala;

function TirFigure({ beat }: { beat: number }) {
  const f = curva(MAQUINA, 1000);
  return (
    <Grafica label="La TIR es la tasa en que la curva del VAN corta al eje: aquí, el 21,9 %" vista={{ xMin: 0, xMax: 42, yMin: -4, yMax: 7 }} xLabel="tasa (%)" yLabel="VAN (miles de €)">
      {(e) => (
        <>
          {beat >= 1 && <BandaX e={e} x0={0} x1={21.86} color={CAL.ok} />}
          <Curva e={e} f={f} to={40} width={3} />
          <Punto e={e} x={21.86} y={0} r={6.5} />
          <T x={e.X(23)} y={e.Y(1)} size={20} bold anchor="start" color={CAL.p}>TIR ≈ 21,9 %</T>
          {beat >= 1 && (
            <>
              <T x={e.X(10.5)} y={e.Y(-1.7)} size={18} bold color={CAL.ok}>i menor que la TIR:</T>
              <T x={e.X(10.5)} y={e.Y(-1.7) + 23} size={18} bold color={CAL.ok}>se acepta</T>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

/** Curvas de VAN de dos proyectos con su corte de Fisher (también en el ejercicio). */
export function FisherFigure({ beat }: { beat: number }) {
  const A = curva([-6600, 4800, 4200]);
  const B = curva([-10500, 6600, 6600]);
  return (
    <Grafica label="VAN de los proyectos A y B según la tasa: se cortan en el 4,8 %" vista={{ xMin: 0, xMax: 28, yMin: -800, yMax: 3000 }} area={{ left: 50, right: 466, top: 16, bottom: 292 }} xLabel="tasa (%)" yLabel="VAN (€)">
      {(e) => (
        <>
          <Curva e={e} f={A} color={CAL.f} width={3} />
          <Curva e={e} f={B} color={CAL.g} width={3} to={22} />
          <T x={e.X(11)} y={e.Y(A(11)) - 12} size={20} bold anchor="start" color={CAL.f}>A</T>
          <T x={e.X(12)} y={e.Y(B(12)) + 24} size={20} bold anchor="end" color={CAL.g}>B</T>
          {beat >= 1 && (
            <>
              <Vertical e={e} x={4.85} color={CAL.p} />
              <Punto e={e} x={4.85} y={A(4.85)} r={6.5} />
              <T x={e.X(5.7)} y={e.Y(A(4.85)) - 12} size={19} bold anchor="start" color={CAL.p}>corte de Fisher: 4,8 %</T>
            </>
          )}
          {beat >= 2 && (
            <>
              <Punto e={e} x={16.71} y={0} color={CAL.g} r={5.5} />
              <Punto e={e} x={24.03} y={0} color={CAL.f} r={5.5} />
              <T x={e.X(16)} y={e.Y(-640)} size={17} bold anchor="end" color={CAL.g}>TIR de B: 16,7 %</T>
              <T x={e.X(27.6)} y={e.Y(560)} size={17} bold anchor="end" color={CAL.f}>TIR de A: 24 %</T>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

function PlazoFigure({ beat }: { beat: number }) {
  const Y = 140;
  const px = 13;
  const act = beat >= 1;
  return (
    <Hoja label="Dinero acumulado de una inversión de 10 000 € con 4000 € al año, sin actualizar y actualizado al 8 %">
      <T x={240} y={22} size={18} bold>Acumulado al final de cada año, en miles de €</T>
      <path d={`M 14 ${Y} H 466`} stroke={CAL.axis} strokeWidth={1.8} />
      {[-10, -6, -2, 2, 6].map((v, k) => {
        const d = [-10, -6.3, -2.9, 0.3, 3.2][k]!;
        const x = 58 + k * 91;
        const rot = (u: number) => String(u).replace("-", "−").replace(".", ",");
        return (
          <g key={k}>
            <Barra x={act ? x - 20 : x} y={Y} h={v * px} w={36} n={rot(v)} color={CAL.f} size={18} />
            {act && <Barra x={x + 20} y={Y} h={d * px} w={36} n={rot(d)} color={CAL.p} size={18} />}
            <T x={x} y={314} size={17} color={CAL.muted}>{k ? `año ${k}` : "hoy"}</T>
          </g>
        );
      })}
      <T x={300} y={act ? 250 : 262} size={18} bold anchor="start" color={CAL.f}>azul: sin actualizar</T>
      {act && <T x={300} y={274} size={18} bold anchor="start" color={CAL.p}>morado: al 8 %</T>}
    </Hoja>
  );
}

const FA = curva(PROYECTOS_9.A);
const FB = curva(PROYECTOS_9.B);

export default function D09Tir() {
  const [state, setState] = useNotebookState("emp4-09", INITIAL, validate);
  const result = state.checked ? checkR9(state) : null;
  return (
    <Leccion
      id="emp4-09"
      title="TIR y plazo de recuperación"
      level={levelEmpresa(4)}
      dudas={D09_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "La tasa que anula el VAN",
          eyebrow: "tasa interna de retorno",
          figura: (beat) => <TirFigure beat={beat} />,
          textos: [
            <p key="a">La <strong>TIR</strong> es la tasa de descuento con la que el VAN vale 0. Es la rentabilidad propia de la inversión: la máquina de 10 000 € rinde un 21,9 % al año.</p>,
            <div key="b">
              <p>Se compara con la tasa i. Si TIR {">"} i, el VAN es positivo y se acepta. Si TIR {"<"} i, se rechaza.</p>
              <Note>Atajo de examen: si con la tasa i el VAN sale negativo, la TIR es menor que i. No hace falta calcularla.</Note>
            </div>,
          ],
        },
        {
          titulo: "Cuando VAN y TIR no coinciden",
          eyebrow: "el corte de Fisher",
          figura: (beat) => <FisherFigure beat={beat} />,
          textos: [
            <p key="a">El proyecto A cuesta 6600 € y el B, 10 500 €. Con tasas bajas, B deja más dinero; al subir la tasa, su VAN cae más deprisa.</p>,
            <p key="b">Las curvas se cruzan en el 4,8 %: es el <strong>corte de Fisher</strong>. A la izquierda conviene B; a la derecha, A.</p>,
            <div key="c">
              <p>La TIR siempre prefiere A, sea cual sea la tasa. Por eso, con tasas menores que la del corte, los dos criterios se contradicen.</p>
              <Note tone="red">Si discrepan y solo se puede hacer uno, manda el VAN: mide los euros que se ganan, no el porcentaje.</Note>
            </div>,
          ],
        },
        {
          titulo: "El plazo de recuperación",
          eyebrow: "¿cuánto se tarda en recuperar?",
          figura: (beat) => <PlazoFigure beat={beat} />,
          textos: [
            <p key="a">Es el tiempo que tardan los flujos en cubrir el desembolso. Con 10 000 € y 4000 al año, el acumulado pasa a positivo en el <strong>tercer año</strong>.</p>,
            <p key="b">Mejor con los flujos <strong>actualizados</strong>, como en el examen. Al 8 % también se recupera en el tercero, pero por muy poco.</p>,
            <div key="c">
              <p>Cuanto más corto, menos riesgo. Pero no dice cuánto se gana, porque no mira lo que se cobra después.</p>
              <Note>Si al final el acumulado actualizado sigue siendo negativo, la inversión no se recupera nunca. Pasa siempre que el VAN es negativo.</Note>
            </div>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula",
        lead: "Con dos flujos, la TIR sale de una ecuación de segundo grado; con más, de la hoja de cálculo.",
        caption: "El corte de Fisher sale igual: se igualan los dos VAN y se despeja la tasa.",
        steps: [
          { tex: String.raw`0 = -A + \dfrac{Q_1}{1 + r} + \dfrac{Q_2}{(1 + r)^2}`, reason: "Igualamos el VAN a 0 y llamamos r a la tasa." },
          { tex: String.raw`x = 1 + r`, reason: "Cambiamos de variable y multiplicamos todo por x al cuadrado." },
          { tex: String.raw`A x^2 - Q_1 x - Q_2 = 0`, reason: "Resolvemos y nos quedamos con la solución positiva." },
          { tex: String.raw`r = x - 1 > i`, reason: "Deshacemos el cambio y comparamos con la tasa: si es mayor, aceptamos." },
          { tex: String.raw`-A + \dfrac{Q_1}{1 + i} + \cdots + \dfrac{Q_p}{(1 + i)^p} \ge 0`, reason: "Para el plazo, sumamos los flujos actualizados año a año hasta cubrir el desembolso: p es el primer año en que pasa." },
        ],
      }}
      reto={{
        titulo: "Reto: A o B",
        lead: "A: pagas 1000 € y, en un año, cobras 1300. B: pagas 2000 y cobras 2500. Marca la TIR de B y el corte de Fisher, y elige proyecto con una tasa del 10 %.",
        caption: "Arrastra los dos puntos y pulsa la ficha. La cuadrícula ayuda a leer las tasas.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Grafica
            label="Reto: curvas del VAN de A y de B con dos puntos que se arrastran"
            interactive
            vista={{ xMin: 0, xMax: 40, yMin: -260, yMax: 560 }}
            area={{ left: 48, right: 466, top: 16, bottom: 300 }}
            xLabel="tasa (%)"
            yLabel="VAN (€)"
            overlay={(e) => (
              <>
                <ArrastreX e={e} x={state.corte} f={FA} min={0} max={38} paso={1} color={result?.ok ? CAL.ok : CAL.p} label={`Corte de Fisher: ${state.corte} %`} onChange={(corte) => setState((s) => ({ ...s, corte, checked: false }))} />
                <ArrastreX e={e} x={state.tirB} f={() => 0} min={0} max={38} paso={1} color={result?.ok ? CAL.ok : CAL.bad} label={`TIR de B: ${state.tirB} %`} onChange={(tirB) => setState((s) => ({ ...s, tirB, checked: false }))} />
                <R x={286} y={42} size={18} bold anchor="start" color={CAL.p}>{`corte: ${state.corte} %`}</R>
                <R x={286} y={66} size={18} bold anchor="start" color={CAL.bad}>{`TIR de B: ${state.tirB} %`}</R>
                <T x={286} y={96} size={18} bold anchor="start">con el 10 %:</T>
                <Pulsador x={398} y={76} w={54} h={30} size={20} texto={state.d} label="Proyecto elegido con el 10 %" ok={result?.ok} onPress={() => setState((s) => ({ ...s, d: siguiente(ELEGIR_9 as readonly string[], s.d), checked: false }))} />
              </>
            )}
          >
            {(e) => (
              <>
                <Curva e={e} f={FA} color={CAL.f} width={3} to={38} />
                <Curva e={e} f={FB} color={CAL.g} width={3} to={38} />
                <T x={e.X(3)} y={e.Y(FA(3)) + 24} size={20} bold color={CAL.f}>A</T>
                <T x={e.X(4)} y={e.Y(FB(4)) - 12} size={20} bold color={CAL.g}>B</T>
              </>
            )}
          </Grafica>
        ),
      }}
    />
  );
}
