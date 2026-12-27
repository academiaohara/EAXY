"use client";

import { TPAL } from "../../tec1/dibujo-tec";
import { EjesPlano, Huso, LIQ, Linea, SOL, en, type Plano } from "../../tec2b/aleaciones";
import { P } from "../../tec2b/montaje";
import { T } from "../../tec3/hoja";
import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";
import { Dibujo } from "./dibujo";

/** Tecnología Industrial II · 02 Aleaciones. Diagramas de equilibrio: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Los ingredientes de un bronce",
    level: "basico",
    lesson: 1,
    statement: "Para fundir una campana se mezclan 180 kg de cobre, 16 kg de estaño y 4 kg de cinc. ¿Qué porcentaje en masa tiene cada metal?",
    steps: [
      { tex: String.raw`m = 180 + 16 + 4 = 200\ \text{kg}`, say: "Sumamos para tener la masa total de la aleación." },
      { tex: String.raw`\text{Cu}\colon\ \frac{180}{200}\cdot 100 = 90\ \%`, say: "Dividimos la masa del cobre entre la total." },
      { tex: String.raw`\text{Sn}\colon\ \frac{16}{200}\cdot 100 = 8\ \% \qquad \text{Zn}\colon\ \frac{4}{200}\cdot 100 = 2\ \%`, say: "Hacemos lo mismo con los otros dos." },
      { tex: String.raw`90 + 8 + 2 = 100`, say: "Comprobamos que entre los tres suman cien." },
    ],
    answer: "90 % de cobre, 8 % de estaño y 2 % de cinc",
  },
  {
    title: "Fundir chatarra de aluminio",
    level: "basico",
    lesson: 2,
    statement: "¿Cuánta energía hace falta para fundir 100 kg de aluminio que está a 20 °C? Funde a 660 °C, su calor específico es 0,9 kJ/(kg·°C) y su calor latente de fusión, 397 kJ/kg. Da el resultado en kWh.",
    steps: [
      { tex: String.raw`Q_1 = 100 \cdot 0{,}9 \cdot (660 - 20) = 57\,600\ \text{kJ}`, say: "Primero lo calentamos hasta la temperatura de fusión." },
      { tex: String.raw`Q_2 = 100 \cdot 397 = 39\,700\ \text{kJ}`, say: "Después lo fundimos. Mientras funde, la temperatura no sube." },
      { tex: String.raw`Q = 57\,600 + 39\,700 = 97\,300\ \text{kJ}`, say: "Sumamos las dos energías." },
      { tex: String.raw`\frac{97\,300}{3600} \approx 27\ \text{kWh}`, say: "Pasamos a kWh: cada uno son 3600 kJ." },
    ],
    answer: "Unos 27 kWh",
  },
  {
    title: "Grados de libertad",
    level: "basico",
    lesson: 3,
    statement: "A presión constante, ¿cuántos grados de libertad tiene una aleación de cobre y níquel cuando está toda líquida? ¿Y mientras solidifica?",
    steps: [
      { tex: String.raw`N = C - F + 1`, say: "Escribimos la regla de Gibbs a presión constante: C son los componentes y F, las fases." },
      { tex: String.raw`N = 2 - 1 + 1 = 2`, say: "Toda líquida: hay dos metales y una sola fase.", note: "Podemos cambiar la temperatura y la composición por separado, y sigue líquida." },
      { tex: String.raw`N = 2 - 2 + 1 = 1`, say: "Mientras solidifica hay dos fases, líquido y sólido." },
      { say: "Queda un solo grado de libertad: al fijar la temperatura, quedan fijadas las composiciones de las dos fases." },
    ],
    answer: "Líquida, 2; mientras solidifica, 1",
  },
  {
    title: "Añadir cromo puro",
    level: "medio",
    lesson: 1,
    statement: "Un horno tiene 1000 kg de acero sin cromo. ¿Cuánto cromo puro hay que echar para que la aleación tenga un 2 %?",
    steps: [
      { tex: String.raw`\frac{x}{1000 + x} = 0{,}02`, say: "Llamamos x al cromo. El porcentaje se calcula sobre la masa final, que también incluye el cromo." },
      { tex: String.raw`x = 20 + 0{,}02x`, say: "Quitamos el denominador." },
      { tex: String.raw`x = \frac{20}{0{,}98} \approx 20{,}4\ \text{kg}`, say: "Despejamos.", note: "Con 20 kg justos saldría un 1,96 %: algo menos de lo pedido." },
    ],
    answer: "20,4 kg de cromo",
  },
  {
    title: "Cromo en forma de ferroaleación",
    level: "medio",
    lesson: 1,
    statement: "Se quiere un acero con un 2 % de cromo a partir de 1000 kg de acero sin cromo. Se usa una ferroaleación, más barata, que tiene un 60 % de cromo y el resto de hierro. ¿Cuánta hace falta?",
    steps: [
      { tex: String.raw`\frac{0{,}6x}{1000 + x} = 0{,}02`, say: "Llamamos x a la ferroaleación. Solo el 60 % de ella es cromo, pero toda cuenta en la masa final." },
      { tex: String.raw`0{,}6x = 20 + 0{,}02x`, say: "Quitamos el denominador." },
      { tex: String.raw`x = \frac{20}{0{,}58} \approx 34{,}5\ \text{kg}`, say: "Agrupamos las x y despejamos." },
      { tex: String.raw`\frac{0{,}6 \cdot 34{,}5}{1034{,}5} \approx 0{,}02`, say: "Comprobamos el resultado." },
    ],
    answer: "34,5 kg de ferroaleación",
  },
  {
    title: "Leer el diagrama cobre-níquel",
    level: "medio",
    lesson: 5,
    statement: "Se enfrían 220 kg de una aleación con un 36 % de níquel hasta 1250 °C. Con el diagrama, halla la composición de cada fase y cuántos kilos hay de cada una.",
    datos: true,
    steps: [
      { tex: String.raw`\text{líquido}\colon\ 32\ \%\ \text{Ni} \qquad \text{sólido}\colon\ 43\ \%\ \text{Ni}`, say: "Trazamos la horizontal de 1250 °C y leemos dónde corta a las dos líneas.", fig: { from: 0 } },
      { tex: String.raw`\frac{36 - 32}{43 - 32} = \frac{4}{11} \approx 0{,}364`, say: "Aplicamos la regla de la palanca. La fracción de sólido es el brazo del lado del líquido entre la longitud total." },
      { tex: String.raw`m_S = 220 \cdot \frac{4}{11} = 80\ \text{kg}`, say: "La pasamos a kilos." },
      { tex: String.raw`m_L = 220 - 80 = 140\ \text{kg}`, say: "El resto es líquido." },
    ],
    answer: "80 kg de sólido con un 43 % de Ni y 140 kg de líquido con un 32 %",
  },
  {
    title: "Una soldadura de plomo y estaño",
    level: "medio",
    lesson: 6,
    statement: "Una soldadura tiene un 40 % de estaño. Justo por encima de los 183 °C está formada por sólido con un 19 % de estaño y líquido con un 62 %. ¿Qué parte está líquida? ¿Qué pasa al bajar de 183 °C?",
    datos: true,
    steps: [
      { tex: String.raw`L = \frac{40 - 19}{62 - 19} = \frac{21}{43} \approx 0{,}488`, say: "Usamos la regla de la palanca: el brazo del lado del sólido entre la longitud total." },
      { tex: String.raw`S = 1 - 0{,}488 = 0{,}512`, say: "El resto es sólido." },
      { say: "El líquido tiene la composición eutéctica: al bajar de 183 °C solidifica entero, sin cambiar de temperatura.", note: "Por eso esta soldadura pasa un rato pastosa antes de endurecer: es la que usaban los fontaneros." },
    ],
    answer: "El 48,8 % es líquido y solidifica de golpe a 183 °C",
  },
  {
    title: "Qué hay dentro de la perlita",
    level: "medio",
    lesson: 7,
    statement: "La perlita tiene un 0,89 % de carbono. Está formada por láminas de ferrita, casi sin carbono, y de cementita, con un 6,67 %. ¿Qué parte es cementita?",
    steps: [
      { tex: String.raw`6{,}67 \cdot x = 0{,}89`, say: "Todo el carbono está en la cementita. Llamamos x a su fracción de masa.", note: "La ferrita admite un 0,008 % de carbono: tan poco que no lo contamos." },
      { tex: String.raw`x = \frac{0{,}89}{6{,}67} \approx 0{,}133`, say: "Despejamos." },
      { tex: String.raw`1 - 0{,}133 = 0{,}867`, say: "El resto es ferrita." },
    ],
    answer: "13,3 % de cementita y 86,7 % de ferrita",
  },
  {
    title: "La perlita de un acero",
    level: "reto",
    lesson: 8,
    statement: "Un acero con un 0,4 % de carbono se enfría despacio hasta la temperatura ambiente. ¿Cuánta ferrita y cuánta perlita tiene? ¿Qué dureza cabe esperar si la ferrita tiene 90 HB y la perlita, 200 HB?",
    datos: true,
    steps: [
      { say: "Con menos de un 0,89 % de carbono es hipoeutectoide: tendrá ferrita y perlita." },
      { tex: String.raw`P = \frac{0{,}4}{0{,}89} \approx 0{,}449`, say: "Todo el carbono está en la perlita, así que su fracción es esta." },
      { tex: String.raw`F = 1 - 0{,}449 = 0{,}551`, say: "El resto es ferrita." },
      { tex: String.raw`HB \approx 0{,}551 \cdot 90 + 0{,}449 \cdot 200 \approx 139`, say: "Estimamos la dureza con la media, según la parte de cada una." },
    ],
    answer: "55,1 % de ferrita y 44,9 % de perlita; unos 139 HB",
  },
  {
    title: "Adivinar el acero",
    level: "reto",
    lesson: 8,
    statement: "Al analizar un acero se encuentra un 94 % de ferrita y un 6 % de cementita, contando también la que hay en la perlita. ¿Cuánto carbono tiene? ¿Es hipo o hipereutectoide?",
    steps: [
      { tex: String.raw`C = 0{,}06 \cdot 6{,}67 \approx 0{,}4\ \%`, say: "Todo el carbono está en la cementita, que lleva un 6,67 %." },
      { tex: String.raw`0{,}4 < 0{,}89`, say: "Lo comparamos con la composición eutectoide." },
      { say: "Es menor: el acero es hipoeutectoide. Tendrá granos de ferrita además de la perlita." },
    ],
    answer: "0,4 % de carbono; hipoeutectoide",
  },
];

const PLANO: Plano = { x: 76, y: 236, w: 370, h: 190, x0: 0, x1: 100, y0: 1050, y1: 1500 };
function CobreNiquel({ beat }: { beat: number }) {
  const [x, y] = en(PLANO, 36, 1250);
  const [xl] = en(PLANO, 32, 1250);
  const [xs] = en(PLANO, 43, 1250);
  return (
    <Dibujo id="ale-cn" label="Diagrama cobre-níquel con la aleación de 36 % de níquel a 1250 grados" h={298}>
      <EjesPlano p={PLANO} xs={[0, 20, 40, 60, 80, 100]} ys={[1100, 1200, 1300, 1400]} xName="% de níquel" yName="°C" size={18} />
      <Huso p={PLANO} liq={LIQ} sol={SOL} />
      <T x={160} y={76} size={21} color={TPAL.warn}>líquido</T>
      <T x={360} y={190} size={21} color={TPAL.blueprint}>sólido</T>
      <P d={`M${x},${PLANO.y} V${y}`} s={TPAL.accent} dash="6 5" />
      {beat > 0 && (
        <g>
          <P d={`M${xl},${y} H${xs}`} s={TPAL.accent} w={4} />
          <P d={`M${xl},${y} V${PLANO.y} M${xs},${y} V${PLANO.y}`} s={TPAL.muted} w={1.4} dash="4 4" />
          <T x={xl - 18} y={y + 4} size={19} bold color={TPAL.warn}>32</T>
          <T x={xs + 20} y={y + 12} size={19} bold color={TPAL.blueprint}>43</T>
        </g>
      )}
      <circle cx={x} cy={y} r={6} fill={TPAL.accent} />
    </Dibujo>
  );
}

const PB: Plano = { x: 76, y: 236, w: 370, h: 190, x0: 0, x1: 100, y0: 0, y1: 350 };
function PlomoEstano() {
  const [x, y] = en(PB, 40, 196);
  return (
    <Dibujo id="ale-ps" label="Diagrama plomo-estaño con la aleación del 40 % de estaño sobre los 183 grados" h={298}>
      <EjesPlano p={PB} xs={[0, 20, 40, 60, 80, 100]} ys={[100, 200, 300]} xName="% de estaño" yName="°C" size={18} />
      <Linea p={PB} pts={[[0, 327], [30, 262], [62, 183], [100, 232]]} color={TPAL.warn} />
      <Linea p={PB} pts={[[0, 327], [10, 262], [19, 183], [97, 183], [100, 232]]} color={TPAL.blueprint} />
      <Linea p={PB} pts={[[19, 183], [12, 110], [3, 20]]} color={TPAL.blueprint} width={2.4} />
      <T x={330} y={74} size={21} color={TPAL.warn}>líquido</T>
      <T x={300} y={190} size={20} color={TPAL.blueprint}>dos sólidos</T>
      <P d={`M${x},${PB.y} V${y}`} s={TPAL.accent} dash="6 5" />
      <circle cx={x} cy={y} r={6} fill={TPAL.accent} />
      <T x={en(PB, 19, 0)[0] + 2} y={y - 12} size={18} bold color={TPAL.blueprint}>19</T>
      <T x={en(PB, 62, 0)[0] + 4} y={y - 14} size={18} bold color={TPAL.warn}>62</T>
    </Dibujo>
  );
}

/** Micrografía esquemática: granos de ferrita claros y de perlita rayados (algo menos de la mitad). */
function Acero() {
  const perlita = [0, 2, 5, 7, 9];
  return (
    <Dibujo id="ale-ac" label="Granos de un acero: algo más de la mitad son ferrita y el resto, perlita" h={230}>
      {Array.from({ length: 11 }, (_, k) => {
        const row = k < 4 ? 0 : k < 7 ? 1 : 2;
        const col = row === 0 ? k : row === 1 ? k - 4 : k - 7;
        const cx = 100 + col * 78 + (row === 1 ? 39 : 0);
        const cy = 60 + row * 58;
        const lam = perlita.includes(k);
        return (
          <g key={k}>
            <path d={`M${cx},${cy - 38} L${cx + 39},${cy - 19} V${cy + 19} L${cx},${cy + 38} L${cx - 39},${cy + 19} V${cy - 19} Z`} fill={lam ? TPAL.steelMid : "#ffffff"} stroke={TPAL.steelStroke} strokeWidth={2.4} strokeLinejoin="round" />
            {lam && <P d={[-16, -6, 4, 14].map((d) => `M${cx - 26},${cy + d + 6} L${cx + 26},${cy + d - 6}`).join(" ")} s={TPAL.steelStroke} w={2} />}
          </g>
        );
      })}
      <T x={420} y={90} size={20}>claro:</T>
      <T x={420} y={112} size={20} bold>ferrita</T>
      <T x={420} y={148} size={20}>rayado:</T>
      <T x={420} y={170} size={20} bold>perlita</T>
    </Dibujo>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [null, null, null, null, null, CobreNiquel, PlomoEstano, null, Acero, null];

export default function AleacionesEjercicios() {
  return <ExerciseNotebook id="t2b-aleaciones" title="Aleaciones. Diagramas de equilibrio" level="Tecnología Industrial II; 2.º Bachillerato" exercises={EXERCISES} figures={FIGURES} />;
}

export { EXERCISES as ALEACIONES_T2B_EJERCICIOS };
