"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL } from "../uni-calc/dibujo";
import { Codigo, Enteros, Py, T, Tabla } from "./dibujo";
import { LEVEL, R5, RELACIONES, checkR5, cumple5, original5, py, siguiente, type Neg } from "./tema1";
import { A05_DOUBTS } from "./tema1-dudas";

/** Fundamentos de Informática · Tema 1 · 5. Leyes lógicas: negar una condición. */

type State = Neg & { checked: boolean };
const INITIAL: State = { ...R5.inicial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = RELACIONES.includes(s.r1!) && RELACIONES.includes(s.r2!) && (s.c === "and" || s.c === "or");
  return ok ? { r1: s.r1!, c: s.c!, r2: s.r2!, checked: s.checked === true } : INITIAL;
};

const dentro = (x: number) => x >= -2 && x <= 3;

function MorganFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="x entre −2 y 3, y su negación: x menor que −2 o mayor que 3">
      <T x={240} y={48} size={17} mono bold color={CAL.f}>{"x >= -2 and x <= 3"}</T>
      <Enteros y={84} min={-6} max={7} cumple={dentro} />
      {beat >= 1 && (
        <>
          <T x={240} y={180} size={17} mono bold color={CAL.p}>{beat >= 2 ? "x < -2 or x > 3" : "not (x >= -2 and x <= 3)"}</T>
          <Enteros y={216} min={-6} max={7} cumple={(x) => !dentro(x)} color={CAL.p} />
          <T x={240} y={290} color={CAL.muted}>justo los que faltaban arriba</T>
        </>
      )}
    </Hoja>
  );
}

function ComplementariosFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Operadores complementarios: igual y distinto; menor y mayor o igual; mayor y menor o igual; and y or">
      <Tabla
        x={90}
        y={24}
        rh={40}
        size={18}
        headSize={15}
        cols={[{ w: 150, head: "condición", mono: true }, { w: 150, head: "negación", mono: true }]}
        filas={[["==", "!="], ["<", ">="], [">", "<="], ["and", "or"], ["or", "and"]].slice(0, beat >= 1 ? 5 : 3)}
        tono={(i, j) => (j === 1 ? { fill: CAL.pTint, color: CAL.p } : i >= 3 ? { color: CAL.f } : undefined)}
      />
      {beat >= 1 && <T x={240} y={294} color={CAL.muted}>and y or, con las leyes de De Morgan</T>}
    </Hoja>
  );
}

const LEYES = [
  ["not not p", "p"],
  ["p and (q or r)", "(p and q) or (p and r)"],
  ["p or (q and r)", "(p or q) and (p or r)"],
  ["p and not p", "False"],
  ["p or not p", "True"],
  ["p or False", "p"],
  ["p and True", "p"],
];

function LeyesFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Leyes lógicas para simplificar">
      <Tabla
        x={20}
        y={18}
        rh={34}
        size={14}
        cols={[{ w: 180, head: "si aparece" }, { w: 260, head: "se cambia por" }].map((c) => ({ ...c, mono: true }))}
        filas={LEYES.slice(0, [3, 5, 7][beat] ?? 7)}
        tono={(_, j) => (j === 1 ? { fill: CAL.pTint, color: CAL.p } : undefined)}
      />
    </Hoja>
  );
}

