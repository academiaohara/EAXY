"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL } from "../uni-calc/dibujo";
import { T } from "./dibujo";
import { Aparato, Bloque, Bus, Pulsador, tinte } from "./hardware";
import { DRIVERS_7, LEVEL_6, NADA, PIEZAS_7, checkR7, renglones, siguiente } from "./tema6";
import { F07_DOUBTS } from "./tema6-dudas";

/** Fundamentos de Informática · Tema 6 · 7. Dispositivos y drivers. */

type State = { h: string[]; checked: boolean };
const INITIAL: State = { h: [NADA, NADA, NADA, NADA], checked: false };
const opciones = (k: number): readonly string[] => (k < 3 ? PIEZAS_7 : DRIVERS_7);
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return Array.isArray(s.h) && s.h.length === 4 && s.h.every((v, k) => opciones(k).includes(v)) ? { h: s.h, checked: s.checked === true } : INITIAL;
};

const CADENA = [
  { n: "aplicación", d: "«imprime esto»", c: CAL.p },
  { n: "sistema operativo", d: "recibe el encargo", c: CAL.f },
  { n: "driver", d: "conoce ese modelo", c: CAL.ok },
  { n: "controlador", d: "une el cable", c: CAL.g },
];

function CadenaFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="De la aplicación a la impresora: sistema operativo, driver y controlador">
      {CADENA.slice(0, beat === 0 ? 3 : 4).map((p, k) => (
        <g key={p.n}>
          <Bloque x={20} y={8 + k * 62} w={190} h={44} n={p.n} color={p.c} size={20} />
          <T x={228} y={36 + k * 62} size={19} anchor="start" color={CAL.muted}>{p.d}</T>
          {k > 0 && <Bus x1={115} y1={-7 + k * 62} x2={115} y2={6 + k * 62} g={9} color={CAL.muted} />}
        </g>
      ))}
      {beat >= 1 && (
        <>
          <Bus x1={115} y1={241} x2={115} y2={256} g={9} color={CAL.muted} />
          <Aparato t="impresora" x={115} y={285} s={1.15} />
          <path d="M 374 12 q 9 0 9 10 v 142 q 0 10 -9 10 M 374 198 q 9 0 9 10 v 92 q 0 10 -9 10" fill="none" stroke={CAL.axis} strokeWidth={1.8} />
          <T x={432} y={100} size={18} bold color={CAL.f}>programas</T>
          <T x={432} y={260} size={18} bold color={CAL.g}>piezas</T>
        </>
      )}
    </Hoja>
  );
}

const SISTEMAS = ["Windows", "Linux"];

function EspecificoFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Hace falta un driver para cada aparato y para cada sistema operativo">
      {SISTEMAS.slice(0, beat + 1).map((n, j) => <T key={n} x={218 + j * 168} y={40} size={23} bold color={CAL.f}>{n}</T>)}
      {(["impresora", "tarjeta"] as const).map((t, i) => (
        <g key={t}>
          <Aparato t={t} x={72} y={98 + i * 122} s={1.5} n={i === 0 ? "impresora" : "tarjeta de red"} size={19} />
          {SISTEMAS.slice(0, beat + 1).map((n, j) => <Bloque key={n} x={146 + j * 168} y={66 + i * 122} w={144} h={74} n={`driver ${1 + i + j * 2}`} color={i === 0 ? CAL.ok : CAL.g} size={22} />)}
        </g>
      ))}
    </Hoja>
  );
}

const ENCHUFAR = ["detecta el aparato nuevo", "busca su driver", "lo carga y lo activa"];

function EnchufarFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Al enchufar una memoria USB, el sistema operativo la detecta, busca su driver y lo activa">
      <Aparato t="usb" x={98} y={64} s={2.1} />
      <Bus x1={166} y1={64} x2={226} y2={64} g={13} color={CAL.muted} />
      <Aparato t="portatil" x={304} y={64} s={2} />
      {ENCHUFAR.slice(0, beat >= 1 ? 3 : 1).map((p, k) => (
        <g key={p}>
          <circle cx={74} cy={156 + k * 58} r={18} fill={tinte(CAL.f)} stroke={CAL.f} strokeWidth={1.7} />
          <T x={74} y={163 + k * 58} size={21} bold color={CAL.f}>{k + 1}</T>
          <rect x={108} y={132 + k * 58} width={300} height={48} rx={8} fill="#fff" stroke={CAL.f} strokeWidth={1.5} />
          <T x={258} y={163 + k * 58} size={21}>{p}</T>
        </g>
      ))}
    </Hoja>
  );
}

