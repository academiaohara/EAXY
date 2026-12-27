"use client";

import { TPAL } from "../tec1/dibujo-tec";
import { Barras, Tabla } from "../tec1b/sostenible";
import { Flecha } from "../tec3/electronica";
import { T } from "../tec3/hoja";
import { n } from "../tec3/piezas";
import { Caja } from "../tec4/control";
import { P, R, bien, crear, hoja, mal, type Sel } from "./montaje";

/** Tecnología Industrial II · 11 Componentes de un sistema de control · 6. Galgas extensométricas. */

const S = [25, 50, 200] as const;
const KG = [2, 4, 120] as const;
/** Deformación y aumento de resistencia de una galga de 5 000 Ω en un tirante de acero con 5 000 N. */
export const strain = (s: number) => 5000 / s / 220000;
export const gauge = (s: number, k: number) => 5000 * k * strain(s);
type K = "s" | "k" | "pos";
export function checkGauge({ s, k, pos }: Sel<K>) {
  const sigma = 5000 / S[s];
  if (sigma > 150) return mal(`La tensión es de ${n(sigma, 0)} N/mm² y el límite, 150. El tirante se deformaría para siempre.`);
  if (pos === 0) return mal("Pegada de través, el hilo de la galga no se estira con la pieza: apenas cambia su resistencia.");
  const d = gauge(S[s], KG[k]);
  if (d < 8) return mal(`La resistencia solo cambia ${n(d, 1)} Ω en 5 000. El amplificador necesita al menos 8 Ω para distinguirlo.`);
  if (d > 50) return mal(`La resistencia cambia ${n(d, 0)} Ω: se sale de la escala del puente, que admite 50 Ω.`);
  return bien(`El acero trabaja a ${n(sigma, 0)} N/mm², sin peligro, y la galga cambia ${n(d, 1)} Ω: se mide bien.`);
}

