"use client";

import { TPAL } from "../tec1/dibujo-tec";
import { Barras, Tabla } from "../tec1b/sostenible";
import { Flecha } from "../tec3/electronica";
import { T } from "../tec3/hoja";
import { n } from "../tec3/piezas";
import { AIRE, Embolo } from "./fluidos";
import { P, R, bien, crear, hoja, mal, type Sel } from "./montaje";
import { Cota } from "./principios";

/** Tecnología Industrial II · 08 Automatización neumática · 2. Caudal y humedad del aire. */

const DIAM = [32, 50, 63] as const;
const VEL = [0.25, 0.5, 1] as const;
const area = (mm: number) => (Math.PI * (mm / 10) ** 2) / 4;
/** Fuerza en N con `bar` de manómetro, y litros por minuto de aire libre que gasta el cilindro a `v` m/s. */
export const thrust = (mm: number, bar = 6) => area(mm) * bar * 10;
export const freeAir = (mm: number, v: number, bar = 6) => ((bar + 1) * area(mm) * v * 100 * 60) / 1000;

type S = Sel<"d" | "v">;
export function checkFlow({ d, v }: S) {
  const [f, t, qa] = [thrust(DIAM[d]), 0.5 / VEL[v], freeAir(DIAM[d], VEL[v])];
  if (f < 784) return mal(`Con 6 bar, el émbolo de ${DIAM[d]} mm empuja ${n(f, 0)} N y la carga pesa 784 N: no sube.`);
  if (t > 1.2) return mal(`A ${n(VEL[v])} m/s la carrera de 0,5 m dura ${n(t)} s. El ciclo solo deja 1,2 s.`);
  if (qa > 500) return mal(`Gasta ${n(qa, 0)} l/min de aire libre y el compresor da 500. La presión caería durante la carrera.`);
  return bien(`Empuja ${n(f, 0)} N y sube en 1 s. A 7 bar absolutos circulan ${n(qa / 7, 0)} l/min, que son ${n(qa, 0)} l/min de aire libre.`);
}

const Caja3 = ({ x, w, gotas, agua = 0 }: { x: number; w: number; gotas: number; agua?: number }) => (
  <>
    <R x={x} y={90} w={w} h={130} f={TPAL.waterSoft} s={TPAL.blueprint} sw={3} />
    {agua > 0 && <R x={x} y={220 - agua} w={w} h={agua} f={TPAL.water} s={TPAL.blueprint} />}
    {Array.from({ length: gotas }, (_, k) => <circle key={k} cx={x + w * (0.2 + 0.3 * (k % 3))} cy={112 + 30 * Math.floor(k / 3)} r={5} fill={TPAL.water} />)}
  </>
);

