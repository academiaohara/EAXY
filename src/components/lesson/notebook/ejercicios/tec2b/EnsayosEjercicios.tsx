"use client";

import { TPAL } from "../../tec1/dibujo-tec";
import { P, R } from "../../tec2b/montaje";
import { Flecha } from "../../tec3/electronica";
import { T } from "../../tec3/hoja";
import { useTween } from "../../tween";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";
import { Curve, Dot, Ejes } from "../ejes";
import { Cota, Dibujo } from "./dibujo";

/** Tecnología Industrial II · 01 Estructura de los materiales y ensayos: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Los átomos de una lata",
    level: "basico",
    lesson: 2,
    statement: String.raw`Una lata de refresco tiene 13,5 g de aluminio. ¿Cuántos átomos hay en ella? La masa atómica del aluminio es 27 g/mol y el número de Avogadro, $6{,}02 \cdot 10^{23}$.`,
    steps: [
      { tex: String.raw`n = \frac{13{,}5\ \text{g}}{27\ \text{g/mol}} = 0{,}5\ \text{mol}`, say: "Calculamos cuántos moles son: la masa entre la masa de un mol." },
      { tex: String.raw`N = 0{,}5 \cdot 6{,}02 \cdot 10^{23} = 3{,}01 \cdot 10^{23}`, say: "Multiplicamos por los átomos que tiene cada mol." },
    ],
    answer: "3,01 · 10²³ átomos",
    answerTex: String.raw`3{,}01 \cdot 10^{23}\ \text{átomos}`,
  },
  {
    title: "La sal y la corriente",
    level: "basico",
    lesson: 4,
    statement: "Dos cables tocan un cristal de sal común y la bombilla no se enciende. Al fundir la sal, sí. ¿Por qué?",
    steps: [
      { say: "Pensamos en el enlace: la sal es iónica, formada por iones de sodio y de cloro." },
      { tex: String.raw`\mathrm{Na}^{+} \qquad \mathrm{Cl}^{\,-}`, say: "Para conducir hacen falta cargas que puedan moverse. Aquí las cargas son los iones." },
      { say: "En el cristal, cada ion está fijo en su sitio: hay cargas, pero no se desplazan." },
      { say: "Al fundirse, los iones quedan sueltos y se mueven hacia los cables: pasa corriente.", note: "Disuelta en agua también conduce, por la misma razón." },
    ],
    answer: "En el sólido los iones están fijos; fundida, se mueven y conducen",
  },
  {
    title: "Tensión de rotura",
    level: "basico",
    lesson: 10,
    statement: "En un ensayo de tracción, una probeta de 150 mm² de sección aguanta como máximo 60 000 N. Calcula su tensión de rotura.",
    datos: true,
    steps: [
      { tex: String.raw`\sigma = \frac{F}{A_0}`, say: "La tensión es la fuerza repartida entre la sección inicial." },
      { tex: String.raw`\sigma_R = \frac{60\,000\ \text{N}}{150\ \text{mm}^2} = 400\ \text{N/mm}^2`, say: "Sustituimos la fuerza máxima." },
      { tex: String.raw`1\ \text{N/mm}^2 = 1\ \text{MPa}`, say: "Lo expresamos en megapascales: el número no cambia." },
    ],
    answer: "400 MPa",
  },
  {
    title: "Una dureza Vickers",
    level: "basico",
    lesson: 14,
    statement: "Con una carga de 30 kp, la pirámide Vickers deja en un acero una huella de 0,4 mm de diagonal. ¿Qué dureza tiene?",
    datos: true,
    steps: [
      { tex: String.raw`HV = 1{,}8543 \cdot \frac{F}{d^2}`, say: "Escribimos la fórmula, con la carga en kp y la diagonal en mm." },
      { tex: String.raw`HV = 1{,}8543 \cdot \frac{30}{0{,}4^2} \approx 348`, say: "Sustituimos y redondeamos." },
      { say: "Lo escribimos con la carga detrás: 348 HV 30." },
    ],
    answer: "348 HV 30",
  },
  {
    title: "El módulo del aluminio",
    level: "medio",
    lesson: 12,
    statement: "Una barra de aluminio de 250 mm de longitud y sección cuadrada de 10 mm de lado se estira con 14 000 N. Se alarga 0,5 mm sin salir de la zona elástica. Calcula su módulo de elasticidad.",
    datos: true,
    steps: [
      { tex: String.raw`\sigma = \frac{F}{A_0} = \frac{14\,000}{10 \cdot 10} = 140\ \text{MPa}`, say: "Calculamos la tensión." },
      { tex: String.raw`\varepsilon = \frac{\Delta l}{l_0} = \frac{0{,}5}{250} = 0{,}002`, say: "Calculamos la deformación: lo que se alarga cada milímetro.", note: "No tiene unidades: son milímetros entre milímetros." },
      { tex: String.raw`E = \frac{\sigma}{\varepsilon} = \frac{140}{0{,}002} = 70\,000\ \text{MPa}`, say: "Aplicamos la ley de Hooke." },
    ],
    answer: "70 000 MPa",
  },
  {
    title: "Leer un diagrama de tracción",
    level: "medio",
    lesson: 11,
    statement: "Este es el diagrama de tracción de una aleación de aluminio. La tensión está en MPa y la deformación, en milésimas. Halla el final de la zona recta, el módulo de elasticidad y la tensión de rotura.",
    datos: true,
    steps: [
      { tex: String.raw`\sigma_P = 280\ \text{MPa} \qquad \varepsilon_P = 0{,}004`, say: "Buscamos dónde deja de ser recta la gráfica. Hasta ahí se cumple la ley de Hooke." },
      { tex: String.raw`E = \frac{280}{0{,}004} = 70\,000\ \text{MPa}`, say: "El módulo es la pendiente de esa recta." },
      { tex: String.raw`\sigma_R = 350\ \text{MPa}`, say: "La tensión de rotura es la del punto más alto.", fig: { from: 0 }, note: "La probeta se parte un poco después, en el final de la curva." },
    ],
    answer: "Recta hasta 280 MPa; E = 70 000 MPa; rotura a 350 MPa",
  },
  {
    title: "Estirar sin deformar",
    level: "medio",
    lesson: 12,
    statement: String.raw`Un latón se comporta de forma elástica hasta 250 MPa y su módulo es $10^5$ MPa. Una probeta tiene 120 mm² de sección y 80 mm de longitud. a) ¿Qué fuerza máxima admite sin deformación permanente? b) ¿Hasta qué longitud se puede estirar?`,
    steps: [
      { part: "a) Fuerza máxima", tex: String.raw`F = \sigma_E \cdot A_0 = 250 \cdot 120 = 30\,000\ \text{N}`, say: "Despejamos la fuerza que lleva la probeta justo al límite." },
      { part: "b) Longitud máxima", tex: String.raw`\varepsilon = \frac{\sigma_E}{E} = \frac{250}{100\,000} = 0{,}0025`, say: "Con la ley de Hooke hallamos la deformación en ese límite." },
      { tex: String.raw`\Delta l = 0{,}0025 \cdot 80 = 0{,}2\ \text{mm}`, say: "La pasamos a milímetros multiplicando por la longitud inicial." },
      { tex: String.raw`l = 80 + 0{,}2 = 80{,}2\ \text{mm}`, say: "Sumamos el alargamiento." },
    ],
    answer: "a) 30 000 N; b) 80,2 mm",
  },
  {
    title: "Una dureza Brinell",
    level: "medio",
    lesson: 13,
    statement: "Una bola de 10 mm, cargada con 3000 kp, deja en un acero una huella de 4 mm de diámetro. Comprueba que el ensayo es válido y calcula la dureza.",
    datos: true,
    steps: [
      { tex: String.raw`\frac{D}{4} = 2{,}5 < 4 < 5 = \frac{D}{2}`, say: "Comprobamos la huella: debe medir entre la cuarta parte y la mitad de la bola." },
      { tex: String.raw`f = \frac{D - \sqrt{D^2 - d^2}}{2} = \frac{10 - \sqrt{84}}{2} \approx 0{,}417\ \text{mm}`, say: "Calculamos la profundidad de la huella." },
      { tex: String.raw`S = \pi \cdot D \cdot f = \pi \cdot 10 \cdot 0{,}417 \approx 13{,}1\ \text{mm}^2`, say: "Con ella sale la superficie del casquete." },
      { tex: String.raw`HB = \frac{F}{S} = \frac{3000}{13{,}1} \approx 229`, say: "Dividimos la carga entre la superficie." },
    ],
    answer: "El ensayo es válido; 229 HB",
  },
  {
    title: "El péndulo de Charpy",
    level: "medio",
    lesson: 15,
    statement: "La maza de un péndulo de Charpy tiene 20 kg de masa. Se suelta desde 1,2 m, rompe la probeta y sube hasta 0,7 m. La probeta es de 10 × 10 mm, con una entalla de 2 mm de profundidad. Calcula la resiliencia.",
    datos: true,
    steps: [
      { tex: String.raw`E = m \cdot g \cdot (h_1 - h_2)`, say: "La energía que falta al subir es la que ha gastado en romper la probeta." },
      { tex: String.raw`E = 20 \cdot 9{,}8 \cdot (1{,}2 - 0{,}7) = 98\ \text{J}`, say: "Sustituimos las dos alturas." },
      { tex: String.raw`S = 1 \cdot (1 - 0{,}2) = 0{,}8\ \text{cm}^2`, say: "Calculamos la sección que se rompe, en centímetros: descontamos la entalla." },
      { tex: String.raw`\rho = \frac{E}{S} = \frac{98}{0{,}8} = 122{,}5\ \text{J/cm}^2`, say: "Dividimos la energía entre la sección." },
    ],
    answer: "122,5 J/cm²",
  },
  {
    title: "Dos condiciones para una barra",
    level: "reto",
    lesson: 12,
    statement: String.raw`Una barra redonda de acero de 400 mm debe soportar 12 000 N. No puede pasar de su límite elástico, 310 MPa, ni alargarse más de 0,3 mm. ¿Qué diámetro mínimo necesita? Dato: $E = 2{,}1 \cdot 10^5$ MPa.`,
    steps: [
      { tex: String.raw`A_1 = \frac{F}{\sigma_E} = \frac{12\,000}{310} \approx 38{,}7\ \text{mm}^2`, say: "Hallamos la sección que pide la primera condición: no pasar del límite elástico." },
      { tex: String.raw`A_2 = \frac{F \cdot l_0}{E \cdot \Delta l} = \frac{12\,000 \cdot 400}{210\,000 \cdot 0{,}3} \approx 76{,}2\ \text{mm}^2`, say: "Hallamos la que pide la segunda: no alargarse más de 0,3 mm." },
      { say: "Elegimos la sección mayor, la única que cumple las dos condiciones.", note: "Con 76,2 mm² la tensión es de unos 157 MPa, lejos del límite." },
      { tex: String.raw`d = \sqrt{\frac{4 \cdot A_2}{\pi}} = \sqrt{\frac{4 \cdot 76{,}2}{\pi}} \approx 9{,}85\ \text{mm}`, say: "Pasamos de la sección al diámetro." },
    ],
    answer: "Al menos 9,85 mm; en la práctica, 10 mm",
  },
  {
    title: "Una pieza con dos grosores",
    level: "reto",
    lesson: 12,
    statement: String.raw`La pieza de acero del dibujo tiene dos tramos de sección cuadrada. Su límite elástico es 600 MPa y se quiere un coeficiente de seguridad de 4. Calcula la fuerza máxima y el alargamiento total. Dato: $E = 2{,}1 \cdot 10^5$ MPa.`,
    datos: true,
    steps: [
      { tex: String.raw`\sigma_t = \frac{600}{4} = 150\ \text{MPa}`, say: "Calculamos la tensión de trabajo: el límite elástico entre el coeficiente." },
      { tex: String.raw`A_1 = 40^2 = 1600\ \text{mm}^2 \qquad A_2 = 20^2 = 400\ \text{mm}^2`, say: "Calculamos las dos secciones. La fuerza es la misma en ambas, así que manda la pequeña." },
      { tex: String.raw`F = 150 \cdot 400 = 60\,000\ \text{N}`, say: "Hallamos la fuerza máxima con la sección pequeña." },
      { tex: String.raw`\Delta l_1 = \frac{60\,000 \cdot 50}{210\,000 \cdot 1600} \approx 0{,}009\ \text{mm}`, say: "Calculamos lo que se alarga el tramo grueso." },
      { tex: String.raw`\Delta l_2 = \frac{60\,000 \cdot 60}{210\,000 \cdot 400} \approx 0{,}043\ \text{mm}`, say: "Hacemos lo mismo con el fino, que se alarga mucho más." },
      { tex: String.raw`\Delta l = 0{,}009 + 0{,}043 = 0{,}052\ \text{mm}`, say: "Sumamos los dos alargamientos." },
    ],
    answer: "F = 60 000 N; se alarga 0,052 mm",
  },
  {
    title: "Tensar un radio de bicicleta",
    level: "reto",
    lesson: 12,
    statement: String.raw`Un radio de acero de 2 mm de diámetro y 300 mm de longitud ya está ajustado. Se da una vuelta más a su cabeza, que tiene un paso de rosca de 0,45 mm. ¿Qué fuerza hace el radio, si solo se deforma él? Dato: $E = 2{,}1 \cdot 10^5$ MPa.`,
    datos: true,
    steps: [
      { tex: String.raw`\Delta l = 0{,}45\ \text{mm}`, say: "En una vuelta, la rosca avanza un paso: eso es lo que se estira el radio.", fig: { from: 0 } },
      { tex: String.raw`\varepsilon = \frac{0{,}45}{300} = 0{,}0015`, say: "Calculamos la deformación." },
      { tex: String.raw`\sigma = E \cdot \varepsilon = 210\,000 \cdot 0{,}0015 = 315\ \text{MPa}`, say: "Con la ley de Hooke sale la tensión." },
      { tex: String.raw`A_0 = \frac{\pi \cdot 2^2}{4} \approx 3{,}14\ \text{mm}^2`, say: "Calculamos la sección del radio." },
      { tex: String.raw`F = \sigma \cdot A_0 = 315 \cdot 3{,}14 \approx 990\ \text{N}`, say: "Multiplicamos para hallar la fuerza.", note: "Es como colgar del radio unos 100 kg. En una rueda real la llanta también cede y la fuerza es menor." },
    ],
    answer: "Unos 990 N",
  },
  {
    title: "Predecir la huella",
    level: "reto",
    lesson: 13,
    statement: "Un acero tiene 200 HB. Se ensaya con una bola de 10 mm y 3000 kp. ¿Qué diámetro tendrá la huella?",
    steps: [
      { tex: String.raw`S = \frac{F}{HB} = \frac{3000}{200} = 15\ \text{mm}^2`, say: "Despejamos la superficie de la huella." },
      { tex: String.raw`f = \frac{S}{\pi \cdot D} = \frac{15}{\pi \cdot 10} \approx 0{,}477\ \text{mm}`, say: "De la superficie sacamos la profundidad." },
      { tex: String.raw`\left(\frac{d}{2}\right)^2 = f \cdot (D - f)`, say: "Relacionamos la profundidad con el diámetro en el corte de la bola.", fig: { from: 2 }, note: "Sale de aplicar Pitágoras: la hipotenusa es el radio de la bola y un cateto es ese radio menos la profundidad." },
      { tex: String.raw`d = 2 \cdot \sqrt{0{,}477 \cdot 9{,}523} \approx 4{,}26\ \text{mm}`, say: "Sustituimos y despejamos el diámetro." },
      { tex: String.raw`2{,}5 < 4{,}26 < 5`, say: "Comprobamos que la huella está dentro de los límites del ensayo." },
    ],
    answer: "4,26 mm",
  },
];

function Probeta() {
  return (
    <Dibujo id="ens-pro" label="Probeta de 150 milímetros cuadrados estirada con 60 000 newtons" h={220}>
      <path d="M90,80 H140 C152,80 152,98 166,98 H314 C328,98 328,80 340,80 H390 V150 H340 C328,150 328,132 314,132 H166 C152,132 152,150 140,150 H90 Z" fill="url(#ens-pro-ac)" stroke={TPAL.steelStroke} strokeWidth={2} />
      <Flecha x1={82} y1={115} x2={26} y2={115} color={TPAL.warn} width={5} head={12} />
      <Flecha x1={398} y1={115} x2={454} y2={115} color={TPAL.warn} width={5} head={12} />
      <T x={240} y={68} size={22} bold color={TPAL.warn}>60 000 N</T>
      <T x={240} y={182} size={22} bold color={TPAL.blueprint}>150 mm²</T>
      <P d="M240,162 V134" s={TPAL.blueprint} w={1.8} />
    </Dibujo>
  );
}

function Vickers() {
  return (
    <Dibujo id="ens-vic" label="Huella cuadrada de la pirámide Vickers, con 0,4 milímetros de diagonal">
      <R x={120} y={20} w={240} h={190} f="url(#ens-vic-ac)" rx={6} />
      <path d="M240,45 L310,115 L240,185 L170,115 Z" fill={TPAL.steelMid} stroke={TPAL.ink} strokeWidth={2.4} strokeLinejoin="round" />
      <path d="M240,45 L310,115 L240,115 Z" fill={TPAL.steelLight} />
      <path d="M240,185 L170,115 L240,115 Z" fill={TPAL.steelDark} />
      <P d="M170,115 H310 M240,45 V185" w={1.6} />
      <P d="M170,115 V228 M310,115 V228" s={TPAL.blueprint} w={1.4} dash="5 5" />
      <P d="M170,228 H310" s={TPAL.blueprint} w={1.8} />
      <T x={240} y={252} size={21} bold color={TPAL.blueprint}>d = 0,4 mm</T>
    </Dibujo>
  );
}

function BarraAluminio() {
  return (
    <Dibujo id="ens-bar" label="Barra de 250 milímetros con sección cuadrada de 10, estirada con 14 000 newtons" h={220}>
      <path d="M90,100 L108,84 H398 L380,100 Z" fill={TPAL.steelLight} stroke={TPAL.steelStroke} strokeWidth={2} strokeLinejoin="round" />
      <path d="M380,100 L398,84 V122 L380,138 Z" fill={TPAL.steelDark} stroke={TPAL.steelStroke} strokeWidth={2} strokeLinejoin="round" />
      <R x={90} y={100} w={290} h={38} f="url(#ens-bar-ac)" />
      <Flecha x1={82} y1={118} x2={30} y2={118} color={TPAL.warn} width={5} head={12} />
      <Flecha x1={402} y1={110} x2={454} y2={110} color={TPAL.warn} width={5} head={12} />
      <T x={240} y={66} size={22} bold color={TPAL.warn}>14 000 N</T>
      <P d="M90,146 V184 M380,146 V184 M90,176 H380" s={TPAL.blueprint} w={1.8} />
      <T x={235} y={202} size={21} bold color={TPAL.blueprint}>250 mm</T>
      <T x={235} y={126} size={20}>10 × 10 mm</T>
    </Dibujo>
  );
}

/** Tensión (MPa) según la deformación (milésimas): recta hasta 4, máximo de 350 en 9 y rotura en 11. */
export const curvaAluminio = (e: number) => (e <= 4 ? 70 * e : e <= 9 ? 350 - 70 * ((9 - e) / 5) ** 5 : 350 - 5 * (e - 9) ** 2);

