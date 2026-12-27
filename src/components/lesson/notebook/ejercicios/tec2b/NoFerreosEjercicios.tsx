"use client";

import { TPAL } from "../../tec1/dibujo-tec";
import { P, R } from "../../tec2b/montaje";
import { Tabla } from "../../tec1b/sostenible";
import { T } from "../../tec3/hoja";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";
import { Curve, Dot, Ejes } from "../ejes";
import { Dibujo } from "./dibujo";

/** Tecnología Industrial II · 03 Materiales no férreos y ciclo de utilización: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Una puerta de aluminio",
    level: "basico",
    lesson: 1,
    statement: "La puerta de un coche tiene 20 kg de acero. Si se hace igual, con el mismo volumen, pero de aluminio, ¿cuánto pesa? Densidades: acero, 7,9 g/cm³; aluminio, 2,7 g/cm³.",
    steps: [
      { tex: String.raw`\frac{m_{Al}}{m_{ac}} = \frac{d_{Al}}{d_{ac}} = \frac{2{,}7}{7{,}9} \approx 0{,}342`, say: "Con el mismo volumen, las masas guardan la misma proporción que las densidades." },
      { tex: String.raw`m_{Al} = 0{,}342 \cdot 20 \approx 6{,}8\ \text{kg}`, say: "Aplicamos esa proporción." },
      { tex: String.raw`20 - 6{,}8 = 13{,}2\ \text{kg}`, say: "Calculamos el ahorro.", note: "En la práctica se hace algo más gruesa, porque el aluminio es menos rígido." },
    ],
    answer: "6,8 kg; se ahorran 13,2 kg",
  },
  {
    title: "Resistencia por cada kilo",
    level: "basico",
    lesson: 1,
    statement: "Un acero aguanta 690 MPa y tiene una densidad de 7,9 g/cm³. Una aleación de aluminio aguanta 275 MPa y su densidad es 2,7 g/cm³. ¿Cuál tiene mayor resistencia específica?",
    steps: [
      { tex: String.raw`r = \frac{\sigma}{d}`, say: "La resistencia específica es la resistencia entre la densidad." },
      { tex: String.raw`r_{ac} = \frac{690}{7{,}9} \approx 87 \qquad r_{Al} = \frac{275}{2{,}7} \approx 102`, say: "La calculamos en los dos materiales." },
      { say: "Gana el aluminio: aguanta menos por cada milímetro cuadrado, pero más por cada kilo." },
    ],
    answer: "El aluminio, con 102 frente a 87",
  },
  {
    title: "El peso de una cadena",
    level: "basico",
    lesson: 4,
    statement: String.raw`Un polietileno tiene un grado de polimerización de 5000. Su unidad repetitiva es $\mathrm{C_2H_4}$. ¿Cuál es su masa molecular media? Masas atómicas: C, 12; H, 1.`,
    steps: [
      { tex: String.raw`2 \cdot 12 + 4 \cdot 1 = 28\ \text{g/mol}`, say: "Calculamos la masa de un mero, la unidad que se repite." },
      { tex: String.raw`M = 5000 \cdot 28 = 140\,000\ \text{g/mol}`, say: "Cada cadena tiene, de media, 5000 meros: multiplicamos." },
    ],
    answer: "140 000 g/mol",
  },
  {
    title: "La botella y el mango",
    level: "basico",
    lesson: 5,
    statement: "Se calientan una botella de PET y el mango de baquelita de una sartén. La botella se ablanda; el mango no, y acaba quemándose. ¿Por qué? ¿Cuál se puede reciclar fundiéndolo?",
    datos: true,
    steps: [
      { say: "Miramos cómo están unidas las cadenas. En el PET están sueltas; en la baquelita, enlazadas unas con otras." },
      { say: "Al calentar el PET, sus cadenas resbalan y se ablanda: es termoplástico. Al enfriarse, endurece de nuevo." },
      { say: "En la baquelita, los enlaces entre cadenas no las dejan moverse: es termoestable. Con mucho calor se rompen y el material se quema." },
    ],
    answer: "Se funde y recicla el PET, porque es termoplástico",
  },
  {
    title: "La basura de cada día",
    level: "basico",
    lesson: 6,
    statement: "Una ciudad de 80 000 habitantes recoge 36 000 toneladas de residuos al año y separa para reciclar el 40 %. ¿Cuánta basura genera cada persona al día? ¿Cuántas toneladas no se reciclan?",
    steps: [
      { tex: String.raw`\frac{36\,000\,000\ \text{kg}}{80\,000} = 450\ \text{kg por persona y año}`, say: "Pasamos a kilos y repartimos entre los habitantes." },
      { tex: String.raw`\frac{450}{365} \approx 1{,}23\ \text{kg al día}`, say: "Repartimos entre los días del año." },
      { tex: String.raw`0{,}6 \cdot 36\,000 = 21\,600\ \text{t}`, say: "Si se separa el 40 %, queda sin reciclar el 60 %." },
    ],
    answer: "1,23 kg al día; 21 600 t sin reciclar",
  },
  {
    title: "Cables de aluminio",
    level: "medio",
    lesson: 2,
    statement: String.raw`Se quiere cambiar un cable de cobre por otro de aluminio con la misma longitud y la misma resistencia. Compara sus secciones y sus masas. Resistividades: Cu, 0,017; Al, 0,028 $\Omega\cdot\text{mm}^2/\text{m}$. Densidades: Cu, 8,9; Al, 2,7 g/cm³.`,
    steps: [
      { tex: String.raw`R = \rho\,\frac{l}{S}`, say: "Para que R sea igual con la misma longitud, la sección debe crecer lo mismo que la resistividad." },
      { tex: String.raw`\frac{S_{Al}}{S_{Cu}} = \frac{0{,}028}{0{,}017} \approx 1{,}65`, say: "Comparamos las secciones: el cable de aluminio es más grueso." },
      { tex: String.raw`\frac{m_{Al}}{m_{Cu}} = 1{,}65 \cdot \frac{2{,}7}{8{,}9} \approx 0{,}5`, say: "Comparamos las masas: la sección por la densidad.", note: "Por eso las líneas de alta tensión son de aluminio: las torres sostienen la mitad de peso." },
    ],
    answer: "El de aluminio es 1,65 veces más grueso y pesa la mitad",
  },
  {
    title: "La pieza más ligera",
    level: "medio",
    lesson: 1,
    statement: "Un tirante de 400 mm debe soportar 60 000 N sin deformarse para siempre. Elige el material de la tabla con el que pese menos.",
    datos: true,
    steps: [
      { tex: String.raw`A = \frac{F}{\sigma_E} \colon \quad \frac{60\,000}{345} \approx 174\,;\quad \frac{60\,000}{690} \approx 87\,;\quad \frac{60\,000}{275} \approx 218\ \text{mm}^2`, say: "Calculamos la sección que necesita cada uno: latón, acero y aluminio." },
      { tex: String.raw`m = d \cdot A \cdot l`, say: "La masa es la densidad por el volumen. Pasamos la sección a cm² y la longitud a 40 cm." },
      { tex: String.raw`8{,}5 \cdot 1{,}74 \cdot 40 \approx 592\,;\quad 7{,}9 \cdot 0{,}87 \cdot 40 \approx 275\,;\quad 2{,}7 \cdot 2{,}18 \cdot 40 \approx 235\ \text{g}`, say: "Calculamos las tres masas, en el mismo orden." },
      { say: "Gana el aluminio, aunque su pieza sea la más gruesa." },
    ],
    answer: "Aluminio: 235 g",
  },
  {
    title: "Cuántos meros tiene un PVC",
    level: "medio",
    lesson: 4,
    statement: String.raw`Un PVC tiene una masa molecular media de 100 000 g/mol. Su mero es $\mathrm{C_2H_3Cl}$. ¿Cuál es su grado de polimerización? Masas atómicas: C, 12; H, 1; Cl, 35,5.`,
    steps: [
      { tex: String.raw`2 \cdot 12 + 3 \cdot 1 + 35{,}5 = 62{,}5\ \text{g/mol}`, say: "Calculamos la masa del mero." },
      { tex: String.raw`n = \frac{100\,000}{62{,}5} = 1600`, say: "Dividimos la masa de la cadena entre la de un mero." },
      { tex: String.raw`\frac{35{,}5}{62{,}5} \approx 0{,}57`, say: "De paso vemos que más de la mitad de su masa es cloro.", note: "Por eso al quemarlo suelta gases ácidos y no conviene incinerarlo sin filtros." },
    ],
    answer: "1600 meros por cadena",
  },
  {
    title: "Aluminio con latas viejas",
    level: "medio",
    lesson: 7,
    statement: "Obtener 1 kg de aluminio del mineral gasta unos 200 MJ. Obtenerlo de latas recicladas, unos 10 MJ. Se fabrican 500 kg con un 70 % de material reciclado. ¿Qué energía se ahorra?",
    steps: [
      { tex: String.raw`500 \cdot 200 = 100\,000\ \text{MJ}`, say: "Calculamos el gasto si todo saliera del mineral." },
      { tex: String.raw`350 \cdot 10 + 150 \cdot 200 = 33\,500\ \text{MJ}`, say: "Calculamos el gasto real: 350 kg reciclados y 150 kg nuevos." },
      { tex: String.raw`\frac{100\,000 - 33\,500}{100\,000} = 0{,}665`, say: "Comparamos el ahorro con el gasto inicial." },
      { say: "Nos fijamos en que los 150 kg nuevos gastan casi toda la energía: lo que más ayuda es subir la parte reciclada." },
    ],
    answer: "66 500 MJ, un 66,5 %",
  },
  {
    title: "Álabes de titanio",
    level: "reto",
    lesson: 2,
    statement: String.raw`Los álabes de una turbina soportan una fuerza centrífuga $F = m\,\omega^2\,r$. Se cambian los de acero (7,9 g/cm³) por otros iguales de titanio (4,5 g/cm³). a) ¿Cuánto baja la fuerza a la misma velocidad? b) ¿Cuánto se puede subir la velocidad con la misma fuerza?`,
    steps: [
      { part: "a) Misma velocidad", tex: String.raw`\frac{F_{Ti}}{F_{ac}} = \frac{m_{Ti}}{m_{ac}} = \frac{4{,}5}{7{,}9} \approx 0{,}57`, say: "La fuerza es proporcional a la masa, y esta a la densidad." },
      { say: "La fuerza queda en el 57 %: baja un 43 %." },
      { part: "b) Misma fuerza", tex: String.raw`m_{Ti}\,\omega_2^2 = m_{ac}\,\omega_1^2`, say: "Igualamos las dos fuerzas. El radio es el mismo y se simplifica." },
      { tex: String.raw`\frac{\omega_2}{\omega_1} = \sqrt{\frac{7{,}9}{4{,}5}} \approx 1{,}32`, say: "Despejamos la relación de velocidades." },
    ],
    answer: "a) Baja un 43 %; b) la velocidad puede subir un 32 %",
  },
  {
    title: "¿Vaso de usar y tirar?",
    level: "reto",
    lesson: 8,
    statement: "Fabricar un vaso reutilizable cuesta 2,4 MJ y cada lavado, 0,06 MJ. Uno desechable cuesta 0,3 MJ. ¿A partir de cuántos usos compensa el reutilizable?",
    steps: [
      { tex: String.raw`E_R = 2{,}4 + 0{,}06n \qquad E_D = 0{,}3n`, say: "Escribimos la energía de cada opción después de n usos." },
      { tex: String.raw`2{,}4 + 0{,}06n = 0{,}3n`, say: "Las igualamos para hallar el punto en que empatan." },
      { tex: String.raw`n = \frac{2{,}4}{0{,}24} = 10`, say: "Despejamos: empatan con 10 usos.", fig: { from: 0 } },
      { tex: String.raw`n = 100 \colon \quad E_R = 8{,}4 \qquad E_D = 30\ \text{MJ}`, say: "Miramos un caso con más usos: la diferencia crece." },
    ],
    answer: "A partir de 10 usos",
  },
];

function Cadenas() {
  const fila = (x: number, y: number) => `M${x},${y} q14,-14 28,0 t28,0 t28,0 t28,0 t28,0 t28,0`;
  return (
    <Dibujo id="nof-cad" label="Cadenas sueltas del PET y cadenas unidas entre sí de la baquelita" h={210}>
      {[0, 1].map((k) => (
        <g key={k}>
          <R x={22 + k * 226} y={30} w={210} h={126} f={k ? TPAL.accentSoft : TPAL.waterSoft} s={k ? TPAL.accent : TPAL.water} rx={8} />
          {[0, 1, 2].map((r) => <P key={r} d={fila(42 + k * 226, 62 + r * 34)} s={k ? TPAL.accent : TPAL.water} w={4} />)}
          {k > 0 && [0, 1, 2].map((c) => <P key={c} d={`M${296 + c * 48},58 V92 M${320 + c * 48},92 V126`} s={TPAL.ink} w={3} />)}
          <T x={127 + k * 226} y={186} size={21} bold color={k ? TPAL.accent : TPAL.water}>{k ? "baquelita: unidas" : "PET: sueltas"}</T>
        </g>
      ))}
    </Dibujo>
  );
}

const Materiales = () => (
  <Dibujo id="nof-tab" label="Tabla: latón, 345 MPa y 8,5; acero, 690 y 7,9; aluminio, 275 y 2,7 gramos por centímetro cúbico" h={210}>
    <Tabla x={30} y={16} cols={["material", "límite (MPa)", "g/cm³"]} widths={[150, 150, 120]} rowH={44} size={21} rows={[["latón", "345", "8,5"], ["acero", "690", "7,9"], ["aluminio", "275", "2,7"]]} />
  </Dibujo>
);

const Vasos = ({ beat }: { beat: number }) => (
  <Ejes x0={0} x1={20} y0={0} y1={6} sx={2} sy={1} step={1} label="Energía de cada vaso según el número de usos; se cruzan en 10">
    {(a) => (
      <>
        <Curve a={a} f={(n) => 2.4 + 0.06 * n} from={0} to={20} color={TPAL.ok} />
        <Curve a={a} f={(n) => 0.3 * n} from={0} to={20} color={TPAL.warn} />
        <Show at={3} beat={beat}>
          <Dot a={a} x={10} y={3} color={TPAL.accent} />
        </Show>
        <T x={a.X(15.4)} y={a.Y(2.7)} size={19} bold color={TPAL.ok}>reutilizable</T>
        <T x={a.X(13)} y={a.Y(4.9)} size={19} bold color={TPAL.warn}>desechable</T>
        <T x={a.X(1.8)} y={a.Y(5.4)} size={18} color={TPAL.muted}>MJ</T>
        <T x={a.X(18.8)} y={a.Y(0.3)} size={18} color={TPAL.muted}>usos</T>
      </>
    )}
  </Ejes>
);

const FIGURES: (ExerciseFigure | null)[] = [null, null, null, Cadenas, null, null, Materiales, null, null, null, Vasos];

export default function NoFerreosEjercicios() {
  return <ExerciseNotebook id="t2b-noferreos" title="Materiales no férreos y ciclo de utilización" level="Tecnología Industrial II; 2.º Bachillerato" exercises={EXERCISES} figures={FIGURES} />;
}

export { EXERCISES as NOFERREOS_T2B_EJERCICIOS };
