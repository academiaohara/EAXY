import type { ExerciseFigure, ExerciseSpec } from "../ExerciseSheet";
import { curva, motorEq, placa } from "./motores-apuntes-figuras";

/**
 * Problemas de Motores I de los apuntes de la asignatura (`Apuntes/Máquinas eléctricas/Primer parcial/C`): los de
 * clase C.1 a C.5 y los propuestos C.1 a C.7. El enunciado es el de los apuntes y la resolución sigue su mismo camino,
 * con la ecuación en símbolos antes de los números; las erratas se corrigen y se avisan en una nota. Van ordenados por
 * tipo de problema (`kind`).
 */

const r = String.raw;
const EQUIVALENTE = "Circuito equivalente y reparto de corrientes";
const BALANCE = "Balance de potencias y velocidad";
const RECTA = "Nuevo punto en la característica mecánica recta";
const ARRANQUE = "Arranque según la conexión";
const NM = r`\ \text{N}\cdot\text{m}`;

export const APUNTES_EXERCISES: ExerciseSpec[] = [
  // ── Circuito equivalente ──────────────────────────────────────────────
  {
    title: "Par, potencia y corriente con el circuito equivalente",
    level: "reto",
    lesson: 2,
    source: "Problemas de clase; C.1",
    kind: EQUIVALENTE,
    datos: true,
    statement: (
      <>
        <p>
          Los parámetros del circuito equivalente de un motor trifásico de jaula de ardilla tetrapolar de 400 V, 50 Hz, son los siguientes: R
          <sub>1</sub> = 0,3 Ω; X<sub>1</sub> = 1 Ω; R′<sub>2</sub> = 0,25 Ω; X′<sub>2</sub> = 1 Ω; X<sub>m</sub> = 20 Ω. Las pérdidas mecánicas y
          magnéticas pueden despreciarse. Calcúlese:
        </p>
        <p>a. Potencia y par desarrollados y corriente consumida por el motor cuando el deslizamiento vale 0,02.</p>
        <p>b. Par y corriente de arranque directo.</p>
      </>
    ),
    steps: [
      {
        part: "a) Deslizamiento 0,02",
        tex: r`U_{th} = \frac{400}{\sqrt3}\left|\frac{jX_m}{\underline{Z}_1 + jX_m}\right| = \frac{400}{\sqrt3}\left|\frac{j\,20}{0{,}3 + j\,21}\right| \approx 219{,}9\ \text{V}`,
        say: "Sustituimos la red, el estátor y la rama magnetizante por su equivalente de Thévenin visto desde el rotor.",
      },
      {
        tex: r`\underline{Z}_{th} = \frac{\underline{Z}_1\cdot jX_m}{\underline{Z}_1 + jX_m} = \frac{(0{,}3 + j)\cdot j\,20}{0{,}3 + j\,21} \approx 0{,}272 + j\,0{,}956\ \Omega`,
        say: "Calculamos la impedancia de Thévenin: la del estátor en paralelo con la reactancia magnetizante.",
      },
      {
        tex: r`n = n_1(1 - s) = \frac{60\cdot 50}{2}\cdot 0{,}98 = 1\,470\ \text{rpm}`,
        say: "Tetrapolar son dos pares de polos: el sincronismo está en 1 500 rpm y le quitamos el deslizamiento.",
      },
      {
        tex: r`I_2' = \frac{U_{th}}{\sqrt{(R_{th} + R_2'/s)^2 + (X_{th} + X_2')^2}} = \frac{219{,}9}{\sqrt{12{,}77^2 + 1{,}956^2}} \approx 17\ \text{A}`,
        say: "Calculamos la corriente del rotor, reducida al estátor, con el circuito de Thévenin.",
      },
      {
        tex: r`P_{mi} = 3R_2'\,\frac{1 - s}{s}\,I_2'^2 = 3\cdot 0{,}25\cdot 49\cdot 17^2 \approx 10{,}65\ \text{kW}`,
        say: "La potencia desarrollada es la que se disipa en la resistencia de carga del rotor.",
      },
      {
        tex: r`M_i = \frac{P_{mi}}{\Omega} = \frac{10\,650}{2\pi\cdot 1\,470/60} \approx 69{,}2${NM}`,
        say: "Dividimos entre la velocidad angular del rotor para tener el par.",
      },
      {
        tex: r`\underline{E}_1 = \left(\frac{R_2'}{s} + jX_2'\right)\underline{I}_2' = (12{,}5 + j)\cdot 17 \approx 213{,}2\angle 4{,}6^\circ\ \text{V}`,
        say: "Tomamos la corriente del rotor como referencia y calculamos la tensión en la rama magnetizante.",
      },
      {
        tex: r`\underline{I}_m = \frac{\underline{E}_1}{jX_m} \approx 10{,}66\angle{-85{,}4^\circ};\quad \underline{I}_1 = \underline{I}_2' + \underline{I}_m \approx 17{,}86 - j\,10{,}63 \;\Rightarrow\; I_1 \approx 20{,}8\ \text{A}`,
        say: "Sumamos la corriente magnetizante a la del rotor para tener la que consume el motor.",
        fig: { from: 0 },
      },
      {
        part: "b) Arranque directo",
        tex: r`s = 1:\quad I_{2a}' = \frac{219{,}9}{\sqrt{(0{,}272 + 0{,}25)^2 + 1{,}956^2}} \approx 108{,}6\ \text{A}`,
        say: "En el arranque el rotor está parado: ponemos el deslizamiento igual a 1.",
      },
      {
        tex: r`M_a = \frac{3}{\Omega_1}\,\frac{R_2'}{s}\,I_{2a}'^2 = \frac{3\cdot 0{,}25\cdot 108{,}6^2}{2\pi\cdot 1\,500/60} \approx 56{,}3${NM}`,
        say: "Con el rotor parado calculamos el par con la potencia que cruza el entrehierro y la velocidad de sincronismo.",
      },
      {
        tex: r`\underline{E}_1 = (0{,}25 + j)\cdot 108{,}6 \approx 112\angle 76^\circ\ \text{V},\quad \underline{I}_m = \frac{\underline{E}_1}{jX_m} \approx 5{,}6\angle{-14^\circ}\ \text{A}`,
        say: "Repetimos el cálculo de la corriente magnetizante con el rotor parado.",
        note: "En los apuntes sale 5,4 A; 112 entre 20 da 5,6 A. La corriente de arranque, 114 A, no cambia.",
      },
      {
        tex: r`\underline{I}_{1a} = \underline{I}_{2a}' + \underline{I}_m \;\Rightarrow\; I_{1a} \approx 114\ \text{A}`,
        say: "Sumamos las dos corrientes: es más de cinco veces la de funcionamiento.",
        fig: { from: 8 },
      },
    ],
    answer: "10,65 kW, 69,2 N·m y 20,8 A; en el arranque, 56,3 N·m y 114 A",
    answerTex: r`P_{mi} \approx 10{,}65\ \text{kW},\ M_i \approx 69{,}2${NM},\ I_1 \approx 20{,}8\ \text{A};\quad M_a \approx 56{,}3${NM},\ I_{1a} \approx 114\ \text{A}`,
  },
  {
    title: "Más corriente magnetizante tras rectificar el rotor",
    level: "medio",
    lesson: 5,
    source: "Problemas de clase; C.2",
    kind: EQUIVALENTE,
    datos: true,
    statement: (
      <>
        <p>
          Después de rectificar la superficie exterior del rotor de un motor asíncrono de 45 kW, 400 V, 82 A, cos φ = 0,86, dañado como consecuencia
          de un accidente, el entrehierro aumenta ligeramente, de modo que la corriente magnetizante pasa de 38,8 A a 52,6 A.
        </p>
        <p>a. ¿A qué velocidad girará el motor reparado cuando desarrolle 45 kW?</p>
        <p>b. ¿Qué corriente consumirá? ¿Cuál será el factor de potencia?</p>
      </>
    ),
    steps: [
      {
        part: "a) Velocidad del motor reparado",
        tex: r`\underline{I}_1 = \underline{I}_2' + \underline{I}_m:\quad 82\,(0{,}86 - j\,0{,}51) = \underline{I}_2' - j\,38{,}8`,
        say: "Antes de la reparación separamos la corriente en la del rotor y la magnetizante, que va a noventa grados de la tensión.",
      },
      {
        tex: r`\underline{I}_2' = 70{,}52 - j\,41{,}82 + j\,38{,}8 = 70{,}52 - j\,3{,}02\ \text{A}`,
        say: "Despejamos la corriente del rotor reducida al estátor.",
      },
      {
        tex: r`P_{mi} = 3R_2'\,\frac{1 - s}{s}\,I_2'^2 = 45\ \text{kW}\ \text{antes y después} \;\Rightarrow\; \text{mismo } s \text{ y misma } \underline{I}_2'`,
        say: "La potencia desarrollada es la misma y el rotor eléctricamente no cambia: se repiten el deslizamiento y la corriente del rotor.",
        note: "Se desprecia la caída en el estátor, así que la tensión del rotor no cambia con la reparación.",
      },
      {
        tex: r`s_d = s_a \;\Rightarrow\; n_d = n_a`,
        say: "Con el mismo deslizamiento gira a la misma velocidad que antes del accidente.",
        fig: { from: 0 },
      },
      {
        part: "b) Corriente y factor de potencia",
        tex: r`\underline{I}_1^* = \underline{I}_2' + \underline{I}_m^* = 70{,}52 - j\,3{,}02 - j\,52{,}6 = 70{,}52 - j\,55{,}62\ \text{A}`,
        say: "Sumamos la nueva corriente magnetizante, también a noventa grados.",
      },
      {
        tex: r`I_1^* = \sqrt{70{,}52^2 + 55{,}62^2} \approx 90\ \text{A},\quad \cos\varphi^* = \frac{70{,}52}{90} \approx 0{,}785`,
        say: "Calculamos el módulo y el factor de potencia: consume más corriente y con peor factor de potencia.",
        fig: { from: 4 },
      },
    ],
    answer: "A la misma velocidad que antes; 90 A con factor de potencia 0,785",
    answerTex: r`n_d = n_a;\quad I_1^* \approx 90\ \text{A},\ \cos\varphi^* \approx 0{,}785`,
  },
  {
    title: "Plena y media carga con los datos de la placa",
    level: "medio",
    lesson: 3,
    source: "Problemas de clase; C.3",
    kind: EQUIVALENTE,
    datos: true,
    statement: (
      <>
        <p>
          Para el motor de 200 kW con la placa de características de la Fig. 1, determine la potencia consumida y la corriente estatórica a plena y media
          carga, cuando se alimenta a 690 V. Asimismo, calcule el valor del factor de potencia a media carga.
        </p>
        <p>Placa (fila de 690 V): 690 V Y; 50 Hz; 200 kW; 1487 r/min; 203 A; cos φ = 0,86; rendimiento 96 %.</p>
      </>
    ),
    steps: [
      {
        part: "a) Plena carga",
        tex: r`U_1 = E_1,\quad \cos\varphi_2 = 1,\quad P = k\,s`,
        say: "Despreciamos la impedancia del estátor y tomamos el rotor como resistivo: la potencia es proporcional al deslizamiento.",
      },
      {
        tex: r`P_1 = \frac{P}{\eta} = \frac{200}{0{,}96} \approx 208{,}3\ \text{kW}\quad \left(\sqrt3\cdot 690\cdot 203\cdot 0{,}86 \approx 208{,}6\ \text{kW}\right)`,
        say: "Calculamos la potencia consumida con el rendimiento; con los datos eléctricos de la placa sale casi lo mismo.",
      },
      {
        tex: r`\underline{I}_{1n} = \underline{I}_{2n}' + \underline{I}_m = 203\,(0{,}86 - j\,0{,}51)\ \text{A}`,
        say: "Separamos la corriente nominal en la parte activa y la reactiva.",
      },
      {
        tex: r`I_{2n}' = 203\cdot 0{,}86 \approx 174{,}6\ \text{A},\quad I_m = 203\cdot 0{,}51 \approx 103{,}6\ \text{A}`,
        say: "Como el rotor es resistivo, toda la parte activa es corriente del rotor y la reactiva es la magnetizante.",
        fig: { from: 0 },
      },
      {
        part: "b) Media carga",
        tex: r`P = 100\ \text{kW}:\quad s = \frac{s_n}{2} \;\Rightarrow\; I_2' = \frac{I_{2n}'}{2}`,
        say: "A media carga el deslizamiento es la mitad y, con la tensión fija, también la corriente del rotor.",
      },
      {
        tex: r`\underline{I}_1 = \frac{174{,}6}{2} - j\,103{,}6 \approx 135{,}5\angle{-50^\circ}\ \text{A}`,
        say: "La corriente magnetizante no cambia: la sumamos a la mitad de la del rotor.",
      },
      {
        tex: r`\cos\varphi_1 = \cos 50^\circ \approx 0{,}644,\quad P_1 = \sqrt3\cdot 690\cdot 135{,}5\cdot 0{,}644 \approx 104{,}3\ \text{kW}`,
        say: "Calculamos el factor de potencia y la potencia consumida, que es la mitad de la de plena carga.",
        note: "Los apuntes no escriben la potencia a media carga; sale la mitad porque se desprecian las pérdidas del estátor.",
        fig: { from: 4 },
      },
    ],
    answer: "208,3 kW y 203 A a plena carga; 104,3 kW, 135,5 A y factor de potencia 0,644 a media carga",
    answerTex: r`P_1 \approx 208{,}3\ \text{kW},\ I_1 = 203\ \text{A};\quad P_1 \approx 104{,}3\ \text{kW},\ I_1 \approx 135{,}5\ \text{A},\ \cos\varphi_1 \approx 0{,}644`,
  },

  // ── Balance de potencias ──────────────────────────────────────────────
  {
    title: "Velocidad nominal desde el rendimiento",
    level: "basico",
    lesson: 3,
    source: "Problemas propuestos; C.1",
    kind: BALANCE,
    datos: true,
    statement: (
      <>
        <p>
          Un motor trifásico de jaula de ardilla hexapolar tiene las siguientes características nominales: 400 V, 50 Hz, 45 kW, η = 94,2 %, cos φ =
          0,86. Se admite que, en cualquier punto de funcionamiento, las pérdidas eléctricas rotóricas y estatóricas son iguales y que las rotacionales
          son despreciables. Considérese recta la característica mecánica del motor en la zona de funcionamiento.
        </p>
        <p>a) ¿A qué velocidad girará en condiciones nominales?</p>
      </>
    ),
    steps: [
      {
        tex: r`P_{rot} = P_{Fe} + P_{mec} = 0,\quad P_{cu1} = P_{cu2} = P_{cu}`,
        say: "Leemos las hipótesis: sin pérdidas rotacionales y con las del cobre repartidas por igual.",
      },
      {
        tex: r`n_1 = \frac{60f}{p} = \frac{60\cdot 50}{3} = 1\,000\ \text{rpm}`,
        say: "Hexapolar son tres pares de polos: calculamos la velocidad de sincronismo.",
      },
      {
        tex: r`\eta = \frac{P_u}{P_u + 2P_{cu}}:\quad 0{,}942 = \frac{45}{45 + 2P_{cu}} \;\Rightarrow\; P_{cu} \approx 1{,}385\ \text{kW}`,
        say: "En condiciones nominales el eje da la potencia de la placa; despejamos las pérdidas del cobre del rendimiento.",
      },
      {
        tex: r`P_{mi} = P_u = 45\ \text{kW};\quad P_{cu2} = P_{mi}\,\frac{s}{1 - s}:\ 1{,}385 = 45\,\frac{s}{1 - s} \;\Rightarrow\; s \approx 0{,}03`,
        say: "Sin pérdidas rotacionales la potencia mecánica interna es la útil; despejamos el deslizamiento.",
      },
      {
        tex: r`n = n_1(1 - s) = 1\,000\cdot 0{,}97 = 970\ \text{rpm}`,
        say: "Quitamos el deslizamiento a la velocidad de sincronismo.",
        fig: { from: 0 },
      },
    ],
    answer: "970 rpm",
    answerTex: r`n_n = 970\ \text{rpm}`,
  },
  {
    title: "De 60 Hz a 50 Hz sin saturar",
    level: "reto",
    lesson: 5,
    source: "Problemas de clase; C.4",
    kind: BALANCE,
    datos: true,
    statement: (
      <>
        <p>
          Un motor de inducción trifásico tiene las siguientes características nominales: 5 kW, 220 V, 60 Hz, 1710 rpm, 16,75 A. Se desprecia la
          impedancia estatórica y las pérdidas rotacionales se admiten constantes e iguales a 400 W.
        </p>
        <p>a. Calcúlese el rendimiento y el factor de potencia en funcionamiento nominal.</p>
        <p>
          b. Se quiere hacer funcionar a 50 Hz sin que se sature el circuito magnético. ¿Cuál ha de ser la nueva tensión de alimentación? ¿Cuáles
          serán los nuevos valores nominales de velocidad, potencia, rendimiento y factor de potencia?
        </p>
      </>
    ),
    steps: [
      {
        part: "a) Funcionamiento nominal a 60 Hz",
        tex: r`n_1 = \frac{60\cdot 60}{2} = 1\,800\ \text{rpm},\quad n_2 = n_1 - n = 1\,800 - 1\,710 = 90\ \text{rpm}`,
        say: "A 60 Hz y con dos pares de polos el sincronismo está en 1 800 rpm; restamos para tener la velocidad relativa del rotor.",
      },
      {
        tex: r`P_{mi} = P_u + P_{rot} = 5{,}4\ \text{kW},\quad P_{cu2} = P_{mi}\,\frac{s}{1 - s} = P_{mi}\,\frac{n_2}{n} = 5\,400\cdot\frac{90}{1\,710} \approx 284{,}2\ \text{W}`,
        say: "Sumamos las pérdidas rotacionales a la útil y calculamos las del rotor.",
      },
      {
        tex: r`P_1 = P_{mi} + P_{cu2} \approx 5\,684{,}2\ \text{W},\quad \eta = \frac{5\,000}{5\,684{,}2} \approx 88\,\%`,
        say: "Sin impedancia del estátor no hay pérdidas en él: la absorbida es la que cruza el entrehierro.",
      },
      {
        tex: r`\cos\varphi = \frac{P_1}{\sqrt3\,U\,I} = \frac{5\,684{,}2}{\sqrt3\cdot 220\cdot 16{,}75} \approx 0{,}89`,
        say: "Despejamos el factor de potencia con los datos de línea.",
        fig: { from: 0 },
      },
      {
        part: "b) Funcionamiento a 50 Hz",
        tex: r`\Phi^* = \Phi \;\Rightarrow\; \frac{U^*}{f^*} = \frac{U}{f}:\quad U^* = 220\cdot\frac{50}{60} \approx 183{,}3\ \text{V}`,
        say: "Para no saturar, el flujo tiene que ser el mismo: bajamos la tensión en la misma proporción que la frecuencia.",
      },
      {
        tex: r`I_2' = \frac{U_1}{\sqrt{\omega_1^2 L_2^2 + R_2'^2\,n_1^2/n_2^2}} \;\Rightarrow\; I_{2n}'^* = I_{2n}' \;\Rightarrow\; n_{2n}^* = 90\ \text{rpm}`,
        say: "Con la tensión proporcional a la frecuencia, la corriente del rotor solo depende de n2: para la misma corriente nominal, la misma n2.",
      },
      {
        tex: r`n_1^* = 1\,800\cdot\frac{50}{60} = 1\,500\ \text{rpm},\quad n^* = 1\,500 - 90 = 1\,410\ \text{rpm}`,
        say: "Calculamos el nuevo sincronismo y le restamos la misma velocidad relativa.",
      },
      {
        tex: r`M_i = \frac{3}{\Omega_1}\,R_2'\,\frac{n_1}{n_2}\,I_2'^2 \;\Rightarrow\; M_{in}^* = M_{in} \;\Rightarrow\; P_{mi}^* = P_{mi}\,\frac{n^*}{n} = 5\,400\cdot\frac{1\,410}{1\,710} \approx 4{,}45\ \text{kW}`,
        say: "Vemos que el par solo depende de n2 y de la corriente del rotor: es el mismo, y la potencia baja con la velocidad.",
      },
      {
        tex: r`P_u^* = P_{mi}^* - P_{rot} \approx 4{,}05\ \text{kW},\quad P_1^* = P_{mi}^* + P_{cu2} \approx 4\,734{,}2\ \text{W},\quad \eta^* \approx 85{,}5\,\%`,
        say: "Restamos las pérdidas rotacionales, que siguen en 400 W, y sumamos las del rotor, que no cambian.",
      },
      {
        tex: r`\cos\varphi^* = \frac{4\,734{,}2}{\sqrt3\cdot 183{,}3\cdot 16{,}75} \approx 0{,}89`,
        say: "Calculamos el factor de potencia: sale igual que a 60 Hz.",
        fig: { from: 4 },
      },
    ],
    answer: "88 % y 0,89; a 50 Hz, 183,3 V, 1 410 rpm, 4,05 kW, 85,5 % y 0,89",
    answerTex: r`\eta \approx 88\,\%,\ \cos\varphi \approx 0{,}89;\quad U^* \approx 183{,}3\ \text{V},\ n^* = 1\,410\ \text{rpm},\ P^* \approx 4{,}05\ \text{kW},\ \eta^* \approx 85{,}5\,\%`,
  },

  // ── Característica mecánica recta ─────────────────────────────────────
  {
    title: "Pérdidas rotacionales y corriente a 1490 rpm",
    level: "basico",
    lesson: 3,
    source: "Problemas de repaso; 1",
    kind: BALANCE,
    datos: true,
    statement: (
      <>
        <p>
          Un motor trifásico de jaula de ardilla tiene las siguientes características nominales: 75 kW, 400 V, 50 Hz, 1480 rpm, η = 94,96 %, cos φ =
          0,87. Se admite que las pérdidas eléctricas estatóricas y rotóricas son iguales y que tanto el par como la corriente son proporcionales al
          deslizamiento, para valores pequeños de este último. ¿Cuánto valdrán las pérdidas rotacionales en funcionamiento nominal?
        </p>
        <p>Si, alimentado el motor a 400 V, 50 Hz, acciona una carga a 1490 rpm, ¿qué corriente consumirá?</p>
      </>
    ),
    steps: [
      {
        part: "Pérdidas rotacionales",
        tex: r`P_1 = \frac{P_u}{\eta} = \frac{75}{0{,}9496} \approx 78{,}98\ \text{kW}`,
        say: "Calculamos la potencia absorbida con el rendimiento.",
      },
      {
        tex: r`P_{cu1} = P_{cu2} = P_{mi}\,\frac{n_2}{n} \;\Rightarrow\; P_1 = P_{mi}\left(1 + 2\,\frac{20}{1\,480}\right) \;\Rightarrow\; P_{mi} \approx 76{,}9\ \text{kW}`,
        say: "Las pérdidas del rotor dependen de la mecánica interna, y las del estátor son iguales: despejamos la mecánica interna.",
      },
      {
        tex: r`P_{rot} = P_{mi} - P_u \approx 76{,}9 - 75 = 1{,}9\ \text{kW}`,
        say: "Lo que falta hasta la útil son las pérdidas rotacionales.",
        note: "Los apuntes dan 76,95 kW y 1,95 kW por redondear el deslizamiento.",
      },
      {
        part: "Corriente a 1490 rpm",
        tex: r`I_n = \frac{P_u/\eta}{\sqrt3\,U\cos\varphi} = \frac{78\,980}{\sqrt3\cdot 400\cdot 0{,}87} \approx 131\ \text{A}`,
        say: "Calculamos la corriente nominal.",
      },
      {
        tex: r`I = k\,n_2:\quad I' = I_n\,\frac{n_2'}{n_{2n}} = 131\cdot\frac{10}{20} \approx 65{,}5\ \text{A}`,
        say: "En la zona recta la corriente es proporcional al deslizamiento en rpm: a 1490 rpm desliza la mitad.",
        fig: { from: 0 },
      },
    ],
    answer: "1,9 kW; 65,5 A",
    answerTex: r`P_{rot} \approx 1{,}9\ \text{kW};\quad I' \approx 65{,}5\ \text{A}`,
  },
  {
    title: "Estrella a 400 V o triángulo a 200 V con par constante",
    level: "reto",
    lesson: 4,
    source: "Problemas propuestos; C.2",
    kind: RECTA,
    datos: true,
    statement: (
      <>
        <p>
          Un motor trifásico de jaula de ardilla de 400/230 V, 50 Hz arrastra una carga de par constante. Conectado en estrella y alimentado a 400 V,
          entrega 45 kW en el eje a 1440 rpm. En ese punto, su factor de potencia es 0,87. Se admite que, en cualquier punto de funcionamiento, las
          pérdidas eléctricas rotóricas y estatóricas son iguales y las pérdidas rotacionales se pueden despreciar.
        </p>
        <p>a) ¿Cuánto valen, en el punto de funcionamiento indicado, el rendimiento y la corriente estatórica?</p>
        <p>b) Si el estátor del motor se conecta en triángulo y se alimenta a 200 V, ¿cuál será el nuevo valor del rendimiento?</p>
      </>
    ),
    steps: [
      {
        part: "a) Rendimiento y corriente",
        tex: r`P_{rot} = 0 \;\Rightarrow\; P_{mi} = P_u = 45\ \text{kW},\quad n_1 = \frac{60\cdot 50}{2} = 1\,500\ \text{rpm}`,
        say: "Sin pérdidas rotacionales la mecánica interna es la útil; 1 440 rpm indica dos pares de polos.",
      },
      {
        tex: r`P_{cu} = P_{mi}\,\frac{s}{1 - s} = P_{mi}\,\frac{n_2}{n} = 45\cdot\frac{60}{1\,440} \approx 1{,}875\ \text{kW}`,
        say: "Calculamos las pérdidas del rotor, que son también las del estátor.",
        note: "En los apuntes se usa n2/n1 en lugar de n2/n y sale 1,8 kW. Con ese valor el rendimiento daría 92,6 % y no el 92,3 % de la solución.",
      },
      {
        tex: r`\eta = \frac{P_u}{P_u + 2P_{cu}} = \frac{45}{45 + 3{,}75} \approx 92{,}3\,\%`,
        say: "Sumamos las dos pérdidas del cobre a la útil para tener la absorbida.",
      },
      {
        tex: r`I = \frac{P_1}{\sqrt3\,U\cos\varphi} = \frac{48{,}75\cdot 10^3}{\sqrt3\cdot 400\cdot 0{,}87} \approx 81\ \text{A}`,
        say: "Con la potencia absorbida, la tensión de línea y el factor de potencia despejamos la corriente.",
        fig: { from: 0 },
      },
      {
        part: "b) Triángulo a 200 V",
        tex: r`\text{Y a 400 V}: U_{bobina} = \frac{400}{\sqrt3} \approx 230\ \text{V};\quad \text{triángulo a 200 V}: U_{bobina} = 200\ \text{V}`,
        say: "Comparamos la tensión de cada bobina en las dos conexiones: baja de 230 a 200 V.",
      },
      {
        tex: r`M = k\,U^2 n_2:\quad 230^2\cdot 60 = 200^2\cdot n_2' \;\Rightarrow\; n_2' \approx 79{,}35\ \text{rpm},\ n' \approx 1\,420{,}6\ \text{rpm}`,
        say: "Con la característica recta el par es proporcional al cuadrado de la tensión y a n2; con el mismo par despejamos la nueva n2.",
      },
      {
        tex: r`P_u = M\,\Omega \;\Rightarrow\; P_u' = P_u\,\frac{n'}{n} = 45\cdot\frac{1\,420{,}6}{1\,440} \approx 44{,}4\ \text{kW}`,
        say: "Con el mismo par, la potencia útil cambia en proporción a la velocidad.",
      },
      {
        tex: r`s' = \frac{79{,}35}{1\,500} \approx 0{,}0529,\quad P_{cu}' = P_u'\,\frac{s'}{1 - s'} \approx 2{,}48\ \text{kW}`,
        say: "Calculamos las nuevas pérdidas del rotor con el nuevo deslizamiento.",
      },
      {
        tex: r`\eta' = \frac{44{,}4}{44{,}4 + 2\cdot 2{,}48} \approx 89{,}95\,\%`,
        say: "Volvemos a sumar las dos pérdidas del cobre.",
        note: "La solución del enunciado da 89,87 %; las cuentas, igual que en los apuntes, dan 89,95 %.",
        fig: { from: 4 },
      },
    ],
    answer: "92,3 % y 81 A; 89,95 %",
    answerTex: r`\eta \approx 92{,}3\,\%,\ I \approx 81\ \text{A};\quad \eta' \approx 89{,}95\,\%`,
  },
  {
    title: "Carga de par cuadrático a partir de la corriente",
    level: "medio",
    lesson: 4,
    source: "Problemas propuestos; C.3",
    kind: RECTA,
    datos: true,
    statement: (
      <p>
        En la placa de características de un motor trifásico de jaula de ardilla se lee: 400/230 V, 50/87 A, 50 Hz, 1450 rpm. Alimentado a 230 V,
        conectado en triángulo, el motor arrastra una carga de par cuadrático consumiendo 40 A. ¿A qué velocidad girará? Considérese recta la
        característica mecánica del motor en la zona de funcionamiento.
      </p>
    ),
    steps: [
      {
        tex: r`n_1 = 1\,500\ \text{rpm},\quad n_{2n} = 1\,500 - 1\,450 = 50\ \text{rpm}`,
        say: "1 450 rpm indica dos pares de polos; calculamos la velocidad relativa nominal.",
      },
      {
        tex: r`M = k\,s = k\,n_2,\quad I = k'\,s = k'\,n_2`,
        say: "Con la característica recta, el par y la corriente son proporcionales a n2.",
      },
      {
        tex: r`\text{230 V en triángulo} \;\Rightarrow\; I_n = 87\ \text{A}`,
        say: "A 230 V en triángulo cada bobina está a su tensión nominal: la corriente nominal de línea es 87 A.",
      },
      {
        tex: r`\frac{I'}{I_n} = \frac{n_2'}{n_{2n}} \;\Rightarrow\; n_2' = 50\cdot\frac{40}{87} \approx 23\ \text{rpm}`,
        say: "Con la tensión nominal la recta es la de siempre: la corriente nos dice dónde está el punto.",
      },
      {
        tex: r`n' = n_1 - n_2' = 1\,500 - 23 = 1\,477\ \text{rpm}`,
        say: "Restamos la velocidad relativa del sincronismo.",
        note: "El par cuadrático de la carga no hace falta: la corriente ya fija el punto sobre la recta.",
        fig: { from: 0 },
      },
    ],
    answer: "1 477 rpm",
    answerTex: r`n' \approx 1\,477\ \text{rpm}`,
  },
  {
    title: "Bajar la tensión con par constante",
    level: "basico",
    lesson: 4,
    source: "Problemas propuestos; C.4",
    kind: RECTA,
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
      </>
    ),
    steps: [
      {
        part: "a) Par de la carga",
        tex: r`P_{rot} = 0 \;\Rightarrow\; P_{mi} = P_u = 4\ \text{kW}`,
        say: "Sin pérdidas rotacionales, la mecánica interna es la útil.",
      },
      {
        tex: r`M_i = \frac{P_{mi}}{\Omega} = \frac{4\cdot 10^3}{2\pi\cdot 1\,470/60} \approx 26${NM}`,
        say: "Dividimos entre la velocidad angular nominal; con par constante, es el par de la carga.",
        fig: { from: 0 },
      },
      {
        part: "b) Tensión a 300 V",
        tex: r`M = k\,U^2 n_2:\quad 400^2\cdot 30 = 300^2\cdot n_2'`,
        say: "La recta del motor cambia con el cuadrado de la tensión; el par de la carga es el mismo.",
      },
      {
        tex: r`n_2' = 30\cdot\frac{400^2}{300^2} \approx 53{,}33\ \text{rpm},\quad n' = 1\,500 - 53{,}33 \approx 1\,447\ \text{rpm}`,
        say: "Despejamos la nueva velocidad relativa y la restamos del sincronismo.",
        fig: { from: 2 },
      },
    ],
    answer: "26 N·m; 1 447 rpm",
    answerTex: r`M \approx 26${NM};\quad n' \approx 1\,447\ \text{rpm}`,
  },
  {
    title: "Triángulo a 400 V o estrella a 690 V",
    level: "medio",
    lesson: 5,
    source: "Problemas propuestos; C.5",
    kind: RECTA,
    datos: true,
    statement: (
      <>
        <p>
          Un motor trifásico de jaula de ardilla de 690/400 V, 50 Hz, 1440 rpm, tiene una corriente nominal para la conexión triángulo igual a 240 A.
          La carga que arrastra presenta un par resistente cuadrático (M<sub>r</sub> = kn²). Considérese recta la característica mecánica del motor en
          la zona de funcionamiento.
        </p>
        <p>a) Conectado en triángulo y alimentado a 400 V, 50 Hz, consume 180 A de la alimentación. ¿Cuánto valdrá, aproximadamente, la velocidad?</p>
        <p>b) Si se conecta en estrella y se alimenta a 690 V, 50 Hz, ¿cuánto valdrán la velocidad y la corriente consumida?</p>
      </>
    ),
    steps: [
      {
        part: "a) Triángulo a 400 V",
        tex: r`n_1 = 1\,500\ \text{rpm},\quad n_{2n} = 1\,500 - 1\,440 = 60\ \text{rpm}`,
        say: "Calculamos la velocidad relativa nominal.",
      },
      {
        tex: r`\frac{I}{I'} = \frac{n_{2n}}{n_2'}:\quad \frac{240}{180} = \frac{60}{n_2'} \;\Rightarrow\; n_2' = 45\ \text{rpm}`,
        say: "En triángulo a 400 V el motor está a su tensión nominal: la corriente es proporcional a n2.",
      },
      {
        tex: r`n' = 1\,500 - 45 = 1\,455\ \text{rpm}`,
        say: "Restamos la velocidad relativa del sincronismo.",
        fig: { from: 0 },
      },
      {
        part: "b) Estrella a 690 V",
        tex: r`U_{bobina} = \frac{690}{\sqrt3} \approx 400\ \text{V}`,
        say: "En estrella a 690 V cada bobina recibe 400 V, igual que en triángulo a 400 V: es el mismo punto de funcionamiento.",
      },
      {
        tex: r`n = 1\,455\ \text{rpm},\quad I_L = \frac{180}{\sqrt3} \approx 103{,}9\ \text{A}`,
        say: "La corriente de cada bobina es la misma; en estrella la de línea es la de bobina, que en triángulo era la de línea entre raíz de tres.",
        fig: { from: 3 },
      },
    ],
    answer: "1 455 rpm; 1 455 rpm y 103,9 A",
    answerTex: r`n' \approx 1\,455\ \text{rpm};\quad n \approx 1\,455\ \text{rpm},\ I_L \approx 103{,}9\ \text{A}`,
  },
  {
    title: "Rendimiento de placa y media carga",
    level: "medio",
    lesson: 4,
    source: "Problemas propuestos; C.6",
    kind: RECTA,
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
      </>
    ),
    steps: [
      {
        part: "a) Rendimiento y factor de potencia",
        tex: r`n_1 = 1\,500\ \text{rpm},\ n_2 = 20\ \text{rpm};\quad P_{mi} = P_u + P_{rot} = 110 + 3 = 113\ \text{kW}`,
        say: "Calculamos la velocidad relativa nominal y sumamos las pérdidas rotacionales a la útil.",
      },
      {
        tex: r`P_{cu} = P_{mi}\,\frac{n_2}{n} = 113\cdot\frac{20}{1\,480} \approx 1{,}53\ \text{kW}`,
        say: "Calculamos las pérdidas del rotor, iguales a las del estátor.",
      },
      {
        tex: r`P_1 = P_u + P_{rot} + 2P_{cu} \approx 116{,}06\ \text{kW},\quad \eta = \frac{110}{116{,}06} \approx 94{,}8\,\%`,
        say: "Sumamos todas las pérdidas a la potencia útil.",
        note: "En los apuntes aparece 116,6 kW; la suma da 116,06 kW, que es lo que lleva al 94,8 %.",
      },
      {
        tex: r`\cos\varphi = \frac{P_1}{\sqrt3\,U\,I} = \frac{116{,}06\cdot 10^3}{\sqrt3\cdot 400\cdot 194} \approx 0{,}863`,
        say: "Usamos la tensión y la corriente de la conexión en triángulo.",
        note: "Los apuntes escriben 440 V, pero la cuenta está hecha con 400 V. Con 690 V y 112 A sale 0,867, cerca del 0,866 de la solución.",
        fig: { from: 0 },
      },
      {
        part: "b) Mitad del par en triángulo a 400 V",
        tex: r`M' = 0{,}5\,M \;\Rightarrow\; n_2' = 0{,}5\cdot 20 = 10\ \text{rpm},\quad n' = 1\,490\ \text{rpm}`,
        say: "Con la característica recta el par es proporcional a n2: con la mitad de par, la mitad de n2.",
      },
      {
        tex: r`I' = 0{,}5\,I = \frac{194}{2} = 97\ \text{A}`,
        say: "La corriente también es proporcional a n2; en triángulo a 400 V la nominal es 194 A.",
        fig: { from: 4 },
      },
    ],
    answer: "94,8 % y 0,863; 1 490 rpm y 97 A",
    answerTex: r`\eta \approx 94{,}8\,\%,\ \cos\varphi \approx 0{,}863;\quad n' = 1\,490\ \text{rpm},\ I' = 97\ \text{A}`,
  },
  {
    title: "Corriente y potencia a 985 rpm",
    level: "medio",
    lesson: 4,
    source: "Problemas propuestos; C.7",
    kind: RECTA,
    datos: true,
    statement: (
      <>
        <p>
          Un motor de inducción trifásico de jaula de ardilla hexapolar tiene las siguientes características nominales: 400 V, 50 Hz, 45 kW, η = 94,2
          %, cos φ = 0,86. Se admite que, en cualquier punto de funcionamiento, las pérdidas eléctricas rotóricas y estatóricas son iguales y que las
          rotacionales son despreciables.
        </p>
        <p>a) Calcúlense la corriente y velocidad nominales.</p>
        <p>
          b) Si, alimentado a 400 V, 50 Hz, arrastra una carga a 985 rpm, ¿qué corriente consumirá? ¿Qué potencia desarrollará? ¿Cuánto valdrá el factor
          de potencia?
        </p>
      </>
    ),
    steps: [
      {
        part: "a) Corriente y velocidad nominales",
        tex: r`P_{cu1} = P_{cu2},\quad P_{rot} = 0 \;\Rightarrow\; P_u = P_{mi}`,
        say: "Leemos las hipótesis: la potencia útil coincide con la mecánica interna.",
      },
      {
        tex: r`P_1 = \frac{45}{0{,}942} = \sqrt3\cdot 400\cdot I\cdot 0{,}86 \;\Rightarrow\; I \approx 80{,}2\ \text{A}`,
        say: "Calculamos la potencia absorbida con el rendimiento y despejamos la corriente.",
      },
      {
        tex: r`\frac{45}{0{,}942} = 45 + 2P_{cu} \;\Rightarrow\; P_{cu} \approx 1{,}385\ \text{kW}`,
        say: "Despejamos las pérdidas del cobre.",
      },
      {
        tex: r`P_{cu2} = P_{mi}\,\frac{n_2}{n}:\quad 1{,}385 = 45\cdot\frac{1\,000 - n}{n} \;\Rightarrow\; n \approx 970\ \text{rpm}`,
        say: "Con seis polos el sincronismo está en 1 000 rpm; despejamos la velocidad.",
        fig: { from: 0 },
      },
      {
        part: "b) Funcionamiento a 985 rpm",
        tex: r`n_{2n} = 30\ \text{rpm},\quad n_2' = 1\,000 - 985 = 15\ \text{rpm}`,
        say: "Calculamos las dos velocidades relativas.",
      },
      {
        tex: r`\frac{I'}{I_n} = \frac{n_2'}{n_{2n}} \;\Rightarrow\; I' = 80\cdot\frac{15}{30} = 40\ \text{A},\quad M' = \frac{M_n}{2}`,
        say: "Con tensión y frecuencia fijas, el par y la corriente son proporcionales a n2.",
      },
      {
        tex: r`P_u' = \Omega'\,M' = \frac{n'}{n_n}\cdot\frac{P_n}{2} = \frac{985}{970}\cdot\frac{45}{2} \approx 22{,}85\ \text{kW}`,
        say: "La potencia es par por velocidad: la mitad del par a una velocidad algo mayor.",
      },
      {
        tex: r`s' = 0{,}015,\quad P_{cu2} = P_u'\,\frac{s'}{1 - s'} = 22{,}85\cdot\frac{0{,}015}{0{,}985} \approx 0{,}348\ \text{kW}`,
        say: "Calculamos las pérdidas del rotor, iguales a las del estátor.",
        note: "En los apuntes aparece primero 0,346 kW y después 0,348 kW; la cuenta da 0,348.",
      },
      {
        tex: r`P_1 = P_u' + 2P_{cu} \approx 23{,}54\ \text{kW},\quad \cos\varphi = \frac{23{,}54\cdot 10^3}{\sqrt3\cdot 400\cdot 40} \approx 0{,}85`,
        say: "Sumamos las pérdidas y despejamos el factor de potencia.",
        fig: { from: 4 },
      },
    ],
    answer: "80 A y 970 rpm; 40 A, 22,85 kW y 0,85",
    answerTex: r`I_n \approx 80\ \text{A},\ n_n = 970\ \text{rpm};\quad I' = 40\ \text{A},\ P_u' \approx 22{,}85\ \text{kW},\ \cos\varphi \approx 0{,}85`,
  },

  // ── Arranque ──────────────────────────────────────────────────────────
  {
    title: "Motor de jaula que mueve un generador síncrono",
    level: "reto",
    lesson: 4,
    source: "Problemas de repaso; 2",
    kind: RECTA,
    datos: true,
    statement: (
      <>
        <p>
          Un motor trifásico de jaula de ardilla de 400 V, 50 Hz, 1425 rpm, 60 kW, 108 A, se alimenta de una red de potencia infinita de 400 V, 50 Hz.
          En su eje se coloca un generador síncrono tetrapolar de 75 kVA, 400 V, 50 Hz, X<sub>s</sub> = 1 pu, que alimenta una carga de impedancia
          variable y cos φ = 0,8 inductivo. Se desprecian todas las pérdidas, salvo las rotóricas del motor de inducción, y se admite que tanto el par
          como la corriente de este son proporcionales al deslizamiento, para valores pequeños de este último.
        </p>
        <p>a) Se ajusta la impedancia de carga del generador de modo que el motor consume 72 A de la red. ¿A qué velocidad girarán las máquinas? ¿Con qué factor de potencia funcionará el motor?</p>
        <p>b) ¿Qué corriente cederá el generador, si su tensión en bornes vale 410 V y el conjunto gira a la velocidad nominal del motor? ¿Cuánto tendrá que valer la E<sub>0</sub> del generador en esas condiciones?</p>
      </>
    ),
    steps: [
      {
        part: "a) Velocidad y factor de potencia del motor",
        tex: r`I = k\,n_2:\quad n_2 = n_{2n}\,\frac{I}{I_n} = 75\cdot\frac{72}{108} = 50\ \text{rpm} \;\Rightarrow\; n = 1\,450\ \text{rpm}`,
        say: "La corriente da el deslizamiento: con 72 A desliza dos tercios del nominal.",
      },
      {
        tex: r`M_n = \frac{60\,000}{1\,425\cdot 2\pi/60} \approx 402{,}1${NM},\quad M = M_n\,\frac{50}{75} \approx 268{,}1${NM}`,
        say: "El par también es proporcional al deslizamiento.",
      },
      {
        tex: r`P_u = M\,\Omega = 268{,}1\cdot\frac{2\pi\cdot 1\,450}{60} \approx 40{,}7\ \text{kW}`,
        say: "Pasamos el par a potencia con la nueva velocidad.",
      },
      {
        tex: r`P_1 = P_u + P_{cu2} = \frac{P_u}{1 - s},\ s = \frac{50}{1\,500}:\quad P_1 \approx 42{,}1\ \text{kW}`,
        say: "Solo cuentan las pérdidas del rotor, que son la fracción s de lo que entra.",
      },
      {
        tex: r`\cos\varphi = \frac{P_1}{\sqrt3\,U\,I} = \frac{42\,100}{\sqrt3\cdot 400\cdot 72} \approx 0{,}844\ \text{inductivo}`,
        say: "Con la potencia y la corriente que toma de la red sacamos su factor de potencia.",
        fig: { from: 0 },
      },
      {
        part: "b) Corriente del generador y excitación",
        tex: r`P = \frac{60}{75} = 0{,}8\ \text{pu},\ U_b = \frac{410}{400} = 1{,}025\ \text{pu} \;\Rightarrow\; I = \frac{P}{U_b\cos\varphi} = \frac{0{,}8}{1{,}025\cdot 0{,}8} \approx 0{,}976\ \text{pu} \approx 105{,}6\ \text{A}`,
        say: "A la velocidad nominal el motor da 60 kW, y sin pérdidas el generador los entrega a su carga.",
      },
      {
        tex: r`f = 50\cdot\frac{1\,425}{1\,500} = 47{,}5\ \text{Hz} \;\Rightarrow\; X_s' = 1\cdot\frac{47{,}5}{50} = 0{,}95\ \text{pu}`,
        say: "El generador gira más despacio que su sincronismo de 50 Hz: su frecuencia y su reactancia bajan en la misma proporción.",
      },
      {
        tex: r`\underline{E}_0 = \underline{U}_b + jX_s'\,\underline{I} = 1{,}025 + j\,0{,}95\cdot 0{,}976\angle{-36{,}9^\circ} \approx 1{,}746\angle 25{,}1^\circ\ \text{pu} \approx 403\ \text{V}`,
        say: "Sumamos la caída en la síncrona y pasamos a voltios por fase con la base de 400 entre raíz de tres.",
        note: "Los apuntes calculan 1,7465 pu y después escriben 1,7895 pu y 413,27 V; con 1,746 pu salen unos 403 V por fase.",
        fig: { from: 5 },
      },
    ],
    answer: "1 450 rpm y 0,844; 105,6 A y unos 403 V por fase",
    answerTex: r`n = 1\,450\ \text{rpm},\ \cos\varphi \approx 0{,}844;\quad I \approx 105{,}6\ \text{A},\ E_0 \approx 1{,}746\ \text{pu} \approx 403\ \text{V}`,
  },
  {
    title: "Par cuadrático a 50 Hz y a 40 Hz con flujo constante",
    level: "reto",
    lesson: 4,
    source: "Problemas de repaso; 3",
    kind: RECTA,
    datos: true,
    statement: (
      <>
        <p>
          Un motor trifásico de jaula de ardilla tiene las siguientes características nominales: 400 V, 50 Hz, 1440 rpm, 65 kW, 114 A, η = 92,3 %. Se
          desprecian las pérdidas rotacionales y se admite que tanto el par como la corriente son proporcionales al deslizamiento, para valores
          pequeños de este último.
        </p>
        <p>a) ¿Cuánto valdrán las pérdidas eléctricas estatóricas y el factor de potencia en funcionamiento nominal?</p>
        <p>b) Alimentado a 400 V y 50 Hz, el motor acciona una carga de par resistente cuadrático (M<sub>r</sub> = kn<sup>2</sup>) consumiendo 76 A. ¿A qué velocidad girará? ¿Qué potencia mecánica desarrollará el motor?</p>
        <p>c) Si se alimenta a 40 Hz, manteniendo el flujo constante, ¿cuáles serán, aproximadamente, los valores de la velocidad y de la corriente? ¿Y la potencia entregada en el eje?</p>
      </>
    ),
    steps: [
      {
        part: "a) Pérdidas del estátor y factor de potencia",
        tex: r`P_{mi} = P_u = 65\ \text{kW},\quad P_{cu2} = P_{mi}\,\frac{n_2}{n} = 65\cdot\frac{60}{1\,440} \approx 2{,}71\ \text{kW}`,
        say: "Sin pérdidas rotacionales la mecánica interna es la útil; con ella sacamos las del rotor.",
        note: "Los apuntes dividen entre 1 500 y obtienen 2,6 kW; en la fórmula va la velocidad del rotor, 1 440 rpm.",
      },
      {
        tex: r`P_1 = \frac{65}{0{,}923} \approx 70{,}42\ \text{kW} \;\Rightarrow\; P_{cu1} = P_1 - P_u - P_{cu2} \approx 2{,}71\ \text{kW}`,
        say: "Lo que falta hasta la absorbida son las pérdidas del estátor.",
      },
      {
        tex: r`\cos\varphi = \frac{P_1}{\sqrt3\,U\,I} = \frac{70\,420}{\sqrt3\cdot 400\cdot 114} \approx 0{,}89`,
        say: "Calculamos el factor de potencia con la potencia y la corriente nominales.",
        fig: { from: 0 },
      },
      {
        part: "b) Carga cuadrática a 50 Hz",
        tex: r`I = k\,n_2:\quad n_2' = 60\cdot\frac{76}{114} = 40\ \text{rpm} \;\Rightarrow\; n' = 1\,460\ \text{rpm}`,
        say: "La corriente da el deslizamiento.",
      },
      {
        tex: r`M_n = \frac{65\,000}{1\,440\cdot 2\pi/60} \approx 431${NM},\quad M' = M_n\,\frac{40}{60} \approx 287{,}4${NM},\quad P' = M'\,\Omega' \approx 43{,}9\ \text{kW}`,
        say: "El par va con el deslizamiento; lo pasamos a potencia con la nueva velocidad.",
      },
      {
        part: "c) 40 Hz con flujo constante",
        tex: r`U = 400\cdot\frac{40}{50} = 320\ \text{V},\quad n_1 = \frac{60\cdot 40}{2} = 1\,200\ \text{rpm}`,
        say: "Para mantener el flujo bajamos la tensión con la frecuencia; la recta se desplaza hasta 1 200 rpm.",
      },
      {
        tex: r`M = k\,n_2\ (\text{motor}),\ M = k'\,n^2\ (\text{carga}):\quad \frac{1\,460^2}{n''^2} = \frac{40}{1\,200 - n''} \;\Rightarrow\; n'' \approx 1\,174\ \text{rpm}`,
        say: "Igualamos el par del motor y el de la carga en los dos puntos y dividimos.",
      },
      {
        tex: r`n_2'' \approx 25{,}9\ \text{rpm} \;\Rightarrow\; I'' = 76\cdot\frac{25{,}9}{40} \approx 49{,}2\ \text{A}`,
        say: "La corriente sigue al deslizamiento.",
        note: "Los apuntes redondean el deslizamiento a 26 rpm y dan 49,4 A.",
      },
      {
        tex: r`M'' = M'\left(\frac{n''}{n'}\right)^2 \approx 287{,}4\cdot\left(\frac{1\,174}{1\,460}\right)^2 \approx 185{,}8${NM},\quad P'' = M''\,\Omega'' \approx 22{,}85\ \text{kW}`,
        say: "El par de la carga baja con el cuadrado de la velocidad.",
        fig: { from: 5 },
      },
    ],
    answer: "2,71 kW y 0,89; 1 460 rpm y 43,9 kW; 1 174 rpm, 49,2 A y 22,85 kW",
    answerTex: r`P_{cu1} \approx 2{,}71\ \text{kW},\ \cos\varphi \approx 0{,}89;\ n' = 1\,460,\ P' \approx 43{,}9\ \text{kW};\ n'' \approx 1\,174,\ I'' \approx 49{,}2\ \text{A},\ P'' \approx 22{,}85\ \text{kW}`,
  },
  {
    title: "Par y corriente de arranque en estrella y en triángulo",
    level: "basico",
    lesson: 5,
    source: "Problemas de clase; C.5",
    kind: ARRANQUE,
    datos: true,
    statement: (
      <>
        <p>
          Para el motor de 2,2 kW, cuya placa de características aparece en la Fig. 1 y con una hoja de características como la de la Fig. 2, determine
          el par y la corriente de arranque del motor a su tensión nominal (a) conectado en Y, (b) conectado en Δ, y (c) conectado en Y a 400 V.
        </p>
        <p>
          Placa: 690 V Y, 2,75 A; 400 V Δ, 4,7 A; 50 Hz; 2,2 kW; 1450 r/min. Hoja de características: I<sub>a</sub>/I<sub>n</sub> = 7,7; M
          <sub>a</sub>/M<sub>n</sub> = 2,7; M<sub>n</sub> = 14,5 N·m.
        </p>
      </>
    ),
    steps: [
      {
        tex: r`M_n = \frac{P_n}{\Omega_n} = \frac{2\,200}{2\pi\cdot 1\,450/60} \approx 14{,}5${NM}`,
        say: "Calculamos el par nominal; coincide con el de la hoja de características.",
      },
      {
        part: "a) Estrella a 690 V",
        tex: r`M_a = 2{,}7\cdot 14{,}5 \approx 39{,}1${NM},\quad I_a = 7{,}7\cdot 2{,}75 \approx 21{,}2\ \text{A}`,
        say: "A su tensión nominal en estrella multiplicamos por los cocientes de arranque de la hoja.",
      },
      {
        part: "b) Triángulo a 400 V",
        tex: r`M_a \approx 39{,}1${NM},\quad I_a = 7{,}7\cdot 4{,}7 \approx 36{,}2\ \text{A}`,
        say: "En triángulo a 400 V cada bobina tiene la misma tensión que antes: el par es el mismo y la corriente de línea es la de triángulo.",
      },
      {
        part: "c) Estrella a 400 V",
        tex: r`U_{bobina} = \frac{400}{\sqrt3} \approx 230\ \text{V}`,
        say: "En estrella a 400 V cada bobina recibe raíz de tres veces menos tensión que en triángulo.",
      },
      {
        tex: r`M_{aY} = \frac{M_{a\Delta}}{3} = \frac{39{,}1}{3} \approx 13${NM},\quad I_{aY} = \frac{I_{a\Delta}}{3} = \frac{36{,}2}{3} \approx 12{,}1\ \text{A}`,
        say: "El par va con el cuadrado de la tensión y la corriente de línea baja a un tercio de la de triángulo.",
        note: "En los apuntes la corriente sale 7 A porque toman un tercio de 21,2 A, la de estrella a 690 V. El tercio es respecto a la de triángulo a la misma tensión: 36,2 entre 3, unos 12,1 A.",
        fig: { from: 1 },
      },
    ],
    answer: "39,1 N·m y 21,2 A; 39,1 N·m y 36,2 A; 13 N·m y 12,1 A",
    answerTex: r`\text{Y 690 V}: 39{,}1${NM},\ 21{,}2\ \text{A};\quad \text{triángulo 400 V}: 39{,}1${NM},\ 36{,}2\ \text{A};\quad \text{Y 400 V}: 13${NM},\ 12{,}1\ \text{A}`,
  },
];

