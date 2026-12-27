"use client";

import { DraggablePoint, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion, enRango } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL, n } from "../uni-calc/dibujo";
import { T } from "../uni-inf/dibujo";
import { LEVEL, R3, checkR3, media, mediana } from "./tema1";
import { A03_DOUBTS } from "./tema1-dudas";
import { EjeX, Ficha, Puntos, Senal, escalaX } from "./tema1-piezas";

/** Estadística; Tema 1; 3. Media, mediana y moda. */

type State = { x: number; checked: boolean };
const INITIAL: State = { x: R3.inicial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return enRango(s.x, R3.min, R3.max, 1) ? { x: s.x, checked: s.checked === true } : INITIAL;
};

function MediaFigure({ beat }: { beat: number }) {
  const X = escalaX(0, 8, 40, 440);
  return (
    <Hoja label="Cinco datos sobre una recta: la media es el punto de equilibrio">
      <T x={240} y={40} size={19} bold>datos: 1, 2, 2, 3, 7</T>
      <Puntos y={200} X={X} datos={[1, 2, 2, 3, 7]} r={12} />
      <EjeX y={200} X={X} min={0} max={8} />
      {beat >= 1 && <Senal x={X(3)} y={230} n="media = 3" color={CAL.p} />}
    </Hoja>
  );
}

function MedianaFigure({ beat }: { beat: number }) {
  const par = beat >= 1;
  const datos = par ? [1, 2, 2, 3, 7, 9] : [1, 2, 2, 3, 7];
  const centro = par ? [2, 3] : [2];
  return (
    <Hoja label="Datos ordenados: la mediana es el central, o el promedio de los dos centrales">
      <T x={240} y={52} size={19} bold>{par ? "seis datos: dos centrales" : "cinco datos: uno central"}</T>
      {datos.map((d, k) => {
        const on = centro.includes(k);
        return <Ficha key={k} cx={240 + (k - (datos.length - 1) / 2) * 68} cy={130} w={54} n={String(d)} color={on ? CAL.p : CAL.muted} tint={on ? CAL.pTint : "#fff"} size={22} />;
      })}
      <T x={240} y={220} size={24} bold color={CAL.p}>{par ? "mediana = (2 + 3) / 2 = 2,5" : "mediana = 2"}</T>
    </Hoja>
  );
}

function RaroFigure({ beat }: { beat: number }) {
  const X = escalaX(0, 18, 34, 446);
  const raro = beat >= 1 ? 17 : 7;
  return (
    <Hoja label="Al alejar un dato, la media se mueve y la mediana y la moda no">
      <Puntos y={150} X={X} datos={[1, 2, 2, 3, raro]} r={10} />
      <EjeX y={150} X={X} min={0} max={18} cada={2} />
      <Senal x={X(beat >= 1 ? 5 : 3)} y={180} n={beat >= 1 ? "media = 5" : "media = 3"} color={CAL.p} />
      <T x={240} y={270} size={20} bold color={CAL.ok}>mediana = 2; moda = 2</T>
    </Hoja>
  );
}

export default function A03Centro() {
  const [state, setState] = useNotebookState("est1-03", INITIAL, validate);
  const result = state.checked ? checkR3(state.x) : null;
  const datos = [...R3.fijos, state.x];
  const X = escalaX(R3.min, R3.max, 30, 450);
  const paso = X(1) - X(0);
  return (
    <Leccion
      id="est1-03"
      title="Media, mediana y moda"
      level={LEVEL}
      dudas={A03_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "La media", eyebrow: "el punto de equilibrio",
          figura: (beat) => <MediaFigure beat={beat} />,
          textos: [
            <p key="a">Las medidas de <strong>posición central</strong> resumen los datos con un solo valor.</p>,
            <p key="b">La <strong>media</strong> es la suma de los datos entre cuántos son: (1 + 2 + 2 + 3 + 7) / 5 = 3. Si la recta fuera una tabla, ahí quedaría en equilibrio.</p>,
          ],
        },
        {
          titulo: "La mediana", eyebrow: "el dato del centro",
          figura: (beat) => <MedianaFigure beat={beat} />,
          textos: [
            <p key="a">La <strong>mediana</strong> es el valor central de los datos ordenados: deja la mitad a cada lado.</p>,
            <div key="b">
              <p>Con un número par de datos no hay uno central: se promedian los dos del centro.</p>
              <Note>En una tabla: es el primer valor cuya acumulada supera n / 2.</Note>
            </div>,
          ],
        },
        {
          titulo: "La moda y los datos raros", eyebrow: "cuál representa mejor",
          figura: (beat) => <RaroFigure beat={beat} />,
          textos: [
            <p key="a">La <strong>moda</strong> es el valor que más se repite. Aquí es 2.</p>,
            <div key="b">
              <p>Si el 7 se va a 17, la media sube a 5, pero la mediana y la moda no se mueven.</p>
              <Note tone="red">La media es sensible a los atípicos; la mediana es resistente.</Note>
            </div>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula",
        lead: "Desde una tabla de valores y frecuencias.",
        caption: "Interpreta siempre el resultado con las unidades del enunciado.",
        steps: [
          { tex: String.raw`\bar x = \dfrac{\sum x_i \, n_i}{n}`, reason: "Cada valor cuenta tantas veces como aparece." },
          { tex: String.raw`Me = \text{primer } x_i \text{ con } N_i > \dfrac{n}{2}`, reason: "Si una acumulada vale justo la mitad, se promedia ese valor con el siguiente." },
          { tex: String.raw`Mo = x_i \text{ con la mayor } n_i`, reason: "La moda es un valor, no su frecuencia." },
        ],
      }}
      reto={{
        titulo: "Reto: sube solo la media",
        lead: "Arrastra el quinto dato (morado) hasta que la media de los cinco sea 6.",
        caption: "Fíjate en qué hace la mediana mientras tanto.", result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: cuatro datos fijos y uno que se arrastra" interactive>
            <T x={240} y={52} size={21} bold color={CAL.p}>{`media = ${n(media(datos))}`}</T>
            <T x={240} y={84} size={21} bold color={CAL.ok}>{`mediana = ${n(mediana(datos))}`}</T>
            <Puntos y={200} X={X} datos={R3.fijos} r={9} />
            <EjeX y={200} X={X} min={R3.min} max={R3.max} cada={2} />
            <DraggablePoint x={X(state.x)} y={160} step={paso} color={result?.ok ? CAL.ok : CAL.p} label={`Quinto dato: ${state.x}`}
              onMove={(px) => setState({ x: Math.min(R3.max, Math.max(R3.min, Math.round((px - X(0)) / paso))), checked: false })} />
            <T x={X(state.x)} y={138} size={18} bold color={CAL.p}>{String(state.x)}</T>
          </Hoja>
        ),
      }}
    />
  );
}
