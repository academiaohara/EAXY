"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL } from "../uni-calc/dibujo";
import { Codigo, Py, T, Tabla, tonoVerdad } from "./dibujo";
import { FICHAS_6, LEVEL_4, PRUEBAS_6, checkR6, pasa6, py, renglones } from "./tema4";
import { D06_DOUBTS } from "./tema4-dudas";

/** Fundamentos de Informática · Tema 4 · 6. Tipos de dato, reglas de validación y campos obligatorios (Access). */

type State = { f: number[]; checked: boolean };
const INITIAL: State = { f: [0, 0, 0, 0, 0], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return Array.isArray(s.f) && s.f.length === 5 && s.f.every((v) => v === 0 || v === 1) ? { f: s.f, checked: s.checked === true } : INITIAL;
};

const TIPOS = [
  ["IdProducto", "Autonumeración", "lo pone el gestor"],
  ["Nombre", "Texto corto", "letras y cifras"],
  ["Existencias", "Número", "se hacen cuentas"],
  ["Precio", "Moneda", "es dinero"],
  ["Alta", "Fecha/Hora", "se ordena por días"],
  ["Importado", "Sí/No", "dos valores"],
  ["Notas", "Texto largo", "sin límite fijo"],
];

function TiposFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Campos de una tabla Productos con el tipo de dato de cada uno">
      <Tabla
        x={20}
        y={18}
        rh={35}
        size={18}
        headSize={15}
        cols={[{ w: 124, head: "campo" }, { w: 154, head: "tipo de dato" }, { w: 162, head: "por qué" }]}
        filas={TIPOS.slice(0, [3, 5, 7][beat])}
        tono={(_, j) => (j === 1 ? { fill: CAL.fTint, color: CAL.f } : undefined)}
      />
    </Hoja>
  );
}

function ReglasFigure({ beat }: { beat: number }) {
  const [campo, regla, si, no] = [
    ["Existencias", ">=0", ["0", "35"], ["-4"]],
    ["Edad", ">=18 Y <=65", ["18", "40", "65"], ["17", "70"]],
    ["Tipo", "1 O 2 O 3", ["1", "3"], ["0", "4"]],
  ][beat] as [string, string, string[], string[]];
  return (
    <Hoja label={`Regla de validación del campo ${campo} con valores que pasan y valores que no`}>
      <T x={240} y={50} size={20} bold color={CAL.f}>{campo}</T>
      <rect x={90} y={68} width={300} height={50} rx={9} fill={CAL.pTint} stroke={CAL.p} strokeWidth={1.7} />
      <T x={240} y={101} size={24} bold mono color={CAL.p}>{regla.replaceAll(" ", "\u00a0\u00a0\u00a0")}</T>
      <T x={130} y={164} size={19} bold color={CAL.ok}>se guarda</T>
      <T x={350} y={164} size={19} bold color={CAL.bad}>se rechaza</T>
      {si.map((v, k) => (
        <g key={v}>
          <rect x={130 - si.length * 29 + k * 58} y={180} width={50} height={44} rx={7} fill={CAL.okTint} stroke={CAL.ok} strokeWidth={1.5} />
          <T x={130 - si.length * 29 + k * 58 + 25} y={209} size={21} bold color={CAL.ok}>{v}</T>
        </g>
      ))}
      {no.map((v, k) => (
        <g key={v}>
          <rect x={350 - no.length * 29 + k * 58} y={180} width={50} height={44} rx={7} fill={CAL.badTint} stroke={CAL.bad} strokeWidth={1.5} />
          <T x={350 - no.length * 29 + k * 58 + 25} y={209} size={21} bold color={CAL.bad}>{v.replace("-", "−")}</T>
        </g>
      ))}
      {beat >= 2 && <T x={240} y={276} size={19} color={CAL.muted}>texto de validación: «El tipo es 1, 2 o 3»</T>}
    </Hoja>
  );
}

function ObligatorioFigure({ beat }: { beat: number }) {
  const filas = [["clave principal", "no", "no"], ["DNI", "no", "no"], ["Teléfono", "sí", "sí"]];
  return (
    <Hoja label="Qué campos pueden quedar vacíos y cuáles se pueden repetir">
      <Tabla
        x={30}
        y={34}
        rh={44}
        size={20}
        headSize={16}
        cols={[{ w: 160, head: "campo" }, { w: 130, head: "¿puede faltar?" }, ...(beat >= 1 ? [{ w: 130, head: "¿se repite?" }] : [])]}
        filas={filas}
        tono={(_, j) => (j === 0 ? undefined : { fill: j === 1 ? CAL.gTint : CAL.pTint, color: j === 1 ? CAL.g : CAL.p })}
      />
      <T x={240} y={250} size={20} bold color={CAL.g}>no puede faltar: Requerido = Sí</T>
      {beat >= 1 && <T x={240} y={282} size={20} bold color={CAL.p}>no se repite: Indexado = Sí (Sin duplicados)</T>}
    </Hoja>
  );
}

