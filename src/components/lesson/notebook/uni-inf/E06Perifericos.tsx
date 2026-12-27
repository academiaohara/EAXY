"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL } from "../uni-calc/dibujo";
import { T, pulsable } from "./dibujo";
import { Aparato, Bloque, Bus, Marco, tinte, type TipoAparato } from "./hardware";
import { APARATOS_6, CLASES_6, LEVEL_5, checkR6, renglones, siguiente } from "./tema5";
import { E06_DOUBTS } from "./tema5-dudas";

/** Fundamentos de Informática · Tema 5 · 6. Periféricos, puertos y controladores. */

type State = { c: string[]; checked: boolean };
const INITIAL: State = { c: APARATOS_6.map(() => "?"), checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return Array.isArray(s.c) && s.c.length === APARATOS_6.length && s.c.every((v) => (CLASES_6 as readonly string[]).includes(v)) ? { c: s.c, checked: s.checked === true } : INITIAL;
};

type Dibujado = readonly [TipoAparato, string];
const SENTIDOS: { n: string; c: string; a: Dibujado[] }[] = [
  { n: "entrada", c: CAL.f, a: [["teclado", "teclado"], ["microfono", "micrófono"]] },
  { n: "salida", c: CAL.ok, a: [["pantalla", "pantalla"], ["altavoz", "altavoz"]] },
  { n: "entrada/salida", c: CAL.p, a: [["tactil", "táctil"], ["hdd", "disco"]] },
];

function SentidoFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Periféricos de entrada, de salida y de entrada/salida, según el sentido de los datos">
      <Bloque x={372} y={14} w={94} h={292} n="Memoria" size={20} color={CAL.g} />
      {SENTIDOS.slice(0, beat + 1).map((f, k) => (
        <g key={f.n}>
          {f.a.map(([t, n], j) => <Aparato key={t} t={t} x={50 + j * 92} y={44 + k * 100} n={n} size={17} />)}
          <T x={278} y={34 + k * 100} size={19} bold color={f.c}>{f.n}</T>
          <Bus x1={k === 1 ? 366 : 192} y1={58 + k * 100} x2={k === 1 ? 192 : 366} y2={58 + k * 100} g={13} color={f.c} doble={k === 2} />
        </g>
      ))}
    </Hoja>
  );
}

function ControladorFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="El periférico se enchufa a un puerto del controlador, y el controlador va al bus">
      <Aparato t="raton" x={52} y={110} s={1.6} n="ratón" size={19} />
      <path d="M 72 110 C 96 110 106 116 134 116" fill="none" stroke="#334155" strokeWidth={3} />
      <Marco x={176} y={56} w={148} h={120} n="Controlador" color={CAL.p} size={19}>
        <T x={254} y={126} size={18} color={CAL.muted}>USB</T>
      </Marco>
      <rect x={160} y={98} width={20} height={36} rx={2} fill="#cbd5e1" stroke="#334155" strokeWidth={1.6} />
      <rect x={134} y={105} width={26} height={22} rx={3} fill={CAL.fTint} stroke="#334155" strokeWidth={1.6} />
      <T x={138} y={86} size={18} bold color={CAL.g}>puerto</T>
      <Bus x1={328} y1={116} x2={404} y2={116} g={13} color={CAL.bad} doble />
      <rect x={408} y={30} width={26} height={190} rx={4} fill={CAL.badTint} stroke={CAL.bad} strokeWidth={1.6} />
      <T x={421} y={244} size={18} bold color={CAL.bad}>buses</T>
      {beat >= 1 && (
        <>
          <Bloque x={30} y={230} w={150} h={64} n="Especializado" sub="pantalla, disco" color={CAL.p} />
          <Bloque x={204} y={230} w={150} h={64} n="General" sub="USB: muchos" color={CAL.p} />
        </>
      )}
    </Hoja>
  );
}

const DENTRO: Dibujado[] = [["placa", "placa base"], ["ram", "memoria RAM"], ["ventilador", "ventilador"]];
const SI_LO_SON: Dibujado[] = [["hdd", "disco duro"], ["tarjeta", "tarjeta de red"], ["impresora", "impresora en red"]];

function DentroFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Piezas del ordenador que no son periféricos, y periféricos que sí lo son">
      <Marco x={12} y={8} w={456} h={144} n="No son periféricos" color={CAL.bad} size={19}>
        {DENTRO.map(([t, n], k) => <Aparato key={t} t={t} x={88 + k * 152} y={76} s={1.2} n={n} size={18} dy={4} />)}
      </Marco>
      {beat >= 1 && (
        <Marco x={12} y={166} w={456} h={146} n="Sí lo son" color={CAL.ok} size={19}>
          {SI_LO_SON.map(([t, n], k) => <Aparato key={t} t={t} x={88 + k * 152} y={234} s={1.2} n={n} size={18} dy={4} />)}
        </Marco>
      )}
    </Hoja>
  );
}

