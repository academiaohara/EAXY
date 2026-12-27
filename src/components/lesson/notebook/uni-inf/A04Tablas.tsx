"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL } from "../uni-calc/dibujo";
import { Py, T, Tabla, tonoVerdad } from "./dibujo";
import { FILAS_PQ, LEVEL, R4_COLUMNAS, checkR4, py, siguienteVerdad, type Verdad } from "./tema1";
import { A04_DOUBTS } from "./tema1-dudas";

/** Fundamentos de Informática · Tema 1 · 4. Proposiciones y tablas de verdad. */

type State = { celdas: Verdad[][]; checked: boolean };
const INITIAL: State = { celdas: FILAS_PQ.map(() => ["", "", ""]), checked: false };
const esFila = (f: unknown) => Array.isArray(f) && f.length === 3 && f.every((v) => v === "" || v === "V" || v === "F");
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.celdas) && s.celdas.length === 4 && s.celdas.every(esFila);
  return { celdas: ok ? s.celdas! : INITIAL.celdas, checked: s.checked === true };
};

const vf = (b: boolean) => (b ? "V" : "F");
type Prop = (p: boolean, q: boolean) => boolean;
const filas = (fs: Prop[]) => FILAS_PQ.map(([p, q]) => [vf(p), vf(q), ...fs.map((f) => vf(f(p, q)))]);
const col = (w: number, head: string) => ({ w, head, mono: true });

function OperadoresFigure({ beat }: { beat: number }) {
  const data = filas([(p, q) => p && q, (p, q) => p || q, (p) => !p]);
  return (
    <Hoja label="Tabla de verdad de and, or y not">
      <Tabla
        x={45}
        y={50}
        rh={42}
        headSize={15}
        size={17}
        cols={[col(50, "p"), col(50, "q"), col(105, "p and q"), col(100, "p or q"), col(85, "not p")]}
        hasta={3 + Math.min(beat, 2)}
        filas={data}
        tono={(i, j) => (j >= 2 ? tonoVerdad(data[i]![j]) : undefined)}
      />
    </Hoja>
  );
}

function OrdenFigure({ beat }: { beat: number }) {
  const linea = (y: number, codigo: string, color: string, nota?: string) => (
    <g>
      <T x={240} y={y} size={20} mono bold color={color}>{codigo}</T>
      {nota && <T x={240} y={y + 22} size={13} color={CAL.muted}>{nota}</T>}
    </g>
  );
  return (
    <Hoja label="p or q and not r se evalúa como p or (q and (not r))">
      {linea(56, "p or q and not r", CAL.ink)}
      {beat >= 1 && linea(114, "p or q and (not r)", CAL.p, "1.º not")}
      {beat >= 1 && linea(182, "p or (q and (not r))", CAL.f, "2.º and; 3.º or")}
      {beat >= 2 && linea(268, "(p or q) and not r", CAL.bad, "con paréntesis es otra condición")}
    </Hoja>
  );
}

function EquivalenciaFigure({ beat }: { beat: number }) {
  const data = filas([(p, q) => (p && !q) || (!p && q), (p, q) => (p || q) && (!p || !q)]);
  return (
    <Hoja label="Las dos condiciones tienen la misma columna, F V V F: son equivalentes">
      <T x={70} y={30} size={15} mono anchor="start">F1 = (p and not q) or (not p and q)</T>
      <T x={70} y={54} size={15} mono anchor="start">F2 = (p or q) and (not p or not q)</T>
      <Tabla
        x={95}
        y={76}
        rh={38}
        headSize={15}
        size={17}
        cols={[col(55, "p"), col(55, "q"), col(90, "F1"), col(90, "F2")]}
        hasta={2 + Math.min(beat, 2)}
        filas={data}
        tono={(i, j) => (j >= 2 ? tonoVerdad(data[i]![j]) : undefined)}
      />
      {beat >= 2 && <T x={240} y={296} size={16} bold color={CAL.ok}>misma columna: equivalentes</T>}
    </Hoja>
  );
}

