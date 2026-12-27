"use client";

import { Fragment } from "react";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { CAL, q } from "../uni-calc/dibujo";
import { Curva, Grafica, type Ejes } from "../uni-calc/grafica";
import { Boton } from "./boton";
import { NEWTON2, checkNewton2 } from "./tema-extra";
import { LEVEL } from "./tema2";
import { B09_DOUBTS } from "./tema2-dudas";

/** Métodos Numéricos; Tema 2; 9. Sistemas no lineales. */

const VISTA = { xMin: -0.4, xMax: 3.6, yMin: -0.6, yMax: 3 };
const circulo = (x: number) => Math.sqrt(5 - x * x);
const parabola = (x: number) => x * x - 3;

function Punto({ e, x, y, color, texto }: { e: Ejes; x: number; y: number; color: string; texto: string }) {
  return (
    <g>
      <circle cx={q(e.X(x))} cy={q(e.Y(y))} r={6} fill={color} />
      <text x={q(e.X(x) + 9)} y={q(e.Y(y) - 8)} fontSize={14} fontWeight={700} fill={color}>{texto}</text>
    </g>
  );
}

function Curvas({ e }: { e: Ejes }) {
  return (
    <>
      <Curva e={e} f={circulo} from={0} to={Math.sqrt(5)} />
      <Curva e={e} f={parabola} color={CAL.g} />
    </>
  );
}

const Tangentes = ({ e }: { e: Ejes }) => (
  <>
    <Curva e={e} f={(x) => 3.5 - x} color={CAL.f} dashed />
    <Curva e={e} f={(x) => 2 * x - 4} color={CAL.g} dashed />
  </>
);

function Figura({ beat, modo }: { beat: number; modo: "raiz" | "newton" | "fijo" }) {
  return (
    <Grafica label="Un círculo y una parábola que se cortan en la solución del sistema" vista={VISTA}>
      {(e) => (
        <>
          <Curvas e={e} />
          {modo === "raiz" && beat >= 2 && <Punto e={e} x={2} y={1} color={CAL.p} texto="(2; 1)" />}
          {modo === "newton" && <Punto e={e} x={1} y={1} color={CAL.ink} texto="u₀" />}
          {modo === "newton" && beat >= 1 && <Tangentes e={e} />}
          {modo === "newton" && beat >= 2 && <Punto e={e} x={2.5} y={1} color={CAL.p} texto="u₁" />}
          {modo === "fijo" && [[1, 1], [Math.sqrt(4), 1]].slice(0, beat >= 1 ? 2 : 1).map(([x, y], k) => <Punto key={k} e={e} x={x!} y={y!} color={k ? CAL.p : CAL.ink} texto={k ? "G(u₀)" : "u₀"} />)}
        </>
      )}
    </Grafica>
  );
}

type State = { x: number; y: number; checked: boolean };
const INITIAL: State = { x: NEWTON2.inicial[0], y: NEWTON2.inicial[1], checked: false };
const validate = (rawState: unknown): State => {
  const s = (rawState ?? {}) as Partial<State>;
  const ok = (v: unknown) => enRango(v, NEWTON2.min, NEWTON2.max, NEWTON2.paso);
  return ok(s.x) && ok(s.y) ? { x: s.x!, y: s.y!, checked: s.checked === true } : INITIAL;
};

