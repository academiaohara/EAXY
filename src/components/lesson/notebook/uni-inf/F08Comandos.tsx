"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL } from "../uni-calc/dibujo";
import { MONO, Py, T } from "./dibujo";
import { Marco, Pulsador, tinte } from "./hardware";
import { Carpeta, Papel, Terminal, esLista } from "./sistema";
import { COMANDOS_8, INICIAL_8, LEVEL_6, checkR8, ejecuta8, renglones, siguiente } from "./tema6";
import { F08_DOUBTS } from "./tema6-dudas";

/** Fundamentos de Informática · Tema 6 · 8. Comandos y ventanas. */

type State = { o: string[]; checked: boolean };
const INITIAL: State = { o: [...INICIAL_8], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return esLista(s.o, INICIAL_8.length, COMANDOS_8) ? { o: s.o, checked: s.checked === true } : INITIAL;
};

function DosFormasFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="La misma carpeta en el intérprete de comandos y en una ventana">
      <Terminal x={14} y={10} w={452} h={138} renglones={[{ orden: "dir" }, "Fotos", "Trabajo", "notas.txt"]} size={17} />
      {beat >= 1 && (
        <>
          <rect x={14} y={164} width={452} height={146} rx={8} fill="#fff" stroke="#334155" strokeWidth={1.5} />
          <path d="M 14 190 V 172 Q 14 164 22 164 H 458 Q 466 164 466 172 V 190 Z" fill={CAL.fTint} stroke="#334155" strokeWidth={1.5} />
          <T x={28} y={184} size={18} anchor="start">Datos</T>
          {[CAL.ok, CAL.g, CAL.bad].map((c, k) => <circle key={c} cx={414 + k * 18} cy={177} r={5} fill={c} />)}
          <Carpeta x={64} y={212} s={2.1} />
          <Carpeta x={212} y={212} s={2.1} />
          <Papel x={366} y={210} s={2.1} />
          {[["Fotos", 92], ["Trabajo", 240], ["notas.txt", 386]].map(([n, x]) => <T key={n} x={x as number} y={286} size={19}>{n}</T>)}
        </>
      )}
    </Hoja>
  );
}

const COMANDOS = [
  { o: "dir", d: "muestra lo que hay en la carpeta" },
  { o: "cd Trabajo", d: "entra en la carpeta Trabajo" },
  { o: "copy *.txt ..\\Copia", d: "copia a la vez todos los ficheros .txt" },
];

function ComandosFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Tres comandos de Windows: dir, cd y copy">
      {COMANDOS.slice(0, beat === 0 ? 2 : 3).map((c, k) => (
        <g key={c.o}>
          <rect x={14} y={12 + k * 100} width={452} height={48} rx={8} fill="#1e293b" />
          <text x={32} y={43 + k * 100} fontSize={19} fill="#fde68a" fontWeight={700} style={{ fontFamily: MONO, whiteSpace: "pre" }}>{c.o}</text>
          <T x={34} y={86 + k * 100} size={21} anchor="start" color={CAL.muted}>{c.d}</T>
        </g>
      ))}
    </Hoja>
  );
}

const COMPARA = [
  { n: "Comandos", c: CAL.f, si: ["muchas cosas de golpe", "sin nadie delante", "gastan muy poco", "incluyen un lenguaje"], no: "hay que saber más" },
  { n: "Ventanas", c: CAL.p, si: ["muy intuitivas", "basta saber poco"], no: "gastan más y limitan" },
];

function ComparaFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Ventajas e inconvenientes del intérprete de comandos y de la interfaz gráfica">
      {COMPARA.slice(0, beat + 1).map((v, j) => (
        <Marco key={v.n} x={12 + j * 232} y={10} w={224} h={300} n={v.n} color={v.c} size={22}>
          {v.si.map((t, k) => (
            <g key={t}>
              <rect x={24 + j * 232} y={50 + k * 48} width={200} height={40} rx={7} fill={tinte(CAL.ok)} stroke={CAL.ok} strokeWidth={1.3} />
              <T x={124 + j * 232} y={76 + k * 48} size={19}>{t}</T>
            </g>
          ))}
          <rect x={24 + j * 232} y={256} width={200} height={40} rx={7} fill={tinte(CAL.bad)} stroke={CAL.bad} strokeWidth={1.3} />
          <T x={124 + j * 232} y={282} size={19}>{v.no}</T>
        </Marco>
      ))}
    </Hoja>
  );
}

