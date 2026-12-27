"use client";

import { TPAL, q } from "../tec1/dibujo-tec";
import { Barras } from "../tec1b/sostenible";
import { Flecha } from "../tec3/electronica";
import { T } from "../tec3/hoja";
import { AIRE } from "./fluidos";
import { P, R, bien, crear, hoja, mal, type Sel } from "./montaje";

/** Tecnología Industrial II · 08 Automatización neumática · 3. Producción de aire comprimido: compresores. */

const TIPO = ["émbolo", "paletas", "tornillo"] as const;
type K = "taller" | "clinica" | "fabrica";
export function checkCompressors({ taller, clinica, fabrica }: Sel<K>) {
  if (clinica === 0) return mal("El de émbolo hace ruido y da el aire a golpes: junto a los pacientes no sirve.");
  if (fabrica === 0) return mal("Día y noche sin parar, el de émbolo se desgasta y necesita muchas paradas de mantenimiento.");
  if (fabrica === 1) return mal("La fábrica pide 13 bar día y noche con poco desgaste. Eso es trabajo de un compresor de tornillo.");
  if (clinica === 2) return mal("El de tornillo es caro y aquí se usa dos horas al día: no se amortiza. Hay otro silencioso y más sencillo.");
  if (taller !== 0) return mal(`En el taller nadie pide silencio y el dinero manda: el de ${TIPO[taller]} cuesta más de lo necesario.`);
  return bien("Émbolo en el taller, por precio y flexibilidad; paletas en la clínica, por silencio y caudal constante; tornillo en la fábrica, por su poco desgaste.");
}

