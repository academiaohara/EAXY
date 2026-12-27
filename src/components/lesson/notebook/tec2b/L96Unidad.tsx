"use client";

import { TPAL } from "../tec1/dibujo-tec";
import { Barras } from "../tec1b/sostenible";
import { Flecha } from "../tec3/electronica";
import { T, Turn } from "../tec3/hoja";
import { ACEITE, Fuente, Manometro, Deposito, Tanque } from "./fluidos";
import { P, R, bien, crear, hoja, mal, type Sel } from "./montaje";
import { Muelle } from "./principios";

/** Tecnología Industrial II · 09 Automatismos oleohidráulicos · 8. La unidad hidráulica y las válvulas. */

const TARADO = [120, 180, 260] as const;
type K = "tar" | "centro" | "filtro";
export function checkUnit({ tar, centro, filtro }: Sel<K>) {
  if (TARADO[tar] < 150) return mal("La limitadora abre a 120 bar y el cilindro necesita 150: el aceite se va al depósito antes de mover la carga.");
  if (TARADO[tar] > 220) return mal("Los tubos aguantan 220 bar y la limitadora no abre hasta 260: revientan antes.");
  if (centro === 0) return mal("Con el centro cerrado la carga no baja, pero la bomba empuja contra la limitadora todo el descanso y el aceite hierve.");
  if (centro === 1) return mal("Con todo abierto la bomba descansa, pero el cilindro también se vacía: la carga baja sola.");
  if (filtro !== 2) return mal(filtro ? "Un filtro fino en la aspiración ahoga la bomba y deja pasar al depósito lo que se desprende en el circuito." : "Sin filtro, las virutas del circuito vuelven al depósito y la bomba se las traga.");
  return bien("La limitadora abre a 180 bar, entre los 150 de trabajo y los 220 de los tubos. En el centro, la bomba descarga sin presión y el cilindro queda bloqueado.");
}
/** Casilla central de una 4/3 con lado `s`: todo cerrado, todo abierto o solo P con T. */
const Central = ({ x, y, s, tipo }: { x: number; y: number; s: number; tipo: number }) => {
  const [l, r, t, b] = [x + s * 0.3, x + s * 0.7, y, y + s];
  return (
    <g pointerEvents="none">
      <R x={x} y={y} w={s} h={s} f={TPAL.blueprintSoft} s={TPAL.ink} sw={2.8} />
      {tipo === 0 && [[l, t, 1], [r, t, 1], [l, b, -1], [r, b, -1]].map(([a, c, d]) => <P key={`${a}${c}`} d={`M${a},${c} v${d * s * 0.22} M${a - s * 0.09},${c + d * s * 0.22} h${s * 0.18}`} />)}
      {tipo === 1 && <P d={`M${l},${t} V${b} M${r},${t} V${b} M${l},${y + s / 2} H${r}`} />}
      {tipo === 2 && <P d={`M${l},${b} v${-s * 0.3} H${r} v${s * 0.3} M${l},${t} v${s * 0.2} M${l - s * 0.09},${t + s * 0.2} h${s * 0.18} M${r},${t} v${s * 0.2} M${r - s * 0.09},${t + s * 0.2} h${s * 0.18}`} />}
      <P d={`M${l},${t} v${-s * 0.2} M${r},${t} v${-s * 0.2} M${l},${b} v${s * 0.2} M${r},${b} v${s * 0.2}`} />
    </g>
  );
};

