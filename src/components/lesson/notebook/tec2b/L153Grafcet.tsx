"use client";

import { TPAL } from "../tec1/dibujo-tec";
import { Flecha } from "../tec3/electronica";
import { T } from "../tec3/hoja";
import { Press } from "../tec3/piezas";
import { Caja } from "../tec4/control";
import { Cil, Etapa } from "./maquina";
import { P, R, bien, crear, hoja, mal, type Sel } from "./montaje";

/** Tecnología Industrial II · 14 El ordenador y el microprocesador · 12. El Grafcet. */

const KEYS = ["t2", "t3", "t4", "t5"] as const;
type K = (typeof KEYS)[number];
const SENS = ["a0", "a1", "b0", "b1"] as const;
const BIEN = [1, 3, 2, 0] as const;
/** Finales de carrera pisados al empezar las etapas 2 a 5. */
const YA = [[0, 2], [1, 2], [1, 3], [1, 2]] as const;
const FIN = ["la mordaza aprieta la pieza", "el punzón ha marcado", "el punzón está arriba", "la mordaza ha soltado la pieza"] as const;
export function checkGrafcet(s: Sel<K>) {
  const bad = KEYS.findIndex((k, i) => s[k] !== BIEN[i]);
  if (bad < 0) return bien("a1, b1, b0 y a0: cada etapa espera al final de su propio movimiento. La máquina no puede marcar sin sujetar ni soltar con el punzón abajo.");
  const e = SENS[s[KEYS[bad]]];
  if ((YA[bad] as readonly number[]).includes(s[KEYS[bad]])) return mal(`Al empezar la etapa ${bad + 2}, ${e} ya está pisado: se pasa a la siguiente sin esperar. Hay que saber cuándo ${FIN[bad]}.`);
  return mal(`En la etapa ${bad + 2} nadie pisa ${e}: la máquina se queda esperando. Hay que saber cuándo ${FIN[bad]}.`);
}
const Trans = ({ x, y, t }: { x: number; y: number; t: string }) => <><P d={`M${x - 13},${y} H${x + 13}`} w={4} /><T x={x + 24} y={y + 7} size={21} bold color={TPAL.accent} anchor="start">{t}</T></>;

