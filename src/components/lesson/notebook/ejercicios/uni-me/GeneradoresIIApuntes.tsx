import type { ExerciseFigure, ExerciseSpec } from "../ExerciseSheet";
import { cadena } from "./generadores-apuntes-figuras";
import { motorEq, placa } from "./motores-apuntes-figuras";

/**
 * Problemas de Generadores II de los apuntes de la asignatura (`Apuntes/Máquinas eléctricas/Segundo parcial/D`): los de
 * clase D.1 a D.3 y D.5 a D.10 y los propuestos D.1 a D.6. El enunciado es el de los apuntes y la resolución sigue su mismo
 * camino, con la ecuación en símbolos antes de los números; las erratas se corrigen y se avisan en una nota. Van ordenados
 * por tipo de problema (`kind`). La hoja E.4 que aparece entre los de clase es del tema 5 y no está aquí.
 */

const r = String.raw;
const LIMITES = "Excitación y límites de funcionamiento";
const CADENA = "Generador unido a la red por líneas o transformador";
const EOLICO = "Generadores de inducción eólicos (SCIG y DFIG)";
const PU = r`\ \text{pu}`;

export const APUNTES_EXERCISES: ExerciseSpec[] = [
  // ── Excitación y límites ──────────────────────────────────────────────
  {
    title: "Dos puntos posibles y más excitación",
    level: "medio",
    lesson: 1,
    source: "Problemas propuestos; D.1",
    kind: LIMITES,
    datos: true,
    statement: (
      <>
        <p>Un alternador síncrono de 16 MVA, 6000 V, tiene una reactancia síncrona igual a 1,5 pu. Se desprecian todas las pérdidas.</p>
        <p>
          a) ¿Cuánto valdrán la potencia reactiva cedida a la carga y la fuerza electromotriz, E<sub>0</sub>, si cede 770 A a 6000 V y la potencia que
          se le entrega en el eje vale 6,4 MW?
        </p>
        <p>
          b) A partir de uno de los dos posibles puntos de funcionamiento definidos en el apartado a), se aumenta la excitación, con potencia motriz
          constante, hasta que el factor de potencia vale 1. ¿Cuánto habrá que aumentar E<sub>0</sub> y cuánto valdrá la corriente que suministrará el
          alternador?
        </p>
      </>
    ),
    steps: [
      {
        part: "a) Reactiva y fuerza electromotriz",
        tex: r`I_n = \frac{16\cdot 10^6}{\sqrt3\cdot 6\,000} \approx 1\,539{,}6\ \text{A},\quad I = \frac{770}{1\,539{,}6} \approx 0{,}5${PU},\quad P = \frac{6{,}4}{16} = 0{,}4${PU}`,
        say: "Pasamos la corriente y la potencia a por unidad.",
      },
      {
        tex: r`S = U\,I = 0{,}5,\quad \cos\varphi = \frac{P}{S} = 0{,}8 \;\Rightarrow\; Q = \pm S\sin\varphi = \pm 0{,}3${PU} = \pm 4{,}8\ \text{Mvar}`,
        say: "Con la tensión a 1 por unidad, la aparente es la corriente; el enunciado no fija el signo de la reactiva: hay dos puntos posibles.",
      },
      {
        tex: r`\text{cede}:\ \underline{E}_0 = 1 + j\,1{,}5\cdot 0{,}5\angle{-36{,}9^\circ} \approx 1{,}57\angle 22{,}5^\circ${PU}`,
        say: "Si cede reactiva, la corriente va retrasada.",
      },
      {
        tex: r`\text{absorbe}:\ \underline{E}_0 = 1 + j\,1{,}5\cdot 0{,}5\angle 36{,}9^\circ \approx 0{,}81\angle 47{,}5^\circ${PU}`,
        say: "Si la absorbe, la corriente va adelantada y la excitación es menor.",
        fig: { from: 0 },
      },
      {
        part: "b) Factor de potencia 1",
        tex: r`P = \text{cte},\ \cos\varphi = 1 \;\Rightarrow\; I = P = 0{,}4${PU} \approx 616\ \text{A}`,
        say: "Con la misma potencia y factor de potencia 1, la corriente es solo la parte activa.",
      },
      {
        tex: r`\underline{E}_0' = 1 + j\,1{,}5\cdot 0{,}4 \approx 1{,}166\angle 31^\circ${PU}`,
        say: "Calculamos la nueva excitación.",
      },
      {
        tex: r`\frac{E_0' - E_0}{E_0} = \frac{1{,}166 - 0{,}814}{0{,}814} \approx 43{,}3\,\%`,
        say: "Subiendo la excitación solo se llega a factor de potencia 1 desde el punto que absorbía reactiva.",
        note: "En los apuntes sale 44,4 % porque redondean a 1,17 y 0,81 antes de dividir.",
        fig: { from: 4 },
      },
    ],
    answer: "4,8 Mvar cedidos con 1,57 pu o absorbidos con 0,81 pu; subir un 43,3 % y 616 A",
    answerTex: r`Q = \pm 4{,}8\ \text{Mvar},\ E_0 \approx 1{,}57\ \text{o}\ 0{,}81${PU};\quad +43{,}3\,\%,\ I \approx 616\ \text{A}`,
  },
  {
    title: "Límite del inducido y límite del inductor",
    level: "reto",
    lesson: 1,
    source: "Problemas de clase; D.1",
    kind: LIMITES,
    datos: true,
    statement: (
      <>
        <p>
          Un alternador síncrono de 200 MVA, cos φ = 0,8, cuya reactancia síncrona, que puede admitirse constante, vale 1,3 pu, está conectado a una
          red de potencia infinita de su tensión nominal. Se consideran despreciables todas las pérdidas.
        </p>
        <p>
          a. Se encuentra cediendo 128 MW y 96 Mvar a la red de potencia infinita. ¿Cuánto valdrán la fuerza electromotriz, E<sub>0</sub>, y el factor
          de potencia en bornes del alternador?
        </p>
        <p>
          b. Cediendo la misma potencia que en el caso anterior, absorbe de la red 96 Mvar. ¿Cuánto valdrán ahora la E<sub>0</sub> y el factor de
          potencia en bornes del alternador?
        </p>
        <p>
          c. ¿Cuál será el valor máximo de la potencia reactiva que puede suministrar el alternador a la red, sin que se sobrecarguen ni el inducido ni
          el inductor, si entrega 170 MW? ¿Y si entrega 100 MW?
        </p>
      </>
    ),
    steps: [
      {
        part: "a) Cediendo 96 Mvar",
        tex: r`P = \frac{128}{200} = 0{,}64,\quad Q = \frac{96}{200} = 0{,}48;\quad S = \sqrt{P^2 + Q^2} = 0{,}8 = U\,I \;\Rightarrow\; I = 0{,}8${PU}`,
        say: "Pasamos a por unidad; con la tensión a 1, la corriente es la aparente.",
      },
      {
        tex: r`\cos\varphi_b = \frac{P}{S} = \frac{0{,}64}{0{,}8} = 0{,}8\ \text{inductivo}`,
        say: "Cede reactiva: el factor de potencia en bornes es inductivo.",
      },
      {
        tex: r`\underline{E}_0 = \underline{U} + jX_s\,\underline{I} = 1 + j\,1{,}3\cdot 0{,}8\angle{-36{,}9^\circ} \approx 1{,}82\angle 27{,}1^\circ${PU}`,
        say: "Sumamos la caída en la reactancia síncrona.",
        fig: { from: 0 },
      },
      {
        part: "b) Absorbiendo 96 Mvar",
        tex: r`Q = -0{,}48 \;\Rightarrow\; \cos\varphi = 0{,}8\ \text{cap.},\quad \underline{E}_0 = 1 + j\,1{,}3\cdot 0{,}8\angle 36{,}9^\circ \approx 0{,}91\angle 65{,}7^\circ${PU}`,
        say: "Ahora absorbe: la corriente va adelantada y la excitación es mucho menor.",
      },
      {
        part: "c) Reactiva máxima",
        tex: r`E_{0\,max} = \left|1 + j\,1{,}3\cdot 1\angle{-36{,}9^\circ}\right| \approx 2{,}06${PU}`,
        say: "El límite del inductor es la excitación del punto nominal: corriente nominal con 0,8 inductivo.",
      },
      {
        tex: r`P = \frac{170}{200} = 0{,}85,\ I = 1 \;\Rightarrow\; Q = \sqrt{1 - 0{,}85^2} \approx 0{,}527${PU}`,
        say: "Con 170 MW probamos primero el límite del inducido: corriente nominal.",
        note: "En los apuntes este paso aparece como 0,82, pero el resultado que dan después, 0,53, es el correcto.",
      },
      {
        tex: r`\underline{E}_0 = 1 + j\,1{,}3\cdot 1\angle{-31{,}8^\circ} \approx 2{,}01 < 2{,}06 \;\Rightarrow\; Q_{max} \approx 0{,}53${PU} \approx 105\ \text{Mvar}`,
        say: "La excitación necesaria no pasa del máximo: manda el límite del inducido.",
      },
      {
        tex: r`P = 0{,}5,\ I = 1:\quad Q \approx 0{,}866,\quad \underline{E}_0 = 1 + j\,1{,}3\angle{-60^\circ} \approx 2{,}22 > 2{,}06`,
        say: "Con 100 MW, la corriente nominal pediría más excitación de la que hay: manda el límite del inductor.",
      },
      {
        tex: r`P = \frac{E_{0\,max}\,U}{X_s}\sin\delta:\quad 0{,}5 = \frac{2{,}06}{1{,}3}\sin\delta \;\Rightarrow\; \delta \approx 18{,}4^\circ`,
        say: "Con la excitación al máximo, despejamos el ángulo que da la potencia pedida.",
      },
      {
        tex: r`Q_{max} = \frac{E_{0\,max}\,U\cos\delta - U^2}{X_s} = \frac{2{,}06\cos 18{,}4^\circ - 1}{1{,}3} \approx 0{,}73${PU} \approx 147\ \text{Mvar}`,
        say: "Calculamos la reactiva con ese ángulo.",
        fig: { from: 4 },
      },
    ],
    answer: "1,82 pu y 0,8 inductivo; 0,91 pu y 0,8 capacitivo; 105 Mvar con 170 MW y 147 Mvar con 100 MW",
    answerTex: r`E_0 \approx 1{,}82;\ E_0 \approx 0{,}91;\quad Q_{max} \approx 0{,}53${PU}\ (170\ \text{MW}),\ Q_{max} \approx 0{,}73${PU}\ (100\ \text{MW})`,
  },
  {
    title: "Reactiva máxima de un alternador de 900 kVA",
    level: "medio",
    lesson: 1,
    source: "Problemas de clase; D.5",
    kind: LIMITES,
    datos: true,
    statement: (
      <p>
        La excitación de un alternador de 690 V, 900 kVA, 50 Hz, con factor de potencia nominal igual a 0,8 es 1,7 pu cuando suministra la máxima
        potencia activa posible. ¿Cuál es la máxima potencia reactiva que puede suministrar y qué excitación es necesaria para ello?
      </p>
    ),
    steps: [
      {
        tex: r`P_{max}:\ I = 1,\ \cos\varphi = 1 \;\Rightarrow\; E_0^2 = U^2 + (X_s\,I)^2:\ 1{,}7^2 = 1 + X_s^2 \;\Rightarrow\; X_s \approx 1{,}37${PU}`,
        say: "La máxima potencia activa se da con corriente nominal y factor de potencia 1: E0 y la caída forman un triángulo rectángulo.",
      },
      {
        tex: r`\underline{E}_{0\,max} = 1 + j\,1{,}37\cdot 1\angle{-36{,}9^\circ} \approx 2{,}13\angle 31^\circ${PU}`,
        say: "La excitación máxima es la del punto nominal, con 0,8 inductivo.",
      },
      {
        tex: r`\cos\varphi = 0:\quad E_0 = U + X_s\,I \;\Rightarrow\; I = \frac{E_{0\,max} - U}{X_s} = \frac{2{,}13 - 1}{1{,}37} \approx 0{,}82${PU}`,
        say: "Con toda la potencia reactiva, E0, la tensión y la caída van en la misma dirección.",
      },
      {
        tex: r`Q_{max} = U\,I = 0{,}82${PU} \approx 740\ \text{kvar}`,
        say: "La corriente no llega a la nominal: el límite es el del inductor.",
        fig: { from: 0 },
      },
    ],
    answer: "0,82 pu (unos 740 kvar) con E0 = 2,13 pu",
    answerTex: r`Q_{max} \approx 0{,}82${PU} \approx 740\ \text{kvar},\quad E_0 \approx 2{,}13${PU}`,
  },
  {
    title: "Potencia y factor de potencia nominales para cogeneración",
    level: "reto",
    lesson: 2,
    source: "Problemas propuestos; D.4",
    kind: LIMITES,
    datos: true,
    statement: (
      <p>
        Es necesario elegir un generador síncrono para una planta de cogeneración. Cuando la turbina que lo acciona funciona en su punto nominal cede 20 MW
        y se precisa, entonces, que el factor de potencia pueda llegar a 0,8 inductivo. Cuando la turbina funciona a media carga, cediendo 10 MW,
        interesa que el alternador pueda ceder a la red 20 Mvar. Se estima que la X<sub>s</sub> valdrá 1,5 pu. ¿Cuáles habrán de ser los valores
        nominales de la potencia y el factor de potencia del alternador?
      </p>
    ),
    steps: [
      {
        tex: r`S_n = \frac{P_n}{\cos\varphi} = \frac{20}{0{,}8} = 25\ \text{MVA} = 1${PU}`,
        say: "A plena turbina el generador da 20 MW con 0,8 inductivo: eso fija la corriente nominal y la potencia aparente.",
      },
      {
        tex: r`P = \frac{10}{25} = 0{,}4,\quad Q = \frac{20}{25} = 0{,}8 \;\Rightarrow\; I = S \approx 0{,}894,\quad \cos\varphi \approx 0{,}447`,
        say: "Pasamos a por unidad el punto de media carga.",
      },
      {
        tex: r`\underline{E}_0 = 1 + j\,1{,}5\cdot 0{,}894\angle{-63{,}4^\circ} \approx 2{,}28\angle 15{,}3^\circ${PU}`,
        say: "Calculamos la excitación que pide ese punto: es la más exigente y fija la excitación máxima.",
      },
      {
        tex: r`E_{0\,max}^2 = (1 + 1{,}5\sin\varphi_n)^2 + (1{,}5\cos\varphi_n)^2 = 1 + 3\sin\varphi_n + 2{,}25`,
        say: "La excitación máxima se alcanza en el punto nominal: corriente nominal con el factor de potencia nominal.",
      },
      {
        tex: r`2{,}28^2 = 3{,}25 + 3\sin\varphi_n \;\Rightarrow\; \sin\varphi_n \approx 0{,}65 \;\Rightarrow\; \cos\varphi_n \approx 0{,}76`,
        say: "Despejamos: el factor de potencia nominal tiene que ser 0,76 inductivo.",
        note: "Con ese valor, en el punto de 20 MW y 0,8 inductivo la excitación sale 2,25 pu, por debajo del máximo.",
        fig: { from: 0 },
      },
    ],
    answer: "25 MVA y factor de potencia 0,76",
    answerTex: r`S_n = 25\ \text{MVA},\quad \cos\varphi_n \approx 0{,}76`,
  },
  {
    title: "Reactiva máxima a través de un transformador",
    level: "reto",
    lesson: 1,
    source: "Problemas propuestos; D.5",
    kind: LIMITES,
    datos: true,
    statement: (
      <>
        <p>
          Un generador síncrono de 20 MVA, cos φ = 0,8, cuya reactancia síncrona, que puede admitirse constante, vale 1,3 pu, está conectado a una red de
          potencia infinita a través de un transformador de idéntica potencia nominal y z<sub>cc</sub> = 10 %. Se desprecian todas las pérdidas.
        </p>
        <p>
          a) Si la E<sub>0</sub> vale 1,8 pu y la potencia de la turbina, 17 MW, ¿cuánto valdrán la corriente y los factores de potencia en bornes del
          alternador y en la red?
        </p>
        <p>
          b) Si la potencia de la turbina es 14 MW, ¿cuánto valdrá la máxima potencia reactiva que se podrá entregar a la red, suponiendo que no se
          admiten sobrecargas en los devanados estatórico y rotórico? ¿Cuánto valdrán, en ese punto, la corriente y el factor de potencia en la red?
        </p>
      </>
    ),
    steps: [
      {
        part: "a) Corriente y factores de potencia",
        tex: r`P = \frac{17}{20} = 0{,}85,\quad X_T = X_s + x_{cc} = 1{,}4:\quad \sin\delta = \frac{P\,X_T}{E_0\,U} = \frac{0{,}85\cdot 1{,}4}{1{,}8} \;\Rightarrow\; \delta \approx 41{,}4^\circ`,
        say: "Entre E0 y la red están la síncrona y el transformador: usamos la reactancia total.",
      },
      {
        tex: r`Q = \frac{E_0\,U\cos\delta - U^2}{X_T} = \frac{1{,}8\cos 41{,}4^\circ - 1}{1{,}4} \approx 0{,}25${PU}`,
        say: "Calculamos la reactiva que llega a la red.",
      },
      {
        tex: r`I = S = \sqrt{0{,}85^2 + 0{,}25^2} \approx 0{,}886${PU},\quad \cos\varphi = \frac{0{,}85}{0{,}886} \approx 0{,}96`,
        say: "La red está a 1 por unidad: la corriente es la aparente.",
      },
      {
        tex: r`Q_b = Q + x_{cc}\,I^2 \approx 0{,}329,\quad S_b = \sqrt{0{,}85^2 + 0{,}329^2} \approx 0{,}911,\quad \cos\varphi_b \approx 0{,}93`,
        say: "En bornes sumamos la reactiva que consume el transformador.",
        fig: { from: 0 },
      },
      {
        part: "b) Reactiva máxima con 14 MW",
        tex: r`E_{0\,max} = \left|1 + j\,1{,}3\cdot 1\angle{-36{,}9^\circ}\right| \approx 2{,}06${PU}`,
        say: "La excitación máxima es la del punto nominal del generador, en sus bornes.",
      },
      {
        tex: r`P = 0{,}7,\ I = 1:\quad \underline{E}_0 = 1 + j\,1{,}4\cdot 1\angle{-45{,}6^\circ} \approx 2{,}23 > 2{,}06`,
        say: "Con corriente nominal haría falta más excitación de la que hay: así no vale.",
      },
      {
        tex: r`\sin\delta = \frac{0{,}7\cdot 1{,}4}{2{,}06} \;\Rightarrow\; \delta \approx 28{,}4^\circ;\quad Q_{max} = \frac{2{,}06\cos 28{,}4^\circ - 1}{1{,}4} \approx 0{,}58${PU} \approx 11{,}6\ \text{Mvar}`,
        say: "Manda el límite del inductor: ponemos E0 al máximo y calculamos la reactiva.",
      },
      {
        tex: r`I = \sqrt{0{,}7^2 + 0{,}58^2} \approx 0{,}91 < 1,\quad \cos\varphi = \frac{0{,}7}{0{,}91} \approx 0{,}77`,
        say: "Comprobamos que la corriente no pasa de la nominal.",
        fig: { from: 4 },
      },
    ],
    answer: "0,886 pu, 0,93 en bornes y 0,96 en la red; 0,58 pu (11,6 Mvar) con 0,91 pu y 0,77",
    answerTex: r`I \approx 0{,}886,\ \cos\varphi_b \approx 0{,}93,\ \cos\varphi \approx 0{,}96;\quad Q_{max} \approx 11{,}6\ \text{Mvar},\ I \approx 0{,}91,\ \cos\varphi \approx 0{,}77`,
  },
  {
    title: "Factor de potencia nominal para un margen en bornes",
    level: "reto",
    lesson: 2,
    source: "Problemas propuestos; D.6",
    kind: LIMITES,
    datos: true,
    statement: (
      <p>
        Un alternador síncrono de 350 MVA, 20 kV, X<sub>s</sub> = 1,5 pu, se encuentra acoplado a una red de potencia infinita de 400 kV, por medio de
        un transformador de 350 MVA, 20/400 kV y una impedancia de cortocircuito igual al 13 %. ¿Cuál tendrá que ser el factor de potencia nominal del
        generador si tiene que ser capaz de funcionar con corriente nominal a cualquier factor de potencia en sus bornes comprendido entre 0,8 inductivo
        y 0,9 capacitivo?
      </p>
    ),
    steps: [
      {
        tex: r`\underline{U}_b = U_b\angle 0^\circ,\ \underline{I} = 1\angle{-36{,}9^\circ}:\quad \underline{U} = \underline{U}_b - jx_{cc}\,\underline{I} = (U_b - 0{,}078) - j\,0{,}104`,
        say: "El factor de potencia es en bornes: tomamos la tensión de bornes como referencia y escribimos la de la red.",
      },
      {
        tex: r`|\underline{U}| = 1:\quad (U_b - 0{,}078)^2 + 0{,}104^2 = 1 \;\Rightarrow\; U_b \approx 1{,}073${PU}`,
        say: "La red está a 1 por unidad: despejamos la tensión en bornes.",
      },
      {
        tex: r`\underline{E}_0 = \underline{U}_b + jX_s\,\underline{I} = 1{,}073 + 1{,}5\,(0{,}6 + j\,0{,}8) \approx 2{,}31${PU}`,
        say: "Calculamos la excitación con 0,8 inductivo.",
      },
      {
        tex: r`0{,}9\ \text{cap.}:\ \underline{I} = 1\angle 25{,}8^\circ,\ U_b \approx 0{,}937,\ \underline{E}_0 \approx 0{,}937 + 1{,}5\,(-0{,}436 + j\,0{,}9) \approx 1{,}38${PU}`,
        say: "Repetimos con 0,9 capacitivo: la excitación es mucho menor.",
      },
      {
        tex: r`E_{0\,max} = 2{,}31:\quad 2{,}31^2 = 1 + 3\sin\varphi_n + 2{,}25 \;\Rightarrow\; \sin\varphi_n \approx 0{,}694 \;\Rightarrow\; \cos\varphi_n \approx 0{,}72`,
        say: "La excitación máxima la fija el caso inductivo; en el punto nominal, con corriente nominal, despejamos el factor de potencia.",
        note: "Los apuntes ponen la corriente a 36,9 grados de la tensión de la red y no de la de bornes, y les sale 0,613. Medido en bornes, como pide el enunciado, sale el 0,72 de la solución. También escriben 0,7 capacitivo donde es 0,9.",
        fig: { from: 0 },
      },
    ],
    answer: "0,72 inductivo",
    answerTex: r`\cos\varphi_n \approx 0{,}72`,
  },

  // ── Líneas y transformador ────────────────────────────────────────────
  {
    title: "Perder una de las dos líneas",
    level: "reto",
    lesson: 3,
    source: "Problemas de clase; D.2",
    kind: CADENA,
    datos: true,
    statement: (
      <>
        <p>
          Un generador síncrono está conectado a una red de potencia infinita a través de dos líneas trifásicas en paralelo, cada una de las cuales
          tiene una reactancia de 0,6 pu, incluyendo los transformadores elevador y reductor de principio y final de línea. La reactancia síncrona del
          generador es 0,9 pu. Todas las resistencias son despreciables y las reactancias se expresan utilizando las magnitudes base del generador. La
          tensión en la red es 1 pu.
        </p>
        <p>
          a. La potencia del motor primario y la excitación del generador se ajustan de modo que cede la corriente nominal con factor de potencia
          unitario en sus bornes. Calcúlese la E<sub>0</sub> y la tensión en bornes del generador, así como las potencias activa y reactiva cedidas a
          la red de potencia infinita.
        </p>
        <p>
          b. La admisión del motor primario es ajustada de forma que no hay transferencia de potencia entre el generador y la red. La excitación del
          alternador se ajusta para que ceda una reactiva de 0,5 pu a la red. Hállese la E<sub>0</sub>, la tensión en bornes del generador y la
          corriente.
        </p>
        <p>
          c. En las condiciones definidas en el apartado a, una de las dos líneas es desconectada, permaneciendo la excitación constante. ¿Se saldrá
          la máquina de sincronismo?
        </p>
      </>
    ),
    steps: [
      {
        part: "a) Corriente nominal con factor de potencia 1 en bornes",
        tex: r`\frac{X_L}{2} = 0{,}3${PU};\quad I = 1,\quad \cos\varphi_b = 1`,
        say: "Las dos líneas en paralelo equivalen a una de reactancia mitad.",
      },
      {
        tex: r`U^2 = U_b^2 + \left(\frac{X_L}{2}\,I\right)^2 \;\Rightarrow\; U_b = \sqrt{1 - 0{,}3^2} \approx 0{,}954${PU}`,
        say: "Con la corriente en fase con la tensión de bornes, la caída en las líneas va a noventa grados.",
      },
      {
        tex: r`P = U_b\,I = 0{,}954${PU},\quad Q = -\frac{X_L}{2}\,I^2 = -0{,}3${PU}`,
        say: "Toda la activa llega a la red; la reactiva que llega es la que consumen las líneas, con signo menos.",
      },
      {
        tex: r`E_0 = \sqrt{U_b^2 + (X_s\,I)^2} = \sqrt{0{,}954^2 + 0{,}9^2} \approx 1{,}31${PU}`,
        say: "La caída en la síncrona también va a noventa grados de la corriente.",
        fig: { from: 0 },
      },
      {
        part: "b) Sin potencia activa",
        tex: r`P = 0 \;\Rightarrow\; \delta = 0;\quad Q = 0{,}5 = U\,I \;\Rightarrow\; I = 0{,}5${PU}`,
        say: "Sin potencia activa todos los fasores van alineados y la corriente es solo reactiva.",
      },
      {
        tex: r`E_0 = U + \left(X_s + \frac{X_L}{2}\right)I = 1 + 1{,}2\cdot 0{,}5 = 1{,}6${PU},\quad U_b = 1 + 0{,}3\cdot 0{,}5 = 1{,}15${PU}`,
        say: "Las caídas se suman en línea recta.",
      },
      {
        part: "c) Se desconecta una línea",
        tex: r`P_a = \frac{1{,}31\cdot 1}{0{,}9 + 0{,}3}\sin\delta \approx 1{,}09\sin\delta`,
        say: "Con las dos líneas, la potencia máxima es 1,09 por unidad.",
      },
      {
        tex: r`P_d = \frac{1{,}31\cdot 1}{0{,}9 + 0{,}6}\sin\delta \approx 0{,}87\sin\delta`,
        say: "Con una sola línea la reactancia sube y la potencia máxima baja a 0,87 por unidad.",
      },
      {
        tex: r`P_T = 0{,}954 > P_{d,\,max} = 0{,}87 \;\Rightarrow\; \text{se sale del sincronismo}`,
        say: "La turbina sigue dando 0,954 por unidad: no hay punto de equilibrio y la máquina pierde el sincronismo.",
        fig: { from: 6 },
      },
    ],
    answer: "1,31 pu, 0,954 pu, 0,954 pu y −0,3 pu; 1,6 pu, 1,15 pu y 0,5 pu; sí, pierde el sincronismo",
    answerTex: r`E_0 \approx 1{,}31,\ U_b \approx 0{,}954,\ P \approx 0{,}954,\ Q = -0{,}3;\quad E_0 = 1{,}6,\ U_b = 1{,}15,\ I = 0{,}5;\quad \text{pierde el sincronismo}`,
  },
  {
    title: "Factor de potencia 1 en bornes con la misma corriente",
    level: "medio",
    lesson: 3,
    source: "Problemas de clase; D.3",
    kind: CADENA,
    datos: true,
    statement: (
      <>
        <p>
          Partiendo del punto de funcionamiento calculado para el generador síncrono del problema B.2, se varían tanto la excitación como la potencia
          motriz hasta que el alternador funciona con factor de potencia unitario en sus bornes con la misma corriente del apartado anterior. Calcúlense
          las potencias activa y reactiva que el alternador entrega a la red.
        </p>
        <p>
          Datos del B.2: generador de 300 MVA, 24 kV, X<sub>s</sub> = 1,6 pu; transformador de 300 MVA, 24/400 kV, z<sub>cc</sub> = 13 %; red de 400 kV
          con S<sub>cc</sub> = 30000 MVA (X<sub>eq</sub> = 0,01 pu); en aquel punto, I = 0,8 pu.
        </p>
      </>
    ),
    steps: [
      {
        tex: r`I = 0{,}8${PU},\quad \cos\varphi_b = 1`,
        say: "Mantenemos la corriente del B.2 y la ponemos en fase con la tensión de bornes.",
      },
      {
        tex: r`U_b = \sqrt{U^2 - \left[(x_{cc} + X_{eq})\,I\right]^2} = \sqrt{1 - (0{,}14\cdot 0{,}8)^2} \approx 0{,}9937${PU}`,
        say: "La caída en el transformador y en la red equivalente va a noventa grados de la tensión de bornes.",
      },
      {
        tex: r`P = U_b\,I\cos\varphi_b = 0{,}9937\cdot 0{,}8 \approx 0{,}795${PU} \approx 238{,}5\ \text{MW}`,
        say: "Sin pérdidas, la activa de bornes es la que llega a la red.",
      },
      {
        tex: r`Q = -x_{cc}\,I^2 = -0{,}13\cdot 0{,}8^2 \approx -0{,}083${PU} \approx -25\ \text{Mvar}`,
        say: "En bornes la reactiva es cero: al nudo de 400 kV llega con signo menos la que consume el transformador.",
        fig: { from: 0 },
      },
    ],
    answer: "238,5 MW y −25 Mvar (0,795 y −0,083 pu)",
    answerTex: r`P \approx 0{,}795${PU} \approx 238{,}5\ \text{MW},\quad Q \approx -0{,}083${PU} \approx -25\ \text{Mvar}`,
  },
  {
    title: "Tensión y corriente nominales con una línea",
    level: "reto",
    lesson: 3,
    source: "Problemas propuestos; D.2",
    kind: CADENA,
    datos: true,
    statement: (
      <>
        <p>
          Un generador síncrono trifásico de rotor cilíndrico de 18 MVA, 13 kV, 50 Hz, 2 polos, X<sub>s</sub> = 1,4 pu, está acoplado a una red de
          potencia infinita de 13 kV a través de una línea de reactancia 3,75 Ω/fase.
        </p>
        <p>
          Se ajustan el regulador de tensión del alternador y la potencia de la turbina de modo que la tensión en bornes sea la nominal y la corriente
          sea, asimismo, la nominal. ¿Cuánto valdrán las potencias activa y reactiva cedidas por el alternador en sus bornes y a la red de potencia
          infinita y la E<sub>0</sub> necesaria para alcanzar dicho punto de funcionamiento?
        </p>
      </>
    ),
    steps: [
      {
        tex: r`I_n = \frac{18\cdot 10^6}{\sqrt3\cdot 13\cdot 10^3} \approx 800\ \text{A},\quad Z_b = \frac{13\,000/\sqrt3}{800} \approx 9{,}38\ \Omega,\quad X_L = \frac{3{,}75}{9{,}38} \approx 0{,}4${PU}`,
        say: "Pasamos la reactancia de la línea a por unidad.",
      },
      {
        tex: r`\underline{U}_b = \underline{U} + jX_L\,\underline{I}:\quad 1^2 = (1 + 0{,}4\sin\varphi)^2 + (0{,}4\cos\varphi)^2 \;\Rightarrow\; 0 = 0{,}8\sin\varphi + 0{,}16`,
        say: "Suponemos la corriente retrasada y escribimos el módulo de la tensión de bornes, que vale 1.",
      },
      {
        tex: r`\sin\varphi = -0{,}2 \;\Rightarrow\; \underline{I} = 1\angle 11{,}5^\circ,\quad \underline{U}_b = 1 + j\,0{,}4\cdot 1\angle 11{,}5^\circ \approx 1\angle 23{,}1^\circ`,
        say: "Sale negativo: la corriente en realidad va adelantada respecto a la red.",
      },
      {
        tex: r`\underline{E}_0 = \underline{U}_b + jX_s\,\underline{I} = 1\angle 23{,}1^\circ + j\,1{,}4\cdot 1\angle 11{,}5^\circ \approx 1{,}87\angle 70{,}1^\circ${PU}`,
        say: "Sumamos la caída en la síncrona.",
      },
      {
        tex: r`P = \frac{E_0\,U}{X_T}\sin\delta = \frac{1{,}87\sin 70{,}1^\circ}{1{,}8} \approx 0{,}98,\quad Q = \frac{1{,}87\cos 70{,}1^\circ - 1}{1{,}8} \approx -0{,}2${PU}`,
        say: "Con la reactancia total calculamos lo que llega a la red.",
      },
      {
        tex: r`P_b = P \approx 0{,}98${PU},\quad Q_b = Q + X_L\,I^2 = -0{,}2 + 0{,}4 = 0{,}2${PU}`,
        say: "En bornes sumamos la reactiva que consume la línea.",
        fig: { from: 0 },
      },
    ],
    answer: "0,98 y 0,2 pu en bornes; 0,98 y −0,2 pu en la red; E0 = 1,87 pu",
    answerTex: r`P_b \approx 0{,}98,\ Q_b = 0{,}2;\quad P \approx 0{,}98,\ Q = -0{,}2;\quad E_0 \approx 1{,}87${PU}`,
  },
  {
    title: "Factor de potencia en bornes y en la red",
    level: "medio",
    lesson: 3,
    source: "Problemas propuestos; D.3",
    kind: CADENA,
    datos: true,
    statement: (
      <>
        <p>
          Un generador síncrono de 150 MVA, 20 kV, cuya reactancia síncrona, que puede admitirse constante, vale 1,2 pu, está conectado a una red de
          potencia infinita a través de un transformador de 20/220 kV, idéntica potencia nominal y z<sub>cc</sub> = 14 %. Se desprecian todas las
          pérdidas.
        </p>
        <p>
          a) Si el alternador funciona con corriente nominal cediendo 90 Mvar a la red de potencia infinita, ¿cuánto valdrán el factor de potencia en
          bornes de la red y la tensión y el factor de potencia en bornes del alternador?
        </p>
        <p>
          b) Sin actuar sobre la turbina, se varía la excitación del alternador hasta que funciona con factor de potencia unitario en sus bornes. ¿Cuál
          será el nuevo valor de la corriente?
        </p>
      </>
    ),
    steps: [
      {
        part: "a) Corriente nominal cediendo 90 Mvar",
        tex: r`Q = \frac{90}{150} = 0{,}6,\quad S = U\,I = 1 \;\Rightarrow\; P = 0{,}8,\quad \cos\varphi = 0{,}8\ (36{,}9^\circ)`,
        say: "Con corriente nominal y la red a 1, la aparente vale 1.",
      },
      {
        tex: r`\underline{U}_b = \underline{U} + jx_{cc}\,\underline{I} = 1 + j\,0{,}14\cdot 1\angle{-36{,}9^\circ} \approx 1{,}09\angle 5{,}9^\circ${PU}`,
        say: "Sumamos a la tensión de la red la caída en el transformador.",
      },
      {
        tex: r`\varphi_b = 5{,}9^\circ + 36{,}9^\circ \approx 42{,}8^\circ \;\Rightarrow\; \cos\varphi_b \approx 0{,}734`,
        say: "El ángulo en bornes es el de la corriente respecto a la tensión de bornes.",
        fig: { from: 0 },
      },
      {
        part: "b) Factor de potencia 1 en bornes",
        tex: r`P = 0{,}8,\ \cos\varphi_b = 1:\quad U_b\,I = 0{,}8,\quad U_b^2 + (0{,}14\,I)^2 = 1`,
        say: "Sin tocar la turbina la potencia no cambia; la corriente va en fase con la tensión de bornes.",
      },
      {
        tex: r`I \approx 0{,}805 \approx 0{,}8${PU},\quad U_b \approx 0{,}994${PU}`,
        say: "Resolvemos: la tensión de bornes queda muy cerca de 1, así que la corriente casi coincide con la potencia.",
        note: "Los apuntes toman la tensión de bornes igual a 1 y dan 0,8 pu directamente.",
        fig: { from: 3 },
      },
    ],
    answer: "0,8 en la red; 1,09 pu y 0,734 en bornes; 0,8 pu",
    answerTex: r`\cos\varphi = 0{,}8;\ U_b \approx 1{,}09${PU},\ \cos\varphi_b \approx 0{,}734;\quad I \approx 0{,}8${PU}`,
  },

  // ── Generadores de inducción eólicos ──────────────────────────────────
  {
    title: "Sobreexcitado o subexcitado a través de un transformador",
    level: "medio",
    lesson: 3,
    source: "Problemas de repaso; 1",
    kind: CADENA,
    datos: true,
    statement: (
      <>
        <p>
          Un generador síncrono de 350 MVA, 20 kV, cuya reactancia síncrona, que puede admitirse constante, vale 1,2 pu, está conectado a una red de
          potencia infinita a través de un transformador de 20/220 kV, idéntica potencia nominal y ε<sub>cc</sub> = 15 %. Se desprecian todas las
          pérdidas.
        </p>
        <p>a) Si la turbina entrega al alternador 224 MW y la corriente en la red de potencia infinita vale 735 A, ¿cuánto valdrán la tensión y el factor de potencia en bornes del alternador, si este funciona sobreexcitado? ¿Y si funciona subexcitado?</p>
        <p>b) Se ajustan la potencia de la turbina y la excitación del alternador para que este ceda 217,5 Mvar en sus bornes, con una corriente igual al 90 % de la nominal. ¿Cuál será el factor de potencia en bornes de la red? ¿Y la potencia que entrega la turbina, expresada en MW?</p>
      </>
    ),
    steps: [
      {
        part: "a) Sobreexcitado y subexcitado",
        tex: r`I_{2n} = \frac{350\cdot 10^6}{\sqrt3\cdot 220\cdot 10^3} \approx 918{,}5\ \text{A} \;\Rightarrow\; I = \frac{735}{918{,}5} \approx 0{,}8${PU},\quad P = \frac{224}{350} = 0{,}64 \;\Rightarrow\; \cos\varphi = 0{,}8`,
        say: "La corriente está medida en la red, a 220 kV: la pasamos a por unidad con la nominal de ese lado.",
      },
      {
        tex: r`\text{sobreexcitado}:\ \underline{U}_b = 1 + j\,0{,}15\cdot 0{,}8\angle{-36{,}9^\circ} \approx 1{,}076\angle 5{,}1^\circ${PU},\quad \cos\varphi_b = \cos 42^\circ \approx 0{,}743\ \text{ind.}`,
        say: "Sobreexcitado cede reactiva: la corriente va retrasada y la tensión de bornes sube.",
      },
      {
        tex: r`\text{subexcitado}:\ \underline{U}_b = 1 + j\,0{,}15\cdot 0{,}8\angle 36{,}9^\circ \approx 0{,}933\angle 5{,}9^\circ${PU},\quad \cos\varphi_b = \cos 31^\circ \approx 0{,}857\ \text{cap.}`,
        say: "Subexcitado absorbe reactiva: la corriente va adelantada y la tensión de bornes baja.",
        fig: { from: 0 },
      },
      {
        part: "b) Red y turbina",
        tex: r`Q_b = \frac{217{,}5}{350} \approx 0{,}621,\ I = 0{,}9 \;\Rightarrow\; Q = Q_b - x_{cc}\,I^2 = 0{,}621 - 0{,}15\cdot 0{,}81 \approx 0{,}5${PU}`,
        say: "A la red llega la reactiva de bornes menos la que consume el transformador.",
      },
      {
        tex: r`P = \sqrt{S^2 - Q^2} = \sqrt{0{,}81 - 0{,}25} \approx 0{,}748${PU} \approx 262\ \text{MW},\quad \cos\varphi = \frac{0{,}748}{0{,}9} \approx 0{,}83`,
        say: "En la red la aparente es la corriente; de ella sale la activa, que sin pérdidas es la de la turbina.",
        note: "Los apuntes redondean la activa a 0,75 y dan 0,833.",
        fig: { from: 3 },
      },
    ],
    answer: "1,076 pu y 0,743 ind.; 0,933 pu y 0,857 cap.; 0,83 en la red y 262 MW",
    answerTex: r`U_b \approx 1{,}076,\ 0{,}743\ \text{ind.};\ U_b \approx 0{,}933,\ 0{,}857\ \text{cap.};\quad \cos\varphi \approx 0{,}83,\ P_T \approx 262\ \text{MW}`,
  },
  {
    title: "Velocidad de un generador de jaula con factor de potencia 1",
    level: "medio",
    lesson: 4,
    source: "Problemas de clase; D.6",
    kind: EOLICO,
    datos: true,
    statement: (
      <p>
        Un generador de inducción de jaula de ardilla (SCIG) hexapolar suministra 1137 A cuando la potencia suministrada en el eje por una turbina eólica
        es 1358,7 kW. Las pérdidas rotacionales ascienden a 70,6 kW y se admite que las eléctricas rotóricas y estatóricas son iguales. Si la máquina
        está conectada a una red de 690 V, 50 Hz y se necesitan 532,5 kvar para funcionar con factor de potencia 1, ¿cuál será la velocidad de giro?
      </p>
    ),
    steps: [
      {
        tex: r`S = \sqrt3\cdot 690\cdot 1\,137 \approx 1\,358{,}9\ \text{kVA},\quad P_1 = \sqrt{1\,358{,}9^2 - 532{,}5^2} \approx 1\,250\ \text{kW}`,
        say: "La máquina toma de la red 532,5 kvar: con la aparente sacamos la activa.",
      },
      {
        tex: r`\text{criterio motor}:\quad P_1 = -1\,250\ \text{kW},\quad P_{eje} = -1\,358{,}7\ \text{kW}`,
        say: "Con el criterio de motor, la potencia que sale de la máquina es negativa.",
      },
      {
        tex: r`P_{mi} = P_{eje} + P_{rot} = -1\,358{,}7 + 70{,}6 = -1\,288{,}1\ \text{kW}`,
        say: "Las pérdidas rotacionales se quedan en la máquina: la mecánica interna es menor que la de la turbina.",
      },
      {
        tex: r`P_1 = P_{mi} + P_{cu1} + P_{cu2} \;\Rightarrow\; P_{cu2} = \frac{P_1 - P_{mi}}{2} = \frac{-1\,250 + 1\,288{,}1}{2} \approx 19\ \text{kW}`,
        say: "Las pérdidas del cobre son la diferencia, repartidas a partes iguales.",
      },
      {
        tex: r`P_{cu2} = P_{mi}\,\frac{n_2}{n} = P_{mi}\,\frac{n_1 - n}{n}:\quad 19 = -1\,288{,}1\cdot\frac{1\,000 - n}{n} \;\Rightarrow\; n \approx 1\,015\ \text{rpm}`,
        say: "Con seis polos el sincronismo está en 1 000 rpm; la velocidad sale por encima, como corresponde a un generador.",
        fig: { from: 0 },
      },
    ],
    answer: "1 015 rpm",
    answerTex: r`n \approx 1\,015\ \text{rpm}`,
  },
  {
    title: "Potencia y factor de potencia de un SCIG a 1513 rpm",
    level: "reto",
    lesson: 4,
    source: "Problemas de clase; D.7",
    kind: EOLICO,
    datos: true,
    statement: (
      <p>
        Un generador de inducción de jaula de ardilla (SCIG) de 750 kW, 690 V, 50 Hz, 1522 rpm, η = 87 %, cos φ = 0,89 es accionado por una turbina
        eólica a 1513 rpm. ¿Cuánto valdrán la potencia entregada a la red y el factor de potencia en ese punto? Las pérdidas rotacionales valen 89,7 kW
        y se admite que las eléctricas rotóricas y estatóricas son iguales.
      </p>
    ),
    steps: [
      {
        tex: r`I_{1n} = \frac{750\,000}{\sqrt3\cdot 690\cdot 0{,}89} \approx 705\ \text{A},\quad n_{2n} = 1\,500 - 1\,522 = -22\ \text{rpm}`,
        say: "La potencia de placa de un generador es la eléctrica que entrega; su deslizamiento es negativo.",
      },
      {
        tex: r`P_{mi} = P_{eje} + P_{rot} = -\frac{750}{0{,}87} + 89{,}7 \approx -772{,}4\ \text{kW}`,
        say: "La turbina da la potencia de placa entre el rendimiento; le quitamos las rotacionales.",
        note: "En los apuntes el rendimiento aparece como 97 %, pero la cuenta está hecha con el 87 % del enunciado.",
      },
      {
        tex: r`M_{in} = \frac{P_{mi}}{\Omega} = \frac{-772{,}4\cdot 10^3}{2\pi\cdot 1\,522/60} \approx -4\,846\ \text{N}\cdot\text{m}`,
        say: "Calculamos el par nominal.",
      },
      {
        tex: r`n_2 = 1\,500 - 1\,513 = -13\ \text{rpm},\quad M_i = M_{in}\,\frac{n_2}{n_{2n}} = \frac{-13}{-22}\cdot(-4\,846) \approx -2\,863{,}5\ \text{N}\cdot\text{m}`,
        say: "Con la característica recta el par es proporcional a n2.",
        note: "Los apuntes ponen rpm como unidad de este par; son N·m.",
      },
      {
        tex: r`P_{mi} = M_i\,\Omega = -2\,863{,}5\cdot\frac{2\pi\cdot 1\,513}{60} \approx -453{,}7\ \text{kW}`,
        say: "Pasamos el par a potencia con la nueva velocidad.",
      },
      {
        tex: r`P_{cu2} = P_{mi}\,\frac{n_2}{n} = \frac{-13}{1\,513}\cdot(-453{,}7) \approx 3{,}9\ \text{kW}`,
        say: "Calculamos las pérdidas del rotor, iguales a las del estátor.",
      },
      {
        tex: r`P_1 = P_{mi} + 2P_{cu} \approx -453{,}7 + 7{,}8 = -445{,}9\ \text{kW}`,
        say: "Sumamos las pérdidas: la red recibe 445,9 kW.",
      },
      {
        tex: r`I_1 = I_{1n}\,\frac{n_2}{n_{2n}} = \frac{13}{22}\cdot 705 \approx 416{,}7\ \text{A},\quad S_1 \approx 498\ \text{kVA},\quad \cos\varphi = \frac{445{,}9}{498} \approx 0{,}895`,
        say: "La corriente también es proporcional a n2; con ella sacamos la aparente y el factor de potencia.",
        fig: { from: 0 },
      },
    ],
    answer: "445,9 kW con factor de potencia 0,895",
    answerTex: r`P_{red} \approx 445{,}9\ \text{kW},\quad \cos\varphi \approx 0{,}895`,
  },
  {
    title: "Potencia cedida por un DFIG desde la corriente del rotor",
    level: "reto",
    lesson: 5,
    source: "Problemas de clase; D.8",
    kind: EOLICO,
    datos: true,
    statement: (
      <p>
        Un generador de inducción doblemente alimentado (DFIG) de seis polos, accionado por una turbina eólica, se encuentra funcionando en una red de 690
        V, 50 Hz, con factor de potencia 1. Si la corriente por el convertidor rotórico (RSC) vale 290,2 A a 9 Hz y se sabe que la velocidad del DFIG es
        superior a la de sincronismo, ¿cuánto vale la potencia cedida por el mismo? La reactancia magnetizante es igual a 3,28 Ω y las de dispersión de
        estátor y rotor, 0,08 Ω. Se desprecian las resistencias de los devanados.
      </p>
    ),
    steps: [
      {
        tex: r`f_2 = |s|\,f_1 \;\Rightarrow\; |s| = \frac{9}{50} = 0{,}18;\quad n > n_1 \;\Rightarrow\; s = -0{,}18`,
        say: "La frecuencia del rotor da el tamaño del deslizamiento; por encima del sincronismo es negativo.",
      },
      {
        tex: r`E_0 = X_m\,I_2' = 3{,}28\cdot 290{,}2 \approx 951{,}9\ \text{V},\quad U_1 = \frac{690}{\sqrt3} \approx 398{,}4\ \text{V}`,
        say: "La corriente del rotor en la magnetizante equivale a una fuente E0 detrás de Xm.",
      },
      {
        tex: r`\cos\varphi = 1:\quad E_0^2 = U_1^2 + \left[(X_m + X_1)\,I_1\right]^2 \;\Rightarrow\; I_1 = \frac{\sqrt{951{,}9^2 - 398{,}4^2}}{3{,}36} \approx 257{,}3\ \text{A}`,
        say: "Con factor de potencia 1, la caída en Xm y X1 va a noventa grados de la tensión.",
      },
      {
        tex: r`P_1 = \sqrt3\cdot 690\cdot 257{,}3\cdot 1 \approx 307{,}5\ \text{kW}`,
        say: "Calculamos la potencia que da el estátor.",
      },
      {
        tex: r`P_{red} = P_1 - P_{RSC},\ P_{RSC} = s\,P_a = s\,P_1 \;\Rightarrow\; P_{red} = (1 - s)\,P_1 = 1{,}18\cdot 307{,}5 \approx 362{,}8\ \text{kW}`,
        say: "Por encima del sincronismo el rotor también entrega potencia a la red a través del convertidor.",
        fig: { from: 0 },
      },
    ],
    answer: "362,8 kW",
    answerTex: r`P_{red} \approx 362{,}8\ \text{kW}`,
  },
  {
    title: "Potencia y frecuencia del convertidor del rotor",
    level: "medio",
    lesson: 6,
    source: "Problemas de clase; D.9",
    kind: EOLICO,
    datos: true,
    statement: (
      <p>
        La velocidad del viento que mueve una turbina eólica de 1,5 MW es 10 m/s. A dicha velocidad, la turbina, de 30 m de diámetro, funciona con una
        velocidad específica (Tip-Speed Ratio) constante de 8,1. La turbina acciona un DFIG tetrapolar por medio de un sistema de transmisión de relación
        1:33,5, que suministra 935,2 kW a una red de 50 Hz, con factor de potencia 1. ¿Cuánto valen la potencia activa procesada por el RSC y su
        frecuencia en tales condiciones? Se desprecian las resistencias de los devanados y las pérdidas del convertidor.
      </p>
    ),
    steps: [
      {
        tex: r`\lambda = \frac{\omega_T\,R}{v}:\quad 8{,}1 = \frac{\omega_T\cdot 15}{10} \;\Rightarrow\; \omega_T = 5{,}4\ \text{rad/s} \;\Rightarrow\; n_T \approx 51{,}6\ \text{rpm}`,
        say: "La velocidad específica relaciona la velocidad de la punta de la pala con la del viento.",
      },
      {
        tex: r`n = n_T\cdot 33{,}5 \approx 1\,727{,}5\ \text{rpm}`,
        say: "La multiplicadora sube la velocidad 33,5 veces.",
      },
      {
        tex: r`n_1 = 1\,500\ \text{rpm},\quad s = \frac{1\,500 - 1\,727{,}5}{1\,500} \approx -0{,}152`,
        say: "Tetrapolar: el sincronismo está en 1 500 rpm y el deslizamiento sale negativo.",
      },
      {
        tex: r`P_{red} = (1 - s)\,P_1 \;\Rightarrow\; P_1 = \frac{935{,}2}{1{,}152} \approx 812\ \text{kW},\quad P_{RSC} = s\,P_1 \approx -123{,}1\ \text{kW}`,
        say: "Separamos lo que entrega el estátor de lo que pasa por el convertidor del rotor.",
        note: "Los apuntes llaman a esta potencia P_GSC; sin pérdidas en el convertidor, la del RSC y la del GSC son la misma.",
      },
      {
        tex: r`f_2 = |s|\,f_1 \approx 0{,}152\cdot 50 \approx 7{,}6\ \text{Hz}`,
        say: "La frecuencia del rotor es la de la red por el deslizamiento.",
        fig: { from: 0 },
      },
    ],
    answer: "123,1 kW entregados por el rotor a 7,6 Hz",
    answerTex: r`P_{RSC} \approx 123{,}1\ \text{kW (entregados)},\quad f_2 \approx 7{,}6\ \text{Hz}`,
  },
  {
    title: "Frecuencia y tensión del RSC al bajar el viento",
    level: "reto",
    lesson: 5,
    source: "Problemas de clase; D.10",
    kind: EOLICO,
    datos: true,
    statement: (
      <p>
        Un DFIG hexapolar de 690 V, 50 Hz, accionado por una turbina eólica y conectado a una red de su tensión y frecuencia nominales, reduce la potencia
        inyectada en la red desde 935,2 kW, cuando la velocidad del viento era 10 m/s, hasta 394,5 kW. La velocidad nominal de la turbina, de diámetro
        35 m, es 11,7 m/s y su velocidad específica (Tip-Speed Ratio) óptima, 8,4. Las pérdidas rotacionales se consideran constantes, iguales a 54,7 kW
        y la conexión entre turbina y generador se lleva a cabo por medio de sistema de transmisión de relación 1:47,6. Sabiendo que el DFIG funciona con
        factor de potencia 1 y que la tensión rotórica nominal es 1860 V, ¿cuánto valen la frecuencia y la tensión del RSC? La reactancia magnetizante es
        igual a 3,13 Ω y las de dispersión de estátor y rotor, 0,08 Ω. Se desprecian las resistencias de los devanados y las pérdidas del convertidor.
      </p>
    ),
    steps: [
      {
        tex: r`P_{eje} = P_{red} + P_{rot}:\quad 935{,}2 + 54{,}7 = 989{,}9\ \text{kW};\quad 394{,}5 + 54{,}7 = 449{,}2\ \text{kW}`,
        say: "Sin pérdidas eléctricas, la turbina da lo que llega a la red más las pérdidas rotacionales.",
      },
      {
        tex: r`P \sim v^3:\quad v_2 = 10\cdot\left(\frac{449{,}2}{989{,}9}\right)^{1/3} \approx 7{,}68\ \text{m/s}`,
        say: "Con la velocidad específica óptima, la potencia de la turbina va con el cubo del viento.",
      },
      {
        tex: r`\omega_T = \frac{\lambda\,v}{R} = \frac{8{,}4\cdot 7{,}68}{17{,}5} \approx 3{,}69\ \text{rad/s} \;\Rightarrow\; n_T \approx 35{,}2\ \text{rpm} \;\Rightarrow\; n = 35{,}2\cdot 47{,}6 \approx 1\,676{,}6\ \text{rpm}`,
        say: "La velocidad específica fija el giro de la turbina; la multiplicadora lo sube 47,6 veces.",
      },
      {
        tex: r`s = \frac{1\,500 - 1\,676{,}6}{1\,500} \approx -0{,}118 \;\Rightarrow\; f_2 = |s|\cdot 50 \approx 5{,}9\ \text{Hz}`,
        say: "Con el sincronismo de 1 500 rpm sacamos el deslizamiento y la frecuencia del rotor.",
        note: "El enunciado dice hexapolar, pero los apuntes resuelven con dos pares de polos, y solo así cuadra la velocidad de 1 676,6 rpm.",
      },
      {
        tex: r`P_1 = \frac{P_{red}}{1 - s} = \frac{394{,}5}{1{,}118} \approx 352{,}9\ \text{kW},\quad I_1 = \frac{352{,}9\cdot 10^3}{\sqrt3\cdot 690} \approx 295{,}3\ \text{A}`,
        say: "Separamos la potencia del estátor y calculamos su corriente con factor de potencia 1.",
      },
      {
        tex: r`\underline{E}_1 = \underline{U}_1 + jX_1\,\underline{I}_1 = 398{,}4 + j\,0{,}08\cdot 295{,}3 \approx 399\angle 3{,}4^\circ\ \text{V},\quad \underline{I}_m = \frac{\underline{E}_1}{jX_m} \approx 127{,}5\angle{-86{,}6^\circ}\ \text{A}`,
        say: "Calculamos la tensión de la rama magnetizante y su corriente.",
      },
      {
        tex: r`\underline{I}_2' = \underline{I}_1 + \underline{I}_m \approx 328{,}5\angle{-22{,}8^\circ}\ \text{A},\quad \underline{U}_2' = \underline{E}_1 + jX_2'\,\underline{I}_2' \approx 411{,}35\angle 6{,}7^\circ\ \text{V} \;\Rightarrow\; \sqrt3\,U_2' \approx 712{,}5\ \text{V}`,
        say: "Sumamos las corrientes y la caída en el rotor: es la tensión del rotor a 50 Hz, referida al estátor.",
      },
      {
        tex: r`\sqrt3\,U_{2s}' = |s|\cdot 712{,}5 \approx 83{,}9\ \text{V};\quad U_{RSC} = 83{,}9\cdot\frac{1\,860}{690} \approx 226{,}1\ \text{V}`,
        say: "La tensión real del rotor es la de 50 Hz por el deslizamiento; la pasamos al lado del rotor con la relación de tensiones.",
        fig: { from: 0 },
      },
    ],
    answer: "5,9 Hz y unos 226 V",
    answerTex: r`f_2 \approx 5{,}9\ \text{Hz},\quad U_{RSC} \approx 226\ \text{V}`,
  },
];