export default function D06Reglas() {
  const [state, setState] = useNotebookState("inf4-06", INITIAL, validate);
  const result = state.checked ? checkR6(state.f) : null;
  const color = result?.ok ? CAL.ok : CAL.p;
  const ficha = (k: number, label: string) => ({
    text: FICHAS_6[k]![state.f[k]!]!,
    label,
    onPress: () => setState((s) => ({ f: s.f.map((v, i) => (i === k ? 1 - v : v)), checked: false })),
  });
  return (
    <Leccion
      id="inf4-06"
      title="Tipos de dato y reglas de validación"
      level={LEVEL_4}
      dudas={D06_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "El tipo de cada campo",
          eyebrow: "al crear la tabla en Access",
          figura: (beat) => <TiposFigure beat={beat} />,
          textos: [
            <p key="a">Todo campo tiene un tipo. <strong>Número</strong> es para lo que se suma o se compara; <strong>Texto corto</strong>, para lo demás.</p>,
            <p key="b">El dinero va en <strong>Moneda</strong> y los días, en <strong>Fecha/Hora</strong>: así se pueden comparar y ordenar bien.</p>,
            <div key="c">
              <p>Para «es o no es» se usa <strong>Sí/No</strong>. Para comentarios largos, <strong>Texto largo</strong>.</p>
              <Note tone="red">Un teléfono o un IBAN son texto: no se suman, y como número se perderían los ceros de delante.</Note>
            </div>,
          ],
        },
        {
          titulo: "Reglas de validación",
          eyebrow: "qué valores se aceptan",
          figura: (beat) => <ReglasFigure beat={beat} />,
          textos: [
            <p key="a">El tipo no basta: unas existencias de −4 son un número. La <strong>regla de validación</strong> es una condición que el valor debe cumplir.</p>,
            <p key="b">Se escribe sin el nombre del campo. Las conectivas son las del Tema 1, en español: <Py>Y</Py>, <Py>O</Py>.</p>,
            <p key="c">Para una lista de valores se unen con <Py>O</Py>. El <strong>texto de validación</strong> es el mensaje que sale cuando la regla no se cumple.</p>,
          ],
        },
        {
          titulo: "Obligatorio y sin repetir",
          eyebrow: "Requerido e Indexado",
          figura: (beat) => <ObligatorioFigure beat={beat} />,
          textos: [
            <p key="a">«Es un dato imprescindible»: la propiedad <strong>Requerido</strong> se pone en Sí y no se puede dejar vacío.</p>,
            <div key="b">
              <p>«Sin repeticiones»: <strong>Indexado</strong> se pone en Sí (Sin duplicados).</p>
              <Note>La clave principal cumple las dos cosas por sí sola. En los demás campos hay que marcarlas.</Note>
            </div>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se hace: de una frase a las propiedades",
        lead: "«El código postal es un número entre 1000 y 53000, ambos exclusive, y es obligatorio.»",
        caption: "Tipo, regla, obligatorio y repetido: cuatro preguntas para cada campo.",
        steps: [
          { tex: renglones("tipo: Número"), reason: "Elegimos el tipo: el enunciado dice que es un número." },
          { tex: py(">1000 Y <53000"), reason: "Escribimos la regla. «Exclusive» deja fuera los extremos: sin el igual." },
          { tex: renglones("Requerido: Sí"), reason: "Marcamos que es obligatorio." },
          { tex: renglones("Indexado: No"), reason: "Dos personas pueden compartir código postal: permitimos que se repita." },
        ],
      }}
      reto={{
        titulo: "Reto: el dorsal",
        lead: "En una carrera, el dorsal va de 1 a 200, ambos incluidos. Es obligatorio y no puede haber dos iguales. Ajusta la regla y las propiedades.",
        caption: "Pulsa cada ficha para cambiarla. Debajo se ve qué dorsales acepta la regla.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: regla de validación y propiedades del campo Dorsal" interactive>
            <T x={30} y={40} size={18} anchor="start" bold color={CAL.f}>Regla de validación</T>
            <Codigo x={62} y={84} size={22} color={color} trozos={[ficha(0, "Primera relación"), "1", ficha(1, "Conectiva"), ficha(2, "Segunda relación"), "200"]} />
            {PRUEBAS_6.map((v, k) => {
              const t = tonoVerdad(pasa6(state.f, v) ? "V" : "F")!;
              return (
                <g key={v}>
                  <rect x={62 + k * 72} y={112} width={64} height={40} rx={7} fill={t.fill} stroke={t.color} strokeWidth={1.5} />
                  <T x={94 + k * 72} y={139} size={20} bold color={t.color}>{v}</T>
                </g>
              );
            })}
            <T x={240} y={176} size={16} color={CAL.muted}>verde: se guarda; naranja: se rechaza</T>
            <T x={160} y={232} size={19} anchor="end" bold color={CAL.f}>Requerido</T>
            <Codigo x={172} y={232} size={20} color={color} trozos={[ficha(3, "Requerido")]} />
            <T x={160} y={284} size={19} anchor="end" bold color={CAL.f}>Sin duplicados</T>
            <Codigo x={172} y={284} size={20} color={color} trozos={[ficha(4, "Sin duplicados")]} />
          </Hoja>
        ),
      }}
    />
  );
}
