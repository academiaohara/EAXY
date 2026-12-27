"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL } from "../uni-calc/dibujo";
import { MONO, T } from "./dibujo";
import { Pulsador, tinte } from "./hardware";
import { Arbol, esLista, type Nodo } from "./sistema";
import { ARBOL_6, LEVEL_6, META_6, NADA, ORIGEN_6, TROZOS_6, absoluta, checkR6, renglones, siguiente, sigue } from "./tema6";
import { F06_DOUBTS } from "./tema6-dudas";

/** Fundamentos de Informática · Tema 6 · 6. Ficheros, carpetas y rutas. */

type State = { t: string[]; checked: boolean };
const INITIAL: State = { t: [NADA, NADA, NADA, NADA], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return esLista(s.t, 4, TROZOS_6) ? { t: s.t, checked: s.checked === true } : INITIAL;
};

/** El mismo disco en toda la lección; `alto` es la separación entre renglones. */
const nodos = (alto: number): Nodo[] =>
  ([["C:", 0], ["Datos", 1], ["Fotos", 2], ["playa.jpg", 3], ["Trabajo", 2], ["notas.txt", 3], ["Python", 3], ["media.py", 4]] as const).map(([n, nivel], k) => ({
    n,
    x: 20 + nivel * 44,
    y: 20 + k * alto,
    padre: ARBOL_6[n] ?? undefined,
  }));

/** Ruta escrita, en letra de ancho fijo y dentro de su recuadro. */
function Ruta({ x, y, w, ruta, titulo, color }: { x: number; y: number; w: number; ruta: string; titulo: string; color: string }) {
  return (
    <g>
      <T x={x + w / 2} y={y - 9} size={19} bold color={color}>{titulo}</T>
      <rect x={x} y={y} width={w} height={36} rx={7} fill={tinte(color)} stroke={color} strokeWidth={1.5} />
      <text x={x + w / 2} y={y + 24} textAnchor="middle" fontSize={14.5} fill={color} fontWeight={700} style={{ fontFamily: MONO }}>{ruta}</text>
    </g>
  );
}

function ArbolFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Árbol de carpetas de un disco, con la raíz arriba">
      <Arbol nodos={nodos(39)} color={(n) => (n === "C:" ? CAL.p : undefined)} size={20} />
      <T x={122} y={27} size={20} bold color={CAL.p}>raíz</T>
      {beat >= 1 && (
        <>
          <rect x={300} y={96} width={166} height={70} rx={9} fill={CAL.gTint} stroke={CAL.g} strokeWidth={1.5} />
          <T x={383} y={124} size={20} bold color={CAL.g}>Windows</T>
          <T x={383} y={152} size={20} mono bold>{"C:\\"}</T>
          <rect x={300} y={182} width={166} height={70} rx={9} fill={CAL.fTint} stroke={CAL.f} strokeWidth={1.5} />
          <T x={383} y={210} size={20} bold color={CAL.f}>Linux y macOS</T>
          <T x={383} y={238} size={20} mono bold>/</T>
        </>
      )}
    </Hoja>
  );
}

function AbsolutaFigure({ beat }: { beat: number }) {
  const camino = ["C:", "Datos", "Trabajo", "Python"];
  return (
    <Hoja label="La ruta absoluta de media.py empieza en la raíz del disco">
      <Arbol nodos={nodos(30)} size={18} color={(n) => (camino.includes(n) ? CAL.f : n === "media.py" && beat >= 1 ? CAL.ok : undefined)} />
      <Ruta x={236} y={42} w={234} titulo="ruta absoluta" ruta={`${absoluta("Python")}\\`} color={CAL.f} />
      {beat >= 1 && <Ruta x={92} y={278} w={296} titulo="nombre completo" ruta={absoluta("media.py")} color={CAL.ok} />}
    </Hoja>
  );
}

function RelativaFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Una ruta relativa empieza en la carpeta en la que se está">
      <Arbol nodos={nodos(30)} size={18} color={(n) => (n === "Trabajo" ? CAL.p : (beat === 0 ? ["Python", "media.py"] : ["Datos", "Fotos", "playa.jpg"]).includes(n) ? (beat === 0 ? CAL.f : CAL.ok) : undefined)} />
      <T x={290} y={147} size={19} bold color={CAL.p}>estás aquí</T>
      {beat === 0 ? <Ruta x={112} y={278} w={256} titulo="para bajar, el nombre de la carpeta" ruta={"Python\\media.py"} color={CAL.f} /> : <Ruta x={112} y={278} w={256} titulo="para subir, dos puntos seguidos" ruta={"..\\Fotos\\playa.jpg"} color={CAL.ok} />}
    </Hoja>
  );
}