const ask = (t: string, then: string, at: number) => ({ t, then, at });

export const APUNTES_FIGURES: (ExerciseFigure | null)[] = [
  motorEq({
    label: "Circuito equivalente del motor de jaula tetrapolar",
    title: [{ t: "400 V; 50 Hz; 4 polos; s = 0,02" }],
    u1: [{ t: "U_1 = 400/√3 V" }],
    r1: [{ t: "R_1 = 0,3 Ω" }],
    x1: [{ t: "X_1 = 1 Ω" }],
    xm: [{ t: "X_m = 20 Ω" }],
    x2: [{ t: "X′_2 = 1 Ω" }],
    r2: [{ t: "R′_2/s" }, { t: "R′_2 = 0,25 Ω" }],
    i1: [ask("I_1 = ?", "I_1 ≈ 20,8 A", 8), ask("I_1a = ?", "I_1a ≈ 114 A", 12)],
    im: [ask("I_m = ?", "I_m ≈ 10,66 A", 8)],
    i2: [ask("I′_2 = ?", "I′_2 ≈ 17 A", 4)],
    extra: [ask("M = ?", "M ≈ 69,2 N·m", 6), ask("M_a = ?", "M_a ≈ 56,3 N·m", 10)],
  }),
  motorEq({
    label: "Circuito equivalente del motor reparado",
    title: [{ t: "45 kW; 400 V; 82 A; cos φ = 0,86" }],
    u1: [{ t: "U_1" }],
    r1: [{ t: "R_1" }],
    x1: [{ t: "X_1" }],
    xm: [{ t: "X_m" }],
    x2: [{ t: "X′_2" }],
    r2: [{ t: "R′_2/s" }],
    i1: [{ t: "I_1 = 82 A" }, ask("I*_1 = ?", "I*_1 ≈ 90 A", 6)],
    im: [{ t: "I_m: 38,8 A" }, { t: "luego 52,6 A" }],
    i2: [{ t: "I′_2" }, ask("= ?", "70,52 − j3,02 A", 2)],
    extra: [ask("n = ?", "la misma que antes", 4), ask("cos φ* = ?", "cos φ* ≈ 0,785", 6)],
  }),
  placa({
    label: "Placa del motor de 200 kW",
    title: [{ t: "Motor de 200 kW a 690 V" }],
    filas: [{ t: "690 V Y; 50 Hz" }, { t: "200 kW; 1 487 r/min" }, { t: "203 A; cos φ = 0,86" }, { t: "rendimiento 96 %" }],
    pedido: [
      ask("P_1 = ?", "P_1 ≈ 208,3 kW", 2),
      ask("I′_2n; I_m = ?", "174,6 A; 103,6 A", 4),
      ask("media carga: I_1 = ?", "I_1 ≈ 135,5 A", 6),
      ask("cos φ_1 = ?", "cos φ_1 ≈ 0,644", 7),
    ],
  }),
  curva({
    label: "Característica mecánica del motor hexapolar",
    title: [{ t: "400 V; 50 Hz; 45 kW; 6 polos" }],
    extra: [{ t: "rendimiento 94,2 %" }, ask("P_cu = ?", "P_cu ≈ 1,385 kW", 3)],
    rectas: [{ x1: 400, d: 30, slots: [{ t: "400 V; 50 Hz" }], n1: [ask("n_1 = ?", "n_1 = 1 000", 2)] }],
    puntos: [{ x: 370, m: 1, n: [ask("n = ?", "n = 970", 5)], M: [{ t: "M_n" }] }],
  }),
  curva({
    label: "Característica mecánica a 60 Hz y a 50 Hz",
    title: [{ t: "5 kW; 220 V; 60 Hz; 1 710 r/min; 16,75 A" }],
    extra: [ask("η = ?", "η ≈ 88 %", 3), ask("U* = ?", "U* ≈ 183,3 V", 5), ask("η* = ?", "η* ≈ 85,5 %", 9)],
    rectas: [
      { x1: 420, d: 36, slots: [{ t: "60 Hz" }], n1: [{ t: "1 800" }] },
      { x1: 330, d: 36, slots: [{ t: "50 Hz" }], n1: [ask("n*_1 = ?", "1 500", 7)] },
    ],
    puntos: [
      { x: 384, m: 1, n: [{ t: "1 710" }], M: [{ t: "M_n" }] },
      { x: 294, m: 1, n: [ask("n* = ?", "n* = 1 410", 7)] },
    ],
  }),
  curva({
    label: "Recta del motor de 75 kW a 1 480 y a 1 490 r/min",
    title: [{ t: "75 kW; 400 V; 50 Hz; 1 480 r/min" }],
    extra: [ask("P_rot = ?", "P_rot ≈ 1,9 kW", 3)],
    rectas: [{ x1: 420, d: 60, slots: [{ t: "400 V; 50 Hz" }], n1: [{ t: "1 500" }] }],
    puntos: [
      { x: 360, m: 1, n: [{ t: "1 480" }], M: [{ t: "M_n" }] },
      { x: 390, m: 0.5, n: [{ t: "1 490" }], M: [{ t: "M" }], at: [ask("I = ?", "I ≈ 65,5 A", 5)] },
    ],
  }),
  curva({
    label: "Recta del motor en estrella a 400 V y en triángulo a 200 V",
    title: [{ t: "400/230 V; 50 Hz; 45 kW; 1 440 r/min" }],
    extra: [ask("η = ?", "η ≈ 92,3 %", 3), ask("η' = ?", "η' ≈ 89,95 %", 9)],
    carga: { tipo: "constante", m: 0.8 },
    rectas: [
      { x1: 400, d: 50, slots: [{ t: "Y a 400 V" }], n1: [{ t: "1 500" }] },
      { x1: 400, d: 66, slots: [{ t: "triángulo a 200 V" }] },
    ],
    puntos: [
      { x: 360, m: 0.8, n: [{ t: "1 440" }], M: [{ t: "M" }] },
      { x: 347.2, m: 0.8, n: [ask("n' = ?", "n' ≈ 1 420,6", 6)] },
    ],
  }),
  curva({
    label: "Recta del motor y carga de par cuadrático",
    title: [{ t: "400/230 V; 50/87 A; 1 450 r/min" }],
    carga: { tipo: "cuadratica", x: 372.4, m: 0.46 },
    rectas: [{ x1: 400, d: 60, slots: [{ t: "230 V en triángulo" }], n1: [{ t: "1 500" }] }],
    puntos: [
      { x: 340, m: 1, n: [{ t: "1 450" }], M: [{ t: "I_n = 87 A" }] },
      { x: 372.4, m: 0.46, n: [ask("n' = ?", "n' ≈ 1 477", 5)], M: [{ t: "I' = 40 A" }] },
    ],
  }),
  curva({
    label: "Recta del motor a 400 V y a 300 V con par constante",
    title: [{ t: "4 kW; 400 V; 1 470 r/min" }],
    extra: [ask("M = ?", "M ≈ 26 N·m", 2)],
    carga: { tipo: "constante", m: 1 },
    rectas: [
      { x1: 400, d: 40, slots: [{ t: "400 V" }], n1: [{ t: "1 500" }] },
      { x1: 400, d: 71, slots: [{ t: "300 V" }] },
    ],
    puntos: [
      { x: 360, m: 1, n: [{ t: "1 470" }], M: [{ t: "M" }] },
      { x: 329, m: 1, n: [ask("n' = ?", "n' ≈ 1 447", 4)] },
    ],
  }),
  curva({
    label: "Recta del motor y carga de par cuadrático",
    title: [{ t: "690/400 V; 1 440 r/min; 240 A en triángulo" }],
    extra: [ask("Y a 690 V: I_L = ?", "Y a 690 V: I_L ≈ 103,9 A", 5)],
    carga: { tipo: "cuadratica", x: 355, m: 0.75 },
    rectas: [{ x1: 400, d: 60, slots: [{ t: "400 V por bobina" }], n1: [{ t: "1 500" }] }],
    puntos: [
      { x: 340, m: 1, n: [{ t: "1 440" }], M: [{ t: "240 A" }] },
      { x: 355, m: 0.75, n: [ask("n' = ?", "n' ≈ 1 455", 3)], M: [{ t: "180 A" }] },
    ],
  }),
  curva({
    label: "Recta del motor de 110 kW con la mitad del par",
    title: [{ t: "110 kW; 690/400 V; 1 480 r/min; 112/194 A" }],
    extra: [ask("η = ?", "η ≈ 94,8 %", 3), ask("cos φ = ?", "cos φ ≈ 0,863", 4)],
    carga: { tipo: "constante", m: 0.5 },
    rectas: [{ x1: 400, d: 40, slots: [{ t: "triángulo a 400 V" }], n1: [{ t: "1 500" }] }],
    puntos: [
      { x: 360, m: 1, n: [{ t: "1 480" }], M: [{ t: "M_n" }] },
      { x: 380, m: 0.5, n: [ask("n' = ?", "n' = 1 490", 5)], M: [ask("I' = ?", "I' = 97 A", 6)] },
    ],
  }),
  curva({
    label: "Recta del motor hexapolar a 970 y a 985 r/min",
    title: [{ t: "400 V; 50 Hz; 45 kW; 6 polos" }],
    extra: [ask("I_n = ?", "I_n ≈ 80 A", 2), ask("P_u' = ?", "P_u' ≈ 22,85 kW", 7), ask("cos φ' = ?", "cos φ' ≈ 0,85", 9)],
    rectas: [{ x1: 400, d: 40, slots: [{ t: "400 V; 50 Hz" }], n1: [{ t: "1 000" }] }],
    puntos: [
      { x: 360, m: 1, n: [ask("n_n = ?", "n_n = 970", 4)], M: [{ t: "M_n" }] },
      { x: 380, m: 0.5, n: [{ t: "985" }], M: [ask("I' = ?", "I' = 40 A", 6)] },
    ],
  }),
  curva({
    label: "Recta del motor de 60 kW que mueve el generador",
    title: [{ t: "Motor: 400 V; 1 425 r/min; 60 kW; 108 A" }],
    extra: [ask("cos φ = ?", "cos φ ≈ 0,844", 5), ask("I_G; E_0 = ?", "105,6 A; 403 V", 8)],
    rectas: [{ x1: 420, d: 75, slots: [{ t: "400 V; 50 Hz" }], n1: [{ t: "1 500" }] }],
    puntos: [
      { x: 345, m: 1, n: [{ t: "1 425" }], M: [{ t: "108 A" }] },
      { x: 370, m: 0.667, n: [ask("n = ?", "1 450", 1)], M: [{ t: "72 A" }] },
    ],
  }),
  curva({
    label: "Rectas del motor de 65 kW a 50 Hz y a 40 Hz con par cuadrático",
    title: [{ t: "65 kW; 400 V; 1 440 r/min; 114 A" }, ask("P_cu1; cos φ = ?", "2,71 kW; 0,89", 3)],
    carga: { tipo: "cuadratica", x: 390, m: 0.667 },
    rectas: [
      { x1: 430, d: 60, slots: [{ t: "400 V; 50 Hz" }], n1: [{ t: "1 500" }] },
      { x1: 250, d: 60, slots: [{ t: "320 V; 40 Hz" }], n1: [ask("n_1 = ?", "1 200", 6)] },
    ],
    puntos: [
      { x: 390, m: 0.667, n: [ask("n' = ?", "1 460", 4)], M: [{ t: "76 A" }] },
      { x: 238.5, m: 0.19, n: [ask("n'' = ?", "1 174", 7)], at: [ask("I'' = ?", "I'' ≈ 49,2 A", 8)] },
    ],
  }),
  placa({
    label: "Placa del motor de 2,2 kW",
    title: [{ t: "Arranque directo del motor de 2,2 kW" }],
    filas: [
      { t: "690 V Y; 2,75 A" },
      { t: "400 V Δ; 4,7 A" },
      { t: "2,2 kW; 1 450 r/min" },
      { t: "I_a/I_n = 7,7" },
      { t: "M_a/M_n = 2,7" },
    ],
    pedido: [
      ask("Y a 690 V: M_a; I_a = ?", "39,1 N·m; 21,2 A", 2),
      ask("Δ a 400 V: M_a; I_a = ?", "39,1 N·m; 36,2 A", 3),
      ask("Y a 400 V: M_a; I_a = ?", "13 N·m; 12,1 A", 5),
    ],
  }),
];
