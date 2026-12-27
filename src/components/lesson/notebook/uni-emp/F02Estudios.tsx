"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { CAL, Hoja, Icono, Leccion, Marco, T, levelEmpresa, q } from "./dibujo";
import { FASES_2, INICIAL_2, checkR2, renglones } from "./tema6";
import { F02_DOUBTS } from "./tema6-dudas";
import { Gente, OrdenarFases } from "./tema6-piezas";

/** Empresa; Tema 6; 2. Estudios de mercado: fuentes, tipos de estudio, muestra y fases de una encuesta. */

type State = { o: number[]; checked: boolean };
const INITIAL: State = { o: INICIAL_2, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return Array.isArray(s.o) && s.o.length === FASES_2.length && FASES_2.every((_, k) => s.o!.includes(k)) ? { o: s.o, checked: s.checked === true } : INITIAL;
};

function FuentesFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Fuentes secundarias: ya existen. Fuentes primarias: se crean para el estudio">
      <Marco x={12} y={10} w={456} h={142} n="Secundarias: ya existen" color={CAL.g} size={21}>
        <Icono t="documento" x={86} y={78} s={1.15} n="ventas propias" size={19} />
        <Icono t="grafico" x={240} y={78} s={1.15} n="estadísticas" size={19} />
        <Icono t="documento" x={394} y={78} s={1.15} n="artículos" size={19} />
      </Marco>
      {beat >= 1 && (
        <Marco x={12} y={166} w={456} h={144} n="Primarias: se buscan para el estudio" color={CAL.f} size={21}>
          <Icono t="persona" x={72} y={236} s={1.15} n="encuesta" size={19} />
          <Icono t="directivo" x={184} y={236} s={1.15} n="entrevista" size={19} />
          <Icono t="familia" x={296} y={236} s={1.15} n="grupo" size={19} />
          <Icono t="lupa" x={408} y={236} s={1.15} n="observación" size={19} />
        </Marco>
      )}
    </Hoja>
  );
}

const MUESTRA = [3, 11, 16, 22, 29, 38, 41, 47, 54, 60];

function TiposFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Estudio cualitativo: pocas personas. Estudio cuantitativo: una muestra grande">
      <Marco x={10} y={10} w={222} h={300} n="Cualitativo" color={CAL.p} size={22}>
        <ellipse cx={121} cy={134} rx={46} ry={30} fill="#eccda5" stroke="#334155" strokeWidth={1.6} />
        {Array.from({ length: 8 }, (_, k) => {
          const a = (k * Math.PI) / 4 + Math.PI / 8;
          return <Gente key={k} x={q(121 + 74 * Math.cos(a))} y={q(134 + 56 * Math.sin(a))} s={1.5} color={CAL.p} />;
        })}
        <T x={121} y={238} size={20}>pocas personas, a fondo</T>
        <T x={121} y={276} size={24} bold color={CAL.p}>¿por qué?</T>
      </Marco>
      {beat >= 1 && (
        <Marco x={248} y={10} w={222} h={300} n="Cuantitativo" color={CAL.f} size={22}>
          {Array.from({ length: 63 }, (_, k) => <Gente key={k} x={275 + (k % 9) * 21} y={56 + Math.floor(k / 9) * 25} s={0.95} color={MUESTRA.includes(k) ? CAL.f : "#cbd5e1"} />)}
          <T x={359} y={238} size={20}>una muestra de muchos</T>
          <T x={359} y={276} size={24} bold color={CAL.f}>¿cuántos?</T>
        </Marco>
      )}
    </Hoja>
  );
}

function MuestreoFigure({ beat }: { beat: number }) {
  const fila = (y: number, n: string, sub: string, naranjas: readonly number[], color: string) => (
    <g>
      <rect x={196} y={y} width={276} height={94} rx={9} fill="#fff" stroke={color} strokeWidth={1.7} />
      <T x={208} y={y + 24} size={20} bold anchor="start" color={color}>{n}</T>
      {Array.from({ length: 10 }, (_, k) => <Gente key={k} x={216 + k * 26} y={y + 48} s={1.05} color={naranjas.includes(k) ? CAL.bad : CAL.f} />)}
      <T x={208} y={y + 83} size={17} anchor="start" color={CAL.muted}>{sub}</T>
    </g>
  );
  return (
    <Hoja label="Una población con un 70 % de mayores y un 30 % de jóvenes, y tres muestras de 10 personas">
      <T x={92} y={30} size={20} bold>población</T>
      {Array.from({ length: 50 }, (_, k) => <Gente key={k} x={32 + (k % 5) * 30} y={54 + Math.floor(k / 5) * 22.4} s={0.9} color={[1, 5, 8, 12, 19, 21, 24, 28, 31, 35, 39, 42, 45, 48, 14].includes(k) ? CAL.bad : CAL.f} />)}
      <T x={92} y={284} size={18} bold color={CAL.f}>70 % mayores</T>
      <T x={92} y={306} size={18} bold color={CAL.bad}>30 % jóvenes</T>
      {fila(6, "aleatorio", "por sorteo entre todos", [2, 7], CAL.f)}
      {beat >= 1 && fila(112, "estratificado", "sorteo en cada grupo: 7 y 3", [7, 8, 9], CAL.ok)}
      {beat >= 2 && fila(218, "de conveniencia", "los que pasan por la puerta", [], CAL.bad)}
    </Hoja>
  );
}

