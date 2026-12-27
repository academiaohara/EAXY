"use client";

import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL } from "../uni-calc/dibujo";
import { Py, T, Tabla } from "./dibujo";
import { siguiente } from "./tema1";
import { LEVEL_2, R2, TIPOS_2, checkR2, py, type Tipo2 } from "./tema2";
import { B02_DOUBTS } from "./tema2-dudas";

/** Fundamentos de Informática · Tema 2 · 2. Cadenas, conversiones y errores de tipo. */

type State = { t: Tipo2[]; checked: boolean };
const INITIAL: State = { t: R2.map(() => "?"), checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return Array.isArray(s.t) && s.t.length === R2.length && s.t.every((v) => TIPOS_2.includes(v)) ? { t: s.t, checked: s.checked === true } : INITIAL;
};

/** Letras de una cadena en casillas. */
function Letras({ x, y, texto, color = CAL.f }: { x: number; y: number; texto: string; color?: string }) {
  return (
    <g>
      {[...texto].map((c, k) => (
        <g key={k}>
          <rect x={x + 32 * k} y={y} width={30} height={34} rx={5} fill={color} />
          <T x={x + 32 * k + 15} y={y + 24} size={20} bold color="#fff">{c}</T>
        </g>
      ))}
    </g>
  );
}

function OperarFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Sumar cadenas las une; multiplicar por un entero las repite">
      <Letras x={30} y={36} texto="ab" />
      <T x={110} y={60} size={22} bold>+</T>
      <Letras x={126} y={36} texto="cd" color={CAL.p} />
      <T x={222} y={60} size={22}>→</T>
      <Letras x={256} y={36} texto="ab" />
      <Letras x={320} y={36} texto="cd" color={CAL.p} />
      {beat >= 1 && (
        <>
          <Letras x={30} y={112} texto="ab" />
          <T x={124} y={136} size={22} bold>* 3</T>
          <T x={222} y={136} size={22}>→</T>
          <Letras x={256} y={112} texto="ababab" />
        </>
      )}
      {beat >= 2 && (
        <>
          <Letras x={30} y={188} texto="2" color={CAL.g} />
          <T x={78} y={212} size={22} bold>+</T>
          <Letras x={94} y={188} texto="2" color={CAL.g} />
          <T x={222} y={212} size={22}>→</T>
          <Letras x={256} y={188} texto="22" color={CAL.g} />
          <T x={240} y={268} size={17} bold color={CAL.bad}>{'"2" + "2" es "22", no 4'}</T>
        </>
      )}
    </Hoja>
  );
}

const CONVERSIONES = [
  ['int("25")', "25"],
  ['float("2.5")', "2.5"],
  ["str(25)", '"25"'],
  ["int(3.9)", "3"],
  ['int("2.5")', "error"],
  ['int("dos")', "error"],
];

function ConvertirFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Conversiones con int, float y str, y dos que fallan">
      <Tabla
        x={80}
        y={26}
        rh={38}
        size={18}
        headSize={15}
        cols={[{ w: 180, head: "conversión" }, { w: 140, head: "resultado" }]}
        filas={CONVERSIONES.slice(0, [3, 4, 6][beat] ?? 6)}
        tono={(i, j) => (j === 1 ? (i >= 4 ? { fill: CAL.badTint, color: CAL.bad } : { fill: CAL.okTint, color: CAL.ok }) : undefined)}
      />
    </Hoja>
  );
}

const ERRORES = [
  ['"xx" + 2', "no se suma str con int"],
  ['"xx" * 2.0', "solo se repite con un int"],
  ['"xx" / 2', "un texto no se divide"],
  ['"2"[1]', "esa posición no existe"],
];

function ErroresFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Cuatro errores habituales y su causa">
      <Tabla
        x={30}
        y={26}
        rh={42}
        size={17}
        headSize={15}
        cols={[{ w: 150, head: "expresión" }, { w: 270, head: "causa del error" }]}
        filas={ERRORES.slice(0, beat >= 1 ? 4 : 3)}
        tono={(_, j) => (j === 1 ? { fill: CAL.badTint, color: CAL.bad } : undefined)}
      />
      {beat >= 2 && <T x={240} y={278} size={17} bold color={CAL.ok}>{'"ac" < "ca" → True;  orden alfabético'}</T>}
    </Hoja>
  );
}