const COLOR_CLASE: Record<string, string> = { "?": CAL.muted, entrada: CAL.f, salida: CAL.ok, "entrada/salida": CAL.p, "no periférico": CAL.bad };

export default function E06Perifericos() {
  const [state, setState] = useNotebookState("inf5-06", INITIAL, validate);
  const result = state.checked ? checkR6(state.c) : null;
  return (
    <Leccion
      id="inf5-06"
      title="Periféricos, puertos y controladores"
      level={LEVEL_5}
      dudas={E06_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Entrada, salida o las dos",
          eyebrow: "hacia dónde van los datos",
          figura: (beat) => <SentidoFigure beat={beat} />,
          textos: [
            <p key="a">Un <strong>periférico</strong> comunica el ordenador con el exterior. Es de <strong>entrada</strong> si manda información a la memoria.</p>,
            <p key="b">Es de <strong>salida</strong> si la información va de la memoria al periférico.</p>,
            <p key="c">Y es de <strong>entrada/salida</strong> si hace las dos cosas: un disco se lee y se escribe, y una tarjeta de red envía y recibe.</p>,
          ],
        },
        {
          titulo: "Puertos y controladores",
          eyebrow: "cómo se conecta un periférico",
          figura: (beat) => <ControladorFigure beat={beat} />,
          textos: [
            <p key="a">Un periférico no se une directamente a los buses. Lo hace a través de un <strong>controlador de dispositivo</strong>, y el conector al que se enchufa es un <strong>puerto</strong>.</p>,
            <div key="b">
              <p>Hay controladores para un solo aparato y otros, como el USB, que sirven para muchos.</p>
              <Note>Aquí el controlador es una pieza. El programa que maneja el aparato es el driver, que también se traduce por «controlador».</Note>
            </div>,
          ],
        },
        {
          titulo: "Lo que no es un periférico",
          eyebrow: "la trampa del examen",
          figura: (beat) => <DentroFigure beat={beat} />,
          textos: [
            <p key="a">La placa base, la memoria RAM, la CPU o un ventilador son partes del propio ordenador. No son periféricos.</p>,
            <p key="b">Estar dentro de la caja no lo decide. Un disco duro interno sí es un periférico, y una impresora remota, conectada por la red, también.</p>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se hace: clasificar un aparato",
        lead: "«Ejemplos de periféricos son: placa base, memoria, ventilador…» ¿Verdadero o falso? Se decide con tres preguntas.",
        caption: "El punto de vista es siempre el de la memoria del ordenador, no el tuyo.",
        steps: [
          { tex: renglones("¿es CPU, memoria principal, placa…?", "  sí: no es periférico"), reason: "Descartamos las partes del propio ordenador." },
          { tex: renglones("¿manda datos a la memoria?", "  sí: entrada"), reason: "Miramos si de él salen datos hacia la memoria." },
          { tex: renglones("¿recibe datos de la memoria?", "  sí: salida"), reason: "Miramos si le llegan datos desde la memoria." },
          { tex: renglones("dos veces sí: entrada/salida"), reason: "Si hemos dicho que sí a las dos, es de entrada/salida." },
        ],
      }}
      reto={{
        titulo: "Reto: clasifica los aparatos",
        lead: "Decide si cada uno es de entrada, de salida, de entrada/salida o no es un periférico.",
        caption: "Pulsa un aparato para cambiar su clase.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: ocho aparatos para clasificar" interactive>
            {APARATOS_6.map((a, k) => {
              const x = 8 + (k % 4) * 118;
              const y = 10 + Math.floor(k / 4) * 154;
              const c = COLOR_CLASE[state.c[k]!]!;
              return (
                <g key={a.n} {...pulsable(`${a.n}: ${state.c[k]}`, () => setState((s) => ({ c: s.c.map((v, i) => (i === k ? siguiente(CLASES_6 as readonly string[], v) : v)), checked: false })))}>
                  <rect x={x} y={y} width={110} height={144} rx={9} fill="#fff" stroke={c} strokeWidth={1.7} />
                  <T x={x + 55} y={y + 22} size={15.5} bold>{a.n}</T>
                  <Aparato t={a.t} x={x + 55} y={y + 66} s={1.2} />
                  <rect x={x + 5} y={y + 107} width={100} height={31} rx={6} fill={tinte(c)} stroke={c} strokeWidth={1.2} strokeDasharray={state.c[k] === "?" ? "5 4" : undefined} />
                  <T x={x + 55} y={y + 128} size={state.c[k]!.length > 8 ? 14.5 : 17} bold color={c}>{state.c[k]}</T>
                </g>
              );
            })}
          </Hoja>
        ),
      }}
    />
  );
}
