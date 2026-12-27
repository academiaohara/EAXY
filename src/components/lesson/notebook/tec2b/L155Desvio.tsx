"use client";

import { TPAL } from "../tec1/dibujo-tec";
import { Tabla } from "../tec1b/sostenible";
import { Flecha } from "../tec3/electronica";
import { T } from "../tec3/hoja";
import { Caja } from "../tec4/control";
import { Cil, Etapa, Programa } from "./maquina";
import { P, R, bien, crear, hoja, mal, type Sel } from "./montaje";

/** Tecnología Industrial II · 14 El ordenador y el microprocesador · 14. Un programa con desvío. */

type K = "corto" | "largo" | "sube" | "baja";
const CIL = ["B", "C"] as const;
export function checkBranch({ corto, largo, sube, baja }: Sel<K>) {
  if (!sube) return mal("Con S1 basta para subir aunque B o C sigan fuera del ciclo anterior: el elevador chocaría con el vástago. Exige también que todo esté recogido.");
  if (corto) return mal("Con S2 a cero el paquete es corto, y C lo empuja a la cadena de los largos.");
  if (!largo) return mal("Con S2 a uno el paquete es largo, y B lo empuja a la cadena de los cortos.");
  if (!baja) return mal("Solo se mueve uno de los dos cilindros; el otro está siempre recogido, así que «B2 o B4» se cumple enseguida y A baja con el vástago todavía fuera. Hay que pedir los dos.");
  return bien("Cada paquete toma su camino y las dos ramas se juntan para bajar. A solo se mueve con B y C recogidos.");
}

