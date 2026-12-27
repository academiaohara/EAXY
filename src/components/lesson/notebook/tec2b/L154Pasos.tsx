"use client";

import { TPAL } from "../tec1/dibujo-tec";
import { Tabla } from "../tec1b/sostenible";
import { T } from "../tec3/hoja";
import { Crono } from "./logica";
import { Cil, Programa } from "./maquina";
import { P, R, bien, crear, hoja, mal, type Sel } from "./montaje";

/** Tecnología Industrial II · 14 El ordenador y el microprocesador · 13. Un programa por pasos. */

type K = "y1" | "y2" | "y3" | "y4";
const ORD = ["SET", "RESET", "nada"] as const;
/** Bobinas al llegar al paso 1: A bajado y el impulso de retroceso de C todavía puesto. */
const ANTES = { y1: 1, y2: 0, y3: 0, y4: 1 } as const;
const tras = (k: K, orden: number) => (orden === 2 ? ANTES[k] : orden ? 0 : 1);
/** ¿Qué hace cada cilindro? A y B tienen muelle; C, una válvula de dos bobinas que solo obedece si hay una sola activa. */
export function moves(s: Sel<K>) {
  const [y1, y2, y3, y4] = (["y1", "y2", "y3", "y4"] as const).map((k) => tras(k, s[k]));
  return { a: y1 === 1, b: y2 === 1, c: y3 === 1 && y4 === 0, pelea: y3 === 1 && y4 === 1 };
}
export function checkStep(s: Sel<K>) {
  const { a, b, c, pelea } = moves(s);
  if (!a) return mal("Con RESET en Y1, el muelle sube el cilindro A y la pieza queda suelta mientras se perfila.");
  if (!b) return mal("El cilindro B no avanza: su válvula vuelve sola con el muelle si nadie activa Y2.");
  if (pelea) return mal("Y3 e Y4 están activas a la vez: la válvula de C recibe dos órdenes contrarias y no cambia. Falta quitar la que quedó del ciclo anterior.");
  if (!c) return mal("El cilindro C no avanza: hay que activar Y3, su bobina de avance.");
  if (s.y1 === 0) return mal("Funciona, pero sobra una orden: Y1 ya estaba activa, y SET la mantiene hasta que llegue un RESET.");
  return bien("B y C avanzan a la vez y A sigue apretando. Y1 no se toca: lo que se activa con SET se queda así hasta su RESET.");
}

