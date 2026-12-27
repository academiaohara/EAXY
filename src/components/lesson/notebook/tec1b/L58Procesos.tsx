"use client";

import { Note } from "../primitives";
import { Badge, TPAL } from "../tec1/dibujo-tec";
import { Lienzo, T } from "../tec3/hoja";
import { Caption } from "../tec3/piezas";
import { Fila, mark } from "../tec4/fila";
import { Pliego, Signo, leer } from "./automatica";
import { Via } from "./informatica";
import { Leccion, type Hoja, type Reto } from "./leccion";
import { Caja } from "./proyecto";

/** Tecnología e Ingeniería I · 06 Sistemas automáticos · 9. Automatización de procesos y secuencias. */

export const DOOR = ["abierta", "cerrada"] as const;
export const BRAKE = ["la corriente", "un muelle"] as const;
export const BACK = ["sigue solo", "espera orden"] as const;
export type Lift = { door: number; brake: number; back: number };

/** Los cuatro ensayos: puerta abierta, cable del contacto cortado, apagón y vuelta de la luz. */
export const trial = (l: Lift) => ({ open: true, cable: l.door === 1, dark: l.brake === 1, back: l.back === 1 });

export function checkLift(l: Lift) {
  const t = trial(l);
  if (!t.dark) return { ok: false, message: "Se va la luz y el freno se queda sin fuerza. El montacargas cae con la carga dentro." };
  if (!t.cable) return { ok: false, message: "Con el cable del contacto cortado no llega corriente, y eso aquí significa «puerta cerrada». Se movería con la puerta abierta." };
  if (!t.back) return { ok: false, message: "Vuelve la luz y arranca sin avisar. Puede haber alguien descargando." };
  return { ok: true, message: "En los cuatro casos se queda quieto. Sin corriente, con un cable roto o tras un apagón, la avería lo deja parado." };
}

type State = Lift & { checked: boolean };
const INITIAL: State = { door: 0, brake: 0, back: 0, checked: false };

