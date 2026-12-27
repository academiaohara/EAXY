import type { ExerciseFigure, ExerciseSpec } from "../ExerciseSheet";
import { cadena } from "./generadores-apuntes-figuras";

/**
 * Problemas de Generadores I de los apuntes de la asignatura (`Apuntes/Máquinas eléctricas/Primer parcial/B`): los de
 * clase B.1 a B.3 y los propuestos B.1 a B.5. El enunciado es el de los apuntes y la resolución sigue su mismo camino,
 * con la ecuación en símbolos antes de los números; las erratas de la resolución se corrigen y se avisan en una nota.
 * Van ordenados por tipo de problema (`kind`).
 */

const r = String.raw;
const DIRECTO = "Generador conectado directamente a la red";
const CADENA = "Generador unido a la red por transformador o línea";

export const APUNTES_EXERCISES: ExerciseSpec[] = [
  {
    title: "Fuerza electromotriz y corriente en fase",
    level: "medio",
    lesson: 2,
    source: "Problemas propuestos; B.2",
    kind: DIRECTO,
    datos: true,
    statement: (
      <>
        <p>
          Un alternador síncrono trifásico con X<sub>s</sub> = 3 Ω/fase, acoplado a una red de potencia infinita, entrega 1000 A con cos φ = 1 cuando
          se le aplican 18 MW en el eje. Se desprecian todas las pérdidas.
        </p>
        <p>a) ¿Cuál será el valor de la fuerza electromotriz, E<sub>0</sub>, y del ángulo de par o de potencia, δ?</p>
        <p>
          b) Manteniendo constante la potencia en el eje, se varía la excitación hasta que la E<sub>0</sub> y la I están en fase. ¿Cuánto valdrá la
          nueva corriente y la potencia reactiva generada o consumida por el alternador?
        </p>
      </>
    ),
    steps: [
      {
        part: "a) Fuerza electromotriz y ángulo de potencia",
        tex: r`P_{fase} = \frac{P}{3} = 6\ \text{MW} = U\,I\cos\varphi \;\Rightarrow\; U = \frac{6\cdot 10^6}{1\,000\cdot 1} = 6\ \text{kV}`,
        say: "Trabajamos por fase: dividimos la potencia entre tres y despejamos la tensión de fase de la red.",
      },
      {
        tex: r`\underline{E}_0 = \underline{U} + jX_s\,\underline{I} = 6\,000 + j\,3\cdot 1\,000 = 6\,000 + j\,3\,000\ \text{V}`,
        say: "Con factor de potencia 1 la corriente va en fase con la tensión; sumamos la caída en la reactancia, a noventa grados.",
      },
      {
        tex: r`E_0 = \sqrt{6\,000^2 + 3\,000^2} \approx 6{,}7\ \text{kV},\quad \delta = \arctan\frac{3\,000}{6\,000} \approx 26{,}6^\circ`,
        say: "Calculamos el módulo y el ángulo de la fuerza electromotriz.",
        fig: { from: 0 },
      },
      {
        part: "b) E0 y la corriente en fase",
        tex: r`P = \text{cte} \;\Rightarrow\; I\cos\varphi = 1\,000\ \text{A},\quad E_0\sin\delta = X_s\,I\cos\varphi = 3\,000\ \text{V}`,
        say: "La potencia del eje no cambia: se mantienen la parte activa de la corriente y la altura de E0.",
      },
      {
        tex: r`E_0\angle\varphi = U + jX_s\,I\angle\varphi:\quad E_0\cos\varphi = U - X_s\,I\sin\varphi,\quad E_0\sin\varphi = X_s\,I\cos\varphi`,
        say: "Si E0 y la corriente están en fase, el ángulo de E0 es el de la corriente; separamos la ecuación en sus dos partes.",
        note: "Para que cuadre, la corriente tiene que ir adelantada respecto a la tensión de la red.",
      },
      {
        tex: r`\frac{3\,000}{\tan\varphi} = 6\,000 - 3\,000\tan\varphi \;\Rightarrow\; \tan^2\varphi - 2\tan\varphi + 1 = 0 \;\Rightarrow\; \varphi = 45^\circ`,
        say: "Dividimos las dos ecuaciones y queda una de segundo grado en la tangente.",
      },
      {
        tex: r`I = \frac{I\cos\varphi}{\cos\varphi} = \frac{1\,000}{\cos 45^\circ} \approx 1\,414\ \text{A}`,
        say: "Con el ángulo, despejamos la nueva corriente.",
      },
      {
        tex: r`Q = 3\,U\,I\sin\varphi = 3\cdot 6\,000\cdot 1\,414\cdot\sin 45^\circ \approx 18\ \text{Mvar}\ \text{(consumidos)}`,
        say: "Con la corriente adelantada, la máquina absorbe reactiva de la red.",
        note: "En los apuntes se escribe cos 45 en lugar de sen 45; como valen lo mismo, el resultado no cambia.",
        fig: { from: 3 },
      },
    ],
    answer: "6,7 kV y 26,6 grados; 1 414 A y 18 Mvar consumidos",
    answerTex: r`E_0 \approx 6{,}7\ \text{kV},\ \delta \approx 26{,}6^\circ;\quad I \approx 1\,414\ \text{A},\ Q \approx 18\ \text{Mvar (consumidos)}`,
  },
  {
    title: "Excitación para ceder, absorber o funcionar como motor",
    level: "reto",
    lesson: 3,
    source: "Problemas de clase; B.3",
    kind: DIRECTO,
    datos: true,
    statement: (
      <>
        <p>
          Una máquina síncrona trifásica de 6600 V funciona como generador con una excitación que produce una tensión en vacío igual a 4500√3 V. Su
          reactancia síncrona es igual a 6,6 Ω. El motor primario se regula de forma que el generador entrega 2500 kW (se supone un rendimiento 100 %).
        </p>
        <p>a) Calcule el flujo de potencia reactiva.</p>
        <p>b) ¿Cuál habrá de ser la excitación si el generador absorbe 0,78 Mvar, sin variar la potencia del motor primario?</p>
        <p>c) ¿Cuál habrá de ser la excitación si queremos que la máquina funcione como motor, accionando una carga de 2500 kW y cediendo 780 kvar?</p>
      </>
    ),
    steps: [
      {
        part: "a) Flujo de potencia reactiva",
        tex: r`U = \frac{6\,600}{\sqrt3} \approx 3\,810{,}5\ \text{V},\quad E_0 = \frac{4\,500\sqrt3}{\sqrt3} = 4\,500\ \text{V}`,
        say: "Pasamos a valores de fase: las dos tensiones del enunciado son de línea.",
      },
      {
        tex: r`P = 3\,\frac{E_0\,U}{X_s}\sin\delta:\quad 2\,500\cdot 10^3 = 3\cdot\frac{4\,500\cdot 3\,810{,}5}{6{,}6}\sin\delta \;\Rightarrow\; \delta \approx 18{,}71^\circ`,
        say: "Con la potencia del motor primario despejamos el ángulo de potencia.",
      },
      {
        tex: r`Q = 3\,\frac{E_0\,U\cos\delta - U^2}{X_s} = 3\,U\,\frac{E_0\cos\delta - U}{X_s} = 3\cdot 3\,810{,}5\cdot\frac{4\,262{,}2 - 3\,810{,}5}{6{,}6} \approx 782{,}4\ \text{kvar}`,
        say: "Sale positiva: el generador cede reactiva a la red.",
        fig: { from: 0 },
      },
      {
        part: "b) Excitación para absorber 0,78 Mvar",
        tex: r`S = \sqrt{P^2 + Q^2} = \sqrt{2\,500^2 + 780^2} \approx 2\,618{,}9\ \text{kVA},\quad I = \frac{S}{\sqrt3\,U_L} \approx 229{,}1\ \text{A}`,
        say: "Calculamos la aparente y la corriente con la potencia activa de antes y la nueva reactiva.",
      },
      {
        tex: r`\varphi = \arccos\frac{2\,500}{2\,618{,}9} \approx 17{,}3^\circ \;\Rightarrow\; \underline{I} = 229{,}1\angle 17{,}3^\circ\ \text{A}`,
        say: "Como absorbe reactiva, ponemos la corriente adelantada respecto a la tensión.",
      },
      {
        tex: r`\underline{E}_0 = \underline{U} + jX_s\,\underline{I} = 3\,810{,}5 + j\,6{,}6\cdot 229{,}1\angle 17{,}3^\circ \approx 3\,657\angle 23{,}2^\circ\ \text{V}`,
        say: "Sumamos la caída en la reactancia síncrona.",
        note: "De línea son unos 6 335 V: para absorber reactiva hay que bajar la excitación.",
      },
      {
        part: "c) Excitación como motor",
        tex: r`P = -2\,500\ \text{kW},\quad Q = 780\ \text{kvar}`,
        say: "Como motor la potencia activa entra en la máquina: con el criterio de generador sale negativa; ceder reactiva sigue siendo positiva.",
      },
      {
        tex: r`E_0\sin\delta = \frac{P\,X_s}{3\,U} = \frac{-2\,500\cdot 10^3\cdot 6{,}6}{3\cdot 3\,810{,}5} \approx -1\,443{,}4\ \text{V}`,
        say: "Despejamos la parte de E0 que fija la potencia activa.",
      },
      {
        tex: r`E_0\cos\delta = \frac{Q\,X_s/3 + U^2}{U} = \frac{780\cdot 10^3\cdot 6{,}6/3 + 3\,810{,}5^2}{3\,810{,}5} \approx 4\,260{,}8\ \text{V}`,
        say: "Y de la reactiva despejamos la otra parte.",
      },
      {
        tex: r`E_0 = \sqrt{1\,443{,}4^2 + 4\,260{,}8^2} \approx 4\,500\ \text{V},\quad \delta \approx -18{,}71^\circ`,
        say: "Juntamos las dos partes: sale la misma excitación del apartado a, con el ángulo cambiado de signo.",
        fig: { from: 6 },
      },
    ],
    answer: "Cede 782 kvar; E0 = 3 657 V de fase; E0 = 4 500 V de fase con el ángulo en −18,7 grados",
    answerTex: r`Q \approx 782\ \text{kvar};\quad E_0 \approx 3\,657\angle 23{,}2^\circ\ \text{V};\quad E_0 \approx 4\,500\ \text{V},\ \delta \approx -18{,}7^\circ`,
  },
  {
    title: "Bajar la excitación con la potencia fija",
    level: "medio",
    lesson: 3,
    source: "Problemas propuestos; B.3",
    kind: DIRECTO,
    datos: true,
    statement: (
      <>
        <p>
          Un generador síncrono trifásico de 400 MVA, 20 kV, con X<sub>s</sub> = 1,5 pu, está acoplado a una red de potencia infinita de 20 kV, a la que
          cede 240 MW y 180 Mvar. Se desprecian todas las pérdidas.
        </p>
        <p>a) Calcúlese la corriente y el factor de potencia en el punto de funcionamiento definido.</p>
        <p>b) Manteniendo constante la potencia en el eje, se disminuye la excitación, E<sub>0</sub>, un 50 %. Calcúlense los nuevos valores de la potencia reactiva, de la corriente y del factor de potencia.</p>
        <p>c) Si sigue invariable la potencia en el eje, ¿hasta qué valor teórico se puede disminuir E<sub>0</sub> sin que la máquina se salga de sincronismo?</p>
      </>
    ),
    steps: [
      {
        part: "a) Corriente y factor de potencia",
        tex: r`P = \frac{240}{400} = 0{,}6\ \text{pu},\quad Q = \frac{180}{400} = 0{,}45\ \text{pu}`,
        say: "Pasamos las potencias a por unidad con la potencia del generador.",
      },
      {
        tex: r`S = \sqrt{0{,}6^2 + 0{,}45^2} = 0{,}75 = U\,I \;\Rightarrow\; I = 0{,}75\ \text{pu},\quad I_n = \frac{S_n}{\sqrt3\,U_n} \approx 11\,547\ \text{A} \;\Rightarrow\; I \approx 8{,}66\ \text{kA}`,
        say: "Con la tensión a 1 por unidad, la corriente es la aparente; la pasamos a amperios.",
      },
      {
        tex: r`\cos\varphi = \frac{P}{S} = \frac{0{,}6}{0{,}75} = 0{,}8\ \text{inductivo}`,
        say: "Cede reactiva, así que el factor de potencia es inductivo.",
        fig: { from: 0 },
      },
      {
        part: "b) Excitación a la mitad",
        tex: r`\underline{E}_0 = \underline{U} + jX_s\,\underline{I} = 1 + j\,1{,}5\cdot 0{,}75\angle{-36{,}9^\circ} \approx 1{,}9\angle 28{,}2^\circ\ \text{pu}`,
        say: "Calculamos la excitación de partida.",
      },
      {
        tex: r`E_0' = 0{,}5\,E_0 \approx 0{,}95;\quad E_0\sin\delta = \text{cte}:\ 1{,}9\sin 28{,}2^\circ = 0{,}95\sin\delta' \;\Rightarrow\; \delta' \approx 71{,}2^\circ`,
        say: "La potencia no cambia, así que se mantiene E0 por el seno del ángulo: al bajar E0, el ángulo crece.",
      },
      {
        tex: r`Q = \frac{E_0'\,U\cos\delta' - U^2}{X_s} = \frac{0{,}95\cos 71{,}2^\circ - 1}{1{,}5} \approx -0{,}46\ \text{pu} \approx -185\ \text{Mvar}`,
        say: "Calculamos la nueva reactiva: sale negativa, ahora la absorbe.",
      },
      {
        tex: r`S = \sqrt{0{,}6^2 + 0{,}46^2} \approx 0{,}757 = I \approx 8{,}75\ \text{kA},\quad \cos\varphi = \frac{0{,}6}{0{,}757} \approx 0{,}792\ \text{capacitivo}`,
        say: "Calculamos la corriente y el factor de potencia, que pasa a capacitivo.",
      },
      {
        part: "c) Excitación mínima",
        tex: r`\delta = 90^\circ:\quad P = \frac{E_0\,U}{X_s}\sin 90^\circ \;\Rightarrow\; E_0 = \frac{P\,X_s}{U} = 0{,}6\cdot 1{,}5 = 0{,}9\ \text{pu}`,
        say: "El límite está en el máximo de la curva de potencia, con el ángulo a noventa grados.",
      },
      {
        tex: r`E_0 = 0{,}9\cdot\frac{20}{\sqrt3} \approx 10{,}4\ \text{kV}`,
        say: "Lo pasamos a kilovoltios de fase, como en la solución de los apuntes.",
        fig: { from: 3 },
      },
    ],
    answer: "0,75 pu (8,66 kA) con 0,8 inductivo; −185 Mvar, 8,75 kA y 0,792 capacitivo; 0,9 pu (10,4 kV de fase)",
    answerTex: r`I = 0{,}75\ \text{pu};\ \cos\varphi = 0{,}8;\quad Q \approx -185\ \text{Mvar},\ I \approx 8{,}75\ \text{kA},\ \cos\varphi \approx 0{,}792;\quad E_0 = 0{,}9\ \text{pu}`,
  },
  {
    title: "¿Cuánto hay que subir la excitación?",
    level: "reto",
    lesson: 3,
    source: "Problemas propuestos; B.4",
    kind: DIRECTO,
    datos: true,
    statement: (
      <>
        <p>
          Un generador síncrono trifásico de 400 MVA, 20 kV, que tiene una reactancia síncrona X<sub>s</sub> = 1,2 pu, está acoplado a una red de
          potencia infinita de 20 kV, 50 Hz a la que cede 240 MW con una corriente igual al 75 % de la nominal. Sin variar la potencia de la turbina
          que lo acciona, se aumenta la excitación hasta que la potencia reactiva vale 132 Mvar. Se desprecian todas las pérdidas.
        </p>
        <p>a) ¿Es cedida o absorbida la potencia reactiva en el punto de partida?</p>
        <p>b) ¿Cuánto habrá aumentado la E<sub>0</sub> entre ambos puntos si el factor de potencia en el segundo caso es capacitivo? ¿Y si el factor de potencia en el segundo caso es inductivo?</p>
      </>
    ),
    steps: [
      {
        part: "a) Reactiva en el punto de partida",
        tex: r`P = \frac{240}{400} = 0{,}6\ \text{pu},\quad S = U\,I = 0{,}75\ \text{pu} \;\Rightarrow\; |Q| = \sqrt{S^2 - P^2} = 0{,}45\ \text{pu}`,
        say: "Con la corriente al 75 % calculamos la aparente y de ahí el tamaño de la reactiva.",
      },
      {
        tex: r`|Q'| = \frac{132}{400} = 0{,}33\ \text{pu},\quad P' = 0{,}6\ \text{pu}`,
        say: "Pasamos a por unidad la reactiva del segundo punto; la activa no cambia.",
      },
      {
        tex: r`E_0\ \text{sube} \;\Rightarrow\; Q\ \text{sube};\quad |Q|: 0{,}45 \to 0{,}33 \;\Rightarrow\; Q_1 = -0{,}45\ \text{pu}\ \text{(absorbida)}`,
        say: "Al subir la excitación la reactiva cedida crece; si su tamaño baja, es que partía de negativa: absorbía.",
        fig: { from: 0 },
      },
      {
        part: "b) Aumento de la excitación",
        tex: r`\cos\varphi = \frac{0{,}6}{0{,}75} = 0{,}8\ \text{(cap.)},\quad \underline{E}_0 = 1 + j\,1{,}2\cdot 0{,}75\angle 36{,}9^\circ \approx 0{,}854\angle 57{,}4^\circ\ \text{pu}`,
        say: "Calculamos la excitación de partida con la corriente adelantada.",
      },
      {
        tex: r`S' = \sqrt{0{,}6^2 + 0{,}33^2} \approx 0{,}685 = I',\quad \cos\varphi' = \frac{0{,}6}{0{,}685} \approx 0{,}876 \;\Rightarrow\; \varphi' \approx 28{,}8^\circ`,
        say: "Calculamos la corriente y el ángulo del segundo punto, que valen para los dos casos.",
      },
      {
        tex: r`\text{cap.}:\ \underline{E}_0' = 1 + j\,1{,}2\cdot 0{,}685\angle 28{,}8^\circ \approx 0{,}94\angle 50^\circ;\quad \frac{0{,}94 - 0{,}854}{0{,}854} \approx 10\,\%`,
        say: "Si sigue siendo capacitivo, la corriente va adelantada y la excitación sube poco.",
        note: "En los apuntes sale 10,07 % porque redondean 0,94 antes de dividir.",
      },
      {
        tex: r`\text{ind.}:\ \underline{E}_0'' = 1 + j\,1{,}2\cdot 0{,}685\angle{-28{,}8^\circ} \approx 1{,}571\angle 27{,}3^\circ;\quad \frac{1{,}571 - 0{,}854}{0{,}854} \approx 83{,}8\,\%`,
        say: "Si pasa a inductivo, la corriente va retrasada: hay que subir mucho más la excitación.",
        fig: { from: 3 },
      },
    ],
    answer: "Absorbida; un 10 % si sigue capacitivo y un 83,8 % si pasa a inductivo",
    answerTex: r`Q_1 = -0{,}45\ \text{pu (absorbida)};\quad \text{cap.}:\ 10\,\%;\quad \text{ind.}:\ 83{,}8\,\%`,
  },
  {
    title: "Menos excitación con el par fijo y menos potencia",
    level: "medio",
    lesson: 3,
    source: "Problemas propuestos; B.5",
    kind: DIRECTO,
    datos: true,
    statement: (
      <>
        <p>
          Un alternador síncrono trifásico de 12 MVA, 20 kV, con una reactancia síncrona igual a 1,2 pu, está conectado a una red de potencia infinita
          de 20 kV, 50 Hz. Despréciense todas las pérdidas del alternador.
        </p>
        <p>
          a) Con una determinada excitación, la máquina entrega a la red una corriente de 240 A con factor de potencia unitario. Manteniendo constante
          el par en el eje del alternador, se disminuye la excitación hasta que la corriente de carga vale 300 A. ¿Cuánto valdrán las potencias activa
          y reactiva cedidas por el alternador?
        </p>
        <p>
          b) Si a partir del primer punto (240 A) se disminuye la potencia un 20 % y la excitación se ajusta para que el factor de potencia sea 1,
          ¿cuál será la nueva corriente? ¿Y la nueva fuerza electromotriz?
        </p>
      </>
    ),
    steps: [
      {
        part: "a) Potencias con 300 A",
        tex: r`I_n = \frac{S_n}{\sqrt3\,U_n} = \frac{12\cdot 10^6}{\sqrt3\cdot 20\cdot 10^3} \approx 346{,}4\ \text{A};\quad I = \frac{240}{346{,}4} \approx 0{,}693,\quad I' = \frac{300}{346{,}4} \approx 0{,}866\ \text{pu}`,
        say: "Pasamos las dos corrientes a por unidad con la corriente nominal.",
      },
      {
        tex: r`P = U\,I\cos\varphi = 1\cdot 0{,}693\cdot 1 \approx 0{,}693\ \text{pu} \approx 8{,}3\ \text{MW}`,
        say: "En el primer punto el factor de potencia es 1: toda la corriente es activa.",
      },
      {
        tex: r`P' = P:\quad \cos\varphi' = \frac{P}{U\,I'} = \frac{0{,}693}{0{,}866} = 0{,}8`,
        say: "El par no cambia, así que la potencia activa es la misma con la nueva corriente.",
      },
      {
        tex: r`Q = -\sqrt{S'^2 - P^2} = -\sqrt{0{,}866^2 - 0{,}693^2} \approx -0{,}52\ \text{pu} \approx -6{,}2\ \text{Mvar}`,
        say: "Hemos bajado la excitación: la reactiva sale negativa, la absorbe.",
        fig: { from: 0 },
      },
      {
        part: "b) Corriente y fuerza electromotriz",
        tex: r`P'' = 0{,}8\,P \approx 0{,}554\ \text{pu},\quad \cos\varphi = 1 \;\Rightarrow\; I'' = 0{,}554\ \text{pu} \approx 192\ \text{A}`,
        say: "Con factor de potencia 1 la corriente en por unidad coincide con la potencia.",
      },
      {
        tex: r`\underline{E}_0 = \underline{U} + jX_s\,\underline{I} = 1 + j\,1{,}2\cdot 0{,}554 \approx 1{,}2\angle 33{,}6^\circ\ \text{pu} \;\Rightarrow\; E_0 \approx 1{,}2\cdot\frac{20}{\sqrt3} \approx 13{,}87\ \text{kV}`,
        say: "Sumamos la caída en la reactancia y lo pasamos a kilovoltios de fase.",
        fig: { from: 4 },
      },
    ],
    answer: "8,3 MW y −6,2 Mvar; 192 A; E0 = 1,2 pu (13,87 kV de fase)",
    answerTex: r`P \approx 8{,}3\ \text{MW},\ Q \approx -6{,}2\ \text{Mvar};\quad I \approx 192\ \text{A};\quad E_0 \approx 1{,}2\ \text{pu} \approx 13{,}87\ \text{kV}`,
  },
  {
    title: "Tensión y reactiva en bornes con una línea",
    level: "reto",
    lesson: 4,
    source: "Problemas de clase; B.1",
    kind: CADENA,
    datos: true,
    statement: (
      <>
        <p>
          Un generador síncrono trifásico de 20 MVA, 13,2 kV, tiene una reactancia síncrona, que se admite constante, igual a 1,8 pu. Está acoplado a
          una red de potencia infinita de 13,2 kV por medio de una línea de reactancia 0,2 pu.
        </p>
        <p>
          a) Con la excitación que proporcionaría en vacío la tensión nominal, se fija la potencia de la turbina que lo acciona en 8,66 MW. ¿Cuánto
          valdrán la tensión y la potencia reactiva en bornes del alternador?
        </p>
        <p>
          b) Se varían la excitación del alternador y la potencia de la turbina hasta que la corriente es la nominal y la tensión en bornes vale 1,1
          pu. ¿Cuáles serán los valores de las potencias activa y reactiva entregadas a la red y la reactiva en bornes del alternador?
        </p>
      </>
    ),
    steps: [
      {
        part: "a) Tensión y reactiva en bornes",
        tex: r`E_0 = 1,\ U = 1\ \text{pu},\quad P = \frac{8{,}66}{20} = 0{,}433\ \text{pu},\quad X_T = X_s + X_L = 1{,}8 + 0{,}2 = 2\ \text{pu}`,
        say: "La excitación de vacío nominal es E0 igual a 1; entre E0 y la red están las dos reactancias en serie.",
      },
      {
        tex: r`P = \frac{E_0\,U}{X_T}\sin\delta:\quad 0{,}433 = \frac{1\cdot 1}{2}\sin\delta \;\Rightarrow\; \delta = 60^\circ`,
        say: "Despejamos el ángulo entre E0 y la tensión de la red.",
      },
      {
        tex: r`Q = \frac{E_0\,U\cos\delta - U^2}{X_T} = \frac{\cos 60^\circ - 1}{2} = -0{,}25\ \text{pu}\ \text{(5 Mvar absorbidos)}`,
        say: "Calculamos la reactiva que llega a la red: sale negativa, la red se la da al generador.",
      },
      {
        tex: r`S = \sqrt{P^2 + Q^2} = 0{,}5 = U\,I \;\Rightarrow\; I = 0{,}5\ \text{pu},\quad \cos\varphi = \frac{0{,}433}{0{,}5} = 0{,}866 \;\Rightarrow\; \varphi = -30^\circ`,
        say: "Calculamos la corriente; como absorbe reactiva, va adelantada treinta grados.",
      },
      {
        tex: r`Q_b = Q + X_L\,I^2 = -0{,}25 + 0{,}2\cdot 0{,}5^2 = -0{,}2\ \text{pu}\ \text{(4 Mvar absorbidos)}`,
        say: "En bornes sumamos la reactiva que consume la línea.",
        note: "En los apuntes aparece −0,02 p.u.; la cuenta da −0,2, que es lo que corresponde a los 4 Mvar.",
      },
      {
        tex: r`\underline{U}_b = \underline{U} + jX_L\,\underline{I} = 1 + j\,0{,}2\cdot 0{,}5\angle 30^\circ \approx 0{,}954\angle 5{,}2^\circ\ \text{pu} \approx 12{,}6\ \text{kV}`,
        say: "La tensión en bornes es la de la red más la caída en la línea.",
        fig: { from: 0 },
      },
      {
        part: "b) Corriente nominal y 1,1 pu en bornes",
        tex: r`\underline{U}_b' = \underline{U} + jX_L\,\underline{I}' = 1 + 0{,}2\,I'\sin\varphi' + j\,0{,}2\,I'\cos\varphi',\quad I' = 1`,
        say: "Escribimos la tensión en bornes con la corriente nominal y un ángulo que no conocemos.",
      },
      {
        tex: r`1{,}1^2 = (1 + 0{,}2\sin\varphi')^2 + (0{,}2\cos\varphi')^2 \;\Rightarrow\; 1{,}21 = 1{,}04 + 0{,}4\sin\varphi' \;\Rightarrow\; \sin\varphi' = 0{,}425,\ \cos\varphi' \approx 0{,}905`,
        say: "Igualamos el módulo a 1,1 y despejamos el seno del ángulo.",
      },
      {
        tex: r`P = U\,I\cos\varphi' \approx 0{,}905\ \text{pu} \approx 18{,}1\ \text{MW},\quad Q = U\,I\sin\varphi' = 0{,}425\ \text{pu} = 8{,}5\ \text{Mvar}`,
        say: "Con la red a 1 por unidad calculamos las potencias que le llegan.",
        note: "En los apuntes se redondea el coseno a 0,9.",
      },
      {
        tex: r`Q_b = Q + X_L\,I^2 = 0{,}425 + 0{,}2\cdot 1^2 = 0{,}625\ \text{pu} = 12{,}5\ \text{Mvar}`,
        say: "En bornes sumamos otra vez la reactiva de la línea.",
        fig: { from: 6 },
      },
    ],
    answer: "12,6 kV y 4 Mvar absorbidos; 18,1 MW y 8,5 Mvar a la red y 12,5 Mvar en bornes",
    answerTex: r`U_b \approx 12{,}6\ \text{kV},\ Q_b = -4\ \text{Mvar};\quad P \approx 18{,}1\ \text{MW},\ Q = 8{,}5\ \text{Mvar},\ Q_b = 12{,}5\ \text{Mvar}`,
  },
  {
    title: "Transformador elevador y red con potencia de cortocircuito",
    level: "reto",
    lesson: 4,
    source: "Problemas de clase; B.2",
    kind: CADENA,
    datos: true,
    statement: (
      <p>
        Un generador síncrono de 300 MVA, 24 kV, bipolar, con una reactancia síncrona, que se supone constante, igual a 1,6 pu, se conecta, por medio
        de un transformador de su misma potencia nominal, 24/400 kV, z<sub>cc</sub> = 13 %, a una red de 400 kV y potencia de cortocircuito igual a
        30000 MVA. Se ajustan la potencia cedida por la turbina y la corriente de excitación de modo que el alternador cede 192 MW con una tensión en
        sus bornes de 25,7 kV. Calcúlense la corriente y el factor de potencia en bornes del alternador.
      </p>
    ),
    steps: [
      {
        tex: r`S_{cc} = \frac{U^2}{X_{eq}} \;\Rightarrow\; X_{eq} = \frac{S_b}{S_{cc}} = \frac{300}{30\,000} = 0{,}01\ \text{pu}`,
        say: "La red no es infinita: la representamos con una reactancia que sale de su potencia de cortocircuito.",
      },
      {
        tex: r`P = \frac{192}{300} = 0{,}64\ \text{pu} = U\,I\cos\varphi \;\Rightarrow\; I\cos\varphi = 0{,}64`,
        say: "Detrás de la reactancia de la red la tensión es 1 por unidad: la potencia nos da la parte activa de la corriente.",
      },
      {
        tex: r`U_b = \frac{25{,}7}{24} \approx 1{,}0708;\quad \underline{U}_b = \underline{U} + j\,(x_{cc} + X_{eq})\,\underline{I} = 1 + 0{,}14\,I\sin\varphi + j\,0{,}14\cdot 0{,}64`,
        say: "Entre los bornes del alternador y la red quedan el transformador y la red equivalente en serie.",
      },
      {
        tex: r`1{,}0708^2 = (1 + 0{,}14\,I\sin\varphi)^2 + (0{,}14\cdot 0{,}64)^2 \;\Rightarrow\; I\sin\varphi \approx 0{,}48\ \text{pu}`,
        say: "Igualamos el módulo a la tensión en bornes y despejamos la parte reactiva de la corriente.",
      },
      {
        tex: r`I = \sqrt{0{,}64^2 + 0{,}48^2} \approx 0{,}8\ \text{pu} \approx 0{,}8\cdot\frac{300\cdot 10^6}{\sqrt3\cdot 24\cdot 10^3} \approx 5{,}77\ \text{kA},\quad \cos\varphi = 0{,}8`,
        say: "Juntamos las dos partes de la corriente.",
        note: "Ese 0,8 es el factor de potencia en la red; el que se pide es en bornes del alternador.",
      },
      {
        tex: r`P_b = U_b\,I\cos\varphi_b:\quad 0{,}64 = 1{,}0708\cdot 0{,}8\cos\varphi_b \;\Rightarrow\; \cos\varphi_b \approx 0{,}747`,
        say: "No hay pérdidas: la misma potencia activa en bornes, con su tensión, da el factor de potencia allí.",
        fig: { from: 0 },
      },
    ],
    answer: "0,8 pu (unos 5,77 kA) y factor de potencia 0,747 en bornes",
    answerTex: r`I \approx 0{,}8\ \text{pu} \approx 5{,}77\ \text{kA};\quad \cos\varphi_b \approx 0{,}747`,
  },
  {
    title: "Factor de potencia en la red y tensión en bornes",
    level: "medio",
    lesson: 4,
    source: "Problemas propuestos; B.1",
    kind: CADENA,
    datos: true,
    statement: (
      <>
        <p>
          Un alternador síncrono de 60 MVA, 15 kV, con una reactancia síncrona igual a 1,2 pu, está conectado a una red de potencia infinita por medio
          de un transformador de 15/220 kV, cuya reactancia de cortocircuito, referida a la base del alternador, vale 0,14 pu. Se desprecian todas las
          pérdidas.
        </p>
        <p>
          a) Si el alternador funciona con corriente nominal cediendo 36 Mvar a la red de potencia infinita, ¿cuánto valdrán el factor de potencia en
          bornes de la red y la tensión en bornes del alternador?
        </p>
        <p>
          b) Sin actuar sobre la turbina, se varía la excitación del alternador hasta que funciona con factor de potencia unitario en bornes de la red.
          ¿Cuánto valdrán la corriente y la tensión en bornes del alternador?
        </p>
      </>
    ),
    steps: [
      {
        part: "a) Factor de potencia y tensión en bornes",
        tex: r`I = 1\ \text{pu},\quad Q = \frac{36}{60} = 0{,}6\ \text{pu},\quad P = \sqrt{1^2 - 0{,}6^2} = 0{,}8\ \text{pu} = \cos\varphi\ \text{(inductivo)}`,
        say: "Con corriente nominal y la red a 1 por unidad, la aparente vale 1: la activa sale del triángulo de potencias.",
      },
      {
        tex: r`\underline{U}_b = \underline{U} + jx_{cc}\,\underline{I} = 1 + j\,0{,}14\cdot 1\angle{-36{,}9^\circ} \approx 1{,}089\angle 5{,}9^\circ\ \text{pu} \approx 16{,}35\ \text{kV}`,
        say: "Cede reactiva, así que la corriente va retrasada; sumamos la caída en el transformador.",
        fig: { from: 0 },
      },
      {
        part: "b) Factor de potencia 1 en la red",
        tex: r`P = 0{,}8\ \text{pu} = U\,I\cos\varphi = 1\cdot I\cdot 1 \;\Rightarrow\; I = 0{,}8\ \text{pu}`,
        say: "Sin tocar la turbina la potencia activa sigue igual; con factor de potencia 1 toda la corriente es activa.",
      },
      {
        tex: r`I_n = \frac{S_n}{\sqrt3\,U_n} = \frac{60\cdot 10^6}{\sqrt3\cdot 15\cdot 10^3} \approx 2\,309{,}4\ \text{A} \;\Rightarrow\; I \approx 1\,847{,}5\ \text{A}`,
        say: "Pasamos la corriente a amperios.",
      },
      {
        tex: r`\underline{U}_b = 1 + j\,0{,}14\cdot 0{,}8 \approx 1{,}006\angle 6{,}4^\circ\ \text{pu} \approx 15{,}1\ \text{kV}`,
        say: "Con la corriente en fase con la red, la caída en el transformador va a noventa grados.",
        note: "En los apuntes el ángulo sale 17,77 grados y luego 1,0499 p.u.; la cuenta da 1,006 con 6,4 grados, que es lo que lleva a los 15,1 kV.",
        fig: { from: 2 },
      },
    ],
    answer: "0,8 inductivo y 16,35 kV; 1 847,5 A y 15,1 kV",
    answerTex: r`\cos\varphi = 0{,}8\ \text{(ind.)},\ U_b \approx 16{,}35\ \text{kV};\quad I \approx 1\,847{,}5\ \text{A},\ U_b \approx 15{,}1\ \text{kV}`,
  },
  {
    title: "Factor de potencia 1 en bornes con el 80 % de la corriente",
    level: "medio",
    lesson: 4,
    source: "Problemas de repaso; 1",
    kind: CADENA,
    datos: true,
    statement: (
      <p>
        Un generador síncrono de 200 MVA, 20 kV, con X<sub>s</sub> = 1,5 pu, está conectado a una red de potencia infinita de 400 kV por medio de un
        transformador de su misma potencia nominal, 20/400 kV, con z<sub>cc</sub> = 15 %. Se desprecian todas las pérdidas. El alternador se encuentra
        funcionando con el 80 % de su corriente nominal y factor de potencia unitario en sus bornes. ¿Cuánto valdrán las potencias activa y reactiva
        entregadas a la red de potencia infinita?
      </p>
    ),
    steps: [
      {
        tex: r`I = 0{,}8\ \text{pu},\quad \cos\varphi_b = 1 \;\Rightarrow\; Q_b = U_b\,I\sin\varphi_b = 0`,
        say: "Con factor de potencia 1 en bornes, el generador no da reactiva.",
      },
      {
        tex: r`Q_b = Q + x_{cc}\,I^2 \;\Rightarrow\; Q = -0{,}15\cdot 0{,}8^2 = -0{,}096\ \text{pu} \approx -19{,}2\ \text{Mvar}`,
        say: "La reactiva que llega a la red es la de bornes menos la que consume el transformador.",
      },
      {
        tex: r`S = U\,I = 0{,}8 \;\Rightarrow\; P = \sqrt{S^2 - Q^2} = \sqrt{0{,}64 - 0{,}096^2} \approx 0{,}794\ \text{pu} \approx 158{,}8\ \text{MW}`,
        say: "La red está a 1 por unidad: la aparente es la corriente, y de ella sale la activa.",
        note: "En los apuntes aparece 0,7984; la raíz da 0,794.",
        fig: { from: 0 },
      },
    ],
    answer: "158,8 MW y −19,2 Mvar",
    answerTex: r`P \approx 0{,}794\ \text{pu} \approx 158{,}8\ \text{MW},\quad Q = -0{,}096\ \text{pu} \approx -19{,}2\ \text{Mvar}`,
  },
  {
    title: "Corriente nominal cediendo 120 Mvar y reactiva en bornes",
    level: "medio",
    lesson: 4,
    source: "Problemas de repaso; 2",
    kind: CADENA,
    datos: true,
    statement: (
      <>
        <p>
          Un generador síncrono de 200 MVA, 18 kV, cuya reactancia síncrona, que puede admitirse constante, vale 1,5 pu, está conectado a una red de
          potencia infinita a través de un transformador de 20/220 kV, idéntica potencia nominal y ε<sub>cc</sub> = 14 %. Se desprecian todas las
          pérdidas.
        </p>
        <p>a) Si el alternador funciona con corriente nominal cediendo 120 Mvar a la red de potencia infinita, ¿cuánto valdrán la tensión y el factor de potencia en bornes del alternador?</p>
        <p>b) Se ajustan la potencia de la turbina y la excitación del alternador para que este ceda 23,7 Mvar en sus bornes, con una corriente de 5,9 kA. ¿Cuál será el factor de potencia en bornes de la red? ¿Y la potencia de la turbina? ¿Cuánto valdrá la E<sub>0</sub> necesaria para ello?</p>
      </>
    ),
    steps: [
      {
        part: "a) Tensión y factor de potencia en bornes",
        tex: r`I = 1 = S,\quad Q = \frac{120}{200} = 0{,}6 \;\Rightarrow\; P = 0{,}8,\quad \cos\varphi = 0{,}8\ (36{,}9^\circ)`,
        say: "Con corriente nominal y la red a 1, la aparente vale 1.",
      },
      {
        tex: r`\underline{U}_b = \underline{U} + jx_{cc}\,\underline{I} = 1 + j\,0{,}14\cdot 1\angle{-36{,}9^\circ} \approx 1{,}089\angle 5{,}9^\circ\ \text{pu}`,
        say: "Sumamos a la tensión de la red la caída en el transformador.",
      },
      {
        tex: r`\varphi_b = 5{,}9^\circ + 36{,}9^\circ \approx 42{,}8^\circ \;\Rightarrow\; \cos\varphi_b \approx 0{,}734\ \text{inductivo}`,
        say: "El ángulo en bornes es el de la corriente respecto a la tensión de bornes.",
        note: "Los apuntes escriben 0,73 con el símbolo de grados; es el coseno.",
        fig: { from: 0 },
      },
      {
        part: "b) Red, turbina y excitación",
        tex: r`I_n = \frac{200\cdot 10^6}{\sqrt3\cdot 18\cdot 10^3} \approx 6{,}4\ \text{kA} \;\Rightarrow\; I \approx \frac{5{,}9}{6{,}4} \approx 0{,}92\ \text{pu},\quad Q_b = \frac{23{,}7}{200} \approx 0{,}1185\ \text{pu}`,
        say: "Pasamos la corriente y la reactiva de bornes a por unidad.",
      },
      {
        tex: r`x_{cc}\,I^2 = 0{,}14\cdot 0{,}92^2 \approx 0{,}1185 \;\Rightarrow\; Q = Q_b - x_{cc}\,I^2 \approx 0 \;\Rightarrow\; \cos\varphi = 1`,
        say: "El transformador consume justo la reactiva que da el generador: a la red no llega nada.",
      },
      {
        tex: r`P = S = U\,I \approx 0{,}92\ \text{pu} \approx 184\ \text{MW}`,
        say: "Sin reactiva en la red toda la aparente es activa; sin pérdidas, es la potencia de la turbina.",
      },
      {
        tex: r`\underline{E}_0 = \underline{U} + j\,(X_s + x_{cc})\,\underline{I} = 1 + j\,1{,}64\cdot 0{,}92\angle 0^\circ \approx 1{,}81\angle 56{,}5^\circ\ \text{pu}`,
        say: "La corriente está en fase con la red: sumamos la caída en toda la reactancia.",
        fig: { from: 3 },
      },
    ],
    answer: "1,089 pu y 0,734 inductivo; factor de potencia 1, 184 MW y 1,81 pu",
    answerTex: r`U_b \approx 1{,}089\ \text{pu},\ \cos\varphi_b \approx 0{,}734;\quad \cos\varphi = 1,\ P_T \approx 184\ \text{MW},\ E_0 \approx 1{,}81\ \text{pu}`,
  },
];

