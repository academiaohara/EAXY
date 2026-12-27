"use client";

import { Formula, Note } from "../primitives";
import { Badge, ForceArrow, TPAL, q } from "../tec1/dibujo-tec";
import { Lienzo, T } from "../tec3/hoja";
import { Caption, Press, SpecRow, n } from "../tec3/piezas";
import { mark } from "../tec4/fila";
import { Leccion, type Hoja, type Reto } from "./leccion";

/** Tecnología e Ingeniería I · 02 Materiales · 8. Cerámicos, pétreos y compuestos. */

export const PLIES = 6;
export const MIN_LONG = 75;
export const MIN_WIDE = 40;
/** Capa de carbono y epoxi con un 50 % de fibra (GPa): a lo largo de la fibra y de través. */
export const E_ALONG = 0.5 * 230 + 0.5 * 3;
export const E_ACROSS = 1 / (0.5 / 230 + 0.5 / 3);
/** Rigidez media del laminado; `true` es una capa cruzada. */
export function stiffness(cross: readonly boolean[]) {
  const k = cross.filter(Boolean).length / cross.length;
  return { long: (1 - k) * E_ALONG + k * E_ACROSS, wide: k * E_ALONG + (1 - k) * E_ACROSS };
}
export const symmetric = (cross: readonly boolean[]) => cross.every((v, i) => v === cross[cross.length - 1 - i]);

export function checkLaminate(cross: readonly boolean[]) {
  const s = stiffness(cross);
  if (s.wide < MIN_WIDE) return { ok: false, message: `A lo ancho solo llega a ${n(s.wide, 0)} GPa. En esa dirección trabaja casi solo la resina: cruza más capas.` };
  if (s.long < MIN_LONG) return { ok: false, message: `A lo largo se queda en ${n(s.long, 0)} GPa. Has cruzado demasiadas capas.` };
  if (!symmetric(cross)) return { ok: false, message: "Las rigideces cumplen, pero la placa sale del horno alabeada. Las capas de arriba tiran distinto que las de abajo." };
  return { ok: true, message: `${n(s.long, 0)} GPa a lo largo, ${n(s.wide, 0)} GPa a lo ancho y la placa sale plana. Has puesto la fibra donde hace falta.` };
}

type State = { cross: boolean[]; checked: boolean };
const INITIAL: State = { cross: Array(PLIES).fill(false), checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { cross: INITIAL.cross.map((_, k) => Array.isArray(s.cross) && s.cross[k] === true), checked: s.checked === true };
};

function BeamScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Una viga de hormigón se agrieta por debajo" : "Con barras de acero abajo, la viga aguanta"}>
      {() => (
        <>
          <ForceArrow x1={210} y1={16} x2={210} y2={50} color={TPAL.warn} width={4} />
          <path d="M40,54 H380 V104 H216 L210,70 L204,104 H40 Z" fill={TPAL.stoneMid} stroke={TPAL.stoneStroke} strokeWidth={2.2} strokeLinejoin="round" />
          <path d="M58,104 l-12,22 h24 Z M362,104 l-12,22 h24 Z" fill={TPAL.steelDark} stroke={TPAL.steelStroke} strokeWidth={2} />
          <T x={210} y={134} size={18} bold color={TPAL.warn}>
            abajo se estira y se abre
          </T>
          {beat >= 1 && (
            <g>
              <ForceArrow x1={210} y1={160} x2={210} y2={194} color={TPAL.warn} width={4} />
              <rect x={40} y={198} width={340} height={50} fill={TPAL.stoneMid} stroke={TPAL.stoneStroke} strokeWidth={2.2} />
              <path d="M48,238 H372" stroke={TPAL.blueprint} strokeWidth={6} strokeLinecap="round" />
              <path d="M58,248 l-12,22 h24 Z M362,248 l-12,22 h24 Z" fill={TPAL.steelDark} stroke={TPAL.steelStroke} strokeWidth={2} />
              <T x={210} y={292} size={18} bold color={TPAL.blueprint}>
                el acero se lleva la tracción
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function MixScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Fibras de carbono dentro de una resina" : "Mitad fibra y mitad resina: 116,5 gigapascales"}>
      {() => (
        <>
          <rect x={40} y={40} width={250} height={136} rx={4} fill={TPAL.copperLight} stroke={TPAL.copperDark} strokeWidth={2.2} />
          {[0, 1, 2, 3, 4].map((k) => (
            <rect key={k} x={40} y={50 + k * 25} width={250} height={13} fill="#334155" />
          ))}
          <T x={312} y={82} size={19} bold anchor="start" color="#334155">
            fibra: refuerzo
          </T>
          <T x={312} y={134} size={19} bold anchor="start" color={TPAL.copperDark}>
            resina: matriz
          </T>
          {beat >= 1 && (
            <g>
              {(
                [
                  ["resina", 3, TPAL.copperMid],
                  ["mezcla", 116.5, TPAL.accent],
                  ["fibra", 230, "#334155"],
                ] as const
              ).map(([name, v, color], k) => (
                <g key={name}>
                  <T x={104} y={219 + k * 34} size={17} bold anchor="end">
                    {name}
                  </T>
                  <rect x={114} y={204 + k * 34} width={q(v * 1.05)} height={20} fill={color} />
                  <T x={124 + v * 1.05} y={220 + k * 34} size={17} bold anchor="start" color={color}>
                    {`${n(v)} GPa`}
                  </T>
                </g>
              ))}
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function Sheet({ x, y, cross }: { x: number; y: number; cross: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width={150} height={96} fill={TPAL.copperLight} stroke={TPAL.copperDark} strokeWidth={2} />
      <path d={cross ? Array.from({ length: 9 }, (_, k) => `M${x + 11 + k * 16},${y + 3} v90`).join(" ") : Array.from({ length: 6 }, (_, k) => `M${x + 3},${y + 10 + k * 15} h144`).join(" ")} stroke="#334155" strokeWidth={5} />
    </g>
  );
}

function DirectionScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "La misma capa, cargada a lo largo y de través" : "Dos capas cruzadas reparten la rigidez"}>
      {() => (
        <>
          <Sheet x={50} y={34} cross={false} />
          <ForceArrow x1={206} y1={82} x2={240} y2={82} color={TPAL.ok} width={4} />
          <T x={125} y={160} size={20} bold color={TPAL.ok}>
            116,5 GPa
          </T>
          <Sheet x={272} y={34} cross />
          <ForceArrow x1={428} y1={82} x2={462} y2={82} color={TPAL.warn} width={4} />
          <T x={347} y={160} size={20} bold color={TPAL.warn}>
            6 GPa
          </T>
          {beat >= 1 && (
            <g>
              <Sheet x={70} y={192} cross={false} />
              <g opacity={0.72}>
                <Sheet x={90} y={206} cross />
              </g>
              <T x={272} y={240} size={20} bold anchor="start" color={TPAL.accent}>
                61 GPa a lo largo
              </T>
              <T x={272} y={272} size={20} bold anchor="start" color={TPAL.accent}>
                61 GPa a lo ancho
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function PlyScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { cross, checked } = state;
  const s = stiffness(cross);
  const flat = symmetric(cross);
  const ok = checked && checkLaminate(cross).ok;
  return (
    <Lienzo label={`Laminado de seis capas: ${cross.map((c) => (c ? "cruzada" : "a lo largo")).join(", ")}`}>
      {() => (
        <>
          <Caption x={12} y={26} text="Pulsa una capa para girarla" />
          {cross.map((c, k) => {
            const y = 38 + k * 31;
            return (
              <Press key={k} label={`capa ${k + 1}: ${c ? "cruzada" : "a lo largo"}`} pressed={c} onPress={() => change({ cross: cross.map((v, i) => (i === k ? !v : v)) })}>
                <rect x={14} y={y} width={140} height={25} rx={3} fill={TPAL.copperLight} stroke={c ? TPAL.accent : TPAL.copperDark} strokeWidth={c ? 2.2 : 1.4} />
                {c ? Array.from({ length: 11 }, (_, i) => <circle key={i} cx={24 + i * 12} cy={y + 12.5} r={4} fill="#334155" />) : <path d={`M17,${y + 7} h134 M17,${y + 18} h134`} stroke="#334155" strokeWidth={4.5} />}
                <T x={164} y={y + 17} size={12.5} bold anchor="start" color={c ? TPAL.accent : TPAL.ink}>
                  {c ? "a lo ancho" : "a lo largo"}
                </T>
              </Press>
            );
          })}
          <Caption x={12} y={246} text="Al salir del horno" />
          {checked ? <path d={flat ? "M24,268 H220" : "M24,282 Q122,240 220,282"} fill="none" stroke="#334155" strokeWidth={8} /> : <path d="M24,268 H220" stroke={TPAL.steelMid} strokeWidth={8} strokeDasharray="12 8" />}
          {checked && <Badge x={122} y={302} text={ok ? "placa aprobada" : flat ? "falta rigidez" : "alabeada"} tone={ok ? "ok" : "warn"} />}
          <Caption x={256} y={56} text="Ensayo de la placa" />
          <SpecRow x={256} y={64} w={206} label="a lo largo: 75 GPa" value={checked ? n(s.long, 0) : "sin medir"} status={mark(checked, s.long >= MIN_LONG)} />
          <SpecRow x={256} y={92} w={206} label="a lo ancho: 40 GPa" value={checked ? n(s.wide, 0) : "sin medir"} status={mark(checked, s.wide >= MIN_WIDE)} />
          <SpecRow x={256} y={120} w={206} label="sale plana" value={checked ? (flat ? "sí" : "no") : "sin medir"} status={mark(checked, flat)} />
          <T x={256} y={184} size={13.5} bold anchor="start" color="#334155">
            En la dirección de la fibra: 116,5
          </T>
          <T x={256} y={206} size={13.5} bold anchor="start" color={TPAL.copperDark}>
            De través: 6
          </T>
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "cerámicos y pétreos",
    title: "Aprietan bien y tiran mal",
    say: "Un arco de piedra dura siglos porque todas sus piedras están comprimidas.",
    doubt: ["¿Qué diferencia un cerámico de un pétreo?", "El pétreo se extrae ya formado de la roca, como el granito. El cerámico se fabrica: se moldea arcilla u otros polvos y se cuecen."],
    steps: [
      <p key="a">Los cerámicos, las piedras y el hormigón resisten mucho a <strong>compresión</strong>. A <strong>tracción</strong>, cualquier grieta crece y los rompe.</p>,
      <p key="b">El hormigón armado lleva barras de acero en la zona que se estira. Es un <strong>material compuesto</strong>.</p>,
    ],
    scene: (beat) => <BeamScene beat={beat} />,
  },
  {
    eyebrow: "compuestos",
    title: "La regla de mezclas",
    say: "La rigidez a lo largo de la fibra es la media, según cuánto hay de cada material.",
    steps: [
      <p key="a">La <strong>fibra</strong> aporta la rigidez. La <strong>matriz</strong> la mantiene en su sitio y reparte la carga.</p>,
      <div key="b">
        <p>Con la mitad del volumen de fibra de carbono y la otra mitad de resina:</p>
        <Formula tex={String.raw`E = 0{,}5 \cdot 230 + 0{,}5 \cdot 3 = 116{,}5\ \text{GPa}`} />
      </div>,
    ],
    scene: (beat) => <MixScene beat={beat} />,
  },
  {
    eyebrow: "dirección",
    title: "Depende de hacia dónde tires",
    say: "Es como la madera: aguanta mucho más en la dirección de la veta.",
    steps: [
      <p key="a">De través, la resina se estira y la fibra apenas ayuda. Un material así es <strong>anisótropo</strong>.</p>,
      <div key="b">
        <p>Por eso se pegan capas en distintas direcciones. Con la mitad cruzadas, la rigidez es la media.</p>
        <Formula tex={String.raw`\frac{116{,}5 + 6}{2} \approx 61\ \text{GPa}`} />
        <Note tone="blue">Las capas se colocan en espejo respecto al centro. Si no, la placa se alabea al enfriarse.</Note>
      </div>,
    ],
    scene: (beat) => <DirectionScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "placa de carbono",
  title: "Orienta las capas",
  say: "Cada capa que cruzas le quita rigidez al largo y se la da al ancho.",
  pista: "Calcula cuántas capas cruzadas hacen falta y luego colócalas en espejo: la 1 con la 6, la 2 con la 5 y la 3 con la 4.",
  lead: <>Una placa de seis capas necesita 75&nbsp;GPa a lo largo y 40&nbsp;GPa a lo ancho. Además, tiene que salir plana del horno.</>,
  hint: "La rigidez de la placa es la media de las seis capas.",
  action: "Curar y ensayar",
  scene: (state, change) => <PlyScene state={state} change={change} />,
};

export default function L16Compuestos() {
  return <Leccion id="tec1b-16" title="Cerámicos y compuestos" initial={INITIAL} validate={validate} check={(s) => checkLaminate(s.cross)} hojas={HOJAS} reto={RETO} />;
}
