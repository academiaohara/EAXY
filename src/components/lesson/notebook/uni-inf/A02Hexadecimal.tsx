"use client";

import { Formula, M, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL } from "../uni-calc/dibujo";
import { Bits, T, Tabla } from "./dibujo";
import { LEVEL, R2, aBits, cambiarBit, checkR2, divisiones, esBits, hex, valor, type Bit } from "./tema1";
import { A02_DOUBTS } from "./tema1-dudas";

/** Fundamentos de Informática · Tema 1 · 2. Hexadecimal y cambios de base. */

type State = { bits: Bit[]; checked: boolean };
const INITIAL: State = { bits: aBits(0, 12), checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { bits: esBits(s.bits, 12) ? s.bits : INITIAL.bits, checked: s.checked === true };
};

const fila16 = (d: number) => [String(d), hex(d), aBits(d, 4).join("")];

function CifrasFigure({ beat }: { beat: number }) {
  const cols = [{ w: 62, head: "decimal" }, { w: 54, head: "hexa" }, { w: 84, head: "4 bits" }].map((c, j) => ({ ...c, mono: j > 0 }));
  const tono = (_: number, j: number) => (j === 1 ? { fill: CAL.pTint, color: CAL.p } : undefined);
  const tabla = (x: number, desde: number) => (
    <Tabla x={x} y={20} rh={30} cols={cols} filas={Array.from({ length: 8 }, (_, k) => fila16(desde + k))} hasta={beat >= 1 ? 3 : 2} tono={tono} />
  );
  return (
    <Hoja label="Las 16 cifras hexadecimales con su valor decimal y sus cuatro bits">
      {tabla(30, 0)}
      {tabla(250, 8)}
    </Hoja>
  );
}

function GruposFigure({ beat }: { beat: number }) {
  if (beat === 0)
    return (
      <Hoja label="El binario 10001111101100 sin agrupar">
        <Bits x={30} y={120} w={30} h={42} bits={aBits(0x23ec, 14)} />
      </Hoja>
    );
  return (
    <Hoja label="10 0011 1110 1100 agrupado de cuatro en cuatro: 23EC en hexadecimal">
      <Bits x={beat >= 2 ? 18 : 69} y={110} w={25.5} h={42} salto={12} bits={aBits(0x23ec, beat >= 2 ? 16 : 14)} />
      {beat >= 2 &&
        [2, 3, 14, 12].map((d, k) => (
          <T key={k} x={69 + k * 114} y={198} size={28} bold mono color={CAL.p}>{hex(d)}</T>
        ))}
    </Hoja>
  );
}

function DecimalFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="3A2 hexadecimal: 3 por 256, más 10 por 16, más 2 por 1, igual a 930">
      {["3", "A", "2"].map((c, k) => (
        <g key={c}>
          <T x={120 + k * 120} y={62} color={CAL.muted}>{["256", "16", "1"][k]}</T>
          <rect x={90 + k * 120} y={76} width={60} height={60} rx={9} fill={CAL.pTint} stroke={CAL.p} strokeWidth={1.6} />
          <T x={120 + k * 120} y={116} size={30} bold mono color={CAL.p}>{c}</T>
          {beat >= 1 && <T x={120 + k * 120} y={174} size={17}>{["3 · 256", "10 · 16", "2 · 1"][k]}</T>}
        </g>
      ))}
      {beat >= 1 && <T x={240} y={228} size={21} bold color={CAL.f}>768 + 160 + 2 = 930</T>}
      {beat >= 2 && <T x={240} y={276} color={CAL.muted}>al revés: 930 entre 16, y los restos 2, A y 3 hacia arriba</T>}
    </Hoja>
  );
}

const RAZONES = [
  "Dividimos entre 16. El resto 10 es la cifra A, la de la derecha.",
  "Dividimos el cociente. El resto 14 es la cifra E.",
  "El cociente ya es 0: el último resto es la primera cifra.",
];

