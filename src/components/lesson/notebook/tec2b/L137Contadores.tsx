"use client";

import { TPAL } from "../tec1/dibujo-tec";
import { Barras, Tabla } from "../tec1b/sostenible";
import { Flecha } from "../tec3/electronica";
import { T } from "../tec3/hoja";
import { Press } from "../tec3/piezas";
import { Caja } from "../tec4/control";
import { Puerta, Crono } from "./logica";
import { P, R, bien, crear, hoja, mal, type Sel } from "./montaje";

/** Tecnología Industrial II · 13 Circuitos secuenciales · 4. Registros de desplazamiento y contadores. */

type K = "q3" | "q2" | "q1" | "q0" | "g";
const QS = ["q3", "q2", "q1", "q0"] as const;
/** Primer número de cajas en el que la puerta borra el contador; 0 si no lo borra nunca. */
export function resetAt({ q3, q2, q1, q0, g }: Sel<K>) {
  const on = [q3, q2, q1, q0];
  if (!on.some(Boolean)) return 0;
  for (let k = 1; k < 16; k += 1) {
    const bits = [k >> 3, (k >> 2) & 1, (k >> 1) & 1, k & 1];
    const vistos = bits.filter((_, i) => on[i]);
    if (g ? vistos.some(Boolean) : vistos.every(Boolean)) return k;
  }
  return 0;
}
export function checkCounter(s: Sel<K>) {
  const r = resetAt(s);
  if (!r) return mal("La puerta no recibe ninguna señal: el contador sigue hasta 15 y vuelve a 0 él solo, a las dieciséis cajas.");
  if (s.g && r !== 12) return mal(`Con una OR basta un solo 1: el contador se borra ya en la caja ${r}.`);
  if (r !== 12) return mal(`Se borra al llegar a ${r}. Escribe 12 en binario y conecta solo las salidas que valen 1.`);
  return bien("12 es 1100. Cuando las salidas de 8 y de 4 valen 1 a la vez, la AND borra el contador y empieza otra docena.");
}