export default crear<K>({
  id: "tec2b-154",
  title: "Un programa por pasos",
  hojas: [
    hoja("La máquina", "Una perfiladora de chapa", "Una pieza, tres cilindros y una mano que proteger.", [
      ["Se coloca la chapa a mano. El detector **B1** la ve y la barrera de luz **B2** comprueba que la mano **ya no está**. El cilindro **A** baja y sujeta."],
      ["Entonces **B y C** avanzan a la vez y dan la forma. Después se retiran los dos y, al final, sube A."],
    ], [
      ["A baja y sujeta", <><Cil x={240} y={106} rot={90} text="A" out={52} color={TPAL.warn} fill={TPAL.warnSoft} /><Cil x={122} y={186} text="B" /><Cil x={358} y={186} rot={180} text="C" color={TPAL.ok} fill={TPAL.okSoft} /><R x={200} y={170} w={80} h={34} f={TPAL.steelMid} s={TPAL.steelDark} /><P d="M40,206 H440" w={4} /><T x={240} y={250} size={23} bold color={TPAL.warn}>paso 0</T></>],
      ["B y C dan la forma", <><Cil x={240} y={106} rot={90} text="A" out={52} color={TPAL.warn} fill={TPAL.warnSoft} /><Cil x={122} y={186} text="B" out={66} /><Cil x={358} y={186} rot={180} text="C" out={66} color={TPAL.ok} fill={TPAL.okSoft} /><R x={200} y={170} w={80} h={34} f={TPAL.steelMid} s={TPAL.steelDark} /><P d="M40,206 H440" w={4} /><T x={240} y={250} size={23} bold color={TPAL.blueprint}>paso 1</T></>],
    ]),
    hoja("STEP", "Un paso, una condición", "Se traduce el Grafcet, etapa a etapa.", [
      ["Algunos autómatas tienen la instrucción **STEP**: el programa se queda en ese paso hasta que se cumple el **IF** y entonces ejecuta lo que sigue a **THEN**."],
      ["Para bajar A se pide pieza (**B1**), mano fuera (**N B2**, es decir, B2 a cero) y los tres cilindros recogidos (**B3, B5, B7**)."],
    ], [
      ["La forma de un paso", <Programa key="p" x={90} y={80} w={300} row={46} size={25} lineas={["STEP nombre", "IF condición", "THEN orden"]} />],
      ["Paso 0: bajar A", <Programa key="p" x={70} y={50} w={340} row={42} size={25} lineas={["STEP AVANZAR_A", "IF B1 AND N B2", "AND B3 AND B5 AND B7", "THEN SET Y1"]} />],
    ]),
    hoja("SET y RESET", "Órdenes que se quedan", "Como un interruptor, no como un timbre.", [
      ["**SET** activa una salida y la deja activa aunque el programa pase a otro paso. **RESET** la apaga. Es una **memoria**."],
      ["A y B tienen válvula con **muelle**: RESET basta para que vuelvan. C tiene una válvula de **dos bobinas**: Y3 lo saca e Y4 lo mete. Antes de activar una hay que **apagar la otra**."],
    ], [
      ["SET y RESET de Y1", <Crono key="c" x={130} y={100} w={40} gap={72} h={36} size={22} filas={[["SET", [0, 1, 0, 0, 0, 0, 0], TPAL.ok], ["RESET", [0, 0, 0, 0, 0, 1, 0], TPAL.warn], ["Y1", [0, 1, 1, 1, 1, 0, 0], TPAL.accent]]} />],
      ["Qué mueve cada bobina", <Tabla key="t" x={40} y={56} cols={["cilindro", "sale con", "vuelve con"]} widths={[120, 120, 160]} rowH={50} size={23} rows={[["A", "Y1", "muelle"], ["B", "Y2", "muelle"], ["C", "Y3", "Y4"]]} />],
    ]),
  ],
  eyebrow: "Programa el paso 1",
  reto: "Que avancen B y C",
  say: "Mira qué bobinas están activas antes de escribir nada.",
  pista: "Lo que ya está bien no necesita orden.",
  lead: "A está abajo sujetando la chapa. Y1 e Y4 siguen activas de los pasos anteriores. Escribe las órdenes para que B y C avancen, sin que sobre ninguna.",
  hint: "Elige la orden de cada bobina.",
  action: "Ejecutar el paso",
  inicial: { y1: 1, y2: 0, y3: 0, y4: 2 },
  filas: [["y1", "Y1; baja A", "Y1", ORD], ["y2", "Y2; avanza B", "Y2", ORD], ["y3", "Y3; avanza C", "Y3", ORD], ["y4", "Y4; retrocede C", "Y4", ORD]],
  caption: "Paso 1 de la perfiladora",
  panel: "Los cilindros",
  pruebas: (s) => { const { a, b, c } = moves(s); return [["A sujeta", a ? "sí" : "se suelta", a], ["B y C avanzan", b && c ? "los dos" : b ? "solo B" : c ? "solo C" : "ninguno", b && c]]; },
  parado: "Al empezar el paso",
  estado: (_, ok) => (ok ? "Chapa perfilada" : "El paso no sale bien"),
  check: checkStep,
  dibujo: (s, { tested }) => {
    const mv = tested ? moves(s) : { a: true, b: false, c: false };
    const k = 0.62;
    return (
      <>
        <g transform={`translate(-28 40) scale(${k})`}>
          <Cil x={240} y={76} rot={90} text="A" out={mv.a ? 72 : 20} color={TPAL.warn} fill={TPAL.warnSoft} /><Cil x={130} y={176} text="B" out={mv.b ? 60 : 12} /><Cil x={350} y={176} rot={180} text="C" out={mv.c ? 60 : 12} color={TPAL.ok} fill={TPAL.okSoft} />
          <R x={200} y={160} w={80} h={34} f={TPAL.steelMid} s={TPAL.steelDark} /><P d="M54,196 H426" w={4} />
        </g>
        {(["y1", "y2", "y3", "y4"] as const).map((key, i) => {
          const on = tested ? tras(key, s[key]) : ANTES[key];
          return <g key={key}><circle cx={44 + i * 52} cy={208} r={17} fill={on ? TPAL.accentSoft : "#ffffff"} stroke={on ? TPAL.accent : TPAL.steelMid} strokeWidth={2.6} /><T x={44 + i * 52} y={215} size={19} bold color={on ? TPAL.accent : TPAL.muted}>{key.toUpperCase()}</T><T x={44 + i * 52} y={246} size={17} color={TPAL.muted}>{on ? "activa" : "no"}</T></g>;
        })}
      </>
    );
  },
});
