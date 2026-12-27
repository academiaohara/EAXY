"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL } from "../uni-calc/dibujo";
import { T, pulsable } from "./dibujo";
import { Aparato, Bloque, Marco, Pulsador, tinte } from "./hardware";
import { INICIAL_5, LEVEL_5, MEMORIAS_5, checkR5, type R5 } from "./tema5";
import { E05_DOUBTS } from "./tema5-dudas";

/** Fundamentos de Informática · Tema 5 · 5. De los registros al disco. */

type State = R5 & { checked: boolean };
const INITIAL: State = { ...INICIAL_5, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const n = MEMORIAS_5.length;
  const permutacion = Array.isArray(s.orden) && s.orden.length === n && MEMORIAS_5.every((_, k) => s.orden!.includes(k));
  return permutacion && Array.isArray(s.borra) && s.borra.length === n && s.borra.every((v) => typeof v === "boolean") ? { orden: s.orden!, borra: s.borra, checked: s.checked === true } : INITIAL;
};

/** `desde`: paso en el que aparece cada nivel. */
const PISOS = [
  { n: "Registros", sub: "dentro de la CPU", w: 190, c: CAL.p, desde: 2 },
  { n: "Caché", sub: "copia de lo que más se usa", w: 246, c: CAL.g, desde: 1 },
  { n: "RAM", sub: "programas en marcha", w: 306, c: CAL.f, desde: 0 },
  { n: "Disco duro o SSD", sub: "todos los ficheros", w: 368, c: CAL.ok, desde: 0 },
];

function PisosFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Niveles de memoria: registros, caché, RAM y disco; hacia abajo, más capacidad y más lentitud">
      {PISOS.map((p, k) => beat >= p.desde && <Bloque key={p.n} x={212 - p.w / 2} y={22 + k * 70} w={p.w} h={60} n={p.n} sub={p.sub} color={p.c} size={19} subSize={16} />)}
      {beat >= 2 && (
        <>
          <path d="M 432 280 V 48 m -7 11 l 7 -11 l 7 11 M 425 269 l 7 11 l 7 -11" fill="none" stroke={CAL.bad} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
          <T x={434} y={36} size={17} bold color={CAL.bad}>más rápida</T>
          <T x={434} y={306} size={17} bold color={CAL.bad}>más grande</T>
        </>
      )}
    </Hoja>
  );
}

function VolatilFigure({ beat }: { beat: number }) {
  const caja = (x: number, n: string, color: string, filas: string[]) => (
    <Marco x={x} y={18} w={218} h={222} n={n} color={color} size={20}>
      {filas.map((f, k) => <Bloque key={f} x={x + 20} y={56 + k * 58} w={178} h={44} n={f} color={color} />)}
    </Marco>
  );
  return (
    <Hoja label="Memorias volátiles y memorias permanentes">
      {caja(14, "Volátiles", CAL.bad, ["Registros", "Caché", "RAM"])}
      {beat >= 1 && caja(248, "Permanentes", CAL.ok, ["ROM", "Disco duro y SSD", "USB, tarjeta, DVD"])}
      <T x={123} y={274} size={19} bold color={CAL.bad}>al apagar, se borran</T>
      {beat >= 1 && <T x={357} y={274} size={19} bold color={CAL.ok}>guardan sin corriente</T>}
    </Hoja>
  );
}

const TIPOS = [
  { t: "hdd", n: "Disco duro", como: "magnetismo", det: "platos que giran", c: CAL.g },
  { t: "ssd", n: "SSD, USB, tarjeta", como: "chips flash", det: "sin piezas móviles", c: CAL.ok },
  { t: "dvd", n: "CD, DVD, Blu-ray", como: "luz láser", det: "surcos que reflejan", c: CAL.p },
] as const;

function TiposFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Disco duro: magnetismo. SSD: memoria flash. Discos ópticos: láser">
      {TIPOS.slice(0, beat + 1).map((d, k) => (
        <g key={d.t}>
          <rect x={14} y={14 + k * 100} width={452} height={90} rx={9} fill={tinte(d.c)} stroke={d.c} strokeWidth={1.5} />
          <Aparato t={d.t} x={76} y={59 + k * 100} s={1.45} />
          <T x={146} y={54 + k * 100} size={21} bold anchor="start" color={d.c}>{d.n}</T>
          <T x={146} y={81 + k * 100} size={18} anchor="start" color={CAL.muted}>{d.det}</T>
          <T x={392} y={67 + k * 100} size={20} bold color={d.c}>{d.como}</T>
        </g>
      ))}
    </Hoja>
  );
}

