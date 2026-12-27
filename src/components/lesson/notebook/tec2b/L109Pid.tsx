"use client";

import { TPAL } from "../tec1/dibujo-tec";
import { Tabla } from "../tec1b/sostenible";
import { Flecha } from "../tec3/electronica";
import { T } from "../tec3/hoja";
import { n } from "../tec3/piezas";
import { Caja } from "../tec4/control";
import { Curvas, segundo } from "./lazo";
import { P, bien, crear, hoja, mal, type Sel } from "./montaje";

/** Tecnología Industrial II · 10 Sistemas automáticos · 11. Acciones integral, derivativa y PID. */

const KPS = [1, 6, 12] as const;
const TI = [0, 12, 2] as const;
const TD = [0, 0.5] as const;
type K = "p" | "i" | "d";
/** Respuesta a un escalón de un proceso con retardos de 5, 1 y 0,5 s y un regulador PID. */
export function response(kp: number, ti: number, td: number, seconds = 40, dt = 0.01) {
  let [a, b, c, sum] = [0, 0, 0, 0];
  const out: number[] = [];
  for (let k = 0; k <= seconds / dt; k += 1) {
    const e = 1 - c;
    if (ti) sum += (e * dt) / ti;
    const u = kp * (e + sum - (td * (b - c)) / 0.5);
    out.push(c);
    a += dt * (u - a);
    b += (dt * (a - b)) / 5;
    c += (dt * (b - c)) / 0.5;
    if (Math.abs(c) > 1e3) c = Math.sign(c) * 1e3;
  }
  return out;
}
/** Error final, sobreoscilación (las dos en %) y tiempo de asentamiento al 5 %, en segundos. */
export function measure(out: readonly number[], dt = 0.01) {
  const end = out[out.length - 1];
  let last = 0;
  out.forEach((v, k) => { if (Math.abs(v - 1) > 0.05) last = k; });
  return { error: Math.abs(1 - end) * 100, peak: Math.max(0, (Math.max(...out) - 1) * 100), time: last * dt };
}
const CASO = KPS.map((kp) => TI.map((ti) => TD.map((td) => { const out = response(kp, ti, td); return { ...measure(out), pts: out.filter((_, k) => k % 10 === 0 && k <= 2000) }; })));
export const caseOf = ({ p, i, d }: Sel<K>) => CASO[p][i][d];
export function checkPid(s: Sel<K>) {
  const r = caseOf(s);
  if (s.i === 0) return mal("Sin acción integral queda un error permanente: el dron no llega a la altura pedida.");
  if (r.peak > 200) return mal("Demasiada ganancia con una integral tan rápida: las oscilaciones crecen y el dron se cae.");
  if (r.peak > 10) return mal(`El dron se pasa un ${n(r.peak, 0)} %. ${s.i === 2 ? "Un tiempo integral tan corto es demasiada acción integral." : s.d === 0 ? "Le falta alguien que frene: la acción derivativa." : "Baja un poco la ganancia."}`);
  if (r.time > 8) return mal("Llega sin pasarse, pero tarda demasiado. Hace falta más ganancia.");
  return bien(`Sin error final, se pasa solo un ${n(r.peak, 0)} % y se asienta en ${n(r.time, 1)} s. Cada acción ha hecho su parte.`);
}

