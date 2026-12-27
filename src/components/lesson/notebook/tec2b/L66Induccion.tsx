"use client";

import { Formula, Note } from "../primitives";
import { ForceArrow, TPAL, q } from "../tec1/dibujo-tec";
import { leer } from "../tec1b/automatica";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Mandos, Tabla } from "../tec1b/sostenible";
import { Lienzo, T } from "../tec3/hoja";
import { Led } from "../tec3/electronica";
import { Caption, n } from "../tec3/piezas";
import { mark } from "../tec4/fila";
import { CampoZ, Hilos, Iman } from "./electricas";
import { Leccion2 } from "./piezas";

/** Tecnología Industrial II · 07 Magnetismo y electricidad. Motores eléctricos · 5. Fuerza electromotriz inducida: Faraday y Lenz. */

/** Fuerza electromotriz media de una bobina: espiras, cambio de flujo en mWb y tiempo en s. */
export const emf = (turns: number, mwb: number, s: number) => (turns * mwb) / 1000 / s;
export const TURNS = [100, 200, 400, 800] as const;
export const TIMES = [0.4, 0.2, 0.1, 0.05] as const;
const FLUX = 2;
const [LOW, HIGH, ROOM, FAST] = [6, 10, 500, 0.1];
export type Torch = { turns: number; time: number };
export const volts = (s: Torch) => Math.round(emf(TURNS[s.turns], FLUX, TIMES[s.time]) * 10) / 10;

export function checkTorch(s: Torch) {
  const [t, v] = [TIMES[s.time], volts(s)];
  if (TURNS[s.turns] > ROOM) return { ok: false, message: `En la linterna caben ${ROOM} espiras y has puesto ${TURNS[s.turns]}.` };
  if (t < FAST) return { ok: false, message: `Pasar el imán en ${n(t)} s es demasiado rápido para una mano. Lo más rápido son ${n(FAST)} s.` };
  if (v < LOW) return { ok: false, message: `${TURNS[s.turns]} espiras y ${n(t)} s dan ${n(v)} V. El LED necesita ${LOW} V: faltan espiras o rapidez.` };
  return { ok: true, message: `${TURNS[s.turns]} espiras por 0,002 Wb, entre ${n(t)} s, dan ${n(v)} V. El LED se enciende en cada pasada.` };
}

type State = Torch & { checked: boolean };
const INITIAL: State = { turns: 1, time: 1, checked: false };

/** Barra que se desliza sobre dos carriles. */
function Rails({ lenz = false }: { lenz?: boolean }) {
  return (
    <>
      <CampoZ x={104} y={92} w={300} h={132} gap={43} color={TPAL.steelDark} />
      <Hilos d="M420,82 H92 V232 H420" width={5} color={TPAL.steelStroke} />
      <path d="M250,72 V242" stroke={TPAL.copperMid} strokeWidth={13} strokeLinecap="round" pointerEvents="none" />
      <ForceArrow x1={262} y1={158} x2={364} y2={158} color={TPAL.blueprint} width={6} />
      <T x={312} y={141} size={22} bold color={TPAL.blueprint}>
        {lenz ? "mano" : "v"}
      </T>
      {lenz && (
        <>
          <ForceArrow x1={238} y1={158} x2={152} y2={158} color={TPAL.warn} width={6} />
          <T x={196} y={140} size={21} bold color={TPAL.warn}>
            frena
          </T>
        </>
      )}
    </>
  );
}

function MoveScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Un imán que entra en una bobina crea tensión" : "Una barra que se mueve en un campo crea tensión"}>
      {() =>
        beat === 0 ? (
          <>
            <Iman x={126} y={112} w={120} h={42} />
            <ForceArrow x1={86} y1={66} x2={166} y2={66} color={TPAL.blueprint} width={5} />
            <g pointerEvents="none">
              <rect x={216} y={76} width={150} height={72} rx={4} fill={TPAL.panel} stroke={TPAL.steelStroke} strokeWidth={2.4} />
              {Array.from({ length: 8 }, (_, k) => (
                <path key={k} d={`M${230 + k * 17},72 V152`} stroke={TPAL.copperMid} strokeWidth={7} strokeLinecap="round" />
              ))}
            </g>
            <Hilos d="M230,152 V236 H262 M349,152 V236 H318" />
            <circle cx={290} cy={236} r={30} fill="#ffffff" stroke={TPAL.ink} strokeWidth={3} pointerEvents="none" />
            <T x={290} y={245} size={26} bold>
              V
            </T>
            <T x={126} y={164} size={21}>
              imán que se mueve
            </T>
            <T x={357} y={244} size={21} bold color={TPAL.ok} anchor="start">
              hay tensión
            </T>
          </>
        ) : (
          <>
            <Rails />
            <T x={250} y={60} size={24} bold color="#dc2626">
              +
            </T>
            <T x={250} y={268} size={24} bold color="#2563eb">
              −
            </T>
            <T x={250} y={304} size={22} bold color={TPAL.ok}>
              0,5 T × 0,4 m × 3 m/s = 0,6 V
            </T>
          </>
        )
      }
    </Lienzo>
  );
}

function FluxScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "El flujo depende de cómo se coloca la espira" : "Bobina de 200 espiras en la que cambia el flujo"}>
      {() =>
        beat === 0 ? (
          [0, 1].map((k) => {
            const x = 130 + k * 220;
            return (
              <g key={k}>
                {(k ? [100, 130, 160, 190] : [115, 145, 175]).map((y) => (
                  <ForceArrow key={y} x1={x - 84} y1={k && y > 145 ? y + 12 : k ? y - 12 : y} x2={x + 88} y2={k && y > 145 ? y + 12 : k ? y - 12 : y} color={TPAL.blueprint} width={2.8} />
                ))}
                {k ? (
                  <path d={`M${x - 52},145 H${x + 52}`} stroke={TPAL.copperMid} strokeWidth={9} strokeLinecap="round" pointerEvents="none" />
                ) : (
                  <ellipse cx={x} cy={145} rx={16} ry={62} fill="none" stroke={TPAL.copperMid} strokeWidth={7} pointerEvents="none" />
                )}
                <T x={x} y={50} size={21} bold>
                  {k ? "paralela" : "de frente"}
                </T>
                <T x={x} y={262} size={22} bold color={k ? TPAL.muted : TPAL.blueprint}>
                  {k ? "flujo cero" : "flujo máximo"}
                </T>
              </g>
            );
          })
        ) : (
          <Tabla
            x={58}
            y={56}
            cols={["bobina", "valor"]}
            widths={[212, 152]}
            rowH={50}
            size={21}
            hot={2}
            rows={[
              ["espiras", "200"],
              ["el flujo cambia", "0,002 Wb"],
              ["en un tiempo de", "0,1 s"],
            ]}
          />
        )
      }
    </Lienzo>
  );
}

function LenzScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "La corriente inducida frena la barra" : "Un motor que gira también genera tensión"}>
      {() =>
        beat === 0 ? (
          <>
            <Rails lenz />
            <T x={250} y={296} size={22} bold color={TPAL.warn}>
              si circula corriente, hay que empujar
            </T>
          </>
        ) : (
          <>
            <Hilos d="M110,120 V72 H350 V112 M110,200 V248 H350 V208" />
            <circle cx={110} cy={160} r={40} fill="#ffffff" stroke={TPAL.ink} strokeWidth={3} pointerEvents="none" />
            <circle cx={350} cy={160} r={48} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={3} pointerEvents="none" />
            <ForceArrow x1={110} y1={186} x2={110} y2={134} color={TPAL.copperMid} width={5} />
            <ForceArrow x1={350} y1={190} x2={350} y2={130} color={TPAL.ok} width={5} />
            <T x={164} y={168} size={21} bold color={TPAL.copperDark} anchor="start">
              red
            </T>
            <T x={290} y={168} size={21} bold color={TPAL.ok} anchor="end">
              motor
            </T>
            <T x={240} y={290} size={22} bold>
              las dos tensiones se oponen
            </T>
          </>
        )
      }
    </Lienzo>
  );
}

function TorchScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { turns, time, checked } = state;
  const res = checkTorch(state);
  const [t, s, v] = [TURNS[turns], TIMES[time], volts(state)];
  const on = checked && res.ok;
  const coils = [4, 6, 9, 14][turns];
  const wide = coils * 7;
  return (
    <Lienzo label={`Linterna con ${t} espiras; el imán pasa en ${n(s)} segundos`}>
      {() => (
        <>
          <Caption x={14} y={20} text="Linterna de agitar" />
          <g pointerEvents="none">
            <rect x={24} y={92} width={204} height={62} rx={14} fill={TPAL.panel} stroke={checked && t > ROOM ? TPAL.warn : TPAL.steelStroke} strokeWidth={2.4} />
          </g>
          <Iman x={58} y={123} w={50} h={30} />
          <g pointerEvents="none">
            {Array.from({ length: coils }, (_, k) => (
              <path key={k} d={`M${q(152 - wide / 2 + (k + 0.5) * 7)},88 V158`} stroke={TPAL.copperMid} strokeWidth={4.6} strokeLinecap="round" />
            ))}
          </g>
          {Array.from({ length: time + 1 }, (_, k) => (
            <path key={k} d={`M${42 + k * 13},66 l9,7 l-9,7`} fill="none" stroke={TPAL.blueprint} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" pointerEvents="none" />
          ))}
          <T x={104} y={79} size={17} bold color={TPAL.blueprint} anchor="start">
            {`${n(s)} s`}
          </T>
          <Hilos d="M140,158 V222 M164,158 V222" width={2.4} />
          <Led x={152} y={222} on={on} color="#facc15" />
          <T x={124} y={272} size={18} bold color={checked ? (res.ok ? TPAL.ok : TPAL.warn) : TPAL.muted}>
            {!checked ? "LED apagado" : t > ROOM ? "no cabe" : s < FAST ? "demasiado rápido" : res.ok ? "el LED luce" : "el LED no luce"}
          </T>
          <Mandos
            filas={[
              ["Espiras", "espiras", TURNS.map(String), turns, (i) => change({ turns: i })],
              ["El imán pasa en; s", "tiempo", TIMES.map((x) => n(x)), time, (i) => change({ time: i })],
            ]}
            title="Linterna"
            rows={[
              ["LED: de 6 a 10 V", checked ? `${n(v)} V` : "sin probar", mark(checked, v >= LOW && v <= HIGH)],
              ["Hueco: 500 espiras", checked ? `${t}` : "sin probar", mark(checked, t <= ROOM)],
              ["Mano: 0,1 s o más", checked ? `${n(s)} s` : "sin probar", mark(checked, s >= FAST)],
            ]}
            badge={checked ? (res.ok ? "luce" : "no sirve") : null}
            ok={res.ok}
          />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "inducción",
    title: "Mover para generar",
    say: "Da igual mover el imán o la bobina: cuenta el movimiento de uno respecto al otro.",
    doubt: ["¿Por qué aparece tensión en la barra?", "Sus electrones se mueven con ella dentro del campo. Reciben una fuerza a lo largo de la barra y se acumulan en un extremo."],
    steps: [
      <p key="a">Si el imán se mueve cerca de una bobina, aparece en ella una <strong>fuerza electromotriz</strong>, que se mide en voltios. Si se para, desaparece.</p>,
      <div key="b">
        <p>Una barra que corta el campo se comporta como una <strong>pila</strong>.</p>
        <Formula tex="\varepsilon=B\,l\,v" />
      </div>,
    ],
    scene: (beat) => <MoveScene beat={beat} />,
  },
  {
    eyebrow: "ley de Faraday",
    title: "Cambiar el flujo",
    say: "Se puede cambiar el campo, la superficie o el ángulo. Un alternador cambia el ángulo.",
    steps: [
      <div key="a">
        <p>El <strong>flujo</strong> mide las líneas de campo que atraviesan una superficie. Se da en <strong>webers</strong>: 1&nbsp;Wb = 1&nbsp;T·m².</p>
        <Formula tex="\Phi=B\,S\cos\varphi" />
      </div>,
      <div key="b">
        <p>La fuerza electromotriz es lo <strong>deprisa</strong> que cambia el flujo, por el número de espiras.</p>
        <Formula tex="\varepsilon=N\,\frac{\Delta\Phi}{\Delta t}=200\cdot\frac{0{,}002}{0{,}1}=4\ \text{V}" />
      </div>,
    ],
    scene: (beat) => <FluxScene beat={beat} />,
  },
  {
    eyebrow: "ley de Lenz",
    title: "Siempre a la contra",
    say: "En la fórmula de Faraday se escribe un signo menos para recordarlo.",
    doubt: ["¿Y si no se opusiera?", "La barra se aceleraría sola y daría electricidad sin gastar nada. Saldría energía de la nada."],
    steps: [
      <div key="a">
        <p>La corriente inducida <strong>se opone</strong> a lo que la causa. En la barra crea una fuerza que la frena.</p>
        <Note tone="purple">El trabajo de la mano es el que se convierte en electricidad.</Note>
      </div>,
      <p key="b">Los conductores de un <strong>motor</strong> también cortan el campo. Generan una tensión contraria a la de la red: la <strong>fuerza contraelectromotriz</strong>.</p>,
    ],
    scene: (beat) => <LenzScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "linterna sin pilas",
  title: "Agitar hasta que luzca",
  say: "Cada vez que el imán cruza la bobina, el flujo cambia 0,002 Wb.",
  pista: "Con 200 espiras y 0,1 s salen 4 V. El doble de espiras, el doble de tensión.",
  lead: <>Elige las espiras y la rapidez del imán para que el LED se encienda.</>,
  hint: "El LED necesita entre 6 y 10 V. Caben 500 espiras y la mano no baja de 0,1 s.",
  action: "Agitar la linterna",
  scene: (state, change) => <TorchScene state={state} change={change} />,
};

export default function L66Induccion() {
  return <Leccion2 id="tec2b-66" title="Fuerza electromotriz inducida: Faraday y Lenz" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { turns: 4, time: 4 })} check={checkTorch} hojas={HOJAS} reto={RETO} />;
}