export default crear<K>({
  id: "tec2b-137",
  title: "Registros de desplazamiento y contadores",
  hojas: [
    hoja("Registros", "Una fila de biestables D", "En cada impulso, todos pasan su dato al vecino.", [
      ["Un **registro** guarda varios bits, uno en cada biestable **D**. Todos comparten el **mismo reloj**."],
      ["En uno de **desplazamiento**, la salida de cada biestable va a la entrada del siguiente. En cada impulso, los bits **avanzan un puesto**. Para meter 4 bits hacen falta **4 impulsos**."],
    ], [
      ["Cuatro biestables D en fila", <>{[0, 1, 2, 3].map((k) => <g key={k}><R x={60 + k * 100} y={90} w={62} h={80} f={TPAL.accentSoft} s={TPAL.accent} sw={3} rx={6} /><T x={91 + k * 100} y={140} size={27} bold color={TPAL.accent}>D</T><Flecha x1={k ? 24 + k * 100 : 20} y1={118} x2={58 + k * 100} y2={118} width={4} head={9} /><P d={`M${91 + k * 100},172 V222`} s={TPAL.blueprint} w={3} /></g>)}<P d="M40,222 H391" s={TPAL.blueprint} w={3} /><T x={240} y={256} size={22} bold color={TPAL.blueprint}>el mismo reloj</T></>],
      ["El dato 1101 entra bit a bit", <Tabla key="t" x={90} y={34} cols={["impulso", "contenido"]} widths={[130, 170]} rowH={44} size={24} rows={[["0", "0000"], ["1", "1000"], ["2", "0100"], ["3", "1010"], ["4", "1101"]]} />],
    ]),
    hoja("Contadores", "Biestables T en cadena", "Cada uno va a la mitad de ritmo que el anterior.", [
      ["Encadenando biestables **T**, sus salidas forman el **número de impulsos** en binario. Con n biestables se cuenta de **0 a 2ⁿ − 1**."],
      ["Con cuatro, de 0 a 15. Al llegar el impulso 16, vuelve a **0000**."],
    ], [
      ["Salidas de un contador de dos bits", <Crono key="c" x={110} y={100} w={38} gap={76} h={36} size={22} filas={[["reloj", [1, 0, 1, 0, 1, 0, 1, 0], TPAL.steelDark], ["Q₀", [0, 1, 1, 0, 0, 1, 1, 0], TPAL.blueprint], ["Q₁", [0, 0, 0, 1, 1, 1, 1, 0], TPAL.accent]]} />],
      ["Cuenta en binario", <Tabla key="t" x={90} y={56} cols={["impulsos", "salidas"]} widths={[140, 160]} rowH={46} size={24} hot={3} rows={[["9", "1001"], ["10", "1010"], ["15", "1111"], ["16", "0000"]]} />],
    ]),
    hoja("A medida", "Contar hasta donde quieras", "No todo va de dieciséis en dieciséis.", [
      ["Una **puerta AND** vigila las salidas que valen 1 en el número final. Cuando todas lo están, activa el **borrado** y la cuenta empieza de cero."],
      ["En los **asíncronos**, cada biestable espera al anterior y los retrasos se suman. En los **síncronos**, todos reciben el reloj a la vez: van más deprisa."],
    ], [
      ["Contador que se borra en diez", <><Caja x={130} y={150} w={120} h={180} text="contador" size={21} />{[8, 4, 2, 1].map((v, k) => <g key={v}><P d={`M190,${84 + k * 44} H230`} w={3} /><T x={246} y={91 + k * 44} size={21} bold color={k % 2 ? TPAL.muted : TPAL.accent}>{String(v)}</T></g>)}<Puerta x={360} y={128} g="AND" k={1.3} /><P d="M262,84 H290 V116.3 H308 M262,172 H290 V139.7 H308 M417,128 V276 H130 V242" w={3} /><T x={280} y={266} size={21} bold color={TPAL.warn}>borrar</T></>],
      ["Retraso de cada tipo", <Barras key="b" x={140} y={90} w={200} max={4} h={36} gap={76} size={22} rows={[["asíncrono", 4, "4 retrasos", TPAL.warn], ["síncrono", 1, "1 retraso", TPAL.ok]]} />],
    ]),
  ],
  eyebrow: "Conecta el borrado",
  reto: "Cajas de doce en doce",
  say: "Escribe el número en binario y mira dónde están los unos.",
  pista: "12 = 8 + 4.",
  lead: "Un contador de cuatro bits cuenta las latas que caen en una caja. Al llegar a 12 debe borrarse y empezar otra.",
  hint: "Pulsa las salidas que llegan a la puerta y elige la puerta.",
  action: "Dejar caer latas",
  inicial: { q3: 1, q2: 0, q1: 1, q0: 0, g: 1 },
  filas: [["g", "La puerta es", "puerta", ["AND", "OR"]]],
  toques: QS.map((k, i) => [k, `salida de ${[8, 4, 2, 1][i]}`, 2] as const),
  caption: "Contador de cuatro bits",
  panel: "La cinta",
  pruebas: (s) => [["Latas por caja", String(resetAt(s) || 16), resetAt(s) === 12]],
  parado: "Cinta parada",
  estado: (_, ok) => (ok ? "Docenas exactas" : "La caja no lleva 12"),
  placa: ["Bien conectado", "Revisa"],
  check: checkCounter,
  dibujo: (s, { tested, ok, toca }) => (
    <>
      <R x={20} y={50} w={72} h={196} f={TPAL.blueprintSoft} s={TPAL.blueprint} sw={3} rx={6} />
      {QS.map((k, i) => {
        const y = 76 + i * 48;
        return (
          <g key={k}>
            <T x={62} y={y + 7} size={21} bold color={TPAL.blueprint}>{String([8, 4, 2, 1][i])}</T>
            <P d={`M92,${y} H108 ${s[k] ? `M108,${y} L134,${y} H${[164, 152, 152, 164][i]} V${148 + (i - 1.5) * 8} H172` : `M108,${y} L130,${y - 14}`}`} s={s[k] ? TPAL.accent : TPAL.steelDark} w={3.4} />
            <Press {...toca(k)}><R x={98} y={y - 20} w={46} h={32} f="transparent" s={TPAL.steelMid} sw={1.6} rx={6} /></Press>
          </g>
        );
      })}
      <g transform="translate(190 148)"><P d={s.g ? "M-20,-24 H-8 Q18,-20 30,0 Q18,20 -8,24 H-20 Q-10,0 -20,-24 Z" : "M-20,-24 H4 A24,24 0 0 1 4,24 H-20 Z"} f={tested && ok ? TPAL.okSoft : "#ffffff"} w={3} /></g>
      <P d="M220,148 H232 V270 H56 V248" s={TPAL.warn} w={3} />
      <T x={140} y={262} size={17} bold color={TPAL.warn}>borrar</T>
    </>
  ),
});
