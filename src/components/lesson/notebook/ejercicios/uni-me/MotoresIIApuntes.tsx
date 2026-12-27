import type { ExerciseFigure, ExerciseSpec } from "../ExerciseSheet";
import { cadena } from "./generadores-apuntes-figuras";
import { curva } from "./motores-apuntes-figuras";

/**
 * Problemas de Motores II de los apuntes de la asignatura (`Apuntes/Máquinas eléctricas/Segundo parcial/E/Propuestos E.pdf`,
 * E.1 a E.8) y el de clase E.4, que está en `Segundo parcial/D/Clase D.pdf`. El enunciado es el de los apuntes y la
 * resolución sigue su mismo camino, con la ecuación en símbolos antes de los números; las erratas se corrigen y se avisan
 * en una nota. Los apartados que los apuntes dejan en gris ya se resolvieron en el tema 3 y aquí se repasan en pocos pasos.
 * Van ordenados por tipo de problema (`kind`).
 */

const r = String.raw;
const VARIADOR = "Variador U/f con flujo nominal";
const CONEXION = "Cambio de conexión y carga de par cuadrático";
const SINCRONO = "Motor síncrono en la red";
const PU = r`\ \text{pu}`;
const NM = r`\ \text{N}\cdot\text{m}`;

export const APUNTES_EXERCISES: ExerciseSpec[] = [
  // ── Variador U/f ──────────────────────────────────────────────────────
  {
    title: "Velocidad nominal y nuevo punto con flujo nominal",
    level: "medio",
    lesson: 1,
    source: "Problemas propuestos; E.2",
    kind: VARIADOR,
    datos: true,
    statement: (
      <>
        <p>
          Un motor trifásico de jaula de ardilla hexapolar tiene las siguientes características nominales: 400 V, 50 Hz, 45 kW, η = 94,2 %, cos φ =
          0,86. Se admite que, en cualquier punto de funcionamiento, las pérdidas eléctricas rotóricas y estatóricas son iguales y que las
          rotacionales son despreciables. Considérese recta la característica mecánica del motor en la zona de funcionamiento.
        </p>
        <p>a) ¿A qué velocidad girará en condiciones nominales?</p>
        <p>
          b) ¿A qué frecuencia y tensión habrá de alimentarse el motor para que funcione con el flujo nominal y arrastre a 785 rpm una carga que
          presenta un par resistente igual a 220 Nm? ¿Cuánto valdrá la corriente, aproximadamente, en esas condiciones?
        </p>
      </>
    ),
    steps: [
      {
        part: "a) Velocidad nominal",
        tex: r`P_1 = \frac{P_u}{\eta} = \frac{45}{0{,}942} \approx 47{,}77\ \text{kW},\quad P_{cu1} = P_{cu2} = \frac{P_1 - P_u}{2} \approx 1{,}385\ \text{kW}`,
        say: "Las pérdidas son la diferencia entre lo que entra y lo que sale, repartidas a medias entre estátor y rotor.",
      },
      {
        tex: r`P_{cu2} = P_{mi}\,\frac{n_2}{n},\ P_{mi} = P_u = 45\ \text{kW}:\quad 1{,}385 = 45\cdot\frac{1\,000 - n}{n} \;\Rightarrow\; n \approx 970\ \text{rpm}`,
        say: "Sin pérdidas rotacionales la potencia mecánica interna es la útil; con seis polos el sincronismo está en 1 000 rpm.",
        note: "Los apuntes escriben P_mi = 47,77 kW, que es la absorbida; con ese valor saldría 972 rpm. Es este apartado el que se resolvió como propuesto C.1 del tema 3.",
        fig: { from: 0 },
      },
      {
        part: "b) Frecuencia, tensión y corriente",
        tex: r`M_n = \frac{P_u}{\Omega_n} = \frac{45\,000}{970\cdot 2\pi/60} \approx 443${NM}`,
        say: "Calculamos el par nominal.",
      },
      {
        tex: r`M = k\,n_2:\quad \frac{443}{220} = \frac{30}{n_2'} \;\Rightarrow\; n_2' \approx 15\ \text{rpm}`,
        say: "Con flujo nominal las rectas son paralelas: el par solo depende de la diferencia con el sincronismo.",
      },
      {
        tex: r`n_1' = n' + n_2' = 785 + 15 = 800\ \text{rpm} \;\Rightarrow\; f = \frac{p\,n_1'}{60} = \frac{3\cdot 800}{60} = 40\ \text{Hz}`,
        say: "El nuevo sincronismo es la velocidad pedida más ese deslizamiento; de él sale la frecuencia.",
      },
      {
        tex: r`\frac{U}{f} = \frac{400}{50} = 8 \;\Rightarrow\; U = 8\cdot 40 = 320\ \text{V}`,
        say: "Para mantener el flujo, la tensión baja en la misma proporción que la frecuencia.",
        note: "En los apuntes la unidad de este resultado aparece como Hz; son voltios.",
      },
      {
        tex: r`I_n = \frac{45\,000/0{,}942}{\sqrt3\cdot 400\cdot 0{,}86} \approx 80\ \text{A},\quad I = k\,n_2 \;\Rightarrow\; I \approx 80\cdot\frac{15}{30} = 40\ \text{A}`,
        say: "Con flujo constante la corriente también es proporcional al deslizamiento en rpm.",
        fig: { from: 2 },
      },
    ],
    answer: "970 rpm; 40 Hz, 320 V y unos 40 A",
    answerTex: r`n_n \approx 970\ \text{rpm};\quad f = 40\ \text{Hz},\ U = 320\ \text{V},\ I \approx 40\ \text{A}`,
  },
  {
    title: "Menos tensión, mismas pérdidas y arranque con el doble de par",
    level: "medio",
    lesson: 1,
    source: "Problemas propuestos; E.4",
    kind: VARIADOR,
    datos: true,
    statement: (
      <>
        <p>
          Un motor de inducción con valores nominales de 4 kW, 400 V, 1470 rpm y factor de potencia igual a 0,85, mueve una carga de par resistente
          constante. Despréciense las pérdidas rotacionales y considérese recta la característica mecánica del motor para deslizamientos pequeños.
          Determínese:
        </p>
        <p>a) El par resistente de la carga si el motor gira en condiciones nominales.</p>
        <p>b) Si la tensión se reduce a 300 V y la frecuencia sigue siendo 50 Hz, ¿cuál será la nueva velocidad de giro?</p>
        <p>c) ¿A qué frecuencia habrá que alimentar el motor para que a 300 V tenga las mismas pérdidas en el rotor que alimentado a 400 V y 50 Hz?</p>
        <p>
          d) ¿A qué frecuencia habrá que alimentar el motor en el arranque para que suministre un par igual al doble del mínimo necesario, suponiendo
          que se mantiene el flujo constante?
        </p>
      </>
    ),
    steps: [
      {
        part: "a) Par de la carga",
        tex: r`M = \frac{P_n}{\Omega_n} = \frac{4\,000}{1\,470\cdot 2\pi/60} \approx 26${NM}`,
        say: "Sin pérdidas rotacionales, el par del motor es el de la carga.",
      },
      {
        part: "b) 300 V a 50 Hz",
        tex: r`M = k\,U^2\,n_2 = \text{cte} \;\Rightarrow\; n_2' = n_2\left(\frac{U}{U'}\right)^2 = 30\cdot\frac{400^2}{300^2} \approx 53{,}3\ \text{rpm}`,
        say: "Con la frecuencia fija el par va con el cuadrado de la tensión; para dar el mismo par tiene que deslizar más.",
      },
      {
        tex: r`n' = n_1 - n_2' = 1\,500 - 53{,}3 \approx 1\,446{,}7\ \text{rpm}`,
        say: "Restamos al sincronismo, que no cambia.",
        note: "Los apartados a) y b) son el propuesto C.4 del tema 3.",
        fig: { from: 0 },
      },
      {
        part: "c) Mismas pérdidas en el rotor",
        tex: r`P_{cu2} = M\,\frac{2\pi}{60}\,n_2:\quad M\ \text{igual} \;\Rightarrow\; n_2\ \text{igual a}\ 30\ \text{rpm}`,
        say: "Con el mismo par, las mismas pérdidas en el rotor piden el mismo deslizamiento en rpm, como a 400 V y 50 Hz.",
      },
      {
        tex: r`n_2\ \text{y}\ M\ \text{iguales} \;\Rightarrow\; \frac{U}{f} = \frac{400}{50} = 8 \;\Rightarrow\; f = \frac{300}{8} = 37{,}5\ \text{Hz}`,
        say: "Eso ocurre si el flujo es el nominal: la recta solo se desplaza. Mantenemos la relación entre tensión y frecuencia.",
      },
      {
        part: "d) Arranque con el doble de par",
        tex: r`M = k\,n_2:\quad 2M \;\Rightarrow\; n_2' = 2\cdot 30 = 60\ \text{rpm}`,
        say: "Con flujo constante, el doble de par pide el doble de deslizamiento en rpm.",
      },
      {
        tex: r`n = 0 \;\Rightarrow\; n_1' = n_2' = 60\ \text{rpm},\quad f = \frac{p\,n_1'}{60} = \frac{2\cdot 60}{60} = 2\ \text{Hz}`,
        say: "En el arranque el motor está parado: el sincronismo tiene que ser justo ese deslizamiento.",
        fig: { from: 5 },
      },
    ],
    answer: "26 N·m; 1 446,7 rpm; 37,5 Hz; 2 Hz",
    answerTex: r`M \approx 26${NM};\ n' \approx 1\,446{,}7\ \text{rpm};\ f = 37{,}5\ \text{Hz};\ f = 2\ \text{Hz}`,
  },
  {
    title: "Motor con variador que mueve un alternador",
    level: "reto",
    lesson: 5,
    source: "Problemas propuestos; E.1",
    kind: VARIADOR,
    datos: true,
    statement: (
      <>
        <p>
          Un alternador síncrono tetrapolar de 25 kVA, 690 V, con una reactancia síncrona igual a 1,3 pu, es accionado por un motor de inducción con
          un rendimiento que se puede suponer constante del 85 %, y valores nominales de 30 kW, 440 V, 60 Hz, 1740 rpm, alimentado por un convertidor
          electrónico que le hace funcionar, en todo momento, con flujo nominal. Se desprecian las pérdidas rotacionales del motor y todas las del
          alternador.
        </p>
        <p>
          a) ¿Cuáles deberán ser la frecuencia y la tensión de alimentación del motor para que el alternador entregue 20 kVA, a 55 Hz, a una carga de
          factor de potencia 0,71 inductivo?
        </p>
        <p>
          b) Si se modifica la excitación del alternador un 20 % para ceder más potencia reactiva a la carga, ¿cuáles deberán ser la tensión y
          frecuencia de alimentación del motor, si se desea que el consumo de potencias activa y reactiva del motor sean iguales que las consumidas en
          el apartado anterior?
        </p>
      </>
    ),
    steps: [
      {
        part: "a) Frecuencia y tensión del motor",
        tex: r`n = \frac{60f}{p} = \frac{60\cdot 55}{2} = 1\,650\ \text{rpm}`,
        say: "El alternador tetrapolar tiene que girar a la velocidad de sincronismo de 55 Hz, y el motor va en el mismo eje.",
      },
      {
        tex: r`P = S\cos\varphi = 20\cdot 0{,}71 = 14{,}2\ \text{kW}`,
        say: "Sin pérdidas en el alternador, la activa que entrega es la que le da el motor en el eje.",
      },
      {
        tex: r`M_n = \frac{30\,000}{1\,740\cdot 2\pi/60} \approx 164{,}6${NM},\quad M = \frac{14\,200}{1\,650\cdot 2\pi/60} \approx 82{,}2${NM}`,
        say: "Calculamos el par nominal del motor y el que le pide el alternador.",
        note: "El rendimiento del 85 % no interviene: solo diría cuánto toma el motor de la red.",
      },
      {
        tex: r`M = k\,n_2:\quad \frac{164{,}6}{82{,}2} = \frac{1\,800 - 1\,740}{n_2'} \;\Rightarrow\; n_2' \approx 30\ \text{rpm}`,
        say: "Con flujo nominal las rectas son paralelas: el deslizamiento en rpm va con el par.",
      },
      {
        tex: r`n_1' = 1\,650 + 30 = 1\,680\ \text{rpm} \;\Rightarrow\; f = \frac{2\cdot 1\,680}{60} = 56\ \text{Hz}`,
        say: "Sumamos el deslizamiento a la velocidad del eje y sacamos la frecuencia del motor, también tetrapolar.",
      },
      {
        tex: r`\frac{U}{f} = \frac{440}{60} \approx 7{,}33 \;\Rightarrow\; U = 7{,}33\cdot 56 \approx 410{,}7\ \text{V}`,
        say: "Mantenemos la relación entre tensión y frecuencia para conservar el flujo.",
        fig: { from: 0 },
      },
      {
        part: "b) Más excitación en el alternador",
        tex: r`P_{motor},\ Q_{motor}\ \text{iguales} \;\Rightarrow\; \text{mismo punto}:\ f = 56\ \text{Hz},\ U \approx 410{,}7\ \text{V}`,
        say: "Si el motor consume la misma activa y la misma reactiva, está en el mismo punto de funcionamiento.",
      },
    ],
    answer: "56 Hz y 410,7 V en los dos casos",
    answerTex: r`f = 56\ \text{Hz},\quad U \approx 410{,}7\ \text{V}\ (\text{a y b})`,
  },

  // ── Conexión y par cuadrático ─────────────────────────────────────────
  {
    title: "Variador que mueve un generador conectado a la red",
    level: "reto",
    lesson: 5,
    source: "Problemas de repaso; 1",
    kind: VARIADOR,
    datos: true,
    statement: (
      <>
        <p>
          Un motor asíncrono de 55 kW, 400 V, cos φ = 0,84, 50 Hz, 1475 rpm, alimentado por un variador de frecuencia que garantiza flujo constante,
          acciona un generador síncrono. El generador, tetrapolar, de 70 kVA, 400 V, está conectado a una red de potencia infinita de 400 V, 50 Hz. Se
          desprecian todas las pérdidas menos las eléctricas rotóricas del motor asíncrono.
        </p>
        <p>a) ¿Cuánto valdrán el par y las pérdidas eléctricas rotóricas del motor asíncrono en condiciones nominales?</p>
        <p>b) Se desea que el generador entregue a la red 44,75 kW. ¿Cuánto valdrá la corriente consumida por el motor del variador? ¿Y la potencia?</p>
        <p>c) Si se alimenta a 50,5 Hz, ¿cuánto valdrá la potencia consumida por el motor? ¿Y el factor de potencia que presenta frente al variador?</p>
      </>
    ),
    steps: [
      {
        part: "a) Par y pérdidas del rotor nominales",
        tex: r`M_n = \frac{55\,000}{1\,475\cdot 2\pi/60} \approx 356${NM}`,
        say: "Dividimos la potencia nominal entre la velocidad angular.",
      },
      {
        tex: r`P_{cu2} = P_{mi}\,\frac{n_2}{n} = 55\cdot\frac{25}{1\,475} \approx 0{,}93\ \text{kW}`,
        say: "Sin rotacionales, la mecánica interna es la útil.",
      },
      {
        tex: r`I_n = \frac{55 + 0{,}93}{\sqrt3\cdot 400\cdot 0{,}84}\cdot 10^3 \approx 96{,}1\ \text{A}`,
        say: "Sin otras pérdidas, la absorbida es la útil más las del rotor: con ella sacamos la corriente nominal.",
        fig: { from: 0 },
      },
      {
        part: "b) Generador entregando 44,75 kW",
        tex: r`n = 1\,500\ \text{rpm}:\quad M = \frac{44\,750}{1\,500\cdot 2\pi/60} \approx 284{,}9${NM} \approx 0{,}8\,M_n`,
        say: "El generador tetrapolar en una red de 50 Hz gira a 1 500 rpm, y sin pérdidas da toda la potencia del eje.",
      },
      {
        tex: r`I = k\,n_2,\ M = k'\,n_2 \;\Rightarrow\; I = 0{,}8\cdot 96{,}1 \approx 76{,}9\ \text{A},\quad n_2 = 0{,}8\cdot 25 = 20\ \text{rpm}`,
        say: "Con flujo constante, corriente y par van con el deslizamiento en rpm.",
        note: "Los apuntes toman 94,5 A como corriente nominal y dan 75,6 A.",
      },
      {
        tex: r`P_1 = P_u\left(1 + \frac{n_2}{n}\right) = 44{,}75\cdot\left(1 + \frac{20}{1\,500}\right) \approx 45{,}35\ \text{kW}`,
        say: "Sumamos las pérdidas del rotor.",
        fig: { from: 3 },
      },
      {
        part: "c) Variador a 50,5 Hz",
        tex: r`U = 400\cdot\frac{50{,}5}{50} = 404\ \text{V},\quad n_1 = 1\,515\ \text{rpm},\quad n = 1\,500 \;\Rightarrow\; n_2 = 15\ \text{rpm}`,
        say: "El eje sigue a 1 500 rpm, fijado por el generador; el sincronismo del motor sube a 1 515 rpm.",
      },
      {
        tex: r`M = 356\cdot\frac{15}{25} \approx 213{,}6${NM},\quad P_u = M\,\Omega \approx 33{,}55\ \text{kW},\quad P_1 = P_u\left(1 + \frac{15}{1\,500}\right) \approx 33{,}9\ \text{kW}`,
        say: "El par va con el deslizamiento; lo pasamos a potencia y sumamos las pérdidas del rotor.",
      },
      {
        tex: r`I = 96{,}1\cdot\frac{15}{25} \approx 57{,}7\ \text{A},\quad \cos\varphi = \frac{33\,900}{\sqrt3\cdot 404\cdot 57{,}7} \approx 0{,}84`,
        say: "Con la corriente y la nueva tensión sacamos el factor de potencia frente al variador.",
        fig: { from: 6 },
      },
    ],
    answer: "356 N·m y 0,93 kW; 76,9 A y 45,35 kW; 33,9 kW y 0,84",
    answerTex: r`M_n \approx 356${NM},\ P_{cu2} \approx 0{,}93\ \text{kW};\ I \approx 76{,}9\ \text{A},\ P_1 \approx 45{,}35\ \text{kW};\ P_1 \approx 33{,}9\ \text{kW},\ \cos\varphi \approx 0{,}84`,
  },
  {
    title: "Triángulo o estrella a 230 V con par cuadrático",
    level: "reto",
    lesson: 2,
    source: "Problemas propuestos; E.3",
    kind: CONEXION,
    datos: true,
    statement: (
      <p>
        En la placa de características de un motor trifásico de jaula de ardilla se lee: 400/230 V, 50/87 A, 50 Hz, 1450 rpm. Alimentado a 230 V,
        conectado en triángulo, el motor arrastra una carga de par cuadrático consumiendo 40 A. ¿A qué velocidad girará? Si se alimenta a 230 V, pero
        conectado en estrella, ¿a qué velocidad girará? Considérese recta la característica mecánica del motor en la zona de funcionamiento.
      </p>
    ),
    steps: [
      {
        tex: r`I = k\,n_2:\quad n_2' = n_2\,\frac{I'}{I_n} = 50\cdot\frac{40}{87} \approx 23\ \text{rpm} \;\Rightarrow\; n' \approx 1\,477\ \text{rpm}`,
        say: "En triángulo a 230 V está en su conexión nominal: la corriente da el deslizamiento.",
        note: "Este primer punto es el propuesto C.3 del tema 3.",
      },
      {
        tex: r`M = k\,U^2\,n_2\ (\text{motor}),\qquad M = k'\,n^2\ (\text{carga})`,
        say: "Al pasar a estrella con la misma red, cada devanado recibe raíz de tres veces menos tensión: cambia la recta del motor.",
      },
      {
        tex: r`\text{(1)}\ k\cdot 400^2\,(1\,500 - 1\,477) = k'\cdot 1\,477^2;\qquad \text{(2)}\ k\cdot 230^2\,(1\,500 - n') = k'\,n'^2`,
        say: "Igualamos par del motor y de la carga en los dos puntos; triángulo a 230 V equivale a estrella a 400 V.",
      },
      {
        tex: r`\frac{(2)}{(1)}:\quad 230^2\,(1\,500 - n')\cdot 1\,477^2 = 400^2\cdot 23\,n'^2 \;\Rightarrow\; n' \approx 1\,434{,}4\ \text{rpm}`,
        say: "Dividimos para quitar las constantes y nos quedamos con la raíz positiva.",
        fig: { from: 0 },
      },
    ],
    answer: "1 477 rpm en triángulo y unos 1 435 rpm en estrella",
    answerTex: r`n_\Delta \approx 1\,477\ \text{rpm},\quad n_Y \approx 1\,434{,}4\ \text{rpm}`,
  },
  {
    title: "Estrella a 414 V y 30 Hz con par cuadrático",
    level: "reto",
    lesson: 2,
    source: "Problemas propuestos; E.5",
    kind: CONEXION,
    datos: true,
    statement: (
      <>
        <p>
          Un motor trifásico de jaula de ardilla de 690/400 V, 50 Hz, 1440 rpm, tiene una corriente nominal para la conexión triángulo igual a 240 A.
          La carga que arrastra presenta un par resistente cuadrático (M<sub>r</sub> = kn<sup>2</sup>). Considérese recta la característica mecánica
          del motor en la zona de funcionamiento.
        </p>
        <p>a) Conectado en triángulo y alimentado a 400 V, 50 Hz, consume 180 A de la alimentación. ¿Cuánto valdrá, aproximadamente, la velocidad?</p>
        <p>b) Si se conecta en estrella y se alimenta a 690 V, 50 Hz, ¿cuánto valdrán la velocidad y la corriente consumida?</p>
        <p>c) Si se conecta en estrella y se alimenta a 414 V, 30 Hz, ¿cuánto valdrán la corriente consumida y la velocidad?</p>
      </>
    ),
    steps: [
      {
        part: "a) Triángulo a 400 V",
        tex: r`I = k\,n_2:\quad \frac{240}{180} = \frac{60}{n_2'} \;\Rightarrow\; n_2' = 45\ \text{rpm},\quad n' = 1\,500 - 45 = 1\,455\ \text{rpm}`,
        say: "En triángulo a 400 V está en su conexión nominal: la corriente da el deslizamiento.",
      },
      {
        part: "b) Estrella a 690 V",
        tex: r`690\ \text{V en estrella} \ \text{equivale a}\ 400\ \text{V en triángulo}:\quad n = 1\,455\ \text{rpm},\quad I_Y = \frac{180}{\sqrt3} \approx 103{,}9\ \text{A}`,
        say: "Cada devanado recibe la misma tensión: es el mismo punto, pero la corriente de línea en estrella es la de fase.",
        note: "Los apartados a) y b) son el propuesto C.5 del tema 3.",
      },
      {
        part: "c) Estrella a 414 V y 30 Hz",
        tex: r`\frac{690}{50} = \frac{414}{30} = 13{,}8 \;\Rightarrow\; \text{flujo nominal},\quad n_1' = \frac{60\cdot 30}{2} = 900\ \text{rpm}`,
        say: "La relación entre tensión y frecuencia se mantiene: la recta se desplaza paralela hasta el nuevo sincronismo.",
      },
      {
        tex: r`\text{(1)}\ k\cdot 1\,455^2 = k'\,(1\,500 - 1\,455);\qquad \text{(2)}\ k\,n'^2 = k'\,(900 - n')`,
        say: "Igualamos el par de la carga y el del motor, proporcional al deslizamiento en rpm, en los dos puntos.",
      },
      {
        tex: r`\frac{(2)}{(1)}:\quad n'^2 = 1\,455^2\,\frac{900 - n'}{45} \;\Rightarrow\; n' \approx 883{,}4\ \text{rpm}`,
        say: "Dividimos y nos quedamos con la raíz positiva.",
      },
      {
        tex: r`I = k\,n_2:\quad I' = 103{,}9\cdot\frac{900 - 883{,}4}{45} \approx 38{,}3\ \text{A}`,
        say: "La corriente es proporcional al nuevo deslizamiento; partimos del punto en estrella.",
        fig: { from: 2 },
      },
    ],
    answer: "1 455 rpm; 1 455 rpm y 103,9 A; 38,3 A y 883 rpm",
    answerTex: r`n = 1\,455;\ n = 1\,455,\ I \approx 103{,}9\ \text{A};\ I \approx 38{,}3\ \text{A},\ n \approx 883\ \text{rpm}`,
  },
  {
    title: "Mitad de par en triángulo a 50 Hz y en estrella a 29 Hz",
    level: "reto",
    lesson: 2,
    source: "Problemas propuestos; E.6",
    kind: CONEXION,
    datos: true,
    statement: (
      <>
        <p>
          En la placa de características de un motor trifásico de jaula puede leerse: 110 kW, 690/400 V, 1480 rpm, 112/194 A. Si las pérdidas
          rotacionales ascienden a 3 kW y se admite que las pérdidas eléctricas estatóricas y rotóricas son iguales, calcúlense los valores nominales
          del rendimiento y del factor de potencia. Considérese recta la característica mecánica del motor para deslizamientos pequeños.
        </p>
        <p>
          Si el motor acciona una carga de par constante tal que el motor desarrolla un par interno igual a la mitad del nominal, ¿cuánto valdrán la
          velocidad y la corriente si el motor se conecta en triángulo y se alimenta a 400 V, 50 Hz?
        </p>
        <p>¿Y si se conecta en estrella y se alimenta a 400 V, 29 Hz?</p>
      </>
    ),
    steps: [
      {
        part: "Rendimiento y factor de potencia nominales",
        tex: r`P_{mi} = P_u + P_{rot} = 113\ \text{kW},\quad P_{cu} = P_{mi}\,\frac{n_2}{n} = 113\cdot\frac{20}{1\,480} \approx 1{,}53\ \text{kW}`,
        say: "Sumamos las rotacionales para tener la mecánica interna y con ella las pérdidas del rotor, iguales a las del estátor.",
      },
      {
        tex: r`P_1 = 110 + 3 + 2\cdot 1{,}53 \approx 116{,}06\ \text{kW},\quad \eta = \frac{110}{116{,}06} \approx 94{,}8\,\%`,
        say: "Sumamos todas las pérdidas para la potencia absorbida.",
      },
      {
        tex: r`\cos\varphi = \frac{P_1}{\sqrt3\,U\,I} = \frac{116\,060}{\sqrt3\cdot 690\cdot 112} \approx 0{,}867`,
        say: "Usamos la tensión y la corriente de una misma conexión, la estrella.",
        note: "Este apartado es el propuesto C.6 del tema 3.",
      },
      {
        part: "Mitad de par en triángulo a 400 V y 50 Hz",
        tex: r`M = k\,n_2:\quad n_2' = \frac{20}{2} = 10\ \text{rpm} \;\Rightarrow\; n' = 1\,490\ \text{rpm},\quad I = k\,n_2 \;\Rightarrow\; I' = \frac{194}{2} = 97\ \text{A}`,
        say: "En su conexión nominal, la mitad de par es la mitad de deslizamiento y la mitad de corriente.",
      },
      {
        part: "Estrella a 400 V y 29 Hz",
        tex: r`U_{fase} = \frac{400}{\sqrt3} \approx 231\ \text{V},\quad \frac{231}{29} \approx \frac{400}{50} = 8 \;\Rightarrow\; \text{flujo nominal}`,
        say: "En estrella cada devanado recibe 231 voltios; a 29 hercios conserva la relación de su tensión nominal de triángulo.",
      },
      {
        tex: r`n_1' = \frac{60\cdot 29}{2} = 870\ \text{rpm},\quad n' = 870 - 10 = 860\ \text{rpm}`,
        say: "Con flujo nominal y el mismo par, el deslizamiento en rpm sigue siendo 10.",
      },
      {
        tex: r`I_{fase} = \frac{97}{\sqrt3} \approx 56\ \text{A} = I_{Y}`,
        say: "La corriente por devanado es la misma que en triángulo; en estrella la de línea es la de fase.",
        note: "En el dibujo de los apuntes la recta desplazada está rotulada 230 V; es la de 400 V en estrella a 29 Hz.",
        fig: { from: 3 },
      },
    ],
    answer: "94,8 % y 0,867; 1 490 rpm y 97 A; 860 rpm y 56 A",
    answerTex: r`\eta \approx 94{,}8\,\%,\ \cos\varphi \approx 0{,}867;\ 1\,490\ \text{rpm},\ 97\ \text{A};\ 860\ \text{rpm},\ 56\ \text{A}`,
  },

  // ── Motor síncrono ────────────────────────────────────────────────────
  {
    title: "Ángulo de par y reactiva de un motor síncrono",
    level: "medio",
    lesson: 3,
    source: "Problemas propuestos; E.7",
    kind: SINCRONO,
    datos: true,
    statement: (
      <>
        <p>
          Un motor síncrono de 20 MVA, 6,6 kV, con una reactancia síncrona igual a 1 pu, está conectado a una red de potencia infinita de 6,6 kV. Con
          E<sub>0</sub> = 1,5 pu, cede 16 MW a una carga, siendo, en ese punto, el rendimiento igual a 0,98. Se desprecian todas las pérdidas
          eléctricas. Determínense:
        </p>
        <p>a) La potencia activa absorbida por la máquina.</p>
        <p>b) El ángulo de par.</p>
        <p>c) La corriente consumida de la red.</p>
        <p>d) El factor de potencia de la máquina.</p>
        <p>e) La potencia reactiva absorbida de la red.</p>
      </>
    ),
    steps: [
      {
        part: "a) Potencia absorbida",
        tex: r`P_1 = \frac{P_u}{\eta} = \frac{16}{0{,}98} \approx 16{,}3\ \text{MW}`,
        say: "La carga recibe la útil; la red da la útil entre el rendimiento.",
      },
      {
        part: "b) Ángulo de par",
        tex: r`P = \frac{E_0\,U}{X_s}\sin\delta:\quad \frac{16{,}3}{20} = 0{,}816 = \frac{1{,}5\cdot 1}{1}\sin\delta \;\Rightarrow\; \delta \approx 33^\circ`,
        say: "Pasamos la potencia a por unidad y despejamos el ángulo entre E0 y la red.",
      },
      {
        part: "c) Corriente",
        tex: r`Q = \frac{E_0\,U\cos\delta - U^2}{X_s} = 1{,}5\cos 33^\circ - 1 \approx 0{,}26${PU}`,
        say: "Calculamos la reactiva que el motor da a la red: sale positiva porque está sobreexcitado.",
      },
      {
        tex: r`I = S = \sqrt{0{,}816^2 + 0{,}26^2} \approx 0{,}856${PU},\quad I_n = \frac{20\cdot 10^6}{\sqrt3\cdot 6\,600} \approx 1\,750\ \text{A} \;\Rightarrow\; I \approx 1{,}5\ \text{kA}`,
        say: "Con la red a 1 por unidad la corriente es la aparente; la pasamos a amperios.",
      },
      {
        part: "d) Factor de potencia",
        tex: r`\cos\varphi = \frac{P}{S} = \frac{0{,}816}{0{,}856} \approx 0{,}953\ \text{capacitivo}`,
        say: "Absorbe activa y da reactiva: visto desde la red se comporta como una carga capacitiva.",
      },
      {
        part: "e) Reactiva absorbida",
        tex: r`Q_{abs} = -0{,}26\cdot 20 \approx -5{,}17\ \text{Mvar}`,
        say: "La reactiva absorbida es la cedida con el signo cambiado.",
        fig: { from: 0 },
      },
    ],
    answer: "16,3 MW; 33 grados; 0,856 pu (1,5 kA); 0,953 capacitivo; −5,17 Mvar",
    answerTex: r`P_1 \approx 16{,}3\ \text{MW};\ \delta \approx 33^\circ;\ I \approx 1{,}5\ \text{kA};\ \cos\varphi \approx 0{,}953\ \text{cap.};\ Q \approx -5{,}17\ \text{Mvar}`,
  },
  {
    title: "Motor síncrono de 1200 kVA para corregir el factor de potencia",
    level: "reto",
    lesson: 4,
    source: "Problemas propuestos; E.8",
    kind: SINCRONO,
    datos: true,
    statement: (
      <>
        <p>
          Una instalación de 6 kV consume 4000 kW con un factor de potencia igual a 0,8 inductivo. Se va a instalar un motor que tiene que desarrollar
          una potencia de 800 kW. Para ello se utiliza un motor síncrono de 1200 kVA, 6 kV, con una reactancia síncrona igual a 1,1 pu, que, además,
          tiene que aumentar el factor de potencia global de la instalación hasta un valor de 0,9. ¿Qué corriente consumirá el motor y con qué factor
          de potencia funcionará?
        </p>
        <p>
          Si se disminuye la fuerza electromotriz del motor un 10 %, ¿cuánto valdrá la corriente consumida por el motor? ¿Y el nuevo factor de
          potencia de la instalación? Despréciense todas las pérdidas del motor síncrono.
        </p>
      </>
    ),
    steps: [
      {
        part: "Corriente y factor de potencia del motor",
        tex: r`P_T = 4\,000 + 800 = 4\,800\ \text{kW},\quad Q_T = P_T\tan(\arccos 0{,}9) \approx 2\,324{,}7\ \text{kvar}`,
        say: "Con el motor, la instalación entera tiene que quedar en 0,9: eso fija la reactiva total.",
      },
      {
        tex: r`Q_I = 4\,000\cdot\tan(\arccos 0{,}8) = 3\,000\ \text{kvar},\quad Q_M = Q_T - Q_I \approx -675{,}3\ \text{kvar}`,
        say: "La diferencia con la reactiva que ya consumía la instalación la tiene que dar el motor: le sale negativa.",
      },
      {
        tex: r`S_M = \sqrt{800^2 + 675{,}3^2} \approx 1\,046{,}9\ \text{kVA} = 0{,}872${PU} \;\Rightarrow\; I \approx 100{,}7\ \text{A},\quad \cos\varphi \approx 0{,}76\ \text{cap.}`,
        say: "Con la tensión a 1 por unidad, la corriente es la aparente; la pasamos a amperios con la base del motor.",
      },
      {
        tex: r`\underline{E}_0 = \underline{U} - jX_s\,\underline{I} = 1 - j\,1{,}1\cdot 0{,}872\angle 40{,}2^\circ \approx 1{,}78\angle{-24{,}4^\circ}${PU}`,
        say: "Como motor, la corriente entra: la caída en la síncrona se resta.",
        fig: { from: 0 },
      },
      {
        part: "Excitación un 10 % menor",
        tex: r`E_0' = 0{,}9\cdot 1{,}78 \approx 1{,}6${PU},\quad P = \frac{800}{1\,200} \approx 0{,}667 = \frac{1{,}6\cdot 1}{1{,}1}\sin\delta \;\Rightarrow\; \delta \approx 27{,}3^\circ`,
        say: "La potencia del motor no cambia: con la nueva excitación sale otro ángulo de par.",
      },
      {
        tex: r`\underline{I}' = \frac{\underline{U} - \underline{E}_0'}{jX_s} = \frac{1 - 1{,}6\angle{-27{,}3^\circ}}{j\,1{,}1} \approx 0{,}77\angle 29{,}9^\circ${PU} \approx 88{,}8\ \text{A}`,
        say: "Despejamos la corriente de la misma ecuación de la malla.",
        note: "La solución del libro da 0,796 pu y 91,9 A; los apuntes y esta cuenta dan 0,77 pu.",
      },
      {
        tex: r`Q_M' = -0{,}383\cdot 1\,200 \approx -460\ \text{kvar},\quad Q_T' = 3\,000 - 460 = 2\,540\ \text{kvar},\quad \cos\varphi_T' = \frac{4\,800}{\sqrt{4\,800^2 + 2\,540^2}} \approx 0{,}884`,
        say: "Con menos excitación el motor da menos reactiva y el factor de potencia de la instalación empeora.",
        note: "La instalación sigue consumiendo reactiva: es inductivo, aunque la solución del libro lo dé como capacitivo.",
        fig: { from: 4 },
      },
    ],
    answer: "100,7 A con 0,76 capacitivo; 88,8 A y 0,884 inductivo en la instalación",
    answerTex: r`I \approx 100{,}7\ \text{A},\ \cos\varphi \approx 0{,}76\ \text{cap.};\quad I' \approx 88{,}8\ \text{A},\ \cos\varphi_T' \approx 0{,}884\ \text{ind.}`,
  },
  {
    title: "Motor síncrono de 1250 kVA y más excitación",
    level: "reto",
    lesson: 4,
    source: "Problemas de clase; E.4",
    kind: SINCRONO,
    datos: true,
    statement: (
      <>
        <p>
          Se pretende mejorar el factor de potencia de una instalación industrial de 6,6 kV que consume 4000 kW con factor de potencia 0,86 inductivo.
          Para ello se utiliza un motor síncrono de 1250 kVA, 6,6 kV, con una reactancia síncrona, que se puede considerar constante, igual a 1,2 pu y
          resistencia de inducido despreciable. El motor debe desarrollar 775 kW y, a la vez, aumentar el factor de potencia de la instalación hasta
          0,94.
        </p>
        <p>a. ¿Con qué factor de potencia funcionará el motor y cuánto valdrá la corriente?</p>
        <p>
          b. Si se aumenta la E<sub>0</sub> un 10 %, ¿cuál será el nuevo factor de potencia con que funcionará el motor? ¿Y la corriente? ¿Y el nuevo
          factor de potencia de la instalación?
        </p>
      </>
    ),
    steps: [
      {
        part: "a) Factor de potencia y corriente del motor",
        tex: r`P_T = 4\,775\ \text{kW},\quad Q_I = 4\,000\tan(\arccos 0{,}86) \approx 2\,373{,}5,\quad Q_T = 4\,775\tan(\arccos 0{,}94) \approx 1\,733{,}1\ \text{kvar}`,
        say: "Calculamos la reactiva de la instalación sola y la que tiene que tener el conjunto con el motor.",
      },
      {
        tex: r`Q_M = Q_T - Q_I \approx -640{,}4\ \text{kvar},\quad S_M = \sqrt{775^2 + 640{,}4^2} \approx 1\,005{,}3\ \text{kVA} = 0{,}804${PU}`,
        say: "El motor tiene que dar la diferencia: con ella y su activa sacamos la aparente.",
        note: "La resolución manuscrita de esta hoja en los apuntes (415 V y 700 kVA de cortocircuito) es de otro problema; aquí se resuelve como el propuesto E.8.",
      },
      {
        tex: r`\cos\varphi = \frac{775}{1\,005{,}3} \approx 0{,}771\ \text{cap.},\quad I_n = \frac{1\,250\cdot 10^3}{\sqrt3\cdot 6\,600} \approx 109{,}3\ \text{A} \;\Rightarrow\; I \approx 87{,}9\ \text{A}`,
        say: "Da reactiva: es capacitivo. Pasamos la corriente a amperios.",
      },
      {
        tex: r`\underline{E}_0 = \underline{U} - jX_s\,\underline{I} = 1 - j\,1{,}2\cdot 0{,}804\angle 39{,}6^\circ \approx 1{,}78\angle{-24{,}7^\circ}${PU}`,
        say: "Calculamos la excitación de ese punto con la ecuación del motor.",
        fig: { from: 0 },
      },
      {
        part: "b) Excitación un 10 % mayor",
        tex: r`E_0' = 1{,}1\cdot 1{,}78 \approx 1{,}96${PU},\quad 0{,}62 = \frac{1{,}96\cdot 1}{1{,}2}\sin\delta \;\Rightarrow\; \delta \approx 22{,}4^\circ`,
        say: "La potencia no cambia, 775 entre 1 250: con más excitación el ángulo de par se cierra.",
      },
      {
        tex: r`\underline{I}' = \frac{1 - 1{,}96\angle{-22{,}4^\circ}}{j\,1{,}2} \approx 0{,}916\angle 47{,}4^\circ${PU} \approx 100{,}1\ \text{A},\quad \cos\varphi' \approx 0{,}677\ \text{cap.}`,
        say: "Despejamos la nueva corriente: crece porque ahora da más reactiva.",
      },
      {
        tex: r`Q_M' \approx -842\ \text{kvar},\quad Q_T' = 2\,373{,}5 - 842 \approx 1\,531\ \text{kvar},\quad \cos\varphi_T' = \frac{4\,775}{\sqrt{4\,775^2 + 1\,531^2}} \approx 0{,}952`,
        say: "Con más reactiva del motor, el factor de potencia de la instalación mejora un poco más.",
        fig: { from: 4 },
      },
    ],
    answer: "0,771 capacitivo y 87,9 A; 0,677 capacitivo, 100,1 A y 0,952 inductivo en la instalación",
    answerTex: r`\cos\varphi \approx 0{,}771\ \text{cap.},\ I \approx 87{,}9\ \text{A};\quad \cos\varphi' \approx 0{,}677,\ I' \approx 100{,}1\ \text{A},\ \cos\varphi_T' \approx 0{,}952`,
  },
];