export default function A05DeMorgan() {
  const [state, setState] = useNotebookState("inf1-05", INITIAL, validate);
  const result = state.checked ? checkR5(state) : null;
  const color = result?.ok ? CAL.ok : CAL.p;
  return (
    <Leccion
      id="inf1-05"
      title="Negar una condición: De Morgan"
      level={LEVEL}
      dudas={A05_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Las leyes de De Morgan",
          eyebrow: "casi siempre, la primera pregunta",
          figura: (beat) => <MorganFigure beat={beat} />,
          textos: [
            <p key="a">«x está entre −2 y 3» son dos condiciones a la vez: <Py>{"x >= -2 and x <= 3"}</Py>.</p>,
            <p key="b">Negarla es quedarse con todos los demás números: los que están a un lado <strong>o</strong> al otro.</p>,
            <div key="c">
              <p>Por eso, al negar, el <Py>and</Py> pasa a <Py>or</Py>, y al revés. Cada parte se niega por separado:</p>
              <p><Py>not (p and q)</Py> es <Py>not p or not q</Py></p>
              <p><Py>not (p or q)</Py> es <Py>not p and not q</Py></p>
            </div>,
          ],
        },
        {
          titulo: "Quitar los not que quedan",
          eyebrow: "operadores complementarios",
          figura: (beat) => <ComplementariosFigure beat={beat} />,
          textos: [
            <div key="a">
              <p>Se suele pedir el resultado <strong>sin negaciones</strong>. Cada relación se cambia por su complementaria.</p>
              <Note tone="red">Lo contrario de «menor» es «mayor <strong>o igual</strong>». Cuidado con olvidar el igual.</Note>
            </div>,
            <p key="b">Con esta tabla se niega cualquier condición: se cambian todas las relaciones y todas las conectivas, y se respetan los paréntesis.</p>,
          ],
        },
        {
          titulo: "Otras leyes para simplificar",
          eyebrow: "cuando el resultado se puede acortar",
          figura: (beat) => <LeyesFigure beat={beat} />,
          textos: [
            <p key="a">Dos negaciones se anulan. La <strong>distributiva</strong> funciona como sacar factor común, y aquí vale en los dos sentidos.</p>,
            <p key="b">Una condición y su contraria no pueden darse a la vez, pero siempre se da una de las dos.</p>,
            <p key="c">Unir con <Py>or False</Py> o con <Py>and True</Py> no cambia nada: se borra.</p>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: negar una condición con paréntesis",
        lead: <>Se niega <Py>{"(x > 0 and y > 0) or z == 0"}</Py> hasta que no quede ningún not.</>,
        caption: "De fuera adentro: primero la conectiva principal, después lo de cada paréntesis.",
        steps: [
          { tex: py("not ((x > 0 and y > 0) or z == 0)"), reason: "Ponemos el not delante de toda la condición, entre paréntesis." },
          { tex: py("not (x > 0 and y > 0) and not (z == 0)"), reason: "Aplicamos De Morgan a la conectiva principal: el or pasa a and." },
          { tex: py("(not (x > 0) or not (y > 0)) and not (z == 0)"), reason: "Aplicamos De Morgan dentro del paréntesis: el and pasa a or." },
          { tex: py("(x <= 0 or y <= 0) and z != 0"), reason: "Cambiamos cada relación por su complementaria y desaparecen los not." },
        ],
      }}
      reto={{
        titulo: "Reto: construye la negación",
        lead: <>La recta de arriba muestra los enteros que cumplen <Py>{"x >= 3 and x < 8"}</Py>. Cambia las fichas hasta tener su negación.</>,
        caption: "Pulsa una ficha para cambiarla. La recta de abajo muestra lo que cumple tu condición: tienen que ser justo los que faltan arriba.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: la condición original y la tuya, sobre los enteros de 0 a 11" interactive>
            <T x={240} y={40} size={16} mono bold color={CAL.f}>{"x >= 3 and x < 8"}</T>
            <Enteros y={74} min={R5.min} max={R5.max} cumple={original5} />
            <Codigo
              x={88}
              y={186}
              size={20}
              color={color}
              trozos={[
                "x",
                { text: state.r1, label: "Primera relación", onPress: () => setState((s) => ({ ...s, r1: siguiente(RELACIONES, s.r1), checked: false })) },
                "3",
                { text: state.c, label: "Conectiva", onPress: () => setState((s) => ({ ...s, c: s.c === "and" ? "or" : "and", checked: false })) },
                "x",
                { text: state.r2, label: "Segunda relación", onPress: () => setState((s) => ({ ...s, r2: siguiente(RELACIONES, s.r2), checked: false })) },
                "8",
              ]}
            />
            <Enteros y={236} min={R5.min} max={R5.max} cumple={(x) => cumple5(state, x)} color={color} />
          </Hoja>
        ),
      }}
    />
  );
}