export default function E05Almacenamiento() {
  const [state, setState] = useNotebookState("inf5-05", INITIAL, validate);
  const result = state.checked ? checkR5(state) : null;
  const cambia = (k: number) =>
    setState((s) => {
      const orden = [...s.orden];
      [orden[k], orden[k + 1]] = [orden[k + 1]!, orden[k]!];
      return { ...s, orden, checked: false };
    });
  return (
    <Leccion
      id="inf5-05"
      title="De los registros al disco"
      level={LEVEL_5}
      dudas={E05_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Rápida o grande, pero no las dos",
          eyebrow: "los niveles de memoria",
          figura: (beat) => <PisosFigure beat={beat} />,
          textos: [
            <p key="a">La memoria principal es rápida, pero cabe poco en ella. El almacenamiento <strong>secundario</strong>, como el disco, es mucho mayor y mucho más lento.</p>,
            <p key="b">La <strong>caché</strong> guarda junto a la CPU una copia de lo que más se está usando de la RAM. Así se espera menos.</p>,
            <p key="c">Los <strong>registros</strong> son los más rápidos y los más pequeños. Hacia abajo, cada nivel es más lento y más grande.</p>,
          ],
        },
        {
          titulo: "Qué se borra al apagar",
          eyebrow: "volátil o permanente",
          figura: (beat) => <VolatilFigure beat={beat} />,
          textos: [
            <p key="a">Registros, caché y RAM necesitan corriente para guardar los datos. Son <strong>volátiles</strong>.</p>,
            <div key="b">
              <p>El almacenamiento secundario conserva los datos sin corriente. Por eso los ficheros se guardan en él.</p>
              <Note>Si se va la luz, se pierde lo que no habías guardado: estaba solo en la RAM.</Note>
            </div>,
          ],
        },
        {
          titulo: "Disco duro, SSD y DVD",
          eyebrow: "cómo guarda los bits cada uno",
          figura: (beat) => <TiposFigure beat={beat} />,
          textos: [
            <p key="a">El <strong>disco duro</strong> (HDD) los guarda por <strong>magnetismo</strong>, en unos platos que giran.</p>,
            <p key="b">El <strong>SSD</strong> usa chips de memoria <strong>flash</strong>, como un USB o una tarjeta SD. Al no tener que mover nada, es más rápido.</p>,
            <p key="c">Los <strong>discos ópticos</strong> se leen con un láser: unas zonas reflejan la luz y otras no.</p>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: cuánto tarda una copia",
        lead: "Se conoce el tamaño de lo que se copia y la velocidad del disco o de la red.",
        caption: "B es byte y b es bit: 1 B = 8 b. Las redes suelen medirse en bits por segundo.",
        steps: [
          { tex: String.raw`v\ \text{en MB/s} = \dfrac{v\ \text{en Mb/s}}{8}`, reason: "Pasamos la velocidad a bytes si viene en bits." },
          { tex: String.raw`t = \dfrac{\text{tamaño}}{v}`, reason: "Dividimos el tamaño entre la velocidad, los dos en la misma unidad." },
          { tex: String.raw`\text{veces} = \dfrac{t_1}{t_2}`, reason: "Para comparar dos aparatos, dividimos sus tiempos." },
        ],
      }}
      reto={{
        titulo: "Reto: de la más rápida a la más lenta",
        lead: "Ordena las cinco memorias, con la más rápida arriba, e indica qué le pasa a cada una al apagar el ordenador.",
        caption: "Pulsa una flecha para intercambiar dos filas, y la ficha de la derecha para cambiarla.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: cinco memorias para ordenar por velocidad" interactive>
            <T x={118} y={22} size={17} bold color={CAL.muted}>arriba, la más rápida</T>
            <T x={378} y={22} size={17} bold color={CAL.muted}>al apagar…</T>
            {state.orden.map((m, k) => (
              <g key={m}>
                <Bloque x={20} y={32 + k * 57} w={196} h={44} n={MEMORIAS_5[m]!} size={20} color={result?.ok ? CAL.ok : CAL.f} />
                <Pulsador x={296} y={36 + k * 57} w={164} h={36} size={19} texto={state.borra[m] ? "se borra" : "se conserva"} ok={result?.ok} label={`${MEMORIAS_5[m]}, al apagar`} onPress={() => setState((s) => ({ ...s, borra: s.borra.map((v, i) => (i === m ? !v : v)), checked: false }))} />
              </g>
            ))}
            {[0, 1, 2, 3].map((k) => (
              <g key={k} {...pulsable(`Intercambiar las filas ${k + 1} y ${k + 2}`, () => cambia(k))}>
                <rect x={234} y={66 + k * 57} width={42} height={34} rx={8} fill={CAL.pTint} stroke={CAL.p} strokeWidth={1.4} />
                <path d={`M 248 ${93 + k * 57} v -20 m -5 6 l 5 -6 l 5 6 M 262 ${73 + k * 57} v 20 m -5 -6 l 5 6 l 5 -6`} fill="none" stroke={CAL.p} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
              </g>
            ))}
          </Hoja>
        ),
      }}
    />
  );
}
