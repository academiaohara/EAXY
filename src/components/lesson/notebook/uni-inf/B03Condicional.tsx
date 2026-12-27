"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL } from "../uni-calc/dibujo";
import { Py, T } from "./dibujo";
import { Programa, Salida } from "./programa";
import { siguiente } from "./tema1";
import { LEVEL_2, NOTAS, R3, UMBRALES, checkR3, py, rama3 } from "./tema2";
import { B03_DOUBTS } from "./tema2-dudas";

/** Fundamentos de Informática · Tema 2 · 3. Decidir: if, elif y else. */

const LIMITES: readonly number[] = UMBRALES;
type State = { u: number[]; checked: boolean };
const INITIAL: State = { u: [...R3.inicial], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return Array.isArray(s.u) && s.u.length === 3 && s.u.every((v) => LIMITES.includes(v)) ? { u: s.u, checked: s.checked === true } : INITIAL;
};

function CaminoFigure({ beat }: { beat: number }) {
  const n = beat >= 1 ? 3 : 7;
  const si = n >= 5;
  return (
    <Hoja label="Un if con else: con 7 escribe aprobado y con 3 escribe suspenso">
      <T x={175} y={42} size={20} bold color={CAL.f}>{`nota = ${n}`}</T>
      <Programa x={50} y={60} w={250} size={16} lh={30} activa={si ? [0, 1, 4] : [0, 2, 3, 4]} lineas={["if nota >= 5:", '    print("aprobado")', "else:", '    print("suspenso")', 'print("fin")']} />
      <Salida x={330} y={92} w={110} min={2} lineas={[si ? "aprobado" : "suspenso", "fin"]} color={si ? CAL.ok : CAL.bad} size={16} />
      <T x={175} y={256} color={CAL.muted}>marcadas, las líneas que se ejecutan</T>
    </Hoja>
  );
}

function ElifFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Con x = 0: if y elif dejan x en 1; dos if seguidos dejan x en 3">
      <T x={121} y={42} size={16} bold color={CAL.f}>if y elif</T>
      <Programa x={16} y={56} w={210} size={15} lh={27} activa={[0, 1, 2]} lineas={["x = 0", "if x >= 0:", "    x = x + 1", "elif x >= 1:", "    x = x + 2"]} />
      <T x={121} y={240} size={19} bold color={CAL.f}>x = 1</T>
      {beat >= 1 && (
        <>
          <T x={355} y={42} size={16} bold color={CAL.p}>dos if seguidos</T>
          <Programa x={250} y={56} w={210} size={15} lh={27} activa={[0, 1, 2, 3, 4]} lineas={["x = 0", "if x >= 0:", "    x = x + 1", "if x >= 1:", "    x = x + 2"]} />
          <T x={355} y={240} size={19} bold color={CAL.p}>x = 3</T>
        </>
      )}
    </Hoja>
  );
}

const TRAMOS = [CAL.bad, CAL.p, CAL.f];

function TramosFigure({ beat }: { beat: number }) {
  const X = (v: number) => 240 + v * 90;
  return (
    <Hoja label="Menos 1 si x es negativo, 3x entre 0 y 1, 10x si es mayor que 1">
      {[[-2.2, 0], [0, 1], [1, 2.2]].map(([a, b], k) => (
        <g key={k}>
          <line x1={X(a!)} y1={78} x2={X(b!)} y2={78} stroke={TRAMOS[k]} strokeWidth={6} />
          <T x={X((a! + b!) / 2)} y={56} size={17} bold color={TRAMOS[k]}>{["-1", "3*x", "10*x"][k]}</T>
        </g>
      ))}
      {[0, 1].map((v) => (
        <g key={v}>
          <circle cx={X(v)} cy={78} r={6} fill={CAL.g} stroke="#fff" strokeWidth={1.5} />
          <T x={X(v)} y={106} size={15} color={CAL.muted}>{v}</T>
        </g>
      ))}
      {beat >= 1 && (
        <Programa
          x={130}
          y={128}
          w={220}
          size={15}
          lh={27}
          lineas={[
            [{ text: "if x < 0:", color: TRAMOS[0]! }],
            "    print(-1)",
            [{ text: "elif x <= 1:", color: TRAMOS[1]! }],
            "    print(3 * x)",
            [{ text: "else:", color: TRAMOS[2]! }],
            "    print(10 * x)",
          ]}
        />
      )}
    </Hoja>
  );
}

const COLOR_NOTA = [CAL.p, CAL.f, CAL.ok, "#64748b"];

/** Notas del 0 al 10 pintadas con el color de la rama en la que caen. */
function Notas({ y, u, titulo }: { y: number; u: readonly number[]; titulo: string }) {
  return (
    <g>
      <T x={26} y={y - 18} size={14} anchor="start" color={CAL.muted}>{titulo}</T>
      {Array.from({ length: 11 }, (_, n) => (
        <g key={n}>
          <rect x={26 + n * 39} y={y - 10} width={37} height={28} rx={5} fill={COLOR_NOTA[rama3(u, n)]} />
          <T x={26 + n * 39 + 18.5} y={y + 10} size={16} bold color="#fff">{n}</T>
        </g>
      ))}
    </g>
  );
}