export default crear<K>({
  id: "tec2b-153",
  title: "El Grafcet",
  hojas: [
    hoja("Describir", "Decirlo sin que haya dudas", "Las palabras se quedan cortas.", [
      ["Antes de programar hay que describir qué hará la máquina. Primero, las **especificaciones funcionales**: «el plato gira a tal velocidad»."],
      ["Después, las **tecnológicas**: con qué motor y qué regulador. El lenguaje corriente da lugar a malentendidos; por eso se usa un dibujo, el **Grafcet**."],
    ], [
      ["Primer nivel: qué hace", <><Caja x={240} y={90} w={300} h={70} text="girar el plato" size={26} /><T x={240} y={176} size={24}>¿a qué velocidad?</T><T x={240} y={220} size={24}>¿cuándo empieza?</T><T x={240} y={264} size={24}>¿cuándo para?</T></>],
      ["Segundo nivel: cómo lo hace", <><Caja x={240} y={90} w={300} h={70} text="girar el plato" size={26} /><Flecha x1={240} y1={128} x2={240} y2={172} width={4} head={10} /><Caja x={240} y={210} w={340} h={70} text="motor de alterna y variador" size={25} color={TPAL.accent} fill={TPAL.accentSoft} /></>],
    ]),
    hoja("El dibujo", "Etapas y transiciones", "Una cadena de «haz esto» y «espera a que».", [
      ["Cada **etapa** es un cuadro numerado con la **acción** que se realiza. La **inicial** lleva doble marco."],
      ["Entre dos etapas hay una **transición**, con la **condición** que debe cumplirse para pasar. Solo está activa **una etapa a la vez** en una secuencia simple."],
    ], [
      ["Dos etapas", <><Etapa x={120} y={90} num={1} text="esperar" inicial w={190} h={50} size={25} /><Etapa x={120} y={220} num={2} text="A+ sale" w={190} h={50} size={25} /><P d="M120,115 V195" w={3} /></>],
      ["La condición para pasar", <><Etapa x={120} y={70} num={1} text="esperar" inicial w={190} h={50} size={25} /><Etapa x={120} y={200} num={2} text="A+ sale" on w={190} h={50} size={25} /><P d="M120,95 V175 M120,225 V290" w={3} /><Trans x={120} y={135} t="botón pulsado" /><Trans x={120} y={262} t="a1: A ha salido" /></>],
    ]),
    hoja("Los nombres", "a0, a1 y compañía", "Una letra por cilindro y un número por posición.", [
      ["**A+** es la orden de sacar el cilindro A; **A−**, la de meterlo. Son **acciones**: van en las etapas."],
      ["**a0** avisa de que A está dentro y **a1**, de que está fuera. Son **informaciones**: van en las transiciones. Con dos posiciones y un solo vástago, nunca se pisan los dos a la vez."],
    ], [
      ["Acciones", <><Cil x={160} y={100} text="A" out={110} /><T x={372} y={108} size={26} bold color={TPAL.accent}>A+</T><Cil x={160} y={210} text="A" out={14} /><T x={372} y={218} size={26} bold color={TPAL.accent}>A−</T></>],
      ["Informaciones", <><Cil x={150} y={150} text="A" out={128} /><P d="M176,206 V236 M282,186 V236" s={TPAL.steelDark} w={3} /><circle cx={176} cy={200} r={8} fill="#ffffff" stroke={TPAL.steelDark} strokeWidth={3} /><circle cx={282} cy={178} r={8} fill={TPAL.ok} stroke={TPAL.ok} strokeWidth={3} /><T x={176} y={264} size={24} bold color={TPAL.muted}>a0 = 0</T><T x={286} y={264} size={24} bold color={TPAL.ok}>a1 = 1</T></>],
    ]),
  ],
  eyebrow: "Completa el Grafcet",
  reto: "Marcar piezas sin prisa",
  say: "En cada etapa, busca qué movimiento se hace y qué lo da por terminado.",
  pista: "Tras A+ hay que esperar a que A esté fuera.",
  lead: "La mordaza A sujeta la pieza y el punzón B la marca. Pon en cada transición el final de carrera que da paso a la etapa siguiente.",
  hint: "Pulsa cada transición para cambiar el final de carrera.",
  action: "Marcar una pieza",
  inicial: { t2: 0, t3: 1, t4: 3, t5: 2 },
  toques: KEYS.map((k, i) => [k, `transición tras la etapa ${i + 2}`, 4] as const),
  caption: "Grafcet de la marcadora",
  parado: "Máquina en reposo",
  estado: (_, ok) => (ok ? "Pieza marcada" : "El ciclo falla"),
  pie: [362, 296],
  check: checkGrafcet,
  dibujo: (s, { tested, toca }) => {
    const bad = KEYS.findIndex((k, i) => s[k] !== BIEN[i]);
    return (
      <>
        <P d="M44,45 V300 H18 V33 H44" w={2.4} />
        {["esperar el botón", "A+ sujetar", "B+ marcar", "B− subir", "A− soltar", "expulsar"].map((t, i) => <Etapa key={t} x={44} y={48 + i * 45} num={i + 1} text={t} inicial={!i} w={140} h={25} size={18} on={tested && bad >= 0 && i === bad + 1} />)}
        {[0, 1, 2, 3, 4, 5].map((i) => <P key={i} d={`M34,${70.5 + i * 45} H54`} w={3.4} />)}
        <T x={62} y={77} size={17} bold anchor="start">botón</T><T x={62} y={302} size={17} bold anchor="start">2 s</T>
        {KEYS.map((k, i) => <Press key={k} {...toca(k)}><R x={60} y={107 + i * 45} w={46} h={17} f={tested && bad === i ? TPAL.warnSoft : TPAL.accentSoft} s={tested && bad === i ? TPAL.warn : TPAL.accent} sw={1.6} rx={4} /><T x={83} y={121 + i * 45} size={17} bold color={tested && bad === i ? TPAL.warn : TPAL.accent}>{SENS[s[k]]}</T></Press>)}
        <Cil x={316} y={186} text="A" out={24} /><Cil x={394} y={122} rot={90} text="B" out={16} color={TPAL.accent} fill={TPAL.accentSoft} />
        <R x={366} y={168} w={56} h={36} f={TPAL.steelMid} s={TPAL.steelDark} rx={2} /><R x={426} y={156} w={14} h={48} f="#ffffff" s={TPAL.steelDark} /><P d="M236,206 H456" w={3} />
        <T x={318} y={234} size={18} color={TPAL.muted}>a0</T><T x={354} y={234} size={18} color={TPAL.muted}>a1</T><T x={434} y={118} size={18} color={TPAL.muted}>b0</T><T x={434} y={148} size={18} color={TPAL.muted}>b1</T>
        <T x={350} y={262} size={18} color={TPAL.muted}>0, dentro; 1, fuera</T>
      </>
    );
  },
});
