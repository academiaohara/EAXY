"use client";

import { Note } from "../primitives";
import { ForceArrow, TPAL, q } from "../tec1/dibujo-tec";
import { leer } from "../tec1b/automatica";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Mandos, Tabla } from "../tec1b/sostenible";
import { Lienzo, T } from "../tec3/hoja";
import { Caption, n } from "../tec3/piezas";
import { mark } from "../tec4/fila";
import { Leccion2 } from "./piezas";

/** Tecnología Industrial II · 03 Materiales no férreos y ciclo de utilización · 5. Termoplásticos, termoestables y elastómeros. */

export const PLASTICS = ["PEAD", "baquelita", "silicona"] as const;
export const HEATS = [90, 180, 320] as const;
export const TUBES = [1, 2, 3, 4] as const;
/** El tubo de 25 mm se hincha hasta 100 mm: el perímetro se hace cuatro veces mayor y la pared, cuatro veces menor. */
const STRETCH = 4;
const WALL = 0.5;
export type Blow = { mat: number; heat: number; tube: number };
export const bottleWall = (tube: number) => TUBES[tube] / STRETCH;

export function checkBottle(s: Blow) {
  if (s.mat === 1) return { ok: false, message: "La baquelita es termoestable: sus cadenas ya están unidas en una red. Al calentarla no se ablanda, se quema." };
  if (s.mat === 2) return { ok: false, message: "La silicona es un elastómero. Se hincha contra el molde, pero al quitar el aire recupera la forma de tubo." };
  if (s.heat === 0) return { ok: false, message: "A 90 °C el polietileno todavía no ha fundido: el tubo está demasiado rígido y el aire no lo hincha." };
  if (s.heat === 2) return { ok: false, message: "A 320 °C las cadenas del polietileno se rompen. El tubo gotea y se degrada." };
  const w = bottleWall(s.tube);
  if (w !== WALL) return { ok: false, message: `Un tubo con pared de ${TUBES[s.tube]} mm deja una botella con pared de ${n(w)} mm. ${w < WALL ? "Es demasiado fina" : "Gasta plástico de más"}: al hincharse, la pared se reparte en un perímetro cuatro veces mayor.` };
  return { ok: true, message: "El polietileno es termoplástico: se ablanda, toma la forma del molde y la conserva al enfriar. La pared pasa de 2 a 0,5 mm porque el perímetro se multiplica por cuatro." };
}

type State = Blow & { checked: boolean };
const INITIAL: State = { mat: 1, heat: 0, tube: 0, checked: false };

const GAP = 28;
const wave = (x: number) => 11 * Math.sin((x + 66) / 21);
const WAVE = Array.from({ length: 34 }, (_, k) => `${k ? "L" : "M"}${-66 + k * 4},${q(wave(-66 + k * 4))}`).join(" ");
/** Puentes [abscisa, cadena de arriba]: los tres primeros bastan para un elastómero. */
const LINKS = [[-44, 0], [10, 1], [42, 2], [-14, 0], [44, 0], [-52, 1], [-24, 1], [-38, 2], [6, 2], [18, 0], [46, 1]] as const;
function Cadenas({ x, y, links, color }: { x: number; y: number; links: number; color: string }) {
  return (
    <g transform={`translate(${x} ${y - 1.5 * GAP})`} fill="none" strokeLinecap="round" strokeLinejoin="round" pointerEvents="none">
      {LINKS.slice(0, links).map(([a, row]) => (
        <path key={`${a},${row}`} d={`M${a},${q(wave(a) + row * GAP)} v${GAP}`} stroke={TPAL.warn} strokeWidth={4.5} />
      ))}
      {[0, 1, 2, 3].map((k) => (
        <path key={k} d={WAVE} transform={`translate(0 ${k * GAP})`} stroke={color} strokeWidth={4} />
      ))}
    </g>
  );
}

function FamiliesScene({ beat }: { beat: number }) {
  const list =
    beat === 0
      ? ([["termoplástico", "cadenas sueltas", "se ablanda", 0], ["termoestable", "red cerrada", "no se ablanda", LINKS.length]] as const)
      : ([["sin vulcanizar", "cadenas sueltas", "se queda estirado", 0], ["elastómero", "pocos puentes", "vuelve a su forma", 3]] as const);
  return (
    <Lienzo label={list.map(([a, b]) => `${a}: ${b}`).join("; ")}>
      {() =>
        list.map(([name, shape, does, links], k) => {
          const x = 124 + k * 232;
          return (
            <g key={name}>
              <Cadenas x={x} y={126} links={links} color={k ? TPAL.accent : TPAL.blueprint} />
              <T x={x} y={44} size={23} bold color={k ? TPAL.accent : TPAL.blueprint}>
                {name}
              </T>
              <T x={x} y={222} size={20}>
                {shape}
              </T>
              <T x={x} y={252} size={20} bold color={TPAL.warn}>
                {does}
              </T>
            </g>
          );
        })
      }
    </Lienzo>
  );
}

function ShapingScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Extrusora de tornillo que hace un tubo" : "Soplado de una botella en tres pasos"}>
      {() =>
        beat === 0 ? (
          <>
            <g pointerEvents="none">
              <path d="M78,60 H146 L126,104 H98 Z" fill={TPAL.steelLight} stroke={TPAL.steelStroke} strokeWidth={2.2} strokeLinejoin="round" />
              {[[94, 72], [112, 70], [130, 74], [104, 86], [120, 88]].map(([x, y]) => (
                <circle key={x} cx={x} cy={y} r={5} fill={TPAL.blueprint} />
              ))}
              <path d="M60,104 H318 L346,130 V146 L318,172 H60 Z" fill="#f7d3a4" stroke={TPAL.steelStroke} strokeWidth={2.4} strokeLinejoin="round" />
              <rect x={40} y={131} width={270} height={14} fill={TPAL.steelDark} stroke={TPAL.steelStroke} strokeWidth={1.4} />
              {Array.from({ length: 8 }, (_, k) => (
                <path key={k} d={`M${72 + k * 29},108 L${88 + k * 29},168`} stroke={TPAL.steelStroke} strokeWidth={6} strokeLinecap="round" />
              ))}
              <path d="M346,126 H452 V150 H346 Z" fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={2.2} />
            </g>
            <T x={112} y={48} size={20} bold color={TPAL.blueprint}>
              granza
            </T>
            <T x={190} y={204} size={20} bold color={TPAL.copperDark}>
              tornillo y calor
            </T>
            <T x={404} y={114} size={20} bold color={TPAL.blueprint}>
              tubo
            </T>
            <T x={336} y={204} size={20} bold anchor="middle">
              boquilla
            </T>
          </>
        ) : (
          ["tubo caliente", "aire", "botella"].map((name, k) => {
            const x = 82 + k * 158;
            return (
              <g key={name}>
                {k < 2 && <Molde x={x} y={64} k={0.62} />}
                <g pointerEvents="none">
                  {k === 0 ? <path d={`M${x - 10},58 V196 M${x + 10},58 V196`} stroke={TPAL.blueprint} strokeWidth={5} /> : <path d={botella(x, 64, 0.62, 3)} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={4} strokeLinejoin="round" />}
                </g>
                {k === 1 && <ForceArrow x1={x} y1={34} x2={x} y2={104} color={TPAL.warn} width={4} />}
                <T x={x} y={246} size={20} bold color={k === 1 ? TPAL.warn : TPAL.ink}>
                  {name}
                </T>
              </g>
            );
          })
        )
      }
    </Lienzo>
  );
}

/** Hueco del molde con forma de botella; `inset` lo reduce hacia dentro. El cuello empieza en (x, y). */
const botella = (x: number, y: number, k: number, inset = 0) => {
  const [a, b] = [q(18 * k - inset), q(68 * k - inset)];
  const bottom = q(y + 214 * k - inset);
  return `M${q(x - a)},${y} V${q(y + 26 * k)} Q${q(x - a)},${q(y + 46 * k)} ${q(x - b)},${q(y + 66 * k)} V${bottom} H${q(x + b)} V${q(y + 66 * k)} Q${q(x + a)},${q(y + 46 * k)} ${q(x + a)},${q(y + 26 * k)} V${y}`;
};
function Molde({ x, y, k }: { x: number; y: number; k: number }) {
  return (
    <g pointerEvents="none">
      <rect x={q(x - 94 * k)} y={y} width={q(188 * k)} height={q(234 * k)} rx={3} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2} />
      <path d={`${botella(x, y, k)} Z`} fill="#ffffff" stroke={TPAL.steelStroke} strokeWidth={1.6} />
    </g>
  );
}

function UsesScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Usos de cuatro termoplásticos" : "Usos de termoestables y elastómeros"}>
      {() => (
        <Tabla
          x={14}
          y={34}
          cols={beat === 0 ? ["plástico", "destaca porque", "uso"] : ["material", "familia", "uso"]}
          widths={[118, 156, 178]}
          rowH={46}
          size={19}
          rows={
            beat === 0
              ? [
                  ["PE", "es barato", "bolsas, botellas"],
                  ["PVC", "admite aditivos", "tuberías, ventanas"],
                  ["PMMA", "es transparente", "faros, vitrinas"],
                  ["nailon", "roza poco", "cojinetes, fibras"],
                ]
              : [
                  ["baquelita", "termoestable", "mangos, enchufes"],
                  ["epoxi", "termoestable", "adhesivos"],
                  ["neopreno", "elastómero", "aguanta el aceite"],
                  ["silicona", "elastómero", "juntas con calor"],
                ]
          }
        />
      )}
    </Lienzo>
  );
}

function BlowScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { mat, heat, tube, checked } = state;
  const ok = checkBottle(state).ok;
  const blown = mat === 0 && heat === 1;
  const w = bottleWall(tube);
  const x = 124;
  const color = [TPAL.blueprint, TPAL.copperDark, TPAL.accent][mat];
  const t = TUBES[tube] * 1.7;
  const why = mat === 1 ? "no se ablanda" : mat === 2 ? "se encoge" : heat === 0 ? "rígido" : "degradado";
  return (
    <Lienzo label={`Tubo de ${PLASTICS[mat]} a ${HEATS[heat]} °C con pared de ${TUBES[tube]} mm`}>
      {() => (
        <>
          <Caption x={30} y={22} text="Molde de la botella" />
          <Molde x={x} y={34} k={1} />
          <g fill="none" stroke={checked && !ok ? TPAL.warn : checked ? TPAL.ok : color} pointerEvents="none">
            {checked && blown ? <path d={botella(x, 34, 1, w * 6)} strokeWidth={q(w * 12)} strokeLinejoin="round" /> : <path d={`M${q(x - 16 + t / 2)},34 V240 M${q(x + 16 - t / 2)},34 V240`} strokeWidth={q(t)} strokeDasharray={checked && heat === 2 ? "10 5" : undefined} />}
          </g>
          <T x={x} y={293} size={18} bold color={TPAL.muted}>
            {checked ? (blown ? `pared: ${n(w)} mm` : why) : `tubo: ${TUBES[tube]} mm de pared`}
          </T>
          <Mandos
            filas={[
              ["Material", "material", PLASTICS, mat, (v) => change({ mat: v })],
              ["Temperatura; °C", "temperatura", HEATS.map(String), heat, (v) => change({ heat: v })],
              ["Pared del tubo; mm", "pared", TUBES.map(String), tube, (v) => change({ tube: v })],
            ]}
            title="Botella"
            rows={[
              ["Llena el molde", checked ? (blown ? "sí" : why) : "sin probar", mark(checked, blown)],
              ["Pared: 0,5 mm", checked ? (blown ? `${n(w)} mm` : "no hay botella") : "sin probar", mark(checked, blown && w === WALL)],
            ]}
            badge={checked ? (ok ? "botella aceptada" : "botella rechazada") : null}
            ok={ok}
          />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "tres familias",
    title: "Lo que pasa entre cadenas",
    say: "La diferencia no está en las cadenas, sino en si están unidas entre sí.",
    doubt: ["¿Qué es vulcanizar?", "Calentar el caucho con azufre para formar unos pocos puentes entre sus cadenas."],
    steps: [
      <p key="a">En un <strong>termoplástico</strong>, las cadenas deslizan al calentarlo y se puede volver a moldear. En un <strong>termoestable</strong> forman una red: si se calienta mucho, se quema.</p>,
      <p key="b">Un <strong>elastómero</strong> tiene pocos puentes. Las cadenas se estiran mucho, pero los puentes las devuelven a su sitio.</p>,
    ],
    scene: (beat) => <FamiliesScene beat={beat} />,
  },
  {
    eyebrow: "dar forma",
    title: "Extrusión y soplado",
    say: "El soplado empieza donde acaba la extrusión: con un tubo todavía caliente.",
    doubt: ["¿Y los termoestables?", "Se moldean por compresión o transferencia, antes de que se forme la red. Después ya no hay vuelta atrás."],
    steps: [
      <p key="a">En la <strong>extrusión</strong>, un tornillo empuja el plástico caliente por una boquilla. Salen tubos, perfiles y películas.</p>,
      <div key="b">
        <p>En el <strong>soplado</strong>, el aire hincha un tubo caliente contra el molde.</p>
        <Note tone="purple">Si el perímetro se hace el doble, la pared queda en la mitad.</Note>
      </div>,
    ],
    scene: (beat) => <ShapingScene beat={beat} />,
  },
  {
    eyebrow: "materiales y usos",
    title: "Cada plástico, a lo suyo",
    say: "Antes de mirar el nombre, piensa qué necesita la pieza.",
    doubt: ["¿Qué diferencia hay entre LDPE y HDPE?", "Los dos son polietileno. El LDPE, de baja densidad, es flexible y se usa en bolsas. El HDPE, o PEAD, es más rígido y se usa en botellas y tubos."],
    steps: [
      <p key="a">Los <strong>termoplásticos</strong> son los más usados. El polietileno, PE, es el primero, y le siguen el PVC y el polipropileno.</p>,
      <p key="b">Los <strong>termoestables</strong> sirven donde hay calor o hace falta rigidez. Los <strong>elastómeros</strong>, donde hay que sellar o amortiguar.</p>,
    ],
    scene: (beat) => <UsesScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "soplar una botella",
  title: "De tubo a botella",
  say: "Hacen falta tres cosas: que se ablande, que no se queme y que quede bastante pared.",
  pista: "El perímetro crece igual que el diámetro. Compara 25 con 100.",
  lead: <>Un tubo de 25&nbsp;mm de diámetro se hincha hasta 100&nbsp;mm. Consigue una botella con 0,5&nbsp;mm de pared.</>,
  hint: "Elige el material, la temperatura y la pared del tubo. PEAD es polietileno de alta densidad.",
  action: "Soplar",
  scene: (state, change) => <BlowScene state={state} change={change} />,
};

export default function L28Plasticos() {
  return <Leccion2 id="tec2b-28" title="Termoplásticos, termoestables y elastómeros" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { mat: 3, heat: 3, tube: 4 })} check={checkBottle} hojas={HOJAS} reto={RETO} />;
}
