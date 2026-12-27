"use client";

import { TPAL } from "../tec1/dibujo-tec";
import { Tabla } from "../tec1b/sostenible";
import { Flecha } from "../tec3/electronica";
import { T } from "../tec3/hoja";
import { Contacto, Bobina } from "./logica";
import { P, bien, crear, hoja, mal, type Sel } from "./montaje";

/** Tecnología Industrial II · 13 Circuitos secuenciales · 6. Teoría bimodal: grafos y ecuaciones. */

type K = "mar" | "par" | "km" | "tip";
export function checkBelt({ mar, par, km, tip }: Sel<K>) {
  if (!tip) return mal("Con paros normalmente abiertos no pasa corriente hasta que los pulsas: la cinta solo se movería apretando el paro.");
  if (!mar) return mal("En serie habría que pulsar las dos marchas a la vez, una en cada punta de la cinta.");
  if (par) return mal("Con los paros en paralelo, al pulsar uno la corriente sigue pasando por el otro: la cinta no se detiene.");
  if (km !== 1) return mal(km ? "En serie con la marcha, el contacto de KM está abierto en reposo: la cinta no arranca nunca." : "Sin contacto de KM no hay memoria: la cinta se para en cuanto sueltas la marcha.");
  return bien("KM se activa si ningún paro está pulsado y se pulsa una marcha o la otra, o si ya estaba activo.");
}

