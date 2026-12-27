"use client";

import { Formula, Note } from "../primitives";
import { ForceArrow, TPAL, q } from "../tec1/dibujo-tec";
import { leer } from "../tec1b/automatica";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Barras, Mandos, Tabla } from "../tec1b/sostenible";
import { Lienzo, T, Turn } from "../tec3/hoja";
import { Caption, n } from "../tec3/piezas";
import { mark } from "../tec4/fila";
import { EjesPlano, Linea, en, type Plano } from "./aleaciones";
import { Bornes, Devanado, Hilos, Inducido, Nudo, Resis } from "./electricas";
import { Leccion2 } from "./piezas";

/** Tecnología Industrial II · 07 Magnetismo y electricidad. Motores eléctricos · 9. Arranque, regulación, inversión y frenado (CC). */

export const STEPS = [0, 1.5, 3] as const;
/** Fuerza contraelectromotriz parado, a medio giro y a giro normal. */
const BACK = [0, 115, 230] as const;
const WHEN = ["Parado", "A medio giro", "A giro normal"] as const;
const [U, R, LOW, HIGH] = [250, 0.5, 40, 80];
export type Starter = { s1: number; s2: number; s3: number };
const KEYS = ["s1", "s2", "s3"] as const;
/** Corriente del inducido en el momento `i` con la resistencia de arranque `k`. */
export const surge = (i: number, k: number) => Math.round((U - BACK[i]) / (R + STEPS[k]));

export function checkStarter(s: Starter) {
  const v = KEYS.map((k) => s[k]);
  const amps = v.map((k, i) => surge(i, k));
  const over = amps.findIndex((a) => a > HIGH);
  if (over >= 0) return { ok: false, message: `${WHEN[over]}, con ${n(STEPS[v[over]])} Ω pasan ${amps[over]} A. El límite son ${HIGH} A: falta resistencia.` };
  const low = amps.findIndex((a) => a < LOW);
  if (low >= 0) return { ok: false, message: `${WHEN[low]}, con ${n(STEPS[v[low]])} Ω solo pasan ${amps[low]} A. No hay par para mover la carga: sobra resistencia.` };
  return { ok: true, message: `Pasan ${amps[0]}, ${amps[1]} y ${amps[2]} A. A medida que el motor gira, E′ hace el trabajo del reóstato y este se retira.` };
}

type State = Starter & { checked: boolean };
const INITIAL: State = { s1: 1, s2: 1, s3: 1, checked: false };

function StartScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Corriente en marcha y al conectar de golpe" : "Reóstato de arranque en serie con el inducido"}>
      {() =>
        beat === 0 ? (
          <Barras
            x={132}
            y={74}
            w={240}
            max={500}
            h={46}
            gap={88}
            size={22}
            rows={[
              ["en marcha", 40, "40 A", TPAL.ok],
              ["parado", 500, "500 A", TPAL.warn],
            ]}
          />
        ) : (
          <>
            <Hilos d="M110,84 H160 M250,84 H360 V240 H110" />
            <Resis x={205} y={84} len={92} color={TPAL.accent} />
            <ForceArrow x1={180} y1={114} x2={232} y2={56} color={TPAL.accent} width={3} />
            <Inducido x={360} y={162} />
            <Bornes x={110} y1={84} y2={240} text="250 V" />
            <T x={196} y={46} size={21} bold color={TPAL.accent} anchor="end">
              reóstato
            </T>
            <T x={320} y={169} size={21} bold anchor="end">
              0,5 Ω
            </T>
            <ForceArrow x1={284} y1={66} x2={344} y2={66} color={TPAL.copperMid} width={4} />
            <T x={314} y={50} size={21} bold color={TPAL.copperDark}>
              80 A
            </T>
          </>
        )
      }
    </Lienzo>
  );
}

