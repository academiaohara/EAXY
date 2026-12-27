"use client";

import { TPAL } from "../tec1/dibujo-tec";
import { Barras } from "../tec1b/sostenible";
import { Flecha } from "../tec3/electronica";
import { T } from "../tec3/hoja";
import { P, R, bien, crear, hoja, mal, type Sel } from "./montaje";

/** Tecnología Industrial II · 11 Componentes de un sistema de control · 4. Detectores capacitivos y ópticos. */

type K = "a" | "b" | "c";
const TIPO = ["Induct.", "Capacit.", "Reflex.", "Barrera"] as const;
export function checkSensors({ a, b, c }: Sel<K>) {
  if (a !== 1) return mal(a === 0 ? "La harina no es metal: el inductivo no la nota." : "Con tanto polvo de harina, la luz no pasa. Hace falta un detector que no dependa de ella.");
  if (b < 2) return mal("El coche pasa a 6 metros. Un detector de proximidad llega a 40 mm.");
  if (b === 3) return mal("La barrera necesita un módulo con cable a cada lado, y en el lado de la calle no se puede poner. Un reflector no necesita cable.");
  if (c !== 3) return mal(c === 2 ? "El reflector alcanza unos 10 m. El pasillo mide 60." : "A 60 metros hace falta luz: los detectores de proximidad llegan a 40 mm.");
  return bien("El capacitivo nota la harina a través del plástico. El reflector solo pide cable en un lado. Y la barrera llega de sobra a los 60 m.");
}

