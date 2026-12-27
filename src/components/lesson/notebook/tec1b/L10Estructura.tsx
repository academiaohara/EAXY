"use client";

import { Note } from "../primitives";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { Flecha } from "../tec3/electronica";
import { Lienzo, T } from "../tec3/hoja";
import { Caption, Press, SpecRow } from "../tec3/piezas";
import { mark } from "../tec4/fila";
import { Leccion, type Hoja, type Reto } from "./leccion";

/** Tecnología e Ingeniería I · 02 Materiales · 2. Estructura y composición. */

export const ROWS = 6;
export const COLS = 5;
export const MAX_FOREIGN = 3;
/** Planos de deslizamiento libres: un átomo distinto frena el plano de encima y el de debajo de su fila. */
export function freePlanes(cells: readonly number[]) {
  const rows = new Set(cells.map((c) => Math.floor(c / COLS)));
  return Array.from({ length: ROWS - 1 }, (_, p) => p).filter((p) => !rows.has(p) && !rows.has(p + 1));
}

export function checkAlloy(cells: readonly number[]) {
  const free = freePlanes(cells);
  if (cells.length > MAX_FOREIGN) return { ok: false, message: `Has puesto ${cells.length} átomos de cinc y el máximo es 3. Reparte mejor los que tienes.` };
  if (free.length) return { ok: false, message: free.length === 1 ? "Queda un plano libre y la pieza se deforma por ahí." : `Quedan ${free.length} planos libres y la pieza se deforma por ahí.` };
  return { ok: true, message: "Con 3 átomos de cada 30 has frenado los cinco planos. Hace falta más fuerza para deformar la aleación." };
}

type State = { cells: number[]; checked: boolean };
const INITIAL: State = { cells: [], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const cells = Array.isArray(s.cells) ? [...new Set(s.cells)].filter((v) => Number.isInteger(v) && v >= 0 && v < ROWS * COLS) : [];
  return { cells, checked: s.checked === true };
};

const Atom = ({ x, y, r = 15, zinc = false }: { x: number; y: number; r?: number; zinc?: boolean }) => <circle cx={q(x)} cy={q(y)} r={r} fill={zinc ? "#93b4e8" : TPAL.copperLight} stroke={zinc ? TPAL.blueprintDark : TPAL.copperDark} strokeWidth={1.8} />;