const ask = (t: string, then: string, at: number) => ({ t, then, at });

export const APUNTES_FIGURES: (ExerciseFigure | null)[] = [
  cadena({
    label: "Alternador de 16 MVA en una red de potencia infinita",
    title: [{ t: "16 MVA; 6 000 V; red de potencia infinita" }],
    e0: [ask("E_0 = ?", "1,57 o 0,81 p.u.", 4), ask("E_0' = ?", "E_0' ≈ 1,166 p.u.", 6)],
    tramos: [{ slots: [{ t: "X_s = 1,5 p.u." }] }],
    nodes: [[{ t: "U = 6 000 V" }]],
    current: [{ t: "I = 770 A; P = 6,4 MW" }, ask("Q = ?", "Q = ±4,8 Mvar", 2)],
  }),
  cadena({
    label: "Alternador de 200 MVA en una red de potencia infinita",
    title: [{ t: "200 MVA; cos φ = 0,8; red de potencia infinita" }],
    e0: [ask("E_0 = ?", "1,82 o 0,91 p.u.", 4), ask("E_0 máx = ?", "E_0 máx ≈ 2,06 p.u.", 5)],
    tramos: [{ slots: [{ t: "X_s = 1,3 p.u." }] }],
    nodes: [[{ t: "U = 1 p.u." }]],
    current: [{ t: "128 MW; ±96 Mvar" }, ask("Q máx = ?", "0,53 y 0,73 p.u.", 10)],
  }),
  cadena({
    label: "Alternador de 900 kVA en una red de potencia infinita",
    title: [{ t: "690 V; 900 kVA; cos φn = 0,8" }, { t: "E_0 = 1,7 p.u. con la P máxima" }],
    e0: [ask("E_0 máx = ?", "E_0 máx ≈ 2,13 p.u.", 2)],
    tramos: [{ slots: [ask("X_s = ?", "X_s ≈ 1,37 p.u.", 1)] }],
    nodes: [[{ t: "U = 1 p.u." }]],
    current: [ask("Q máx = ?", "Q máx ≈ 0,82 p.u.", 4)],
  }),
  cadena({
    label: "Generador de cogeneración en una red de potencia infinita",
    title: [{ t: "Generador para cogeneración" }, { t: "20 MW con 0,8 ind.; 10 MW con 20 Mvar" }],
    e0: [ask("E_0 máx = ?", "E_0 máx ≈ 2,28 p.u.", 3)],
    tramos: [{ slots: [{ t: "X_s = 1,5 p.u." }] }],
    nodes: [[{ t: "U = 1 p.u." }]],
    current: [ask("S_n; cos φn = ?", "25 MVA; 0,76", 5)],
  }),
  cadena({
    label: "Generador de 20 MVA con transformador hasta la red",
    title: [{ t: "20 MVA; cos φ = 0,8; transformador de 20 MVA" }],
    e0: [{ t: "E_0 = 1,8 p.u." }, ask("E_0 máx = ?", "E_0 máx ≈ 2,06 p.u.", 5)],
    tramos: [{ slots: [{ t: "X_s = 1,3 p.u." }] }, { slots: [{ t: "x_cc = 0,1 p.u." }] }],
    nodes: [[ask("cos φ_b = ?", "cos φ_b ≈ 0,93", 4)], [{ t: "U = 1 p.u." }]],
    current: [{ t: "17 MW; luego 14 MW" }, ask("I = ?", "I ≈ 0,886 p.u.", 3), ask("Q máx = ?", "Q máx ≈ 0,58 p.u.", 7)],
  }),
  cadena({
    label: "Alternador de 350 MVA con transformador hasta la red",
    title: [{ t: "350 MVA; 20 kV; transformador 20/400 kV" }],
    e0: [ask("E_0 máx = ?", "E_0 máx ≈ 2,31 p.u.", 3)],
    tramos: [{ slots: [{ t: "X_s = 1,5 p.u." }] }, { slots: [{ t: "x_cc = 0,13 p.u." }] }],
    nodes: [[{ t: "0,8 ind. a 0,9 cap." }, ask("U_b = ?", "U_b ≈ 1,073", 2)], [{ t: "U = 1 p.u." }]],
    current: [{ t: "I = I_n" }, ask("cos φn = ?", "cos φn ≈ 0,72", 5)],
  }),
  cadena({
    label: "Generador unido a la red por dos líneas en paralelo",
    title: [{ t: "Dos líneas de 0,6 p.u. en paralelo" }],
    e0: [ask("E_0 = ?", "E_0 ≈ 1,31 p.u.", 4)],
    tramos: [{ slots: [{ t: "X_s = 0,9 p.u." }] }, { slots: [{ t: "X_L/2 = 0,3 p.u." }] }],
    nodes: [[ask("U_b = ?", "U_b ≈ 0,954 p.u.", 2)], [{ t: "U = 1 p.u." }]],
    current: [{ t: "I = I_n; cos φ_b = 1" }, ask("¿sincronismo?", "lo pierde", 9)],
  }),
  cadena({
    label: "Generador, transformador y red equivalente del problema B.2",
    title: [{ t: "300 MVA; 24/400 kV; S_cc = 30 000 MVA" }],
    e0: [{ t: "E_0" }],
    tramos: [{ slots: [{ t: "X_s = 1,6" }] }, { slots: [{ t: "x_cc = 0,13" }] }, { slots: [{ t: "X_eq = 0,01" }] }],
    nodes: [[{ t: "cos φ_b = 1" }, ask("U_b = ?", "U_b ≈ 0,994", 2)], [{ t: "U_r" }], [{ t: "U = 1 p.u." }]],
    current: [{ t: "I = 0,8 p.u." }, ask("P; Q = ?", "0,795; −0,083 p.u.", 4)],
  }),
  cadena({
    label: "Generador de 18 MVA unido a la red por una línea",
    title: [{ t: "18 MVA; 13 kV; red de potencia infinita" }],
    e0: [ask("E_0 = ?", "E_0 ≈ 1,87 p.u.", 4)],
    tramos: [{ slots: [{ t: "X_s = 1,4 p.u." }] }, { slots: [{ t: "X_L = 3,75 Ω" }] }],
    nodes: [[{ t: "U_b = 13 kV" }], [{ t: "U = 13 kV" }]],
    current: [{ t: "I = I_n" }, ask("P; Q = ?", "0,98; −0,2 p.u.", 5)],
  }),
  cadena({
    label: "Generador de 150 MVA con transformador hasta la red",
    title: [{ t: "150 MVA; 20 kV; transformador 20/220 kV" }],
    e0: [{ t: "E_0" }],
    tramos: [{ slots: [{ t: "X_s = 1,2 p.u." }] }, { slots: [{ t: "x_cc = 0,14 p.u." }] }],
    nodes: [[ask("U_b = ?", "U_b ≈ 1,09 p.u.", 2), ask("cos φ_b = ?", "cos φ_b ≈ 0,734", 3)], [{ t: "U = 1 p.u." }]],
    current: [{ t: "I = I_n; Q = 90 Mvar" }, ask("I con cos φ_b = 1 = ?", "I ≈ 0,8 p.u.", 5)],
  }),
  cadena({
    label: "Generador de 350 MVA con transformador de 20/220 kV",
    title: [{ t: "350 MVA; 20 kV; transformador 20/220 kV" }],
    e0: [{ t: "E_0" }],
    tramos: [{ slots: [{ t: "X_s = 1,2 p.u." }] }, { slots: [{ t: "x_cc = 0,15 p.u." }] }],
    nodes: [[ask("U_b = ?", "1,076 o 0,933 p.u.", 3)], [{ t: "U = 1 p.u." }]],
    current: [{ t: "224 MW; 735 A" }, ask("P_T; cos φ = ?", "262 MW; 0,83", 5)],
  }),
  motorEq({
    label: "Circuito equivalente del generador de jaula",
    title: [{ t: "SCIG; 6 polos; 690 V; 50 Hz" }],
    u1: [{ t: "U_1" }],
    r1: [{ t: "R_1" }],
    x1: [{ t: "X_1" }],
    xm: [{ t: "X_m" }],
    x2: [{ t: "X′_2" }],
    r2: [{ t: "R′_2/s" }],
    i1: [{ t: "I_1 = 1 137 A" }],
    extra: [{ t: "P_T = 1 358,7 kW" }, { t: "Q = 532,5 kvar" }, ask("n = ?", "n ≈ 1 015 r/min", 5)],
  }),
  motorEq({
    label: "Circuito equivalente del generador de jaula de 750 kW",
    title: [{ t: "SCIG; 750 kW; 690 V; 1 522 r/min" }],
    u1: [{ t: "U_1" }],
    r1: [{ t: "R_1" }],
    x1: [{ t: "X_1" }],
    xm: [{ t: "X_m" }],
    x2: [{ t: "X′_2" }],
    r2: [{ t: "R′_2/s" }],
    i1: [ask("I_1 = ?", "I_1 ≈ 416,7 A", 8)],
    extra: [{ t: "n = 1 513 r/min" }, ask("P = ?", "P ≈ 445,9 kW", 7), ask("cos φ = ?", "cos φ ≈ 0,895", 8)],
  }),
  motorEq({
    label: "Circuito equivalente del DFIG de seis polos",
    title: [{ t: "DFIG; 6 polos; 690 V; 50 Hz; cos φ = 1" }],
    u1: [{ t: "U_1 = 690/√3 V" }],
    r1: [{ t: "R_1 = 0" }],
    x1: [{ t: "X_1 = 0,08 Ω" }],
    xm: [{ t: "X_m = 3,28 Ω" }],
    x2: [{ t: "X′_2 = 0,08 Ω" }],
    r2: [{ t: "rotor con RSC" }],
    i1: [ask("I_1 = ?", "I_1 ≈ 257,3 A", 3)],
    i2: [{ t: "I′_2 = 290,2 A; 9 Hz" }],
    extra: [ask("P_red = ?", "P_red ≈ 362,8 kW", 5)],
  }),
  placa({
    label: "Datos de la turbina y del DFIG",
    heading: "Turbina y DFIG",
    title: [{ t: "Turbina de 1,5 MW con DFIG" }],
    filas: [
      { t: "Turbina: D = 30 m" },
      { t: "Viento 10 m/s; λ = 8,1" },
      { t: "Multiplicadora 1:33,5" },
      { t: "DFIG de 4 polos; 50 Hz" },
      { t: "P_red = 935,2 kW; cos φ = 1" },
    ],
    pedido: [
      ask("n = ?", "n ≈ 1 727,5 r/min", 2),
      ask("s = ?", "s ≈ −0,152", 3),
      ask("P_RSC = ?", "P_RSC ≈ 123,1 kW", 4),
      ask("f_2 = ?", "f_2 ≈ 7,6 Hz", 5),
    ],
  }),
  motorEq({
    label: "Circuito equivalente del DFIG con la tensión del rotor",
    title: [{ t: "DFIG; 690 V; 50 Hz; cos φ = 1; U_2n = 1 860 V" }],
    u1: [{ t: "U_1 = 690/√3 V" }],
    r1: [{ t: "R_1 = 0" }],
    x1: [{ t: "X_1 = 0,08 Ω" }],
    xm: [{ t: "X_m = 3,13 Ω" }],
    x2: [{ t: "X′_2 = 0,08 Ω" }],
    r2: [{ t: "rotor con RSC" }],
    i1: [ask("I_1 = ?", "I_1 ≈ 295,3 A", 5)],
    im: [ask("I_m = ?", "I_m ≈ 127,5 A", 6)],
    i2: [ask("I′_2 = ?", "I′_2 ≈ 328,5 A", 7)],
    extra: [{ t: "P_red: 935,2 a 394,5 kW" }, ask("f_2 = ?", "f_2 ≈ 5,9 Hz", 4), ask("U_RSC = ?", "U_RSC ≈ 226 V", 8)],
  }),
];