export default function F06Ficheros() {
  const [state, setState] = useNotebookState("inf6-06", INITIAL, validate);
  const result = state.checked ? checkR6(state.t) : null;
  // Se sigue la ruta hasta el primer hueco, para ver en el árbol por dónde va.
  const hueco = state.t.indexOf(NADA);
  const { camino, roto } = sigue(ORIGEN_6, hueco < 0 ? state.t : state.t.slice(0, hueco));
  const aqui = camino[camino.length - 1]!;
  return (
    <Leccion
      id="inf6-06"
      title="Ficheros, carpetas y rutas"
      level={LEVEL_6}
      dudas={F06_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Un árbol de carpetas",
          eyebrow: "el sistema de ficheros",
          figura: (beat) => <ArbolFigure beat={beat} />,
          textos: [
            <p key="a">El <strong>sistema de ficheros</strong> es la forma de organizar la información en el disco. Una carpeta, o <strong>directorio</strong>, contiene ficheros y otras carpetas.</p>,
            <div key="b">
              <p>Todas cuelgan de la <strong>raíz</strong>. En Windows hay una por disco, con su letra; en Linux y macOS hay una sola.</p>
              <Note>Cada S.O. usa su propio sistema de ficheros. Por eso un disco de uno puede no leerse en otro.</Note>
            </div>,
          ],
        },
        {
          titulo: "La ruta absoluta",
          eyebrow: "desde la raíz",
          figura: (beat) => <AbsolutaFigure beat={beat} />,
          textos: [
            <p key="a">La <strong>ruta</strong> de un fichero es la lista de carpetas por las que se pasa hasta llegar a él. Es <strong>absoluta</strong> si empieza en la raíz.</p>,
            <p key="b">El <strong>nombre completo</strong> es la ruta absoluta más el nombre del fichero. No hay dos iguales en todo el ordenador.</p>,
          ],
        },
        {
          titulo: "La ruta relativa",
          eyebrow: "desde donde estás",
          figura: (beat) => <RelativaFigure beat={beat} />,
          textos: [
            <p key="a">Una ruta <strong>relativa</strong> empieza en la carpeta actual. Para bajar, se escribe el nombre de la carpeta.</p>,
            <p key="b">Para subir a la carpeta que contiene a la actual se escribe «..». Con un solo punto, «.», se nombra la propia carpeta actual.</p>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se escribe: una ruta relativa",
        lead: "Se sabe en qué carpeta se está y qué fichero se busca.",
        caption: "En Windows se separa con «\\»; en Linux y macOS, con «/».",
        steps: [
          { tex: renglones("estoy: C:\\Datos\\Trabajo", "busco: C:\\Datos\\Fotos\\playa.jpg"), reason: "Escribimos las dos rutas absolutas, una debajo de otra." },
          { tex: renglones("en común: C:\\Datos"), reason: "Buscamos hasta qué carpeta coinciden." },
          { tex: renglones("de Trabajo a Datos: .."), reason: "Subimos hasta ella: un «..» por cada carpeta que sobra." },
          { tex: renglones("..\\Fotos\\playa.jpg"), reason: "Desde ahí bajamos, con los nombres que faltan." },
        ],
      }}
      reto={{
        titulo: "Reto: llega hasta la foto",
        lead: "Estás en la carpeta Python. Escribe la ruta relativa hasta playa.jpg.",
        caption: "Pulsa cada hueco para cambiarlo. En el árbol se marca hasta dónde llega tu ruta.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: árbol de carpetas y una ruta relativa de cuatro trozos" interactive>
            <Arbol nodos={nodos(31)} size={18} color={(n) => (n === aqui ? (n === META_6 && roto < 0 ? CAL.ok : CAL.p) : undefined)} />
            <T x={376} y={36} size={19} color={CAL.muted}>tu ruta llega a</T>
            <T x={376} y={66} size={24} bold color={aqui === META_6 ? CAL.ok : CAL.p}>{aqui === "C:" ? "C:\\" : aqui}</T>
            {roto >= 0 && <T x={376} y={94} size={19} bold color={CAL.bad}>y ahí se rompe</T>}
            {state.t.map((v, k) => (
              <g key={k}>
                <Pulsador x={10 + k * 120} y={268} w={98} h={42} size={19} texto={v} ok={result?.ok} label={`Trozo ${k + 1} de la ruta`} onPress={() => setState((s) => ({ t: s.t.map((u, i) => (i === k ? siguiente(TROZOS_6 as readonly string[], u) : u)), checked: false }))} />
                {k < 3 && <T x={119 + k * 120} y={296} size={21} mono bold>{"\\"}</T>}
              </g>
            ))}
          </Hoja>
        ),
      }}
    />
  );
}
