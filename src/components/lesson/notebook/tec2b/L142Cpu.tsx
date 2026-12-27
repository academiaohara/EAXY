"use client";

import { TPAL } from "../tec1/dibujo-tec";
import { Tabla } from "../tec1b/sostenible";
import { Flecha } from "../tec3/electronica";
import { T } from "../tec3/hoja";
import { Caja } from "../tec4/control";
import { Memo, Programa } from "./maquina";
import { P, R, bien, crear, hoja, mal, type Sel } from "./montaje";

/** Tecnología Industrial II · 14 El ordenador y el microprocesador · 1. La unidad central de procesamiento. */

type K = "c" | "e" | "s" | "g";
const DATOS = [40, 15, 6] as const;
const OP = ["SUMA", "RESTA"] as const;
const DESTINO = [20, 21, 23] as const;
/** Acumulador al terminar las tres primeras instrucciones. */
export const freeSpots = ({ c, e, s }: Pick<Sel<K>, "c" | "e" | "s">) => DATOS[c] + (e ? -15 : 15) + (s ? -6 : 6);
export function checkCpu(s: Sel<K>) {
  if (s.c) return mal(`Se empieza por las plazas que tiene el aparcamiento. La celda ${20 + s.c} guarda ${s.c === 1 ? "las entradas" : "las salidas"}.`);
  if (!s.e) return mal("Cada coche que entra ocupa una plaza: las entradas se restan.");
  if (s.s) return mal("Cada coche que sale deja una plaza libre: las salidas se suman.");
  if (DESTINO[s.g] !== 23) return mal(`El resultado es correcto, pero al guardarlo en la celda ${DESTINO[s.g]} borras un dato que hará falta en la próxima cuenta. La 23 está libre.`);
  return bien("40 − 15 + 6 = 31 plazas libres, guardadas en la celda 23. La CPU ha hecho cuatro ciclos, uno por instrucción.");
}