function Diagrama({ beat }: { beat: number }) {
  const k = useTween(beat >= 1 ? 1 : 0, beat, 1200);
  return (
    <Ejes x0={0} x1={12} y0={0} y1={400} sx={1} sy={50} step={2} label="Diagrama de tracción: tensión en megapascales y deformación en milésimas">
      {(a) => (
        <>
          <Curve a={a} f={curvaAluminio} from={0} to={11} color={TPAL.blueprint} />
          <path d={`M${a.X(11) - 6},${a.Y(330) - 6} l12,12 m0,-12 l-12,12`} stroke={TPAL.ink} strokeWidth={2.4} />
          {beat >= 1 && <line x1={a.X(0)} y1={a.Y(0)} x2={a.X(4 * k)} y2={a.Y(280 * k)} stroke={TPAL.ok} strokeWidth={5} strokeLinecap="round" />}
          <Show at={1} beat={beat}>
            <P d={`M${a.X(0)},${a.Y(280)} H${a.X(4)} V${a.Y(0)}`} s={TPAL.ok} w={1.6} dash="5 5" />
            <Dot a={a} x={4} y={280} color={TPAL.ok} />
            <T x={a.X(4) + 32} y={a.Y(280) + 24} size={20} bold color={TPAL.ok}>280</T>
          </Show>
          <Show at={3} beat={beat}>
            <P d={`M${a.X(0)},${a.Y(350)} H${a.X(9)}`} s={TPAL.warn} w={1.6} dash="5 5" />
            <Dot a={a} x={9} y={350} color={TPAL.warn} />
            <T x={a.X(9)} y={a.Y(350) - 14} size={20} bold color={TPAL.warn}>350</T>
          </Show>
        </>
      )}
    </Ejes>
  );
}