export default crear<"d" | "v">({
  id: "tec2b-80",
  title: "Caudal y humedad del aire",
  hojas: [
    hoja("Volumen por minuto", "El caudal de un cilindro", "En un segundo, el émbolo barre su superficie por lo que avanza.", [
      ["El **caudal** es el volumen que pasa por una sección en la unidad de tiempo. En un cilindro es la superficie del émbolo por su velocidad:", "=Q = \\dfrac{V}{t} = S\\,v", "Se mide en m³/h, en l/min o en l/s."],
      ["Un émbolo de **40 mm** tiene **12,57 cm²**. A **0,5 m/s**, que son 300 dm/min:", "=Q = 0{,}1257\\ \\text{dm}^2\\cdot 300\\ \\tfrac{\\text{dm}}{\\text{min}} = 37{,}7\\ \\text{l/min}", "Para levantar 80 kg necesita 784 N entre 12,57 cm²: unos **6,2 bar**."],
    ], [
      ["El émbolo barre un volumen", <>
        <Embolo x={60} y={100} w={260} h={90} pos={0.6} tras={AIRE} rod={16} />
        <T x={130} y={152} size={24} bold color={TPAL.blueprintDark}>V</T>
        <Cota x1={42} y1={100} x2={42} y2={190} text="S" tx={24} ty={152} />
        <Flecha x1={340} y1={78} x2={430} y2={78} color={TPAL.accent} width={4} head={9} />
        <T x={385} y={62} size={22} bold color={TPAL.accent}>v</T>
        <P d="M80,190 V240" w={6} s={TPAL.blueprint} />
        <T x={96} y={236} size={21} bold color={TPAL.blueprint} anchor="start">Q</T>
      </>],
      ["Cilindro de 40 milímetros que levanta 80 kilos", <>
        <g transform="rotate(-90 150 250)"><Embolo x={150} y={215} w={140} h={70} pos={0.5} tras={AIRE} rod={14} /></g>
        <R x={125} y={0} w={120} h={44} f={TPAL.woodMid} s={TPAL.woodStroke} />
        <T x={185} y={30} size={22} bold>80 kg</T>
        <T x={270} y={120} size={21} anchor="start">Ø 40 mm; 12,57 cm²</T>
        <T x={270} y={160} size={21} anchor="start" color={TPAL.accent}>0,5 m/s</T>
        <T x={270} y={200} size={21} anchor="start" color={TPAL.blueprint} bold>37,7 l/min a 6,4 bar</T>
      </>],
    ]),
    hoja("Aire libre", "El mismo aire, dos volúmenes", "Los compresores se venden por el aire que aspiran de la atmósfera.", [
      ["El aire comprimido ocupa menos. Para comparar caudales se pasan todos a **aire libre**, a presión atmosférica, con Boyle-Mariotte y **presiones absolutas**:", "=p_1\\,V_1 = p_2\\,V_2"],
      ["A 6,4 bar de manómetro hay **7,4 bar absolutos**. Los 37,7 l/min del cilindro son:", "=V_2 = \\dfrac{7{,}4\\cdot 37{,}7}{1} \\approx 279\\ \\text{l/min}", "Ese es el caudal que debe aspirar el compresor. El error típico es olvidar sumar 1 bar."],
    ], [
      ["Al comprimir, el volumen baja", <>
        <R x={40} y={70} w={150} h={170} f={TPAL.waterSoft} s={TPAL.blueprint} />
        <R x={300} y={197} w={150} h={43} f={AIRE} s={TPAL.blueprint} />
        <T x={115} y={160} size={21} bold color={TPAL.blueprint}>aire libre</T>
        <T x={375} y={225} size={20} bold color={TPAL.blueprintDark}>comprimido</T>
        <T x={115} y={268} size={20}>1 bar absoluto</T>
        <T x={375} y={268} size={20}>4 bar absolutos</T>
        <Flecha x1={205} y1={180} x2={285} y2={180} color={TPAL.accent} width={4} head={9} />
        <T x={245} y={160} size={20} bold color={TPAL.accent}>× 4</T>
      </>],
      ["37,7 litros comprimidos son 279 de aire libre", <>
        <Barras x={150} y={80} w={220} max={300} h={36} gap={80} size={20} rows={[["comprimido", 37.7, "37,7", TPAL.accent], ["aire libre", 279, "279", TPAL.blueprint]]} />
        <T x={260} y={250} size={21}>7,4 veces más; en l/min</T>
      </>],
    ]),
    hoja("Agua en el aire", "Al comprimir, el aire gotea", "Piensa en una esponja mojada que se aprieta.", [
      ["La **humedad absoluta** son los gramos de vapor por m³. La **relativa** compara ese vapor con el máximo que cabe a esa temperatura: al **100 %** el aire está saturado. La **específica** divide la masa de vapor entre la de aire seco."],
      ["Al comprimir a la misma temperatura, el vapor queda más apretado y la **humedad relativa sube**. Si pasa del 100 %, el sobrante **condensa**.", "Por eso aparece agua en el depósito, y hay que sacarla con filtros y secadores."],
    ], [
      ["Tres maneras de dar la humedad", <Tabla key="t" x={24} y={60} cols={["humedad", "compara", "unidad"]} widths={[130, 210, 92]} rowH={48} size={20} rows={[["absoluta", "vapor por m³", "g/m³"], ["relativa", "vapor y máximo", "%"], ["específica", "vapor y aire seco", "g/kg"]]} />],
      ["El vapor sobrante se vuelve agua", <>
        <Caja3 x={30} w={210} gotas={6} />
        <Caja3 x={350} w={70} gotas={3} agua={34} />
        <Flecha x1={256} y1={155} x2={334} y2={155} color={TPAL.accent} width={4} head={9} />
        <T x={135} y={76} size={20} bold>aspirado</T>
        <T x={385} y={76} size={20} bold>comprimido</T>
        <T x={135} y={250} size={21} color={TPAL.blueprint}>50 %</T>
        <T x={385} y={250} size={21} color={TPAL.warn} bold>100 % y agua</T>
      </>],
    ]),
  ],
  eyebrow: "Sube la carga",
  reto: "Un cilindro para este compresor",
  say: "Hay tres límites a la vez: la fuerza, el tiempo y el aire que da el compresor.",
  pista: "Con 6 bar, cada cm² empuja 60 N. El caudal de aire libre es siete veces el del cilindro.",
  lead: "Un elevador sube 80 kg a 0,5 m de altura en 1,2 s como mucho. La red da 6 bar de manómetro y el compresor aspira 500 l/min de aire libre.",
  hint: "Elige el diámetro del émbolo y la velocidad de subida.",
  action: "Subir la carga",
  inicial: { d: 0, v: 0 },
  filas: [["d", "Diámetro del émbolo, en mm", "diámetro", ["32", "50", "63"]], ["v", "Velocidad, en m/s", "velocidad", ["0,25", "0,5", "1"]]],
  caption: "Elevador de 80 kilos a 6 bar",
  panel: "Condiciones",
  pruebas: ({ d, v }) => {
    const [f, t, qa] = [thrust(DIAM[d]), 0.5 / VEL[v], freeAir(DIAM[d], VEL[v])];
    return [["Empuje ≥ 784 N", `${n(f, 0)} N`, f >= 784], ["Tiempo ≤ 1,2 s", `${n(t)} s`, t <= 1.2], ["Aire ≤ 500 l", `${n(qa, 0)} l/min`, qa <= 500]];
  },
  parado: "La carga está abajo",
  estado: (_, ok) => (ok ? "Sube en 1 s" : "El elevador no cumple"),
  placa: ["Elevador válido", "No vale"],
  check: checkFlow,
  dibujo: ({ d }, { tested, ok }) => {
    const h = DIAM[d] * 0.9;
    const up = tested && ok ? 60 : 0;
    return (
      <>
        <R x={124 - h / 2} y={168} w={h} h={104} s={TPAL.ink} sw={3} />
        <R x={124 - h / 2} y={250 - up} w={h} h={22 + up} f={AIRE} s={TPAL.ink} sw={3} />
        <R x={118} y={130 - up} w={12} h={114} f={TPAL.steelMid} />
        <R x={124 - h / 2 + 2} y={240 - up} w={h - 4} h={12} f={TPAL.steelDark} />
        <R x={64} y={92 - up} w={120} h={40} f={TPAL.woodMid} s={TPAL.woodStroke} />
        <T x={124} y={119 - up} size={21} bold>80 kg</T>
        <T x={124 + h / 2 + 10} y={226} size={17} anchor="start" color={TPAL.muted}>{`Ø ${DIAM[d]}`}</T>
      </>
    );
  },
});