export default crear<K>({
  id: "tec2b-96",
  title: "La unidad hidráulica y las válvulas",
  hojas: [
    hoja("El grupo", "La unidad hidráulica", "Una caja con todo lo necesario para dar aceite a presión.", [
      ["La **unidad hidráulica** genera la presión y el caudal. Reúne el **depósito**, el **motor**, la **bomba**, el **filtro**, el manómetro y la válvula **limitadora**."],
      ["El filtro más importante va en el **retorno**: atrapa lo que el aceite ha arrancado por el camino **antes** de que llegue al depósito. Un imán retiene las partículas de hierro."],
    ], [
      ["Partes de la unidad hidráulica", <>
        <Tanque x={60} y={190} w={330} h={90} nivel={0.75} />
        <P d="M150,250 V140 M150,104 V40" s={TPAL.copperMid} w={7} />
        <Fuente x={150} y={122} r={20} aceite />
        <R x={30} y={100} w={84} h={44} f={TPAL.blueprintSoft} s={TPAL.blueprint} rx={6} />
        <T x={72} y={129} size={20} bold color={TPAL.blueprint}>motor</T>
        <P d="M116,122 H130" w={5} s={TPAL.steelStroke} />
        <P d="M150,66 H214" s={TPAL.copperMid} w={5} />
        <Manometro x={236} y={66} r={24} v={5} max={8} />
        <T x={206} y={129} size={20} bold>bomba</T>
        <T x={300} y={262} size={21} bold color={TPAL.copperDark}>depósito</T>
      </>],
      ["Filtro en el retorno", <>
        <Tanque x={90} y={190} w={300} h={90} nivel={0.75} />
        <P d="M240,20 V84 M240,136 V230" s={TPAL.copperMid} w={9} />
        <P d="M240,76 L278,110 L240,144 L202,110 Z" f="#ffffff" w={3} />
        <P d="M206,110 H274" dash="6 5" w={3} />
        {[[230, 30], [248, 46], [233, 60]].map(([x, y]) => <circle key={y} cx={x} cy={y} r={3.6} fill={TPAL.ink} />)}
        <Flecha x1={270} y1={24} x2={270} y2={70} color={TPAL.accent} width={4} head={9} />
        <T x={340} y={54} size={20} bold color={TPAL.accent}>retorno</T>
        <T x={326} y={118} size={21} bold>filtro</T>
      </>],
    ]),
    hoja("Válvulas de presión", "La limitadora, siempre", "Es el fusible del circuito. Sin ella, algo revienta.", [
      ["La **limitadora** va justo detrás de la bomba. Un muelle cierra el paso; si la presión vence su fuerza, abre y el aceite **descarga al depósito**:", "=F = p\\,S"],
      ["La **reductora** mantiene a su salida una presión menor y constante. La de **secuencia** abre otra vía de trabajo al alcanzar una presión.", "La presión de apertura se elige por encima de la de trabajo y por debajo de la que aguantan los tubos."],
    ], [
      ["Limitadora abierta por exceso de presión", <>
        <P d="M60,200 H210" s={TPAL.copperMid} w={26} />
        <R x={210} y={110} w={90} h={140} f={ACEITE} sw={3} />
        <P d="M222,130 H288 L255,164 Z" f={TPAL.steelDark} s={TPAL.steelStroke} w={2.4} />
        <g transform="rotate(90 255 56)"><Muelle x={255} y={56} len={74} r={16} coils={6} /></g>
        <P d="M300,200 H420" s={TPAL.copperMid} w={18} />
        <Flecha x1={320} y1={232} x2={420} y2={232} color={TPAL.warn} width={5} head={10} />
        <T x={372} y={266} size={21} bold color={TPAL.warn}>al depósito</T>
        <T x={108} y={240} size={21} bold color={TPAL.copperDark}>presión</T>
        <T x={318} y={90} size={21} bold>muelle</T>
      </>],
      ["La apertura entre el trabajo y la rotura", <Barras key="b" x={150} y={66} w={190} max={220} h={34} gap={64} size={20} rows={[["trabajo", 150, "150 bar", TPAL.blueprint], ["limitadora", 180, "180 bar", TPAL.accent], ["los tubos", 220, "220 bar", TPAL.warn]]} />],
    ]),
    hoja("Dirigir y regular", "Que la bomba descanse", "El motor no se apaga en cada pausa: el aceite necesita por dónde volver.", [
      ["Las **distribuidoras** son como las neumáticas, con una vía **T** de retorno al depósito. Se usan mucho las de **tres posiciones**: en el centro, la bomba envía el aceite al depósito sin pasar por la limitadora, y no se calienta."],
      ["Las de **caudal** regulan la velocidad: estrechan el paso con un tornillo. Las de **presión compensada** mantienen fija la diferencia de presión, así que la velocidad **no cambia con la carga**."],
    ], [
      ["Centro que une la bomba con el depósito", <>
        <Central x={180} y={70} s={120} tipo={2} />
        <Fuente x={216} y={240} r={22} aceite />
        <Deposito x={264} y={236} w={34} />
        <T x={156} y={248} size={21} bold>bomba</T>
        <T x={340} y={236} size={21} bold>depósito</T>
        <T x={350} y={56} size={21} bold color={TPAL.accent}>cilindro quieto</T>
      </>],
      ["Reguladora de caudal con tornillo", <>
        <P d="M40,180 H440" s={TPAL.steelStroke} w={48} />
        <P d="M42,180 H438" s={ACEITE} w={40} />
        <P d="M222,60 H258 V150 L240,196 L222,150 Z" f={TPAL.steelMid} s={TPAL.steelStroke} w={3} />
        <P d="M222,80 H258 M222,98 H258 M222,116 H258" s={TPAL.steelStroke} w={2} />
        <Turn cx={240} cy={44} r={28} from={-160} to={-20} width={3.6} />
        <Flecha x1={70} y1={180} x2={180} y2={180} color={TPAL.copperDark} width={6} head={11} />
        <Flecha x1={300} y1={180} x2={360} y2={180} color={TPAL.copperDark} width={4} head={9} />
        <T x={340} y={110} size={21} bold>tornillo</T>
        <T x={240} y={250} size={21}>menos paso; menos velocidad</T>
      </>],
    ]),
  ],
  eyebrow: "Ajusta el grupo",
  reto: "Un volquete que espera cargado",
  say: "Piensa en tres momentos: empujando, esperando y volviendo el aceite.",
  pista: "La limitadora, entre el trabajo y la rotura. En el centro, la bomba debe descansar y el cilindro, no moverse.",
  lead: "El cilindro trabaja a 150 bar y los tubos aguantan 220. Durante la espera, la caja no debe bajar ni el aceite calentarse.",
  hint: "Elige la presión de la limitadora, el centro de la válvula 4/3 y el lugar del filtro.",
  action: "Cargar el volquete",
  inicial: { tar: 0, centro: 0, filtro: 0 },
  filas: [["tar", "La limitadora abre a, en bar", "limitadora", ["120", "180", "260"]], ["centro", "Centro de la válvula", "centro", ["Cerrado", "Abierto", "Solo P a T"]], ["filtro", "Filtro", "filtro", ["Sin filtro", "Aspiración", "Retorno"]]],
  caption: "Grupo hidráulico del volquete",
  panel: "Durante el día",
  pruebas: ({ tar, centro, filtro }) => [["Presión", ["no llega", "correcta", "revienta"][tar], tar === 1], ["Carga en espera", centro === 1 ? "baja sola" : "quieta", centro !== 1], ["Bomba en espera", centro ? "descansa" : "se calienta", centro > 0], ["Suciedad", filtro === 2 ? "retenida" : "circula", filtro === 2]],
  parado: "Volquete vacío",
  estado: (_, ok) => (ok ? "Espera sin problemas" : "El grupo falla"),
  check: checkUnit,
  dibujo: ({ tar, centro, filtro }) => (
    <>
      <Central x={96} y={92} s={64} tipo={centro} />
      <T x={115} y={72} size={17} bold color={TPAL.muted}>A</T>
      <T x={141} y={72} size={17} bold color={TPAL.muted}>B</T>
      <P d="M115.2,168 V206 M140.8,168 V184 H200 V262" s={TPAL.copperMid} w={4.4} />
      <P d="M115.2,184 H50 V262" s={TPAL.accent} w={3.4} />
      <R x={34} y={204} w={32} h={32} f="#ffffff" s={TPAL.accent} sw={3} />
      <P d="M50,208 V230 M45,222 L50,231 L55,222" s={TPAL.accent} w={2.4} />
      <T x={26} y={194} size={17} bold color={TPAL.accent}>{String(TARADO[tar])}</T>
      <Fuente x={115} y={222} r={16} aceite />
      <P d="M115,238 V262" s={TPAL.copperMid} w={4.4} />
      {filtro > 0 && <g transform={`translate(${filtro === 1 ? 115 : 200} ${filtro === 1 ? 252 : 224})`}><P d="M0,-13 L14,0 L0,13 L-14,0 Z" f="#ffffff" s={TPAL.ok} w={2.6} /><P d="M-12,0 H12" s={TPAL.ok} dash="4 3" w={2.2} /></g>}
      <P d="M28,258 V274 H222 V258" s={TPAL.steelStroke} w={3.4} />
    </>
  ),
  pie: [122, 306],
});