export default function F02Estudios() {
  const [state, setState] = useNotebookState("emp6-02", INITIAL, validate);
  const result = state.checked ? checkR2(state.o) : null;
  return (
    <Leccion
      id="emp6-02"
      title="Estudios de mercado"
      level={levelEmpresa(6)}
      dudas={F02_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Fuentes secundarias y primarias",
          eyebrow: "de dónde salen los datos",
          figura: (beat) => <FuentesFigure beat={beat} />,
          textos: [
            <p key="a">Una <strong>fuente secundaria</strong> es información que ya existe. Puede ser <strong>interna</strong>, como las ventas y registros de la empresa, o <strong>externa</strong>: artículos, informes, estadísticas.</p>,
            <div key="b">
              <p>Una <strong>fuente primaria</strong> se crea para el estudio: encuestas, entrevistas en profundidad, dinámicas de grupo, observación directa.</p>
              <Note tone="red">Pregunta de examen: un artículo de una revista especializada no es fuente primaria, por muy especializada que sea. Ya estaba publicado.</Note>
            </div>,
          ],
        },
        {
          titulo: "Cualitativo o cuantitativo",
          eyebrow: "entender o contar",
          figura: (beat) => <TiposFigure beat={beat} />,
          textos: [
            <p key="a">Un estudio <strong>cualitativo</strong> escucha a pocas personas con mucho detalle. Descubre razones, pero no representa a toda la población.</p>,
            <div key="b">
              <p>Un estudio <strong>cuantitativo</strong> pregunta a una muestra grande y representativa. Mide cuánta gente piensa cada cosa.</p>
              <Note>El <strong>big data</strong> reúne cantidades enormes de datos de muchas fuentes. La <strong>minería de datos</strong> busca en ellos la información útil.</Note>
            </div>,
          ],
        },
        {
          titulo: "A quién se pregunta",
          eyebrow: "tipos de muestreo",
          figura: (beat) => <MuestreoFigure beat={beat} />,
          textos: [
            <p key="a">El muestreo es <strong>probabilístico</strong> si decide el azar. En el <strong>aleatorio</strong> se sortea entre todos. Aquí han salido 2 jóvenes de 10, aunque son el 30 %.</p>,
            <p key="b">En el <strong>estratificado</strong> se sortea dentro de cada grupo, y así cada uno pesa lo mismo que en la población.</p>,
            <p key="c">Es <strong>no probabilístico</strong> si elige una persona: por conveniencia, a juicio de un experto o por cuotas. Es barato, pero puede dejar fuera a un grupo entero.</p>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se hace: una encuesta",
        lead: "Una cadena de gimnasios quiere saber qué horario prefieren sus futuros clientes.",
        caption: "Seis fases. Primero a quién, después qué, y al final los datos.",
        steps: [
          { tex: renglones("población objetivo"), reason: "Delimitamos de quién queremos hablar." },
          { tex: renglones("tamaño de la muestra; personas"), reason: "Calculamos cuántas personas hacen falta y elegimos cuáles." },
          { tex: renglones("cuestionario"), reason: "Diseñamos las preguntas: cortas, claras y sin sugerir la respuesta." },
          { tex: renglones("trabajo de campo"), reason: "Pasamos el cuestionario a las personas elegidas." },
          { tex: renglones("tabulación e informe"), reason: "Ordenamos los resultados en tablas y escribimos las conclusiones." },
        ],
      }}
      reto={{
        titulo: "Reto: ordena la encuesta",
        lead: "Las seis fases de una encuesta están mezcladas. Ponlas en orden, con la primera arriba.",
        caption: "Pulsa las flechas para intercambiar dos fases vecinas.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: seis fases de una encuesta por ordenar" interactive>
            <OrdenarFases filas={FASES_2} orden={state.o} ok={result?.ok === true} onCambia={(o) => setState({ o, checked: false })} />
          </Hoja>
        ),
      }}
    />
  );
}
