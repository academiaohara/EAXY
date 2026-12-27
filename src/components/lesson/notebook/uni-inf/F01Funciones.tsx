"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL } from "../uni-calc/dibujo";
import { T } from "./dibujo";
import { Aparato, Bloque, Bus, Marco, tinte, type TipoAparato } from "./hardware";
import { Encargos, Persona, esLista } from "./sistema";
import { CLASES_1, ENCARGOS_1, LEVEL_6, checkR1, renglones } from "./tema6";
import { F01_DOUBTS } from "./tema6-dudas";

/** Fundamentos de Informática · Tema 6 · 1. Qué hace un sistema operativo. */

type State = { c: string[]; checked: boolean };
const INITIAL: State = { c: ENCARGOS_1.map(() => "?"), checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return esLista(s.c, ENCARGOS_1.length, CLASES_1) ? { c: s.c, checked: s.checked === true } : INITIAL;
};

function CapasFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="El sistema operativo, entre las aplicaciones y el hardware">
      <Persona x={52} y={40} n="usuario" color={CAL.p} />
      <Bus x1={88} y1={42} x2={130} y2={42} g={11} color={CAL.muted} doble />
      <Marco x={136} y={10} w={330} h={70} n="Aplicaciones" color={CAL.p} size={19}>
        <T x={301} y={62} size={18} color={CAL.muted}>navegador; editor; juego</T>
      </Marco>
      <Bus x1={301} y1={84} x2={301} y2={116} g={11} color={CAL.muted} doble />
      <Marco x={136} y={120} w={330} h={86} n="Sistema operativo" color={CAL.f} size={20}>
        {beat >= 1 && (
          <>
            <Bloque x={150} y={151} w={146} h={44} n="núcleo" size={20} />
            <Bloque x={308} y={151} w={146} h={44} n="drivers" size={20} color={CAL.ok} />
          </>
        )}
      </Marco>
      <Bus x1={301} y1={209} x2={301} y2={241} g={11} color={CAL.muted} doble />
      <rect x={136} y={244} width={330} height={66} rx={10} fill={tinte(CAL.g)} stroke={CAL.g} strokeWidth={1.7} />
      <T x={190} y={284} size={20} bold color={CAL.g}>Hardware</T>
      <Aparato t="placa" x={278} y={277} s={0.95} />
      <Aparato t="ram" x={350} y={277} s={0.95} />
      <Aparato t="hdd" x={426} y={277} s={0.95} />
    </Hoja>
  );
}

const FUNCIONES: { n: string; q: string; t: TipoAparato; c: string }[] = [
  { n: "Procesos y CPU", q: "a quién le toca", t: "placa", c: CAL.f },
  { n: "Memoria principal", q: "qué está en la RAM", t: "ram", c: CAL.ok },
  { n: "Sistema de ficheros", q: "dónde está cada cosa", t: "hdd", c: CAL.g },
  { n: "Periféricos", q: "cómo se manejan", t: "impresora", c: CAL.p },
];

function FuncionesFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Las cuatro funciones del sistema operativo: procesos, memoria, ficheros y periféricos">
      {FUNCIONES.slice(0, beat >= 1 ? 4 : 2).map((f, k) => (
        <g key={f.n}>
          <rect x={14} y={8 + k * 77} width={452} height={68} rx={9} fill={tinte(f.c)} stroke={f.c} strokeWidth={1.6} />
          <Aparato t={f.t} x={62} y={42 + k * 77} s={1.1} />
          <T x={122} y={38 + k * 77} size={22} bold anchor="start" color={f.c}>{f.n}</T>
          <T x={122} y={63 + k * 77} size={18} anchor="start" color={CAL.muted}>{f.q}</T>
        </g>
      ))}
    </Hoja>
  );
}

const TIPOS = [
  { n: "Propósito general", d: "sirve para casi todo", e: "Windows; Linux; macOS", c: CAL.f },
  { n: "Tiempo real", d: "contesta siempre a tiempo", e: "trenes; aviones; fábricas", c: CAL.bad },
  { n: "Empotrado", d: "dentro de otra máquina", e: "lavadora; coche; ascensor", c: CAL.ok },
];

function TiposFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Sistemas operativos de propósito general, de tiempo real y empotrados">
      {TIPOS.slice(0, beat + 1).map((d, k) => (
        <g key={d.n}>
          <rect x={14} y={14 + k * 100} width={452} height={90} rx={9} fill={tinte(d.c)} stroke={d.c} strokeWidth={1.5} />
          <T x={32} y={52 + k * 100} size={22} bold anchor="start" color={d.c}>{d.n}</T>
          <T x={32} y={82 + k * 100} size={18} anchor="start" color={CAL.muted}>{d.d}</T>
          <T x={348} y={66 + k * 100} size={19} bold color={d.c}>{d.e}</T>
        </g>
      ))}
    </Hoja>
  );
}

export default function F01Funciones() {
  const [state, setState] = useNotebookState("inf6-01", INITIAL, validate);
  const result = state.checked ? checkR1(state.c) : null;
  return (
    <Leccion
      id="inf6-01"
      title="Qué hace un sistema operativo"
      level={LEVEL_6}
      dudas={F01_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Entre las aplicaciones y el hardware",
          eyebrow: "qué es un sistema operativo",
          figura: (beat) => <CapasFigure beat={beat} />,
          textos: [
            <p key="a">El <strong>sistema operativo</strong> (S.O.) es el programa que controla la ejecución de los demás. Hace de intermediario entre las aplicaciones y el hardware.</p>,
            <p key="b">Su parte central es el <strong>núcleo</strong>, que está siempre en la memoria. Con los aparatos se comunica por medio de los <strong>drivers</strong>.</p>,
          ],
        },
        {
          titulo: "Las cuatro funciones",
          eyebrow: "pregunta de examen",
          figura: (beat) => <FuncionesFigure beat={beat} />,
          textos: [
            <p key="a">Visto desde el hardware, el S.O. <strong>administra los recursos</strong> de la máquina. Los dos primeros son los <strong>procesos</strong> con la CPU y la <strong>memoria principal</strong>.</p>,
            <div key="b">
              <p>Los otros dos son el <strong>sistema de ficheros</strong> y los <strong>dispositivos periféricos</strong>.</p>
              <Note>Visto desde el usuario, ofrece una manera de dar órdenes: con texto o con ventanas.</Note>
            </div>,
          ],
        },
        {
          titulo: "No todos son para un ordenador",
          eyebrow: "tipos de sistema operativo",
          figura: (beat) => <TiposFigure beat={beat} />,
          textos: [
            <p key="a">El de un ordenador es de <strong>propósito general</strong>: ejecuta el programa que quieras.</p>,
            <p key="b">Uno de <strong>tiempo real</strong> garantiza que contesta dentro de un plazo. Da prioridad a los procesos y no al usuario.</p>,
            <p key="c">Uno <strong>empotrado</strong> va dentro de una máquina y está hecho para esa tarea. Es pequeño, y muchas veces también de tiempo real.</p>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se responde: las funciones del S.O.",
        lead: "«Indica las funciones del sistema operativo desde el punto de vista del hardware.» Es una pregunta corta de examen.",
        caption: "La respuesta es una frase y una lista de cuatro.",
        steps: [
          { tex: renglones("administra los recursos de la máquina"), reason: "Empezamos con la idea general." },
          { tex: renglones("1) procesos y CPU", "2) memoria principal"), reason: "Escribimos los dos recursos con los que se ejecuta un programa." },
          { tex: renglones("3) sistema de ficheros", "4) dispositivos periféricos"), reason: "Añadimos dónde se guarda y con qué se comunica." },
        ],
      }}
      reto={{
        titulo: "Reto: ¿de qué función se trata?",
        lead: "Decide qué función del sistema operativo se encarga de cada tarea. Una de ellas no le toca a él.",
        caption: "Pulsa la ficha de cada fila para cambiarla.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: seis tareas para repartir entre las funciones del sistema operativo" interactive>
            <Encargos encargos={ENCARGOS_1} clases={CLASES_1} valor={state.c} ok={result?.ok} ancho={134} onCambia={(c) => setState({ c, checked: false })} />
          </Hoja>
        ),
      }}
    />
  );
}