const Maquina = ({ x, y, tipo, k = 1 }: { x: number; y: number; tipo: number; k?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${k})`} pointerEvents="none">
    {tipo === 0 && (
      <>
        <R x={-22} y={-44} w={44} h={52} f={AIRE} sw={3} />
        <R x={-20} y={-20} w={40} h={16} f={TPAL.steelDark} />
        <P d="M0,-8 L13,28" w={5} s={TPAL.steelStroke} />
        <circle cx={0} cy={28} r={22} fill="none" stroke={TPAL.steelStroke} strokeWidth={3} />
        <circle cx={13} cy={28} r={5} fill={TPAL.accent} />
      </>
    )}
    {tipo === 1 && (
      <>
        <circle r={42} fill={AIRE} stroke={TPAL.steelStroke} strokeWidth={3} />
        <circle cx={0} cy={10} r={29} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2.4} />
        {[0, 60, 120, 180, 240, 300].map((a) => {
          const [c, s] = [Math.cos((a * Math.PI) / 180), Math.sin((a * Math.PI) / 180)];
          const far = -10 * s + Math.sqrt(100 * s * s + 1764 - 100);
          return <path key={a} d={`M${q(16 * c)},${q(10 + 16 * s)} L${q(far * c)},${q(10 + far * s)}`} stroke={TPAL.accent} strokeWidth={3.4} />;
        })}
      </>
    )}
    {tipo === 2 &&
      [-18, 18].map((dy) => (
        <g key={dy}>
          <R x={-50} y={dy - 16} w={100} h={32} f={TPAL.steelMid} sw={2.4} rx={4} />
          {[-40, -20, 0, 20].map((dx) => <path key={dx} d={`M${dx + (dy < 0 ? 0 : 18)},${dy - 15} L${dx + (dy < 0 ? 18 : 0)},${dy + 15}`} stroke={TPAL.accent} strokeWidth={3.4} />)}
        </g>
      ))}
  </g>
);

export default crear<K>({
  id: "tec2b-81",
  title: "Producción de aire comprimido: compresores",
  hojas: [
    hoja("Relación de compresión", "Qué hace un compresor", "Aspira aire de la calle y lo entrega apretado.", [
      ["El **compresor** toma aire y lo impulsa a una presión mayor. Lo mueve un motor eléctrico o térmico. Al elegirlo se miran dos datos: su **caudal** y su **relación de compresión**.", "=r = \\dfrac{p_{abs,\\,salida}}{p_{abs,\\,entrada}}"],
      ["Si aspira a **1 bar** y entrega a **6 bar** de manómetro:", "=r = \\dfrac{6+1}{1} = 7", "Es un número sin unidades y se calcula con presiones absolutas. A la misma temperatura, el aire ocupa la séptima parte."],
    ], [
      ["Un compresor entre la atmósfera y el depósito", <>
        <Flecha x1={20} y1={160} x2={96} y2={160} color={TPAL.blueprint} width={4} head={9} />
        <T x={56} y={140} size={20} bold color={TPAL.blueprint}>aire</T>
        <circle cx={150} cy={160} r={48} fill="#ffffff" stroke={TPAL.ink} strokeWidth={3} />
        <P d="M122,122 L196,146 M122,198 L196,174" w={3} />
        <T x={150} y={240} size={20} bold>compresor</T>
        <P d="M198,160 H270" w={6} s={TPAL.blueprint} />
        <R x={270} y={110} w={170} h={100} f={AIRE} s={TPAL.steelStroke} rx={40} sw={3} />
        <T x={355} y={167} size={21} bold color={TPAL.blueprintDark}>depósito</T>
      </>],
      ["De 1 a 7 bar absolutos", <>
        <Barras x={130} y={76} w={230} max={7} h={36} gap={70} size={20} rows={[["entrada", 1, "1 bar", TPAL.blueprint], ["salida", 7, "7 bar", TPAL.accent]]} />
        <T x={245} y={250} size={24} bold color={TPAL.accent}>r = 7</T>
      </>],
    ]),
    hoja("Alternativos", "El compresor de émbolo", "Es un motor de coche al revés: el eje mueve el pistón.", [
      ["Un eje con una excéntrica y una **biela** mueven el pistón. Al bajar, entra aire por la válvula de **aspiración**. Al subir, las dos válvulas están cerradas y el aire se comprime hasta que abre la de **salida**."],
      ["Da entre **6 y 10 bar** en una etapa y hasta **15 bar** en dos, refrigeradas con agua o aceite.", "Es el más usado: barato y capaz de trabajar con caudales y presiones muy distintos. Su defecto es el **ruido**."],
    ], [
      ["Aspiración y compresión", <>
        {[0, 1].map((k) => (
          <g key={k} transform={`translate(${130 + k * 220} 0)`}>
            <R x={-45} y={70} w={90} h={130} f={AIRE} s={TPAL.ink} sw={3} />
            <R x={-43} y={k ? 104 : 164} w={86} h={24} f={TPAL.steelDark} />
            <R x={-44} y={k ? 128 : 188} w={88} h={k ? 72 : 12} s="none" />
            <P d={`M0,${k ? 128 : 188} L${k ? 14 : 14},252`} w={6} s={TPAL.steelStroke} />
            <circle cx={0} cy={252} r={20} fill="none" stroke={TPAL.steelStroke} strokeWidth={3} />
            <Flecha x1={k ? 24 : -24} y1={k ? 74 : 34} x2={k ? 24 : -24} y2={k ? 32 : 78} color={k ? TPAL.warn : TPAL.blueprint} width={4} head={8} />
            <Flecha x1={66} y1={k ? 160 : 100} x2={66} y2={k ? 100 : 160} color={TPAL.accent} width={3.4} head={8} />
            <T x={0} y={304} size={21} bold color={k ? TPAL.warn : TPAL.blueprint}>{k ? "comprime y sale" : "aspira"}</T>
          </g>
        ))}
      </>],
      ["Presiones del compresor de émbolo", <>
        <Maquina x={80} y={150} tipo={0} k={1.7} />
        <Barras x={256} y={90} w={130} max={15} h={34} gap={70} size={20} rows={[["1 etapa", 10, "10 bar", TPAL.blueprint], ["2 etapas", 15, "15 bar", TPAL.accent]]} />
        <T x={310} y={256} size={21} bold color={TPAL.warn}>barato; ruidoso</T>
      </>],
    ]),
    hoja("Rotativos", "Paletas y tornillo", "Giran sin parar: por eso el aire sale seguido y hacen menos ruido.", [
      ["En el de **paletas**, un rotor descentrado lleva paletas que la fuerza centrífuga aprieta contra la pared. Entre dos paletas queda una cámara que se va encogiendo. Es **muy silencioso** y su caudal es casi constante."],
      ["En el de **tornillo**, dos tornillos helicoidales engranados empujan y aprietan el aire. Da hasta unos **8 m³/min** entre **7 y 14 bar**. Es caro, pero se desgasta poco: compensa cuando trabaja muchas horas."],
    ], [
      ["Compresor de paletas", <>
        <Maquina x={170} y={150} tipo={1} k={2.5} />
        <T x={290} y={90} size={20} anchor="start">cámara grande</T>
        <T x={290} y={118} size={20} anchor="start" color={TPAL.blueprint}>junto a la entrada</T>
        <T x={290} y={200} size={20} anchor="start">cámara pequeña</T>
        <T x={290} y={228} size={20} anchor="start" color={TPAL.warn}>junto a la salida</T>
      </>],
      ["Compresor de tornillo", <>
        <Maquina x={240} y={140} tipo={2} k={2.3} />
        <Flecha x1={40} y1={140} x2={112} y2={140} color={TPAL.blueprint} width={4.4} head={9} />
        <Flecha x1={368} y1={140} x2={440} y2={140} color={TPAL.warn} width={4.4} head={9} />
        <T x={240} y={262} size={22} bold color={TPAL.accent}>8 m³/min; de 7 a 14 bar</T>
      </>],
    ]),
  ],
  eyebrow: "Reparte las máquinas",
  reto: "Tres clientes, tres compresores",
  say: "Pregúntate qué manda en cada sitio: el precio, el silencio o las horas de trabajo.",
  pista: "El más caro solo compensa si trabaja día y noche. El más barato solo molesta donde hay gente en silencio.",
  lead: "Taller: 8 bar a ratos y poco dinero. Clínica: 7 bar, dos horas al día y en silencio. Fábrica: 13 bar las 24 horas y sin apenas paradas.",
  hint: "Elige el compresor de cada cliente. El dibujo cambia con tu elección.",
  action: "Instalar los tres",
  inicial: { taller: 1, clinica: 0, fabrica: 0 },
  filas: [["taller", "Taller de coches", "taller", TIPO], ["clinica", "Clínica dental", "clínica", TIPO], ["fabrica", "Fábrica de botellas", "fábrica", TIPO]],
  caption: "Compresores elegidos",
  panel: "Qué dice cada cliente",
  pruebas: ({ taller, clinica, fabrica }) => [["Taller", taller === 0 ? "contento" : "es caro", taller === 0], ["Clínica", clinica === 1 ? "contenta" : clinica ? "es caro" : "hay ruido", clinica === 1], ["Fábrica", fabrica === 2 ? "contenta" : fabrica ? "falta presión" : "se desgasta", fabrica === 2]],
  parado: "Máquinas sin instalar",
  estado: (_, ok) => (ok ? "Tres clientes contentos" : "Hay una queja"),
  pie: [122, 308],
  placa: ["Bien repartidos", "Hay quejas"],
  check: checkCompressors,
  dibujo: ({ taller, clinica, fabrica }) =>
    [["taller", taller], ["clínica", clinica], ["fábrica", fabrica]].map(([name, v], k) => (
      <g key={name}>
        <T x={20} y={76 + k * 88} size={20} anchor="start">{String(name)}</T>
        <Maquina x={166} y={70 + k * 88} tipo={Number(v)} k={0.78} />
      </g>
    )),
});
