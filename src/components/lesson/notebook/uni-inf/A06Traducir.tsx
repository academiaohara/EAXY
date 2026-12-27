"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL } from "../uni-calc/dibujo";
import { Codigo, Enteros, Py, T, Tabla } from "./dibujo";
import { LEVEL, R6, checkR6, cumple6, py, type Signos } from "./tema1";
import { A06_DOUBTS } from "./tema1-dudas";

/** Fundamentos de Informática · Tema 1 · 6. Del enunciado a la expresión de Python. */

type State = { s: Signos; checked: boolean };
const INITIAL: State = { s: R6.inicial, checked: false };
const validate = (raw: unknown): State => {
  const v = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(v.s) && v.s.length === 4 && v.s.every((r) => r === ">=" || r === "<");
  return { s: ok ? v.s! : INITIAL.s, checked: v.checked === true };
};

const FRASES = [
  ["x está entre a y b", "x >= a and x <= b"],
  ["x no está entre a y b", "x < a or x > b"],
  ["ni x ni y son negativos", "x >= 0 and y >= 0"],
  ["alguno es negativo", "x < 0 or y < 0"],
  ["solo uno es negativo", "(x < 0) != (y < 0)"],
];

function FrasesFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Frases habituales y su traducción a Python">
      <Tabla
        x={12}
        y={34}
        rh={40}
        size={15}
        headSize={14}
        cols={[{ w: 226, head: "en el enunciado" }, { w: 230, head: "en Python", mono: true }]}
        filas={FRASES.slice(0, [2, 4, 5][beat] ?? 5)}
        tono={(_, j) => (j === 1 ? { fill: CAL.fTint, color: CAL.f } : undefined)}
      />
    </Hoja>
  );
}

function RestoFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Pares, impares y múltiplos de 3 con el resto de la división">
      <T x={240} y={44} size={17} mono bold color={CAL.f}>x % 2 == 0</T>
      <Enteros y={72} min={0} max={12} cumple={(x) => x % 2 === 0} rotulos={beat === 0} />
      {beat >= 1 && (
        <>
          <T x={240} y={128} size={17} mono bold color={CAL.p}>x % 2 != 0</T>
          <Enteros y={156} min={0} max={12} cumple={(x) => x % 2 !== 0} color={CAL.p} rotulos={beat === 1} />
        </>
      )}
      {beat >= 2 && (
        <>
          <T x={240} y={212} size={17} mono bold color={CAL.g}>x % 3 == 0</T>
          <Enteros y={240} min={0} max={12} cumple={(x) => x % 3 === 0} color={CAL.g} />
        </>
      )}
    </Hoja>
  );
}

/** Puntos enteros del plano, llenos los que cumplen la condición. */
function PlanoSignos({ cumple, y0, paso, color = CAL.f }: { cumple: (x: number, y: number) => boolean; y0: number; paso: number; color?: string }) {
  const L = R6.lado;
  const eje = Array.from({ length: 2 * L + 1 }, (_, k) => k - L);
  const largo = (L + 0.7) * paso;
  return (
    <g>
      <line x1={240 - largo} y1={y0} x2={240 + largo} y2={y0} stroke={CAL.axis} strokeWidth={1.4} />
      <line x1={240} y1={y0 - largo} x2={240} y2={y0 + largo} stroke={CAL.axis} strokeWidth={1.4} />
      <T x={240 + largo + 10} y={y0 + 5}>x</T>
      <T x={254} y={y0 - largo + 6}>y</T>
      {eje.flatMap((x) =>
        eje.map((y) => {
          const si = cumple(x, y);
          return <circle key={`${x},${y}`} cx={240 + x * paso} cy={y0 - y * paso} r={6} fill={si ? color : "#fff"} stroke={si ? color : "#94a3b8"} strokeWidth={1.4} />;
        }),
      )}
    </g>
  );
}

function MismoSignoFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Puntos del plano en los que x e y tienen el mismo signo">
      <PlanoSignos cumple={(x, y) => (x >= 0 && y >= 0) || (beat >= 1 && x < 0 && y < 0)} y0={134} paso={32} />
      <T x={240} y={290} size={15} mono bold color={CAL.f}>{beat >= 1 ? "(x >= 0 and y >= 0) or (x < 0 and y < 0)" : "x >= 0 and y >= 0"}</T>
    </Hoja>
  );
}