/** Corte de la bola en la pieza. `cotas` añade la profundidad y el diámetro de la huella. */
function Bola({ id, cotas, d }: { id: string; cotas: boolean; d: string }) {
  // Bola de radio 90 hundida 24: la semicuerda mide √(24·156) = 61,2.
  const c = 61.2;
  return (
    <Dibujo id={id} label={`Bola de 10 milímetros hundida en la pieza; huella ${d}`} h={286}>
      <circle cx={240} cy={104} r={90} fill={`url(#${id}-ac)`} stroke={TPAL.steelStroke} strokeWidth={2.4} />
      <path d={`M90,170 H${240 - c} A90,90 0 0 0 ${240 + c},170 H390 V226 H90 Z`} fill={TPAL.copperLight} stroke={TPAL.copperDark} strokeWidth={2.4} strokeLinejoin="round" />
      <P d="M150,104 H330" s={TPAL.blueprint} w={1.8} />
      <T x={240} y={94} size={21} bold color={TPAL.blueprint}>D = 10 mm</T>
      <P d={`M${240 - c},170 V250 M${240 + c},170 V250 M${240 - c},244 H${240 + c}`} s={TPAL.accent} w={1.8} />
      <T x={240} y={266} size={21} bold color={TPAL.accent}>{d}</T>
      {cotas && (
        <g>
          <P d="M240,170 V194" s={TPAL.warn} w={4} />
          <P d={`M${240 - c},170 H${240 + c}`} s={TPAL.accent} w={1.6} dash="5 5" />
          <T x={240} y={220} size={21} bold color={TPAL.warn}>f</T>
        </g>
      )}
    </Dibujo>
  );
}
const Brinell = () => <Bola id="ens-bri" cotas={false} d="d = 4 mm" />;
const Huella = () => <Bola id="ens-hue" cotas d="d" />;

