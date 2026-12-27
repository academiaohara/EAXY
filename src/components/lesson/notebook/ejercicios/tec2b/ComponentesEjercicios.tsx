"use client";

import { TPAL } from "../../tec1/dibujo-tec";
import { P, R } from "../../tec2b/montaje";
import { Flecha } from "../../tec3/electronica";
import { T } from "../../tec3/hoja";
import { useTween } from "../../tween";
import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";
import { Curve, Dot, Ejes } from "../ejes";
import { Dibujo } from "./dibujo";

/** Tecnología Industrial II · 11 Componentes de un sistema de control: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Voltios que son grados",
    level: "basico",
    lesson: 2,
    statement: "Un transductor de temperatura da 0 V a 0 °C y 10 V a 200 °C, y su respuesta es lineal. ¿Qué sensibilidad tiene? ¿Qué temperatura hay si marca 3,2 V?",
    datos: true,
    steps: [
      { tex: String.raw`S = \frac{\Delta V}{\Delta M} = \frac{10}{200} = 0{,}05\ \text{V}/^{\circ}\text{C}`, say: "La sensibilidad es lo que cambia la salida por cada grado." },
      { tex: String.raw`T = \frac{3{,}2}{0{,}05} = 64\ ^{\circ}\text{C}`, say: "Dividimos la tensión entre la sensibilidad.", fig: { from: 0 } },
    ],
    answer: "0,05 V por grado; 64 °C",
  },
  {
    title: "Un sensor para cada trabajo",
    level: "basico",
    lesson: 4,
    statement: "Hay que detectar sin tocarlas: a) latas de acero; b) el nivel de harina a través de la pared de plástico de una tolva; c) cajas de cartón que pasan a 2 m. ¿Inductivo, capacitivo u óptico?",
    steps: [
      { part: "a) Latas de acero", say: "Son de metal y pasan cerca: usamos un inductivo. No le afectan el polvo ni la suciedad." },
      { part: "b) Harina en la tolva", say: "La harina no es metálica. El capacitivo la detecta, incluso a través de una pared fina de plástico." },
      { part: "c) Cajas a 2 m", say: "Los otros dos solo alcanzan unos milímetros o centímetros. A 2 m necesitamos un óptico." },
    ],
    answer: "a) Inductivo; b) capacitivo; c) óptico",
  },
  {
    title: "Medir con el eco",
    level: "basico",
    lesson: 5,
    statement: "Un sensor de ultrasonidos en el techo de un silo recibe el eco del grano a los 12 ms. ¿A qué distancia está? Si el silo mide 5 m, ¿qué altura de grano hay? Velocidad del sonido: 340 m/s.",
    datos: true,
    steps: [
      { tex: String.raw`D = \frac{v \cdot \Delta t}{2}`, say: "El sonido va y vuelve: recorre dos veces la distancia." },
      { tex: String.raw`D = \frac{340 \cdot 0{,}012}{2} = 2{,}04\ \text{m}`, say: "Sustituimos, con el tiempo en segundos.", fig: { from: 0 } },
      { tex: String.raw`5 - 2{,}04 = 2{,}96\ \text{m}`, say: "Restamos la distancia a la altura del silo." },
    ],
    answer: "2,04 m; hay 2,96 m de grano",
  },
  {
    title: "Un amplificador inversor",
    level: "basico",
    lesson: 10,
    statement: "Un amplificador inversor tiene una resistencia de entrada de 2 kilohmios y otra de realimentación de 50. Entran 0,2 V. ¿Qué tensión sale? ¿Y con 0,4 V, si se alimenta a 12 V?",
    datos: true,
    steps: [
      { tex: String.raw`V_0 = -\frac{R_2}{R_1} \cdot V_1`, say: "Escribimos la salida del montaje inversor." },
      { tex: String.raw`V_0 = -\frac{50}{2} \cdot 0{,}2 = -5\ \text{V}`, say: "Sustituimos: multiplica por 25 y cambia el signo." },
      { tex: String.raw`-25 \cdot 0{,}4 = -10\ \text{V}`, say: "Con 0,4 V saldrían 10 V negativos: caben en los 12 V de la alimentación.", note: "Con 0,5 V ya se saturaría: la salida no puede pasar de la tensión de alimentación." },
    ],
    answer: "−5 V; con 0,4 V, −10 V",
  },
  {
    title: "El par de un motor",
    level: "basico",
    lesson: 11,
    statement: "El par de un motor de imán permanente es proporcional a la intensidad, con k = 0,05 N·m/A. Mueve una carga de 0,4 N·m. ¿Qué intensidad consume? ¿Y si la carga sube un 50 %?",
    steps: [
      { tex: String.raw`I = \frac{M}{k} = \frac{0{,}4}{0{,}05} = 8\ \text{A}`, say: "Despejamos la intensidad." },
      { tex: String.raw`I = \frac{0{,}6}{0{,}05} = 12\ \text{A}`, say: "Con un par de 0,6 N·m también sube un 50 %.", note: "Por eso basta medir la intensidad para saber si un motor se está atascando." },
    ],
    answer: "8 A; 12 A",
  },
  {
    title: "¿Cuántos bits hacen falta?",
    level: "medio",
    lesson: 1,
    statement: "Un horno trabaja entre 50 y 250 °C. a) ¿Cuántos bits necesita un conversor para distinguir de 5 en 5 grados? b) ¿Qué resolución tendría con 16 bits?",
    steps: [
      { part: "a) De 5 en 5 grados", tex: String.raw`\frac{250 - 50}{5} = 40`, say: "Calculamos cuántos escalones hay en el rango." },
      { tex: String.raw`2^5 = 32 < 40 \qquad 2^6 = 64 > 40`, say: "Buscamos la primera potencia de dos que llegue: hacen falta 6 bits." },
      { part: "b) Con 16 bits", tex: String.raw`\frac{200}{2^{16}} = \frac{200}{65\,536} \approx 0{,}003\ ^{\circ}\text{C}`, say: "Repartimos el rango entre todos los valores.", note: "No sirve de nada si el sensor se equivoca en medio grado: manda siempre lo peor de la cadena." },
    ],
    answer: "a) 6 bits; b) 0,003 °C",
  },
  {
    title: "El ángulo de un robot",
    level: "medio",
    lesson: 5,
    statement: "Un potenciómetro circular de 270° mide el giro de un brazo. Está alimentado a 10 V. ¿Qué tensión da a 95°? ¿Qué giro mínimo distingue un conversor de 8 bits conectado a él?",
    steps: [
      { tex: String.raw`V = 10 \cdot \frac{95}{270} \approx 3{,}52\ \text{V}`, say: "La tensión es proporcional al giro." },
      { tex: String.raw`2^8 = 256`, say: "El conversor distingue 256 valores." },
      { tex: String.raw`\frac{270}{256} \approx 1{,}05^{\circ}`, say: "Repartimos el recorrido entre ellos." },
    ],
    answer: "3,52 V; algo más de un grado",
  },
  {
    title: "Una galga en una barra",
    level: "medio",
    lesson: 6,
    statement: "Una galga de 120 ohmios y factor K = 2 está pegada a una barra de acero de 50 mm². Se tira de la barra con 10 500 N. ¿Cuánto cambia su resistencia? Módulo del acero: 210 000 MPa.",
    datos: true,
    steps: [
      { tex: String.raw`\sigma = \frac{F}{S} = \frac{10\,500}{50} = 210\ \text{MPa}`, say: "Calculamos la tensión de la barra." },
      { tex: String.raw`\varepsilon = \frac{\sigma}{E} = \frac{210}{210\,000} = 0{,}001`, say: "La galga se alarga lo mismo que la barra." },
      { tex: String.raw`R = R_0\,(1 + K\,\varepsilon) = 120 \cdot 1{,}002 = 120{,}24\ \Omega`, say: "Calculamos su nueva resistencia." },
      { tex: String.raw`\Delta R = 0{,}24\ \Omega`, say: "El cambio es muy pequeño: por eso se mide con un puente y se amplifica." },
    ],
    answer: "Sube 0,24 ohmios",
  },
  {
    title: "Contar rendijas",
    level: "medio",
    lesson: 7,
    statement: "El disco de un codificador óptico tiene 500 ranuras. El contador recibe 10 000 pulsos por segundo. ¿A cuántas rpm gira? ¿Qué ángulo hay entre dos pulsos?",
    steps: [
      { tex: String.raw`f = \frac{N \cdot n}{60}`, say: "Cada vuelta da tantos pulsos como ranuras." },
      { tex: String.raw`n = \frac{60 \cdot 10\,000}{500} = 1200\ \text{rpm}`, say: "Despejamos la velocidad." },
      { tex: String.raw`\frac{360}{500} = 0{,}72^{\circ}`, say: "Repartimos la vuelta entre las ranuras." },
    ],
    answer: "1200 rpm; 0,72°",
  },
  {
    title: "Una resistencia de platino",
    level: "medio",
    lesson: 8,
    statement: "Una sonda de platino tiene 100 ohmios a 0 °C y un coeficiente de 0,0039 por grado. ¿Qué resistencia tiene a 80 °C? ¿Qué temperatura hay si mide 119,5 ohmios?",
    steps: [
      { tex: String.raw`R_T = R_0\,(1 + \alpha\,T)`, say: "La resistencia crece en línea recta con la temperatura." },
      { tex: String.raw`R_T = 100\,(1 + 0{,}0039 \cdot 80) = 131{,}2\ \Omega`, say: "Sustituimos los 80 °C." },
      { tex: String.raw`T = \frac{\frac{119{,}5}{100} - 1}{0{,}0039} = \frac{0{,}195}{0{,}0039} = 50\ ^{\circ}\text{C}`, say: "Despejamos la temperatura de la segunda medida." },
    ],
    answer: "131,2 ohmios; 50 °C",
  },
  {
    title: "Saber el nivel por la presión",
    level: "medio",
    lesson: 8,
    statement: "Un depósito cilíndrico de agua de 2 m de diámetro tiene un sensor de presión en el fondo, que marca 24 500 Pa. ¿Qué altura de agua hay? ¿Cuántos litros?",
    steps: [
      { tex: String.raw`h = \frac{p}{d \cdot g} = \frac{24\,500}{1000 \cdot 9{,}8} = 2{,}5\ \text{m}`, say: "Despejamos la altura de la presión de una columna de agua." },
      { tex: String.raw`V = \pi \cdot 1^2 \cdot 2{,}5 \approx 7{,}85\ \text{m}^3`, say: "Calculamos el volumen del cilindro." },
      { tex: String.raw`7{,}85 \cdot 1000 = 7850\ \text{L}`, say: "Lo pasamos a litros." },
    ],
    answer: "2,5 m; unos 7850 L",
  },
  {
    title: "Encender la luz de noche",
    level: "reto",
    lesson: 9,
    statement: "Una LDR está en serie con una resistencia de 2 kilohmios, a 5 V. Con luz, la LDR tiene 1 kilohmio; a oscuras, 18. La salida se toma en la resistencia fija. ¿Qué tensión da en cada caso? ¿Y si la LDR vale 3 kilohmios, para fijar ahí el encendido?",
    steps: [
      { tex: String.raw`V = 5 \cdot \frac{2}{2 + R_L}`, say: "Es un divisor de tensión: la salida es la parte de la resistencia fija." },
      { tex: String.raw`V = 5 \cdot \frac{2}{2 + 1} \approx 3{,}33\ \text{V}`, say: "Con luz, la tensión es alta." },
      { tex: String.raw`V = 5 \cdot \frac{2}{2 + 18} = 0{,}5\ \text{V}`, say: "A oscuras, la LDR se queda con casi todo." },
      { tex: String.raw`V = 5 \cdot \frac{2}{2 + 3} = 2\ \text{V}`, say: "En el punto elegido salen 2 V: el circuito encenderá la lámpara cuando baje de ahí." },
    ],
    answer: "3,33 V con luz y 0,5 V a oscuras; se enciende al bajar de 2 V",
  },
  {
    title: "Del termopar al ordenador",
    level: "reto",
    lesson: 10,
    statement: "Un termopar da 15 mV a la temperatura máxima de un horno, 300 °C. Se conecta a un amplificador diferencial con resistencias de 0,5 y 150 kilohmios, y este, a un conversor de 10 bits de 0 a 5 V. ¿Qué tensión máxima llega al conversor? ¿Qué cambio de temperatura distingue?",
    steps: [
      { tex: String.raw`V_0 = \frac{R_2}{R_1}\,(V_2 - V_1) = \frac{150}{0{,}5} \cdot 0{,}015 = 4{,}5\ \text{V}`, say: "Calculamos la salida del amplificador: multiplica por 300." },
      { tex: String.raw`\frac{5}{2^{10}} = \frac{5}{1024} \approx 0{,}00488\ \text{V}`, say: "Hallamos el escalón del conversor." },
      { tex: String.raw`S = \frac{4{,}5}{300} = 0{,}015\ \text{V}/^{\circ}\text{C}`, say: "Calculamos cuánto cambia la tensión amplificada por cada grado." },
      { tex: String.raw`\frac{0{,}00488}{0{,}015} \approx 0{,}33\ ^{\circ}\text{C}`, say: "Dividimos el escalón entre esa sensibilidad." },
    ],
    answer: "4,5 V; distingue 0,33 °C",
  },
];

const Recta = ({ beat }: { beat: number }) => (
  <Ejes x0={0} x1={200} y0={0} y1={10} sx={40} sy={2} label="Recta de tensión y temperatura, de 0 a 10 voltios y de 0 a 200 grados">
    {(a) => (
      <>
        <Curve a={a} f={(t) => t / 20} from={0} to={200} color={TPAL.blueprint} />
        {beat >= 2 && <><P d={`M${a.X(0)},${a.Y(3.2)} H${a.X(64)} V${a.Y(0)}`} s={TPAL.accent} dash="6 5" /><Dot a={a} x={64} y={3.2} color={TPAL.accent} /><T x={a.X(84)} y={a.Y(2.5)} size={21} bold color={TPAL.accent}>64 °C</T></>}
        <T x={a.X(12)} y={a.Y(9.2)} size={18} color={TPAL.muted}>V</T><T x={a.X(190)} y={a.Y(0.4)} size={18} color={TPAL.muted}>°C</T>
      </>
    )}
  </Ejes>
);

function Silo({ beat }: { beat: number }) {
  const k = useTween(beat >= 1 ? 1 : 0, beat, 1100);
  return (
    <Dibujo id="com-sil" label="Silo de 5 metros con un sensor de ultrasonidos en el techo" h={270}>
      <path d="M150,130 Q220,112 290,130 V240 H150 Z" fill={TPAL.copperLight} stroke={TPAL.copperDark} strokeWidth={2} />
      <P d="M150,24 V240 H290 V24 Z" s={TPAL.steelStroke} w={4} />
      <R x={204} y={24} w={32} h={18} f="url(#com-sil-ac)" />
      {[0, 1, 2].map((r) => <P key={r} d={`M${206 - r * 6},${54 + r * 14 + 12 * k} q${14 + r * 6},10 ${28 + r * 12},0`} s={TPAL.blueprint} w={3} />)}
      <P d="M320,24 V240 M312,24 H328 M312,240 H328" s={TPAL.blueprint} w={1.8} /><T x={354} y={138} size={21} color={TPAL.blueprint}>5 m</T>
      <P d="M120,42 V122 M112,42 H128 M112,122 H128" s={TPAL.accent} w={1.8} /><T x={70} y={88} size={21} bold color={TPAL.accent}>{beat >= 2 ? "2,04 m" : "D"}</T>
    </Dibujo>
  );
}

const Inversor = () => (
  <Dibujo id="com-inv" label="Amplificador operacional inversor con resistencias de 2 y 50 kilohmios" h={240}>
    <path d="M230,86 V206 L340,146 Z" fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={3} strokeLinejoin="round" />
    <P d="M40,116 H90 M160,116 H230 M196,116 V46 H240 M310,46 H380 V146 M340,146 H440 M230,176 H196 V206 M178,206 H214 M185,213 H207 M191,220 H201" w={3} />
    <P d="M90,105 H160 V127 H90 Z M240,35 H310 V57 H240 Z" w={3} f="#ffffff" />
    <circle cx={196} cy={116} r={4.6} fill={TPAL.ink} /><circle cx={380} cy={146} r={4.6} fill={TPAL.ink} />
    <T x={248} y={124} size={24} bold>−</T><T x={248} y={184} size={24} bold>+</T>
    <T x={125} y={96} size={20} bold>2 k</T><T x={275} y={26} size={20} bold>50 k</T>
    <T x={48} y={102} size={20} color={TPAL.warn}>V1</T><T x={426} y={132} size={20} color={TPAL.ok}>V0</T>
  </Dibujo>
);

const Galga = () => (
  <Dibujo id="com-gal" label="Barra de acero de la que se tira, con una galga pegada" h={170}>
    <R x={100} y={50} w={280} h={64} f="url(#com-gal-ac)" />
    <Flecha x1={96} y1={82} x2={34} y2={82} color={TPAL.warn} width={5} head={11} /><Flecha x1={384} y1={82} x2={446} y2={82} color={TPAL.warn} width={5} head={11} />
    <R x={190} y={62} w={100} h={40} f="#fff7e6" s={TPAL.copperDark} rx={3} />
    <P d="M200,96 V70 M200,70 H280 V77 H208 V84 H280 V91 H208" s={TPAL.copperDark} w={2.6} />
    <T x={412} y={36} size={20} bold color={TPAL.warn}>10 500 N</T><T x={240} y={146} size={20} color={TPAL.copperDark}>galga</T>
  </Dibujo>
);

const FIGURES: (ExerciseFigure | null)[] = [Recta, null, Silo, Inversor, null, null, null, Galga, null, null, null, null, null];

export default function ComponentesEjercicios() {
  return <ExerciseNotebook id="t2b-componentes" title="Componentes de un sistema de control" level="Tecnología Industrial II; 2.º Bachillerato" exercises={EXERCISES} figures={FIGURES} />;
}

export { EXERCISES as COMPONENTES_T2B_EJERCICIOS };
