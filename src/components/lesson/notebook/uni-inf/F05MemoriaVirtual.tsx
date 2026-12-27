"use client";

import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Leccion } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { CAL } from "../uni-calc/dibujo";
import { T, pulsable } from "./dibujo";
import { Aparato, Bus, Marco, tinte } from "./hardware";
import { INICIAL_5, LEVEL_6, MARCOS_5, PAGINAS_5, USADAS_5, checkR5, mueve5 } from "./tema6";
import { F05_DOUBTS } from "./tema6-dudas";

/** Fundamentos de Informática · Tema 6 · 5. Memoria virtual y paginación. */

type State = { ram: string[]; checked: boolean };
const INITIAL: State = { ram: [...INICIAL_5], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return Array.isArray(s.ram) && s.ram.length <= MARCOS_5 && new Set(s.ram).size === s.ram.length && s.ram.every((p) => (PAGINAS_5 as readonly string[]).includes(p)) ? { ram: s.ram, checked: s.checked === true } : INITIAL;
};

const COLOR: Record<string, string> = { A: CAL.f, B: CAL.g, C: CAL.p };

/** Una página: casilla con el nombre del programa y su número. Discontinua si no está ahí. */
function Pagina({ x, y, p, w = 58, h = 40, hueco = false, size = 20 }: { x: number; y: number; p: string; w?: number; h?: number; hueco?: boolean; size?: number }) {
  const c = COLOR[p[0]!]!;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={5} fill={hueco ? "#fff" : tinte(c)} stroke={hueco ? "#94a3b8" : c} strokeWidth={1.5} strokeDasharray={hueco ? "5 4" : undefined} />
      <T x={x + w / 2} y={y + h / 2 + size * 0.34} size={size} bold={!hueco} color={hueco ? CAL.muted : c}>{p}</T>
    </g>
  );
}

/** Estrella de cinco puntas: página que se va a usar. */
const ESTRELLA = Array.from({ length: 10 }, (_, k) => {
  const a = -Math.PI / 2 + (k * Math.PI) / 5;
  const r = k % 2 === 0 ? 9 : 4;
  return `${Math.round(r * Math.cos(a) * 100) / 100},${Math.round(r * Math.sin(a) * 100) / 100}`;
}).join(" ");
const Estrella = ({ x, y, color = CAL.bad }: { x: number; y: number; color?: string }) => <polygon points={ESTRELLA} transform={`translate(${x} ${y})`} fill={color} />;

function PaginasFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Un programa dividido en páginas; en la RAM solo están las que se usan">
      <Marco x={14} y={14} w={176} h={292} n="programa A" color={CAL.f} size={20}>
        {beat === 0 ? (
          <>
            <rect x={56} y={52} width={92} height={214} rx={6} fill={CAL.fTint} stroke={CAL.f} strokeWidth={1.6} />
            <T x={102} y={166} size={20} bold color={CAL.f}>entero</T>
          </>
        ) : (
          [0, 1, 2, 3, 4].map((k) => <Pagina key={k} x={56} y={50 + k * 44} w={92} h={38} p={`A${k}`} />)
        )}
        <T x={102} y={293} size={18} color={CAL.muted}>{beat === 0 ? "ocupa mucho" : "en páginas iguales"}</T>
      </Marco>
      <Marco x={282} y={14} w={184} h={292} n="RAM" color={CAL.ok} size={20}>
        {[0, 1, 2, 3].map((k) => <rect key={k} x={318} y={56 + k * 52} width={112} height={46} rx={5} fill="#fff" stroke="#cbd5e1" strokeWidth={1.4} />)}
        {beat >= 1 && (
          <>
            <Pagina x={318} y={56} w={112} h={46} p="A1" />
            <Pagina x={318} y={160} w={112} h={46} p="A2" />
          </>
        )}
        <T x={374} y={293} size={18} color={CAL.muted}>{beat === 0 ? "poco sitio" : "las que se usan"}</T>
      </Marco>
      {beat >= 1 && (
        <>
          <Bus x1={198} y1={138} x2={274} y2={138} g={14} color={CAL.f} />
          <T x={236} y={114} size={18} bold color={CAL.f}>cargar</T>
        </>
      )}
    </Hoja>
  );
}

function VirtualFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="La memoria virtual junta la RAM con una parte del disco">
      {beat >= 1 && (
        <>
          <rect x={8} y={8} width={464} height={304} rx={14} fill={CAL.pTint} stroke={CAL.p} strokeWidth={2} strokeDasharray="8 6" />
          <T x={240} y={38} size={23} bold color={CAL.p}>memoria virtual</T>
        </>
      )}
      <Marco x={26} y={52} w={188} h={246} n="RAM" color={CAL.ok} size={20}>
        {["A1", "A2", "B0", "C2"].map((p, k) => <Pagina key={p} x={70} y={84 + k * 44} w={100} h={38} p={p} />)}
        <T x={120} y={285} size={18} color={CAL.muted}>lo que se usa ya</T>
      </Marco>
      <Marco x={266} y={52} w={188} h={246} n="disco" color={CAL.axis} size={20}>
        {["A0", "A3", "B1", "B2", "C0", "C1"].map((p, k) => <Pagina key={p} x={290 + (k % 2) * 74} y={84 + Math.floor(k / 2) * 44} w={66} h={38} p={p} />)}
        <Aparato t="hdd" x={360} y={241} s={0.9} />
        <T x={360} y={285} size={18} color={CAL.muted}>el resto</T>
      </Marco>
      <Bus x1={218} y1={160} x2={262} y2={160} g={11} color={CAL.p} doble />
    </Hoja>
  );
}

function CambioFigure({ beat }: { beat: number }) {
  return (
    <Hoja label="Intercambio de páginas: sale una que no se usa y entra la que hace falta">
      <Marco x={20} y={16} w={160} h={210} n="RAM" color={CAL.ok} size={20}>
        {["A1", "A2", beat >= 1 ? "A3" : "B0", "C2"].map((p, k) => <Pagina key={k} x={52} y={48 + k * 43} w={96} h={37} p={p} />)}
      </Marco>
      <Marco x={300} y={16} w={160} h={210} n="disco" color={CAL.axis} size={20}>
        <Pagina x={332} y={62} w={96} h={44} p={beat >= 1 ? "B0" : "A3"} />
        <Aparato t="hdd" x={380} y={168} s={1.4} />
      </Marco>
      {beat === 0 ? (
        <>
          <T x={240} y={92} size={19} bold color={CAL.f}>hace falta</T>
          <T x={240} y={120} size={24} bold color={CAL.f}>A3</T>
        </>
      ) : (
        <>
          <T x={240} y={72} size={19} bold color={CAL.g}>sale B0</T>
          <Bus x1={190} y1={92} x2={290} y2={92} g={12} color={CAL.g} />
          <T x={240} y={138} size={19} bold color={CAL.f}>entra A3</T>
          <Bus x1={290} y1={158} x2={190} y2={158} g={12} color={CAL.f} />
        </>
      )}
      <T x={240} y={262} size={21} bold color={CAL.bad}>el disco es mucho más lento</T>
      {beat >= 1 && <T x={240} y={292} size={19} color={CAL.muted}>muchos cambios: el ordenador va a tirones</T>}
    </Hoja>
  );
}