/** Péndulo: brazo de 0,8 m (96 px), suelta a 1,2 m y sube a 0,7 m. */
function Charpy() {
  const m = 120;
  const [px, py, L] = [240, 134, 0.8 * m];
  const suelo = py + L;
  const pos = (h: number, s: number): [number, number] => {
    const c = 1 - h / 0.8;
    return [px + s * L * Math.sqrt(1 - c * c), py + L * c];
  };
  const [ax, ay] = pos(1.2, -1);
  const [bx, by] = pos(0.7, 1);
  return (
    <Dibujo id="ens-cha" label="Péndulo de Charpy: se suelta a 1,2 metros y sube a 0,7" h={282}>
      <P d={`M${ax},${ay} A${L},${L} 0 1 0 ${bx},${by}`} s={TPAL.steelDark} w={1.8} dash="6 6" />
      <P d={`M${px},${py} L${ax},${ay}`} s={TPAL.steelStroke} w={6} />
      <P d={`M${px},${py} L${bx},${by}`} s={TPAL.steelMid} w={6} />
      <circle cx={px} cy={py} r={8} fill={TPAL.ink} />
      <circle cx={ax} cy={ay} r={18} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={3} />
      <circle cx={bx} cy={by} r={18} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={3} />
      <R x={px - 8} y={suelo - 8} w={16} h={16} f={TPAL.copperMid} s={TPAL.copperDark} />
      <P d={`M60,${suelo} H${px - 16} M${px + 16},${suelo} H430`} s={TPAL.steelStroke} w={1.8} />
      <P d={`M110,${suelo} V${ay} M102,${ay} H${ax - 22}`} s={TPAL.blueprint} w={1.8} />
      <T x={72} y={(suelo + ay) / 2 + 6} size={21} bold color={TPAL.blueprint}>1,2 m</T>
      <P d={`M374,${suelo} V${by} M382,${by} H${bx + 22}`} s={TPAL.ok} w={1.8} />
      <T x={412} y={(suelo + by) / 2 + 6} size={21} bold color={TPAL.ok}>0,7 m</T>
      <T x={px} y={suelo + 32} size={20} color={TPAL.copperDark}>probeta</T>
    </Dibujo>
  );
}