export default function B03Condicional() {
  const [state, setState] = useNotebookState("inf2-03", INITIAL, validate);
  const result = state.checked ? checkR3(state.u) : null;
  const color = result?.ok ? CAL.ok : CAL.p;
  const ficha = (k: number) => ({
    text: String(state.u[k]),
    label: `Límite de ${NOTAS[k]}`,
    onPress: () => setState((s) => ({ u: s.u.map((v, i) => (i === k ? siguiente(LIMITES, v) : v)), checked: false })),
  });
  return (
    <Leccion
      id="inf2-03"
      title="Decidir: if, elif y else"
      level={LEVEL_2}
      dudas={B03_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Un camino u otro",
          eyebrow: "if y else",
          figura: (beat) => <CaminoFigure beat={beat} />,
          textos: [
            <p key="a">Si la condición es verdadera se ejecuta el bloque del <Py>if</Py>. El bloque es lo que va <strong>sangrado</strong>, cuatro espacios a la derecha.</p>,
            <div key="b">
              <p>Si es falsa, se ejecuta el del <Py>else</Py>. Lo que no está sangrado se ejecuta siempre.</p>
              <Note tone="red">Los dos puntos del final y la sangría son obligatorios. Sin ellos, el programa da error.</Note>
            </div>,
          ],
        },
        {
          titulo: "elif no es otro if",
          eyebrow: "se entra en una sola rama",
          figura: (beat) => <ElifFigure beat={beat} />,
          textos: [
            <p key="a">Las ramas <Py>if</Py>, <Py>elif</Py> y <Py>else</Py> forman un grupo: se ejecuta la <strong>primera</strong> que se cumple y se salta el resto.</p>,
            <p key="b">Dos <Py>if</Py> seguidos son independientes. El segundo se mira siempre, y con el valor ya cambiado por el primero.</p>,
          ],
        },
        {
          titulo: "Una función por tramos",
          eyebrow: "el orden ahorra condiciones",
          figura: (beat) => <TramosFigure beat={beat} />,
          textos: [
            <p key="a">Hay que escribir -1 si x es negativo, 3x si está entre 0 y 1, y 10x si es mayor que 1.</p>,
            <p key="b">Se va de un extremo al otro. Al llegar al <Py>elif</Py> ya se sabe que x no es negativo: basta con <Py>{"x <= 1"}</Py>. El <Py>else</Py> no lleva condición.</p>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: ¿es bisiesto 1900?",
        lead: <>La condición es <Py>(a % 4 == 0 and a % 100 != 0) or a % 400 == 0</Py>.</>,
        caption: "Se evalúa cada parte y se unen; con eso se sabe qué rama se ejecuta.",
        steps: [
          { tex: `${py("1900 % 4 == 0")} \\to \\text{True}`, reason: "Miramos si es múltiplo de 4: 1900 entre 4 da 475 y resto 0." },
          { tex: `${py("1900 % 100 != 0")} \\to \\text{False}`, reason: "Es múltiplo de 100, así que esta parte falla." },
          { tex: `${py("1900 % 400 == 0")} \\to \\text{False}`, reason: "Al dividir entre 400 sobran 300." },
          { tex: `${py("(True and False) or False")} \\to \\text{False}`, reason: "Unimos: es falsa, se ejecuta el else. 1900 no fue bisiesto." },
        ],
      }}
      reto={{
        titulo: "Reto: pon los límites en orden",
        lead: "Desde 9, sobresaliente; desde 7, notable; desde 5, aprobado. Cambia los límites hasta que cada nota tenga el color que le toca.",
        caption: "Pulsa un número para cambiarlo. Los colores enseñan lo que hace tu programa con cada nota.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: un if con dos elif y las notas del 0 al 10" interactive>
            <Programa
              x={90}
              y={8}
              w={300}
              size={14.5}
              lh={24}
              color={color}
              lineas={[
                ["if nota >= ", ficha(0), " :"],
                [{ text: '    print("sobresaliente")', color: COLOR_NOTA[0]! }],
                ["elif nota >= ", ficha(1), " :"],
                [{ text: '    print("notable")', color: COLOR_NOTA[1]! }],
                ["elif nota >= ", ficha(2), " :"],
                [{ text: '    print("aprobado")', color: COLOR_NOTA[2]! }],
              ]}
            />
            <Notas y={212} u={R3.solucion} titulo="lo que tiene que salir" />
            <Notas y={280} u={state.u} titulo="tu programa" />
          </Hoja>
        ),
      }}
    />
  );
}