export default function B02Cadenas() {
  const [state, setState] = useNotebookState("inf2-02", INITIAL, validate);
  const result = state.checked ? checkR2(state.t) : null;
  return (
    <Leccion
      id="inf2-02"
      title="Cadenas, conversiones y errores"
      level={LEVEL_2}
      dudas={B02_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Operar con texto",
          eyebrow: "unir y repetir",
          figura: (beat) => <OperarFigure beat={beat} />,
          textos: [
            <p key="a">Entre dos cadenas, <Py>+</Py> las <strong>une</strong>, una detrás de otra.</p>,
            <p key="b">Una cadena por un entero se <strong>repite</strong> esas veces. Da igual el orden: <Py>{'3 * "ab"'}</Py> es lo mismo.</p>,
            <p key="c">Un número entre comillas es texto. Python no lo suma: lo une.</p>,
          ],
        },
        {
          titulo: "Convertir de un tipo a otro",
          eyebrow: "int( ), float( ), str( )",
          figura: (beat) => <ConvertirFigure beat={beat} />,
          textos: [
            <p key="a">Para operar con un número que viene como texto, antes se convierte. Para unir un número a un texto, se convierte en <Py>str</Py>.</p>,
            <p key="b">De float a int se <strong>quitan</strong> los decimales; no se redondea.</p>,
            <p key="c">El texto tiene que tener la forma exacta: <Py>int</Py> no admite un punto, ni una coma, ni letras.</p>,
          ],
        },
        {
          titulo: "¿Correcta o error?",
          eyebrow: "la tabla del examen",
          figura: (beat) => <ErroresFigure beat={beat} />,
          textos: [
            <p key="a">Si los tipos no encajan, la expresión da error. En el examen hay que decir <strong>por qué</strong>.</p>,
            <p key="b">Entre corchetes se pide una letra por su posición, que empieza en 0. La cadena <Py>{'"2"'}</Py> solo tiene la posición 0.</p>,
            <p key="c">Comparar dos cadenas sí se puede: va por orden alfabético y da un bool.</p>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: una expresión con texto",
        lead: <>Con <Py>{'c = "1"'}</Py> y <Py>{'d = "ab"'}</Py>, ¿cuánto vale <Py>int(c + c) // 5 * d</Py>?</>,
        caption: "De dentro afuera, mirando el tipo antes de cada operación.",
        steps: [
          { tex: `${py('"1" + "1"')} \\to ${py('"11"')}; \\quad \\text{str}`, reason: "Empezamos por el paréntesis. Son dos cadenas: se unen." },
          { tex: `${py('int("11")')} \\to ${py("11")}; \\quad \\text{int}`, reason: "Convertimos en número." },
          { tex: `${py("11 // 5")} \\to ${py("2")}; \\quad \\text{int}`, reason: "Hacemos la división entera, que queda a la izquierda." },
          { tex: `${py('2 * "ab"')} \\to ${py('"abab"')}; \\quad \\text{str}`, reason: "Un entero por una cadena: se repite dos veces." },
        ],
      }}
      reto={{
        titulo: "Reto: ¿qué tipo sale, o da error?",
        lead: <>Con <Py>a = 2</Py>, <Py>{'c = "3"'}</Py> y <Py>{'d = "xx"'}</Py>, elige el tipo del resultado o «error».</>,
        caption: "Pulsa una casilla para cambiarla.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: seis expresiones con cadenas y números" interactive>
            <Tabla
              x={70}
              y={22}
              rh={39}
              size={18}
              headSize={15}
              cols={[{ w: 200, head: "expresión" }, { w: 140, head: "resultado" }]}
              filas={R2.map((e, k) => [e.expr, state.t[k]!])}
              tono={(i, j) => (j === 1 ? { fill: CAL.pTint, color: result?.ok ? CAL.ok : state.t[i] === "error" ? CAL.bad : CAL.p } : undefined)}
              onCell={(i, j) =>
                j === 0
                  ? undefined
                  : {
                      label: `Resultado de ${R2[i]!.expr}: ${state.t[i]}`,
                      onPress: () => setState((s) => ({ t: s.t.map((v, k) => (k === i ? siguiente(TIPOS_2, v) : v)), checked: false })),
                    }
              }
            />
          </Hoja>
        ),
      }}
    />
  );
}
