"use client";

import { TPAL } from "../tec1/dibujo-tec";
import { Tabla } from "../tec1b/sostenible";
import { Flecha } from "../tec3/electronica";
import { T } from "../tec3/hoja";
import { Press, n } from "../tec3/piezas";
import { AIRE, Gota, Manometro } from "./fluidos";
import { P, R, bien, crear, hoja, mal, type Sel } from "./montaje";

/** Tecnología Industrial II · 08 Automatización neumática · 4. Red de distribución y tratamiento del aire. */

const DIAM = [20, 32, 50] as const;
/** Velocidad del aire, en m/s, con 5 l/s a la presión de la red. */
export const airSpeed = (mm: number) => 0.005 / (Math.PI * (mm / 2000) ** 2);
type K = "d" | "pend" | "toma" | "purga";
export function checkNet({ d, pend, toma, purga }: Sel<K>) {
  const v = airSpeed(DIAM[d]);
  if (v > 10) return mal(`En un tubo de 20 mm el aire va a ${n(v, 0)} m/s: roza mucho y cae la presión. Lo normal es de 6 a 10 m/s.`);
  if (v < 6) return mal(`En un tubo de 50 mm el aire va a ${n(v, 1)} m/s. Funciona, pero la tubería es mucho más cara de lo necesario.`);
  if (pend === 0) return mal("Con la tubería horizontal, el agua condensada se queda en charcos por todo el tubo y lo oxida.");
  if (toma === 0) return mal("La bajante sale por debajo del tubo: el agua cae por ella y llega a las máquinas.");
  if (purga === 0) return mal("El agua se junta en el punto más bajo y no tiene por dónde salir. Falta el purgador.");
  if (purga === 1) return mal("El purgador está en el extremo alto, donde no llega el agua. Debe ir en el punto más bajo.");
  return bien("El agua resbala por la pendiente hasta el purgador y las bajantes toman el aire seco por arriba. El aire va a 6,2 m/s.");
}

