"use client";

import { TPAL } from "../tec1/dibujo-tec";
import { Flecha } from "../tec3/electronica";
import { T } from "../tec3/hoja";
import { AIRE } from "./fluidos";
import { Fila, Curvas } from "./lazo";
import { P, R, bien, crear, hoja, mal, type Sel } from "./montaje";

/** Tecnología Industrial II · 11 Componentes de un sistema de control · 11. Actuadores y control del acelerador. */

type K = "sen" | "asr" | "mu";
export function checkThrottle({ sen, asr, mu }: Sel<K>) {
  if (sen === 0) return mal("Con un solo potenciómetro, si falla, el ordenador se cree lo que marque: no tiene con qué compararlo.");
  if (asr === 1) return mal("Abrir más da más par y la rueda patina todavía más.");
  if (asr === 0) return mal("Si no hace nada, la rueda sigue patinando y el coche se va de lado.");
  if (mu !== 2) return mal(mu ? "Si el muelle abre la mariposa, al fallar el motor el coche acelera solo." : "Sin muelle, al fallar el motor la mariposa se queda como estaba: el coche sigue acelerado.");
  return bien("Dos potenciómetros se vigilan entre sí, el ASR cierra un poco la mariposa al patinar y, si algo falla, el muelle la cierra.");
}