export default function F08Comandos() {
  const [state, setState] = useNotebookState("inf6-08", INITIAL, validate);
  const result = state.checked ? checkR8(state.o) : null;
  const { disco, sale } = ejecuta8(state.o);
  const carpeta = (x: number, n: "Trabajo" | "Copia") => (
    <g>
      <Carpeta x={x} y={220} s={1.1} />
      <T x={x + 38} y={239} size={21} bold anchor="start">{n}</T>
      {disco[n].map((f, k) => <T key={f} x={x + 8} y={266 + k * 22} size={19} anchor="start" color={CAL.muted}>{f}</T>)}
      {disco[n].length === 0 && <T x={x + 8} y={266} size={19} anchor="start" color={CAL.muted}>vacía</T>}
    </g>
  );
  return (
    <Leccion
      id="inf6-08"
      title="Comandos y ventanas"
      level={LEVEL_6}
      dudas={F08_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Dos formas de dar órdenes",
          eyebrow: "la interfaz de usuario",
          figura: (beat) => <DosFormasFigure beat={beat} />,
          textos: [
            <p key="a">El <strong>intérprete de comandos</strong> es un programa en el que las órdenes se escriben. En Windows es <Py>cmd</Py>; en Linux, <Py>bash</Py>.</p>,
            <p key="b">La <strong>interfaz gráfica</strong> (GUI) usa ventanas, iconos y botones. Llegó después, y los sistemas de hoy tienen las dos.</p>,
          ],
        },
        {
          titulo: "Una orden, muchos ficheros",
          eyebrow: "tres comandos de Windows",
          figura: (beat) => <ComandosFigure beat={beat} />,
          textos: [
            <p key="a"><Py>dir</Py> enseña lo que hay en la carpeta actual, y <Py>cd</Py> cambia de carpeta. Se escriben con las rutas de la lección 6.</p>,
            <p key="b">El asterisco vale por cualquier nombre. Con <Py>*.txt</Py>, una sola orden se aplica a todos los ficheros de texto, sean dos o dos mil.</p>,
          ],
        },
        {
          titulo: "Qué gana cada una",
          eyebrow: "pregunta de examen",
          figura: (beat) => <ComparaFigure beat={beat} />,
          textos: [
            <p key="a">Los comandos permiten operaciones <strong>masivas</strong> y <strong>desatendidas</strong>, gastan pocos recursos e incorporan un lenguaje de programación. A cambio, hay que conocerlos.</p>,
            <div key="b">
              <p>Las ventanas son <strong>intuitivas</strong>, pero gastan más y están pensadas para las tareas habituales.</p>
              <Note>Los comandos no hacen más rápido un programa gráfico: solo lo ponen en marcha.</Note>
            </div>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se responde: comandos frente a ventanas",
        lead: "«Entre las ventajas de los intérpretes de comandos tenemos…» y una lista. Cada opción se compara con estas cuatro.",
        caption: "«Muy intuitivos» y «requieren pocos conocimientos» son ventajas de las ventanas.",
        steps: [
          { tex: renglones("1) operaciones masivas y desatendidas"), reason: "Una orden sirve para muchos ficheros, y puede ejecutarse sin nadie delante." },
          { tex: renglones("2) consumo muy bajo"), reason: "Solo hay texto: ni ventanas ni imágenes." },
          { tex: renglones("3) lenguaje de programación"), reason: "Con él se crean órdenes nuevas a partir de otras." },
          { tex: renglones("4) control de todas las opciones"), reason: "Se llega a ajustes que las ventanas no enseñan." },
        ],
      }}
      reto={{
        titulo: "Reto: copia los textos y nada más",
        lead: "Estás en la carpeta Datos, que contiene Trabajo y Copia. Copia en Copia los ficheros de texto de Trabajo y acaba mostrando lo que hay en Copia.",
        caption: "Pulsa cada orden para cambiarla. A su derecha se ve lo que contesta el ordenador, y debajo, cómo quedan las carpetas.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: cuatro órdenes y el contenido de dos carpetas" interactive>
            {state.o.map((o, k) => (
              <g key={k}>
                <T x={18} y={36 + k * 50} size={20} bold color={CAL.muted}>{k + 1}</T>
                <Pulsador x={34} y={10 + k * 50} w={180} h={40} size={20} texto={o} ok={result?.ok} label={`Orden ${k + 1}`} onPress={() => setState((s) => ({ o: s.o.map((v, i) => (i === k ? siguiente(COMANDOS_8 as readonly string[], v) : v)), checked: false }))} />
                <T x={226} y={36 + k * 50} size={19} anchor="start" color={sale[k]!.startsWith("no ") ? CAL.bad : CAL.ink}>{sale[k]}</T>
              </g>
            ))}
            <line x1={14} y1={211} x2={466} y2={211} stroke="#cbd5e1" strokeWidth={1.4} />
            {carpeta(34, "Trabajo")}
            {carpeta(262, "Copia")}
          </Hoja>
        ),
      }}
    />
  );
}
