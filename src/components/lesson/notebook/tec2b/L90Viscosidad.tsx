"use client";

import { TPAL } from "../tec1/dibujo-tec";
import { Tabla } from "../tec1b/sostenible";
import { Flecha } from "../tec3/electronica";
import { T } from "../tec3/hoja";
import { n } from "../tec3/piezas";
import { Linea, Zona, en, type Plano, type Punto } from "./aleaciones";
import { ACEITE } from "./fluidos";
import { P, R, bien, crear, hoja, mal, type Sel } from "./montaje";
import { Cota } from "./principios";

/** Tecnología Industrial II · 09 Automatismos oleohidráulicos · 2. Viscosidad e índice de viscosidad. */

const GRADO = [22, 46, 100] as const;
const CAIDA = [0.03, 0.022, 0.017] as const;
/** Modelo sencillo: viscosidad en cSt a `t` °C de un aceite que tiene `grade` cSt a 40 °C. */
export const visc = (grade: number, k: number, t: number) => grade * 10 ** (-k * (t - 40));
type K = "g" | "iv";
export function checkOil({ g, iv }: Sel<K>) {
  const [cold, hot] = [visc(GRADO[g], CAIDA[iv], -5), visc(GRADO[g], CAIDA[iv], 70)];
  if (cold > 300 && hot < 12) return mal(`Falla en los dos extremos: ${n(cold, 0)} cSt en frío y ${n(hot, 1)} en caliente. Un índice tan bajo hace que cambie demasiado.`);
  if (cold > 300) return mal(`A −5 °C tiene ${n(cold, 0)} cSt: es tan espeso que la bomba casi no lo mueve.`);
  if (hot < 12) return mal(`A 70 °C baja a ${n(hot, 1)} cSt: es tan fluido que se escapa por las juntas y no lubrica.`);
  return bien(`A −5 °C tiene ${n(cold, 0)} cSt y a 70 °C, ${n(hot, 1)}. Un índice alto lo mantiene dentro de los límites todo el año.`);
}
const G: Plano = { x: 62, y: 236, w: 170, h: 176, x0: -10, x1: 75, y0: 0, y1: 3.4 };
const curva = (grade: number, k: number): Punto[] => [-10, 75].map((t) => [t, Math.log10(visc(grade, k, t))] as const);
const Ejes = ({ p }: { p: Plano }) => (
  <>
    <P d={`M${p.x},${p.y - p.h} V${p.y} H${p.x + p.w}`} />
    {[10, 100, 1000].map((v) => <T key={v} x={p.x - 6} y={en(p, p.x0, Math.log10(v))[1] + 5} size={15} anchor="end" color={TPAL.muted}>{String(v)}</T>)}
    {[0, 40, 70].map((t) => <T key={t} x={en(p, t, 0)[0]} y={p.y + 19} size={15} color={TPAL.muted}>{String(t)}</T>)}
  </>
);