export default crear<K>({
  id: "tec2b-115",
  title: "Galgas extensométricas",
  hojas: [
    hoja("El hilo que avisa", "Estirar cambia la resistencia", "Más largo y más fino: a la corriente le cuesta más pasar.", [
      ["Una **galga extensométrica** es un hilo muy fino en zigzag, **pegado** a la pieza. Si la pieza se estira, el hilo se alarga y se afina, y su resistencia **crece**."],
      ["El cambio es proporcional a la deformación ε. El **factor de galga** K dice cuánto:", "=R = R_0\\,(1 + K\\,\\varepsilon)", "Con doble K, doble cambio y más fácil de medir."],
    ], [
      ["Galga pegada a una pletina", <>
        <R x={50} y={90} w={380} h={120} f={TPAL.steelMid} sw={3} />
        <R x={150} y={112} w={180} h={76} f="#fdf6e3" s={TPAL.copperDark} rx={4} />
        <P d="M160,122 H318 V134 H168 V146 H318 V158 H168 V170 H318 V180 H160" s={TPAL.copperMid} w={3.4} />
        <Flecha x1={52} y1={246} x2={8} y2={246} color={TPAL.accent} width={5} head={9} />
        <Flecha x1={428} y1={246} x2={472} y2={246} color={TPAL.accent} width={5} head={9} />
        <T x={240} y={254} size={22} bold color={TPAL.accent}>se estira</T>
      </>],
      ["Cambio según el factor de galga", <Barras key="b" x={100} y={90} w={230} max={20} h={36} gap={76} size={21} rows={[["K = 2", 10, "10 Ω", TPAL.blueprint], ["K = 4", 20, "20 Ω", TPAL.accent]]} />],
    ]),
    hoja("De la fuerza a los ohmios", "Tres pasos", "Fuerza, tensión, deformación y resistencia.", [
      ["La fuerza entre la sección da la **tensión**. Con la **ley de Hooke** se obtiene la deformación:", "=\\sigma = \\dfrac{F}{S} \\qquad \\varepsilon = \\dfrac{\\sigma}{E}"],
      ["Con 10 000 N, 30 mm² y acero de 220 000 N/mm²: ε = 0,0015. Una galga de 5 000 Ω y K = 2,5:", "=R = 5\\,000\\,(1 + 2{,}5\\cdot 0{,}0015) \\approx 5\\,018{,}9\\ \\Omega"],
    ], [
      ["Cadena de la fuerza a la resistencia", <>
        {[["fuerza", 100, 80], ["tensión", 360, 80], ["deformación", 360, 210], ["resistencia", 100, 210]].map(([t, x, y], k) => <Caja key={String(t)} x={Number(x)} y={Number(y)} w={134} h={56} text={String(t)} size={21} {...(k === 3 ? { color: TPAL.accent, fill: TPAL.accentSoft } : {})} />)}
        <Flecha x1={174} y1={80} x2={286} y2={80} width={4} head={9} /><Flecha x1={360} y1={114} x2={360} y2={176} width={4} head={9} /><Flecha x1={286} y1={210} x2={174} y2={210} width={4} head={9} />
        <T x={230} y={64} size={21} bold>: S</T><T x={392} y={152} size={21} bold>: E</T><T x={230} y={196} size={21} bold>· K</T>
      </>],
      ["Resistencia en reposo y con carga", <Tabla key="t" x={60} y={80} cols={["", "resistencia"]} widths={[170, 190]} rowH={56} size={23} rows={[["en reposo", "5 000 Ω"], ["10 000 N", "5 018,9 Ω"]]} />],
    ]),
    hoja("Medir tan poco", "El puente de Wheatstone", "Un cambio del 0,4 % no se ve en un polímetro.", [
      ["En reposo, con 2 V, pasan 0,4 mA. Con carga, 0,398 mA. Esa diferencia **no se aprecia** a simple vista."],
      ["En un **puente de Wheatstone**, cuatro resistencias iguales dejan el voltímetro a **cero**. Si la galga cambia un poco, aparece una tensión pequeña que se amplifica. Así funcionan las **básculas**."],
    ], [
      ["Corriente con y sin carga", <Barras key="b" x={130} y={90} w={200} max={0.4} h={36} gap={76} size={21} rows={[["en reposo", 0.4, "0,400 mA", TPAL.blueprint], ["con carga", 0.3985, "0,398 mA", TPAL.accent]]} />],
      ["Puente de Wheatstone con una galga", <>
        <P d="M240,40 L130,150 L240,260 L350,150 Z" w={3} />
        {[[185, 95, -45], [295, 95, 45], [185, 205, 45], [295, 205, -45]].map(([x, y, a], k) => <g key={k} transform={`translate(${x} ${y}) rotate(${a})`}><R x={-26} y={-11} w={52} h={22} f={k === 3 ? TPAL.accentSoft : "#ffffff"} s={k === 3 ? TPAL.accent : TPAL.ink} sw={3} /></g>)}
        <P d="M130,150 H214 M266,150 H350" w={3} />
        <circle cx={240} cy={150} r={26} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={3} />
        <T x={240} y={158} size={24} bold color={TPAL.blueprint}>V</T>
        <T x={362} y={232} size={22} bold color={TPAL.accent}>galga</T>
      </>],
    ]),
  ],
  eyebrow: "Monta la báscula",
  reto: "Pesar con un tirante de acero",
  say: "Primero que no se rompa. Luego, que se note.",
  pista: "Un tirante grueso apenas se estira y la galga no lo nota. Uno fino se deforma para siempre.",
  lead: "Un tirante de acero soporta 5 000 N. No debe pasar de 150 N/mm², y la galga de 5 000 Ω debe cambiar entre 8 y 50 Ω.",
  hint: "Elige la sección del tirante, el factor de galga y cómo se pega.",
  action: "Colgar la carga",
  inicial: { s: 0, k: 0, pos: 0 },
  filas: [["s", "Sección, en mm²", "sección", ["25", "50", "200"]], ["k", "Factor de galga", "factor", ["2", "4", "120"]], ["pos", "La galga va pegada", "posición", ["De través", "A lo largo"]]],
  caption: "Tirante con 5 000 newtons",
  panel: "Medida",
  pruebas: ({ s, k, pos }) => {
    const d = pos ? gauge(S[s], KG[k]) : 0;
    return [["N/mm² ≤ 150", n(5000 / S[s], 0), 5000 / S[s] <= 150], ["De 8 a 50 Ω", `${n(d, 1)} Ω`, d >= 8 && d <= 50]];
  },
  parado: "Sin carga",
  estado: (_, ok) => (ok ? "Pesa con precisión" : "La báscula no sirve"),
  placa: ["Bien montada", "No vale"],
  check: checkGauge,
  dibujo: ({ s, pos }, { tested }) => {
    const w = [34, 50, 92][s];
    const dy = tested ? 8 : 0;
    return (
      <>
        <P d="M40,40 H204" s={TPAL.steelStroke} w={8} />
        <R x={122 - w / 2} y={44} w={w} h={136 + dy} f={TPAL.steelMid} sw={3} />
        <g transform={`translate(122 ${112 + dy / 2}) rotate(${pos ? 90 : 0})`}><R x={-24} y={-14} w={48} h={28} f="#fdf6e3" s={TPAL.copperDark} rx={3} /><P d="M-20,-9 H18 V-3 H-16 V3 H18 V9 H-20" s={TPAL.copperMid} w={2.4} /></g>
        <R x={62} y={180 + dy} w={120} h={66} f={TPAL.stoneMid} s={TPAL.stoneStroke} sw={3} rx={4} />
        <T x={122} y={221 + dy} size={21} bold>5 000 N</T>
      </>
    );
  },
});