export default crear<K>({
  id: "tec2b-109",
  title: "Acciones integral, derivativa y PID",
  hojas: [
    hoja("Acción integral", "Memoria del error", "Mientras quede un poco de error, sigue empujando.", [
      ["La **acción integral** va **sumando** el error con el tiempo. Mientras haya error, la válvula **sigue moviéndose**. Solo se detiene cuando el error es cero.", "=S_i = \\dfrac{1}{t_i}\\int E\\,dt"],
      ["Por eso **elimina el offset** de la proporcional. Con un tiempo integral **corto** actúa mucho: corrige antes, pero puede **oscilar**. Siempre va con la P: es el regulador **PI**."],
    ], [
      ["Mientras hay error, la salida crece", <>
        <Curvas p={{ x: 60, y: 130, w: 330, h: 74, x0: 0, x1: 10, y0: 0, y1: 1.2 }} xn="" yn="error" curvas={[[(t) => (t < 5 ? 1 : 0), TPAL.warn]]} />
        <Curvas p={{ x: 60, y: 260, w: 330, h: 74, x0: 0, x1: 10, y0: 0, y1: 1.2 }} xn="tiempo" yn="acción integral" curvas={[[(t) => Math.min(1, t / 5), TPAL.accent]]} />
      </>],
      ["Con integral desaparece el offset", <>
        <Curvas p={{ x: 50, y: 240, w: 280, h: 180, x0: 0, x1: 10, y0: 0, y1: 1.3 }} xn="tiempo" target={1} curvas={[[(t) => 0.75 * (1 - Math.exp(-1.2 * t)), TPAL.warn], [(t) => 1 - Math.exp(-0.7 * t) * (1 + 0.1 * t), TPAL.ok]]} />
        <T x={396} y={96} size={22} bold color={TPAL.ok}>PI</T>
        <T x={396} y={144} size={22} bold color={TPAL.warn}>solo P</T>
      </>],
    ]),
    hoja("Acción derivativa", "Adelantarse", "Si te acercas muy deprisa a un semáforo, frenas antes de llegar.", [
      ["La **acción derivativa** mira la **rapidez** con que cambia la medida y se opone a ella. Frena antes de llegar y así **quita oscilación**.", "=S_d = t_d\\,\\dfrac{dM}{dt}"],
      ["Si nada cambia, no hace nada. Por eso **nunca va sola**. Es útil en procesos lentos, pero amplifica el ruido de la medida: en exceso, provoca sacudidas."],
    ], [
      ["Derivada grande donde la curva sube deprisa", <>
        <Curvas p={{ x: 60, y: 240, w: 340, h: 180, x0: 0, x1: 6, y0: 0, y1: 1.2 }} xn="tiempo" yn="medida" target={1} curvas={[[(t) => 1 - Math.exp(-t), TPAL.blueprint]]} />
        <Flecha x1={78} y1={196} x2={122} y2={112} color={TPAL.accent} width={5} head={10} />
        <Flecha x1={280} y1={84} x2={360} y2={80} color={TPAL.accent} width={5} head={10} />
        <T x={196} y={196} size={21} bold color={TPAL.accent}>frena mucho</T>
        <T x={320} y={124} size={21} bold color={TPAL.accent}>casi nada</T>
      </>],
      ["Con derivada oscila menos", <>
        <Curvas p={{ x: 50, y: 240, w: 280, h: 180, x0: 0, x1: 10, y0: 0, y1: 1.7 }} xn="tiempo" target={1} curvas={[[segundo(0.2, 2), TPAL.warn], [segundo(0.65, 2), TPAL.ok]]} />
        <T x={396} y={92} size={22} bold color={TPAL.warn}>PI</T>
        <T x={396} y={148} size={22} bold color={TPAL.ok}>PID</T>
      </>],
    ]),
    hoja("El PID", "Las tres juntas", "La P reacciona, la I no se conforma y la D pone calma.", [
      ["El regulador **PID** suma las tres acciones:", "=G(s) = K_p\\left(1 + \\dfrac{1}{t_i\\,s} + t_d\\,s\\right)"],
      ["Para ajustarlo se empieza casi sin integral ni derivada. Se sube la **P** hasta que responda deprisa. Se añade **I** hasta que desaparezca el error y, si oscila, algo de **D**.", "Poca acción: lento y con error. Demasiada: oscila."],
    ], [
      ["Las tres acciones se suman", <>
        <P d="M40,150 H90 M90,60 V240 M90,60 H160 M90,150 H160 M90,240 H160 M290,60 H360 V130 M290,150 H340 M290,240 H360 V170" w={3} />
        {[["P; ahora", 60, TPAL.blueprint, TPAL.blueprintSoft], ["I; lo pasado", 150, TPAL.accent, TPAL.accentSoft], ["D; lo que viene", 240, TPAL.copperDark, TPAL.copperLight]].map(([t, y, c, f]) => <Caja key={String(t)} x={225} y={Number(y)} w={154} h={52} text={String(t)} color={String(c)} fill={String(f)} size={20} />)}
        <circle cx={360} cy={150} r={20} fill="#ffffff" stroke={TPAL.ink} strokeWidth={3} />
        <P d="M350,150 H370 M360,140 V160" w={3} />
        <Flecha x1={382} y1={150} x2={446} y2={150} width={3} head={8} />
      </>],
      ["Qué corrige cada acción", <Tabla key="t" x={30} y={56} cols={["acción", "poca", "demasiada"]} widths={[100, 170, 150]} rowH={50} size={21} rows={[["P", "lento", "oscila"], ["I", "queda error", "oscila"], ["D", "no frena", "sacudidas"]]} />],
    ]),
  ],
  eyebrow: "Ajusta el PID",
  reto: "Un dron que clave la altura",
  say: "Cada acción arregla un defecto. Mira cuál tienes en la curva.",
  pista: "Sin integral queda error. Con un tiempo integral corto, oscila. Si se pasa, prueba con la derivada.",
  lead: "El dron debe llegar a su altura sin error final, pasándose un 10 % como mucho y en menos de 8 s.",
  hint: "Elige la ganancia y los tiempos de la acción integral y la derivativa.",
  action: "Despegar",
  inicial: { p: 0, i: 0, d: 0 },
  filas: [["p", "Ganancia", "ganancia", ["1", "6", "12"]], ["i", "Tiempo integral, en s", "tiempo integral", ["Sin I", "12", "2"]], ["d", "Acción derivativa", "acción derivativa", ["Sin D", "Con D"]]],
  caption: "Altura del dron",
  panel: "El vuelo",
  pruebas: (s) => {
    const r = caseOf(s);
    const loco = r.peak > 200;
    return [["Error final", s.i === 0 ? `${n(100 / (1 + KPS[s.p]), 0)} %` : loco ? "se cae" : "ninguno", s.i > 0 && !loco], ["Se pasa ≤ 10 %", loco ? "se cae" : `${n(r.peak, 0)} %`, r.peak <= 10], ["Tarda ≤ 8 s", s.i === 0 || loco ? "no llega" : `${n(r.time, 1)} s`, s.i > 0 && r.time <= 8]];
  },
  parado: "Dron en el suelo",
  estado: (_, ok) => (ok ? "Altura clavada" : "El vuelo no sirve"),
  placa: ["Bien ajustado", "Reajusta"],
  check: checkPid,
  dibujo: (s, { tested }) => (
    <Curvas p={{ x: 34, y: 250, w: 194, h: 175, x0: 0, x1: 20, y0: 0, y1: 1.9 }} xn="20 s" yn="altura" size={16} target={1} banda={[0.95, 1.05]} curvas={tested ? [[(t) => caseOf(s).pts[Math.round(t * 10)], TPAL.accent]] : []} />
  ),
});