function SequenceScene({ beat }: { beat: number }) {
  const steps = [
    ["mojar", 24, 44],
    ["frotar", 330, 44],
    ["secar", 330, 206],
    ["esperar", 24, 206],
  ] as const;
  return (
    <Lienzo label={beat === 0 ? "Cuatro etapas de un túnel de lavado" : "Cada paso a la etapa siguiente espera una condición"}>
      {() => (
        <>
          {steps.map(([t, x, y], k) => (
            <Caja key={t} x={x} y={y} w={126} h={60} text={t} size={23} tone={k === 3 ? "plain" : "blue"} />
          ))}
          <Via points={[[156, 74], [324, 74]]} />
          <Via points={[[393, 110], [393, 200]]} />
          <Via points={[[324, 236], [156, 236]]} />
          <Via points={[[87, 200], [87, 110]]} />
          {beat >= 1 && (
            <g>
              <T x={240} y={60} size={18} bold color={TPAL.accent}>
                pasan 30 s
              </T>
              <T x={382} y={161} size={18} bold color={TPAL.accent} anchor="end">
                llega al sensor 2
              </T>
              <T x={240} y={262} size={18} bold color={TPAL.accent}>
                sale el coche
              </T>
              <T x={98} y={161} size={18} bold color={TPAL.accent} anchor="start">
                entra un coche
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function DiagnoseScene({ beat }: { beat: number }) {
  const parts = ["sensor", "controlador", "válvula", "pistón"];
  return (
    <Lienzo label={beat === 0 ? "El pistón no se mueve y hay cuatro sitios donde buscar" : "La orden sale del controlador y no pasa de la válvula"}>
      {() => (
        <>
          {parts.map((t, k) => (
            <g key={t}>
              <Caja x={12 + k * 118} y={86} w={98} h={58} text={t} size={17} tone={beat >= 1 && k === 2 ? "warn" : beat >= 1 && k < 2 ? "ok" : "plain"} />
              {k < 3 && <Via points={[[112 + k * 118, 115], [127 + k * 118, 115]]} />}
              {beat >= 1 && k < 3 && <Signo x={61 + k * 118} y={174} ok={k < 2} k={1.4} />}
            </g>
          ))}
          {beat === 0 ? (
            <T x={415} y={176} size={19} bold color={TPAL.warn}>
              no se mueve
            </T>
          ) : (
            <g>
              <T x={120} y={220} size={18.5} bold color={TPAL.ok}>
                la señal llega
              </T>
              <T x={297} y={220} size={18.5} bold color={TPAL.warn}>
                aquí se pierde
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function ContactScene({ beat }: { beat: number }) {
  const rows = [
    ["cierra al pulsar", "nadie lo nota", false],
    ["abre al pulsar", "la avería se nota", true],
  ] as const;
  return (
    <Lienzo label={beat === 0 ? "Un pulsador que cierra al pulsar: si el cable se rompe, no avisa" : "Un pulsador que abre al pulsar: si el cable se rompe, la máquina se para"}>
      {() =>
        rows.slice(0, beat + 1).map(([t, d, ok], k) => {
          const y = 96 + k * 128;
          return (
            <g key={t} pointerEvents="none">
              <T x={96} y={y - 46} size={19} bold color={ok ? TPAL.ok : TPAL.warn}>
                {t}
              </T>
              <path d={`M24,${y} H70 M118,${y} H186 M222,${y} H330`} stroke={TPAL.ink} strokeWidth={3} />
              <path d={ok ? `M70,${y} H122` : `M70,${y} L114,${y - 22}`} stroke={TPAL.blueprint} strokeWidth={4} strokeLinecap="round" />
              <circle cx={70} cy={y} r={4.5} fill={TPAL.ink} />
              <circle cx={118} cy={y} r={4.5} fill={TPAL.ink} />
              <Signo x={204} y={y} ok={false} k={1.4} />
              <T x={204} y={y + 34} size={17} color={TPAL.warn}>
                cable roto
              </T>
              <Caja x={334} y={y - 30} w={128} h={60} text={ok ? "se para" : "sigue"} tone={ok ? "ok" : "warn"} size={21} />
              <T x={398} y={y + 52} size={17} color={TPAL.muted}>
                {d}
              </T>
            </g>
          );
        })
      }
    </Lienzo>
  );
}

function ShaftScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { door, brake, back, checked } = state;
  const t = trial(state);
  const ok = checkLift(state).ok;
  const fallen = checked && !t.dark;
  const y = fallen ? 196 : 112;
  return (
    <Lienzo label={`Montacargas: contacto que deja pasar corriente con la puerta ${DOOR[door]}, freno que aprieta con ${BRAKE[brake]} y tras un apagón ${BACK[back]}`}>
      {() => (
        <>
          <Caption x={14} y={20} text="El montacargas de un hotel" />
          <g pointerEvents="none">
            <rect x={56} y={76} width={104} height={190} fill={TPAL.steelLight} stroke={TPAL.steelStroke} strokeWidth={2.4} />
            <path d="M40,76 H176" stroke={TPAL.ink} strokeWidth={4} />
            <circle cx={108} cy={52} r={18} fill="#ffffff" stroke={TPAL.ink} strokeWidth={2.4} />
            <circle cx={108} cy={52} r={3.5} fill={TPAL.ink} />
            <rect x={130} y={36} width={10} height={32} rx={2} fill={brake ? TPAL.ok : TPAL.warn} stroke={TPAL.ink} strokeWidth={1.6} />
            {brake ? <path d="M140,52 l5,-7 l6,14 l6,-14 l6,14 l5,-7" fill="none" stroke={TPAL.ink} strokeWidth={2} strokeLinejoin="round" /> : <path d="M140,52 H172" stroke={TPAL.warn} strokeWidth={2.4} strokeDasharray="5 3" />}
            <path d={`M108,70 V${y}`} stroke={TPAL.ink} strokeWidth={fallen ? 1.6 : 2.4} strokeDasharray={fallen ? "4 5" : undefined} />
            <rect x={70} y={y} width={76} height={64} rx={3} fill="#ffffff" stroke={fallen ? TPAL.warn : TPAL.blueprint} strokeWidth={2.6} />
            <rect x={84} y={y + 34} width={22} height={28} fill={TPAL.woodMid} stroke={TPAL.woodStroke} strokeWidth={1.6} />
            <rect x={108} y={y + 42} width={24} height={20} fill={TPAL.woodLight} stroke={TPAL.woodStroke} strokeWidth={1.6} />
            <rect x={160} y={108} width={7} height={72} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={1.8} />
            <path d="M167,120 H186" stroke={TPAL.accent} strokeWidth={2.2} />
          </g>
          <T x={198} y={53} size={15}>
            freno
          </T>
          <T x={190} y={125} size={15} anchor="start">
            contacto
          </T>
          <T x={174} y={160} size={15} anchor="start">
            puerta
          </T>
          <Fila y={20} title="Deja pasar corriente con la puerta" options={DOOR} active={door} name="contacto" onPick={(k) => change({ door: k })} />
          <Fila y={66} title="El freno aprieta con" options={BRAKE} active={brake} name="freno" onPick={(k) => change({ brake: k })} />
          <Fila y={112} title="Al volver la luz" options={BACK} active={back} name="al volver" onPick={(k) => change({ back: k })} />
          <Caption x={256} y={166} text="Tiene que quedarse quieto" />
          <Pliego
            x={256}
            y={174}
            w={206}
            rows={[
              ["puerta abierta", checked ? "quieto" : "sin probar", mark(checked, t.open)],
              ["cable del contacto roto", checked ? (t.cable ? "quieto" : "se mueve") : "sin probar", mark(checked, t.cable)],
              ["se va la luz", checked ? (t.dark ? "quieto" : "cae") : "sin probar", mark(checked, t.dark)],
              ["vuelve la luz", checked ? (t.back ? "quieto" : "arranca") : "sin probar", mark(checked, t.back)],
            ]}
          />
          {checked && <Badge x={108} y={290} text={ok ? "falla sin peligro" : "peligro"} tone={ok ? "ok" : "warn"} />}
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "secuencia",
    title: "Etapas y condiciones",
    say: "Una etapa hace algo. La condición dice cuándo pasar a la siguiente.",
    steps: [
      <p key="a">Un proceso automático se divide en <strong>etapas</strong> que se suceden. Al acabar, vuelve al principio y espera.</p>,
      <p key="b">Para avanzar hace falta una <strong>condición</strong>: un sensor que se activa o un tiempo que se cumple.</p>,
    ],
    scene: (beat) => <SequenceScene beat={beat} />,
  },
  {
    eyebrow: "diagnóstico",
    title: "Buscar dónde se corta",
    say: "Es como buscar una fuga: se sigue la tubería desde el principio.",
    doubt: ["¿Y si todo responde pero llega tarde?", "Compara el tiempo de reacción con el de la pieza. A 0,4 m/s, recorrer 0,6 m lleva 1,5 s: el pistón tiene que salir antes."],
    steps: [
      <p key="a">Si el pistón no se mueve, el fallo puede estar en cuatro sitios. Cambiar piezas al azar sale caro.</p>,
      <p key="b">Se avanza de la entrada a la salida y se comprueba cada paso. El fallo está donde la señal deja de llegar.</p>,
    ],
    scene: (beat) => <DiagnoseScene beat={beat} />,
  },
  {
    eyebrow: "estado seguro",
    title: "Averiarse sin hacer daño",
    say: "No se trata de que nunca falle, sino de que al fallar no haga daño.",
    steps: [
      <p key="a">Este botón de parada envía corriente al pulsarlo. Si el cable se rompe, deja de funcionar y nadie se entera.</p>,
      <div key="b">
        <p>El otro corta la corriente. Para él, un cable roto es lo mismo que pulsar.</p>
        <Note tone="red">Ante una avería, la máquina debe quedar en su estado seguro.</Note>
      </div>,
    ],
    scene: (beat) => <ContactScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "un montacargas",
  title: "Que falle quieto",
  say: "Para cada pieza, pregúntate qué pasaría si se quedara sin corriente.",
  pista: "El sistema solo se mueve si le llega la señal de «puerta cerrada». ¿Qué contacto deja de enviarla si el cable se corta?",
  lead: <>Prepara el montacargas para que ninguna de estas cuatro situaciones lo mueva.</>,
  hint: "Elige el contacto de la puerta, el freno y qué hace al volver la luz.",
  action: "Provocar los fallos",
  scene: (state, change) => <ShaftScene state={state} change={change} />,
};

export default function L58Procesos() {
  return <Leccion id="tec1b-58" title="Automatización de procesos" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { door: 2, brake: 2, back: 2 })} check={checkLift} hojas={HOJAS} reto={RETO} />;
}