function Escalonada() {
  return (
    <Dibujo id="ens-esc" label="Pieza con un tramo de 40 por 40 milímetros y 50 de largo, y otro de 20 por 20 y 60 de largo">
      <R x={105} y={82} w={125} h={100} f="url(#ens-esc-ac)" />
      <R x={230} y={107} w={150} h={50} f="url(#ens-esc-ac)" />
      <Cota x1={105} x2={230} y={58} t="50 mm" />
      <Cota x1={230} x2={380} y={58} t="60 mm" />
      <Flecha x1={98} y1={132} x2={36} y2={132} color={TPAL.warn} width={5} head={12} />
      <Flecha x1={387} y1={132} x2={446} y2={132} color={TPAL.warn} width={5} head={12} />
      <T x={64} y={116} size={22} bold color={TPAL.warn}>F</T>
      <T x={418} y={116} size={22} bold color={TPAL.warn}>F</T>
      <T x={167} y={212} size={21} bold color={TPAL.blueprint}>40 × 40</T>
      <T x={305} y={188} size={21} bold color={TPAL.blueprint}>20 × 20</T>
    </Dibujo>
  );
}

function Radio({ beat }: { beat: number }) {
  const k = useTween(beat >= 1 ? 1 : 0, beat, 1400);
  return (
    <Dibujo id="ens-rad" label="Radio de bicicleta entre el buje y la llanta; la cabeza roscada lo estira" h={236}>
      <path d="M40,40 Q96,110 40,180 Z" fill="url(#ens-rad-ac)" stroke={TPAL.steelStroke} strokeWidth={2.4} />
      <path d="M376,24 Q412,110 376,196 L396,196 Q432,110 396,24 Z" fill="url(#ens-rad-ac)" stroke={TPAL.steelStroke} strokeWidth={2.4} />
      <P d={`M64,110 H${392 + 14 * k}`} s={TPAL.steelStroke} w={7} />
      <P d={`M66,110 H${392 + 14 * k}`} s={TPAL.steelLight} w={3} />
      <R x={414} y={98} w={20} h={24} f={TPAL.copperMid} s={TPAL.copperDark} rx={3} />
      <T x={225} y={92} size={21} bold color={TPAL.blueprint}>300 mm; 2 mm de diámetro</T>
      <T x={68} y={210} size={20}>buje</T>
      <T x={386} y={222} size={20}>llanta</T>
      <Show at={1} beat={beat}>
        <Flecha x1={250} y1={144} x2={330} y2={144} color={TPAL.warn} width={4} head={10} />
        <T x={240} y={176} size={21} bold color={TPAL.warn}>se estira 0,45 mm</T>
      </Show>
    </Dibujo>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [null, null, Probeta, Vickers, BarraAluminio, Diagrama, null, Brinell, Charpy, null, Escalonada, Radio, Huella];

export default function EnsayosEjercicios() {
  return <ExerciseNotebook id="t2b-ensayos" title="Estructura de los materiales y ensayos" level="Tecnología Industrial II; 2.º Bachillerato" exercises={EXERCISES} figures={FIGURES} />;
}

export { EXERCISES as ENSAYOS_T2B_EJERCICIOS };