export default crear<K>({
  id: "tec2b-90",
  title: "Viscosidad e índice de viscosidad",
  hojas: [
    hoja("Rozamiento interno", "Lo que cuesta fluir", "Compara la miel con el agua. Eso es la viscosidad.", [
      ["La **viscosidad** mide el rozamiento interno de un fluido: lo que se resiste a fluir. En los líquidos **baja al calentarlos**."],
      ["Un aceite demasiado **espeso** gasta potencia y frena la máquina. Uno demasiado **fluido** se escapa por las juntas y no lubrica.", "Hay que buscar el punto medio a la temperatura de trabajo."],
    ], [
      ["Dos bolas que caen a la vez", <>
        {[["fluido", 210, "#fdebc8"], ["viscoso", 120, TPAL.copperMid]].map(([name, y, f], k) => (
          <g key={String(name)}>
            <R x={110 + k * 180} y={60} w={80} h={180} f={String(f)} sw={3} rx={6} />
            <circle cx={150 + k * 180} cy={Number(y)} r={14} fill={TPAL.steelDark} stroke={TPAL.ink} strokeWidth={2} />
            <T x={150 + k * 180} y={272} size={22} bold>{String(name)}</T>
          </g>
        ))}
        <T x={240} y={42} size={20} color={TPAL.muted}>dos bolas soltadas a la vez</T>
      </>],
      ["Ni espeso ni demasiado fluido", <Tabla key="t" x={30} y={70} cols={["aceite", "qué pasa"]} widths={[150, 270]} rowH={54} size={21} rows={[["muy espeso", "gasta potencia"], ["muy fluido", "fugas y desgaste"]]} />],
    ]),
    hoja("Ley de Newton", "Capas que resbalan", "Imagina una baraja: al empujar la carta de arriba, las de abajo se quedan atrás.", [
      ["Entre una placa que se mueve y otra quieta, el aceite resbala por capas. La fuerza crece con la superficie y la velocidad, y baja con el espesor:", "=F = \\mu\\,S\\,\\dfrac{\\Delta v}{\\Delta y}", "**μ** es la viscosidad **dinámica**. Dividida entre la densidad da la **cinemática**, ν = μ/d."],
      ["Un pistón de 250 mm entra 3 m en un cilindro con **0,125 mm** de holgura por lado. A 10 m/min, con μ = 3,4 poises (0,34 Pa·s):", "=F = 0{,}34\\cdot 2{,}36\\cdot\\dfrac{0{,}167}{0{,}000125} \\approx 1\\,070\\ \\text{N}", "La viscosidad se mide por el tiempo que tarda el aceite en pasar por un orificio: grados Engler o segundos Saybolt."],
    ], [
      ["Capas de aceite entre dos placas", <>
        <R x={60} y={60} w={340} h={22} f={TPAL.steelMid} />
        <R x={60} y={220} w={340} h={22} f={TPAL.steelMid} />
        <R x={60} y={84} w={340} h={134} f="#fdebc8" s="none" />
        {[0, 1, 2, 3].map((k) => <Flecha key={k} x1={150} y1={102 + k * 32} x2={310 - k * 42} y2={102 + k * 32} color={TPAL.copperDark} width={4} head={8} />)}
        <Flecha x1={350} y1={44} x2={440} y2={44} color={TPAL.accent} width={5} head={10} />
        <T x={330} y={50} size={22} bold color={TPAL.accent}>F</T>
        <T x={230} y={272} size={21}>placa quieta</T>
        <Cota x1={96} y1={86} x2={96} y2={216} text="Δy" tx={108} ty={158} anchor="start" />
      </>],
      ["Pistón con una película de aceite", <>
        <R x={90} y={80} w={260} h={150} f={TPAL.steelMid} sw={3} />
        <R x={90} y={98} w={260} h={114} f={ACEITE} s={TPAL.copperDark} />
        <R x={40} y={108} w={310} h={94} f="#ffffff" sw={3} />
        <T x={190} y={162} size={22} bold>pistón</T>
        <Flecha x1={270} y1={155} x2={336} y2={155} color={TPAL.accent} width={5} head={10} />
        <T x={410} y={112} size={20} bold color={TPAL.copperDark}>0,125 mm</T>
        <P d="M366,106 L346,103" s={TPAL.copperDark} w={1.8} />
        <T x={230} y={272} size={22} bold color={TPAL.accent}>roza con 1 070 N</T>
      </>],
    ]),
    hoja("Índice de viscosidad", "Que no cambie con el tiempo que hace", "Busca la curva más tumbada.", [
      ["El **índice de viscosidad** (IV) dice cuánto cambia la viscosidad con la temperatura. Un IV **alto** cambia **poco**. La escala se fijó con dos aceites: uno de IV 0, muy sensible, y otro de IV 100."],
      ["En una máquina al aire libre interesa un IV alto. En hidráulica se recomienda **75 o más**. Si la temperatura no cambia, el índice da igual.", "Un multigrado como el **SAE 20W-50** se consigue con aditivos."],
    ], [
      ["Viscosidad y temperatura con dos índices", (() => {
        const p = { ...G, x: 90, w: 270, y: 230, h: 170 };
        return (
          <>
            <Ejes p={p} />
            <Linea p={p} pts={curva(46, 0.03)} color={TPAL.warn} />
            <Linea p={p} pts={curva(46, 0.017)} color={TPAL.ok} />
            <T x={420} y={112} size={20} bold color={TPAL.ok}>IV alto</T>
            <T x={186} y={76} size={20} bold color={TPAL.warn}>IV bajo</T>
            <T x={80} y={42} size={18} bold anchor="start">viscosidad</T>
            <T x={360} y={272} size={18} bold anchor="end">temperatura, en °C</T>
          </>
        );
      })()],
      ["Qué índice hace falta", <Tabla key="t" x={30} y={70} cols={["máquina", "índice"]} widths={[250, 160]} rowH={54} size={21} rows={[["excavadora", "alto"], ["prensa en una nave", "75 o más"], ["temperatura fija", "da igual"]]} />],
    ]),
  ],
  eyebrow: "Elige el aceite",
  reto: "Una grúa en invierno y en verano",
  say: "Mira los dos extremos de la curva a la vez, no solo uno.",
  pista: "Para que quepa entre los dos límites, la curva debe ser lo más tumbada posible. Después ajusta el grado.",
  lead: "Una grúa trabaja entre −5 y 70 °C. En todo ese margen, su aceite debe tener entre 12 y 300 cSt (mm²/s).",
  hint: "Elige el grado, que es la viscosidad a 40 °C, y el índice de viscosidad. La curva se dibuja con tu elección.",
  action: "Probar un año",
  inicial: { g: 2, iv: 0 },
  filas: [["g", "Viscosidad a 40 °C", "grado", ["22", "46", "100"]], ["iv", "Índice de viscosidad", "índice", ["50", "100", "150"]]],
  caption: "Viscosidad y temperatura",
  panel: "Extremos",
  pruebas: ({ g, iv }) => {
    const [cold, hot] = [visc(GRADO[g], CAIDA[iv], -5), visc(GRADO[g], CAIDA[iv], 70)];
    return [["A −5 °C; ≤ 300", n(cold, 0), cold <= 300], ["A 70 °C; ≥ 12", n(hot, 1), hot >= 12]];
  },
  parado: "Sin probar",
  estado: (_, ok) => (ok ? "Vale todo el año" : "Se sale de la franja"),
  placa: ["Aceite adecuado", "No vale"],
  check: checkOil,
  dibujo: ({ g, iv }, { tested, ok }) => (
    <>
      <Zona p={G} pts={[[-10, Math.log10(12)], [75, Math.log10(12)], [75, Math.log10(300)], [-10, Math.log10(300)]]} fill={TPAL.okSoft} />
      <Ejes p={G} />
      <Linea p={G} pts={curva(GRADO[g], CAIDA[iv])} color={tested ? (ok ? TPAL.ok : TPAL.warn) : TPAL.copperMid} />
      {[-5, 70].map((t) => {
        const [x, y] = en(G, t, Math.log10(visc(GRADO[g], CAIDA[iv], t)));
        return <circle key={t} cx={x} cy={y} r={5.5} fill={TPAL.accent} />;
      })}
    </>
  ),
});