export default crear<K>({
  id: "tec2b-139",
  title: "Teoría bimodal: grafos y ecuaciones",
  hojas: [
    hoja("Dos modos", "El grafo", "Todo aparato está parado o en marcha. ¿Qué lo cambia?", [
      ["La **teoría bimodal** dibuja cada contactor con **dos estados**, activado y desactivado, y una flecha para cada cambio."],
      ["Sobre cada flecha se escribe **la condición** que lo provoca. Para el motor: el pulsador SB₁ lo activa y SB₂ lo desactiva."],
    ], [
      ["Dos estados y dos cambios", <><circle cx={120} cy={150} r={56} fill={TPAL.stoneLight} stroke={TPAL.steelDark} strokeWidth={3.4} /><circle cx={360} cy={150} r={56} fill={TPAL.accentSoft} stroke={TPAL.accent} strokeWidth={3.4} /><T x={120} y={158} size={23} bold color={TPAL.steelDark}>parado</T><T x={360} y={158} size={23} bold color={TPAL.accent}>marcha</T><P d="M160,106 Q240,50 316,100" w={3.4} /><Flecha x1={306} y1={94} x2={322} y2={105} width={3.4} head={11} /><P d="M320,194 Q240,250 164,200" w={3.4} /><Flecha x1={174} y1={206} x2={158} y2={195} width={3.4} head={11} /></>],
      ["Condiciones sobre las flechas", <><circle cx={120} cy={150} r={56} fill={TPAL.stoneLight} stroke={TPAL.steelDark} strokeWidth={3.4} /><circle cx={360} cy={150} r={56} fill={TPAL.accentSoft} stroke={TPAL.accent} strokeWidth={3.4} /><T x={120} y={158} size={23} bold color={TPAL.steelDark}>parado</T><T x={360} y={158} size={23} bold color={TPAL.accent}>marcha</T><P d="M160,106 Q240,50 316,100" s={TPAL.ok} w={3.4} /><Flecha x1={306} y1={94} x2={322} y2={105} color={TPAL.ok} width={3.4} head={11} /><P d="M320,194 Q240,250 164,200" s={TPAL.warn} w={3.4} /><Flecha x1={174} y1={206} x2={158} y2={195} color={TPAL.warn} width={3.4} head={11} /><T x={240} y={58} size={25} bold color={TPAL.ok}>SB₁</T><T x={240} y={262} size={25} bold color={TPAL.warn}>SB₂</T></>],
    ]),
    hoja("La ecuación", "Del grafo al esquema", "Una frase que se convierte en cables.", [
      ["La bobina recibe corriente si **no** se pulsa el paro **y** se pulsa la marcha **o** ya estaba activada:", "=KM_1 = \\overline{SB_2}\\cdot(SB_1 + KM_1)"],
      ["En el esquema, **y** es serie y **o** es paralelo. El contacto de KM₁ en paralelo con la marcha es la **realimentación**: mantiene la bobina al soltar."],
    ], [
      ["Esquema de marcha y paro", <>
        <P d="M120,30 H360" w={3} /><P d="M200,30 V42" w={3} /><Contacto x={200} y={66} nc label="SB₂" color={TPAL.warn} /><P d="M200,91 V120 H290 V131 M200,120 V131 M200,181 V196 H290 V181 M200,196 V216" w={3} />
        <Contacto x={200} y={156} label="SB₁" color={TPAL.ok} /><Contacto x={290} y={156} label="KM₁" color={TPAL.accent} der /><Bobina x={200} y={242} text="KM₁" w={70} /><P d="M200,270 V286 M120,286 H360" w={3} />
      </>],
      ["Serie y paralelo", <Tabla key="t" x={60} y={60} cols={["en la frase", "en el esquema"]} widths={[150, 210]} rowH={48} size={23} rows={[["y", "en serie"], ["o", "en paralelo"], ["no", "contacto NC"]]} />],
    ]),
    hoja("Varios mandos", "Dos marchas y dos paros", "Las marchas y los paros se conectan justo al revés.", [
      ["Para arrancar **desde cualquiera** de dos sitios, las marchas (NA) van en **paralelo**. Si hiciera falta pulsar las dos a la vez, en **serie**."],
      ["Para parar **desde cualquiera**, los paros (NC) van en **serie**: basta con que se abra uno para cortar.", "Es el mismo cambio de «y» por «o» de las leyes de De Morgan."],
    ], [
      ["Marchas en paralelo", <><P d="M120,60 H360 M180,60 V125 M300,60 V125 M180,175 V240 M300,175 V240 M120,240 H360" w={3} /><Contacto x={180} y={150} label="SB₁" color={TPAL.ok} size={22} /><Contacto x={300} y={150} label="SB₃" color={TPAL.ok} der size={22} /></>],
      ["Paros en serie", <><P d="M240,40 V65 M240,115 V175 M240,225 V260" w={3} /><Contacto x={240} y={90} nc label="SB₂" color={TPAL.warn} size={22} /><Contacto x={240} y={200} nc label="SB₄" color={TPAL.warn} size={22} /></>],
    ]),
  ],
  eyebrow: "Conecta la maniobra",
  reto: "Una cinta con mandos en las dos puntas",
  say: "Di la frase con «y» y con «o» antes de conectar nada.",
  pista: "Marcha: una o la otra. Paro: basta con que se abra uno.",
  lead: "En cada punta de la cinta hay una marcha y un paro. Desde cualquiera se arranca y se para, y al soltar la marcha la cinta sigue.",
  hint: "Elige cómo van las marchas, los paros y el contacto de KM.",
  action: "Probar los cuatro pulsadores",
  inicial: { mar: 0, par: 1, km: 0, tip: 0 },
  filas: [["tip", "Los paros son", "tipo de paro", ["NA", "NC"]], ["par", "Los dos paros van", "paros", ["En serie", "En paralelo"]], ["mar", "Las dos marchas van", "marchas", ["En serie", "En paralelo"]], ["km", "Contacto de KM", "contacto", ["No hay", "Paralelo", "Serie"]]],
  caption: "Esquema de maniobra",
  parado: "Sin probar",
  estado: (_, ok) => (ok ? "Manda desde las dos puntas" : "Algún pulsador falla"),
  pie: [360, 262],
  check: checkBelt,
  dibujo: ({ mar, par, km, tip }) => {
    const mini = (x: number, y: number, k: number, nc: boolean, color: string, label: string, der = false) => <g key={label} transform={`translate(${x} ${y}) scale(${k})`}><Contacto x={0} y={0} nc={nc} color={color} label={label} der={der} size={17 / k} /></g>;
    return (
      <>
        {par
          ? <><P d="M84,34 H144 M84,34 V45 M144,34 V45 M84,95 V106 H144 V95 M114,28 V34 M114,106 V114" w={3} />{mini(84, 70, 1, tip === 1, TPAL.warn, "SB₂")}{mini(144, 70, 1, tip === 1, TPAL.warn, "SB₄", true)}</>
          : <><P d="M114,28 V34" w={3} />{mini(114, 54, 0.8, tip === 1, TPAL.warn, "SB₂")}{mini(114, 94, 0.8, tip === 1, TPAL.warn, "SB₄")}</>}
        {mar
          ? <><P d="M114,114 V124 M84,124 H144 M84,124 V135 M144,124 V135 M84,185 V196 H144 V185" w={3} />{mini(84, 160, 1, false, TPAL.ok, "SB₁")}{mini(144, 160, 1, false, TPAL.ok, "SB₃")}</>
          : <>{mini(114, 134, 0.8, false, TPAL.ok, "SB₁")}<P d="M114,154 V156 M114,114 V124" w={3} />{mini(114, 176, 0.8, false, TPAL.ok, "SB₃")}</>}
        {km === 1 && <><P d={`M${mar ? 144 : 114},${mar ? 124 : 118} H196 V135 M196,185 V${mar ? 196 : 200} H${mar ? 144 : 114}`} w={3} />{mini(196, 160, 1, false, TPAL.accent, "KM", false)}</>}
        {km === 2 ? <><g transform="translate(114 214) scale(0.72)"><Contacto x={0} y={0} color={TPAL.accent} label="KM" der size={23} /></g></> : <P d="M114,196 V232" w={3} />}
        <Bobina x={114} y={258} text="KM" w={60} /><P d="M60,286 H168" w={3} />
      </>
    );
  },
});