export default crear<K>({
  id: "tec2b-120",
  title: "Actuadores y control del acelerador",
  hojas: [
    hoja("Elementos finales", "Los que mueven las cosas", "El regulador piensa. El actuador suda.", [
      ["Los **actuadores** reciben la orden del controlador y mueven una válvula, una compuerta o un interruptor. En el **relé**, una corriente pequeña en la bobina atrae una palanca que cierra un contacto de mucha potencia."],
      ["En el **servomotor neumático** de válvula, el aire empuja un diafragma contra un muelle: a cada presión le corresponde una **posición**. Para carreras largas se usa uno de pistón."],
    ], [
      ["Relé con su bobina y su contacto", <>
        <R x={80} y={150} w={80} h={90} f={TPAL.copperLight} s={TPAL.copperDark} sw={3} />
        <P d="M80,168 H160 M80,186 H160 M80,204 H160 M80,222 H160" s={TPAL.copperMid} w={5} />
        <P d="M60,124 H200" s={TPAL.steelStroke} w={9} /><P d="M200,124 L300,100" s={TPAL.steelStroke} w={7} />
        <circle cx={306} cy={98} r={8} fill={TPAL.warn} /><circle cx={306} cy={66} r={8} fill={TPAL.warn} />
        <P d="M314,98 H400 M314,66 H400" s={TPAL.warn} w={5} />
        <T x={120} y={272} size={22} bold color={TPAL.copperDark}>bobina</T><T x={370} y={132} size={22} bold color={TPAL.warn}>potencia</T>
      </>],
      ["Servomotor neumático de válvula", <>
        <P d="M130,110 Q240,30 350,110" s={TPAL.steelStroke} w={4} /><P d="M130,110 Q240,190 350,110" s={TPAL.steelStroke} w={4} />
        <P d="M130,110 Q240,52 350,110 Z" f={AIRE} s="none" /><P d="M130,110 H350" s={TPAL.accent} w={6} />
        <P d="M240,110 V262" s={TPAL.steelStroke} w={8} />
        <P d="M212,120 L268,130 L212,140 L268,148" s={TPAL.ink} w={3} />
        <P d="M205,244 V290 L275,244 V290 Z" f={TPAL.steelLight} w={3} />
        <Flecha x1={240} y1={24} x2={240} y2={62} color={TPAL.blueprint} width={5} head={10} />
        <T x={300} y={42} size={22} bold color={TPAL.blueprint}>aire</T><T x={328} y={276} size={22} bold>válvula</T>
      </>],
    ]),
    hoja("Servomotor eléctrico", "Rápido y obediente", "Arranca, frena e invierte sin pensárselo.", [
      ["Un **servomotor** debe responder deprisa, frenar e invertir el giro: por eso su rotor es **largo y delgado**, con poca inercia."],
      ["En el de continua, el par es proporcional al campo y a la corriente. Con el campo fijo, **manda la corriente**:", "=M = k\\,I", "Si con 2 A da 1,5 N·m, con 6 A da 4,5. Los de alterna se usan para menos potencia."],
    ], [
      ["Rotor delgado, poca inercia", <>
        <R x={50} y={120} w={170} h={50} f={TPAL.okSoft} s={TPAL.ok} sw={3} rx={6} /><R x={310} y={70} w={70} h={150} f={TPAL.warnSoft} s={TPAL.warn} sw={3} rx={6} />
        <P d="M20,145 H50 M220,145 H250 M280,145 H310 M380,145 H410" s={TPAL.steelStroke} w={8} />
        <T x={135} y={210} size={22} bold color={TPAL.ok}>responde antes</T><T x={345} y={254} size={22} bold color={TPAL.warn}>más inercia</T>
      </>],
      ["El par crece con la corriente", <>
        <Curvas p={{ x: 90, y: 240, w: 300, h: 180, x0: 0, x1: 7, y0: 0, y1: 5.2 }} xn="amperios" yn="par" curvas={[[(t) => 0.75 * t, TPAL.accent]]} />
        <P d="M176,240 V188 H90 M347,240 V84 H90" s={TPAL.steelDark} dash="6 5" />
        <T x={64} y={195} size={21} bold>1,5</T><T x={64} y={91} size={21} bold>4,5</T><T x={176} y={266} size={20} bold>2</T>
      </>],
    ]),
    hoja("El acelerador", "Ya no hay cable", "El pedal propone y el ordenador dispone.", [
      ["El pedal mueve unos **potenciómetros**. El ordenador lee la señal y manda a un **motor** que abre la mariposa, por donde entra el aire. Si una rueda patina, el **ASR** la cierra un poco."],
      ["Los sensores van **repetidos**: si dos señales que deberían coincidir difieren, hay una avería. Y en caso de fallo, un **muelle cierra** la mariposa."],
    ], [
      ["Del pedal a la mariposa", <><Fila x={4} y={130} items={["pedal", "ordenador", "motor"]} w={106} size={20} /><T x={240} y={214} size={22} bold color={TPAL.accent}>el ASR interviene aquí</T><Flecha x1={240} y1={192} x2={240} y2={162} color={TPAL.accent} width={5} head={9} /></>],
      ["Dos señales que se comparan", <>
        <Curvas p={{ x: 60, y: 240, w: 270, h: 180, x0: 0, x1: 10, y0: 0, y1: 10 }} xn="tiempo" curvas={[[(t) => 2 + 0.6 * t, TPAL.blueprint], [(t) => (t < 6 ? 1.4 + 0.6 * t : 1), TPAL.warn]]} />
        <T x={400} y={92} size={21} bold color={TPAL.blueprint}>sensor 1</T><T x={400} y={224} size={21} bold color={TPAL.warn}>sensor 2</T><T x={400} y={156} size={21} bold>¡avería!</T>
      </>],
    ]),
  ],
  eyebrow: "Diseña el acelerador",
  reto: "Un acelerador sin cable",
  say: "Imagina tres sustos: falla un sensor, patina una rueda, falla el motor.",
  pista: "En cada caso, pregúntate qué deja el coche más seguro.",
  lead: "El acelerador electrónico debe reaccionar bien si falla un sensor, si una rueda patina sobre hielo y si se avería el motor de la mariposa.",
  hint: "Elige los sensores del pedal, qué hace el ASR y para qué sirve el muelle.",
  action: "Probar los tres sustos",
  inicial: { sen: 0, asr: 0, mu: 0 },
  filas: [["sen", "Sensores del pedal", "sensores", ["Uno", "Dos"]], ["asr", "Si una rueda patina", "ASR", ["Nada", "Abrir", "Cerrar"]], ["mu", "El muelle de la mariposa", "muelle", ["No hay", "La abre", "La cierra"]]],
  caption: "Mariposa del motor",
  panel: "Los tres sustos",
  pruebas: ({ sen, asr, mu }) => [["Falla un sensor", sen ? "lo detecta" : "no se entera", sen === 1], ["Patina", ["sigue", "va a más", "se corrige"][asr], asr === 2], ["Falla el motor", ["sigue igual", "acelera solo", "se detiene"][mu], mu === 2]],
  parado: "Coche en marcha",
  estado: (_, ok) => (ok ? "Seguro en los tres casos" : "Hay un caso peligroso"),
  placa: ["Diseño seguro", "Peligro"],
  check: checkThrottle,
  dibujo: ({ sen, mu }, { tested, ok }) => (
    <>
      <P d="M24,96 H220 M24,176 H220" s={TPAL.steelStroke} w={6} />
      <g transform={`rotate(${tested && ok ? 78 : 30} 122 136)`}><R x={84} y={131} w={76} h={10} f={TPAL.copperMid} s={TPAL.copperDark} rx={5} /></g>
      <circle cx={122} cy={136} r={7} fill={TPAL.ink} />
      <Flecha x1={28} y1={136} x2={70} y2={136} color={TPAL.blueprint} width={4} head={9} />
      <T x={50} y={122} size={17} bold color={TPAL.blueprint}>aire</T>
      {mu > 0 && <P d="M122,96 V84 l-10,-4 l20,-6 l-20,-6 l20,-6 l-10,-4 V48" s={TPAL.accent} w={3.4} />}
      {mu > 0 && <T x={176} y={72} size={17} bold color={TPAL.accent}>{mu === 1 ? "abre" : "cierra"}</T>}
      <P d="M40,262 L84,214" s={TPAL.steelStroke} w={9} />
      <T x={40} y={222} size={17} bold>pedal</T>
      {Array.from({ length: sen + 1 }, (_, k) => <R key={k} x={104 + k * 56} y={226} w={46} h={26} f={TPAL.blueprintSoft} s={TPAL.blueprint} sw={3} rx={5} />)}
      <T x={132 + sen * 26} y={272} size={16} color={TPAL.blueprint}>{sen ? "dos sensores" : "un sensor"}</T>
    </>
  ),
  pie: [122, 304],
});