export default function B09Sistemas() {
  const [state, setState] = useNotebookState("num2-09", INITIAL, validate);
  const result = state.checked ? checkNewton2(state.x, state.y) : null;
  const mueve = (dx: number, dy: number) =>
    setState({ x: Math.min(NEWTON2.max, Math.max(NEWTON2.min, state.x + dx)), y: Math.min(NEWTON2.max, Math.max(NEWTON2.min, state.y + dy)), checked: false });
  return (
    <Leccion id="num2-09" title="Sistemas no lineales" level={LEVEL} dudas={B09_DOUBTS} onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Dos ecuaciones a la vez", eyebrow: "planteamiento",
          textos: [
            <Fragment key="a"><p>Se buscan x e y que cumplan las dos ecuaciones:</p><Formula tex={String.raw`x^2 + y^2 = 5 \qquad y = x^2 - 3`} /></Fragment>,
            <Fragment key="b"><p>Se escriben como F(u) = 0, con u = (x, y).</p><Formula tex={String.raw`F(u) = \left( x^2 + y^2 - 5,\ y - x^2 + 3 \right)`} /></Fragment>,
            <p key="c">Cada ecuación es una curva y la solución es un corte.</p>,
          ],
          figura: (beat) => <Figura beat={beat} modo="raiz" />,
        },
        {
          titulo: "Newton en dos variables", eyebrow: "linealizar",
          textos: [
            <p key="a">Se parte de una semilla, igual que con una sola ecuación.</p>,
            <p key="b">Cada curva se sustituye por su recta tangente en ese punto. Las derivadas forman la matriz jacobiana J.</p>,
            <Fragment key="c"><p>El corte de las dos rectas es el punto siguiente:</p><Formula tex={String.raw`J(u_n)\, \Delta = -F(u_n) \qquad u_{n+1} = u_n + \Delta`} /></Fragment>,
          ],
          figura: (beat) => <Figura beat={beat} modo="newton" />,
        },
        {
          titulo: "Punto fijo en dos variables", eyebrow: "despejar",
          textos: [
            <Fragment key="a"><p>Se despeja una incógnita de cada ecuación y se escribe u = G(u).</p><Formula tex={String.raw`x = \sqrt{5 - y^2} \qquad y = x^2 - 3`} /></Fragment>,
            <Fragment key="b"><p>Se itera desde una semilla:</p><Formula tex={String.raw`u_{n+1} = G(u_n)`} /></Fragment>,
            <Note key="c" tone="red">Converge en una región que G no abandone si una norma de su jacobiana es menor que 1. No todo despeje sirve.</Note>,
          ],
          figura: (beat) => <Figura beat={beat} modo="fijo" />,
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: un paso de Newton", lead: "Te dan el sistema y la semilla.", caption: "No se calcula la inversa: se resuelve el sistema lineal.",
        steps: [
          { tex: String.raw`F = (f_1, f_2)`, reason: "Todo a un lado de cada ecuación." },
          { tex: String.raw`J = \begin{pmatrix} \partial_x f_1 & \partial_y f_1 \\ \partial_x f_2 & \partial_y f_2 \end{pmatrix}`, reason: "Una fila por ecuación y una columna por incógnita." },
          { tex: String.raw`J(u_n)\, \Delta = -F(u_n)`, reason: "Sistema lineal 2 por 2." },
          { tex: String.raw`u_{n+1} = u_n + \Delta`, reason: "Se repite hasta que Δ sea pequeño." },
        ],
      }}
      reto={{
        titulo: "Reto: da el paso de Newton",
        lead: "La semilla es (1; 1). Lleva el punto morado hasta el iterado siguiente.",
        caption: "Las rectas discontinuas son las tangentes en la semilla. Usa los botones.", result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Grafica label="Reto: siguiente punto de Newton" interactive vista={VISTA} area={{ left: 40, right: 466, top: 16, bottom: 250 }}
            overlay={() => (
              <>
                <Boton x={90} y={280} texto="←" label="Mover a la izquierda" onPress={() => mueve(-NEWTON2.paso, 0)} />
                <Boton x={150} y={280} texto="→" label="Mover a la derecha" onPress={() => mueve(NEWTON2.paso, 0)} />
                <Boton x={280} y={280} texto="↑" label="Subir" onPress={() => mueve(0, NEWTON2.paso)} />
                <Boton x={340} y={280} texto="↓" label="Bajar" onPress={() => mueve(0, -NEWTON2.paso)} />
              </>
            )}>
            {(e) => (
              <>
                <Curvas e={e} />
                <Tangentes e={e} />
                {(state.x !== 1 || state.y !== 1) && <Punto e={e} x={1} y={1} color={CAL.ink} texto="u₀" />}
                <Punto e={e} x={state.x} y={state.y} color={result?.ok ? CAL.ok : CAL.p} texto={`(${String(state.x).replace(".", ",")}; ${String(state.y).replace(".", ",")})`} />
              </>
            )}
          </Grafica>
        ),
      }}
    />
  );
}