function OrderScene({ beat }: { beat: number }) {
  const jitter = [
    [22, 18], [66, 30], [112, 14], [158, 34], [36, 66], [84, 74], [128, 58], [170, 82], [16, 112], [60, 120], [104, 108], [146, 126], [40, 160], [86, 166], [130, 172], [174, 160],
  ];
  return (
    <Lienzo label={beat === 0 ? "Red ordenada de un cristal" : "Red ordenada y estructura amorfa"}>
      {() => (
        <>
          {Array.from({ length: 16 }, (_, k) => (
            <Atom key={k} x={50 + (k % 4) * 44} y={62 + Math.floor(k / 4) * 44} r={17} />
          ))}
          <T x={116} y={250} size={20} bold color={TPAL.copperDark}>
            cristalino
          </T>
          <T x={116} y={276} size={16} color={TPAL.muted}>
            cobre, acero, sal
          </T>
          {beat >= 1 && (
            <g>
              {jitter.map(([x, y], k) => (
                <circle key={k} cx={266 + x} cy={40 + y} r={17} fill="#d6f0e0" stroke={TPAL.ok} strokeWidth={1.8} />
              ))}
              <T x={360} y={250} size={20} bold color={TPAL.ok}>
                amorfo
              </T>
              <T x={360} y={276} size={16} color={TPAL.muted}>
                vidrio, cera
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function SlipScene({ beat }: { beat: number }) {
  const rows = [0, 1, 2, 3];
  return (
    <Lienzo label={beat === 0 ? "Los planos de un metal puro se deslizan" : "Un átomo más grande frena el deslizamiento"}>
      {() => (
        <>
          <T x={122} y={34} size={18} bold color={TPAL.copperDark}>
            metal puro
          </T>
          {rows.flatMap((r) => [0, 1, 2, 3].map((c) => <Atom key={`${r}${c}`} x={46 + c * 40 + (r < 2 ? 22 : 0)} y={76 + r * 42} r={18} />))}
          <path d="M20,139 H226" stroke={TPAL.warn} strokeWidth={2.4} strokeDasharray="7 5" />
          <Flecha x1={70} y1={262} x2={170} y2={262} color={TPAL.warn} width={3} head={7} />
          <T x={122} y={292} size={17} bold color={TPAL.warn}>
            se desliza
          </T>
          {beat >= 1 && (
            <g>
              <T x={364} y={34} size={18} bold color={TPAL.blueprint}>
                aleación
              </T>
              {rows.flatMap((r) => [0, 1, 2, 3].map((c) => <Atom key={`${r}${c}`} x={302 + c * 41} y={76 + r * 42} r={r === 1 && c === 2 ? 23 : 17} zinc={r === 1 && c === 2} />))}
              <T x={364} y={292} size={17} bold color={TPAL.ok}>
                se atasca
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function Grains({ id, x, y, r }: { id: string; x: number; y: number; r: number }) {
  const w = r * Math.sqrt(3);
  const cells: [number, number][] = [];
  for (let j = 0; j * 1.5 * r < 190 + r; j += 1) for (let i = 0; i * w < 180 + w; i += 1) cells.push([x + i * w + (j % 2 ? w / 2 : 0), y + j * 1.5 * r]);
  const tones = [TPAL.steelLight, TPAL.steelMid, "#e2e8f0", "#b6c2d2"];
  return (
    <g>
      <clipPath id={id}>
        <rect x={x} y={y} width={180} height={180} rx={6} />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        {cells.map(([cx, cy], k) => (
          <path key={k} d={`M${[0, 1, 2, 3, 4, 5].map((a) => `${q(cx + r * Math.sin((a * Math.PI) / 3))},${q(cy + r * Math.cos((a * Math.PI) / 3))}`).join("L")}Z`} fill={tones[(k * 7) % 4]} stroke={TPAL.steelStroke} strokeWidth={2} />
        ))}
      </g>
      <rect x={x} y={y} width={180} height={180} rx={6} fill="none" stroke={TPAL.ink} strokeWidth={2} />
    </g>
  );
}

function GrainScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Metal de grano grueso" : "Grano grueso y grano fino del mismo metal"}>
      {(id) => (
        <>
          <Grains id={`${id}-g1`} x={34} y={36} r={48} />
          <T x={124} y={248} size={19} bold>
            enfriado despacio
          </T>
          <T x={124} y={276} size={17} color={TPAL.muted}>
            grano grueso
          </T>
          {beat >= 1 && (
            <g>
              <Grains id={`${id}-g2`} x={266} y={36} r={18} />
              <T x={356} y={248} size={19} bold color={TPAL.ok}>
                enfriado deprisa
              </T>
              <T x={356} y={276} size={17} color={TPAL.ok}>
                más resistente
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function AlloyScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const free = freePlanes(state.cells);
  const { checked } = state;
  const shift = (r: number) => (checked ? free.filter((p) => p >= r).length * 9 : 0);
  const cy = (r: number) => 58 + r * 38;
  const toggle = (c: number) => change({ cells: state.cells.includes(c) ? state.cells.filter((v) => v !== c) : [...state.cells, c] });
  return (
    <Lienzo label={`Red de cobre con ${state.cells.length} átomos de cinc y ${free.length} planos libres`}>
      {() => (
        <>
          <Caption x={12} y={26} text="Pulsa un átomo para cambiarlo" />
          {Array.from({ length: ROWS - 1 }, (_, p) => (
            <path key={p} d={`M12,${cy(p) + 19} H246`} stroke={checked && free.includes(p) ? TPAL.warn : TPAL.panelBorder} strokeWidth={checked && free.includes(p) ? 2.4 : 1.2} strokeDasharray="6 4" />
          ))}
          {Array.from({ length: ROWS * COLS }, (_, c) => {
            const r = Math.floor(c / COLS);
            const zinc = state.cells.includes(c);
            return (
              <Press key={c} label={`fila ${r + 1}, átomo ${(c % COLS) + 1}: ${zinc ? "cinc" : "cobre"}`} pressed={zinc} onPress={() => toggle(c)}>
                <Atom x={34 + (c % COLS) * 40 + shift(r)} y={cy(r)} r={zinc ? 18 : 15} zinc={zinc} />
              </Press>
            );
          })}
          <Atom x={282} y={52} />
          <T x={308} y={57} size={14} bold anchor="start">
            cobre
          </T>
          <Atom x={282} y={92} r={18} zinc />
          <T x={308} y={97} size={14} bold anchor="start">
            cinc
          </T>
          <Caption x={262} y={142} text="Resultado" />
          <SpecRow x={262} y={150} w={206} label="planos frenados: 5" value={checked ? `${5 - free.length}` : "sin probar"} status={mark(checked, free.length === 0)} />
          <SpecRow x={262} y={178} w={206} label="cinc: hasta 3 átomos" value={`${state.cells.length}`} status={mark(checked, state.cells.length <= MAX_FOREIGN)} />
          {checked && <Badge x={365} y={236} text={free.length ? "se deforma" : checkAlloy(state.cells).ok ? "no se deforma" : "sobra cinc"} tone={checkAlloy(state.cells).ok ? "ok" : "warn"} />}
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "estructura",
    title: "Átomos en orden o sin él",
    say: "El vidrio es sólido, pero por dentro está tan desordenado como un líquido.",
    steps: [
      <p key="a">En un material <strong>cristalino</strong> los átomos forman una red que se repite. Funde a una temperatura fija.</p>,
      <p key="b">En uno <strong>amorfo</strong> no hay red. Al calentarlo se ablanda poco a poco.</p>,
    ],
    scene: (beat) => <OrderScene beat={beat} />,
  },
  {
    eyebrow: "aleaciones",
    title: "Un átomo que estorba",
    say: "Doblar un metal es hacer que unas filas de átomos resbalen sobre otras.",
    doubt: ["¿Y el carbono del acero?", "Es tan pequeño que se mete en los huecos de la red, en vez de ocupar el sitio de un átomo. También la deforma y frena el deslizamiento."],
    steps: [
      <p key="a">Un metal puro se deforma cuando un plano de átomos <strong>se desliza</strong> sobre otro.</p>,
      <p key="b">Una <strong>aleación</strong> mezcla el metal con otro elemento. El átomo distinto deforma la red y frena los planos. Por eso el latón es más duro que el cobre.</p>,
    ],
    scene: (beat) => <SlipScene beat={beat} />,
  },
  {
    eyebrow: "microestructura",
    title: "El tamaño del grano",
    say: "Misma composición y distinto enfriamiento: dos materiales con distinta resistencia.",
    steps: [
      <p key="a">Un metal está hecho de <strong>granos</strong>, pequeños cristales unidos entre sí. Si se enfría despacio, crecen mucho.</p>,
      <div key="b">
        <p>Si se enfría deprisa, los granos quedan finos y hay más bordes.</p>
        <Note tone="blue">Cada borde frena el deslizamiento, así que el grano fino resiste más.</Note>
      </div>,
    ],
    scene: (beat) => <GrainScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "de cobre a latón",
  title: "Frena todos los planos",
  say: "Cada átomo de cinc estorba en el plano de encima y en el de debajo.",
  pista: "Hay cinco planos y tres átomos. Si pones dos en filas vecinas, los dos frenan el mismo plano y desperdicias uno.",
  lead: <>Cambia átomos de cobre por cinc para que ningún plano pueda deslizarse. Puedes usar tres como máximo.</>,
  hint: "Es un modelo simplificado en dos dimensiones. Las líneas discontinuas son los planos.",
  action: "Empujar la red",
  scene: (state, change) => <AlloyScene state={state} change={change} />,
};

export default function L10Estructura() {
  return <Leccion id="tec1b-10" title="Estructura de los materiales" initial={INITIAL} validate={validate} check={(s) => checkAlloy(s.cells)} hojas={HOJAS} reto={RETO} />;
}