export default crear<K>({
  id: "tec2b-82",
  title: "Red de distribución y tratamiento del aire",
  hojas: [
    hoja("La tubería", "Ni estrecha ni enorme", "Cuanto más corre el aire, más roza y más presión se pierde.", [
      ["La **red de distribución** lleva el aire desde el depósito hasta cada máquina. Dos límites habituales: el aire va a **6–10 m/s** y la presión cae como mucho **0,1 bar** desde el depósito hasta el último punto."],
      ["El diámetro sale del caudal, la presión, la longitud y los estrechamientos: codos, derivaciones y válvulas. Con el mismo caudal, si el diámetro se hace la mitad, la **velocidad se multiplica por cuatro**."],
    ], [
      ["Caída de presión en la red", <>
        <R x={20} y={120} w={100} h={76} f={AIRE} rx={30} sw={3} />
        <T x={70} y={165} size={19} bold color={TPAL.blueprintDark}>depósito</T>
        <P d="M120,158 H440 V210" w={8} s={TPAL.blueprint} />
        <Manometro x={160} y={100} r={28} v={6} max={8} />
        <Manometro x={420} y={100} r={28} v={5.9} max={8} />
        <T x={160} y={60} size={20} bold color={TPAL.blueprint}>6,0 bar</T>
        <T x={420} y={60} size={20} bold color={TPAL.blueprint}>5,9 bar</T>
        <Flecha x1={210} y1={186} x2={350} y2={186} color={TPAL.accent} width={4} head={9} />
        <T x={280} y={214} size={20} bold color={TPAL.accent}>6–10 m/s</T>
        <T x={430} y={236} size={20}>máquina</T>
      </>],
      ["La mitad de diámetro, cuatro veces más velocidad", <>
        <P d="M30,90 H230 V130 H450 V170 H230 V210 H30 Z" f={AIRE} s={TPAL.blueprint} w={3} />
        <Flecha x1={90} y1={150} x2={140} y2={150} color={TPAL.accent} width={4.4} head={9} />
        <Flecha x1={250} y1={150} x2={430} y2={150} color={TPAL.accent} width={4.4} head={9} />
        <T x={115} y={246} size={22} bold color={TPAL.accent}>2 m/s</T>
        <T x={340} y={206} size={22} bold color={TPAL.accent}>8 m/s</T>
        <T x={56} y={157} size={20}>D</T>
        <T x={340} y={118} size={20}>D/2</T>
      </>],
    ]),
    hoja("Sacar el agua", "Pendiente, bajantes y purga", "El agua no se puede evitar: hay que llevarla a un sitio donde se pueda sacar.", [
      ["El vapor condensa dentro de los tubos. La línea principal se monta con una **pendiente de 1 a 3°** para que el agua resbale hasta un punto bajo, con un **purgador**."],
      ["Las **bajantes** salen por la **parte de arriba** de la tubería y dan la vuelta. Así toman aire y dejan el agua dentro del tubo principal.", "El **depósito** acumula aire: mantiene la presión y permite seguir un rato si falla el compresor. Los **acumuladores**, más pequeños, hacen lo mismo lejos de él."],
    ], [
      ["El agua resbala hasta el purgador", <>
        <P d="M40,96 L420,142" w={20} s={TPAL.blueprint} />
        <P d="M40,96 L420,142" w={14} s={AIRE} />
        <P d="M420,142 V190" w={12} s={TPAL.blueprint} />
        <P d="M404,190 H436 L420,216 Z" f="#ffffff" w={3} />
        {[0, 1, 2].map((k) => <Gota key={k} x={150 + k * 95} y={114 + k * 11.5} k={0.7} />)}
        <Gota x={420} y={238} k={1.2} />
        <T x={330} y={214} size={21} bold>purgador</T>
        <T x={190} y={82} size={21} bold color={TPAL.accent}>de 1 a 3°</T>
        <P d="M40,142 H380" dash="6 6" s={TPAL.muted} w={1.8} />
      </>],
      ["La bajante sale por arriba", <>
        <circle cx={150} cy={150} r={58} fill={TPAL.waterSoft} stroke={TPAL.blueprint} strokeWidth={4} />
        <P d="M105,186 A58,58 0 0 0 195,186 Z" f={TPAL.water} s={TPAL.water} />
        <P d="M150,92 V66 Q150,46 180,46 H250 Q280,46 280,76 V250" w={18} s={TPAL.blueprint} />
        <P d="M150,96 V66 Q150,46 180,46 H250 Q280,46 280,76 V250" w={12} s={AIRE} />
        <T x={150} y={150} size={20} bold color={TPAL.blueprint}>aire</T>
        <T x={150} y={236} size={20} bold color={TPAL.water}>agua</T>
        <Flecha x1={280} y1={130} x2={280} y2={220} color={TPAL.accent} width={4} head={9} />
        <T x={306} y={180} size={21} anchor="start">a la máquina</T>
      </>],
    ]),
    hoja("Limpiar el aire", "Polvo, aceite y agua", "Tres contaminantes, tres aparatos.", [
      ["El aire viene de la calle y pasa por el compresor: trae polvo, agua y aceite. Lo limpian los **filtros** (partículas), los **separadores** (aceite) y los **colectores de condensación** (agua)."],
      ["Sin tratamiento, las juntas se gastan y las válvulas se agarrotan. El agua oxida tubos y cilindros y arrastra el lubricante. También estropea productos delicados, como la pintura o los alimentos."],
    ], [
      ["Cada aparato quita una cosa", <Tabla key="t" x={50} y={60} cols={["aparato", "quita"]} widths={[210, 170]} rowH={48} size={21} rows={[["filtro", "polvo"], ["separador", "aceite"], ["colector", "agua"]]} />],
      ["Filtro con vaso y purga", <>
        <P d="M60,80 H420" w={14} s={TPAL.blueprint} />
        <P d="M60,80 H420" w={9} s={AIRE} />
        <R x={170} y={56} w={140} h={48} f={TPAL.steelMid} sw={3} />
        <P d="M184,104 V220 L240,250 L296,220 V104 Z" f="#ffffff" s={TPAL.steelStroke} w={3} />
        <P d="M185,196 V220 L240,249 L295,220 V196 Z" f={TPAL.water} s={TPAL.water} w={1} />
        <R x={214} y={110} w={52} h={58} f={TPAL.copperLight} s={TPAL.copperDark} />
        <T x={328} y={146} size={20} anchor="start">cartucho poroso</T>
        <T x={328} y={214} size={20} anchor="start" color={TPAL.water} bold>agua</T>
        <Gota x={240} y={280} k={1.2} />
        <T x={258} y={290} size={20} anchor="start">purga</T>
      </>],
    ]),
  ],
  eyebrow: "Monta la línea",
  reto: "Aire seco para la máquina",
  say: "Sigue una gota de agua desde que se forma. ¿Dónde acaba?",
  pista: "El agua tiene que resbalar hacia la derecha, no caer por la bajante y encontrar un purgador en el punto bajo.",
  lead: "Por la línea principal pasan 5 litros por segundo de aire comprimido. A la máquina debe llegar aire sin agua y sin gastar tubería de más.",
  hint: "Pulsa la tubería para inclinarla, la bajante para cambiar por dónde sale y el purgador para moverlo. Elige también el diámetro.",
  action: "Abrir el aire",
  inicial: { d: 0, pend: 0, toma: 0, purga: 0 },
  filas: [["d", "Diámetro del tubo, en mm", "diámetro", ["20", "32", "50"]]],
  toques: [["pend", "tubería: inclinar", 2], ["toma", "bajante: cambiar la salida", 2], ["purga", "purgador: mover", 3]],
  caption: "Línea principal con una bajante",
  panel: "Resultado",
  pruebas: ({ d, pend, toma, purga }) => {
    const v = airSpeed(DIAM[d]);
    return [["De 6 a 10 m/s", `${n(v, 1)} m/s`, v >= 6 && v <= 10], ["El agua corre", pend ? "sí" : "no", pend === 1], ["Agua en máquina", toma ? "no" : "sí", toma === 1], ["El agua sale", purga === 2 && pend === 1 ? "sí" : "no", purga === 2 && pend === 1]];
  },
  parado: "Línea sin probar",
  estado: (_, ok) => (ok ? "Llega aire seco" : "La línea falla"),
  placa: ["Línea correcta", "Revisa la línea"],
  check: checkNet,
  dibujo: ({ d, pend, toma, purga }, { tested, toca }) => {
    const y = (x: number) => 100 + (pend ? ((x - 20) / 200) * 26 : 0);
    const w = [10, 16, 25][d];
    const px = purga === 1 ? 30 : 214;
    return (
      <>
        <Press {...toca("pend")}>
          <R x={14} y={70} w={216} h={66} f="transparent" s="none" />
          <P d={`M22,${y(22)} L222,${y(222)}`} w={w + 5} s={TPAL.blueprint} />
          <P d={`M22,${y(22)} L222,${y(222)}`} w={w} s={AIRE} />
        </Press>
        <Press {...toca("toma")}>
          <R x={82} y={148} w={64} h={96} f="transparent" s="none" />
          {toma ? <P d={`M96,${y(96) - w / 2} V66 Q96,54 108,54 H112 Q124,54 124,66 V212`} w={8} s={TPAL.blueprint} /> : <P d={`M124,${y(124) + w / 2} V212`} w={8} s={TPAL.blueprint} />}
          <R x={92} y={212} w={64} h={34} f={TPAL.steelLight} rx={5} />
          <T x={124} y={235} size={15} bold>máquina</T>
        </Press>
        <Press {...toca("purga")}>
          <R x={purga === 1 ? 14 : 182} y={150} w={58} h={64} f="transparent" s="none" />
          {purga > 0 ? (
            <>
              <P d={`M${px},${y(px) + w / 2} V166`} w={6} s={TPAL.blueprint} />
              <P d={`M${px - 13},166 H${px + 13} L${px},188 Z`} f="#ffffff" w={2.6} />
            </>
          ) : (
            <R x={196} y={160} w={34} h={34} f={TPAL.accentSoft} s={TPAL.accent} rx={6} />
          )}
          {purga === 0 && <T x={213} y={184} size={22} bold color={TPAL.accent}>+</T>}
        </Press>
        {tested && (pend ? <Gota x={px} y={purga === 2 ? 208 : 184} k={purga === 2 ? 1 : 0} /> : [60, 160].map((x) => <Gota key={x} x={x} y={102} k={0.7} />))}
        {tested && toma === 0 && <Gota x={124} y={264} />}
      </>
    );
  },
});