export default crear<K>({
  id: "tec2b-113",
  title: "Detectores capacitivos y ópticos",
  hojas: [
    hoja("El capacitivo", "Ve lo que el inductivo no ve", "Harina, agua, plástico… casi cualquier cosa le vale.", [
      ["Crea un **campo eléctrico** con un disco que hace de placa de un condensador. Al acercarse algo, la **capacidad aumenta** y la salida cambia."],
      ["Detecta **metales, líquidos, polvo y grano** hasta unos **40 mm**, incluso a través de plástico o vidrio. No sirve con productos pegajosos, que dejan el sensor siempre activado."],
    ], [
      ["Campo eléctrico de un detector capacitivo", <>
        <R x={60} y={110} w={150} h={80} f={TPAL.steelMid} s={TPAL.ink} sw={3} rx={6} />
        <R x={210} y={112} w={9} h={76} f={TPAL.copperMid} s={TPAL.ink} />
        {[122, 141, 160, 179].map((y) => <Flecha key={y} x1={230} y1={y} x2={318} y2={y} color={TPAL.accent} width={3} head={7} />)}
        <P d="M330,90 H430 V210 H330 Z" f="#fdf6e3" s={TPAL.copperDark} w={3} />
        <T x={380} y={157} size={22} bold color={TPAL.copperDark}>harina</T>
        <T x={274} y={96} size={21} bold color={TPAL.accent}>campo</T>
      </>],
      ["Nivel de grano visto desde fuera", <>
        <P d="M140,40 V190 L200,260 H240 L300,190 V40" s={TPAL.steelStroke} w={5} />
        <P d="M143,110 H297 V189 L239,257 H201 L143,189 Z" f="#f5dfa8" s="none" />
        <R x={312} y={96} w={70} h={34} f={TPAL.blueprintSoft} s={TPAL.blueprint} sw={3} rx={5} />
        <T x={220} y={166} size={22} bold color={TPAL.copperDark}>trigo</T>
        <T x={400} y={76} size={21} bold color={TPAL.blueprint}>capacitivo</T>
      </>],
    ]),
    hoja("Con luz", "Detectores ópticos", "Usan infrarrojos a impulsos para no confundirse con el sol.", [
      ["Los **ópticos de proximidad** detectan cualquier objeto a menos de **200 mm** por la luz que refleja. Con **fibra óptica** llegan a sitios muy estrechos."],
      ["La luz va **modulada** en infrarrojo, así que la de las lámparas no molesta. El **polvo** abundante sí, y el alcance depende del **color y el brillo** del objeto."],
    ], [
      ["El objeto devuelve la luz", <>
        <R x={50} y={90} w={100} h={110} f={TPAL.blueprintSoft} s={TPAL.blueprint} sw={3} rx={6} />
        <R x={350} y={70} w={70} h={150} f={TPAL.copperLight} s={TPAL.copperDark} sw={3} />
        <Flecha x1={156} y1={118} x2={342} y2={134} color={TPAL.warn} width={5} head={10} />
        <Flecha x1={342} y1={156} x2={156} y2={172} color={TPAL.warn} width={5} head={10} />
        <T x={385} y={152} size={22} bold color={TPAL.copperDark}>caja</T>
        <T x={100} y={152} size={22} bold color={TPAL.blueprint}>óptico</T>
      </>],
      ["El brillo cambia el alcance", <Barras key="b" x={130} y={80} w={210} max={200} h={36} gap={76} size={21} rows={[["blanco", 200, "200 mm", TPAL.ok], ["negro mate", 80, "80 mm", TPAL.warn]]} />],
    ]),
    hoja("Fotocélulas", "Cuando hay metros de por medio", "La puerta del ascensor y la del garaje llevan una.", [
      ["**Barrera**: emisor y receptor **enfrentados**. El objeto corta el rayo. Llega a **200 m**, pero lleva cable a los dos lados."],
      ["**Reflexión**: emisor y receptor juntos, y un **reflector** enfrente. Hasta unos **10 m**, con cable a un solo lado. **Proximidad**: sin reflector, el propio objeto devuelve la luz; hasta 15 m."],
    ], [
      ["Fotocélula de barrera", <>
        <R x={40} y={110} w={70} h={80} f={TPAL.blueprintSoft} s={TPAL.blueprint} sw={3} rx={6} />
        <R x={370} y={110} w={70} h={80} f={TPAL.blueprintSoft} s={TPAL.blueprint} sw={3} rx={6} />
        <Flecha x1={118} y1={150} x2={362} y2={150} color={TPAL.warn} width={5} head={10} />
        <T x={75} y={222} size={21} bold color={TPAL.blueprint}>emisor</T>
        <T x={405} y={222} size={21} bold color={TPAL.blueprint}>receptor</T>
        <T x={240} y={130} size={21} bold color={TPAL.warn}>hasta 200 m</T>
      </>],
      ["Fotocélula de reflexión", <>
        <R x={40} y={100} w={70} h={100} f={TPAL.blueprintSoft} s={TPAL.blueprint} sw={3} rx={6} />
        <R x={400} y={90} w={14} h={120} f={TPAL.accentSoft} s={TPAL.accent} sw={3} />
        <Flecha x1={118} y1={128} x2={392} y2={142} color={TPAL.warn} width={5} head={10} />
        <Flecha x1={392} y1={158} x2={118} y2={172} color={TPAL.warn} width={5} head={10} />
        <T x={75} y={232} size={21} bold color={TPAL.blueprint}>módulo</T>
        <T x={396} y={242} size={21} bold color={TPAL.accent}>reflector</T>
        <T x={240} y={112} size={21} bold color={TPAL.warn}>hasta 10 m</T>
      </>],
    ]),
  ],
  eyebrow: "Reparte los detectores",
  reto: "Tres puestos en un molino",
  say: "Mira el material, la distancia y dónde puedes tirar cable.",
  pista: "Con mucho polvo, nada de luz. La reflexión solo necesita cable en un lado, pero llega a 10 m.",
  lead: "Hay que vigilar una tolva de plástico con harina, una entrada de 6 m con cable a un solo lado y un pasillo de 60 m.",
  hint: "Elige el detector de cada puesto.",
  action: "Poner en marcha",
  inicial: { a: 0, b: 1, c: 2 },
  filas: [["a", "Tolva de harina", "tolva", TIPO], ["b", "Entrada de 6 m", "entrada", TIPO], ["c", "Pasillo de 60 m", "pasillo", TIPO]],
  caption: "Los tres puestos",
  panel: "¿Detectan?",
  pruebas: ({ a, b, c }) => [["Tolva", a === 1 ? "sí" : "no", a === 1], ["Entrada", b === 2 ? "sí" : b === 3 ? "falta cable" : "no llega", b === 2], ["Pasillo", c === 3 ? "sí" : "no llega", c === 3]],
  parado: "Molino parado",
  estado: (_, ok) => (ok ? "Los tres vigilados" : "Falla algún puesto"),
  placa: ["Bien repartidos", "Revisa"],
  check: checkSensors,
  dibujo: ({ a, b, c }, { tested }) => {
    const col = (good: boolean) => (!tested ? TPAL.blueprint : good ? TPAL.ok : TPAL.warn);
    return (
      <>
        <P d="M60,36 V76 L84,102 H104 L128,76 V36" s={TPAL.steelStroke} w={4} />
        <P d="M62,54 H126 V75 L103,100 H85 L62,75 Z" f="#fdf6e3" s="none" />
        <R x={134} y={48} w={22} h={18} f="#ffffff" s={col(a === 1)} sw={3} rx={3} />
        <T x={196} y={64} size={17} bold color={col(a === 1)}>{TIPO[a]}</T>
        <P d="M40,186 V134 H60 M200,186 V134 H180 M22,186 H222" s={TPAL.stoneStroke} w={4} />
        <P d="M88,180 V166 L100,152 H136 L150,166 V180 Z" f={TPAL.copperLight} s={TPAL.copperDark} w={3} />
        <T x={120} y={144} size={17} bold color={col(b === 2)}>{TIPO[b]}</T>
        <R x={34} y={154} w={12} h={14} f="#ffffff" s={col(b === 2)} sw={3} />
        <P d="M20,216 H224 M20,268 H224" s={TPAL.stoneStroke} w={4} />
        <R x={22} y={234} w={12} h={14} f="#ffffff" s={col(c === 3)} sw={3} />
        <T x={122} y={248} size={17} bold color={col(c === 3)}>{TIPO[c]}</T>
      </>
    );
  },
});