export default function F05MemoriaVirtual() {
  const [state, setState] = useNotebookState("inf6-05", INITIAL, validate);
  const result = state.checked ? checkR5(state.ram) : null;
  const usada = (p: string) => (USADAS_5 as readonly string[]).includes(p);
  const pulsa = (p: string) => setState((s) => ({ ram: mueve5(s.ram, p), checked: false }));
  return (
    <Leccion
      id="inf6-05"
      title="Memoria virtual y paginación"
      level={LEVEL_6}
      dudas={F05_DOUBTS}
      onReset={() => setState(INITIAL)}
      teoria={[
        {
          titulo: "Un programa no necesita estar entero",
          eyebrow: "paginación",
          figura: (beat) => <PaginasFigure beat={beat} />,
          textos: [
            <p key="a">Para ejecutarse, un proceso tiene que estar en la memoria principal. Pero la RAM es limitada, y varios programas abiertos no caben enteros.</p>,
            <p key="b">El S.O. divide cada programa en trozos iguales, las <strong>páginas</strong>, y carga solo las que se van a usar.</p>,
          ],
        },
        {
          titulo: "El disco ayuda a la RAM",
          eyebrow: "memoria virtual",
          figura: (beat) => <VirtualFigure beat={beat} />,
          textos: [
            <p key="a">Las páginas que no se están usando esperan en el disco.</p>,
            <p key="b">La <strong>memoria virtual</strong> extiende la memoria principal con espacio del almacenamiento secundario. Así caben más procesos que en la RAM sola.</p>,
          ],
        },
        {
          titulo: "Traer una página del disco",
          eyebrow: "el precio que se paga",
          figura: (beat) => <CambioFigure beat={beat} />,
          textos: [
            <p key="a">Si el proceso necesita una página que está en el disco, tiene que esperar a que el S.O. la traiga.</p>,
            <div key="b">
              <p>Si la RAM está llena, antes sale otra página. El programa funciona, pero más despacio.</p>
              <Note>Llenar la RAM no impide abrir más programas: hace que todo vaya más lento.</Note>
            </div>,
          ],
        },
      ]}
      calculo={{
        titulo: "Cómo se calcula: páginas en la RAM y en el disco",
        lead: "Se conoce lo que ocupan los programas, el tamaño de una página y la RAM que queda libre.",
        caption: "Todos los tamaños, en la misma unidad. 1 MB = 1024 KB.",
        steps: [
          { tex: String.raw`n = \dfrac{\text{tamaño del programa}}{\text{tamaño de página}}`, reason: "Calculamos las páginas de cada programa. Si no sale exacto, la última va a medias y cuenta entera." },
          { tex: String.raw`m = \dfrac{\text{RAM libre}}{\text{tamaño de página}}`, reason: "Calculamos cuántas caben en la RAM, y ahora redondeamos hacia abajo." },
          { tex: String.raw`\text{en el disco} = n_{\text{total}} - m`, reason: "Sumamos las páginas de todos los programas. Las que no caben esperan en el disco." },
        ],
      }}
      reto={{
        titulo: "Reto: qué páginas dejas en la RAM",
        lead: "Hay tres programas y en la RAM caben cuatro páginas. Ahora mismo se van a usar las que llevan una estrella.",
        caption: "Pulsa una página del disco para traerla a la RAM. Si no queda sitio, pulsa antes una de la RAM para devolverla.",
        result,
        onCheck: () => setState((s) => ({ ...s, checked: true })),
        figura: (
          <Hoja label="Reto: diez páginas en el disco y cuatro huecos en la RAM" interactive>
            <Marco x={12} y={8} w={456} h={112} n={`RAM; caben ${MARCOS_5}`} color={result?.ok ? CAL.ok : CAL.axis} size={19}>
              {Array.from({ length: MARCOS_5 }, (_, k) => {
                const p = state.ram[k];
                const x = 36 + k * 106;
                return p ? (
                  <g key={k} {...pulsable(`${p}, en la RAM`, () => pulsa(p))}>
                    <Pagina x={x} y={44} w={90} h={60} p={p} size={25} />
                    {usada(p) && <Estrella x={x + 75} y={59} />}
                  </g>
                ) : (
                  <rect key={k} x={x} y={44} width={90} height={60} rx={6} fill="#fff" stroke="#94a3b8" strokeWidth={1.4} strokeDasharray="6 5" />
                );
              })}
            </Marco>
            <Marco x={12} y={132} w={456} h={180} n="disco" color={CAL.axis} size={19}>
              {PAGINAS_5.map((p) => {
                const x = 104 + Number(p[1]) * 88;
                const y = 164 + "ABC".indexOf(p[0]!) * 48;
                const dentro = state.ram.includes(p);
                return (
                  <g key={p} {...(dentro ? {} : pulsable(`${p}, en el disco`, () => pulsa(p)))}>
                    <Pagina x={x} y={y} w={78} h={40} p={p} hueco={dentro} />
                    {usada(p) && <Estrella x={x + 65} y={y + 13} color={dentro ? "#cbd5e1" : CAL.bad} />}
                  </g>
                );
              })}
              {["A", "B", "C"].map((n, k) => <T key={n} x={60} y={192 + k * 48} size={23} bold color={COLOR[n]}>{n}</T>)}
            </Marco>
          </Hoja>
        ),
      }}
    />
  );
}