export default crear<K>({
  id: "tec2b-142",
  title: "La unidad central de procesamiento",
  hojas: [
    hoja("La CPU", "Quién manda y quién calcula", "El cerebro del ordenador tiene tres partes.", [
      ["La **unidad central de procesamiento** (CPU) ejecuta los programas guardados en la memoria. La **unidad de control** trae cada instrucción y averigua de qué tipo es. La **ALU** hace las operaciones aritméticas y lógicas."],
      ["Los **registros** son memorias pequeñas y muy rápidas. El **contador de programa** (CP) señala la próxima instrucción. El **registro de instrucción** (RI) guarda la que se está realizando."],
    ], [
      ["Unidad de control y ALU", <><R x={50} y={50} w={380} h={220} f="#ffffff" s={TPAL.steelDark} sw={3} rx={10} /><T x={240} y={86} size={24} bold>CPU</T><Caja x={148} y={150} w={160} h={64} text="unidad de control" size={19} /><Caja x={334} y={150} w={150} h={64} text="ALU" size={24} color={TPAL.accent} fill={TPAL.accentSoft} /><T x={148} y={216} size={20}>trae y reparte</T><T x={334} y={216} size={20}>calcula</T></>],
      ["Los registros CP y RI", <><R x={50} y={50} w={380} h={220} f="#ffffff" s={TPAL.steelDark} sw={3} rx={10} /><Caja x={148} y={96} w={160} h={50} text="unidad de control" size={19} /><Caja x={334} y={96} w={150} h={50} text="ALU" size={22} color={TPAL.accent} fill={TPAL.accentSoft} />{[["CP", "3", "la próxima"], ["RI", "SUMA 21", "la actual"]].map(([a, b, c], k) => <g key={a}><T x={92} y={176 + k * 58} size={23} bold color={TPAL.ok}>{a}</T><R x={120} y={148 + k * 58} w={136} h={42} f={TPAL.okSoft} s={TPAL.ok} sw={2.4} /><T x={188} y={176 + k * 58} size={22} bold>{b}</T><T x={336} y={176 + k * 58} size={20}>{c}</T></g>)}</>],
    ]),
    hoja("El ciclo", "Extrae, decodifica, ejecuta", "Siempre lo mismo, millones de veces por segundo.", [
      ["La CPU **extrae** la instrucción que señala el CP y la lleva al RI. En ese momento el CP **aumenta en uno**: ya señala la siguiente."],
      ["Después la **decodifica**, trae los datos que hagan falta, la **ejecuta** y **guarda** el resultado. Y vuelve a empezar."],
    ], [
      ["Extraer la instrucción 2", <><Programa x={30} y={70} w={180} lineas={["CARGA 20", "SUMA 21", "GUARDA 23"]} hot={1} row={44} size={23} /><Flecha x1={218} y1={140} x2={290} y2={140} width={4} head={10} /><Caja x={370} y={140} w={150} h={54} text="RI: SUMA 21" size={22} color={TPAL.ok} fill={TPAL.okSoft} /><Caja x={370} y={240} w={150} h={54} text="CP: 2 → 3" size={22} color={TPAL.ok} fill={TPAL.okSoft} /></>],
      ["Ciclo extrae-decodifica-ejecuta", <><Caja x={130} y={90} w={150} h={60} text="extraer" size={24} /><Caja x={350} y={90} w={150} h={60} text="decodificar" size={24} /><Caja x={350} y={220} w={150} h={60} text="ejecutar" size={24} color={TPAL.accent} fill={TPAL.accentSoft} /><Caja x={130} y={220} w={150} h={60} text="guardar" size={24} color={TPAL.ok} fill={TPAL.okSoft} /><Flecha x1={208} y1={90} x2={272} y2={90} width={4} head={10} /><Flecha x1={350} y1={122} x2={350} y2={187} width={4} head={10} /><Flecha x1={272} y1={220} x2={208} y2={220} width={4} head={10} /><Flecha x1={130} y1={188} x2={130} y2={123} width={4} head={10} /></>],
    ]),
    hoja("Un programa", "El acumulador", "Cuatro órdenes bastan para una cuenta.", [
      ["Muchas CPU tienen un registro llamado **acumulador**, donde queda el resultado de cada operación. **CARGA 20** copia en él lo que hay **en la celda 20**, no el número 20."],
      ["**SUMA** y **RESTA** operan con el acumulador y una celda. **GUARDA** copia el acumulador en la memoria."],
    ], [
      ["CARGA 20", <><Memo x={60} y={80} w={90} h={60} size={27} celdas={[["20", "8"], ["21", "5"], ["22", "2"], ["23", "0"]]} hot={0} /><Flecha x1={105} y1={148} x2={105} y2={206} width={4} head={10} color={TPAL.accent} /><Caja x={150} y={236} w={190} h={54} text="acumulador: 8" size={23} color={TPAL.accent} fill={TPAL.accentSoft} /></>],
      ["Qué queda tras cada instrucción", <Tabla key="t" x={70} y={50} cols={["instrucción", "acumulador"]} widths={[180, 160]} rowH={46} size={23} rows={[["CARGA 20", "8"], ["SUMA 21", "13"], ["RESTA 22", "11"], ["GUARDA 23", "11"]]} />],
    ]),
  ],
  eyebrow: "Escribe el programa",
  reto: "Plazas libres",
  say: "Piensa la cuenta y tradúcela a instrucciones, una por una.",
  pista: "Entrar ocupa; salir libera.",
  lead: "En la memoria hay tres datos de un aparcamiento: plazas, coches que han entrado y coches que han salido. Guarda en una celda libre las plazas que quedan.",
  hint: "Elige las celdas y las operaciones del programa.",
  action: "Ejecutar",
  inicial: { c: 1, e: 0, s: 1, g: 0 },
  filas: [["c", "1; CARGA la celda", "carga", ["20", "21", "22"]], ["e", "2; con la celda 21", "operación con la 21", OP], ["s", "3; con la celda 22", "operación con la 22", OP], ["g", "4; GUARDA en la celda", "guarda", ["20", "21", "23"]]],
  caption: "Programa y memoria",
  panel: "Al terminar",
  pruebas: (s) => [["Plazas libres", String(freeSpots(s)), freeSpots(s) === 31 && !s.c], ["Datos", DESTINO[s.g] === 23 ? "intactos" : "borrados", DESTINO[s.g] === 23]],
  parado: "Sin ejecutar",
  estado: (_, ok) => (ok ? "Quedan 31 plazas" : "El programa falla"),
  check: checkCpu,
  dibujo: (s, { tested }) => {
    const total = String(freeSpots(s));
    const v = ["40", "15", "6", ""];
    const at = [0, 1, 3][s.g];
    if (tested) v[at] = total;
    return (
      <>
        <Programa x={20} y={34} w={200} row={29} lineas={[`CARGA ${20 + s.c}`, `${OP[s.e]} 21`, `${OP[s.s]} 22`, `GUARDA ${DESTINO[s.g]}`]} />
        <Memo x={16} y={196} celdas={["20", "21", "22", "23"].map((d, k) => [d, v[k]] as const)} hot={tested ? at : undefined} />
        {["plazas", "entran", "salen"].map((t, k) => <T key={t} x={42 + k * 52} y={260} size={16} color={TPAL.muted}>{t}</T>)}
        <P d="M16,276 H224" s={TPAL.steelMid} w={1.4} />
      </>
    );
  },
});