const ask = (t: string, then: string, at: number) => ({ t, then, at });

export const APUNTES_FIGURES: (ExerciseFigure | null)[] = [
  curva({
    label: "Rectas del motor hexapolar a 50 Hz y a la nueva frecuencia",
    title: [{ t: "400 V; 50 Hz; 45 kW; 6 polos" }],
    extra: [ask("n_n = ?", "n_n ≈ 970 rpm", 2), ask("f; U = ?", "40 Hz; 320 V", 6), ask("I = ?", "I ≈ 40 A", 7)],
    carga: { tipo: "constante", m: 0.5 },
    rectas: [
      { x1: 420, d: 60, slots: [{ t: "400 V; 50 Hz" }], n1: [{ t: "1 000" }] },
      { x1: 300, d: 60, n1: [ask("n'_1 = ?", "800", 5)] },
    ],
    puntos: [
      { x: 360, m: 1, n: [{ t: "970" }], M: [{ t: "M_n" }] },
      { x: 270, m: 0.5, n: [{ t: "785" }], M: [{ t: "220 N·m" }] },
    ],
  }),
  curva({
    label: "Rectas del motor a 400 V, a 300 V y en el arranque",
    title: [{ t: "4 kW; 400 V; 1 470 rpm; par constante" }],
    extra: [ask("M = ?", "M ≈ 26 N·m", 1), ask("f con 300 V = ?", "f = 37,5 Hz", 5), ask("f arranque = ?", "f = 2 Hz", 7)],
    carga: { tipo: "constante", m: 0.5 },
    rectas: [
      { x1: 420, d: 60, slots: [{ t: "400 V; 50 Hz" }], n1: [{ t: "1 500" }] },
      { x1: 420, d: 107, slots: [{ t: "300 V; 50 Hz" }] },
    ],
    puntos: [
      { x: 390, m: 0.5, n: [{ t: "1 470" }], M: [{ t: "M" }] },
      { x: 366.5, m: 0.5, n: [ask("n' = ?", "n' ≈ 1 446,7", 3)] },
    ],
  }),
  curva({
    label: "Rectas del motor a 60 Hz y a la frecuencia del variador",
    title: [{ t: "Motor: 30 kW; 440 V; 60 Hz; 1 740 rpm" }, { t: "Alternador: 20 kVA; 55 Hz; cos φ = 0,71" }],
    extra: [ask("U = ?", "U ≈ 410,7 V", 6)],
    rectas: [
      { x1: 420, d: 60, slots: [{ t: "440 V; 60 Hz" }], n1: [{ t: "1 800" }] },
      { x1: 330, d: 60, slots: [ask("f = ?", "56 Hz", 5)], n1: [ask("n'_1 = ?", "1 680", 5)] },
    ],
    puntos: [
      { x: 360, m: 1, n: [{ t: "1 740" }], M: [{ t: "M_n" }] },
      { x: 300, m: 0.5, n: [ask("n = ?", "1 650", 1)], M: [ask("M = ?", "82,2 N·m", 3)] },
    ],
  }),
  curva({
    label: "Rectas del motor del variador a 50 Hz y a 50,5 Hz",
    title: [{ t: "Motor: 55 kW; 400 V; 1 475 r/min" }, ask("M_n; P_cu2 = ?", "356 N·m; 0,93 kW", 2)],
    extra: [{ t: "Generador a 1 500 r/min" }, ask("I; P_1 = ?", "76,9 A; 45,35 kW", 6)],
    rectas: [
      { x1: 380, d: 75, slots: [{ t: "50 Hz" }], n1: [{ t: "1 500" }] },
      { x1: 425, d: 75, n1: [ask("n_1 = ?", "1 515", 7)] },
    ],
    puntos: [
      { x: 305, m: 1, n: [{ t: "1 475" }], M: [{ t: "M_n" }] },
      { x: 380, m: 0.6, n: [{ t: "1 500" }], at: [ask("P_1; cos φ = ?", "33,9 kW; 0,84", 9)] },
    ],
  }),
  curva({
    label: "Recta del motor en triángulo y en estrella con par cuadrático",
    title: [{ t: "400/230 V; 50/87 A; 1 450 rpm" }],
    carga: { tipo: "cuadratica", x: 377, m: 0.46 },
    rectas: [
      { x1: 400, d: 50, slots: [{ t: "230 V en triángulo" }], n1: [{ t: "1 500" }] },
      { x1: 400, d: 150, slots: [{ t: "230 V en estrella" }] },
    ],
    puntos: [
      { x: 377, m: 0.46, n: [ask("n' = ?", "1 477", 1)], M: [{ t: "40 A" }] },
      { x: 344.5, m: 0.37, n: [ask("n'' = ?", "1 434,4", 4)] },
    ],
  }),
  curva({
    label: "Rectas del motor a 50 Hz y a 30 Hz con par cuadrático",
    title: [{ t: "690/400 V; 1 440 rpm; 240 A en triángulo" }],
    carga: { tipo: "cuadratica", x: 400, m: 0.75 },
    rectas: [
      { x1: 430, d: 40, slots: [{ t: "50 Hz" }], n1: [{ t: "1 500" }] },
      { x1: 250, d: 40, slots: [{ t: "Y; 30 Hz" }], n1: [ask("n'_1 = ?", "900", 3)] },
    ],
    puntos: [
      { x: 400, m: 0.75, n: [ask("n = ?", "1 455", 1)], M: [{ t: "180 A" }] },
      { x: 241.7, m: 0.21, n: [ask("n' = ?", "883,4", 5)], at: [ask("I = ?", "I ≈ 38,3 A", 6)] },
    ],
  }),
  curva({
    label: "Rectas del motor en triángulo a 50 Hz y en estrella a 29 Hz",
    title: [{ t: "110 kW; 690/400 V; 1 480 rpm; 112/194 A" }, ask("η; cos φ = ?", "η ≈ 94,8 %; cos φ ≈ 0,867", 3)],
    carga: { tipo: "constante", m: 0.5 },
    rectas: [
      { x1: 430, d: 60, slots: [{ t: "Δ; 50 Hz" }], n1: [{ t: "1 500" }] },
      { x1: 260, d: 60, slots: [{ t: "Y; 29 Hz" }], n1: [ask("n'_1 = ?", "870", 6)] },
    ],
    puntos: [
      { x: 400, m: 0.5, n: [ask("n' = ?", "1 490", 4)], M: [{ t: "M_n/2" }], at: [ask("I = ?", "I = 97 A", 4)] },
      { x: 230, m: 0.5, n: [ask("n'' = ?", "860", 6)], at: [ask("I_Y = ?", "I_Y ≈ 56 A", 7)] },
    ],
  }),
  cadena({
    label: "Motor síncrono de 20 MVA en una red de potencia infinita",
    title: [{ t: "20 MVA; 6,6 kV; cede 16 MW con rendimiento 0,98" }],
    source: "Motor",
    e0: [{ t: "E_0 = 1,5 p.u." }, ask("δ = ?", "δ ≈ 33°", 2)],
    tramos: [{ slots: [{ t: "X_s = 1 p.u." }] }],
    nodes: [[{ t: "U = 1 p.u." }]],
    current: [ask("I = ?", "I ≈ 1,5 kA", 4), ask("cos φ; Q = ?", "0,953 cap.; −5,17 Mvar", 6)],
  }),
  cadena({
    label: "Motor síncrono de 1200 kVA junto a la instalación",
    title: [{ t: "Instalación: 4 000 kW con 0,8 ind.; motor de 800 kW" }],
    source: "Motor",
    e0: [ask("E_0 = ?", "E_0 ≈ 1,78 p.u.", 4), ask("E_0' = 0,9 E_0", "E_0' ≈ 1,6 p.u.", 5)],
    tramos: [{ slots: [{ t: "X_s = 1,1 p.u." }] }],
    nodes: [[{ t: "U = 6 kV" }, ask("cos φ_T = ?", "0,9 y 0,884", 7)]],
    current: [ask("I = ?", "100,7 A; 0,76 cap.", 3), ask("I' = ?", "I' ≈ 88,8 A", 6)],
  }),
  cadena({
    label: "Motor síncrono de 1250 kVA junto a la instalación",
    title: [{ t: "Instalación: 4 000 kW con 0,86 ind.; motor de 775 kW" }],
    source: "Motor",
    e0: [ask("E_0 = ?", "E_0 ≈ 1,78 p.u.", 4), ask("E_0' = 1,1 E_0", "E_0' ≈ 1,96 p.u.", 5)],
    tramos: [{ slots: [{ t: "X_s = 1,2 p.u." }] }],
    nodes: [[{ t: "U = 6,6 kV" }, ask("cos φ_T = ?", "0,94 y 0,952", 7)]],
    current: [ask("I = ?", "87,9 A; 0,771 cap.", 3), ask("I' = ?", "100,1 A; 0,677 cap.", 6)],
  }),
];
