"use client";

import { TPAL } from "../tec1/dibujo-tec";
import { Tabla } from "../tec1b/sostenible";
import { T } from "../tec3/hoja";
import { Ec, Puerta } from "./logica";
import { P, R, bien, crear, hoja, mal, type Sel } from "./montaje";

/** Tecnología Industrial II · 12 Circuitos combinacionales · 6. Postulados, teoremas y leyes de Morgan. */

type K = "e1" | "e2" | "e3" | "e4";
export function checkSimplify({ e1, e2, e3, e4 }: Sel<K>) {
  if (e1 !== 0) return mal("a + a·b: si a vale 1, la salida ya es 1; si vale 0, el producto también es 0. La b no pinta nada.");
  if (e2 !== 2) return mal(e2 === 0 ? "En la segunda, prueba con a = 0 y b = 1: el producto vale 1 y a vale 0. No es lo mismo." : "En la segunda, prueba con a = 1 y b = 0: la salida vale 1 y b vale 0.");
  if (e3 !== 0) return mal("Negar una suma es multiplicar las negadas. Con a = 1 y b = 0, la suma vale 1 y negada, 0. Una OR con las entradas negadas daría 1.");
  if (e4 !== 1) return mal("Negar un producto es sumar las negadas. Con a = 1 y b = 0, el producto vale 0 y negado, 1. Una AND con las entradas negadas daría 0.");
  return bien("Dos expresiones se quedan en casi nada, y las otras dos cambian de puerta gracias a De Morgan.");
}