export default function A02Hexadecimal() {
  const [state, setState] = useNotebookState("inf1-02", INITIAL, validate);
  const result = state.checked ? checkR2(state.bits) : null;
  return (
    <Leccion
      id="inf1-02"
      title="Hexadecimal y cambios de base"
      level={LEVEL}
      dudas={A02_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Dieciséis cifras",
          eyebrow: "de 0 a F",
          figura: (beat) => <CifrasFigure beat={beat} />,
          textos: [
            <p key="a">En base 16 hacen falta 16 cifras: del 0 al 9 y después las letras <strong>A = 10, B = 11, C = 12, D = 13, E = 14, F = 15</strong>.</p>,
            <div key="b">
              <p>Como <M tex="2^4 = 16" />, cada cifra hexadecimal corresponde a <strong>cuatro bits</strong> exactos.</p>
              <Note tone="blue">En Python se escriben con 0x delante: 0xF es 15.</Note>
            </div>,
          ],
        },
        {
          titulo: "Binario y hexadecimal: de cuatro en cuatro",
          eyebrow: "el cambio rápido",
          figura: (beat) => <GruposFigure beat={beat} />,
          textos: [
            <p key="a">Un binario largo se lee mal y se copia peor. Para pasarlo a hexadecimal no hace falta el decimal.</p>,
            <p key="b">Se separan grupos de cuatro bits <strong>empezando por la derecha</strong>.</p>,
            <div key="c">
              <p>Se completa el primer grupo con ceros y se cambia cada grupo por su cifra.</p>
              <Formula tex={String.raw`0010\ 0011\ 1110\ 1100_2 = \text{23EC}_{16}`} />
              <p>Al revés es igual: cada cifra se escribe con sus cuatro bits.</p>
            </div>,
          ],
        },
        {
          titulo: "Hexadecimal y decimal",
          eyebrow: "pesos 1, 16, 256…",
          figura: (beat) => <DecimalFigure beat={beat} />,
          textos: [
            <p key="a">El método es el del binario, con otra base: los pesos son 1, 16, 256, 4096…</p>,
            <p key="b">Cada cifra se multiplica por su peso. Las letras se cambian antes por su valor.</p>,
            <p key="c">De decimal a hexadecimal se divide entre 16 y se leen los restos hacia arriba. Un resto de 10 a 15 se escribe con su letra.</p>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: 2026 en hexadecimal",
        lead: "Divisiones entre 16; cada resto es una cifra.",
        caption: "Se puede comprobar multiplicando cada cifra por su peso.",
        steps: [
          ...divisiones(2026, 16).map((p, k) => ({
            tex: `${p.n} = 16 \\cdot ${p.c} + ${p.r}${p.r > 9 ? ` \\Rightarrow \\text{${hex(p.r)}}` : ""}`,
            reason: RAZONES[k]!,
          })),
          { tex: String.raw`2026 = \text{7EA}_{16}`, reason: "Leemos los restos del último al primero." },
          { tex: String.raw`7 \cdot 256 + 14 \cdot 16 + 10 = 2026`, reason: "Comprobamos con los pesos 256, 16 y 1." },
        ],
      }}
      reto={{
        titulo: "Reto: escribe B6C en binario",
        lead: "Pon los cuatro bits de cada cifra. El orden importa: la primera cifra es el primer grupo.",
        caption: "Dentro de cada grupo, los pesos son 8, 4, 2 y 1. Debajo se lee cuánto suma el grupo.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: doce bits en tres grupos, uno por cifra" interactive>
            {R2.cifras.map((c, k) => (
              <g key={k}>
                <T x={84 + k * 156} y={72} size={30} bold mono color={CAL.p}>{hex(c)}</T>
                <T x={84 + k * 156} y={226} size={15} color={CAL.muted}>{`suma ${valor(state.bits.slice(4 * k, 4 * k + 4))}`}</T>
              </g>
            ))}
            <Bits x={16} y={136} w={34} h={52} salto={20} bits={state.bits} pesos={[8, 4, 2, 1, 8, 4, 2, 1, 8, 4, 2, 1]} color={result?.ok ? CAL.ok : CAL.f} onToggle={(k) => setState((s) => ({ bits: cambiarBit(s.bits, k), checked: false }))} />
          </Hoja>
        ),
      }}
    />
  );
}