export default function A06Traducir() {
  const [state, setState] = useNotebookState("inf1-06", INITIAL, validate);
  const result = state.checked ? checkR6(state.s) : null;
  const color = result?.ok ? CAL.ok : CAL.p;
  const ficha = (k: number, label: string) => ({
    text: state.s[k]!,
    label,
    onPress: () => setState((v) => ({ s: v.s.map((r, i) => (i === k ? (r === "<" ? ">=" : "<") : r)) as Signos, checked: false })),
  });
  return (
    <Leccion
      id="inf1-06"
      title="Del enunciado a Python"
      level={LEVEL}
      dudas={A06_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Frases que se repiten",
          eyebrow: "traducir condiciones",
          figura: (beat) => <FrasesFigure beat={beat} />,
          textos: [
            <div key="a">
              <p>«Entre» son <strong>dos</strong> comparaciones unidas con <Py>and</Py>. Estar fuera, dos con <Py>or</Py>.</p>
              <Note tone="red">En Python, igual es <Py>==</Py>. Un solo <Py>=</Py> guarda un valor.</Note>
            </div>,
            <p key="b">«Ni… ni…» niega las dos: es un <Py>and</Py>. «Alguno» o «al menos uno» es un <Py>or</Py>.</p>,
            <p key="c">«Solo uno» excluye que lo sean los dos: las dos respuestas tienen que ser distintas.</p>,
          ],
        },
        {
          titulo: "Par, impar y múltiplo",
          eyebrow: "el resto de dividir",
          figura: (beat) => <RestoFigure beat={beat} />,
          textos: [
            <p key="a"><Py>x % 2</Py> es el <strong>resto</strong> de dividir x entre 2. Si es 0, x es par.</p>,
            <p key="b">Si no es 0, es impar. Es justo la negación de la anterior.</p>,
            <p key="c">Con cualquier otro número sirve igual: x es múltiplo de n si <Py>x % n == 0</Py>.</p>,
          ],
        },
        {
          titulo: "Condiciones por casos",
          eyebrow: "del mismo signo",
          figura: (beat) => <MismoSignoFigure beat={beat} />,
          textos: [
            <p key="a">Cuando la frase esconde varios casos, se escribe cada uno en su paréntesis. Primer caso: los dos positivos (o cero).</p>,
            <p key="b">Segundo caso: los dos negativos. Los casos se unen con <Py>or</Py>.</p>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: «solo uno de los dos es par»",
        lead: "Separar los casos, traducir cada uno y unirlos con or.",
        caption: "Una prueba rápida con números concretos descubre muchos errores.",
        steps: [
          { tex: String.raw`\text{x par e y impar, o x impar e y par}`, reason: "Separamos los dos casos en los que ocurre." },
          { tex: py("x % 2 == 0 and y % 2 != 0"), reason: "Traducimos el primer caso." },
          { tex: py("x % 2 != 0 and y % 2 == 0"), reason: "Traducimos el segundo." },
          { tex: py("(x % 2 == 0 and y % 2 != 0) or (x % 2 != 0 and y % 2 == 0)"), reason: "Unimos los dos casos con or, cada uno en su paréntesis." },
          { tex: String.raw`\text{F or F} \to \text{F}`, reason: "Probamos con dos pares, x = 4 e y = 6: tiene que salir falsa, y sale." },
        ],
      }}
      reto={{
        titulo: "Reto: x e y tienen distinto signo",
        lead: "Cambia las cuatro fichas para que la condición se cumpla solo cuando x e y tienen distinto signo.",
        caption: "El 0 cuenta como positivo. Se rellenan los puntos que cumplen tu condición.",
        result,
        onCheck: () => setState((v) => ({ ...v, checked: true })),
        figura: (
          <Hoja label="Reto: puntos del plano que cumplen la condición construida" interactive>
            <PlanoSignos cumple={(x, y) => cumple6(state.s, x, y)} y0={104} paso={26} color={color} />
            <Codigo x={122} y={242} trozos={["(x", ficha(0, "Primer caso, x"), "0 and y", ficha(1, "Primer caso, y"), "0)"]} color={color} />
            <Codigo x={95} y={292} trozos={["or", "(x", ficha(2, "Segundo caso, x"), "0 and y", ficha(3, "Segundo caso, y"), "0)"]} color={color} />
          </Hoja>
        ),
      }}
    />
  );
}