const ask = (t: string, then: string, at: number) => ({ t, then, at });

export const APUNTES_FIGURES: (ExerciseFigure | null)[] = [
  cadena({
    label: "Alternador de 3 ohmios por fase en una red de potencia infinita",
    title: [{ t: "Red de potencia infinita; por fase" }],
    e0: [ask("E_0 = ?", "E_0 ≈ 6,7 kV", 3), ask("δ = ?", "δ ≈ 26,6°", 3)],
    tramos: [{ slots: [{ t: "X_s = 3 Ω" }] }],
    nodes: [[ask("U = ?", "U = 6 kV", 1)]],
    current: [{ t: "I = 1 000 A; cos φ = 1" }, ask("E_0 e I en fase: I = ?", "I ≈ 1 414 A", 7)],
    red: [{ t: "18 MW" }],
  }),
  cadena({
    label: "Máquina síncrona de 6 600 V en la red",
    title: [{ t: "6 600 V; por fase" }],
    source: "Máquina",
    e0: [{ t: "E_0 = 4 500 V" }, ask("δ = ?", "δ ≈ 18,7°", 2)],
    tramos: [{ slots: [{ t: "X_s = 6,6 Ω" }] }],
    nodes: [[{ t: "U ≈ 3 810 V" }]],
    current: [{ t: "P = 2 500 kW" }, ask("Q = ?", "Q ≈ 782 kvar", 3)],
  }),
  cadena({
    label: "Generador de 400 MVA en una red de potencia infinita",
    title: [{ t: "400 MVA; 20 kV; red de potencia infinita" }],
    e0: [ask("E_0 = ?", "E_0 ≈ 1,9 p.u.", 4), ask("E_0 mín = ?", "E_0 mín = 0,9 p.u.", 8)],
    tramos: [{ slots: [{ t: "X_s = 1,5 p.u." }] }],
    nodes: [[{ t: "U = 1 p.u." }]],
    current: [{ t: "240 MW; 180 Mvar" }, ask("I = ?", "I = 0,75 p.u.", 2)],
  }),
  cadena({
    label: "Generador de 400 MVA con la turbina fija",
    title: [{ t: "400 MVA; 20 kV; red de potencia infinita" }],
    e0: [ask("E_0 = ?", "E_0 ≈ 0,854 p.u.", 4), ask("E_0' = ?", "cap. 0,94; ind. 1,571", 7)],
    tramos: [{ slots: [{ t: "X_s = 1,2 p.u." }] }],
    nodes: [[{ t: "U = 1 p.u." }]],
    current: [{ t: "240 MW; I = 0,75 I_n" }, ask("Q = ?", "Q = −0,45 p.u.", 3), { t: "luego Q' = 132 Mvar" }],
  }),
  cadena({
    label: "Alternador de 12 MVA en una red de potencia infinita",
    title: [{ t: "12 MVA; 20 kV; red de potencia infinita" }],
    e0: [ask("E_0 = ?", "E_0 ≈ 1,2 p.u.", 6)],
    tramos: [{ slots: [{ t: "X_s = 1,2 p.u." }] }],
    nodes: [[{ t: "U = 20 kV" }]],
    current: [{ t: "240 A con cos φ = 1; luego 300 A" }, ask("P; Q = ?", "8,3 MW; −6,2 Mvar", 4)],
  }),
  cadena({
    label: "Generador unido a la red por una línea",
    title: [{ t: "20 MVA; 13,2 kV; red de potencia infinita" }],
    e0: [{ t: "E_0 = 1 p.u." }, ask("δ = ?", "δ = 60°", 2)],
    tramos: [{ slots: [{ t: "X_s = 1,8 p.u." }] }, { slots: [{ t: "X_L = 0,2 p.u." }] }],
    nodes: [[ask("U_b = ?", "U_b ≈ 12,6 kV", 6), ask("Q_b = ?", "Q_b = −4 Mvar", 5)], [{ t: "U = 1 p.u." }]],
    current: [{ t: "P = 8,66 MW" }, ask("I = ?", "I = 0,5 p.u.", 4)],
  }),
  cadena({
    label: "Generador, transformador elevador y red equivalente",
    title: [{ t: "300 MVA; 24/400 kV; S_cc = 30 000 MVA" }],
    e0: [{ t: "E_0" }],
    tramos: [
      { slots: [{ t: "X_s = 1,6" }] },
      { slots: [{ t: "x_cc = 0,13" }] },
      { slots: [ask("X_eq = ?", "X_eq = 0,01", 1)] },
    ],
    nodes: [[{ t: "U_b = 25,7 kV" }], [{ t: "U_r" }], [{ t: "U = 1 p.u." }]],
    current: [{ t: "P = 192 MW" }, ask("I = ?", "I ≈ 0,8 p.u.", 5), ask("cos φ_b = ?", "cos φ_b ≈ 0,747", 6)],
  }),
  cadena({
    label: "Alternador de 60 MVA con transformador hasta la red",
    title: [{ t: "60 MVA; 15 kV; transformador 15/220 kV" }],
    e0: [{ t: "E_0" }],
    tramos: [{ slots: [{ t: "X_s = 1,2 p.u." }] }, { slots: [{ t: "x_cc = 0,14 p.u." }] }],
    nodes: [[ask("U_b = ?", "U_b ≈ 16,35 kV", 2)], [{ t: "U = 1 p.u." }]],
    current: [{ t: "Q = 36 Mvar; I = I_n" }, ask("cos φ = ?", "cos φ = 0,8 ind.", 1)],
  }),
  cadena({
    label: "Generador de 200 MVA con transformador de 20/400 kV",
    title: [{ t: "200 MVA; 20 kV; transformador 20/400 kV" }],
    e0: [{ t: "E_0" }],
    tramos: [{ slots: [{ t: "X_s = 1,5 p.u." }] }, { slots: [{ t: "x_cc = 0,15 p.u." }] }],
    nodes: [[{ t: "cos φ_b = 1" }], [{ t: "U = 1 p.u." }]],
    current: [{ t: "I = 0,8 p.u." }, ask("P; Q = ?", "158,8 MW; −19,2 Mvar", 3)],
  }),
  cadena({
    label: "Generador de 200 MVA y 18 kV con transformador de 20/220 kV",
    title: [{ t: "200 MVA; 18 kV; transformador 20/220 kV" }],
    e0: [ask("E_0 = ?", "E_0 ≈ 1,81 p.u.", 7)],
    tramos: [{ slots: [{ t: "X_s = 1,5 p.u." }] }, { slots: [{ t: "x_cc = 0,14 p.u." }] }],
    nodes: [[ask("U_b = ?", "U_b ≈ 1,089 p.u.", 2), ask("cos φ_b = ?", "cos φ_b ≈ 0,734", 3)], [{ t: "U = 1 p.u." }]],
    current: [{ t: "I = I_n; Q = 120 Mvar" }, ask("P_T = ?", "P_T ≈ 184 MW", 6)],
  }),
];