const NOMBRES = ["Hueco 1 de la cadena", "Hueco 2 de la cadena", "Hueco 3 de la cadena", "Driver que se instala"] as const;

export default function F07Drivers() {
  const [state, setState] = useNotebookState("inf6-07", INITIAL, validate);
  const result = state.checked ? checkR7(state.h) : null;
  const ficha = (k: number, x: number, y: number, w: number) => (
    <Pulsador x={x} y={y} w={w} h={42} size={20} texto={state.h[k]!} ok={result?.ok} label={NOMBRES[k]!} onPress={() => setState((s) => ({ h: s.h.map((v, i) => (i === k ? siguiente(opciones(k), v) : v)), checked: false }))} />
  );
  return (
    <Leccion
      id="inf6-07"
      title="Dispositivos y drivers"
      level={LEVEL_6}
      dudas={F07_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "De la aplicación al aparato",
          eyebrow: "qué es un driver",
          figura: (beat) => <CadenaFigure beat={beat} />,
          textos: [
            <p key="a">Una aplicación no conoce tu impresora: le pide al S.O. que imprima. Él usa el <strong>driver</strong>, un conjunto de funciones para configurar el aparato e intercambiar datos con él.</p>,
            <div key="b">
              <p>El driver es un <strong>programa</strong>. El <strong>controlador</strong> es la <strong>pieza</strong> del ordenador a la que se une el aparato.</p>
              <Note>En español, «controlador» se usa para los dos. Si la frase habla de instalar, se refiere al driver.</Note>
            </div>,
          ],
        },
        {
          titulo: "Uno para cada aparato y sistema",
          eyebrow: "de quién es el driver",
          figura: (beat) => <EspecificoFigure beat={beat} />,
          textos: [
            <p key="a">Cada aparato necesita su driver. Lo hace el <strong>fabricante</strong>, que es quien conoce el aparato por dentro.</p>,
            <p key="b">También depende del S.O.: el de Windows no sirve en Linux. No forma parte del sistema operativo, aunque muchos ya vengan incluidos.</p>,
          ],
        },
        {
          titulo: "Al enchufar algo nuevo",
          eyebrow: "detección automática",
          figura: (beat) => <EnchufarFigure beat={beat} />,
          textos: [
            <p key="a">Al conectar una memoria USB, el S.O. la descubre él solo.</p>,
            <p key="b">Después busca el driver adecuado, lo carga y lo activa. Si no lo encuentra, hay que instalar el del fabricante.</p>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se responde: qué es un driver",
        lead: "«Define brevemente: driver.» La primera frase es la respuesta; las otras sirven para los verdadero o falso.",
        caption: "Lo que administra los ficheros es el S.O., no el driver del disco.",
        steps: [
          { tex: renglones("conjunto de funciones para", "  configurar un dispositivo", "  e intercambiar datos con él"), reason: "Escribimos qué es: un programa, no una pieza." },
          { tex: renglones("propio del aparato y del S.O."), reason: "Decimos de qué depende." },
          { tex: renglones("lo da el fabricante"), reason: "Decimos quién lo hace. Por eso no forma parte del S.O." },
        ],
      }}
      reto={{
        titulo: "Reto: consigue que imprima",
        lead: "Un ordenador con Windows tiene que imprimir una hoja. Completa la cadena y elige el driver que se instala.",
        caption: "Pulsa cada hueco para cambiarlo.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: cadena de la aplicación a la impresora, con cuatro huecos" interactive>
            <Bloque x={20} y={8} w={200} h={42} n="aplicación" color={CAL.muted} size={20} />
            {[0, 1, 2].map((k) => (
              <g key={k}>
                <Bus x1={120} y1={54 + k * 62} x2={120} y2={68 + k * 62} g={9} color={CAL.muted} />
                {ficha(k, 20, 70 + k * 62, 200)}
              </g>
            ))}
            <Bus x1={120} y1={240} x2={120} y2={254} g={9} color={CAL.muted} />
            <Aparato t="impresora" x={120} y={284} s={1.2} />
            <rect x={258} y={84} width={208} height={116} rx={10} fill="#fff" stroke={CAL.axis} strokeWidth={1.6} />
            <T x={362} y={116} size={19} bold>se instala el driver de</T>
            {ficha(3, 270, 136, 184)}
            <T x={362} y={248} size={19} color={CAL.muted}>el ordenador tiene</T>
            <T x={362} y={278} size={24} bold color={CAL.f}>Windows</T>
          </Hoja>
        ),
      }}
    />
  );
}