export default function A04Tablas() {
  const [state, setState] = useNotebookState("inf1-04", INITIAL, validate);
  const result = state.checked ? checkR4(state.celdas) : null;
  const visibles = FILAS_PQ.map(([p, q], i) => [vf(p), vf(q), ...state.celdas[i]!.map((v) => v || "?")]);
  const pulsar = (i: number, c: number) =>
    setState((s) => ({ celdas: s.celdas.map((f, a) => (a === i ? f.map((v, b) => (b === c ? siguienteVerdad(v) : v)) : f)), checked: false }));
  return (
    <Leccion
      id="inf1-04"
      title="Tablas de verdad"
      level={LEVEL}
      dudas={A04_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "and, or y not",
          eyebrow: "los tres operadores",
          figura: (beat) => <OperadoresFigure beat={beat} />,
          textos: [
            <div key="a">
              <p>Una <strong>proposición</strong> solo puede ser verdadera (V, <Py>True</Py>) o falsa (F, <Py>False</Py>).</p>
              <p><Py>and</Py> es verdadera solo si lo son las dos.</p>
            </div>,
            <p key="b"><Py>or</Py> es verdadera si lo es al menos una. Si lo son las dos, también.</p>,
            <p key="c"><Py>not</Py> cambia el valor.</p>,
          ],
        },
        {
          titulo: "Qué se evalúa primero",
          eyebrow: "not, and, or",
          figura: (beat) => <OrdenFigure beat={beat} />,
          textos: [
            <p key="a">Sin paréntesis hay un orden fijo, como el producto antes que la suma.</p>,
            <p key="b">Primero <Py>not</Py>, después <Py>and</Py> y al final <Py>or</Py>.</p>,
            <Note key="c" tone="red">Si quieres que el or vaya antes, hay que ponerle paréntesis. Olvidarlos cambia el significado.</Note>,
          ],
        },
        {
          titulo: "Comprobar si dos condiciones son equivalentes",
          eyebrow: "comparar columnas",
          figura: (beat) => <EquivalenciaFigure beat={beat} />,
          textos: [
            <p key="a">Con dos proposiciones, la tabla tiene 4 filas; con tres, 8. Cada una más duplica las filas.</p>,
            <p key="b">Se calcula la columna de la primera condición, paso a paso.</p>,
            <div key="c">
              <p>Se calcula la de la segunda. Si las dos columnas <strong>coinciden en todas las filas</strong>, son equivalentes.</p>
              <Note tone="blue">Toda la columna a V: tautología. Toda a F: contradicción.</Note>
            </div>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: una equivalencia con tabla",
        lead: <>¿Equivale <Py>p or (not p and q)</Py> a <Py>p or q</Py>? Se rellena una columna por operación, de dentro afuera.</>,
        caption: "Las filas van en el orden VV, VF, FV, FF.",
        steps: [
          { tex: `${py("not p")} \\to \\text{F F V V}`, reason: "Empezamos por la negación, que es lo más interior." },
          { tex: `${py("not p and q")} \\to \\text{F F V F}`, reason: "Juntamos con q: solo es verdadera en la tercera fila, con las dos a V." },
          { tex: `${py("p or (not p and q)")} \\to \\text{V V V F}`, reason: "Unimos con p mediante or: basta con que una sea verdadera." },
          { tex: `${py("p or q")} \\to \\text{V V V F}`, reason: "Calculamos la segunda condición. Coincide en las cuatro filas: son equivalentes." },
        ],
      }}
      reto={{
        titulo: "Reto: completa la tabla",
        lead: "Rellena las tres columnas. La última es la condición completa; las otras dos son sus partes.",
        caption: "Pulsa una casilla para pasar de «?» a V y a F.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: tabla de verdad de (p or q) and not p" interactive>
            <Tabla
              x={20}
              y={50}
              rh={42}
              headSize={13.5}
              size={17}
              cols={[col(42, "p"), col(42, "q"), col(92, R4_COLUMNAS[0].nombre), col(84, R4_COLUMNAS[1].nombre), col(180, R4_COLUMNAS[2].nombre)]}
              filas={visibles}
              tono={(i, j) => (j >= 2 ? tonoVerdad(visibles[i]![j]) : { fill: CAL.card, color: CAL.ink })}
              onCell={(i, j) => (j < 2 ? undefined : { label: `${R4_COLUMNAS[j - 2]!.nombre}, fila ${i + 1}: ${visibles[i]![j]}`, onPress: () => pulsar(i, j - 2) })}
            />
          </Hoja>
        ),
      }}
    />
  );
}
