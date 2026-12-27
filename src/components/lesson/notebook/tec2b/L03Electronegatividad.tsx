"use client";

import { Formula, Note } from "../primitives";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Tabla } from "../tec1b/sostenible";
import { Lienzo, T } from "../tec3/hoja";
import { Caption, Press, n } from "../tec3/piezas";
import { ANION, CATION, Capa, Ficha, Leccion2, leerReparto, poner, type Reparto } from "./piezas";

/** Tecnología Industrial II · 01 Estructura de los materiales y ensayos · 3. Electronegatividad. */

export const ELEMENTS = [
  { sym: "O", en: 3.5 },
  { sym: "Al", en: 1.5 },
  { sym: "H", en: 2.1 },
  { sym: "K", en: 0.8 },
  { sym: "Cl", en: 3 },
  { sym: "Cu", en: 1.8 },
] as const;
export const JOBS = ["iónico", "covalente", "metálico"] as const;
const metal = (k: number) => ELEMENTS[k].en < 2;
const names = (ks: readonly number[]) => ks.map((k) => ELEMENTS[k].sym).join(" y ");
const gap = (ks: readonly number[]) => Math.abs(ELEMENTS[ks[0]].en - ELEMENTS[ks[1]].en);

/** Tipo de enlace de una pareja según el lado del 2,0 en que queda cada elemento. */
export const kind = (ks: readonly number[]) => (metal(ks[0]) !== metal(ks[1]) ? 0 : metal(ks[0]) ? 2 : 1);

export function checkPairs(place: readonly number[]) {
  const pairs = JOBS.map((_, s) => place.flatMap((v, k) => (v === s ? [k] : [])));
  if (pairs.some((p) => p.length !== 2)) return { ok: false, message: "Faltan elementos por colocar. Cada enlace necesita dos." };
  const bad = pairs.findIndex((p, s) => kind(p) !== s);
  if (bad >= 0) {
    const why = ["uno cede y el otro acepta, así que forman un enlace iónico", "los dos quieren electrones y los comparten: es covalente", "los dos los ceden con facilidad: es metálico"][kind(pairs[bad])];
    return { ok: false, message: `${names(pairs[bad])} no forman un enlace ${JOBS[bad]}: ${why}.` };
  }
  if (gap(pairs[0]) < 2.6) return { ok: false, message: `${names(pairs[0])} dan un enlace iónico con una diferencia de ${n(gap(pairs[0]))}. Hay una pareja con una diferencia mayor.` };
  return { ok: true, message: "K y O están en los extremos: 3,5 − 0,8 = 2,7. H y Cl comparten electrones, y Al y Cu los ponen en común con toda la red." };
}

const INITIAL: Reparto = { sel: -1, place: [-1, -1, -1, -1, -1, -1], checked: false };

function OctetScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "El neón tiene la capa externa completa" : "Al sodio le sobra un electrón y al cloro le falta uno"}>
      {() =>
        beat === 0 ? (
          <>
            <Capa x={240} y={140} r={84} text="Ne" e={8} fill={TPAL.okSoft} stroke={TPAL.ok} />
            <T x={240} y={270} size={21} bold color={TPAL.ok}>
              ocho electrones: estable
            </T>
          </>
        ) : (
          <>
            <Capa x={124} y={140} r={72} text="Na" e={1} {...CATION} />
            <Capa x={356} y={140} r={72} text="Cl" e={7} {...ANION} />
            <T x={124} y={262} size={21} bold color={CATION.stroke}>
              le sobra 1: cede
            </T>
            <T x={356} y={262} size={21} bold color={ANION.stroke}>
              le falta 1: acepta
            </T>
          </>
        )
      }
    </Lienzo>
  );
}

