"use client";

import { TPAL } from "../../tec1/dibujo-tec";
import { Bobina, Contacto, Crono } from "../../tec2b/logica";
import { P } from "../../tec2b/montaje";
import { T } from "../../tec3/hoja";
import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";
import { Caja, Dibujo } from "./dibujo";

/** Tecnología Industrial II · 13 Circuitos secuenciales. Control cableado: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "¿Tiene memoria?",
    level: "basico",
    lesson: 1,
    statement: "La luz de una nevera se enciende mientras la puerta está abierta. La luz de una escalera se enciende al apretar un pulsador y sigue encendida al soltarlo. ¿Cuál necesita un circuito secuencial?",
    steps: [
      { say: "En la nevera, la luz depende solo de cómo está la puerta en ese momento: es un circuito combinacional." },
      { say: "En la escalera, con el pulsador suelto la luz puede estar encendida o apagada: depende de lo que pasó antes." },
      { say: "Ese circuito tiene que recordar la pulsación: es secuencial." },
    ],
    answer: "El de la escalera",
  },
  {
    title: "Seguir un biestable R-S",
    level: "basico",
    lesson: 2,
    statement: "En un biestable R-S activo a nivel alto, la salida Q empieza en 0. Las entradas toman los valores del dibujo. Dibuja la salida.",
    datos: true,
    steps: [
      { say: "En el tramo 2, S vale 1: la salida se pone a 1." },
      { say: "En el tramo 3, las dos valen 0: la salida se queda como estaba, en 1." },
      { say: "En el tramo 4, R vale 1: la salida pasa a 0." },
      { say: "En el 5 se mantiene en 0. En el 6 vuelve a activarse S, y Q sube.", note: "R y S no deben valer 1 a la vez: la salida no quedaría definida.", fig: { from: 0 } },
    ],
    answer: "Q vale 0, 1, 1, 0, 0, 1",
  },
  {
    title: "Dividir la frecuencia",
    level: "basico",
    lesson: 3,
    statement: "A un biestable T, que cambia con cada pulso, le llega una señal de 1000 Hz. ¿Qué frecuencia tiene su salida? ¿Y si se ponen tres seguidos?",
    steps: [
      { say: "La salida necesita dos pulsos para completar un ciclo: uno para subir y otro para bajar." },
      { tex: String.raw`\frac{1000}{2} = 500\ \text{Hz}`, say: "Por eso la frecuencia se divide entre dos." },
      { tex: String.raw`\frac{1000}{2^3} = 125\ \text{Hz}`, say: "Con tres seguidos, se divide entre dos tres veces.", note: "Los relojes de cuarzo hacen esto: 15 divisiones convierten 32 768 Hz en un pulso por segundo." },
    ],
    answer: "500 Hz; 125 Hz",
  },
  {
    title: "Marcha y paro de un motor",
    level: "basico",
    lesson: 5,
    statement: "Un motor arranca al apretar SB1 y se para con SB2. Al soltar SB1 debe seguir girando. Escribe la ecuación del contactor KM1 y explica qué hace cada contacto.",
    datos: true,
    steps: [
      { say: "SB1 es un contacto abierto: al apretarlo, llega corriente a la bobina KM1." },
      { say: "En paralelo con él ponemos un contacto del propio KM1: al soltar SB1, la corriente pasa por ahí. Es la realimentación." },
      { say: "SB2 es un contacto cerrado, en serie con todo: al apretarlo corta la corriente y se pierde la realimentación." },
      { tex: String.raw`KM_1 = \overline{SB_2} \cdot (SB_1 + KM_1)`, say: "Lo escribimos: en paralelo se suma y en serie se multiplica." },
    ],
    answer: "KM1 = no SB2 · (SB1 + KM1)",
    answerTex: String.raw`KM_1 = \overline{SB_2} \cdot (SB_1 + KM_1)`,
  },
  {
    title: "¿Cuántos biestables?",
    level: "medio",
    lesson: 4,
    statement: "¿Cuántos biestables necesita un contador para los segundos de un reloj, de 0 a 59? ¿En qué número hay que ponerlo a cero, y cómo se detecta?",
    steps: [
      { tex: String.raw`2^5 = 32 < 60 \qquad 2^6 = 64 > 60`, say: "Con n biestables se cuentan 2 elevado a n estados. Hacen falta 60: necesitamos 6." },
      { tex: String.raw`60 = 111100_2`, say: "Al llegar a 60 debe volver a cero al instante. Lo escribimos en binario." },
      { say: "Llevamos las cuatro salidas de más peso, que valen 1, a una puerta AND. Su salida va a la entrada de puesta a cero." },
      { say: "Ningún número menor que 60 tiene esos cuatro unos a la vez: no se borrará antes." },
    ],
    answer: "6 biestables; al llegar a 60, con una AND de las cuatro salidas de más peso",
  },
  {
    title: "Datos en fila",
    level: "medio",
    lesson: 4,
    statement: "Un registro de desplazamiento tiene cuatro biestables D en cadena, todos a 0. Por la entrada llegan, uno en cada pulso, los bits 1, 0, 1 y 1. ¿Qué hay en cada biestable después de cada pulso?",
    datos: true,
    steps: [
      { say: "En cada pulso, cada biestable copia lo que tenía el anterior. El primero copia la entrada." },
      { tex: String.raw`1\,0\,0\,0`, say: "Tras el primer pulso, el 1 está en Q1." },
      { tex: String.raw`0\,1\,0\,0`, say: "Entra un 0 y el 1 pasa a Q2." },
      { tex: String.raw`1\,0\,1\,0`, say: "Entra un 1 y los demás avanzan." },
      { tex: String.raw`1\,1\,0\,1`, say: "Con el cuarto pulso, los cuatro bits están dentro.", note: "Han llegado por un solo cable y ahora se pueden leer a la vez: es un paso de serie a paralelo.", fig: { from: 1 } },
    ],
    answer: "Al final, Q1 = 1, Q2 = 1, Q3 = 0 y Q4 = 1",
  },
  {
    title: "Encender desde dos sitios",
    level: "medio",
    lesson: 6,
    statement: "Un relé KA1 se activa con cualquiera de los pulsadores SB1 o SB2, y se desactiva con cualquiera de los pulsadores SB3 o SB4. Escribe su ecuación. ¿Cómo cambia si para apagar hay que apretar los dos a la vez?",
    steps: [
      { tex: String.raw`SB_1 + SB_2 + KA_1`, say: "Para encender vale uno cualquiera: en paralelo, junto con la realimentación." },
      { tex: String.raw`KA_1 = \overline{SB_3} \cdot \overline{SB_4} \cdot (SB_1 + SB_2 + KA_1)`, say: "Para apagar basta con uno: ponemos los dos contactos cerrados en serie." },
      { tex: String.raw`KA_1 = (\overline{SB_3} + \overline{SB_4}) \cdot (SB_1 + SB_2 + KA_1)`, say: "Si hay que apretar los dos, van en paralelo: con uno solo, la corriente sigue pasando por el otro." },
    ],
    answer: "Los de apagar van en serie; si hacen falta los dos, en paralelo",
    answerTex: String.raw`KA_1 = \overline{SB_3} \cdot \overline{SB_4} \cdot (SB_1 + SB_2 + KA_1)`,
  },
  {
    title: "Primero la bomba de aceite",
    level: "medio",
    lesson: 6,
    statement: "El motor principal de un torno, KM2, solo puede arrancar si ya funciona la bomba de aceite, KM1. Si la bomba se para, el motor también. La bomba usa SB1 para la marcha y SB2 para el paro; el motor, SB3 y SB4. Escribe las dos ecuaciones.",
    steps: [
      { tex: String.raw`KM_1 = \overline{SB_2} \cdot (SB_1 + KM_1)`, say: "La bomba lleva una marcha y paro normal." },
      { say: "El motor lleva otra igual, pero con una condición más: un contacto de KM1 en serie." },
      { tex: String.raw`KM_2 = \overline{SB_4} \cdot KM_1 \cdot (SB_3 + KM_2)`, say: "Si KM1 cae, el contacto se abre y corta también la realimentación de KM2." },
    ],
    answer: "Las dos son marcha y paro; la de KM2 lleva además KM1 en serie",
    answerTex: String.raw`KM_2 = \overline{SB_4} \cdot KM_1 \cdot (SB_3 + KM_2)`,
  },
  {
    title: "Medio minuto y se para",
    level: "medio",
    lesson: 7,
    statement: "Al apretar SB1, un motor debe girar 30 s y pararse solo. Con SB2 se puede parar antes. Usa un temporizador KT1 con retardo a la conexión y escribe las ecuaciones.",
    steps: [
      { say: "La bobina de KT1 se alimenta a la vez que el motor: empieza a contar al arrancar." },
      { tex: String.raw`KT_1 = KM_1`, say: "Lo escribimos: el temporizador sigue al contactor." },
      { say: "A los 30 s se mueve su contacto. Usamos uno cerrado, en serie con la bobina del motor." },
      { tex: String.raw`KM_1 = \overline{SB_2} \cdot \overline{KT_1} \cdot (SB_1 + KM_1)`, say: "Al abrirse, KM1 cae y también KT1, que queda listo para la próxima vez.", fig: { from: 0 } },
    ],
    answer: "Un contacto cerrado de KT1 en serie con KM1",
    answerTex: String.raw`KM_1 = \overline{SB_2} \cdot \overline{KT_1} \cdot (SB_1 + KM_1)`,
  },
  {
    title: "Subir y bajar una persiana",
    level: "reto",
    lesson: 8,
    statement: "El motor trifásico de una persiana sube con KM1 y baja con KM2, que cambia dos fases. SB1 sube, SB2 baja y SB3 para. ¿Qué pasa si los dos contactores se activan a la vez? Escribe las ecuaciones para que no pueda ocurrir.",
    steps: [
      { say: "Cada contactor conecta las fases en distinto orden: si entran los dos, unen dos fases y hay un cortocircuito." },
      { say: "Lo evitamos con un enclavamiento: en serie con cada bobina ponemos un contacto cerrado del otro contactor." },
      { tex: String.raw`KM_1 = \overline{SB_3} \cdot \overline{KM_2} \cdot (SB_1 + KM_1)`, say: "Para subir, KM2 debe estar en reposo." },
      { tex: String.raw`KM_2 = \overline{SB_3} \cdot \overline{KM_1} \cdot (SB_2 + KM_2)`, say: "Para bajar, KM1 debe estar en reposo.", fig: { from: 0 } },
      { say: "Para cambiar de sentido hay que pasar por el paro. Los finales de carrera irían también en serie, uno en cada rama." },
    ],
    answer: "Habría un cortocircuito; se evita con un contacto cerrado de cada contactor en la rama del otro",
    answerTex: String.raw`KM_1 = \overline{SB_3} \cdot \overline{KM_2} \cdot (SB_1 + KM_1)`,
  },
  {
    title: "Arrancar en estrella",
    level: "reto",
    lesson: 8,
    statement: "Un motor conectado en triángulo toma 21 A en marcha normal y 6 veces más al arrancar. Su par de arranque es de 90 N·m. ¿Qué intensidad y qué par tiene si arranca en estrella? ¿Puede arrancar una carga de 40 N·m?",
    steps: [
      { tex: String.raw`I = 6 \cdot 21 = 126\ \text{A}`, say: "Calculamos la intensidad del arranque directo." },
      { tex: String.raw`I_Y = \frac{126}{3} = 42\ \text{A}`, say: "En estrella, cada bobina recibe menos tensión y la línea da la tercera parte." },
      { tex: String.raw`M_Y = \frac{90}{3} = 30\ \text{N}\cdot\text{m}`, say: "El par depende del cuadrado de la tensión: también queda en un tercio." },
      { tex: String.raw`30 < 40`, say: "No puede con esa carga: habrá que arrancar en vacío o usar otro sistema." },
    ],
    answer: "42 A y 30 N·m; no puede con la carga",
  },
];

const Biestable = ({ beat }: { beat: number }) => (
  <Dibujo id="sec-bie" label="Señales S y R de un biestable en seis tramos" h={240}>
    {[1, 2, 3, 4, 5, 6].map((k) => <T key={k} x={62 + k * 60} y={24} size={19} color={TPAL.muted}>{String(k)}</T>)}
    <Crono x={92} y={80} w={60} gap={66} h={34} size={24} filas={[["S", [0, 1, 0, 0, 0, 1], TPAL.ok], ["R", [0, 0, 0, 1, 0, 0], TPAL.warn], ...(beat >= 3 ? [["Q", [0, 1, 1, 0, 0, 1], TPAL.accent] as const] : [])]} />
    {beat < 3 && <T x={80} y={209} size={24} bold color={TPAL.accent} anchor="end">Q</T>}
  </Dibujo>
);

const MarchaParo = () => (
  <Dibujo id="sec-mar" label="Esquema de marcha y paro: SB2 cerrado, SB1 en paralelo con KM1 y la bobina KM1" h={290}>
    <P d="M60,24 H420 M60,270 H420" w={4} />
    <P d="M200,24 V44 M200,94 V118 M200,118 H310 M200,168 V192 M310,168 V192 H200 M200,192 V212 M200,268 V270" w={3} />
    <Contacto x={200} y={69} nc label="SB2" size={21} color={TPAL.warn} /><Contacto x={200} y={143} label="SB1" size={21} color={TPAL.ok} /><Contacto x={310} y={143} label="KM1" der size={21} color={TPAL.accent} />
    <Bobina x={200} y={240} text="KM1" w={70} />
  </Dibujo>
);

const REG = ["0000", "1000", "0100", "1010", "1101"];
const Registro = ({ beat }: { beat: number }) => (
  <Dibujo id="sec-reg" label="Cuatro biestables D en cadena" h={150}>
    <P d="M20,76 H440" w={3} />
    {[0, 1, 2, 3].map((k) => (
      <g key={k}>
        <Caja x={110 + k * 96} y={76} w={62} h={58} t={REG[Math.max(0, Math.min(4, beat - 1))][k]} size={28} color={TPAL.blueprint} />
        <T x={110 + k * 96} y={132} size={20} bold color={TPAL.muted}>{`Q${k + 1}`}</T>
      </g>
    ))}
    <T x={46} y={36} size={19} color={TPAL.warn}>entrada</T>
  </Dibujo>
);

const Temporizado = ({ beat }: { beat: number }) => (
  <Dibujo id="sec-tem" label="Señales del pulsador, el motor y el contacto del temporizador" h={240}>
    <Crono x={92} y={66} w={48} gap={66} h={34} size={22} filas={[["SB1", [0, 1, 0, 0, 0, 0, 0], TPAL.ok], ...(beat >= 3 ? [["KM1", [0, 1, 1, 1, 1, 0, 0], TPAL.accent] as const] : [])]} />
    {beat >= 3 && <><P d="M140,150 V176 M332,150 V176 M140,166 H332" s={TPAL.blueprint} w={2} /><T x={236} y={194} size={22} bold color={TPAL.blueprint}>30 s</T></>}
    <T x={410} y={228} size={18} color={TPAL.muted}>tiempo</T>
  </Dibujo>
);

const Persiana = () => (
  <Dibujo id="sec-per" label="Dos ramas: cada bobina tiene en serie un contacto cerrado del otro contactor" h={300}>
    <P d="M40,20 H440 M40,284 H440" w={4} />
    {[0, 1].map((k) => (
      <g key={k} transform={`translate(${k * 220} 0)`}>
        <P d="M110,20 V34 M110,84 V96 M110,96 H176 M110,146 V158 H176 V146 M110,158 V164 M110,214 V222 M110,278 V284" w={3} />
        <Contacto x={110} y={59} nc label="SB3" color={TPAL.warn} size={19} />
        <Contacto x={110} y={121} label={k ? "SB2" : "SB1"} color={TPAL.ok} size={19} /><Contacto x={176} y={121} label={k ? "KM2" : "KM1"} der color={TPAL.ink} size={19} />
        <Contacto x={110} y={189} nc label={k ? "KM1" : "KM2"} color={TPAL.accent} size={19} />
        <Bobina x={110} y={250} text={k ? "KM2" : "KM1"} w={64} />
      </g>
    ))}
  </Dibujo>
);

const FIGURES: (ExerciseFigure | null)[] = [null, Biestable, null, MarchaParo, null, Registro, null, null, Temporizado, Persiana, null];

export default function SecuencialesEjercicios() {
  return <ExerciseNotebook id="t2b-secuenciales" title="Circuitos secuenciales. Control cableado" level="Tecnología Industrial II; 2.º Bachillerato" exercises={EXERCISES} figures={FIGURES} />;
}

export { EXERCISES as SECUENCIALES_T2B_EJERCICIOS };
