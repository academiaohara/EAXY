"use client";

import { Formula, Note } from "../primitives";
import { Badge, ForceArrow, TPAL, q } from "../tec1/dibujo-tec";
import { Pliego, leer } from "../tec1b/automatica";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Barras } from "../tec1b/sostenible";
import { Lienzo, T } from "../tec3/hoja";
import { Caption, n } from "../tec3/piezas";
import { Fila, mark } from "../tec4/fila";
import { EjesPlano, Linea, en, type Plano } from "./aleaciones";
import { Alterna, Conden, Hilos, Nudo } from "./electricas";
import { Contador, Leccion2 } from "./piezas";

/** Tecnología Industrial II · 07 Magnetismo y electricidad. Motores eléctricos · 13. Mejorar el factor de potencia. */

/** Taller de 8 kW y 6 kvar a 230 V; cada condensador de 120 µF da 2 kvar. */
const [P, Q, EACH, V, MAX, GOAL] = [8, 6, 2, 230, 5, 0.99];
export const WAYS = ["serie", "paralelo"] as const;
export type Bank = { count: number; way: number };
export const left = (s: Bank) => Q - EACH * s.count;
const factor = (r: number) => P / Math.hypot(P, r);
export const cos = (s: Bank) => Math.round(factor(left(s)) * 100) / 100;
export const line = (r: number) => Math.round((P * 10000) / (V * factor(r))) / 10;

export function checkBank(s: Bank) {
  const r = left(s);
  if (!s.count) return { ok: false, message: "Sin condensadores, la red sigue dando los 6 kvar: 43,5 A con un factor de 0,8." };
  if (WAYS[s.way] === "serie") return { ok: false, message: "En serie, toda la corriente del taller pasa por los condensadores y a las máquinas no les llegan sus 230 V." };
  if (r > 0) return { ok: false, message: `${s.count === 1 ? "Un condensador da" : `${s.count} condensadores dan`} ${s.count * EACH} kvar. La red aún pone ${r}, y el factor es de ${n(cos(s))}.` };
  if (r < 0) return { ok: false, message: `Te has pasado: sobran ${-r} kvar, que van a la red. El factor baja a ${n(cos(s))} y la corriente vuelve a subir.` };
  return { ok: true, message: "Tres condensadores dan los 6 kvar que piden los motores. La red solo pone la activa: de 43,5 A baja a 34,8 A." };
}

type State = Bank & { checked: boolean };
const INITIAL: State = { count: 1, way: 0, checked: false };
const [CP, CQ, CC] = [TPAL.ok, TPAL.warn, TPAL.accent];

function WhyScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Corriente de un taller antes y después de compensar" : "Condensador en paralelo con el motor"}>
      {() =>
        beat === 0 ? (
          <Barras
            x={132}
            y={74}
            w={230}
            max={43.5}
            h={46}
            gap={88}
            size={22}
            rows={[
              ["factor 0,8", 43.5, "43,5 A", TPAL.warn],
              ["factor 1", 34.8, "34,8 A", TPAL.ok],
            ]}
          />
        ) : (
          <>
            <Hilos d="M70,134 V84 H400 V126 M400,194 V236 H70 V186 M250,84 V116 M250,204 V236" />
            <Alterna x={70} y={160} r={27} />
            <Nudo x={250} y={84} />
            <Nudo x={250} y={236} />
            <Conden x={250} y={160} len={90} deg={90} />
            <circle cx={400} cy={160} r={34} fill="#ffffff" stroke={TPAL.ink} strokeWidth={3} pointerEvents="none" />
            <T x={400} y={170} size={28} bold>
              M
            </T>
            <ForceArrow x1={290} y1={62} x2={362} y2={62} color={CQ} width={4} />
            <ForceArrow x1={362} y1={258} x2={290} y2={258} color={CQ} width={4} />
            <T x={326} y={46} size={21} bold color={CQ}>
              reactiva
            </T>
            <T x={222} y={167} size={21} bold color={CC} anchor="end">
              condensador
            </T>
          </>
        )
      }
    </Lienzo>
  );
}

function CalcScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Triángulo de 8 kilovatios y 6 kilovares" : "El condensador resta reactiva"}>
      {() => (
        <>
          <path d="M90,236 H314" stroke={CP} strokeWidth={5.4} strokeLinecap="round" pointerEvents="none" />
          <path d="M90,236 L314,68" stroke={beat ? TPAL.steelDark : TPAL.blueprint} strokeWidth={beat ? 3 : 5.4} strokeDasharray={beat ? "8 6" : undefined} strokeLinecap="round" pointerEvents="none" />
          <T x={202} y={268} size={22} bold color={CP}>
            8 kW
          </T>
          <T x={186} y={138} size={22} bold color={beat ? TPAL.muted : TPAL.blueprint} anchor="end">
            10 kVA
          </T>
          <ForceArrow x1={314} y1={236} x2={314} y2={68} color={CQ} width={5.4} />
          <T x={beat ? 374 : 330} y={beat ? 60 : 158} size={22} bold color={CQ} anchor={beat ? "end" : "start"}>
            6 kvar
          </T>
          {beat === 1 && (
            <>
              <ForceArrow x1={336} y1={68} x2={336} y2={236} color={CC} width={5.4} />
              <T x={352} y={148} size={21} bold color={CC} anchor="start">
                condensador
              </T>
              <T x={352} y={174} size={21} bold color={CC} anchor="start">
                −6 kvar
              </T>
            </>
          )}
        </>
      )}
    </Lienzo>
  );
}

const G: Plano = { x: 84, y: 250, w: 330, h: 180, x0: 0, x1: 12, y0: 30, y1: 46 };
function LimitScene({ beat }: { beat: number }) {
  const [x, y] = en(G, 6, line(0));
  return (
    <Lienzo label={beat === 0 ? "Compensar hasta 0,95 o hasta 1" : "Corriente según la reactiva que dan los condensadores"}>
      {() =>
        beat === 0 ? (
          <Barras
            x={152}
            y={74}
            w={210}
            max={6}
            h={46}
            gap={88}
            size={22}
            rows={[
              ["hasta 0,95", 3.4, "3,4 kvar", TPAL.ok],
              ["hasta 1", 6, "6 kvar", TPAL.copperMid],
            ]}
          />
        ) : (
          <>
            <EjesPlano abierto p={G} xs={[0, 3, 6, 9, 12]} ys={[30, 35, 40, 45]} xName="condensadores; kvar" yName="corriente; A" size={16} />
            <Linea p={G} pts={Array.from({ length: 61 }, (_, k) => [k / 5, (P * 1000) / (V * factor(Q - k / 5))] as const)} color={TPAL.blueprint} width={4.4} />
            <circle cx={x} cy={y} r={7} fill={TPAL.ok} pointerEvents="none" />
            <T x={x} y={y - 20} size={21} bold color={TPAL.ok}>
              lo justo
            </T>
            <T x={378} y={88} size={21} bold color={TPAL.warn} anchor="end">
              de más
            </T>
          </>
        )
      }
    </Lienzo>
  );
}

function BankScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { count, way, checked } = state;
  const ok = checkBank(state).ok;
  const parallel = WAYS[way] === "paralelo";
  const r = left(state);
  const [x0, y0, k] = [34, 176, 20];
  const xr = x0 + P * k;
  return (
    <Lienzo label={`${count} condensadores en ${WAYS[way]}`}>
      {() => (
        <>
          <Caption x={14} y={20} text="Taller de 8 kW a 230 V" />
          <path d={`M${x0},${y0} H${xr} V${y0 - Q * k} Z`} fill={TPAL.blueprintSoft} stroke={TPAL.steelDark} strokeWidth={2} strokeDasharray="6 5" pointerEvents="none" />
          <path d={`M${x0},${y0} H${xr}`} stroke={CP} strokeWidth={4.6} strokeLinecap="round" pointerEvents="none" />
          <T x={x0 + 90} y={checked && parallel && r < 0 ? y0 - 9 : y0 + 24} size={17} bold color={CP}>
            8 kW
          </T>
          <ForceArrow x1={xr} y1={y0} x2={xr} y2={y0 - Q * k} color={CQ} width={4.4} />
          <T x={xr - 10} y={y0 - 46} size={17} bold color={CQ} anchor="end">
            6 kvar
          </T>
          {Array.from({ length: count }, (_, i) => (
            <ForceArrow key={i} x1={xr + 20} y1={y0 - (Q - i * EACH) * k} x2={xr + 20} y2={y0 - (Q - (i + 1) * EACH) * k + 2} color={CC} width={3.6} />
          ))}
          {checked && parallel && <path d={`M${x0},${y0} L${xr},${q(y0 - r * k)}`} stroke={ok ? TPAL.ok : TPAL.warn} strokeWidth={4} strokeLinecap="round" pointerEvents="none" />}
          <T x={124} y={300} size={18} bold color={checked ? (ok ? TPAL.ok : TPAL.warn) : TPAL.muted}>
            {!checked ? "taller apagado" : !parallel && count ? "las máquinas no arrancan" : `la red da ${n(line(r))} A`}
          </T>
          <Fila y={20} title="Los condensadores, con el taller" name="conexión" options={["en serie", "en paralelo"]} active={way} onPick={(i) => change({ way: i })} />
          <Contador x={256} y={68} title="Condensadores; 2 kvar cada uno" name="condensadores" value={count} max={MAX} onChange={(v) => change({ count: v })} />
          <Caption x={256} y={122} text="Contador del taller" />
          <Pliego
            x={256}
            y={130}
            w={206}
            rows={[
              ["Llegan 230 V", checked ? (parallel || !count ? "sí" : "no") : "sin probar", mark(checked, parallel || !count)],
              ["Factor: 0,99 o más", checked ? (parallel || !count ? n(cos(state)) : "no se mide") : "sin probar", mark(checked, (parallel || !count) && cos(state) >= GOAL)],
            ]}
          />
          {checked && <Badge x={359} y={204} text={ok ? "compensado" : "sin compensar"} tone={ok ? "ok" : "warn"} />}
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "por qué compensar",
    title: "Amperios de más",
    say: "Los motores, los transformadores y los fluorescentes antiguos piden reactiva.",
    steps: [
      <p key="a">Un taller de 8&nbsp;kW con factor 0,8 pide <strong>43,5&nbsp;A</strong>. Con factor 1 bastarían 34,8. Los de más calientan los cables y obligan a ponerlos más gruesos.</p>,
      <p key="b">Un <strong>condensador en paralelo</strong> da la reactiva que pide el motor. Los dos se la pasan, y la red deja de llevarla.</p>,
    ],
    scene: (beat) => <WhyScene beat={beat} />,
  },
  {
    eyebrow: "cálculo",
    title: "Qué condensador hace falta",
    say: "La potencia activa no cambia: las máquinas trabajan igual que antes.",
    steps: [
      <div key="a">
        <p>Primero, la <strong>reactiva</strong> del taller. Con factor 0,8, el seno vale 0,6.</p>
        <Formula tex="Q=S\operatorname{sen}\varphi=10\cdot 0{,}6=6\ \text{kvar}" />
      </div>,
      <div key="b">
        <p>El condensador tiene que dar <strong>lo mismo</strong> en sentido contrario.</p>
        <Formula tex="C=\frac{Q_c}{2\pi f\,V^2}=\frac{6000}{314\cdot 230^2}\approx 361\ \mu\text{F}" />
      </div>,
    ],
    scene: (beat) => <CalcScene beat={beat} />,
  },
  {
    eyebrow: "cuánto compensar",
    title: "Ni poco ni demasiado",
    say: "Si solo se compensa una parte, se restan las tangentes de los dos ángulos.",
    doubt: ["¿Y si las máquinas se apagan?", "Sobrarían condensadores. Por eso las baterías automáticas conectan y desconectan escalones según la carga."],
    steps: [
      <div key="a">
        <p>Muchas veces basta con llegar a <strong>0,95</strong>, con casi la mitad de condensadores.</p>
        <Formula tex="Q_c=P\,(\tan\varphi_1-\tan\varphi_2)" />
      </div>,
      <div key="b">
        <p>Con <strong>demasiados</strong>, la reactiva sobrante vuelve a la red y la corriente sube otra vez.</p>
        <Note tone="purple">Un factor capacitivo es tan malo como uno inductivo.</Note>
      </div>,
    ],
    scene: (beat) => <LimitScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "batería de condensadores",
  title: "Aligera la línea",
  say: "Las flechas moradas bajan lo que la roja sube.",
  pista: "Hay que anular 6 kvar y cada condensador da 2.",
  lead: <>Conecta los condensadores justos para que el factor de potencia del taller llegue a 0,99.</>,
  hint: "El taller pide 8 kW y 6 kvar a 230 V. Cada condensador es de 120 µF y da 2 kvar.",
  action: "Encender el taller",
  scene: (state, change) => <BankScene state={state} change={change} />,
};

export default function L74Condensadores() {
  return <Leccion2 id="tec2b-74" title="Mejorar el factor de potencia" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { count: MAX + 1, way: 2 })} check={checkBank} hojas={HOJAS} reto={RETO} />;
}