const SCALE = [["Cs", 0.7], ["Mg", 1.2], ["Al", 1.5], ["H", 2.1], ["C", 2.5], ["Cl", 3], ["O", 3.5], ["F", 4.1]] as const;
function ScaleScene({ beat }: { beat: number }) {
  const x = (v: number) => q(34 + ((v - 0.5) / 3.8) * 416);
  return (
    <Lienzo label={beat === 0 ? "Escala de electronegatividad, del cesio al flúor" : "Por debajo de 2 quedan los metales y por encima los no metales"}>
      {() => (
        <>
          {beat >= 1 && (
            <g pointerEvents="none">
              <rect x={24} y={104} width={x(2) - 24} height={112} fill={CATION.fill} fillOpacity={0.5} />
              <rect x={x(2)} y={104} width={456 - x(2)} height={112} fill={ANION.fill} fillOpacity={0.6} />
              <path d={`M${x(2)},90 V118`} stroke={TPAL.accent} strokeWidth={2.4} strokeDasharray="6 4" />
            </g>
          )}
          <path d="M24,160 H456" stroke={TPAL.ink} strokeWidth={2.4} pointerEvents="none" />
          {SCALE.map(([s, v]) => (
            <g key={s}>
              <circle cx={x(v)} cy={160} r={7} fill={v < 2 ? CATION.stroke : ANION.stroke} pointerEvents="none" />
              <T x={x(v)} y={140} size={21} bold>
                {s}
              </T>
              <T x={x(v)} y={194} size={17} color={TPAL.muted}>
                {n(v)}
              </T>
            </g>
          ))}
          {beat >= 1 && (
            <g>
              <T x={110} y={256} size={20} bold color={CATION.stroke}>
                metales: ceden
              </T>
              <T x={328} y={256} size={20} bold color={ANION.stroke}>
                no metales: aceptan
              </T>
              <T x={x(2)} y={80} size={19} bold color={TPAL.accent}>
                2,0
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function DiffScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Una diferencia grande da un enlace iónico" : "Con diferencias pequeñas el enlace es covalente o metálico"}>
      {() => (
        <>
          <Tabla x={24} y={50} cols={["pareja", "diferencia", "enlace"]} widths={[150, 130, 152]} rowH={54} size={20} hot={beat === 0 ? 0 : undefined} rows={[["K y F", "4,1 − 0,8 = 3,3", "iónico"], ...(beat >= 1 ? [["C y H", "2,5 − 2,1 = 0,4", "covalente"], ["Al y Cu", "1,8 − 1,5 = 0,3", "metálico"]] : [])]} />
        </>
      )}
    </Lienzo>
  );
}

function PairsScene({ state, change }: { state: Reparto; change: (p: Partial<Reparto>) => void }) {
  const { sel, place, checked } = state;
  const ok = checkPairs(place).ok;
  return (
    <Lienzo label={`Elementos colocados: ${place.filter((v) => v >= 0).length} de 6`}>
      {() => (
        <>
          <Caption x={14} y={20} text="Elige un elemento" />
          {ELEMENTS.map((e, k) => (
            <Ficha key={e.sym} x={14 + k * 76} y={28} w={70} h={54} text={e.sym} sub={n(e.en)} name={e.sym} active={sel === k} used={place[k] >= 0} onPress={() => change({ sel: sel === k ? -1 : k })} />
          ))}
          <Caption x={14} y={110} text="Ponlo en un enlace" />
          {JOBS.map((job, s) => {
            const x = 14 + s * 154;
            const inside = place.flatMap((v, k) => (v === s ? [k] : []));
            const good = inside.length === 2 && kind(inside) === s && (s !== 0 || gap(inside) >= 2.6);
            const tone = !checked ? (sel >= 0 ? TPAL.accent : TPAL.steelDark) : good ? TPAL.ok : TPAL.warn;
            return (
              <g key={job}>
                <Press label={`hueco: ${job}`} onPress={() => change(poner(state, s, 2))}>
                  <rect x={x} y={118} width={144} height={132} rx={9} fill={checked ? (good ? TPAL.okSoft : TPAL.warnSoft) : TPAL.panel} stroke={tone} strokeWidth={2} />
                  <T x={x + 72} y={142} size={18} bold>
                    {job}
                  </T>
                  {[0, 1].map((i) => {
                    const k = inside[i];
                    const c = k === undefined ? null : metal(k) ? CATION : ANION;
                    return (
                      <g key={i}>
                        <circle cx={x + 42 + i * 60} cy={184} r={24} fill={c ? c.fill : "#ffffff"} stroke={c ? c.stroke : TPAL.steelDark} strokeWidth={2} strokeDasharray={c ? undefined : "4 4"} />
                        {k !== undefined && (
                          <T x={x + 42 + i * 60} y={191} size={20} bold color={c?.stroke}>
                            {ELEMENTS[k].sym}
                          </T>
                        )}
                      </g>
                    );
                  })}
                </Press>
                {checked && inside.length === 2 && (
                  <T x={x + 72} y={236} size={16} bold color={tone}>
                    {`diferencia: ${n(gap(inside))}`}
                  </T>
                )}
              </g>
            );
          })}
          {checked && <Badge x={240} y={284} text={ok ? "tres enlaces, tres tipos" : "revisa las parejas"} tone={ok ? "ok" : "warn"} />}
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "capa externa",
    title: "Llegar a ocho",
    say: "El helio es la excepción: su única capa se llena con dos.",
    steps: [
      <p key="a">Los <strong>gases nobles</strong> tienen completa la capa externa. Por eso casi no reaccionan.</p>,
      <p key="b">Los demás átomos tienden a esa situación. Unos ceden electrones y quedan como <strong>cationes</strong>. Otros los aceptan y quedan como <strong>aniones</strong>.</p>,
    ],
    scene: (beat) => <OctetScene beat={beat} />,
  },
  {
    eyebrow: "electronegatividad",
    title: "Quién tira más",
    say: "El flúor es el que más tira de los electrones. El cesio, el que menos.",
    doubt: ["¿Hay elementos con dos caras?", "Sí. El carbono, el silicio, el germanio, el fósforo, el arsénico y el antimonio pueden ceder o aceptar electrones según con quién reaccionen."],
    steps: [
      <p key="a">La <strong>electronegatividad</strong> mide la capacidad de un átomo para atraer electrones. La escala llega a 4,1.</p>,
      <p key="b">Por debajo de 2,0 están los <strong>metales</strong>, con pocos electrones externos. Por encima, los <strong>no metales</strong>, con cuatro o más.</p>,
    ],
    scene: (beat) => <ScaleScene beat={beat} />,
  },
  {
    eyebrow: "tipo de enlace",
    title: "La diferencia decide",
    say: "El 2,0 es una frontera orientativa. Hay casos intermedios.",
    steps: [
      <div key="a">
        <p>Con una diferencia grande, un átomo se queda con el electrón del otro.</p>
        <Formula tex={String.raw`\Delta EN = 4{,}1 - 0{,}8 = 3{,}3`} />
      </div>,
      <div key="b">
        <p>Con una diferencia pequeña hay que mirar de qué lado están los dos.</p>
        <Note tone="purple">Dos no metales comparten; dos metales ponen sus electrones en común.</Note>
      </div>,
    ],
    scene: (beat) => <DiffScene beat={beat} />,
  },
];

const RETO: Reto<Reparto> = {
  eyebrow: "seis elementos",
  title: "Empareja sin que sobre ninguno",
  say: "Separa primero los que están por debajo de 2,0 de los que están por encima.",
  pista: "Empieza por el iónico: busca el menos y el más electronegativo de los seis.",
  lead: <>Forma tres parejas, una para cada tipo de enlace. La iónica debe tener la mayor diferencia posible.</>,
  hint: "Pulsa un elemento y después el enlace. El número es su electronegatividad.",
  action: "Formar los enlaces",
  scene: (state, change) => <PairsScene state={state} change={change} />,
};

export default function L03Electronegatividad() {
  return <Leccion2 id="tec2b-03" title="Estructura electrónica y electronegatividad" initial={INITIAL} validate={(raw) => leerReparto(raw, 6, 3)} check={(s) => checkPairs(s.place)} hojas={HOJAS} reto={RETO} />;
}