const G: Plano = { x: 84, y: 250, w: 330, h: 180, x0: 0, x1: 260, y0: 0, y1: 1800 };
const H: Plano = { x: 84, y: 250, w: 330, h: 180, x0: 40, x1: 110, y0: 0, y1: 3000 };
function SpeedScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "El giro sube con la tensión del inducido" : "El giro sube al reducir el flujo"}>
      {() =>
        beat === 0 ? (
          <>
            <EjesPlano abierto p={G} xs={[100, 200]} ys={[500, 1000, 1500]} xName="tensión; V" yName="giro; rpm" size={16} />
            <Linea p={G} pts={[[20, 0], [250, 1500]]} color={TPAL.blueprint} width={4.4} />
            <T x={244} y={222} size={21} bold color={TPAL.blueprint} anchor="start">
              con 40 A de carga
            </T>
          </>
        ) : (
          <>
            <EjesPlano abierto p={H} xs={[50, 75, 100]} ys={[1000, 2000, 3000]} xName="flujo; %" yName="giro; rpm" size={16} />
            <Linea p={H} pts={Array.from({ length: 41 }, (_, k) => [50 + k * 1.4, 150000 / (50 + k * 1.4)] as const)} color={TPAL.warn} width={4.4} />
            {([[100, 1500], [75, 2000]] as const).map(([a, b]) => {
              const [x, y] = en(H, a, b);
              return (
                <g key={a}>
                  <circle cx={x} cy={y} r={7} fill={TPAL.accent} pointerEvents="none" />
                  <T x={x + 6} y={y - 16} size={20} bold color={TPAL.accent} anchor="start">
                    {`${b} rpm`}
                  </T>
                </g>
              );
            })}
          </>
        )
      }
    </Lienzo>
  );
}

function ReverseScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Al invertir el inducido, el motor gira al revés" : "Frenado reostático y regenerativo"}>
      {() =>
        beat === 0 ? (
          [0, 1].map((k) => {
            const x = 66 + k * 224;
            return (
              <g key={k}>
                <Hilos d={`M${x},84 H${x + 126} V126 M${x + 126},194 V236 H${x} M${x + 52},84 V236`} />
                <Nudo x={x + 52} y={84} />
                <Nudo x={x + 52} y={236} />
                <Inducido x={x + 52} y={160} r={24} />
                <Devanado x={x + 126} y={160} len={70} deg={90} />
                <ForceArrow x1={x + 14} y1={k ? 186 : 134} x2={x + 14} y2={k ? 134 : 186} color={k ? TPAL.warn : TPAL.blueprint} width={4.6} />
                <Turn cx={x + 52} cy={160} r={38} from={k ? -30 : -150} to={k ? -150 : -30} width={3.4} color={k ? TPAL.warn : TPAL.blueprint} />
                <T x={x + 63} y={50} size={21} bold color={k ? TPAL.warn : TPAL.blueprint}>
                  {k ? "inducido al revés" : "normal"}
                </T>
              </g>
            );
          })
        ) : (
          <Tabla
            x={30}
            y={76}
            cols={["frenado", "la energía", "ejemplo"]}
            widths={[122, 194, 104]}
            rowH={56}
            size={21}
            rows={[
              ["reostático", "calienta resistencias", "grúa"],
              ["regenerativo", "vuelve a la red", "tren"],
            ]}
          />
        )
      }
    </Lienzo>
  );
}

function StarterScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { checked } = state;
  const ok = checkStarter(state).ok;
  const v = KEYS.map((k) => state[k]);
  const amps = v.map((k, i) => surge(i, k));
  const [base, k] = [240, 1.25];
  return (
    <Lienzo label={`Reóstato: ${v.map((x) => n(STEPS[x])).join(", ")} ohmios`}>
      {() => (
        <>
          <Caption x={14} y={20} text="Corriente en cada momento" />
          <rect x={24} y={base - HIGH * k} width={208} height={(HIGH - LOW) * k} fill={TPAL.okSoft} pointerEvents="none" />
          <path d={`M24,${base - HIGH * k} H232 M24,${base - LOW * k} H232`} stroke={TPAL.ok} strokeWidth={2} strokeDasharray="7 5" pointerEvents="none" />
          <T x={236} y={base - HIGH * k - 6} size={16} bold color={TPAL.ok} anchor="end">
            80 A
          </T>
          <T x={236} y={base - LOW * k + 17} size={16} bold color={TPAL.ok} anchor="end">
            40 A
          </T>
          {amps.map((a, i) => {
            const good = a >= LOW && a <= HIGH;
            const h = checked ? Math.min(a, 136) * k : 0;
            const x = 34 + i * 58;
            const color = good ? TPAL.ok : TPAL.warn;
            return (
              <g key={i} pointerEvents="none">
                {checked && <rect x={x} y={q(base - h)} width={38} height={q(h)} rx={2} fill={color} fillOpacity={0.82} />}
                {checked && (
                  <T x={x + 19} y={h > 74 && h < 118 ? base - HIGH * k - 7 : base - h - 7} size={17} bold color={color}>
                    {`${a} A`}
                  </T>
                )}
                <T x={x + 19} y={base + 22} size={17} bold>
                  {String(i + 1)}
                </T>
              </g>
            );
          })}
          <path d={`M24,${base} H232`} stroke={TPAL.ink} strokeWidth={2.4} pointerEvents="none" />
          <T x={124} y={298} size={18} bold color={checked ? (ok ? TPAL.ok : TPAL.warn) : TPAL.muted}>
            {!checked ? "motor parado" : amps.some((a) => a > HIGH) ? "salta la protección" : ok ? "arranque suave" : "el motor se queda corto"}
          </T>
          <Mandos
            filas={KEYS.map((key, i) => [`${i + 1}; ${WHEN[i]}, E′ = ${BACK[i]} V; Ω`, `momento ${i + 1}`, STEPS.map((x) => n(x)), v[i], (j: number) => change({ [key]: j })] as const)}
            title="Arranque"
            rows={[
              ["Hasta 80 A", checked ? `${Math.max(...amps)} A` : "sin probar", mark(checked, amps.every((a) => a <= HIGH))],
              ["Siempre 40 A o más", checked ? `${Math.min(...amps)} A` : "sin probar", mark(checked, amps.every((a) => a >= LOW))],
            ]}
            badge={checked ? (ok ? "arranque correcto" : "arranque fallido") : null}
            ok={ok}
          />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "arranque",
    title: "El primer golpe",
    say: "El motor del ejemplo se conecta a 250 voltios y en marcha genera 230.",
    doubt: ["¿Es obligatorio limitarlo?", "Sí. El reglamento de baja tensión limita la corriente de arranque de los motores de más de 0,75 kW, para no perturbar la red."],
    steps: [
      <p key="a">Parado no hay fuerza contraelectromotriz. Con 0,5&nbsp;Ω pasan <strong>500&nbsp;A</strong>, frente a los 40&nbsp;A normales.</p>,
      <div key="b">
        <p>Un <strong>reóstato</strong> en serie lo limita. Para que pase el doble de lo normal:</p>
        <Formula tex="R_a=\frac{250}{80}-0{,}5\approx 2{,}6\ \Omega" />
      </div>,
    ],
    scene: (beat) => <StartScene beat={beat} />,
  },
  {
    eyebrow: "regulación",
    title: "Dos mandos de velocidad",
    say: "Se despeja la velocidad de la fuerza contraelectromotriz.",
    steps: [
      <div key="a">
        <p>Más <strong>tensión</strong> en el inducido, más velocidad.</p>
        <Formula tex="n=\frac{U-r_i\,I_i}{K'\,\Phi}" />
      </div>,
      <div key="b">
        <p>Menos <strong>flujo</strong>, también más velocidad: el motor tiene que girar más para generar la misma tensión.</p>
        <Note tone="purple">Si se corta el inductor, el flujo casi desaparece y el motor se embala.</Note>
      </div>,
    ],
    scene: (beat) => <SpeedScene beat={beat} />,
  },
  {
    eyebrow: "inversión y frenado",
    title: "Marcha atrás y freno",
    say: "Si se invierten los dos a la vez, el motor sigue girando hacia el mismo lado.",
    doubt: ["¿Y si está en marcha?", "Entonces se invierte el inducido, nunca el inductor: al desconectarlo, el motor se quedaría sin campo. Antes se mete todo el reóstato."],
    steps: [
      <p key="a">Para girar al revés se cruzan los cables del <strong>inducido</strong> o los del <strong>inductor</strong>, pero no los dos.</p>,
      <p key="b">Al frenar, el motor trabaja como <strong>generador</strong>. Su energía se gasta en resistencias o vuelve a la red.</p>,
    ],
    scene: (beat) => <ReverseScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "arranque por pasos",
  title: "Retira el reóstato a tiempo",
  say: "Resta E′ a los 250 voltios y divide entre toda la resistencia: la del inducido y la del reóstato.",
  pista: "A medio giro quedan 250 − 115 = 135 V. Con 1,5 Ω más 0,5 Ω pasan 67,5 A.",
  lead: <>Elige la resistencia del reóstato en cada momento para que la corriente no salga de la franja verde.</>,
  hint: "El inducido tiene 0,5 Ω. Con menos de 40 A, el motor no puede con la carga.",
  action: "Arrancar el motor",
  scene: (state, change) => <StarterScene state={state} change={change} />,
};

export default function L70ArranqueCC() {
  return <Leccion2 id="tec2b-70" title="Arranque, regulación, inversión y frenado (CC)" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { s1: 3, s2: 3, s3: 3 })} check={checkStarter} hojas={HOJAS} reto={RETO} />;
}