export default crear<K>({
  id: "tec2b-126",
  title: "Postulados, teoremas y leyes de Morgan",
  hojas: [
    hoja("Con ceros y unos", "Las reglas básicas", "Pruébalas con 0 y con 1: no hay más casos.", [
      ["Sumar 0 o multiplicar por 1 **no cambia nada**. Sumar 1 da siempre **1** y multiplicar por 0, siempre **0**."],
      ["Repetir no aporta: a + a = a, y a·a = a. Y una variable con su **contraria** da los extremos:", "=a + \\overline{a} = 1 \\qquad a\\cdot\\overline{a} = 0"],
    ], [
      ["Reglas con cero y uno", <>{[["a + 0 = a", "a·1 = a"], ["a + 1 = 1", "a·0 = 0"]].map((r, i) => r.map((t, k) => <g key={t}><R x={40 + k * 210} y={70 + i * 96} w={190} h={70} f={i ? TPAL.accentSoft : TPAL.blueprintSoft} s={i ? TPAL.accent : TPAL.blueprint} sw={3} rx={8} /><Ec x={135 + k * 210} y={114 + i * 96} text={t} size={28} /></g>))}</>],
      ["Una variable y su contraria", <>
        <P d="M50,150 H130 M130,150 V100 H180 M130,150 V200 H180 M184,100 L232,72 M184,200 H236 M240,100 H290 V150 H370 M240,200 H290 V150" w={4} />
        <T x={210} y={56} size={24} bold color={TPAL.accent}>a</T><Ec x={210} y={244} text="{a}" size={24} color={TPAL.warn} />
        <T x={420} y={158} size={22} bold color={TPAL.ok}>siempre 1</T>
      </>],
    ]),
    hoja("Simplificar", "Quitar lo que sobra", "Menos letras, menos puertas.", [
      ["**Factor común**: a·b + a·c = a·(b + c). Y la **absorción**:", "=a + a\\cdot b = a", "Si a es 1, el resultado ya es 1; b no decide nada."],
      ["Otra muy útil:", "=a + \\overline{a}\\cdot b = a + b", "Si a es 1, listo. Si es 0, su contraria es 1 y queda b."],
    ], [
      ["Tres puertas se quedan en dos", <>
        <Puerta x={90} y={84} g="AND" k={1.2} /><Puerta x={90} y={188} g="AND" k={1.2} /><Puerta x={210} y={136} g="OR" k={1.2} />
        <P d="M143,84 V125 H162 M143,188 V147 H162" w={2.8} />
        <T x={330} y={144} size={34} bold color={TPAL.accent}>=</T>
        <Ec x={150} y={260} text="a·b + a·c" size={24} /><Ec x={410} y={144} text="a·(b + c)" size={25} color={TPAL.accent} />
      </>],
      ["Comprobación por tabla", <Tabla key="t" x={60} y={46} cols={["b", "a", "a + no a·b", "a + b"]} widths={[60, 60, 140, 100]} rowH={46} size={22} rows={[["0", "0", "0", "0"], ["0", "1", "1", "1"], ["1", "0", "1", "1"], ["1", "1", "1", "1"]]} />],
    ]),
    hoja("De Morgan", "Partir la barra", "Al romper la barra, el signo cambia.", [
      ["**Negar una suma** es multiplicar las negadas. **Negar un producto** es sumarlas:", "=\\overline{a + b} = \\overline{a}\\cdot\\overline{b} \\qquad \\overline{a\\cdot b} = \\overline{a} + \\overline{b}"],
      ["En la vida diaria: «no es cierto que llueva o nieve» es «no llueve **y** no nieva». Sirven para cambiar unas puertas por otras."],
    ], [
      ["La barra se parte y el signo cambia", <><Ec x={140} y={120} text="{a + b}" size={34} /><T x={240} y={120} size={30} bold>=</T><Ec x={340} y={120} text="{a}·{b}" size={34} color={TPAL.accent} /><Ec x={140} y={214} text="{a·b}" size={34} /><T x={240} y={214} size={30} bold>=</T><Ec x={340} y={214} text="{a} + {b}" size={34} color={TPAL.accent} /></>],
      ["Dos circuitos equivalentes", <>
        <Puerta x={110} y={150} g="NOR" k={1.7} /><T x={230} y={160} size={34} bold color={TPAL.accent}>=</T>
        <Puerta x={300} y={116} g="NOT" k={1.05} /><Puerta x={300} y={184} g="NOT" k={1.05} /><Puerta x={400} y={150} g="AND" k={1.2} />
        <P d="M346,116 V139 H352 M346,184 V161 H352" w={2.8} />
      </>],
    ]),
  ],
  eyebrow: "Simplifica",
  reto: "Cuatro circuitos con piezas de más",
  say: "Si dudas, prueba con a = 1 y b = 0. Un solo caso descarta mucho.",
  pista: "En las dos primeras, pregúntate si b cambia algo. En las otras, parte la barra.",
  lead: "Sustituye cada expresión por otra equivalente más sencilla. En la 3 y la 4 las entradas llegan ya negadas: elige solo la puerta.",
  hint: "Elige una opción para cada expresión.",
  action: "Comparar tablas",
  inicial: { e1: 2, e2: 0, e3: 1, e4: 0 },
  filas: [["e1", "Expresión 1", "expresión 1", ["a", "b", "a + b"]], ["e2", "Expresión 2", "expresión 2", ["a", "b", "a + b"]], ["e3", "Puerta para la 3", "expresión 3", ["AND", "OR"]], ["e4", "Puerta para la 4", "expresión 4", ["AND", "OR"]]],
  caption: "Las cuatro expresiones",
  parado: "Sin comparar",
  estado: (_, ok) => (ok ? "Las tablas coinciden" : "Alguna tabla no coincide"),
  check: checkSimplify,
  dibujo: ({ e1, e2, e3, e4 }) => (
    <>
      {["a + a·b", "a + {a}·b", "{a + b}", "{a·b}"].map((t, k) => (
        <g key={t}>
          <T x={26} y={66 + k * 58} size={18} bold color={TPAL.muted}>{String(k + 1)}</T>
          <Ec x={82} y={67 + k * 58} text={t} size={22} />
          <T x={138} y={66 + k * 58} size={20} bold color={TPAL.muted}>=</T>
          <Ec x={188} y={67 + k * 58} text={[["a", "b", "a + b"][e1], ["a", "b", "a + b"][e2], e3 ? "{a} + {b}" : "{a}·{b}", e4 ? "{a} + {b}" : "{a}·{b}"][k]} size={22} color={TPAL.accent} />
        </g>
      ))}
    </>
  ),
});