export default crear<K>({
  id: "tec2b-155",
  title: "Un programa con desvío",
  hojas: [
    hoja("La máquina", "Un clasificador de paquetes", "Unos a la derecha y otros al fondo.", [
      ["El cilindro **A** eleva el paquete. Antes se ha medido su longitud: **S2** vale **0** si es corto y **1** si es largo."],
      ["Los **cortos** los empuja el cilindro **B** a una cadena. Los **largos** los empuja **C** a otra."],
    ], [
      ["El elevador, de lado", <><Cil x={240} y={220} rot={-90} text="A" out={60} color={TPAL.warn} fill={TPAL.warnSoft} /><R x={196} y={140} w={88} h={10} f={TPAL.steelMid} s={TPAL.steelDark} /><R x={208} y={92} w={64} h={48} f={TPAL.accentSoft} s={TPAL.accent} sw={3} /><Flecha x1={320} y1={150} x2={320} y2={96} width={4} head={10} /></>],
      ["La mesa, desde arriba", <><Cil x={122} y={180} text="B" /><Cil x={230} y={232} rot={-90} text="C" color={TPAL.ok} fill={TPAL.okSoft} /><R x={196} y={146} w={68} h={68} f={TPAL.accentSoft} s={TPAL.accent} sw={3} /><Flecha x1={272} y1={180} x2={330} y2={180} width={4} head={10} color={TPAL.blueprint} /><Flecha x1={230} y1={138} x2={230} y2={84} width={4} head={10} color={TPAL.ok} /><T x={378} y={188} size={24} bold color={TPAL.blueprint}>cortos</T><T x={230} y={66} size={24} bold color={TPAL.ok}>largos</T></>],
    ]),
    hoja("El desvío", "Dos caminos y un solo final", "El programa se bifurca, como una vía de tren.", [
      ["Tras elevar, hay que **elegir**. Si S2 vale 1 se sigue por la rama de los largos; **si no**, por la de los cortos. Nunca por las dos."],
      ["Cada rama saca su cilindro y lo recoge. Después las dos **se juntan** en la misma etapa: bajar A."],
    ], [
      ["Dos ramas", <><Etapa x={215} y={56} num={1} text="subir A" w={110} h={36} size={22} /><P d="M215,74 V104 M100,104 H330 M100,104 V160 M330,104 V160" w={3} /><P d="M88,132 H112 M318,132 H342" w={4} /><T x={76} y={139} size={21} bold color={TPAL.blueprint} anchor="end">S2 = 0</T><T x={354} y={139} size={21} bold color={TPAL.ok} anchor="start">S2 = 1</T><Etapa x={100} y={180} num={2} text="sale B" w={88} h={36} size={22} /><Etapa x={330} y={180} num={4} text="sale C" w={88} h={36} size={22} /></>],
      ["Las ramas se juntan", <><P d="M100,40 V218 M330,40 V218 M100,218 H330 M215,218 V262" w={3} /><Etapa x={100} y={76} num={2} text="sale B" w={88} h={36} size={22} /><Etapa x={330} y={76} num={4} text="sale C" w={88} h={36} size={22} /><Etapa x={100} y={158} num={3} text="entra B" w={88} h={36} size={22} /><Etapa x={330} y={158} num={5} text="entra C" w={88} h={36} size={22} /><Etapa x={215} y={270} num={6} text="bajar A" w={110} h={36} size={22} on /></>],
    ]),
    hoja("El salto", "Cómo se escribe", "Una orden para cambiar de sitio.", [
      ["**JMP TO** salta a otro paso. Si S2 vale 1, el programa va a LARGO. Hay que escribir también el caso contrario: **si no**, continúa en CORTO."],
      ["Al acabar la rama corta, otro salto evita entrar en la larga y lleva directamente a **BAJAR**."],
    ], [
      ["Elegir la rama", <Programa key="p" x={90} y={70} w={300} row={46} size={24} lineas={["STEP SELECCIÓN", "IF S2", "THEN JMP TO LARGO", "si no, sigue"]} />],
      ["El orden de los pasos", <><Tabla x={110} y={34} cols={["corto", "largo"]} widths={[130, 130]} rowH={42} size={23} rows={[["sube A", "sube A"], ["sale B", "sale C"], ["entra B", "entra C"], ["baja A", "baja A"]]} /><Caja x={240} y={278} w={260} h={42} text="empezar otra vez" size={22} color={TPAL.ink} fill="#ffffff" /></>],
    ]),
  ],
  eyebrow: "Escribe las condiciones",
  reto: "Cada paquete, a su cadena",
  say: "Comprueba el programa con un paquete corto y con otro largo.",
  pista: "El cilindro que no trabaja está siempre recogido.",
  lead: "S2 vale 1 con un paquete largo. B empuja hacia los cortos y C hacia los largos. B2 avisa de que B está recogido y B4, de que lo está C. Completa el programa.",
  hint: "Elige los cilindros y las condiciones de A.",
  action: "Clasificar dos paquetes",
  inicial: { corto: 1, largo: 0, sube: 0, baja: 0 },
  filas: [["sube", "A sube si", "condición de subida", ["S1", "S1, B2 y B4"]], ["corto", "Con S2 = 0 empuja", "empuja con S2 a cero", CIL], ["largo", "Con S2 = 1 empuja", "empuja con S2 a uno", CIL], ["baja", "A baja si", "condición de bajada", ["B2 o B4", "B2 y B4"]]],
  caption: "Mesa vista desde arriba",
  panel: "Los paquetes",
  pruebas: (s) => [["Corto", s.corto ? "a los largos" : "a los cortos", !s.corto], ["Largo", s.largo ? "a los largos" : "a los cortos", s.largo === 1]],
  parado: "Mesa vacía",
  estado: (_, ok) => (ok ? "Bien clasificados" : "El programa falla"),
  check: checkBranch,
  dibujo: (s, { tested }) => (
    <>
      <R x={92} y={34} w={64} h={84} f="#ffffff" s={TPAL.ok} rx={3} /><R x={158} y={120} w={68} h={60} f="#ffffff" s={TPAL.blueprint} rx={3} /><R x={92} y={120} w={64} h={60} f={TPAL.steelMid} s={TPAL.steelDark} rx={3} />
      <g transform="translate(76 150) scale(0.8)"><Cil x={0} y={0} text="B" /></g><g transform="translate(124 196) scale(0.8)"><Cil x={0} y={0} rot={-90} text="C" color={TPAL.ok} fill={TPAL.okSoft} /></g>
      <T x={164} y={52} size={17} bold color={TPAL.ok} anchor="start">largos</T><T x={192} y={198} size={17} bold color={TPAL.blueprint}>cortos</T>
      {tested ? ([[s.corto, 26, "corto"], [s.largo, 42, "largo"]] as const).map(([c, h, t], i) => {
        const x = c ? 124 : i ? 208 : 178;
        const y = c ? (i ? 66 : 102) : 150;
        return <R key={t} x={x - 11} y={y - h / 2} w={22} h={h} f={(c === 1) === (i === 1) ? TPAL.okSoft : TPAL.warnSoft} s={(c === 1) === (i === 1) ? TPAL.ok : TPAL.warn} rx={2} />;
      }) : <><R x={101} y={137} w={18} h={26} f={TPAL.accentSoft} s={TPAL.accent} rx={2} /><R x={128} y={129} w={18} h={42} f={TPAL.accentSoft} s={TPAL.accent} rx={2} /></>}
    </>
  ),
});
